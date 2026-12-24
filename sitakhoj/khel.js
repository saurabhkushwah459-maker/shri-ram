// सीता जी की खोज: side view वाला गेम। चित्र 3D में बने हैं, खेल 2D में चलता है।
import{pose,blend,drawHan,hanReady}from'./han.js';
import META from './meta.js';
import{S,sfx,voice,hush,music,amb,preload,unlock}from'./awaaz.js';
export const $=s=>document.querySelector(s),RN=(a,b)=>a+Math.random()*(b-a),CL=(v,a,b)=>Math.max(a,Math.min(b,v)),PI2=Math.PI*2,LP=(a,b,t)=>a+(b-a)*t;
export const cv=$('#c'),x=cv.getContext('2d',{alpha:false});
let DP=1,VW=500,VH=1000,SC=1,portrait=true;
export const view=()=>({VW,VH});
let dprCap=Math.min(2.25,devicePixelRatio||1);
export const resize=()=>{const w=innerWidth,h=innerHeight;portrait=h>w;DP=dprCap;cv.width=Math.round(w*DP);cv.height=Math.round(h*DP);if(portrait){VW=CL(520*(w/h)/.46,520,740);SC=cv.width/VW;VH=cv.height/SC}else{VH=680;SC=cv.height/VH;VW=cv.width/SC}VIG=null};
let VIG=null;addEventListener('resize',resize);
// ---------- चित्र ----------
const IM={};export const img=k=>IM[k]??=(()=>{const i=new Image;i.decoding='async';i.src='a/'+k+(META[k]?.j?'.jpg':'.webp');return i})(),ok=i=>i&&(i.getContext?i.width>0:i.complete&&i.naturalWidth>0);
export const taiyar=k=>ok(img(k));
export const loadAll=(l,f)=>{let n=0;return Promise.all(l.map(k=>{const i=img(k);return(i.complete?Promise.resolve():new Promise(r=>{i.onload=i.onerror=r})).then(()=>f?.(++n/l.length))}))};
let TH=null,TC={};
// रंगत: हर जगह की अपनी रोशनी
// raakh: जली हुई ज़मीन वाली जगहें
const RK=new Set(['g-mid','g-l','g-r','p-s','p-m','p-l']);
const tint=(k,mul,haze,ha,grad)=>{const k0=k;if(TH.raakh&&RK.has(k))k='x-'+k;const id=k+mul+haze+ha+(grad?grad[1]:'');if(TC[id])return TC[id];const i=img(k);if(!ok(i))return null;const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const q=c.getContext('2d');q.drawImage(i,0,0);if(mul){q.globalCompositeOperation='multiply';q.fillStyle=mul;q.fillRect(0,0,c.width,c.height);q.globalCompositeOperation='destination-in';q.drawImage(i,0,0)}q.globalCompositeOperation='source-atop';if(ha){q.globalAlpha=ha;q.fillStyle=haze;q.fillRect(0,0,c.width,c.height);q.globalAlpha=1}
if(grad){const l=q.createLinearGradient(0,c.height*(grad[0]),0,c.height);l.addColorStop(0,grad[1].slice(0,7)+'00');l.addColorStop(1,grad[1]);q.fillStyle=l;q.fillRect(0,0,c.width,c.height)}
const m=META[k0];if(m?.fl||m?.fr){q.globalCompositeOperation='destination-in';const l=q.createLinearGradient(0,0,c.width,0);if(m.fl){l.addColorStop(0,'#0000');l.addColorStop(.3,'#000')}else{l.addColorStop(.7,'#000');l.addColorStop(1,'#0000')}q.fillStyle=l;q.fillRect(0,0,c.width,c.height)}
return TC[id]=c};
const T1=k=>tint(k,TH.mul,TH.haze,TH.near||0,null)||null;
export const spr=(k,X,Y,o={})=>{const m=META[k],i=o.raw?img(k):T1(k);if(!ok(i))return;const s=o.s||1;x.save();x.translate(X,Y);if(o.r)x.rotate(o.r);x.scale((o.f?-1:1)*s*(o.sx||1),s*(o.sy||1));if(o.a!==undefined)x.globalAlpha*=CL(o.a,0,1);x.drawImage(i,-m.px,-m.py,m.w,m.h);x.restore()};
// पेंटिंग वाले पात्र: h ऊँचाई
export const ptr=(k,X,Y,h,o={})=>{const i=img(k);if(!ok(i))return;const w=h*i.naturalWidth/i.naturalHeight;x.save();x.translate(X,Y);if(o.r)x.rotate(o.r);x.scale((o.f?-1:1)*(o.sx||1),o.sy||1);if(o.a!==undefined)x.globalAlpha*=CL(o.a,0,1);if(o.flt)x.filter=o.flt;x.drawImage(i,-w*(o.ax??.5),-h*(o.ay??1),w,h);x.restore()};
const GL={};export const glow=(X,Y,r,c='255,190,80',a=1)=>{if(a<=0)return;const g=GL[c]??=(()=>{const k=document.createElement('canvas');k.width=k.height=96;const q=k.getContext('2d'),l=q.createRadialGradient(48,48,0,48,48,48);l.addColorStop(0,`rgba(${c},1)`);l.addColorStop(.3,`rgba(${c},.42)`);l.addColorStop(.6,`rgba(${c},.13)`);l.addColorStop(1,`rgba(${c},0)`);q.fillStyle=l;q.fillRect(0,0,96,96);return k})();x.save();x.globalCompositeOperation='lighter';x.globalAlpha*=CL(a,0,1);x.drawImage(g,X-r,Y-r,r*2,r*2);x.restore()};
export const txt=(t,X,Y,s=24,f='#ffe9bd',k='#3b0c04',al='center')=>{x.font=`${s}px "Yatra One",Mukta,"Noto Sans Devanagari",sans-serif`;x.textAlign=al;x.lineJoin='round';if(k){x.strokeStyle=k;x.lineWidth=s*.22;x.strokeText(t,X,Y)}x.fillStyle=f;x.fillText(t,X,Y)};
export const flame=(X,Y,s,T,ph=0)=>{glow(X,Y-s*.6,s*2.6,'255,120,30',.5+.08*Math.sin(T*13+ph));[['#e8361f',1],['#ff8a1c',.74],['#ffe27a',.44]].forEach(([c,k],i)=>{const h=s*k*(1.55+Math.sin(T*(11+i*3)+ph+i)*.22),w=s*k*.46,q=Math.sin(T*(8+i*2)+ph*1.7)*s*.2*k;x.fillStyle=c;x.beginPath();x.moveTo(X-w,Y);x.bezierCurveTo(X-w*1.35,Y-h*.45,X-w*.15+q*.4,Y-h*.55,X+q,Y-h);x.bezierCurveTo(X+w*.35+q*.4,Y-h*.55,X+w*1.35,Y-h*.4,X+w,Y);x.quadraticCurveTo(X,Y+w*.5,X-w,Y);x.fill()})};
// ---------- दुनिया ----------
export let W=null;export const p={};export const inp={x:0,y:0,j:0,jh:false,g:0,fl:false};
let T=0,cam={x:0,y:0,z:1,ox:0,oy:0},fx=[],sh=0,flash=0,slow=0,freeze=0,paused=false,talk=null,film=0,ending=0;
export const cur=()=>({T,cam,talk,ending,p,W});
export const setPaused=v=>{paused=v};
const HURT=5;
export const puff=(X,Y,n,o={})=>{for(let i=0;i<n&&fx.length<260;i++){const a=o.a!==undefined?o.a+RN(-.5,.5)*(o.sp??1):RN(0,PI2),v=RN(.3,1)*(o.v||160);fx.push({X:X+RN(-1,1)*(o.w||0),Y:Y+RN(-1,1)*(o.hh||0),vx:Math.cos(a)*v,vy:Math.sin(a)*v-(o.up||0),l:1,d:RN(.7,1.4)/(o.t||.8),c:[].concat(o.c||['#ffb01f','#f47b0b','#ffe58f'])[i%[].concat(o.c||[1,2,3]).length],s:RN(.6,1.3)*(o.s||4),g:o.g??420,k:o.k||'dot',q:RN(0,6)})}};
export const say=(t,X,Y,s=26,f='#ffe58f')=>fx.push({X,Y,vx:0,vy:-44,l:1,d:.8,k:'txt',t,s,c:f,g:0});
export const ring=(X,Y,r,c='#ffe58f',d=1.8)=>fx.push({X,Y,vx:0,vy:0,l:1,d,k:'ring',s:r,c,g:0});
export const shake=n=>{sh=Math.max(sh,n)},flashy=n=>{flash=n},slowmo=t=>{slow=t};
const part=(q,dt)=>{q.l-=dt*q.d;q.vy+=q.g*dt;q.X+=q.vx*dt;q.Y+=q.vy*dt;if(q.l<=0)return false;x.save();x.globalAlpha=Math.min(1,q.l*1.8);if(q.k==='txt'){const s=q.l>.85?1+(q.l-.85)*3:1;x.translate(q.X,q.Y);x.scale(s,s);txt(q.t,0,0,q.s,q.c)}else if(q.k==='ring'){x.strokeStyle=q.c;x.lineWidth=7*q.l;x.beginPath();x.arc(q.X,q.Y,q.s*(1-q.l)+4,0,PI2);x.stroke()}else if(q.k==='smoke'){x.globalAlpha=q.l*.38;x.fillStyle=q.c;x.beginPath();x.arc(q.X,q.Y,q.s*(2.1-q.l),0,PI2);x.fill()}else if(q.k==='spark')glow(q.X,q.Y,q.s*q.l*2.6,q.c,q.l);else if(q.k==='pet'){q.q+=dt*3;x.translate(q.X+Math.sin(q.q)*14,q.Y);x.rotate(q.q);x.fillStyle=q.c;x.beginPath();x.ellipse(0,0,q.s,q.s*.55,0,0,PI2);x.fill()}else if(q.k==='stone'){q.q+=dt*7;x.translate(q.X,q.Y);x.rotate(q.q);x.fillStyle=q.c;x.fillRect(-q.s,-q.s*.7,q.s*2,q.s*1.4);x.fillStyle='#ffffff2a';x.fillRect(-q.s,-q.s*.7,q.s*2,q.s*.5)}else{x.fillStyle=q.c;x.beginPath();x.arc(q.X,q.Y,q.s*q.l,0,PI2);x.fill()}x.restore();return true};
export const petals=(n=2)=>{if(fx.length>150)return;for(let i=0;i<n;i++)fx.push({X:cam.x+RN(-.6,.6)*VW,Y:cam.y-VH*.62,vx:RN(-20,20),vy:RN(90,170),l:1,d:.15,k:'pet',c:['#ff8a1c','#ffe58f','#f490ab','#e8361f'][i%4],s:RN(5,9),g:0,q:RN(0,6)})};
export const boom=(X,Y,n=14,c=['#a8825e','#7d5a3c','#c9a47c'])=>{puff(X,Y,n,{k:'stone',c,v:330,up:170,s:7,g:950,t:.9});puff(X,Y,7,{k:'smoke',c:'#d8c3a8',s:20,v:90,g:-30,t:.8});shake(9)};
// जमीन
const top=(X,py,pv=1e9)=>{let b=1e9;for(const s of W.sol)if(!s.off&&X>s.x&&X<s.x+s.w&&s.y>=py-26&&s.y<b)b=s.y;return b};
export const groundAt=X=>{let b=1e9;for(const s of W.sol)if(!s.off&&!s.ceil&&X>s.x&&X<s.x+s.w&&s.y<b)b=s.y;return b};
const BW=19,BH=96;
export const spawn=(X,Y,o={})=>Object.assign(p,{x:X,y:Y,vx:0,vy:0,f:1,on:false,jn:0,co:0,jb:0,inv:0,hp:HURT,st:'idle',ph:0,q:pose('idle',0),at:-1,sl:0,la:null,lc:0,cl:null,fly:false,pw:p.pw??1,canfly:p.canfly||false,big:1,bigT:1,dead:0,ride:null,auto:null,scr:null,spin:0,hitT:0,squ:0,kv:0,mg:0,vt:0,ub:0,cv:0,ct:0},o);
export const start=(lv,def,cp)=>{fx=[];sh=flash=slow=freeze=0;ending=0;talk=null;film=0;TC={};T=0;W=def;TH=def.th;W.lv=lv;W.got=W.got||0;W.gem=W.gem||[0,0,0];W.ank=W.ank||0;W.keys=W.keys||0;W.n0=W.coin.length;W.kz=1+Math.max(0,lv-2)*.055;p.canfly=!!W.udaan;p.pw=1;const s=cp>0&&W.cps[cp-1]?W.cps[cp-1]:null;W.cp=cp||0;spawn(s?s.x:W.sx,s?s.y:W.sy);p.fly=!!W.sky;W.cps.forEach((c,i)=>{c.on=i<W.cp});cam.x=p.x+60;cam.y=p.y-120;cam.z=1;W.done=false;hud();if(!s)W.intro?.();else W.wapas?.(cp);clampCam(1)};
export const hud=()=>{$('#hh').textContent='♥'.repeat(Math.max(0,p.hp))+'♡'.repeat(Math.max(0,HURT-p.hp));$('#hn').textContent=W.got;$('#an').textContent=W.ank;$('#ky').hidden=!W.chaabi;if(W.chaabi)$('#kn').textContent=W.keys+'/'+W.chaabi;document.querySelectorAll('#hg i').forEach((e,i)=>e.classList.toggle('on',!!W.gem[i]))};
export const ank=(n,X,Y)=>{W.ank+=n;if(X!==undefined)say('+'+n,X,Y,22,'#fff0b0');hud()};
const G={ank,get T(){return T},cam,p,get W(){return W},puff,say,ring,shake,flashy,slowmo,petals,boom,glow,spr,ptr,flame,txt,sfx,voice,groundAt,hud,hurt:(...a)=>hurt(...a),talk:(...a)=>baat(...a),film:v=>{film=v},finish:()=>finish(),RN,CL,LP,get x(){return x},get VW(){return VW},get VH(){return VH},later:(t,f)=>W.tm.push({t:T+t,f}),drawHan,pose};
export{G};
const hurt=(n=1,kx=0,silent)=>{if(p.inv>0||p.dead||ending||talk||p.scr||p.god)return false;if(p.kv>0&&!silent){p.kv=0;p.inv=1.2;sfx('gada',.7,.7);ring(p.x,p.y-55,120,'#8fd0ff');puff(p.x,p.y-55,16,{k:'spark',c:'140,200,255',s:7,v:220,g:0});say('कवच ने बचाया!',p.x,p.y-150,24);return true}p.hp-=n;p.inv=1.5;p.hitT=.32;p.vx=kx*300;p.vy=-330;p.la=p.cl=null;p.at=-1;sfx('chot',.8);shake(9);flash=.35;puff(p.x,p.y-60,12,{c:['#ffb0a0','#ff5a30']});navigator.vibrate?.(60);hud();if(p.hp<=0)die();return true};
const die=()=>{if(p.dead)return;p.dead=.01;sfx('haar',.7);W.maut=(W.maut||0)+1};
const respawn=()=>{const c=W.cp?W.cps[W.cp-1]:null;spawn(c?c.x:W.sx,c?c.y:W.sy);p.fly=!!W.sky;p.inv=2;W.onRespawn?.();cam.x=p.x+60;cam.y=p.y-120;flash=.7;hud()};
const finish=()=>{if(ending)return;ending=.01;inp.x=inp.y=0;W.onEnd?.()};
// संवाद
const baat=(l,f)=>{talk={l,i:-1,f,t:0};p.vx=0;agla()};
export const agla=()=>{if(!talk)return;talk.i++;const d=talk.l[talk.i];if(!d){const f=talk.f;talk=null;$('#bt').hidden=true;hush();f?.();return}talk.t=0;talk.end=Math.max(1.9,d.t.length*.068);const b=$('#bt');b.hidden=false;b.querySelector('b').textContent=d.n;b.querySelector('p').textContent=d.t;const im=b.querySelector('img');im.src=d.i||'a/face-hanuman.jpg';im.className=d.c||'';b.classList.toggle('r',!!d.r);if(d.v){talk.end=1e9;const my=d;voice(d.v).then(done=>{if(talk?.l[talk.i]===my)talk.end=done?talk.t+.35:Math.max(talk.t,Math.max(1.9,d.t.length*.075))})}d.f?.()};
// ---------- खिलाड़ी ----------
const move=(dt)=>{const g=2250;
  if(p.scr){p.scr(dt);return}
  const lock=talk||ending||W.lock,ix=p.vt>0?p.vd:lock?(p.auto??0):inp.x,iy=lock?0:inp.y;if(!lock||p.auto!==null)if(Math.abs(ix)>.15&&p.at<0||p.at>.75)if(Math.abs(ix)>.15)p.f=ix>0?1:-1;
  p.inv-=dt;p.hitT-=dt;p.lc-=dt;p.co-=dt;p.jb-=dt;p.vt-=dt;p.ub-=dt;p.kv=Math.max(0,p.kv-dt);p.mg=Math.max(0,p.mg-dt);const wantJ=!lock&&inp.j>0;if(wantJ){p.jb=.14;inp.j=0}
  if(p.at>=0){p.at+=dt/(p.at<.58?.34:.42)*(1);const k=p.at;if(!p.hitd&&k>.36){p.hitd=1;gada()}if(k>=1)p.at=-1}
  if(!lock&&inp.g>0){inp.g=0;if(p.at<0||p.at>.7){if(!p.on&&!p.fly&&!p.la&&!p.cl&&!p.sl){p.sl=.01;p.vy=-260;p.vx*=.3;sfx('ghoom',.6)}else if(!p.la&&!p.cl){p.at=0;p.hitd=0;sfx('ghoom',.6,RN(.9,1.1))}}}
  // उड़ान
  if(p.fly){const sp=W.sky?330:300;const tx=ix*sp+(W.wind?.(p.x,p.y)?.[0]||0)+(W.sky?.vx||0),ty=iy*sp+(W.wind?.(p.x,p.y)?.[1]||0);p.vx+=(tx-p.vx)*Math.min(1,dt*5);p.vy+=(ty-p.vy)*Math.min(1,dt*5);p.x+=p.vx*dt;p.y+=p.vy*dt;p.on=false;if(!W.sky&&(!inp.fl||p.pw<=0||lock)){p.fly=false;p.jn=1}else if(!W.sky)p.pw=Math.max(0,p.pw-dt*.3);if(Math.random()<dt*30)puff(p.x-p.f*30,p.y-60,1,{k:'spark',c:'255,190,80',s:5,v:30,g:0,t:.6});coll(dt);return}
  if(p.canfly&&!lock&&inp.fl&&p.pw>.12&&!p.on&&!p.cl&&!p.la){p.fly=true;p.sl=0;sfx('udaan',.5);return}
  if(p.canfly&&p.on)p.pw=Math.min(1,p.pw+dt*.55);
  // बेल पर झूलना
  if(p.la){const v=p.la,e=v.end();p.x=e.x;p.y=e.y+70;p.vx=v.vel*1.15;if(Math.abs(ix)>.3)v.push(Math.sign(ix),dt);if(p.jb>0){p.jb=0;p.la=null;p.lc=.45;p.vy=-640;p.vx=CL(v.vel*1.2+p.f*150,-520,520);p.jn=1;p.fling=.5;sfx('kood',.5);if(Math.abs(v.vel)>40)p.f=Math.sign(v.vel)}return}
  // लता पर चढ़ना
  // 'कूदो' से ही चढ़ना: दबाए रखो तो चढ़ते रहो, ऊपर पहुँचकर अपने आप किनारे पर। उल्टी दिशा का तीर दबाओ तो छोड़ दो
  if(p.cl){const c=p.cl,d=c.d||1;p.f=d;p.x+=(c.x-d*12-p.x)*Math.min(1,dt*14);if(p.jb>0){p.jb=0;p.cv=-480;sfx('pakad',.35,1.2)}p.cv+=((inp.jh&&!lock?-260:0)-p.cv)*Math.min(1,dt*6);p.vy=p.cv;p.y+=p.vy*dt;p.ph+=Math.abs(p.vy)*dt*.045;p.ct=ix*d<-.5?p.ct+dt:0;if(p.ct>.16){p.cl=null;p.lc=.4;p.ct=0;p.vy=-420;p.vx=-d*270;p.jn=1;return}if(p.y<c.y0+66){p.cl=null;p.lc=.6;p.vy=-740;p.vx=0;p.vt=.55;p.vd=d;p.jn=1;sfx('kood',.5)}else if(p.y>c.y1){p.cl=null;p.lc=.3}return}
  const sp=272*(W.tez||1),ac=p.on?13:7.5;if(p.fling>0)p.fling-=dt;if(p.sl)p.vx*=1-dt*3;else if(p.hitT<=0&&!(p.fling>0&&Math.abs(ix)<.2))p.vx+=(ix*sp*(p.at>=0&&p.on?.45:1)-p.vx)*Math.min(1,dt*(p.fling>0?2.5:ac));const w=W.wind?.(p.x,p.y);if(w){p.vx+=w[0]*dt*4;p.vy+=w[1]*dt*4}
  if(p.sl){p.sl+=dt;if(p.sl>.2)p.vy=1250}else p.vy+=g*dt*(p.vy<0&&!inp.jh&&!lock&&!(p.fling>0)&&!(p.vt>0)&&!(p.ub>0)?1.55:1)*(p.vy>0?1.12:1);p.vy=Math.min(p.vy,1250);
  if(p.jb>0&&!p.sl&&p.on&&p.lc<=0){const c=W.climb.find(c=>Math.abs(c.x-p.x)<56&&p.y>c.y0+80&&p.y-60<c.y1);if(c){p.cl=c;p.jb=0;p.cv=-420;p.y-=8;p.on=false;p.vx=0;p.jn=0;sfx('pakad',.6);return}}
  if(p.jb>0&&!p.sl){if(p.on||p.co>0){p.vy=-885;p.on=false;p.co=0;p.jb=0;p.jn=1;p.squ=-.16;sfx('kood',.45,RN(.95,1.08));puff(p.x,p.y,6,{k:'smoke',c:'#e6d2b2',s:8,v:70,g:-20,t:.5})}else if(p.jn<2){p.jn=2;p.vy=-790;p.jb=0;p.spin=.42;sfx('kood',.45,1.25);ring(p.x,p.y-20,46,'#ffe9bd',2.6);puff(p.x,p.y-10,8,{k:'spark',c:'255,200,90',s:5,v:110,g:0,t:.5})}}
  p.spin=Math.max(0,p.spin-dt);p.x+=p.vx*dt;const oy=p.y;p.y+=p.vy*dt;
  coll(dt,oy);
  // पकड़ो
  if(!p.on&&p.lc<=0&&!lock){for(const v of W.vine){const e=v.end();if(Math.hypot(e.x-p.x,e.y-(p.y-85))<46){p.la=v;v.kick(p.vx);p.sl=0;p.jn=0;sfx('pakad',.6);break}}for(const c of W.climb)if(Math.abs(c.x-p.x)<24&&p.y-50>c.y0&&p.y-60<c.y1&&p.vy>-700){p.cl=c;p.cv=Math.min(0,p.vy*.4);p.sl=0;p.jn=0;p.vx=0;sfx('pakad',.6);break}}
};
const coll=(dt,oy=p.y)=>{const was=p.on;p.on=false;p.ride=null;
  for(const s of W.sol){if(s.off)continue;const L=s.x,R=s.x+s.w,t=s.y,b=s.y+s.h;if(p.x+BW<=L||p.x-BW>=R||p.y<=t||p.y-BH>=b)continue;
    if(s.one){if(p.vy>=0&&oy<=t+10+Math.max(0,(s.vy||0)*dt+2)&&!p.fly){p.y=t;land(s,was)}continue}
    const pt=p.y-t,pb=b-(p.y-BH),pl=p.x+BW-L,pr=R-(p.x-BW),m=Math.min(pt,pb,pl,pr);
    if(m===pt||(pt<30&&p.vy>=0)){p.y=t;if(p.vy>=0)land(s,was)}else if(m===pb){p.y=b+BH;p.vy=Math.max(0,p.vy)}else if(m===pl){p.x=L-BW;if(p.vx>0)p.vx=0}else{p.x=R+BW;if(p.vx<0)p.vx=0}}
  if(p.x<W.x0+30){p.x=W.x0+30;p.vx=Math.max(0,p.vx)}if(p.x>W.x1-30){p.x=W.x1-30;p.vx=Math.min(0,p.vx)}
  if(!p.on&&was&&p.vy>=0)p.co=.11;
  if(p.fly&&W.sky){p.y=CL(p.y,W.sky.y0,W.sky.y1)}
  if(W.water!==undefined&&p.y>W.water+44&&!p.dead&&!p.scr){if(!p.wet){p.wet=1;sfx('chhap',.9);puff(p.x,W.water,26,{c:['#dff4ff','#8cc3e6','#fff'],up:260,a:-1.57,v:200,s:5})}girna()}else if(p.y>W.y1&&!p.dead)girna()};
