// नया रूप: समय के साथ बदलता रंग, "Animation कम करो", द्वार, और अंक का उड़कर गिनती में जाना
// रंग: subah (8-1), din (1-8), sandhya (8-1), raat (1-8)। यही 4 हिस्से samay.js के खेल वाले समय के भी हैं।
const PASAND=(k,d='')=>{try{return localStorage.getItem('shriram-'+k)??d}catch{return d}},pasandRakho=(k,v)=>{try{localStorage.setItem('shriram-'+k,v)}catch{}};
const RANG={subah:'#fff8ec',din:'#fffdf9',sandhya:'#3a1409',raat:'#14213d'},rangAbhi=()=>{const m=PASAND('rang','samay'),i=smNow().i;return m==='halka'?(i===2?'din':'subah'):m==='gehra'?(i===3||i===2?'sandhya':'raat'):['raat','subah','din','sandhya'][i]};
const rangLagao=()=>{const r=rangAbhi(),R=document.documentElement;if(R.dataset.rang!==r)R.dataset.rang=r;$('meta[name=theme-color]').content=RANG[r]};
rangLagao();setInterval(rangLagao,30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)rangLagao()});
act.rang=d=>{pasandRakho('rang',d.r);rangLagao();draw()};
// ---------- Animation कम करो ----------
const dheereLagao=()=>document.documentElement.classList.toggle('calm',PASAND('dheere')==='1');dheereLagao();
act.dheere=()=>{pasandRakho('dheere',PASAND('dheere')==='1'?'0':'1');dheereLagao();films();draw()};
// कमज़ोर phone: अपने आप चलने वाली सजावट (टिमटिमाहट, video) बंद। ज़रूरी animation चलती रहती है।
const halka=()=>document.documentElement.classList.contains('halka');
if((navigator.deviceMemory||8)<=2)document.documentElement.classList.add('halka');
const naapo=()=>{if(naapo.ho||halka()||calm())return;naapo.ho=1;let n=0,t0=0,l=0,d=0;const f=t=>{if(document.hidden){naapo.ho=0;return}if(!t0)t0=l=t;else{if(t-l>34)d++;l=t;n++}if(n<60)return requestAnimationFrame(f);if((t-t0)/60>26||d>20)document.documentElement.classList.add('halka')};setTimeout(()=>requestAnimationFrame(f),2500)};
// ---------- आवाज़ की इजाज़त: घंटी, जाप की ध्वनि और कंपन ----------
const ijazat=k=>PASAND(k,k==='kampan'?'1':'0')==='1';
act.ijazat=d=>{const v=!ijazat(d.k);pasandRakho(d.k,v?'1':'0');if(v&&d.k!=='kampan'&&!S.snd){S.snd=true;save()}if(v){if(d.k==='ghanti')SND.ghanta();if(d.k==='dhwani')naamBolo();if(d.k==='kampan')navigator.vibrate?.(30)}if($('#game').hidden)draw();else document.querySelectorAll(`[data-a=ijazat][data-k=${d.k}]`).forEach(b=>{b.classList.toggle('on',v);b.setAttribute('aria-pressed',v)})};
const naamBolo=()=>sfx('v-naam',.55);
// ---------- अंक उड़कर ऊपर की गिनती में जाए ----------
const udao=txt=>{const f=$('#fx'),t=$('#game').hidden?$('#yank'):$('#gp');if(calm()||!t)return toast(txt);const r=t.getBoundingClientRect();if(!r.width)return toast(txt);const e=document.createElement('b');e.className='ud';e.textContent=txt.replace(/ राम नाम$/,'');f.append(e);const q=e.getBoundingClientRect(),dx=r.left+r.width/2-q.left-q.width/2,dy=r.top+r.height/2-q.top-q.height/2;
e.animate([{transform:'scale(.5)',opacity:0},{transform:'scale(1)',opacity:1,offset:.25},{transform:'scale(1)',opacity:1,offset:.42},{transform:`translate(${dx}px,${dy}px) scale(.3)`,opacity:.5}],{duration:600,easing:'cubic-bezier(.4,0,.5,1)'}).onfinish=()=>{e.remove();t.animate([{transform:'scale(1.22)'},{transform:'none'}],{duration:180})}};
// ---------- द्वार ----------
const DWAR=(()=>{const s=$('#splash');let ho=0,band=[];const khatm=()=>{s.remove();band.forEach(f=>f());band=[]};
const kholo=()=>{if(ho)return;ho=1;if(ijazat('ghanti')&&S.snd){let b=0;const g=()=>{if(b)return;b=1;removeEventListener('pointerup',g,true);sfx('a-ghanta',.35,()=>SND.bell(0,.06))};getB('a-ghanta')?.then?.(()=>{if(ac?.state==='running')g()});addEventListener('pointerup',g,true)}
if(calm())return khatm();s.classList.add('khul');setTimeout(khatm,820)};
return{shuru(){s.onclick=kholo;setTimeout(kholo,1000)},baad(f){s.isConnected?band.push(f):f()}}})();
// ---------- सेटिंग का डिब्बा ----------
const togl=(a,k,n,on,s='')=>`<button class="tg ${on?'on':''}" data-a="${a}" ${k?`data-k="${k}"`:''} role="switch" aria-checked="${on}"><span><b>${n}</b>${s?`<small>${s}</small>`:''}</span><i aria-hidden="true"></i></button>`;
{const o=window.setBox;window.setBox=()=>{const m=PASAND('rang','samay');return o()+`<div class="setb"><h3>Theme</h3><div class="seg">${[['samay','समय के अनुसार'],['halka','हमेशा हल्की'],['gehra','हमेशा गहरी']].map(x=>`<button class="${m===x[0]?'on':''}" data-a="rang" data-r="${x[0]}" aria-pressed="${m===x[0]}">${x[1]}</button>`).join('')}</div>
<h3>आवाज़ और चाल</h3><div class="tgs">${togl('snd','','आवाज़',S.snd,'खेल और कहानी की सारी आवाज़ें')}${togl('bgm','','संगीत',bgmOn,'पीछे चलने वाली धीमी धुन')}${togl('ijazat','ghanti','मंदिर की घंटी',ijazat('ghanti'),'app खुलने पर')}${togl('ijazat','dhwani','जाप की ध्वनि',ijazat('dhwani'),'हर मनके पर धीमा राम')}${togl('ijazat','kampan','कंपन',ijazat('kampan'),'हर मनके पर हल्का सा')}${togl('dheere','','Animation कम करो',PASAND('dheere')==='1','पुराने phone और आँखों के आराम के लिए')}</div><button class="alt w" data-a="jaanch">आवाज़ जाँचो</button></div>`}}
