"use client";
import {useEffect,useState} from "react";
import {createClient,Session} from "@supabase/supabase-js";
const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const auth=url&&key?createClient(url,key):null;
type Item={id:string;name:string};
export default function Workspace(){
 const [session,setSession]=useState<Session|null>(null),[email,E]=useState(""),[password,P]=useState(""),[name,N]=useState(""),[items,I]=useState<Item[]>([]),[projects,J]=useState<Item[]>([]),[selected,S]=useState(""),[message,M]=useState("");
 useEffect(()=>{if(!auth)return;const {data:{subscription}}=auth.auth.onAuthStateChange((_event,s)=>{setSession(s);I([]);J([]);S("");});return ()=>subscription.unsubscribe()},[]);
 async function api(path:string,body?:object){if(!session)throw Error("Sign in first");const r=await fetch((process.env.NEXT_PUBLIC_API_URL||"http://localhost:8000")+path,{method:body?"POST":"GET",headers:{Authorization:"Bearer "+session.access_token,"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined});if(!r.ok)throw Error("Request failed ("+r.status+")");return r.json()}
 async function run(fn:()=>Promise<void>){try{await fn();M("Done")}catch(e){M(e instanceof Error?e.message:"Request failed")}}
 if(!auth)return <p>Configure Supabase to enable authenticated workspaces.</p>;
 return <section><h2>Authenticated workspace</h2>{!session?<form onSubmit={e=>{e.preventDefault();void run(async()=>{const {error}=await auth.auth.signInWithPassword({email,password});if(error)throw error;P("")})}}><label>Email <input type="email" required value={email} onChange={e=>E(e.target.value)}/></label><label>Password <input type="password" required value={password} onChange={e=>P(e.target.value)}/></label><button>Sign in</button></form>:<><button onClick={()=>void run(async()=>{const {error}=await auth.auth.signOut();if(error)throw error})}>Sign out</button> <button onClick={()=>void run(async()=>I(await api("/v1/workspaces")))}>Refresh workspaces</button><label>Name <input value={name} maxLength={100} onChange={e=>N(e.target.value)}/></label><button onClick={()=>void run(async()=>{await api("/v1/workspaces",{id:crypto.randomUUID(),name});I(await api("/v1/workspaces"))})}>Create workspace</button><ul>{items.map(i=><li key={i.id}><button onClick={()=>void run(async()=>{J(await api("/v1/workspaces/"+i.id+"/projects"));S(i.id)})}>{i.name}</button></li>)}</ul>{selected&&<><button onClick={()=>void run(async()=>{await api("/v1/workspaces/"+selected+"/projects",{id:crypto.randomUUID(),name});J(await api("/v1/workspaces/"+selected+"/projects"))})}>Create project with name above</button><ul>{projects.map(p=><li key={p.id}>{p.name}</li>)}</ul></>}</>}<p role="status">{message}</p></section>
}