const girna=()=>{if(p.dead)return;p.hp--;hud();if(p.hp<=0)return die();p.dead=.5;p.gir=1};
const land=(s,was)=>{if(!was&&p.vy>380){puff(p.x,p.y,5,{k:'smoke',c:'#e6d2b2',s:8,v:80,g:-20,t:.5});p.squ=.14;sfx('kadam',.6)}if(p.sl>.2){p.sl=0;dhamaka()}p.sl=0;p.vy=0;p.on=true;p.jn=0;p.fling=0;p.ride=s;s.step?.();if(s.dx)p.x+=s.dx};
const dhamaka=()=>{sfx('dham',1);shake(13);ring(p.x,p.y-6,170,'#ffd98a',2);puff(p.x,p.y,18,{k:'smoke',c:'#e0c9a4',s:15,v:240,a:-1.57,sp:3,g:0,t:.7});puff(p.x,p.y,10,{k:'stone',c:['#a8825e','#7d5a3c'],v:300,up:200,s:5,g:1000});p.squ=.22;navigator.vibrate?.(35);for(const e of W.ent)if(!e.dead&&e.hit&&Math.abs(e.x-p.x)<150&&Math.abs(e.y-p.y)<90)e.hit(2,Math.sign(e.x-p.x)||1,'dham')};
const gada=()=>{const X=p.x+p.f*62;for(const e of W.ent)if(!e.dead&&e.hit){const rx=e.rx||26,ry=e.ry||40;if((e.x-p.x)*p.f>-rx-18&&Math.abs(e.x-X)<66+rx&&Math.abs((e.cy??(e.y-40))-(p.y-55))<78+ry)if(e.hit(1,p.f,'gada')!==false){freeze=.045}}};
const anim=dt=>{let st,ph=p.ph,o;const v=Math.abs(p.vx);
  if(p.pose){st=p.pose;ph=T*4}else if(p.hitT>0)st='hit';else if(p.at>=0){st='gada';ph=p.at}else if(p.sl){st='slam';ph=p.sl>.2?1:0}else if(p.la){st='latak';o={v:CL(p.la.vel/300,-1,1)}}else if(p.cl)st='chadh';else if(p.fly)st=v>70||!W.sky?'ud':'ud';else if(!p.on&&p.co<=0){if(p.spin>0){st='spin';ph=(.42-p.spin)/.42*PI2}else st=p.vy<60?'jump':'fall'}else if(v>150)st='run';else if(v>22)st='walk';else st='idle';
  if(st==='run'||st==='walk')p.ph+=v*dt*(st==='run'?.0335:.05);if(st==='idle')ph=T*2.2;else if(st==='ud')ph=T*4;else if(st==='run'||st==='walk')ph=p.ph;
  if(st==='run'&&p.on){const k=Math.floor(p.ph/Math.PI);if(k!==p.stp){p.stp=k;sfx('kadam',.22,RN(.9,1.15));puff(p.x-p.f*16,p.y,2,{k:'smoke',c:'#e6d2b2',s:6,v:40,g:-20,t:.45})}}
  const t=pose(st,ph,o);p.q=blend(p.q,t,st==='gada'||st==='spin'?1:Math.min(1,dt*(st===p.st?22:16)));if(st==='spin')p.q.rot=t.rot;else p.q.rot=0;if(st==='pranam')p.q.gd=-1;else if(p.q.gd===-1||p.st==='pranam')p.q.gd=t.gd;p.st=st;p.squ*=Math.exp(-dt*11);p.big+=(p.bigT-p.big)*Math.min(1,dt*2.4)};
