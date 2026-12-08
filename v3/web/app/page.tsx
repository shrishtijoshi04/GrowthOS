"use client";
import Workspace from "./workspace";
import {useState} from "react";
type Demo={source:string;events:{event_id:string;event_name:string;occurred_at:string}[]};
export default function Page(){
 const [data,setData]=useState<Demo|null>(null),[status,setStatus]=useState("Ready");
 async function load(){setStatus("Loading");try{const r=await fetch((process.env.NEXT_PUBLIC_API_URL||"http://localhost:8000")+"/v1/demo");if(!r.ok)throw Error();setData(await r.json());setStatus("Loaded");}catch{setStatus("API unavailable. Start the backend and retry.");}}
 return <main><header>GROWTHOS / V3</header><h1>Growth decision workspace</h1><p>Technical foundation · Synthetic sandbox</p><button onClick={load} disabled={status==="Loading"}>Load sample events</button><p role="status">{status}</p>{data&&<section><h2>Sample activity — synthetic</h2><table><thead><tr><th>Event</th><th>Time (UTC)</th></tr></thead><tbody>{data.events.map(e=><tr key={e.event_id}><td>{e.event_name}</td><td>{e.occurred_at}</td></tr>)}</tbody></table></section>}<Workspace/></main>
}
