// आज के दर्शन: सबसे ऊपर रामलला की आज की फोटो, और नीचे तारीख, समय, app का नाम वाला card जो WhatsApp status पर लगे
(()=>{
const TW=26,TH=23,T=[6,7,5,7,2,2,3,4,13,5,-6,-7,-17,-18,-6,1,-9,-10,2,4,4,15,10,12,9,12,12,16,14,13,8,2,-2,5,-6,-19,-19,-22,-25,-26,-24,-23,-25,-16,-10,0,2,12,11,12,10,13,12,23,18,14,12,6,-4,-9,-16,-25,-27,-20,-18,-25,-26,-26,-29,-21,-10,-16,-18,-1,2,11,7,11,13,28,27,19,11,-6,-19,-21,-24,-25,-24,-7,2,-9,-24,-25,-26,-22,-9,-8,-24,-16,-12,6,4,9,12,23,19,15,8,-12,-21,-26,-25,-19,-9,6,26,13,-16,-18,-21,-14,2,-3,-23,-23,-18,-7,-1,4,9,21,16,5,-8,-22,-25,-19,-18,-19,1,17,19,23,2,-11,-19,-18,-1,2,-19,-26,-24,-25,-9,4,5,9,10,-5,-21,-25,-17,1,13,1,5,18,13,20,17,2,-5,-15,-8,8,-7,-25,-26,-27,-22,-6,3,3,-3,-17,-27,-25,-8,12,4,-8,6,19,16,20,19,4,-11,-7,-3,-10,-18,-24,-26,-26,-26,-13,2,-6,-16,-23,-26,-27,-8,8,5,-1,2,11,13,15,10,5,-12,-19,-4,-8,-11,-14,-26,-26,-26,-23,7,-9,-22,-24,-25,-25,-14,4,8,3,-3,-2,8,2,-4,4,0,-22,-11,14,10,-11,-23,-26,-27,-25,14,-3,-19,-24,-25,-26,-10,-4,-15,10,-12,-26,-6,-8,-27,-6,8,-10,-18,14,15,3,-18,-26,-27,-26,15,4,-17,-24,-25,-17,0,-7,-13,7,-12,-26,-18,-20,-26,-13,5,-6,-19,6,6,-10,-7,-21,-26,-26,15,5,-15,-23,-23,-9,-1,-11,-3,10,-5,-24,-20,-19,-25,-14,14,-13,-16,14,12,9,13,-4,-20,-22,7,0,-14,-19,-19,-17,-14,-7,-2,3,2,-17,-14,-12,-17,-11,6,-10,-12,5,4,1,-4,-1,-18,-20,1,-14,-17,-17,-19,-12,8,18,4,19,9,-3,10,15,22,10,32,15,-10,-6,-21,-8,-10,-5,-8,-17,-2,-10,-17,-21,-24,-14,22,34,21,47,43,37,39,44,46,34,61,41,5,14,-15,-12,-8,-11,-13,-18,12,4,-1,-15,-23,-2,23,32,34,51,55,49,36,43,40,52,55,39,23,32,4,-1,4,-8,-14,-22,18,11,0,-9,-21,-1,23,28,17,19,40,53,47,47,52,31,4,5,32,36,11,9,-6,-17,-12,-22,18,16,-3,-15,-20,-15,-15,8,-2,-1,15,40,41,46,51,29,4,13,45,27,-11,-10,-23,-18,-21,-20,26,21,-3,-13,-18,-18,-17,-3,1,5,21,35,55,55,38,24,12,9,9,14,-19,-7,-19,-10,-20,-22,16,20,10,-11,-18,-19,-19,-7,-12,21,33,31,43,44,28,29,24,-8,-3,6,-9,-3,-15,-2,-11,-15,5,-3,-5,-18,-16,-9,-6,-3,2,41,42,33,52,49,42,43,41,-2,-12,6,2,2,-10,2,-10,-13,1,-8,-15,-15,-4,9,-6,8,8,33,48,46,50,52,49,53,35,1,-10,9,5,1,-18,-15,-19,-13];
const DK='shriram-darshan',VAAR=['रविवार','सोमवार','मंगलवार','बुधवार','गुरुवार','शुक्रवार','शनिवार'],MAH=['जनवरी','फ़रवरी','मार्च','अप्रैल','मई','जून','जुलाई','अगस्त','सितंबर','अक्टूबर','नवंबर','दिसंबर'];
const PATA='shreeramapp.com',SRC={dd:'दूरदर्शन',tr:'श्री राम जन्मभूमि तीर्थ क्षेत्र'},SAMAY='श्रृंगार आरती, सुबह 6:30 बजे';
const ist=()=>new Date(Date.now()+198e5).toISOString().slice(0,10),din=d=>{const x=new Date(d+'T12:00Z');return{v:VAAR[x.getUTCDay()],t:`${x.getUTCDate()} ${MAH[x.getUTCMonth()]} ${x.getUTCFullYear()}`}};
const url=(v,n,s)=>`/api/darshan-photo?v=${v}&n=${n}${s?'&s=h':''}`;
const load=u=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=u});
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
// hq और sd फोटो में ऊपर-नीचे काली पट्टी होती है, उसे छोड़ो
const naap=i=>{const w=i.naturalWidth,h=Math.min(i.naturalHeight,Math.round(w*9/16));return{w,h,y:(i.naturalHeight-h)/2}};
// फोटो में रामलला साफ और पास से दिख रहे हैं या नहीं: [अंक, बीच की जगह]
const ank=i=>{const m=naap(i),[c,x]=cv(48,27);x.imageSmoothingQuality='high';x.drawImage(i,0,m.y,m.w,m.h,0,0,48,27);const d=x.getImageData(0,0,48,27).data,g=[];for(let k=0;k<1296;k++)g.push(.299*d[k*4]+.587*d[k*4+1]+.114*d[k*4+2]);
let b=[-1,.5];const N=TW*TH;for(let y=0;y<=27-TH;y++)for(let a=0;a<=48-TW;a++){let s=0,q=0,t=0;for(let r=0;r<TH;r++)for(let e=0;e<TW;e++){const v=g[(y+r)*48+a+e];s+=v;q+=v*v;t+=v*T[r*TW+e]}const sd=Math.sqrt(Math.max(1e-6,q/N-(s/N)**2)),v=t/N/20/sd;if(v>b[0])b=[v,(a+TW/2)/48]}return b};
let D=null,blob=null,gati=null,kab=0;
const jama=()=>{try{return JSON.parse(localStorage.getItem(DK)||'null')}catch{return null}};
// सबसे नए दिन के वीडियो में से सबसे साफ फोटो चुनो
const chuno=async l=>{for(const d of Object.keys(l).sort().reverse()){const p=jama();if(p&&p.d===d&&p.pk)return p;
const all=await Promise.all(Object.entries(l[d]).flatMap(([s,v])=>[1,2,3].map(async n=>{try{const[a,x]=ank(await load(url(v,n,1)));return{d,s,v,n,a:a+(s==='dd'?.05:0),x}}catch{return null}})));
const b=all.filter(Boolean).sort((a,b)=>b.a-a.a)[0];if(b){b.pk=all.every(Boolean)||b.d<ist()?1:0;try{localStorage.setItem(DK,JSON.stringify(b))}catch{}return b}}return null};
// फोटो को दिए हुए box में भरना। साफ फोटो मिली तो रामलला बीच में, नहीं तो पूरी फोटो
const bharo=(x,i,p,X,Y,W,H)=>{const m=naap(i),k=Math.max(W/m.w,H/m.h),w=W/k,h=H/k,sx=Math.max(0,Math.min(m.w-w,p.x*m.w-w/2));
if(p.a>=.4||W/H>1.2)return x.drawImage(i,sx,m.y+(m.h-h)/2,w,h,X,Y,W,H);
x.save();x.filter='blur(30px) brightness(.5)';x.drawImage(i,(m.w-w)/2,m.y,w,h,X,Y,W,H);x.restore();const f=W/m.w;x.drawImage(i,0,m.y,m.w,m.h,X,Y+(H-m.h*f)/2,W,m.h*f)};
const mehrab=(x,X,Y,W,H,o=0)=>{X-=o;Y-=o;W+=2*o;H+=2*o;const r=W*.42;x.beginPath();x.moveTo(X,Y+H-30);x.lineTo(X,Y+r);x.bezierCurveTo(X,Y+r*.42,X+W*.3,Y+r*.3,X+W/2,Y);x.bezierCurveTo(X+W*.7,Y+r*.3,X+W,Y+r*.42,X+W,Y+r);x.lineTo(X+W,Y+H-30);x.quadraticCurveTo(X+W,Y+H,X+W-30,Y+H);x.lineTo(X+30,Y+H);x.quadraticCurveTo(X,Y+H,X,Y+H-30);x.closePath()};
const card=async(i,p)=>{await Promise.all(['400 90px "Yatra One"','700 40px Mukta','500 40px Mukta'].map(f=>document.fonts.load(f,'श्रीराम 25').catch(()=>{})));
const icon=await load('icon-192.png').catch(()=>null),[c,x]=cv(1080,1920),t=din(p.d),Y1='"Yatra One",Mukta,"Noto Sans Devanagari",sans-serif',MK='Mukta,"Noto Sans Devanagari",sans-serif';
let g=x.createRadialGradient(540,820,120,540,900,1150);g.addColorStop(0,'#a02a12');g.addColorStop(.55,'#6a170a');g.addColorStop(1,'#330a04');x.fillStyle=g;x.fillRect(0,0,1080,1920);
x.save();x.translate(540,800);x.fillStyle='#ffc24a12';for(let k=0;k<36;k++){x.rotate(Math.PI/18);x.beginPath();x.moveTo(0,0);x.lineTo(-46,-1400);x.lineTo(46,-1400);x.fill()}x.restore();
x.textAlign='center';x.textBaseline='alphabetic';const likh=(s,y,f,col,max=960)=>{x.font=f;x.fillStyle=col;let z=+/(\d+)px/.exec(f)[1];while(x.measureText(s).width>max&&z>18){z-=2;x.font=f.replace(/\d+px/,z+'px')}x.fillText(s,540,y)};
likh(p.d===ist()?'आज के दर्शन':'रामलला के दर्शन',236,'400 104px '+Y1,'#ffcf63');likh('श्री रामलला सरकार, अयोध्या धाम',304,'500 42px '+MK,'#ffe9bd');
const A=[130,350,820,990];x.save();x.shadowColor='#1a0301';x.shadowBlur=60;x.shadowOffsetY=18;mehrab(x,...A,22);g=x.createLinearGradient(0,330,0,1360);g.addColorStop(0,'#ffe59a');g.addColorStop(.5,'#e09a24');g.addColorStop(1,'#ffd877');x.fillStyle=g;x.fill();x.restore();
mehrab(x,...A,12);x.fillStyle='#5c1509';x.fill();mehrab(x,...A,5);x.fillStyle='#ffd877';x.fill();x.save();mehrab(x,...A);x.clip();x.imageSmoothingQuality='high';bharo(x,i,p,...A);x.restore();
likh(t.t,1462,'400 84px '+Y1,'#ffcf63');likh(`${t.v}  |  ${SAMAY}`,1524,'500 40px '+MK,'#ffe9bd');
x.fillStyle='#fff3d6';x.beginPath();x.roundRect?x.roundRect(130,1568,820,150,40):x.rect(130,1568,820,150);x.fill();if(icon){x.save();x.beginPath();x.roundRect?x.roundRect(152,1588,110,110,26):x.rect(152,1588,110,110);x.clip();x.drawImage(icon,152,1588,110,110);x.restore()}
x.textAlign='left';x.fillStyle='#b3261a';x.font='700 62px '+MK;x.fillText(PATA,288,1650);x.fillStyle='#5c1509';x.font='500 32px '+MK;x.fillText('रोज़ के दर्शन, राम नाम जाप और रामायण के games',288,1696,640);
x.textAlign='center';likh('दर्शन साभार: '+SRC[p.s],1766,'500 27px '+MK,'#e9b98a');
return new Promise(r=>c.toBlob(r,'image/jpeg',.92))};
const laao=async()=>{if(gati||Date.now()-kab<6e5&&D?.p.d===ist())return;kab=Date.now();gati=(async()=>{const r=await fetch('/api/darshan?t='+Math.floor(Date.now()/3e5));if(!r.ok)return;const p=await chuno((await r.json()).din||{});if(!p||D&&D.p.d===p.d&&D.p.v===p.v&&D.p.n===p.n)return;
const i=await load(url(p.v,p.n)),[c,x]=cv(1080,1080);x.imageSmoothingQuality='high';bharo(x,i,p,0,0,1080,1080);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.9));if(!b)return;if(D)URL.revokeObjectURL(D.u);
D={p,i,u:URL.createObjectURL(b)};blob=null;if(tab==='home'&&$('#game').hidden)draw();blob=await card(i,p)})().catch(()=>{}).finally(()=>{gati=null})};
window.darshanHero=()=>{if(!D)return'';const p=D.p,t=din(p.d),a=p.d===ist();return`<div class="drs"><img src="${D.u}" alt="अयोध्या से श्री रामलला के दर्शन, ${t.t}"><div class="drt"><h2>${a?'आज के दर्शन':'पिछले दर्शन'}</h2><p><b>${t.v}, ${t.t}</b><span>${SAMAY}</span></p><button class="go" data-a="drshare"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4M8 7.500 12 3.500l4 4M5 12v7h14v-7"/></svg>Status पर लगाओ</button><button class="alt aurd" data-a="dar" data-i="0">और दर्शन देखो</button><a class="drc" href="https://www.youtube.com/watch?v=${p.v}" target="_blank" rel="noopener">साभार: ${SRC[p.s]}</a></div></div>`};
const TXT=()=>`जय श्री राम! अयोध्या से श्री रामलला के दर्शन, ${din(D.p.d).t}\nhttps://${PATA}`;
act.drshare=async()=>{if(!D)return;if(!blob)return toast('Card बन रहा है, एक पल रुककर फिर दबाओ');
const f=new File([blob],`darshan-${D.p.d}.jpg`,{type:'image/jpeg'});
if(navigator.canShare?.({files:[f]}))try{return await navigator.share({files:[f]})}catch(e){if(e.name==='AbortError')return}
const u=URL.createObjectURL(blob),app=/ShriRamApp/.test(navigator.userAgent);
box(`<h2>दर्शन का card</h2><img class="drk" src="${u}" alt="दर्शन card">${app?'':`<a class="go w" href="${u}" download="${f.name}">Photo save करो</a>`}<a class="alt w" href="${esc(wa(TXT()))}" target="_blank" rel="noopener">WhatsApp पर link भेजो</a><button class="alt w" data-a="shut">बंद करो</button>`)};
laao();document.addEventListener('visibilitychange',()=>{if(!document.hidden)laao()});setInterval(()=>{if(!document.hidden)laao()},6e5);
})();