// ---------- कैमरा ----------
const clampCam=k=>{const Z=VH/cam.z,wv=VW/cam.z;let tx=p.x+(portrait?.17:.14)*wv*(W.sky?1.1:p.f)*(W.peechha?-.55:1),ty=p.y-(portrait?Z*.06:Z*.13)-40;if(W.camT){tx=W.camT[0];ty=W.camT[1]}cam.x+=(CL(tx,W.x0+wv/2,W.x1-wv/2)-cam.x)*k;cam.y+=(CL(ty,W.yc0??-1e9,W.yc1??1e9)-cam.y)*k};
// ---------- चलाना ----------
export const step=dt=>{if(paused||!W)return;if(freeze>0){freeze-=dt;return}if(slow>0){slow-=dt;dt*=.35}T+=dt;
  if(talk){talk.t+=dt;if(talk.t>talk.end)agla()}
  if(p.dead){p.dead+=dt;if(!p.gir){p.vy+=2000*dt;p.y+=p.vy*dt}else p.y+=p.wet?40*dt:300*dt;if(p.dead>1.25){const hp=p.gir?p.hp:HURT;p.gir=0;p.wet=0;respawn();p.hp=hp;hud()}}
  else{for(const s of W.sol)if(s.mv)s.mv(dt,T);move(dt)}
  anim(dt);for(const v of W.vine)v.step(dt);
  for(const e of W.ent)if(!e.dead&&(e.far||Math.abs(e.x-cam.x)<VW*1.6))e.step?.(dt,T,G);W.ent=W.ent.filter(e=>!e.rm);
  // राम नाम और गहने
  const cy=p.y-52*p.big;for(const c of W.coin)if(!c.t){let d=Math.hypot(c.x-p.x,c.y-cy);if(p.mg>0&&d<290&&!p.dead&&(!c.k||c.k==='kamal')){const k=Math.min(1,dt*9);c.x+=(p.x-c.x)*k;c.y+=(cy-c.y)*k;d*=1-k}if(d<46*p.big+(p.magnet||0)){c.t=1;if(c.k==='kamal'){ank(100,c.x,c.y-30);sfx('gehna',.45,1);puff(c.x,c.y,14,{k:'pet',c:['#ff9ac0','#ffd0e0'],v:140,g:120,s:6})}else if(c.k==='chaabi'){W.keys++;ank(200);sfx('gehna',.9);flash=.25;ring(c.x,c.y,110);say(`चाबी ${W.keys}/${W.chaabi}`,p.x,p.y-150,28);if(W.keys>=W.chaabi)W.onKeys?.()}else if(c.k==='kavach'){p.kv=14;sfx('khul',.4);ring(p.x,p.y-55,120,'#8fd0ff');say('कवच मिला!',p.x,p.y-150,26)}else if(c.k==='chumbak'){p.mg=12;sfx('shankh',.45);say('शंख: राम नाम खिंचे आएँगे!',p.x,p.y-150,22)}else if(c.k==='gem'){ank(500);W.gem[c.i]=1;sfx('gehna',.9);flash=.25;ring(c.x,c.y,110,'#ffe58f');puff(c.x,c.y,24,{k:'spark',c:'255,220,120',s:7,v:200,g:0,t:1});say(['सीता जी की पायल!','सीता जी की चूड़ामणि!','सीता जी का कंगन!'][c.i],p.x,p.y-150,26)}else if(c.k==='laddu'){p.hp=Math.min(HURT,p.hp+1);ank(50);sfx('naam',.7,.8);say('शक्ति मिली!',p.x,p.y-140,22);puff(c.x,c.y,10,{k:'spark',c:'255,200,90',s:5,v:120,g:0})}else{W.got++;W.ank+=10;W.kram=(T-(W.kt||0)<1.1?(W.kram||0)+1:0);W.kt=T;sfx('naam',.38,Math.pow(2,[0,2,4,7,9,12,14,16][Math.min(7,W.kram)]/12));puff(c.x,c.y,4,{k:'spark',c:'255,215,120',s:5,v:90,g:0,t:.5});if(p.canfly)p.pw=Math.min(1,p.pw+.04)}hud()}}
  for(let i=0;i<W.cps.length;i++){const c=W.cps[i];if(!c.on&&!p.dead&&Math.abs(p.x-c.x)<60&&Math.abs(p.y-c.y)<220&&i>=W.cp){c.on=true;c.t=T;W.cp=i+1;sfx('ghanta',.7);say('जय श्री राम!',c.x,c.y-190,26);puff(c.x,c.y-120,14,{k:'spark',c:'255,170,60',s:6,v:140,g:0});p.hp=Math.min(HURT,p.hp+1);hud();W.onSave?.(i+1)}}
  for(const t of W.trig)if(!t.d&&!p.dead&&p.x>t.x&&(t.y===undefined||p.y<t.y)&&(!t.c||t.c())){t.d=1;t.f(G)}
  W.step?.(dt,T,G);{const due=W.tm.filter(t=>T>=t.t);if(due.length){W.tm=W.tm.filter(t=>T<t.t);due.forEach(t=>t.f())}}
  if(ending)ending+=dt;clampCam(Math.min(1,dt*(W.sky?4:5.2)));cam.z+=((W.zoom||1)-cam.z)*Math.min(1,dt*1.6)};
