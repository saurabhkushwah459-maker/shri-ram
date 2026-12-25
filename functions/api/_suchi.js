// आज के दर्शन: मंदिर ट्रस्ट और दूरदर्शन के YouTube channel से हर तारीख का वीडियो ढूँढना
// Cloudflare में YT_KEY (YouTube Data API key) हो तो उससे, नहीं तो YouTube की खुली feed से।
const CH=[['dd','SjPe5kinQtwcyHcFJyyMfw'],['tr','IbhcJEGjI7fRfKiG_p0Mqg']];
const M=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'],p2=n=>String(n).padStart(2,'0');
export const tarikh=t=>{const m=/(\d{1,2})\s*(?:st|nd|rd|th)?[\s,]*(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?[\s,]*(20\d\d)/i.exec(t);return m?`${m[3]}-${p2(M.indexOf(m[2].toLowerCase())+1)}-${p2(m[1])}`:''};
const ram=t=>/ram\s*lalla|ramlalla|राम\s*लला/i.test(t)&&/aa?rti|darshan|आरती|दर्शन/i.test(t);
const xml=s=>s.replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&');
async function api(id,key){const r=await fetch(`https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=30&playlistId=UULV${id}&key=${key}`);if(!r.ok)throw Error('api '+r.status);return((await r.json()).items||[]).map(x=>[x.snippet.resourceId.videoId,x.snippet.title])}
async function feed(id){for(const q of['playlist_id=UULV'+id,'channel_id=UC'+id]){const r=await fetch('https://www.youtube.com/feeds/videos.xml?'+q);if(r.ok)return[...(await r.text()).matchAll(/<yt:videoId>([\w-]{11})<\/yt:videoId>[\s\S]*?<title>([^<]*)<\/title>/g)].map(m=>[m[1],xml(m[2])])}throw Error('feed')}
// YouTube की सूची न मिले तब के लिए, हाथ से डाले हुए वीडियो
const HAATH={'2026-12-24':{dd:'PmPad5x5k4w',tr:'hs8hRiCEIJQ'},'2026-12-25':{dd:'YzUtN4tYd6s',tr:'x6CGW9XD-kg'},'2026-12-26':{dd:'c7aSR3eFJag'}};
const aaj=()=>new Date(Date.now()+198e5).toISOString().slice(0,10);
export async function suchi(ctx){
const c=caches.default,k=n=>new Request(new URL('/api/_darshan-'+n,ctx.request.url)),h=await c.match(k('abhi'));if(h)return h.json();
const got=await Promise.all(CH.map(async([s,id])=>{try{return[s,ctx.env.YT_KEY?await api(id,ctx.env.YT_KEY).catch(()=>feed(id)):await feed(id)]}catch{return[s,null]}}));
const old=await c.match(k('purani')),o=old?await old.json():{},D={};
for(const[d,v]of[...Object.entries(HAATH).filter(x=>x[0]<=aaj()),...Object.entries(o)])D[d]={...D[d],...v};
for(const[s,l]of got)for(const[id,t]of l||[]){const d=ram(t)&&tarikh(t);if(d&&d<=aaj())(D[d]??={})[s]=id}
const out=Object.fromEntries(Object.entries(D).sort((a,b)=>a[0]<b[0]?1:-1).slice(0,5)),ok=got.some(x=>x[1]),
js=age=>new Response(JSON.stringify(out),{headers:{'content-type':'application/json','cache-control':'public,max-age='+age}});
ctx.waitUntil(Promise.all([c.put(k('abhi'),js(ok?(out[aaj()]?1200:300):120)),...(ok?[c.put(k('purani'),js(864e3))]:[])]));
return out}
