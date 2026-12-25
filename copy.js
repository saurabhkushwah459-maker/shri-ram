// राम नाम कॉपी: एक पेज पर 11 नाम। खुली कॉपी में बायाँ और दायाँ पेज साथ दिखते हैं (1-2, 3-4 ... 99-100), 100 पेज = 1,100 नाम = एक कॉपी।
// सारी गिनती S.w (कुल लिखे नाम) से निकलती है, इसलिए कॉपी, पन्ना और नाम कभी आपस में गड़बड़ नहीं होते।
const KP=1100,PEJ=100;
const kpNaam=c=>'कॉपी '+N(c+1);
const kpHal=(w=S.w)=>{const c=Math.floor(w/KP),i=w%KP;return{c,i,k:Math.floor(i/PANNA),n:i%PANNA}};
// चालू पन्ने की लिखावट। गिनती आगे हो (दूसरे phone से लिखा) तो बाकी जगह छपा हुआ राम दिखता है।
const kpPanna=()=>{const n=kpHal().n,l=n?S.pg.slice(-n):[];while(l.length<n)l.unshift('');return S.pg=l};
// लिखावट से फ़ालतू बिंदु हटाओ: दिखने में वही, जगह करीब आठ गुना कम
const kpHalka=n=>String(n).split('|').map(s=>{const p=s.split(' ').map(q=>q.split(',').map(Number));if(p.length<3)return s;const r=new Uint8Array(p.length),f=(a,b)=>{let m=1.3,j=0;const[ax,ay]=p[a],dx=p[b][0]-ax,dy=p[b][1]-ay,L=Math.hypot(dx,dy);for(let i=a+1;i<b;i++){const d=L?Math.abs(dx*(ay-p[i][1])-(ax-p[i][0])*dy)/L:Math.hypot(p[i][0]-ax,p[i][1]-ay);if(d>m){m=d;j=i}}if(j){r[j]=1;f(a,j);f(j,b)}};r[0]=r[p.length-1]=1;f(0,p.length-1);return p.filter((_,i)=>r[i]).map(q=>q.join(',')).join(' ')}).join('|');
// ---------- भंडार ----------
// हर भरा पन्ना पहले इसी phone में (IndexedDB), फिर 20-20 की गड्डी में online खाते में। Net न हो तो बाद में अपने आप चढ़ता है।
const KPB=(()=>{let D=null,sy=null;const GD=20,yaad=new Map,own=()=>S.own||'',id=(c,b)=>'page-'+(1e9+c*100+b);
const khol=()=>D??=new Promise((r,j)=>{const q=indexedDB.open('shriram-copy',1);q.onupgradeneeded=()=>q.result.createObjectStore('p',{keyPath:'id'});q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)}).catch(()=>null);
const kaam=async(m,f)=>{const d=await khol();if(!d)return null;return new Promise((r,j)=>{const t=d.transaction('p',m),q=f(t.objectStore('p'));t.oncomplete=()=>r(q?.result);t.onerror=t.onabort=()=>j(t.error)})};
const sab=async()=>{const l=new Map(yaad);try{for(const x of await kaam('readonly',s=>s.getAll())||[])l.set(x.id,x)}catch{}return[...l.values()].filter(x=>x.o===own()||!x.o)};
const rakho=async x=>{yaad.set(x.id,x);try{await kaam('readwrite',s=>s.put(x));if(await khol())yaad.delete(x.id)}catch{}};
const chadhao=()=>sy??=(async()=>{await 0;try{if(!cloud||!ses)return;const g={};for(const x of await sab())if(x.u)(g[x.c+':'+Math.floor(x.k/GD)]??=[]).push(x);
for(const k in g){const[c,b]=k.split(':').map(Number),me=own(),d=cloud.doc('data/users/'+uid+'/'+id(c,b)),o=await d.get(),v=o.exists?o.data():{c,b,s:{}};for(const x of g[k])v.s[x.k]={n:x.n,t:x.t};await d.set(v);if(me!==own())return;for(const x of g[k])await rakho({...x,o:me,u:0})}}catch(e){console.warn('copy',e?.status||e)}finally{sy=null}})();
setInterval(()=>{if(!document.hidden&&navigator.onLine!==false)chadhao()},45000);
return{// सिर्फ़ इसी phone में रखे पन्ने, तुरंत
async phone(c){const r={};for(const x of await sab())if(x.c===c)r[x.k]=x.n;return r},async likho(c,k,n){await rakho({id:own()+'|'+c+'|'+k,o:own(),c,k,n,t:Date.now(),u:1});chadhao()},
// एक कॉपी के सारे पन्ने: phone वाले, online वाले, और इस सुविधा से पहले के पुराने पन्ने
async lao(c){const r={};if(c===0)[...pages].filter(p=>p.t&&Array.isArray(p.n)).sort((a,b)=>a.t-b.t).forEach((p,k)=>{r[k]=p.n});if(cloud&&ses)try{const l=await rest(`user_docs?uid=eq.${ses.uid}&id=in.(${[0,1,2,3,4].map(b=>id(c,b)).join(',')})&select=data`);for(const x of l)for(const k in x.data.s||{})r[k]=x.data.s[k].n}catch{}for(const x of await sab())if(x.c===c&&(x.u||!r[x.k]))r[x.k]=x.n;return r},
async saaf(){yaad.clear();try{await kaam('readwrite',s=>s.clear())}catch{}},chadhao}})();
// ---------- पन्ने का रूप ----------
const RMP=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="rmp" viewBox="30 40 300 170"><path d="${RAMP}"/></symbol></svg>`;
const khana=(n,i,g)=>n?`<svg viewBox="30 40 300 170" role="img" aria-label="राम">${lkRekha(n)}</svg>`:`<svg class="${i<g?'chh':'bin'}" ${i<g?'role="img" aria-label="राम"':'aria-hidden="true"'}><use href="#rmp"/></svg>`;
const khaneHTML=(n,g=n.length)=>[...Array(PANNA)].map((_,i)=>`<li>${khana(n[i],i,g)}</li>`).join('');
// खुली कॉपी: बायाँ पेज, दायाँ पेज। हर पेज के ऊपर उसका नंबर।
const kpPej=(k,n,g,on)=>`<section class="kpP${on?' on':''}" data-k="${k}"><header>पेज ${k+1}</header><ol>${khaneHTML(n,g)}</ol></section>`;
// पन्ना पलटना: दायाँ पन्ना बीच की सिलाई से घूमकर बाईं तरफ़ बैठता है, उसकी पीठ पर अगला बायाँ पेज होता है
const kpPalto=(B,h,ulta)=>new Promise(done=>{const t=document.createElement('div');t.innerHTML=h;const[nl,nr]=t.children,[l,d]=B.querySelectorAll(':scope>.kpP');if(calm()||!B.animate){l.replaceWith(nl);d.replaceWith(nr);return done()}
const o=document.createElement('div');o.className='palt';o.append(ulta?nr.cloneNode(true):d.cloneNode(true),ulta?l.cloneNode(true):nl.cloneNode(true));B.append(o);if(ulta)l.replaceWith(nl);else d.replaceWith(nr);
const f=[{transform:'rotateY(0deg)'},{transform:'rotateY(-180deg)'}];o.animate(ulta?f.reverse():f,{duration:700,easing:'cubic-bezier(.45,.05,.35,1)',fill:'forwards'}).onfinish=()=>{if(ulta)d.replaceWith(nr);else l.replaceWith(nl);o.remove();done()}});
// ---------- मुख्य पन्ने वाला हिसाब ----------
const kpCard=()=>{const h=kpHal(),t=Math.floor(h.i/KP*100);return`<button class="kpc" data-a="play" data-g="lekhan:copy" aria-label="${kpNaam(h.c)}: ${N(KP)} में से ${N(h.i)} राम नाम, मेरी कॉपियाँ देखो"><img src="roop/copy-chhoti.webp" alt="" width="316" height="330"><span><small>${kpNaam(h.c)}</small><b>${N(h.i)}<i> / ${N(KP)} राम नाम</i></b><span class="kpl"><i style="width:${Math.max(3,h.i/KP*100)}%"></i></span><span class="kpr"><em>पेज ${h.k+1} / ${PEJ}</em><em>${N(KP-h.i)} नाम बाकी</em></span></span><strong>${t}%</strong></button>`};
const KPN=()=>`<p class="kpn">हर नाम के ${PT('lekhan')} अंक मिलते हैं, और हर नाम विश्व राम नाम संकल्प में भी जुड़ता है।</p>`;
// ---------- जिल्द: नई कॉपी खोलो ----------
const kpJild=()=>{const h=kpHal();$('#game').innerHTML=`<div class="lk ml lkq kpj">${LKH('lkp','')}<div class="lka" role="img" aria-label="राम नाम कॉपी की लाल जिल्द, उस पर राम मंदिर"></div>${SHIR('राम नाम कॉपी')}<p class="kpg">${N(KP)} राम नाम</p><p class="kpn">एक पेज पर ${PANNA} नाम, पूरी कॉपी में ${PEJ} पेज।</p><div class="lkb">${CTA('कॉपी खोलो','data-a="kpkhol"')}<p class="kpk">${kpNaam(h.c)}</p></div></div>`};
let kpKhul=0;act.kpkhol=()=>{if(kpKhul)return;kpKhul=1;S.seen['kp'+kpHal().c]=1;save();const e=$('.kpj .lka'),aage=()=>{kpKhul=0;if($('.kpj')){lkLikho();if(!calm())$('.lkp')?.animate([{transform:'perspective(1100px) rotateY(-70deg)',transformOrigin:'0 50%',opacity:.3},{transform:'perspective(1100px)',transformOrigin:'0 50%',opacity:1}],{duration:420,easing:'cubic-bezier(.2,.7,.3,1)'})}};if(calm()||!e)return aage();e.animate([{transform:'none',opacity:1},{transform:'scale(1.16)',opacity:1,offset:.55},{transform:'scale(1.5)',opacity:0}],{duration:560,easing:'ease-in',fill:'forwards'});setTimeout(aage,540)};
// ---------- कॉपी पूरी ----------
const kpDin=c=>{const k=S.kc?.[c]||{};if(k.d)return k.d;const o=lkDin(),a=k.t0?dk(new Date(k.t0)):'0',b=k.t1?dk(new Date(k.t1)):dk();return Object.keys(o).filter(d=>d>=a&&d<=b).length};
const kpSamay=s=>{const m=Math.max(1,Math.round(s/60)),g=Math.floor(m/60);return g?`${g} घंटे${m%60?` ${m%60} मिनट`:''}`:`${m} मिनट`};
const kpPoori=c=>{const k=S.kc?.[c]||{},nai=S.w%KP===0&&c===kpHal().c-1;
$('#game').innerHTML=`<div class="lk ml lkq kpp">${LKH('lkp',lkAnk())}<p class="bdh">बधाई हो!</p>${SHIR(kpNaam(c)+' पूरी')}<div class="kpb"><img src="roop/copy-poori.webp" alt="फूलों से सजी पूरी हुई राम नाम कॉपी" width="752" height="642"><b>${kpNaam(c)}</b></div>
<div class="kpm"><i>${N(KP)}</i><p><b>${N(KP)} राम नाम</b>${PEJ} पेज आपने अपने हाथ से लिखे</p></div><div class="lkg tn"><div><b>${N(Math.max(1,kpDin(c)))}</b><small>दिन लिखा</small></div><div>${k.s&&!k.a?`<b class="chota">${kpSamay(k.s)}</b><small>कुल समय</small>`:`<b>${PEJ}</b><small>पेज</small>`}</div><div><b class="chota">${k.t1?new Date(k.t1).toLocaleDateString('hi-IN',{day:'numeric',month:'short'}):'पूरी'}</b><small>${k.t1?'पूरी हुई':'कॉपी'}</small></div></div>
<div class="lkb">${CTA('सम्मान-पत्र देखो',`data-a="kppatra" data-c="${c}"`)}<button class="alt w" data-a="play" data-g="${nai?'lekhan:likho':'lekhan:copy-'+c}">${nai?'नई कॉपी शुरू करो':'ये कॉपी खोलकर देखो'}</button><button class="lky" data-a="play" data-g="lekhan:copy">मेरी कॉपियाँ<span aria-hidden="true"> ›</span></button></div></div>`;
if(!S.seen['kpp'+c]){S.seen['kpp'+c]=1;save();pushp();if(ijazat('dhwani'))SND.bell(0,.08)}};
act.kppatra=d=>{ptr='copy';ptC=+d.c;act.tab({t:'patra'})};
// ---------- मेरी कॉपियाँ ----------
const kpSuchi=()=>{const h=kpHal(),L=[];for(let c=h.c;c>=0;c--)L.push(c);$('#game').innerHTML=`<div class="lk ml lkY kps">${LKH('lkp',lkAnk())}${SHIR('मेरी कॉपियाँ',`${N(h.c)} पूरी, कुल ${N(S.w)} राम नाम`)}<div class="kpa">${L.map(c=>{const p=c<h.c,t=S.kc?.[c]?.t1;return`<div class="${p?'pura':''}"><button data-a="play" data-g="lekhan:copy-${c}" aria-label="${kpNaam(c)} खोलो"><img src="roop/copy-chhoti.webp" alt="" width="316" height="330">${p?SAHI:''}</button><b>${kpNaam(c)}</b><small>${p?(t?new Date(t).toLocaleDateString('hi-IN',{day:'numeric',month:'long',year:'numeric'}):'पूरी हुई'):`${N(h.i)} / ${N(KP)} नाम`}</small><button class="lky" data-a="play" data-g="${p?'lekhan:puri-'+c:'lekhan:likho'}">${p?'सम्मान देखो':'आगे लिखो'}</button></div>`}).join('')}</div>${KPN()}</div>`};
const kpDekho=c=>{const h=kpHal(),w=c<h.c?KP:h.i,kitne=Math.max(1,Math.ceil(w/22));let k=c<h.c?0:kitne-1,P={},vy=0;
$('#game').innerHTML=`<div class="lk ml lkw kpd">${RMP}<div class="lkt">${LKH('lkp','')}<h1 class="likh">${kpNaam(c)}</h1><p class="kpk" id="kpx"></p></div><div class="lkp"><div class="kbk bada" id="kbk"></div></div><div class="lkb do"><button class="alt" data-a="kpj" data-n="-1">पिछला पन्ना</button><button class="cta" data-a="kpj" data-n="1"><span>अगला पन्ना</span>${TIR}</button></div></div>`;
const B=$('#kbk'),pej=j=>kpPej(j,j===h.k&&c===h.c?kpPanna():P[j]||[],Math.max(0,Math.min(PANNA,w-j*PANNA))),dono=()=>pej(2*k)+pej(2*k+1),nishan=()=>{$('#kpx').textContent=`पेज ${2*k+1} और ${2*k+2} / ${PEJ}`;const b=$$('[data-a=kpj]');b[0].disabled=k<=0;b[1].disabled=k>=kitne-1};
act.kpj=async d=>{const m=k+ +d.n;if(vy||m<0||m>=kitne)return;vy=1;k=m;nishan();await kpPalto(B,dono(),+d.n<0);if(B.isConnected)B.innerHTML=dono();vy=0};
let sx=null;B.onpointerdown=e=>{sx=LF(e,B).u};B.onpointercancel=()=>{sx=null};B.onpointerup=e=>{if(sx===null)return;const d=LF(e,B).u-sx;sx=null;if(Math.abs(d)>.12)act.kpj({n:d<0?1:-1})};
B.innerHTML=dono();nishan();KPB.lao(c).then(r=>{P=r;if(B.isConnected&&!vy)B.innerHTML=dono()})};