// ---------- चित्र बनाना ----------
const lay=(k,par,base,sc,o={})=>{const m=META[k],i=tint(k,o.mul,o.haze||TH.haze,o.ha||0,o.grad);if(!ok(i))return;const w=m.w*sc,h=m.h*sc,Y=VH*.5+base-(cam.y-(W.yr||0))*par*.9-h;let X=-(((cam.x*par+(o.ox||0))%w)+w)%w;for(;X<VW;X+=w)x.drawImage(i,X,Y,w+.6,h);if(o.fill){x.fillStyle=o.fill;x.fillRect(0,Y+h-1,VW,Math.max(0,VH-Y-h+2))}return Y+h};
let STR=null;const dhaar=()=>STR??=(()=>{const c=document.createElement('canvas');c.width=64;c.height=256;const q=c.getContext('2d');for(let i=0;i<150;i++){const X=RN(0,64),L=RN(40,150),Y=RN(0,256);q.strokeStyle=`rgba(255,255,255,${RN(.08,.5)})`;q.lineWidth=RN(.6,2.6);for(const o of[-256,0,256]){q.beginPath();q.moveTo(X,Y+o);q.lineTo(X+RN(-1,1),Y+L+o);q.stroke()}}q.globalCompositeOperation='destination-in';const l=q.createLinearGradient(0,0,64,0);l.addColorStop(0,'#0000');l.addColorStop(.3,'#000');l.addColorStop(.7,'#000');l.addColorStop(1,'#0000');q.fillStyle=l;q.fillRect(0,0,64,256);return c})();
export const jharna=(X,Y,w,h,T,a=1)=>{const s=dhaar();x.save();x.globalAlpha*=a;x.beginPath();x.rect(X-w/2,Y,w,h);x.clip();const l=x.createLinearGradient(X-w/2,0,X+w/2,0);l.addColorStop(0,'#bfe3f200');l.addColorStop(.3,'#c4e6f470');l.addColorStop(.5,'#e4f6fc9a');l.addColorStop(.7,'#c4e6f470');l.addColorStop(1,'#bfe3f200');x.fillStyle=l;x.fillRect(X-w/2,Y,w,h);for(const[v,k]of[[1,1],[1.6,.7]]){const H=256*k;for(let y=Y-H+(T*260*v)%H;y<Y+h;y+=H)x.drawImage(s,X-w/2,y,w,H+1)}x.restore();x.save();x.globalAlpha*=.4*a;for(let i=0;i<4;i++){const q=(T*.7+i/4)%1;x.fillStyle='#eefaff';x.globalAlpha=(1-q)*.22*a;x.beginPath();x.arc(X+Math.sin(i*2.4)*w*.5,Y+h-q*w*.3,w*(.2+q*.42),0,PI2);x.fill()}x.restore()};
let SKY=null;const sky=()=>{if(!SKY||SKY.t!==TH){SKY=document.createElement('canvas');SKY.t=TH;SKY.width=8;SKY.height=256;const q=SKY.getContext('2d'),l=q.createLinearGradient(0,0,0,256);TH.sky.forEach((c,i)=>l.addColorStop(i/(TH.sky.length-1),c));q.fillStyle=l;q.fillRect(0,0,8,256)}x.drawImage(SKY,0,0,VW,VH);
  if(TH.taare){for(let i=0;i<50;i++){const a=.35+.6*Math.abs(Math.sin(T*.9+i*2.1));x.fillStyle=`rgba(255,250,230,${a*TH.taare})`;x.fillRect((i*97.3)%VW,(i*61.7)%(VH*.55),i%5?1.6:2.6,i%5?1.6:2.6)}}
  if(TH.sun){const[u,v,r,c]=TH.sun,X=VW*u,Y=VH*v-(cam.y-(W.yr||0))*.04;glow(X,Y,r*4.6,c,.5);x.fillStyle=TH.sunc||'#fffbe6';x.beginPath();x.arc(X,Y,r*.6,0,PI2);x.fill();glow(X,Y,r*1.7,c,.9)}
  if(TH.badal&&ok(img(TH.badalk||'b-badal'))){for(const[y,s,a,v]of[[.16,1.2,.8,9],[.3,.75,.55,5],[.07,.8,.5,14]]){const w=430*s,W2=w*1.7;for(let i=0;i<Math.ceil(VW/W2)+2;i++){const X=((i*W2-cam.x*.05*s-T*v)%(W2*(Math.ceil(VW/W2)+2))+W2*(Math.ceil(VW/W2)+2))%(W2*(Math.ceil(VW/W2)+2))-w;x.globalAlpha=a*TH.badal;x.drawImage(tint(TH.badalk||'b-badal',TH.badalc||null,'#fff',0),X,VH*y-(cam.y-(W.yr||0))*.05,w,w*.32)}}x.globalAlpha=1}};
