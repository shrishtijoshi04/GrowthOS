begin;
create table public.workspaces(id uuid primary key, name text not null check(length(trim(name)) between 1 and 100));
create table public.memberships(workspace_id uuid references public.workspaces on delete cascade, user_id uuid references auth.users on delete cascade, role text not null check(role in ('owner','editor','viewer')), primary key(workspace_id,user_id));
create table public.projects(id uuid primary key default gen_random_uuid(), workspace_id uuid not null references public.workspaces on delete cascade, name text not null, unique(workspace_id,id));
create table public.events(project_id uuid not null references public.projects on delete cascade,event_id text not null,external_user_id text not null,event_name text not null,occurred_at timestamptz not null,schema_version integer not null check(schema_version=1),properties jsonb not null default '{}',primary key(project_id,event_id));
create index events_user_time on public.events(project_id,external_user_id,occurred_at);
alter table public.workspaces enable row level security;
alter table public.memberships enable row level security;
alter table public.projects enable row level security;
alter table public.events enable row level security;
revoke all on public.workspaces,public.memberships,public.projects,public.events from anon,authenticated;
grant select on public.workspaces,public.memberships,public.projects,public.events to authenticated;
create policy own_membership on public.memberships for select to authenticated using(user_id=auth.uid());
create policy workspace_read on public.workspaces for select to authenticated using(exists(select 1 from public.memberships m where m.workspace_id=id and m.user_id=auth.uid()));
create policy project_read on public.projects for select to authenticated using(exists(select 1 from public.memberships m where m.workspace_id=projects.workspace_id and m.user_id=auth.uid()));
create policy event_read on public.events for select to authenticated using(exists(select 1 from public.projects p where p.id=events.project_id));
create function public.create_workspace(wid uuid,label text) returns uuid language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null then raise exception 'authentication required' using errcode='42501'; end if;
 insert into public.workspaces(id,name) values(wid,label) on conflict(id) do nothing;
 if found then
   insert into public.memberships values(wid,auth.uid(),'owner');
 elsif not exists(select 1 from public.memberships m join public.workspaces w on w.id=m.workspace_id where m.workspace_id=wid and m.user_id=auth.uid() and m.role='owner' and w.name=label) then
   raise exception 'workspace conflict' using errcode='23505';
 end if;
 return wid;
end; $$;
revoke all on function public.create_workspace(uuid,text) from public,anon;
grant execute on function public.create_workspace(uuid,text) to authenticated;
commit;
