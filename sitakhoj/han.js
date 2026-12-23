// हनुमान जी: पेंटिंग के टुकड़ों से बना चलता-फिरता शरीर। हर हड्डी का कोण: 0 नीचे, + आगे
import RIG from './rig.js';
const D=Math.PI/180,IM={};
for(const k in RIG){const i=new Image;i.src='a/h-'+k+'.webp';IM[k]=i}
export const hanReady=()=>Promise.all(Object.values(IM).map(i=>i.decode().catch(()=>{})));
const R={uarm:-56.8,farm:49.9,thigh:64.6,shin:18.4,gada:150},LEN={uarm:69,farm:74,thigh:68};
const dir=(a,l)=>[Math.sin(a*D)*l,Math.cos(a*D)*l];
const sole=a=>{const r=(R.shin-a)*D,c=Math.cos(r),s=Math.sin(r);return Math.max(34*s+117*c,-2*s+104*c,84*s+67*c)};
const mix=(a,b,t)=>a+(b-a)*t;
export const POSE0={lean:0,head:0,nu:-28,nf:62,fu:18,ff:70,nt:12,ns:-2,ft:-14,fs:-22,gd:172,tail:0,y:0,flap:0,rot:0,sq:0};
const P=o=>({...POSE0,...o});
export function pose(st,p,o={}){ // st हालत, p चक्र/समय
  const s=Math.sin(p),c=Math.cos(p);
  switch(st){
    case'run':{const leg=q=>{const S=Math.sin(q),C=Math.cos(q),t=12+46*S;return[t,t-(14+78*Math.max(0,C)**1.25+14*Math.max(0,-S))]},[nt,ns]=leg(p),[ft,fs]=leg(p+Math.PI);
      return P({lean:13+2*Math.sin(2*p),head:-7,nt,ns,ft,fs,nu:-14-40*s,nf:62-18*s,fu:8+46*s,ff:84+30*s,gd:158-14*s,y:-7*Math.abs(c),tail:1,flap:1})}
    case'walk':{const leg=q=>{const S=Math.sin(q),C=Math.cos(q),t=5+25*S;return[t,t-(6+38*Math.max(0,C))]},[nt,ns]=leg(p),[ft,fs]=leg(p+Math.PI);return P({lean:4,nt,ns,ft,fs,nu:-24-16*s,nf:58,fu:6+22*s,ff:46+14*s,gd:168-6*s,y:-3*Math.abs(c),tail:.4,flap:.4})}
    case'jump':return P({lean:10,head:-10,nt:84,ns:-4,ft:-6,fs:-62,nu:-62,nf:30,fu:118,ff:150,gd:150,tail:1,flap:.8});
    case'spin':return P({lean:24,nt:96,ns:-28,ft:78,fs:-46,nu:-20,nf:80,fu:60,ff:120,gd:140,rot:p,tail:1,flap:1});
    case'fall':return P({lean:4,head:6,nt:46,ns:-18,ft:4,fs:-42,nu:-96,nf:-20,fu:104,ff:120,gd:196,tail:-1,flap:-1});
    case'hit':return P({lean:-20,head:-16,nt:30,ns:-10,ft:20,fs:-30,nu:-70,nf:-10,fu:70,ff:100,gd:200,tail:-1});
    case'gada':{const k=p,a=k<.3?k/.3:1,b=k<.3?0:Math.min(1,(k-.3)/.28),e=b*b*(3-2*b),z=k>.75?(k-.75)/.25:0;return P({lean:mix(mix(4,-12,a),26,e)*(1-z),head:mix(-4,-10,e),nt:mix(14,52,e),ns:mix(-6,6,e),ft:mix(-14,-34,e),fs:mix(-24,-50,e),nu:mix(mix(-28,-150,a),58,e),nf:mix(mix(62,-215,a)+0,92,e),fu:mix(30,-40,e),ff:mix(90,10,e),gd:mix(mix(172,-150,a)+0,74,e),tail:1,flap:1})}
    case'slam':return P({lean:20,nt:88,ns:-10,ft:60,fs:-50,nu:128,nf:158,fu:140,ff:165,gd:p>.5?28:210,tail:-1,flap:-1});
    case'latak':return P({lean:-6+o.v*8,head:-8,nt:34+o.v*24,ns:-14,ft:8+o.v*20,fs:-44,nu:-30,nf:20,fu:168,ff:178,gd:120,tail:-1,flap:o.v});
    case'chadh':{return P({lean:8,head:-14,nt:62+26*s,ns:-16+10*s,ft:62-26*s,fs:-16-10*s,nu:-34,nf:18,fu:142+22*s,ff:164,gd:186,tail:.2})}
    case'ud':return P({lean:62+4*s,head:-44,nt:-58+6*s,ns:-74+5*s,ft:-66-6*s,fs:-86,nu:-62+4*s,nf:-36,fu:104+3*s,ff:98,gd:8,tail:1.6,flap:1.4});
    case'pranam':return P({lean:10,head:12,nt:8,ns:0,ft:-8,fs:-12,nu:6,nf:120,fu:20,ff:122,gd:-1,tail:.1});
    case'jeet':return P({lean:-6,head:-8,nt:16,ns:2,ft:-18,fs:-22,nu:158+3*s,nf:176+3*s,fu:44,ff:150,gd:178+4*s,tail:.6+.3*s,y:-3*Math.abs(s)});
    default:return P({lean:1.2*s,head:-1.5*s,nu:-30-1.5*s,nf:84+2*s,fu:14+2*s,ff:52+2*s,gd:186+2*s,tail:.15*s,y:0});
  }}