let KR=null;const kiran=()=>{if(!TH.kiran)return;if(!KR){KR=document.createElement('canvas');KR.width=256;KR.height=256;const q=KR.getContext('2d'),d=q.createImageData(256,256);for(let Y=0;Y<256;Y++)for(let X=0;X<256;X++){const u=(X+Y*.42)/256*6.28,v=Math.max(0,.5+.5*Math.sin(u*2+.6)*Math.sin(u*3.0)+.25*Math.sin(u*5+1)-.28),i=(Y*256+X)*4,e=Math.min(1,X/50,(255-X)/50);d.data[i]=255;d.data[i+1]=228;d.data[i+2]=160;d.data[i+3]=255*v*v*(1-Y/256)**1.3*e*e}q.putImageData(d,0,0)}x.save();x.globalCompositeOperation='lighter';for(let i=0;i<2;i++){x.globalAlpha=TH.kiran*(2.1+.8*Math.sin(T*.45+i*2.4));const w=VW*1.5,X=((i*w*.8-cam.x*(.22+i*.1))%(w*1.6)+w*1.6)%(w*1.6)-w;x.drawImage(KR,X,-20,w,VH*.8);x.drawImage(KR,X+w*1.6,-20,w,VH*.8)}x.restore()};
// ज़मीन: ऊपर घास वाली परत, नीचे गहराती चट्टान
const TG=(k,r)=>r===0?tint(k,TH.mul,TH.haze,TH.near||0,[.35,TH.dark+'90']):tint(k,TH.mul,TH.dark,r===1?.56:.8,r===1?null:[0,TH.dark+'ff']);
const ground=s=>{const a=s.k==='c'?'c':'g',mm=META[a+'-mid'],ml=META[a+'-l'],mr=META[a+'-r'];if(!ok(img(a+'-mid'))||!ok(img(a+'-l'))||!ok(img(a+'-r')))return;const Y=s.y-mm.py,cl=cam.x-VW/2/cam.z-20,cr=cam.x+VW/2/cam.z+20,X0=s.x,X1=s.x+s.w,bot=Math.min(s.y+s.h,cam.y+VH/cam.z),hw=s.w/2,lw=Math.min(ml.w-ml.px,hw),cut=mm.py+44,H=mm.h-cut;
  for(let r=2;r>=0;r--){const y0=r?Y+mm.h+(r-1)*H-2*r:Y;if(y0>bot||y0+mm.h<cam.y-VH/cam.z)continue;const M=TG(a+'-mid',r),L=TG(a+'-l',r),R=TG(a+'-r',r),d=(i,m,X)=>r===1?(x.save(),x.translate(0,2*y0+H),x.scale(1,-1),x.drawImage(i,0,i.height*cut/m.h,i.width,i.height*(1-cut/m.h),X,y0-2,m.w+.6,H+2),x.restore()):r?x.drawImage(i,0,i.height*cut/m.h,i.width,i.height*(1-cut/m.h),X,y0,m.w+.6,H+2):x.drawImage(i,X,y0,m.w+.6,m.h),hh=r?H+2:mm.h;
    if(r===2){x.fillStyle=TH.dark;const q=y0+H;if(q<bot)x.fillRect(X0+14,q,s.w-28,bot-q)}
    x.save();x.beginPath();x.rect(X0+(s.nl?0:60),y0,s.w-(s.nl?0:60)-(s.nr?0:60),hh);x.clip();for(let q=X0;q<X1;q+=mm.w)if(q+mm.w>cl&&q<cr)d(M,mm,q);x.restore();
    if(!s.nl&&X0+ml.w>cl&&X0-40<cr){x.save();x.beginPath();x.rect(X0-ml.px,y0,ml.px+lw+2,hh);x.clip();d(L,ml,X0-ml.px);x.restore()}
    if(!s.nr&&X1-mr.w<cr&&X1+40>cl){x.save();x.beginPath();x.rect(X1-Math.min(mr.px,hw)-2,y0,mr.w,hh);x.clip();d(R,mr,X1-mr.px);x.restore()}}};
