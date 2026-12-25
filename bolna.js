// सब कुछ बोलकर: game का तरीका, सवाल, जवाब, पहेली, चौपाई, रामायण की बातें और नतीजे
const BOLA=(()=>{const T={},key=s=>String(s||'').replace(/\s+/g,' ').trim();DATA.quiz.forEach((q,i)=>{T[key(q.q)]=['q-'+i,'a-q'+i]});DATA.paheli.forEach((q,i)=>{T[key(q.q)]=['p-'+i,'a-p'+i]});DATA.chaupai.forEach((c,i)=>{T[key(c[0])]=['c-'+i]});DATA.katha.forEach((k,i)=>{T[key(k)]=['k-'+i]});return t=>T[key(t)]})();
let bolN=0,bolP='',bolA=null;const bolS={};
// एक के बाद एक बोलो। कोई और आवाज़ आ जाए तो रुक जाओ।
const bolo=async(l,wait=0)=>{const n=++bolN;if(!S.snd)return;l=l.filter(Boolean);l.forEach(x=>getB('v/'+x));if(wait)await new Promise(r=>setTimeout(r,wait));for(const x of l){if(n!==bolN||document.hidden)return;await voice('v/'+x);if(n!==bolN||!vo)return;const my=vo,k=vTok;while(vo===my)await new Promise(r=>setTimeout(r,60));if(n!==bolN||vTok!==k)return}};
const bolRok=()=>{bolN++;hush()};
const pick2=a=>a[Math.floor(Math.random()*a.length)];
// game खुलते ही तरीका बताओ (बार-बार नहीं)
for(const k of['mala','quiz','puzzle','memory','baan','shabd','rang','paheli','lekhan','dainik']){const o=GAMES[k];GAMES[k]=function(x){const r=o.call(GAMES,x);const id=k==='dainik'&&x?({aarti:'aarti',dhyan:'dhyan'}[x]||''):k,n=Date.now();if(id&&id!=='mala'&&!$('#ov').innerHTML&&n-(bolS[id]||0)>120000){bolS[id]=n;bolP='i-'+id}onStop(bolRok);scanG();return r}}
const spk=(e,ids)=>{if(e.nextElementSibling?.classList.contains('spk'))return;const b=document.createElement('button');b.type='button';b.className='spk';b.dataset.a='bolo';b.dataset.l=ids;b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 010 6M18 6.500a8 8 0 010 11"/></svg>सुनो';e.after(b)};
act.bolo=d=>{if(!S.snd){S.snd=true;save()}bolo([d.l])};
const scanG=()=>{const g=$('#game');if(g.hidden)return;const l=[];if(bolP){l.push(bolP);bolP=''}const q=g.querySelector('.q,.quote .y');if(q&&!q.dataset.bol){const b=BOLA(q.textContent);q.dataset.bol=1;if(b){bolA=b[1]||null;l.push(b[0]);const h=q.closest('.quote')||q;spk(h,b[0])}else bolA=null}if(l.length)bolo(l,l[0][0]==='i'?450:200)};
// सही जवाब बोला जाए, गलत पर चुप
const jawab=ok=>ok?bolo([pick2(['r-ok1','r-ok2']),bolA],420):bolRok();
new MutationObserver(m=>{scanG();const e=$('#qm');if(e&&!e.dataset.bol&&e.textContent.trim()){e.dataset.bol=1;if(bolA)jawab(!/^सही जवाब है/.test(e.textContent))}}).observe($('#game'),{childList:true,subtree:true,characterData:true});
{const o=act.gya;act.gya=(d,b)=>{const live=!(GY.busy||GY.cur<0);o(d,b);if(live&&bolA)jawab(!b.classList.contains('no'))}}
// नतीजे के डिब्बे
let ovB=null;new MutationObserver(()=>{const b=$('#ov .box');if(!b||b===ovB)return;ovB=b;const h=b.querySelector('h2')?.textContent||'',t=b.textContent;if(/नया स्तर मिला/.test(t))return bolo(['r-level'],1100);if(!b.querySelector('[data-a=again]'))return;const m=h.match(/^(\d+) \/ (\d+) सही/),nw=GM2.some(x=>x[0]===gnow.split(':')[0]);if(m)return bolo([+m[1]>m[2]/2?'r-jeet2':'r-har'],900);if(/थोड़ा सा|रह गया/.test(h))return bolo(['r-har'],500);if(!nw)bolo(['r-jeet2'],700)}).observe($('#ov'),{childList:true});
{const o=did;did=function(k,...a){const r=o(k,...a);if(k==='mala'&&ijazat('dhwani'))bolo(['r-mala'],900);return r}}
// घर पर आज की चौपाई के साथ "सुनो"
const scanV=()=>document.querySelectorAll('#v .quote .y').forEach(y=>{const b=BOLA(y.textContent),h=y.closest('.quote');if(b&&!h.querySelector('.spk')){spk(h.lastElementChild,b[0])}});
new MutationObserver(scanV).observe($('#v'),{childList:true});
