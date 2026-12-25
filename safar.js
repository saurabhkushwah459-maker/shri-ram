// राम जी का सफ़र: login page की शुरुआत। उंगली से सरकाओ तो कहानी आगे चलती है:
// अयोध्या → वनवास → हनुमान जी की उड़ान → राम सेतु (ऊपर से) → राम बाण → दीपों वाली अयोध्या → खाता।
// सब कुछ एक canvas पर बनता है। P = सफ़र कहाँ तक पहुँचा (0 से END)।
window.SAFAR=(()=>{
const END=9.6,LAMBAI=8.2; // LAMBAI: पूरा सफ़र कितनी screen जितना लंबा है
const A='sitakhoj/a/',F='safar/',SRC={ghat:'b-ghat.jpg',lak:F+'lak.webp',sita:F+'sita.webp',rc:F+'ram-chal.webp',zameen:A+'g-mid.webp',door:A+'m-far.webp',pahad:A+'m-mid.webp',jungle:A+'m-jun.webp',t1:A+'t-1.webp',t2:A+'t-2.webp',t3:A+'t-3.webp',jh:A+'b-3.webp',b1:F+'badal1.webp',b2:F+'badal2.webp',b3:F+'badal3.webp',agbadal:'b-badal.webp',han:F+'hanuman.webp',yudh:'b-yudh.jpg',ram:F+'ram-baan.webp',rch:F+'ram-chhoda.webp',ravan:F+'ravan.webp',baan:'p-brahm.webp',ghar:'wide.jpg',darbar:'darbar.jpg',chauda:'ram-wide.jpg'};
// चलते पात्रों की पट्टी: [एक frame की चौड़ाई, ऊँचाई, एक कतार में कितने, कुल कितने]
const PAT={lak:[302,540,6,12],sita:[302,503,6,12],rc:[332,573,6,12],han:[848,620,5,10],ram:[581,840,4,8],ravan:[852,800,4,8]};
// लिखावट: [कब आए, कब जाए, बड़ी line, छोटी line, class]
const BOL=[
[1.35,2.95,'चौदह साल का वनवास','महल छूटा, मर्यादा नहीं छूटी।',''],
[3.2,4.15,'हनुमान जी सागर लाँघ गए','राम नाम लेकर, एक ही छलाँग में।','neel'],
[4.6,6.15,'पत्थर भी तैर गए','हर पत्थर पर राम नाम लिखा था।','ujla'],
[6.6,7.5,'एक राम बाण','और अधर्म का अंत।','ujla'],
[8.25,9.15,'राम जी घर लौट आए','पूरी अयोध्या में दीये जल उठे।','ujla']];
const I={},cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,R=(a,b,v)=>cl((v-a)/(b-a)),sm=t=>t*t*(3-2*t),S=(a,b,v)=>sm(R(a,b,v)),mix=(a,b,t)=>a+(b-a)*t;
let beej=7;const rn=()=>{beej=(beej*16807)%2147483647;return beej/2147483647};
const FONT=n=>`400 ${n}px "Yatra One",Mukta,"Noto Sans Devanagari",sans-serif`;
let L,box,st,cv,x,W=0,H=0,D=1,P=0,G=0,raf=0,pt=0,auto=0,kam=false,pichla=0;
const chitra=()=>{for(const k in SRC)if(!I[k]){const m=I[k]=new Image();m.decoding='async';const taiyaar=()=>{m.ok=true;if(k==='ravan')kanBanao();jaag()};m.onload=()=>m.decode().then(taiyaar,taiyaar);m.src=SRC[k]}};
const ok=k=>I[k]&&I[k].ok;
const put=(k,X,Y,w,h,a=1)=>{if(!ok(k)||a<=0)return;x.globalAlpha=a;x.drawImage(I[k],X,Y,w,h);x.globalAlpha=1};
const fr=(k,n,X,Y,w,h,a=1)=>{if(!ok(k)||a<=0)return;const[fw,fh,c,N]=PAT[k],i=((Math.floor(n)%N)+N)%N;x.globalAlpha=a;x.drawImage(I[k],i%c*fw,(i/c|0)*fh,fw,fh,X,Y,w,h);x.globalAlpha=1};
const cover=(k,cx=.5,cy=.5,z=1,a=1)=>{if(!ok(k))return;const m=I[k],s=Math.max(W/m.width,H/m.height)*z,w=m.width*s,h=m.height*s;put(k,(W-w)*cx,(H-h)*cy,w,h,a)};
// एक ही तस्वीर को आड़े में जोड़ते जाओ
const tile=(k,off,Y,h,a=1)=>{if(!ok(k)||a<=0)return;const m=I[k],w=m.width*h/m.height;x.globalAlpha=a;for(let X=-(((off%w)+w)%w);X<W;X+=w-.6)x.drawImage(m,X,Y,w,h);x.globalAlpha=1};
const rang=(c,a=1)=>{if(a<=0)return;x.globalAlpha=a;x.fillStyle=c;x.fillRect(0,0,W,H);x.globalAlpha=1};
const dhalan=(y0,y1,...c)=>{const g=x.createLinearGradient(0,y0,0,y1);c.forEach((k,i)=>g.addColorStop(i/(c.length-1),k));return g};
// गोल चमक की एक तस्वीर, बार-बार इस्तेमाल के लिए
const chamak=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff3c4');r.addColorStop(.18,'#ffc24acc');r.addColorStop(.5,'#ff7a1a40');r.addColorStop(1,'#ff5a0000');g.fillStyle=r;g.fillRect(0,0,64,64);return c})();
const glow=(X,Y,r,a)=>{x.globalAlpha=cl(a);x.drawImage(chamak,X-r,Y-r,r*2,r*2);x.globalAlpha=1};

// ---------- 1, 2: अयोध्या से वन ----------
const PHOOL=Array.from({length:26},()=>({x:rn(),y:rn(),s:.6+rn()*.8,v:.4+rn()*.6,c:['#f58a12','#ffc24a','#e4572e'][rn()*3|0]}));
const phool=(t,a,dx)=>{if(a<=0)return;x.globalAlpha=a;for(const f of PHOOL){const X=((f.x*1.3+t*.012*f.v-dx*f.v*.5)%1.3+1.3)%1.3*W-W*.15,Y=(f.y+t*.035*f.v)%1.1*H-H*.05,r=5*f.s;x.fillStyle=f.c;x.beginPath();x.ellipse(X+Math.sin(t*f.v+f.x*9)*12,Y,r,r*.55*(.4+.6*Math.abs(Math.sin(t*f.v*1.3+f.y*8))),t*f.v+f.x*6,0,7);x.fill()}x.globalAlpha=1};
// तीनों अलग-अलग पूरी तस्वीरें हैं। एक कदम में ज़मीन जितनी खिसकती है उतना ही पैर पीछे जाता है, इसलिए पैर फिसलते नहीं।
let chale=0,pv=0;const KADAM=124*.738;
const trio=(X,Y,s,d)=>{const q=d/(KADAM*s)*12;for(const[k,dx,py,f]of[['lak',-214,532,0],['sita',0,490,5],['rc',250,564,8]]){const[w,h]=PAT[k];x.fillStyle='#1c2a0650';x.beginPath();x.ellipse(X+dx*s,Y-4*s,w*s*.43,9*s,0,0,7);x.fill();fr(k,q+f,X+(dx-w/2)*s,Y-py*s,w*s,h*s)}};
const van=(p,t)=>{const u=Math.min(W,H*.62),d=Math.min(p,3.5)*W*1.05+(chale+=Math.min(.05,Math.max(0,t-pv))*u*.17),uth=S(3.05,3.95,p)*H*1.15,zy=H*.735,v=S(.55,1.35,p);pv=t;
rang(dhalan(0,zy,'#f7a53a','#ffd07a','#fff0c9'));
x.save();x.translate(0,uth);
if(v<1&&ok('ghat')){const m=I.ghat,s=Math.max(W*1.3/m.width,zy*1.12/m.height),w=m.width*s,h=m.height*s;put('ghat',(W-w)/2-Math.min(p,3)*W*.13,zy-h+H*.06,w,h)}
// पहला नाम: अयोध्या के आसमान में, फिर राह में पीछे छूटता हुआ
x.textAlign='center';x.textBaseline='middle';
if(p<1.6){const n=Math.min(W*.25,H*.17);x.font=FONT(n);x.fillStyle='#7d150b';x.fillText('श्री राम',W/2-p*W*.8,H*.2)}
if(v>0){rang(dhalan(0,zy,'#ffb84d','#ffdf9c','#fff3d4'),v);glow(W*.74,H*.25,u*.62,v*.9);
tile('door',d*.1,zy-H*.40,H*.42,v);x.globalAlpha=v*.45;x.fillStyle=dhalan(zy-H*.4,zy,'#ffdf9c00','#ffe7b0');x.fillRect(0,zy-H*.4,W,H*.42);x.globalAlpha=1;
tile('pahad',d*.22,zy-H*.235,H*.26,v);x.globalAlpha=v*.35;x.fillStyle='#ffe2a0';x.fillRect(0,zy-H*.235,W,H*.26);x.globalAlpha=1;
tile('jungle',d*.45+90,zy-H*.32,H*.345,v);x.globalAlpha=v*.6;x.fillStyle=dhalan(zy-H*.32,zy,'#ffcf7a00','#ffe0a0b0');x.fillRect(0,zy-H*.32,W,H*.33);x.globalAlpha=1;}
const pura=5.8*W;[['t2',2.9,.42],['t1',4.1,.47],['t3',5.3,.42]].forEach(([k,at,h])=>{if(!ok(k))return;const m=I[k],hh=H*h,w=m.width*hh/m.height,X=(((at*W-d)%pura)+pura)%pura-Math.max(w,W*.9);if(X<W&&X+w>0)put(k,X,zy-hh+H*.02,w,hh)});
if(ok('zameen')){const h=H*1.2;tile('zameen',d,zy-h*.05,h)}
// बड़ा जाप, यात्रियों के सिर के ऊपर से निकलता हुआ
if(v>0){x.font=FONT(H*(W>H?.08:.105));x.textAlign='left';x.fillStyle='#fffaeb';x.shadowColor='#5c150966';x.shadowBlur=10;x.fillText('सिया राम  जय राम  जय जय राम',W*1.05-(p-1.25)*(W*.6+H*.72),Math.max(H*.29,zy+H*.035-u*.72-H*.07));x.shadowBlur=0}
trio(W/2-u*.005,zy+H*.045,u*.94/764,d);
[['jh',3.1],['jh',4.5]].forEach(([k,at],i)=>{const w=u*.5,ch=5*W,X=(((at*W-d*1.25)%ch)+ch)%ch-w;if(X<W)put(k,X,zy+H*.175+i*6-w*.47,w,w*.47)});
x.fillStyle=dhalan(zy+H*.07,H,'#2a080300','#2a0803e0','#2a0803');x.fillRect(0,zy+H*.07,W,H-zy);
x.restore();phool(t,1-S(3,3.5,p),p)};

// ---------- 3: बादल और हनुमान जी ----------
const BADAL=Array.from({length:16},(_,i)=>({a:i*2.4+rn(),r:.12+rn()*.5,z:rn(),s:.8+rn()*.7}));
const BB=['b1','b2','b3','b2'],BR=[1.108,1.067,3.3,1.067];
const badal=(k,q)=>{if(q<=0||q>=1)return;BADAL.forEach((b,i)=>{const z=q*1.5-b.z*.5;if(z<=0||z>=1)return;const s=(.3+z*z*3.2)*b.s*Math.max(W,H*.7),r=(.15+z*1.5)*Math.max(W,H)*b.r,kk=k||BB[i%4],h=s/(k?3.12:BR[i%4]);put(kk,W/2+Math.cos(b.a)*r-s/2,H/2+Math.sin(b.a)*r-h/2,s,h,Math.sin(z*Math.PI)*.95)})};
const udaan=(p,t)=>{const a=S(3.05,3.5,p);rang(dhalan(0,H,'#1a9bf7','#58b9fb','#c9e9fd'),a);
for(let i=0;i<7;i++){const b=BADAL[i],w=W*(.7+b.s*.5),X=((b.a*.37-p*.5*(1+b.z)+9)%1.8-.6)*W,Y=((b.r*1.8+.08+(p-3.2)*.35*(1+b.z)))%1.15*H-H*.1;const j=i%4;put(BB[j],X,Y,w*(j===2?1.3:.8),w*(j===2?1.3:.8)/BR[j],a*.95)}
const q=R(3.2,4.2,p),u=Math.min(W,H*.62),w=u*1.02,h=w*.731,e=q+.115*Math.sin(q*Math.PI*2),X=mix(-w*1.05,W*1.08,e),Y=mix(H*.66,H*.22,q)-h/2+Math.sin(t*2)*5;
if(q>0&&q<1){x.save();x.translate(X+w/2,Y+h/2);x.rotate(-.05+Math.sin(t*1.3)*.02);x.strokeStyle='#ffffffb0';x.lineWidth=2;x.lineCap='round';for(let i=0;i<7;i++){const yy=(i-3)*h*.13,l=w*(.4+.3*Math.sin(i*5));x.beginPath();x.moveTo(-w*.55,yy);x.lineTo(-w*.55-l,yy);x.stroke()}fr('han',t*13,-w/2,-h/2,w,h);x.restore()}};

// ---------- 4: राम सेतु, ऊपर से ----------
let lehar=null,shila=[];
const taiyar=()=>{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');beej=11;g.lineCap='round';for(let i=0;i<150;i++){const X=rn()*512,Y=rn()*512,l=16+rn()*50,k=rn()*8-4;g.strokeStyle=`rgba(190,232,255,${.05+rn()*.16})`;g.lineWidth=1+rn()*2.4;for(const ox of[-512,0,512])for(const oy of[-512,0,512]){g.beginPath();g.moveTo(X+ox,Y+oy);g.quadraticCurveTo(X+ox+l/2,Y+oy+k*2,X+ox+l,Y+oy+k);g.stroke()}}lehar=c;
shila=[];for(let i=0;i<7;i++){const c=document.createElement('canvas');c.width=260;c.height=190;const g=c.getContext('2d'),n=11,pts=[];for(let j=0;j<n;j++){const a=j/n*Math.PI*2,e=.86+rn()*.14,q=Math.cos(a),w=Math.sin(a);pts.push([130+Math.sign(q)*Math.pow(Math.abs(q),.55)*118*e,95+Math.sign(w)*Math.pow(Math.abs(w),.55)*82*e])}
g.beginPath();pts.forEach((q,j)=>{const m=pts[(j+1)%n],mx=(q[0]+m[0])/2,my=(q[1]+m[1])/2;j?g.quadraticCurveTo(q[0],q[1],mx,my):g.moveTo(mx,my)});g.quadraticCurveTo(...pts[0],(pts[0][0]+pts[1][0])/2,(pts[0][1]+pts[1][1])/2);g.closePath();
const q=g.createLinearGradient(20,0,220,190);q.addColorStop(0,['#d9b98e','#cfae86','#dcc09a'][i%3]);q.addColorStop(1,['#8d6a48','#80613f','#97744f'][i%3]);g.fillStyle=q;g.fill();g.save();g.clip();for(let j=0;j<220;j++){g.fillStyle=rn()>.5?'#fff2d222':'#3b1c0826';g.beginPath();g.ellipse(rn()*260,rn()*190,2+rn()*13,1+rn()*6,rn()*3,0,7);g.fill()}g.lineWidth=12;g.strokeStyle='#4a260c55';g.stroke();g.restore();
g.font=FONT(82);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff0cc80';g.fillText('राम',131,100);g.fillStyle='#a8200f';g.fillText('राम',130,97);shila.push(c)}};
const PANKTI=30,SHILA=(()=>{beej=23;const l=[];for(let r=0;r<PANKTI;r++){const n=r%2?3:2;let w=Array.from({length:n},()=>.85+rn()*.3);const s=w.reduce((a,b)=>a+b);let X=-.5;w.forEach(q=>{q/=s;l.push({r,X:X+q/2,w:q,k:rn()*7|0,o:rn()*.7,g:rn()*.08-.04});X+=q})}return l})();
// ऊपर से दिखता वानर: पूँछ, कंधे, सिर, सोने का मुकुट, कोई-कोई पत्थर उठाए
const vanar=(X,Y,s,f,p)=>{x.save();x.translate(X,Y);x.rotate(Math.sin(f)*.1);x.lineCap='round';x.fillStyle='#1b0a0338';x.beginPath();x.ellipse(s*.14,s*.16,s*.5,s*.42,0,0,7);x.fill();x.strokeStyle='#6d3d1a';x.lineWidth=s*.11;x.beginPath();x.moveTo(0,s*.25);x.bezierCurveTo(s*.1,s*.7,-s*.4,s*.7,-s*.28,s*1.05);x.stroke();
x.lineWidth=s*.17;x.beginPath();x.moveTo(-s*.33,0);x.lineTo(-s*.4,-s*(.32+.1*Math.sin(f)));x.moveTo(s*.33,0);x.lineTo(s*.4,-s*(.32-.1*Math.sin(f)));x.stroke();x.fillStyle='#c8391f';x.beginPath();x.ellipse(0,s*.24,s*.3,s*.2,0,0,7);x.fill();x.fillStyle='#8a5227';x.beginPath();x.ellipse(0,0,s*.44,s*.27,0,0,7);x.fill();
if(p)x.drawImage(shila[p%7],-s*.6,-s*.85,s*1.2,s*.88);else{x.fillStyle='#6d3d1a';x.beginPath();x.arc(-s*.2,-s*.14,s*.08,0,7);x.arc(s*.2,-s*.14,s*.08,0,7);x.arc(0,-s*.13,s*.2,0,7);x.fill();x.strokeStyle='#ffcf4a';x.lineWidth=s*.09;x.beginPath();x.arc(0,-s*.13,s*.19,Math.PI*1.12,Math.PI*1.88);x.stroke();x.fillStyle='#ffcf4a';x.beginPath();x.moveTo(-s*.07,-s*.3);x.lineTo(0,-s*.47);x.lineTo(s*.07,-s*.3);x.fill()}x.restore()};
const setu=(p,t)=>{if(!lehar)taiyar();const z=mix(1,.5,S(5.75,6.45,p)),bw=Math.min(W*.56,H*.34),rh=bw*.33,b=R(4.25,5.85,p)*(PANKTI+1.5),cam=Math.max(1.2*rh,Math.min(b,PANKTI)*rh-H*.2);
rang(dhalan(0,H,'#0a4f8f','#0b5fa3','#083a72'));x.save();x.translate(W/2,H*.6);x.scale(z,z);x.translate(-W/2,-H*.6);
const m=512,ox=W/2-W/2/z-40,oy=H*.6-H*.6/z-40,bx=W+W/z,by=H+H/z;
[[.5,8,1],[1,-13,.8]].forEach(([v,s,a],i)=>{x.globalAlpha=a;const sx=((t*s)%m+m)%m,sy=((cam*(i?1:.92)+t*6)%m+m)%m;for(let X=ox-m+sx;X<bx;X+=m)for(let Y=oy-m+sy;Y<by;Y+=m)x.drawImage(lehar,X,Y)});x.globalAlpha=1;
const Yr=r=>H*.62-r*rh+cam;
// झाग
const jag=Math.max(0,Math.min(b-1,PANKTI)),top=Yr(jag)+rh*.4,bot=Math.min(Yr(-1),by);if(bot>top)for(const s of[-1,1])for(const[o,l,a]of[[.1,9,.5],[.05,5,.9]]){x.strokeStyle=`rgba(235,250,255,${a})`;x.lineWidth=l;x.lineJoin='round';x.beginPath();for(let Y=top;Y<=bot+12;Y+=12){const wy=Y-cam,X=W/2+s*(bw*(.5+o*.35)+Math.sin(wy*.045+t*1.6+s)*bw*.022+Math.sin(wy*.11-t*2)*bw*.014);Y===top?x.moveTo(X,Y):x.lineTo(X,Y)}x.stroke()}
for(const q of SHILA){const e=b-q.r-q.o,Y=Yr(q.r);if(e<=0||Y>by||Y<oy-rh*2)continue;const f=cl(e),s=1+(1-f)*(1-f)*1.5,w=q.w*bw*1.04*s,h=rh*1.12*s,X=W/2+q.X*bw,dol=f<1?0:Math.sin(t*1.4+q.r+q.X*4)*1.2;
if(e>1&&e<2.4){x.strokeStyle=`rgba(255,255,255,${(2.4-e)/1.4*.8})`;x.lineWidth=3;x.beginPath();x.ellipse(X,Y,w*(.45+(e-1)*.35),h*(.45+(e-1)*.4),0,0,7);x.stroke()}
x.globalAlpha=Math.min(1,f*5);x.fillStyle='#04204a55';x.beginPath();x.ellipse(X+4+(1-f)*34,Y+6+(1-f)*60,w*.46,h*.44,0,0,7);x.fill();x.save();x.translate(X,Y+dol-(1-f)*40);x.rotate(q.g+(1-f)*.5);x.drawImage(shila[q.k],-w/2,-h/2,w,h);x.restore();x.globalAlpha=1}
for(let i=0;i<9;i++){const r=b-3.2-i*1.55-(i%2)*.5;if(r<-3)continue;const Y=Yr(Math.min(r,PANKTI-1));if(Y<by+40)vanar(W/2+(i%3-1)*bw*.27+Math.sin(i*7)*8,Y,bw*.21,p*46+i*1.7,i%3===0?i+1:0)}
x.restore()};

// ---------- 5: राम बाण ----------
let kan=null;
const kanBanao=()=>{const m=I.ravan,[fw,fh]=PAT.ravan,w=54,h=Math.round(w*fh/fw),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(m,0,0,fw,fh,0,0,w,h);let d;try{d=g.getImageData(0,0,w,h).data}catch{kan=[];return}beej=5;kan=[];for(let j=0;j<h;j++)for(let i=0;i<w;i++){const o=(j*w+i)*4;if(d[o+3]<120||rn()<.35)continue;const f=rn();kan.push({x:i/w,y:j/h,c:`rgb(${d[o]},${d[o+1]},${d[o+2]})`,d:Math.hypot(i/w-.5,j/h-.42),a:rn()*6.28,s:.6+rn(),dx:rn(),dy:f*f,f:rn()*9})}};
const lanka=(p,t)=>{const u=Math.min(W,H*.62),zy=H*.87,rh=Math.min(H*.6,W*1.34),rw=rh*.6917,vh=Math.min(H*.6,W*.91),vw=vh*1.065;
const x0=W/2-rw*.53,by=zy-rh*.704,haath=x0+rw*.93,vx=W*4.2,nabhi=vx+vw*.4926,uda=R(7.0,7.72,p),ax=mix(haath,nabhi,uda*uda*(3-2*uda)),cam=uda<=0?0:cl(ax-W*.5,0,vx+vw/2-W/2),lag=S(7.7,7.8,p);
if(ok('yudh')){const m=I.yudh,h=H*1.04,w=Math.max(h*m.width/m.height,W*1.25),hh=w*m.height/m.width;put('yudh',-(w-W)*(cam/(vx+vw/2-W/2)),H-hh,w,hh)}else rang('#4a1a16');
rang(dhalan(0,H,'#2a0803d0','#2a080330','#2a0803b0'));
x.save();const hil=p>7.72&&p<7.95?(7.95-p)*60:0;x.translate(-cam+Math.sin(t*70)*hil,Math.cos(t*63)*hil);
if(cam<W*1.1&&ok('ram')){const kh=S(6.5,6.98,p),px=v=>x0+rw*(v-54)*.6417/581,py=v=>zy-rh+rh*(v-87)*.6417/840;glow(x0+rw*.4,zy-rh*.6,rh*.8,.3+kh*.35);x.fillStyle='#1b060380';x.beginPath();x.ellipse(px(455),zy-6,rw*.42,9,0,0,7);x.fill();
if(uda>0&&ok('rch')){put('rch',x0,zy-rh,rw,rh);const k=Math.sin(t*90)*14*(1-R(0,.25,uda));x.strokeStyle='#ffe0a0';x.lineWidth=1.5;x.beginPath();x.moveTo(px(657),py(166));x.quadraticCurveTo(px(664)-k,py(515),px(663),py(860));x.stroke()}else{fr('ram',t*9,x0,zy-rh,rw,rh);glow(px(938),py(465),22+kh*48,kh)}}
const tut=R(7.78,8.45,p);if(cam>W&&ok('ravan')){if(!kan)kanBanao();x.fillStyle=`rgba(27,6,3,${.5*(1-tut)})`;x.beginPath();x.ellipse(nabhi,zy-3,vw*.34,9,0,0,7);x.fill();fr('ravan',t*8,vx,zy-vh,vw,vh,1-cl(tut*2.6))}
if(uda>0&&tut<.25){const l=u*.62,vg=Math.sin(uda*Math.PI),ny=mix(by,zy-vh*.6,uda);x.save();x.translate(ax,ny);const g=x.createLinearGradient(-l*(1+vg*4),0,0,0);g.addColorStop(0,'#ff7a1a00');g.addColorStop(1,'#ffd676');x.globalAlpha=1-tut*4;x.fillStyle=g;x.beginPath();x.moveTo(-l*(1+vg*4),0);x.lineTo(-l*.1,-9);x.lineTo(-l*.1,9);x.fill();if(ok('baan'))x.drawImage(I.baan,-l*.98,-l*.095,l,l*.19);x.restore();glow(ax,ny,46+vg*60,1-tut*4);
if(vg>.05){x.strokeStyle='#ffe3a8';x.lineWidth=1.6;for(let i=0;i<16;i++){const yy=H*(.08+i*.055),ll=W*(.2+.35*((i*37%11)/11)),X=cam+((i*.618-uda*7*(1+i%3*.4))%1.4+1.4)%1.4*W-W*.2;x.globalAlpha=vg*.45;x.beginPath();x.moveTo(X,yy);x.lineTo(X+ll*vg,yy);x.stroke()}x.globalAlpha=1}}
x.restore();if(lag>0&&p<8.1)rang('#fff3cf',lag*(1-S(7.8,8.05,p)));return{X:vx-cam,Y:zy-vh,w:vw,h:vh}};
// ---------- 6: दीपों वाली अयोध्या ----------
const diye=(p,t,o)=>{const raat=S(7.95,8.4,p),q=R(7.78,8.75,p),jal=S(8.25,8.9,p),d=S(9.05,9.5,p);
if(raat>0){cover('ghar',.5,1,1.06-.06*S(8,9.2,p),raat);rang(dhalan(0,H,'#0d0b2e','#2a0f2c','#3b0c04'),raat*mix(.86,.34,jal));glow(W/2,H*.62,H*.55,raat*jal*.55)}
if(d>0){rang('#2a0803',d);const k=W>H?'chauda':'darbar';if(ok(k)){const m=I[k],s=k==='chauda'?Math.max(W/m.width,H*.72/m.height):Math.max(W/m.width,H*.46/m.height)*1.04,w=m.width*s,h=m.height*s*1;const z=1+.05*(1-R(9.05,END,p));if(W>=900&&W>H)put(k,W-w*1.25*z,0,w*1.25*z,h*1.25*z,d);else put(k,(W-w*z)/2,0,w*z,h*z,d);x.globalAlpha=d;x.fillStyle=dhalan(h*.55,h,'#2a080300','#2a0803');x.fillRect(0,h*.55,W,H*2);x.globalAlpha=1}}
if(!kan||!kan.length||p<7.78)return;const c=Math.max(2.5,o.w/54*.98);x.globalCompositeOperation='source-over';
for(const k of kan){const e=sm(cl((q-k.d*.28)/.62)),sx=o.X+k.x*o.w,sy=o.Y+k.y*o.h,yy=.66+k.dy*.36,tx=W/2+(k.dx-.5)*W*(1.05+k.dy*.35),ty=H*yy,bh=Math.sin(e*Math.PI),X=mix(sx,tx,e)+Math.cos(k.a+e*5)*bh*W*.28,Y=mix(sy,ty,e)-bh*H*(.18+.2*k.s);
if(e<.5){x.globalAlpha=cl(q*9);x.fillStyle=k.c;const r=c*(1-e);x.fillRect(X-r/2,Y-r/2,r,r)}
if(e>.12&&k.s>.9){const dm=1-d*.55,fl=.75+.25*Math.sin(t*7+k.f);glow(X,Y,(5+k.dy*17)*(.7+e*.5)*fl,cl((e-.12)*3)*dm)}}
x.globalAlpha=1};

const bana=t=>{x.setTransform(D,0,0,D,0,0);const p=P;
if(p<3.55)van(p,t);if(p>3.05&&p<4.4)udaan(p,t);
if(p>=4.22&&p<6.6)setu(p,t);
let o=null;if(p>=6.42&&p<8.5)o=lanka(p,t);if(p>7.7){o=o||(()=>{const vh=Math.min(H*.6,W*.91),vw=vh*1.065;return{X:W/2-vw/2,Y:H*.87-vh,w:vw,h:vh}})();if(!kan&&ok('ravan'))kanBanao();diye(p,t,o)}
badal('',R(3.75,4.75,p));rang('#f4fafc',S(4.05,4.2,p)*(1-S(4.25,4.42,p)));
badal('agbadal',R(5.98,6.82,p));rang('#4a1208',S(6.28,6.42,p)*(1-S(6.46,6.62,p)))};

const likho=()=>{for(const b of st.querySelectorAll('.sfb')){const a=+b.dataset.a,z=+b.dataset.z,q=R(a,a+.42,P),o=1-R(z-.18,z,P);b.style.visibility=P>a&&P<z?'visible':'hidden';b.style.opacity=o;const w=b.querySelectorAll('i');w.forEach((e,i)=>{const k=S(0,1,cl(q*(w.length+1.5)/1.8-i*.55));e.style.opacity=.0+k;e.style.transform=`translateY(${(1-k)*.5}em)`})}
const s=st.querySelector('.sfs');s.style.opacity=1-R(.1,.4,P);s.style.visibility=P<.4?'visible':'hidden';
const rg=P<3.2?'#2a0803':P<4.2?'#c9e9fd':P<6.35?'#083a72':L.scrollTop+H*.98<L.querySelector('form').offsetTop?'#2a0803':'#fffaf0';if(rg!==likho.r)document.documentElement.style.setProperty('--sfbg',likho.r=rg);
const n=st.querySelector('.sfn'),f=1-R(END-.35,END-.1,P);n.style.opacity=f;n.style.visibility=f>0?'visible':'hidden'};
// आवाज़ के असर, सिर्फ़ तब जब phone आवाज़ बजाने दे
const DHWANI=[[.12,'a-shankh',.4],[4.55,'a-splash',.7],[5.1,'a-splash',.5],[7.0,'a-teer',.8],[7.76,'a-garaj',.6],[8.45,'a-ghanta',.6]];
const dhwani=()=>{if(P>pichla&&P-pichla<.5&&typeof sfx==='function'&&typeof ac!=='undefined'&&ac&&ac.state==='running')for(const[a,f,v]of DHWANI)if(pichla<a&&P>=a)sfx(f,v);pichla=P};

const dikh=()=>L&&!L.hidden&&!document.hidden&&box.isConnected&&L.scrollTop<box.offsetHeight;
const chal=n=>{raf=0;if(!dikh()){pt=0;auto=0;return}const dt=Math.min(.05,(n-(pt||n))/1000);pt=n;
if(auto){auto.y+=dt*H*LAMBAI/24;const ant=(END-.02)/END*H*LAMBAI;if(auto.y>=ant){L.scrollTop=ant;auto=0;SAFAR.khata(true)}else L.scrollTop=auto.y}
G=kam?END:cl(L.scrollTop/(H*LAMBAI)*END,0,END);P+=(G-P)*(1-Math.exp(-dt*9));if(kam||Math.abs(G-P)<.0008)P=G;
if(cv.width){bana(n/1000);likho();dhwani()}if(!kam||!bana.ho){bana.ho=1;raf=requestAnimationFrame(chal)}};
const jaag=()=>{if(kam)bana.ho=0;if(!raf&&L)raf=requestAnimationFrame(chal)};
const naap=()=>{if(!L||!box.isConnected)return;const w=L.clientWidth,h=L.clientHeight;if(!w||!h||(w===W&&h<=H))return; // keyboard खुलने पर दोबारा मत नापो
const q=H?L.scrollTop/H:0;W=w;H=h;D=Math.min(devicePixelRatio||1,2,Math.sqrt(2.4e6/(W*H)));cv.width=Math.round(W*D);cv.height=Math.round(H*D);st.style.height=H+'px';box.style.height=(kam?H:H*(LAMBAI+1))+'px';L.style.setProperty('--sfh',H+'px');if(q)L.scrollTop=q*H;jaag()};
const tod=s=>(window.ANGREZI?BHASHA.shabd(s):s).split(' ').map(w=>`<i>${w}</i>`).join(' ');
return{
// L के अंदर, form से ठीक पहले सफ़र लगाओ
lagao(l,form){if(!box){kam=matchMedia('(prefers-reduced-motion:reduce)').matches;box=document.createElement('div');box.className='sfr';
box.innerHTML=`<div class="sft"><canvas role="img" aria-label="राम जी का सफ़र: अयोध्या से वनवास, राम सेतु, राम बाण और घर वापसी"></canvas>${BOL.map(b=>`<div class="sfb ${b[4]}" data-a="${b[0]}" data-z="${b[1]}"><h2>${tod(b[2])}</h2><p>${tod(b[3])}</p></div>`).join('')}<button type="button" class="sfs" data-sf="chalao"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15M5.500 12.500L12 19l6.500-6.500"/></svg>राम जी के साथ चलो</button><div class="sfn"><button type="button" class="go" data-sf="new">नया खाता</button><button type="button" class="alt" data-sf="in">Login करो</button></div></div>`;
st=box.firstChild;cv=st.querySelector('canvas');x=cv.getContext('2d');chitra();
document.fonts?.load?.(FONT(40),'श्री राम').then(()=>{lehar=null;jaag()},()=>{});
box.addEventListener('click',e=>{const b=e.target.closest('[data-sf]');if(!b)return;const k=b.dataset.sf;if(k==='chalao'){auto={y:L.scrollTop};jaag()}else SAFAR.chuno(k)});
document.addEventListener('visibilitychange',jaag);addEventListener('resize',naap)}
if(L!==l){L=l;L.addEventListener('scroll',jaag,{passive:true});for(const e of['touchstart','wheel','pointerdown','keydown'])L.addEventListener(e,v=>{if(!v.target.closest?.('[data-sf=chalao]'))auto=0},{passive:true});new ResizeObserver(naap).observe(L)}
L.classList.add('sf');form.before(box);naap();jaag()},
shuru(){L.scrollTop=0;P=G=pichla=0;auto=0;jaag()},
khata(dheere){auto=0;const y=L.scrollTop+L.querySelector('form').getBoundingClientRect().top-L.getBoundingClientRect().top-H*.34;if(!dheere)P=pichla=END;L.scrollTo({top:Math.max(0,y),behavior:dheere?'smooth':'auto'});jaag()},
chuno(){SAFAR.khata()},jaag,_p:v=>{P=G=v;bana(3);likho()}}})();
// app के login page से जोड़ो। जिसका नाम पहले से है (बिना खाते वाला), उसे सीधा पुराना छोटा page।
if(typeof loginView==='function'){const o=loginView;loginView=()=>{const L=document.querySelector('#login'),naya=L.hidden||!L.querySelector('.sfr'),y=L.scrollTop;o();if(S.name){L.classList.remove('sf');if(naya)L.scrollTop=0;return}const f=L.querySelector('form');L.querySelector('.pic')?.remove();SAFAR.lagao(L,f);if(naya)SAFAR.shuru();else L.scrollTop=y};
SAFAR.chuno=k=>{act.km({m:k});SAFAR.khata()}}
