// चौपाई: पुरानी पोथी का पन्ना। उँगली से पन्ना असली काग़ज़ जैसा मुड़कर पलटता है।
DAILY.chaupai=()=>{const L=DATA.chaupai,n=L.length,aaj=L.indexOf(quote());let i=aaj,chalu=false;const W=8;// पन्ना 8 खड़ी पट्टियों से बना है, इसलिए गोल मुड़ता है
const pg=k=>{k=(k+n)%n;return`<div class="ppn"><p class="pno">${k===aaj?'आज की चौपाई':`पन्ना ${k+1} / ${n}`}</p><p class="pch" translate="no">${L[k][0].replace(/। /,'।<br>')}</p><i class="pbel"></i><p class="par">${L[k][1]}</p><p class="psr">श्रीरामचरितमानस, गोस्वामी तुलसीदास</p></div>`};
$('#game').innerHTML=`<div class="po"><header><button class="bk" data-a="gback" aria-label="वापस">‹</button><h1>पोथी</h1><span class="chip" id="gp" aria-label="अंक">${N(S.p)}</span></header><div class="pb" id="pb" tabindex="0" aria-live="polite"></div><footer><div class="pbt"><button class="bk" id="p0" aria-label="पिछला पन्ना">‹</button><button class="alt" id="ps"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 010 6M18 6.500a8 8 0 010 11"/></svg>सुनो</button><button class="bk" id="p1" aria-label="अगला पन्ना">›</button></div><button class="go w" id="cb"></button></footer></div>`;
const B=$('#pb'),cb=$('#cb');let khulaT=0;
const btn=()=>{const d=S.day.c.chaupai;cb.hidden=i!==aaj;cb.disabled=!d&&!khulaT;cb.textContent=d?'आज पढ़ चुके हो, नक्शे पर चलो':'पढ़ लिया'};
const rakh=()=>{B.innerHTML=`<div class="pa">${pg(i)}</div>`;btn()};rakh();if(!S.day.c.chaupai)later(5000,()=>{khulaT=1;btn()});else khulaT=1;
$('#ps').onclick=()=>act.bolo({l:'c-'+i});cb.onclick=()=>{if(S.day.c.chaupai)return act.quit();won('chaupai');upd();btn();later(1100,()=>act.quit())};
// मुड़ता पन्ना: d=1 आगे, -1 पीछे
const mod=d=>{const top=d>0?i:i-1,neeche=d>0?i+1:i,w=B.clientWidth/W;let h='';for(let k=W-1;k>=0;k--)h=`<div class="pt2" style="left:${k?w:0}px;width:${w+.6}px"><div class="pf"><div style="left:${-k*w}px;width:${w*W}px">${pg(top)}</div><i></i></div><div class="pk2"></div>${h}</div>`;
B.innerHTML=`<div class="pa">${pg(neeche)}</div><div class="pmo">${h}</div>`;const T=[...B.querySelectorAll('.pt2')],sh=[...B.querySelectorAll('.pf>i')],ch=B.querySelector('.pa');
// p: 0 सीधा, 1 पूरा पलटा। पहले किनारा उठता है, फिर पूरा पन्ना
return p=>{const base=-178*Math.pow(p,1.5),bend=Math.sin(p*Math.PI)*-11;let s=base;T.forEach((e,k)=>{const a=k?bend:base;e.style.transform=`rotateY(${a}deg)`;if(k)s+=bend;sh[k].style.opacity=Math.min(.6,Math.max(0,Math.abs(Math.sin(s*Math.PI/180))*.55))});ch.style.setProperty('--ch',(1-p)*.35)}};
const chala=(set,a,b,ms,ant)=>{if(calm()||ms<20){set(b);return ant()}let t0=0;const f=t=>{if(!B.isConnected)return;t0=t0||t;const u=Math.min(1,(t-t0)/ms);set(a+(b-a)*(u<.5?2*u*u:1-(-2*u+2)**2/2));u<1?requestAnimationFrame(f):ant()};requestAnimationFrame(f)};
const palto=d=>{if(chalu)return;bolRok();if(calm()){i=(i+d+n)%n;return rakh()}chalu=true;const s=mod(d);chala(s,d>0?0:1,d>0?1:0,450,()=>{i=(i+d+n)%n;chalu=false;rakh()})};
$('#p1').onclick=()=>palto(1);$('#p0').onclick=()=>palto(-1);B.onkeydown=e=>{if(e.key==='ArrowRight')palto(1);if(e.key==='ArrowLeft')palto(-1)};
// उँगली के साथ-साथ पन्ना
let g=null;B.onpointerdown=e=>{if(chalu)return;g={u:LF(e,B).u,d:0,p:0};try{B.setPointerCapture(e.pointerId)}catch{}};
B.onpointermove=e=>{if(!g||calm())return;const dx=LF(e,B).u-g.u;if(!g.d){if(Math.abs(dx)<.03)return;g.d=dx<0?1:-1;bolRok();g.s=mod(g.d)}g.p=g.d>0?Math.min(1,Math.max(0,-dx*1.15)):1-Math.min(1,Math.max(0,dx*1.15));g.s(g.p)};
B.onpointerup=B.onpointercancel=e=>{const q=g;g=null;if(!q)return;if(calm()){const dx=LF(e,B).u-q.u;if(Math.abs(dx)>.12)palto(dx<0?1:-1);return}if(!q.d)return;const haan=q.d>0?q.p>.22:q.p<.78,z=q.d>0?(haan?1:0):(haan?0:1);chalu=true;chala(q.s,q.p,z,Math.max(120,450*Math.abs(z-q.p)),()=>{if(haan)i=(i+q.d+n)%n;chalu=false;rakh()})}};
