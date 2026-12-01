'use strict';
const channels=[{name:'Organic',visits:12000,signup:2400,active:1560,trial:780,paid:312,spend:4800,mrr:18720},{name:'Paid search',visits:8000,signup:1200,active:660,trial:330,paid:132,spend:12000,mrr:9240},{name:'Referral',visits:4000,signup:1000,active:750,trial:450,paid:225,spend:3000,mrr:13500},{name:'Partners',visits:3000,signup:600,active:420,trial:252,paid:126,spend:5000,mrr:8820}];
const cohorts=[{month:'Jul',size:180,counts:[180,153,140,129,120]},{month:'Aug',size:210,counts:[210,185,170,159]},{month:'Sep',size:240,counts:[240,216,202]},{month:'Oct',size:260,counts:[260,239]},{month:'Nov',size:300,counts:[300]}];
const ratio=(a,b)=>b>0?a/b:null;
function funnel(rows){let keys=['visits','signup','active','trial','paid'];return keys.map((key,i)=>{let count=rows.reduce((s,r)=>s+r[key],0),prev=i?rows.reduce((s,r)=>s+r[keys[i-1]],0):count;return {key,count,conversion:ratio(count,prev),lost:prev-count};});}
function revenue(rows){return rows.map(r=>({...r,cac:ratio(r.spend,r.paid),roas:ratio(r.mrr,r.spend)}));}
function erf(x){let sign=Math.sign(x),a=Math.abs(x),t=1/(1+.3275911*a);return sign*(1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-a*a));}
function experiment(n1,c1,n2,c2){if(![n1,c1,n2,c2].every(Number.isSafeInteger)||n1<=0||n2<=0||c1<0||c2<0||c1>n1||c2>n2)throw Error('Enter valid integer counts');let a=c1/n1,b=c2/n2,p=(c1+c2)/(n1+n2),se=Math.sqrt(p*(1-p)*(1/n1+1/n2)),z=se?(b-a)/se:0,pvalue=se?Math.max(0,1-erf(Math.abs(z)/Math.SQRT2)):1;return {a,b,difference:b-a,lift:a?b/a-1:null,pvalue,adequate:[n1*p,n1*(1-p),n2*p,n2*(1-p)].every(x=>x>=5)};}
function retention(c){return c.counts.map(n=>ratio(n,c.size));}
function ice(i,c,e){if(![i,c,e].every(x=>Number.isFinite(x)&&x>=1&&x<=10))throw Error('ICE inputs must be 1–10');return i*c*e;}
if(typeof module!=='undefined')module.exports={channels,cohorts,ratio,funnel,revenue,experiment,retention,ice};