const naam=(X,Y,T,i)=>{const s=Math.cos(T*2.6+X*.02),w=Math.max(.16,Math.abs(s));glow(X,Y,34,'255,190,70',.42+.12*Math.sin(T*4+X));x.save();x.translate(X,Y+Math.sin(T*3+X*.03)*3);x.scale(w,1);x.fillStyle='#8a3d07';x.beginPath();x.arc(0,1.5,16.5,0,PI2);x.fill();x.fillStyle='#ffc83a';x.beginPath();x.arc(0,0,15.5,0,PI2);x.fill();x.strokeStyle='#fff0b0';x.lineWidth=1.8;x.beginPath();x.arc(0,0,12.6,0,PI2);x.stroke();if(w>.35)txt('राम',0,5.5,13.5,'#8f1d0c',null);x.restore()};
const CK={kamal:['x-kamal',22,'255,120,170'],chaabi:['x-chaabi',62,'255,210,90'],kavach:['x-kavach',46,'120,190,255'],chumbak:['x-shankh',32,'255,240,200']};
export const draw=dt=>{if(!W)return;x.setTransform(SC,0,0,SC,0,0);x.globalAlpha=1;
  // पीछे की परतें
  if(TH.gufa){x.fillStyle=TH.dark;x.fillRect(0,0,VW,VH);const m=META['c-mid'],i=tint('c-mid',TH.wall,TH.haze,.25);if(ok(i)){const s=1.5,w=m.w*s,h=(m.h-m.py-30)*s,sy=(m.py+30)/m.h*i.height;let X=-(((cam.x*.5)%w)+w)%w;for(;X<VW;X+=w){let Y=-(((cam.y*.5)%h)+h)%h,f=0;const n0=Math.floor(cam.y*.5/h);for(;Y<VH;Y+=h){if((n0+f)&1){x.save();x.translate(0,2*Y+h);x.scale(1,-1);x.drawImage(i,0,sy,i.width,i.height-sy,X,Y,w+1,h+1);x.restore()}else x.drawImage(i,0,sy,i.width,i.height-sy,X,Y,w+1,h+1);f++}}}x.fillStyle=TH.haze+'55';x.fillRect(0,0,VW,VH)}
  else{sky();const F=TH.far||{};const h0=VH*.5;
    lay('m-far',.05,h0*.17,.62,{mul:F.mul,ha:F.a??.52,haze:F.haze,grad:[.25,(F.haze||TH.haze)]});
    if(W.jh)for(const[X,Yo,w,h]of W.jh){const w0=1100,xx=((X-cam.x*.1)%w0+w0)%w0-120;jharna(xx,h0+Yo-(cam.y-(W.yr||0))*.1,w,h,T,.75)}
    lay('m-mid',.12,h0*.2,.62,{mul:F.mul,ha:(F.a??.52)*.72,haze:F.haze,ox:400,grad:[.35,(F.haze||TH.haze)],fill:F.haze||TH.haze});
    if(!W.sky){kiran();lay('m-hill',.24,h0*.29,.8,{mul:TH.mul,ha:.4,grad:[.55,TH.haze],fill:TH.haze});if(!TH.nojun)lay('m-jun',.42,h0*.37,.86,{mul:TH.mul2||TH.mul,ha:.36,grad:[.45,TH.mist||TH.haze],fill:TH.mist||TH.haze})}}
  // खेल वाली परत
  x.save();const Z=cam.z,sx=sh>0?RN(-sh,sh):0,sy=sh>0?RN(-sh,sh):0;sh=Math.max(0,sh-dt*30);x.translate(VW/2+sx,VH/2+sy);x.scale(Z,Z);x.translate(-cam.x,-cam.y);
  const cl=cam.x-VW/2/Z-340,cr=cam.x+VW/2/Z+340,ct=cam.y-VH/2/Z-60,cb=cam.y+VH/2/Z+60,vis=o=>o.x>cl&&o.x<cr;if(W.water!==undefined)jal(W.water,cl,cr,cb,false);
  W.back?.(T,G);for(const d of W.deco)if(vis(d))spr(d.k,d.x,d.y,{s:d.s,f:d.f,sx:1,r:d.sw?Math.sin(T*1.1+d.x)*.008:0,a:d.a});
  for(const c of W.climb)if(vis(c))for(let y=c.y0;y<c.y1;y+=300){x.save();x.beginPath();x.rect(c.x-40,c.y0-6,80,c.y1-c.y0+6);x.clip();spr('lata',c.x,y);x.restore()}
  for(const s of W.sol)if(s.x<cr&&s.x+s.w>cl&&!s.off&&!s.nodraw){if(s.k==='g'||s.k==='c')ground(s);else if(s.draw)s.draw(T,G);else if(s.k){const m=META[s.k];spr(s.k,s.x+s.w/2,s.y+(s.jh||0),{sx:s.w/s.nw,r:s.tr||0,a:s.al})}}
  for(const c of W.ceil)if(c.x<cr&&c.x+c.w>cl){x.fillStyle=TH.dark;x.fillRect(c.x,c.y-900,c.w,905);const m=META.stal;for(let q=c.x;q<c.x+c.w;q+=m.w)if(q+m.w>cl&&q<cr){const i=T1('stal');if(ok(i)){x.save();x.beginPath();x.rect(c.x,c.y-140,c.w,500);x.clip();x.drawImage(i,q,c.y-m.py*.55,m.w+.5,m.h);const ty=c.y-m.py*.55,l=x.createLinearGradient(0,ty,0,ty+62);l.addColorStop(0,TH.dark);l.addColorStop(1,TH.dark+'00');x.fillStyle=l;x.fillRect(q,ty-1,m.w+.5,63);x.restore()}}}
  for(const c of W.cps)if(vis(c)){const i=img('p-dhwaj');if(ok(i)){glow(c.x,c.y-130,c.on?110:40,'255,150,40',c.on?.5:.2);const h=170,w=h*i.naturalWidth/i.naturalHeight;x.save();x.translate(c.x-w*.12,c.y+4);if(!c.on)x.globalAlpha=.55;for(let k=0;k<20;k++){const q=k/20;x.drawImage(i,k*i.naturalWidth/20,0,i.naturalWidth/20,i.naturalHeight,k*w/20,-h+Math.sin(T*5-k*.42)*6*q,w/20+.6,h)}x.restore()}}
  for(const v of W.vine)if(vis(v))v.draw(T);
  for(const e of W.ent)if(e.bk&&(e.far||vis(e)))e.draw?.(T,G);
  for(const c of W.coin)if(!c.t&&vis(c)&&c.y>ct&&c.y<cb){if(c.k==='gem'){glow(c.x,c.y,80+8*Math.sin(T*3),'255,215,110',.75);ptr(['p-payal','p-chudamani','p-payal'][c.i],c.x,c.y+Math.sin(T*2.4)*6,c.i===1?56:40,{ay:.5,r:Math.sin(T*1.7)*.12,flt:c.i===2?'hue-rotate(18deg) saturate(1.3)':undefined})}else if(c.k==='laddu'){glow(c.x,c.y,44,'255,180,60',.6);ptr('p-laddu',c.x,c.y+Math.sin(T*3)*4,38,{ay:.5,r:Math.sin(T*2)*.3})}else if(c.k){const[k,h,g]=CK[c.k];glow(c.x,c.y,50,g,.6);ptr(k,c.x,c.y+Math.sin(T*3+c.x)*4,h,{ay:.5,r:Math.sin(T*2+c.x)*.1})}else naam(c.x,c.y,T)}
  for(const e of W.ent)if(!e.bk&&!e.fr&&(e.far||vis(e)))e.draw?.(T,G);
  
  hero(dt);
  for(const e of W.ent)if(e.fr&&(e.far||vis(e)))e.draw?.(T,G);
  if(W.water!==undefined)jal(W.water,cl,cr,cb,true);
  fx=fx.filter(q=>part(q,paused?0:dt));
  for(const d of W.front)if(d.x>cl&&d.x<cr)spr(d.k,d.x,d.y,{s:d.s,f:d.f});W.over?.(T,G);x.restore();
  // हवा में कण
  if(TH.kan){const[c,n,sz,v]=TH.kan;for(let i=0;i<n;i++){const X=((i*137.5-cam.x*(.5+i%5*.16)+Math.sin(T*.6+i)*36)%(VW+60)+VW+60)%(VW+60)-30,Y=((i*89.7-T*v*(1+i%3*.4)-cam.y*(.5+i%5*.12)+Math.cos(T*.5+i*2)*26)%(VH+60)+VH+60)%(VH+60)-30;glow(X,Y,sz*(1+i%4*.5),c,.35+.35*Math.sin(T*2+i*1.7))}}
  if(TH.barish)barish(dt);
  // आगे की धुंधली पत्तियाँ
  if(!TH.gufa&&!W.sky&&W.agla){for(const d of W.agla){const X=VW/2+(d.x-cam.x)*1.5,Y=d.up?-46:VH-(portrait?-40:-60)-(cam.y-(W.yr||0))*.4;if(X>-380&&X<VW+380){const i=chhaya(d.k);if(ok(i)){const m=META[d.k],s=d.s;x.save();x.translate(X,Y);if(d.up)x.scale(1,-1);x.rotate(Math.sin(T*.8+d.x)*.02);x.drawImage(i,-m.w*s/2,-m.h*s,m.w*s,m.h*s);x.restore()}}}}
  if(TH.andhera||W.andhera)raat();
  if(!VIG){VIG=document.createElement('canvas');VIG.width=64;VIG.height=128;const q=VIG.getContext('2d'),l=q.createRadialGradient(32,56,34,32,60,92);l.addColorStop(0,'#0000');l.addColorStop(1,TH.gufa?'#050210c0':'#1a0a1078');q.fillStyle=l;q.fillRect(0,0,64,128)}x.drawImage(VIG,0,0,VW,VH);
  if(p.canfly&&!W.sky&&p.pw<.995){const w=120,X=VW/2-w/2,Y=portrait?VH*.115:70;x.fillStyle='#2a0803aa';x.beginPath();x.roundRect(X-3,Y-3,w+6,14,7);x.fill();x.fillStyle=p.pw<.2?'#ff5a30':'#8fd0ff';x.beginPath();x.roundRect(X,Y,Math.max(8,w*p.pw),8,4);x.fill()}
  const ft=talk||film||ending>.2?1:0;bar+=(ft-bar)*Math.min(1,dt*5);if(bar>.01){x.fillStyle='#0a0408';const h=(portrait?VH*.055:VH*.09)*bar;x.fillRect(0,0,VW,h);x.fillRect(0,VH-h,VW,h)}
  if(flash>0){x.fillStyle=`rgba(255,250,225,${Math.min(1,flash)})`;x.fillRect(0,0,VW,VH);flash-=dt*1.6}
  if(p.dead>.75){x.fillStyle=`rgba(20,5,10,${CL((p.dead-.75)*2.6,0,1)})`;x.fillRect(0,0,VW,VH)}W.top?.(T,G,VW,VH);rasta()};
