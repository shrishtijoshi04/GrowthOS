begin;
insert into auth.users(id) values ('00000000-0000-4000-8000-000000000001'),('00000000-0000-4000-8000-000000000002');
insert into public.workspaces values ('00000000-0000-4000-8000-000000000011','A'),('00000000-0000-4000-8000-000000000012','B');
insert into public.memberships values ('00000000-0000-4000-8000-000000000011','00000000-0000-4000-8000-000000000001','owner'),('00000000-0000-4000-8000-000000000012','00000000-0000-4000-8000-000000000002','viewer');
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',true);
do $$ begin
 if (select count(*) from public.workspaces) <> 1 then raise exception 'workspace isolation failed'; end if;
 insert into public.projects(workspace_id,name) values('00000000-0000-4000-8000-000000000011','Allowed');
 begin
 insert into public.projects(workspace_id,name) values('00000000-0000-4000-8000-000000000012','Forbidden');
 raise exception 'cross tenant write allowed';
 exception when insufficient_privilege then null; end;
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000002',true);
do $$ begin
 if (select count(*) from public.projects) <> 0 then raise exception 'project isolation failed'; end if;
 begin
 insert into public.projects(workspace_id,name) values('00000000-0000-4000-8000-000000000012','Forbidden');
 raise exception 'viewer write allowed';
 exception when insufficient_privilege then null; end;
end $$;
rollback;
