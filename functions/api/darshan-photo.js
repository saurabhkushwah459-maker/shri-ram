// दर्शन के वीडियो की फोटो। सिर्फ सूची वाले वीडियो की ही फोटो देता है।
import{suchi}from'./_suchi.js';
export async function onRequestGet(ctx){
const q=new URL(ctx.request.url).searchParams,v=q.get('v')||'',n=q.get('n')||'',no=()=>new Response('',{status:404,headers:{'cache-control':'no-store'}});
if(!/^[\w-]{11}$/.test(v)||!/^[123]$/.test(n))return no();
if(!Object.values(await suchi(ctx)).some(x=>x.dd===v||x.tr===v))return no();
for(const s of q.get('s')==='h'?['hq']:['maxres','sd','hq']){const r=await fetch(`https://i.ytimg.com/vi/${v}/${s}${n}.jpg`,{cf:{cacheTtlByStatus:{'200-299':86400,'400-599':0}}});if(r.ok)return new Response(r.body,{headers:{'content-type':'image/jpeg','cache-control':'public,max-age=86400','x-naap':s}})}
return no()}