// ऊपर रास्ते की पट्टी: कहाँ तक पहुँचे
const STP=(()=>{const d=document.createElement('div');d.style.cssText='position:fixed;height:env(safe-area-inset-top,0px)';document.body.append(d);const h=d.offsetHeight;d.remove();return h})();
const rasta=()=>{if(talk||ending)return;const u=VH/innerHeight,w=Math.min(VW*.74,460),X=(VW-w)/2,Y=(74+STP)*u,k=q=>X+w*CL(q/W.x1,0,1);x.fillStyle='#2a0803a8';x.beginPath();x.roundRect(X-4,Y-4,w+8,12,6);x.fill();x.fillStyle='#ffb44a';x.beginPath();x.roundRect(X,Y-1,Math.max(6,k(p.x)-X),6,3);x.fill();for(const c of W.cps){x.fillStyle=c.on?'#ffe08a':'#ffe9bd77';x.beginPath();x.arc(k(c.x),Y+2,4,0,PI2);x.fill()}x.fillStyle='#fff6df';x.beginPath();x.arc(k(p.x),Y+2,8,0,PI2);x.fill();x.fillStyle='#d9601a';x.beginPath();x.arc(k(p.x),Y+2,5.5,0,PI2);x.fill()};
let bar=0;const CH={},chhaya=k=>CH[k+TH.dark]??=(()=>{const i=img(k);if(!ok(i))return CH[k+TH.dark]=undefined;const mk=s=>{const c=document.createElement('canvas');c.width=i.naturalWidth*s;c.height=i.naturalHeight*s;return c},a=mk(.09);a.getContext('2d').drawImage(i,0,0,a.width,a.height);const c=mk(.5),q=c.getContext('2d');q.imageSmoothingQuality='high';for(const[u,v]of[[-2,0],[2,1],[0,-2],[1,2]]){q.globalAlpha=.55;q.drawImage(a,u*2,v*2,c.width,c.height)}q.globalAlpha=1;q.globalCompositeOperation='source-atop';q.fillStyle=TH.dark;q.globalAlpha=.88;q.fillRect(0,0,c.width,c.height);return c})();
const jal=(y,cl,cr,cb,fr)=>{if(y-80>cb)return;x.save();if(!fr){const l=x.createLinearGradient(0,y-78,0,y+20),c=TH.jal;l.addColorStop(0,c[2]||'#cfeee6');l.addColorStop(1,c[0]);x.fillStyle=l;x.fillRect(cl,y-78,cr-cl,120);x.fillStyle='#ffffff55';for(let i=0;i<46;i++){const u=(i*.618)%1,Y=y-74+u*u*76,X=cl+((i*173.3+T*(6+u*22)-cam.x*(-.4+u*.0))%(cr-cl)+(cr-cl))%(cr-cl);x.globalAlpha=.25+.3*Math.sin(T*2+i);x.fillRect(X,Y,14+u*46,1+u*2)}x.globalAlpha=1}const l=x.createLinearGradient(0,y,0,y+240),c=TH.jal||['#3fa9b8','#0f3d5c'];if(fr){x.globalAlpha=.62}l.addColorStop(0,c[0]);l.addColorStop(1,c[1]);x.fillStyle=l;x.beginPath();x.moveTo(cl,cb+20);for(let X=cl;X<=cr+14;X+=14)x.lineTo(X,y+(fr?10:0)+Math.sin(X*.018+T*(fr?2:-1.5))*4+Math.sin(X*.043+T*1.7)*2.4);x.lineTo(cr,cb+20);x.fill();x.globalAlpha=fr?.7:.4;x.strokeStyle='#e9fbff';x.lineWidth=2;x.beginPath();for(let X=cl;X<=cr+14;X+=14){const Y=y+(fr?10:0)+Math.sin(X*.018+T*(fr?2:-1.5))*4+Math.sin(X*.043+T*1.7)*2.4;X===cl?x.moveTo(X,Y):x.lineTo(X,Y)}x.stroke();if(fr){x.globalAlpha=.25;x.lineWidth=2.5;for(let i=0;i<14;i++){const X=cl+((i*131+T*18)%(cr-cl)),Y=y+28+i*37%110;x.beginPath();x.moveTo(X,Y);x.lineTo(X+30+i%4*14,Y);x.stroke()}}x.restore()};
let hist=[];const hero=dt=>{if(p.hide)return;if(p.kv>0&&(p.kv>3||Math.sin(T*16)>0)){glow(p.x,p.y-56,100,'90,170,255',.55);x.strokeStyle='#bfe4ffcc';x.lineWidth=3;x.beginPath();x.ellipse(p.x,p.y-56,50,70,0,0,PI2);x.stroke()}if(p.mg>0&&(p.mg>3||Math.sin(T*16)>0))ptr('x-shankh',p.x,p.y-150+Math.sin(T*4)*4,24,{ay:.5});const g=p.on?p.y:groundAt(p.x);if(g<1e8&&g>=p.y-4){const d=CL(1-(g-p.y)/420,0,1);x.fillStyle=`rgba(20,6,10,${.36*d})`;x.beginPath();x.ellipse(p.x,g+3,30*d*p.big,6*d,0,0,PI2);x.fill()}
  glow(p.x,p.y-60*p.big,95*p.big,'255,200,100',(TH.gufa?.12:.2)+(p.fly?.25:0)+(p.big>1.1?.35:0));if(p.inv>0&&!p.dead&&Math.sin(T*34)<-.2)return;
  const tip={};let ty=0,tl=0;if(p.fly){tl=CL(p.vy/700,-.45,.45);ty=p.big*-22+Math.sin(T*2.6)*4}
  drawHan(x,p.x,p.y+ty+(p.on?3:0),122*p.big,p.f,p.q,T,{air:!p.on||p.la||p.cl||p.fly,sq:p.squ,tilt:tl,tip});
  if(p.at>=0&&p.at<.8||p.sl>.15){hist.push([tip.x,tip.y]);if(hist.length>9)hist.shift();x.save();x.globalCompositeOperation='lighter';x.lineCap='round';for(let i=1;i<hist.length;i++){x.strokeStyle=`rgba(255,${190+i*6},110,${i/hist.length*.5})`;x.lineWidth=i*3.4*p.big;x.beginPath();x.moveTo(...hist[i-1]);x.lineTo(...hist[i]);x.stroke()}x.restore()}else hist=[]};