export const blend=(a,b,t)=>{const r={};for(const k in a)r[k]=mix(a[k],b[k]??a[k],t);return r};
const part=(x,k,X,Y,a,sx=1,dark)=>{const r=RIG[k],i=IM[k];x.save();x.translate(X,Y);x.rotate(a*D);if(sx!==1)x.scale(sx,1);x.drawImage(dark?dk(k):i,-r.p[0],-r.p[1]);x.restore()};
const DK={},dk=k=>DK[k]??=(()=>{const i=IM[k],c=document.createElement('canvas');c.width=i.naturalWidth||1;c.height=i.naturalHeight||1;const x=c.getContext('2d');x.drawImage(i,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='#38102a48';x.fillRect(0,0,c.width,c.height);if(!i.naturalWidth)queueMicrotask(()=>delete DK[k]);return c})();
// x,y = पैरों की जगह, h = ऊँचाई (game units), f = -1 बाईं ओर
export function drawHan(x,X,Y,h,f,q,T,o={}){
  const S=h/392,lean=q.lean,foot=(t,s)=>{const[a,b]=dir(t,LEN.thigh);return b+sole(s)};
  const hipY=-(o.air?168:Math.max(foot(q.nt,q.ns),foot(q.ft,q.fs)))+q.y;
  x.save();x.translate(X,Y);x.scale(S*f,S);if(o.sq)x.scale(1+o.sq,1-o.sq);if(q.rot){x.translate(0,hipY-40);x.rotate(q.rot);x.translate(0,-(hipY-40))}if(o.tilt){x.translate(0,hipY);x.rotate(o.tilt);x.translate(0,-hipY)}x.translate(0,hipY);
  const rot=(px,py,a)=>{const c=Math.cos(a*D),s=Math.sin(a*D);return[px*c-py*s,px*s+py*c]};
  // पूँछ
  {const b=rot(-46,-2,lean*.5),n=15,sg=14.5,w=q.tail,W=Math.min(1,Math.abs(w));let px=b[0],py=b[1];const pts=[[px,py]];for(let i=1;i<=n;i++){const u=i/n,k=u<.62?u/.62:1-(u-.62)/.38,e=k*k*(3-2*k),a0=-72-(u<.62?122*e:54+68*e),a1=w<0?-120-60*Math.min(1,u*2):-84-(u<.62?46*e:4+42*e),a=mix(a0,a1,W)+Math.sin(T*(2.4+W*6)-i*.5)*(3+7*u*(1+W));const[dx,dy]=dir(a-(w>1?14:0),sg);px+=dx;py+=dy;pts.push([px,py])}
   x.lineCap=x.lineJoin='round';const st=(c,m,oy)=>{x.strokeStyle=c;for(let i=0;i<n;i++){x.lineWidth=(15-7*i/n)*m;x.beginPath();x.moveTo(pts[i][0],pts[i][1]+oy);x.lineTo(pts[i+1][0],pts[i+1][1]+oy);x.stroke()}};st('#5a2413',1.28,0);st('#c9744c',1,0);st('#eba27a',.42,-1.6);
   const e=pts[n],g=pts[n-1];part(x,'gucch',e[0],e[1],Math.atan2(e[1]-g[1],e[0]-g[0])/D+180-28+Math.sin(T*6)*6)}
  const L=(px,py)=>rot(px,py,lean);
  // दूर वाला हाथ और पैर
  const arm=(sx,sy,u,fo,dark,g)=>{const e=dir(u,LEN.uarm),ex=sx+e[0],ey=sy+e[1],w=dir(fo,LEN.farm);if(!g){part(x,'farm',ex,ey,R.farm-fo,1,dark);part(x,'uarm',sx,sy,R.uarm-u,1,dark);return[ex+w[0],ey+w[1]]}g(ex+w[0],ey+w[1]);part(x,'uarm',sx,sy,R.uarm-u,1,dark);part(x,'farm',ex,ey,R.farm-fo,1,dark)};
  const leg=(hx,hy,t,s,dark)=>{const k=dir(t,LEN.thigh);part(x,'shin',hx+k[0],hy+k[1],R.shin-s,1,dark);part(x,'thigh',hx,hy,R.thigh-t,1,dark)};
  const fs=L(56,-92);arm(fs[0],fs[1],q.fu,q.ff,true);
  const ph=rot(16,20,lean*.45),pn=rot(-10,20,lean*.45);leg(ph[0],ph[1],q.ft,q.fs,true);
  part(x,'pelvis',0,0,lean*.45);leg(pn[0],pn[1],q.nt,q.ns,false);
  const fl=rot(4,20,lean*.45);part(x,'flap',fl[0],fl[1],lean*.3+q.flap*16+Math.sin(T*7)*(2+5*Math.abs(q.flap))+4,.92);
  part(x,'torso',0,0,lean);const hd=L(25,-125);part(x,'head',hd[0],hd[1],lean*.55+q.head);
  const ns=L(-32,-102);arm(ns[0],ns[1],q.nu,q.nf,false,(hx,hy)=>{if(q.gd!==-1&&!o.nogada){part(x,'gada',hx,hy,R.gada-q.gd);const g=dir(q.gd,95);o.tip&&(o.tip.x=X+(hx+g[0])*S*f,o.tip.y=Y+(hipY+hy+g[1])*S)}});
  x.restore()}
