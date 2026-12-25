// नया रूप: समय के साथ बदलता रंग, "Animation कम करो", द्वार, और अंक का उड़कर गिनती में जाना
// रंग का समय (भारत): सुबह 5-11, दोपहर 11-4, संध्या 4-7, रात 7-5
const PASAND=(k,d='')=>{try{return localStorage.getItem('shriram-'+k)??d}catch{return d}},pasandRakho=(k,v)=>{try{localStorage.setItem('shriram-'+k,v)}catch{}};
const RANG={subah:'#fef7e8',din:'#fffaf2',sandhya:'#4b2440',raat:'#0b1a3c'},ghanta=()=>new Date(Date.now()+smOff+198e5).getUTCHours(),rangAbhi=()=>{const m=PASAND('rang','samay'),h=ghanta(),r=h<5||h>=19?'raat':h<11?'subah':h<16?'din':'sandhya';return m==='halka'?(r==='din'?'din':'subah'):m==='gehra'?(r==='sandhya'?'sandhya':'raat'):r};
const rangLagao=()=>{const r=rangAbhi(),R=document.documentElement;if(R.dataset.rang!==r){const p=$('.nk .bg'),u=p&&getComputedStyle(p).backgroundImage;R.dataset.rang=r;if(p&&$('#game').hidden){draw();if(!calm()&&$('.nk')){const e=document.createElement('i');e.className='bg';e.style.backgroundImage=u;$('.nk .bg').after(e);e.animate([{opacity:1},{opacity:0}],{duration:2000}).onfinish=()=>e.remove()}}}$('meta[name=theme-color]').content=RANG[r]};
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
const udao=(txt,se)=>{const f=$('#fx'),t=$('#game').hidden?$('#yank'):$('#gp');if(calm()||!t)return toast(txt);const r=t.getBoundingClientRect();if(!r.width)return toast(txt);const e=document.createElement('b');e.className='ud';e.textContent=txt.replace(/ राम नाम$/,'');f.append(e);if(se){const o=se.getBoundingClientRect();e.style.cssText=`inset:${o.top+o.height/2-24}px auto auto ${o.left+o.width/2}px`}const q=e.getBoundingClientRect(),dx=r.left+r.width/2-q.left-q.width/2,dy=r.top+r.height/2-q.top-q.height/2;
e.animate([{transform:'scale(.5)',opacity:0},{transform:'scale(1)',opacity:1,offset:.25},{transform:'scale(1)',opacity:1,offset:.4},{transform:`translate(${dx*.25+(dx<0?40:-40)}px,${dy*.6}px) scale(.8)`,opacity:1,offset:.75},{transform:`translate(${dx}px,${dy}px) scale(.3)`,opacity:.5}],{duration:600,easing:'cubic-bezier(.4,0,.5,1)'}).onfinish=()=>{e.remove();t.animate([{transform:'scale(1.22)'},{transform:'none'}],{duration:180})}};
// ---------- द्वार और दर्शन: एक ही screen, अलग परतों में ----------
// रोज़ पहली बार पूरा (800ms), उसी दिन दोबारा छोटा (300ms)।
const DWAR=(()=>{const s=$('#splash'),naya=document.documentElement.classList.contains('naya');let ho=0,band=[],rukna=false,t0=0;const khatm=()=>{if(!s.isConnected)return;s.remove();document.body.classList.remove('darshan');band.forEach(f=>f());band=[];naapo()};
const aaj=()=>{const D=window.darshanAaj?.(),e=$('#splash .dwd');if(!e||!rukna)return;e.innerHTML=D?`<button data-a="darshan"><img src="${D.u}" alt="">रामलला के आज के दर्शन</button>`:'<p>श्री राम के पावन पथ पर चलें</p>'};
const band2=()=>{if(calm())return khatm();if(naya)return s.animate([{opacity:1},{opacity:0}],{duration:250,fill:'forwards'}).onfinish=khatm;s.animate([{opacity:1,transform:'none'},{opacity:0,transform:'scale(1.12)'}],{duration:350,easing:'ease-in',fill:'forwards'}).onfinish=khatm};
const kholo=()=>{if(ho)return;ho=1;const d=dk(),chhota=PASAND('dwar')===d;pasandRakho('dwar',d);if(chhota)s.classList.add('chhota');
if(ijazat('ghanti')&&S.snd){let b=0;const g=()=>{if(b)return;b=1;removeEventListener('pointerup',g,true);sfx('a-ghanta',.35,()=>SND.bell(0,.06))};getB('a-ghanta')?.then?.(()=>{if(ac?.state==='running')g()});addEventListener('pointerup',g,true)}
s.classList.add('khul');setTimeout(()=>{s.classList.add('khula');if(!rukna)setTimeout(band2,calm()?0:250)},calm()?50:chhota?300:800)};
return{shuru(r){rukna=r;if(r){document.body.classList.add('darshan');$('#splash .dwn').innerHTML=`${CTA('आज की यात्रा शुरू करो','data-a="yatra"')}<div class="dwd"></div>`;aaj()}else s.onclick=()=>{kholo()};
t0=Date.now();const im=[...s.querySelectorAll('img')],bas=()=>setTimeout(kholo,Math.max(0,(PASAND('dwar')===dk()?120:450)-(Date.now()-t0)));Promise.race([Promise.all(im.map(i=>i.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,2500))]).then(bas)},andar(){band2();if(tab!=='home')act.tab({t:'home'});else yatraJao()},aaj,baad(f){s.isConnected?band.push(f):f()}}})();
// ---------- सेटिंग का डिब्बा ----------
const togl=(a,k,n,on,s='')=>`<button class="tg ${on?'on':''}" data-a="${a}" ${k?`data-k="${k}"`:''} role="switch" aria-checked="${on}"><span><b>${n}</b>${s?`<small>${s}</small>`:''}</span><i aria-hidden="true"></i></button>`;