// अंधेरा: रोशनी के गोले
let DKc=null;const raat=()=>{const s=.2;DKc??=document.createElement('canvas');const w=Math.ceil(VW*s),h=Math.ceil(VH*s);if(DKc.width!==w||DKc.height!==h){DKc.width=w;DKc.height=h}const q=DKc.getContext('2d');q.globalCompositeOperation='source-over';q.clearRect(0,0,w,h);q.fillStyle=W.andhera||TH.andhera;q.fillRect(0,0,w,h);q.globalCompositeOperation='destination-out';const hole=(X,Y,r,a=1)=>{const u=((X-cam.x)*cam.z+VW/2)*s,v=((Y-cam.y)*cam.z+VH/2)*s,R=r*s*cam.z;if(u<-R||u>w+R||v<-R||v>h+R)return;const l=q.createRadialGradient(u,v,R*.12,u,v,R);l.addColorStop(0,`rgba(0,0,0,${a})`);l.addColorStop(.55,`rgba(0,0,0,${a*.55})`);l.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=l;q.fillRect(u-R,v-R,R*2,R*2)};hole(p.x+p.f*30,p.y-60,(W.roshni||210)+Math.sin(T*5)*5);for(const e of W.ent)if(e.light&&!e.dead&&Math.abs(e.x-cam.x)<VW*1.3+400){const r=e.light(T);r&&hole(e.x,e.ly??e.y-40,r,.95)}for(const c of W.cps)if(c.on)hole(c.x,c.y-110,150);for(const c of W.coin)if(!c.t&&c.k)hole(c.x,c.y,70,.8);x.imageSmoothingEnabled=true;x.drawImage(DKc,0,0,VW,VH);
  // अंधेरे के ऊपर रंगीन चमक
  const sx=X=>(X-cam.x)*cam.z+VW/2,sy2=Y=>(Y-cam.y)*cam.z+VH/2;for(const e of W.ent)if(e.chamak&&!e.dead&&!e.rm){const X=sx(e.x);if(X>-260&&X<VW+260)e.chamak(X,sy2(e.ly??e.y-40),T)}
  if(KR||TH.kiran){}if(TH.nk){const K2=nil();x.save();x.globalCompositeOperation='lighter';for(let i=0;i<2;i++){x.globalAlpha=TH.nk*(.8+.3*Math.sin(T*.4+i*2));const w=VW*1.7,X=((i*w*.9-cam.x*.55)%(w*2)+w*2)%(w*2)-w;x.drawImage(K2,X,-20,w,VH*.95)}x.restore()}};
let NK=null;const nil=()=>NK??=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d'),d=q.createImageData(256,256);for(let Y=0;Y<256;Y++)for(let X=0;X<256;X++){const u=X+Y*.35,v=Math.max(0,Math.exp(-(((u-150)/16)**2))+.6*Math.exp(-(((u-205)/8)**2))+.4*Math.exp(-(((u-90)/6)**2))),i=(Y*256+X)*4;d.data[i]=120;d.data[i+1]=190;d.data[i+2]=255;d.data[i+3]=255*Math.min(1,v)*(1-Y/256)**1.1}q.putImageData(d,0,0);return c})();
const drops=[...Array(70)].map(()=>[Math.random(),Math.random(),RN(.7,1.3)]);const barish=()=>{x.strokeStyle='#cfe6ff66';x.lineWidth=1.3;x.beginPath();for(const d of drops){const X=((d[0]*VW*1.3-T*160-cam.x*.6)%(VW*1.3)+VW*1.3)%(VW*1.3),Y=((d[1]*VH+T*1150*d[2])%(VH+60));x.moveTo(X,Y);x.lineTo(X-5,Y+26*d[2])}x.stroke()};
export const ready=hanReady;
export const slower=()=>{if(dprCap>1){dprCap=Math.max(1,dprCap-.5);resize()}};
