// नए भक्त की यात्रा: login से पहले की scroll वाली कहानी। जितना सरकाओ, सुनहरा रास्ता उतना आगे।
// द्वार, अयोध्या, सरयू, चित्रकूट-पंचवटी, साधना, किष्किंधा, रामसेतु, लंका, दीपों वाली अयोध्या, और सबसे आख़िर में login।
// नाप: हर दृश्य की चौड़ाई 1000 इकाई मानी है (1 इकाई = --u), इसलिए हर phone पर सब एक ही जगह बैठता है।
const YATRA=(()=>{
const A='scroll/',C=n=>+n.toFixed(1);
// दृश्य: [नाम, ऊँचाई, रास्ते के बिंदु (बिना रास्ते के null), साथ चलने वाले: 3 = तीनों, 2 = राम-लक्ष्मण, 0 = कोई नहीं]
const DR=[
['dwar',2111,[[500,1560],[497,1650],[415,1705],[430,1745],[560,1785],[700,1830],[775,1890],[770,1950],[680,2020],[560,2070],[500,2111]],3],
['ayo',1190,[[500,0],[640,70],[830,190],[880,340],[868,520],[780,650],[745,800],[750,960],[680,1090],[560,1190]],3],
['sar',1130,[[560,0],[400,60],[230,160],[165,300],[170,460],[215,600],[190,760],[185,900],[290,1020],[420,1130]],3],
['van',2015,[[690,935],[595,982],[485,1010],[325,1075],[188,1140],[139,1195],[174,1258],[327,1303],[476,1352],[595,1422],[623,1481],[595,1541],[496,1620],[377,1675],[310,1730],[330,1830],[460,1930],[600,2015]],0],
['sad',640,[[600,0],[720,20],[833,75],[877,156],[833,226],[722,295],[694,356],[764,408],[768,455],[665,521],[540,580],[500,640]],0],
['mal',1170,null,0],['lek',1225,null,0],['diy',1080,null,0],
['kis',1090,[[500,0],[660,40],[850,120],[885,250],[840,390],[640,480],[380,540],[215,640],[180,780],[200,900],[232,1000],[230,1090]],2],
['set',1590,[[230,0],[165,60],[80,160],[45,300],[50,600],[70,860],[150,980],[330,1090],[560,1180],[740,1270],[800,1380],[720,1490],[560,1590]],2],
['lan',900,[[560,0],[330,60],[150,170],[110,330],[170,470],[190,620],[330,760],[500,900]],2],
['ghar',650,null,0]];
// पड़ाव की पट्टी: नाम, यहाँ क्या मिलेगा
const patti=(x,y,w,n,t,k)=>`<div class="sy-p" style="--x:${x};--y:${y};--w:${w}"><h3>${n}</h3><p>${t}</p><b>${k}</b></div>`;
const chitra=(f,x,y,w,h,alt='',c='')=>`<img class="sy-i ${c}" data-src="${A+f}.webp" style="--x:${x};--y:${y};--w:${w};--h:${h}" alt="${alt}" decoding="async">`;
const patthar=i=>`<g class="pt" style="--i:${i}"><path d="M6 34C2 18 18 5 44 4c30-2 58 2 66 16 6 12-2 26-20 30-30 6-78 6-84-16Z"/><path class="u" d="M14 26c8-13 28-17 52-15 18 1 30 5 36 11-22-5-62-6-88 4Z"/><text x="58" y="38" text-anchor="middle">राम</text></g>`;
const NAM=[[200,455],[340,440],[212,540],[352,525],[224,625],[364,610],[590,440],[725,430],[618,525],[750,515],[646,610]];
const HTML={
dwar:()=>`<img class="sy-dw" src="${A}dwar.webp" alt="मंदिर का द्वार खुला है, अंदर प्रभु श्रीराम खड़े हैं। ऊपर लिखा है जय श्री राम"><p class="sy-tag">हर दिन एक नई गतिविधि,<br>हर गतिविधि में श्रीराम</p>`,
ayo:()=>chitra('ayodhya',0,40,960,644,'अयोध्या का मंदिर')+patti(45,730,545,'अयोध्या','यहीं प्रभु का जन्म हुआ। यहीं से कथा शुरू होती है।','3D राम कथा'),
sar:()=>chitra('saryu',0,20,1000,513,'सरयू नदी और नाव')+patti(365,630,545,'सरयू तट','शांत किनारा, और मन में एक ही नाम।','माला जाप और रोज़ के काम'),
van:()=>chitra('van',0,0,1000,2015,'वन का रास्ता, मंदाकिनी और मंदिर। ऊपर लिखा है राम के साथ चलो')+chitra('teeno',436.5,529,387,436.5,'राम, सीता और लक्ष्मण साथ चल रहे हैं','sy-t')+`<p class="sy-l" style="--x:60;--y:610;--w:360">हर पड़ाव पर कथा, खेल और भक्ति</p>`+patti(520,1085,400,'चित्रकूट','मंदाकिनी का तट','रामायण Quiz')+patti(500,1690,410,'पंचवटी','गोदावरी के पास कुटिया','वनवास एडवेंचर'),
sad:()=>chitra('sadhna',0,0,1000,564)+`<div class="sy-m" style="--x:60;--y:120;--w:560"><h2>रोज़ जाप,<br><em>रोज़ लेखन</em></h2><p>यहाँ रुको, और छूकर देखो।</p></div>`,
mal:()=>`<div class="sy-c"><h3>माला जाप</h3><p>मन में राम बोलो और माला छुओ</p></div><button type="button" class="sy-ma" data-sy="mala" aria-label="राम बोलो और माला छुओ"><svg viewBox="0 0 360 400" aria-hidden="true"><defs><radialGradient id="sy1" cx=".36" cy=".3" r=".75"><stop stop-color="#d08a55"/><stop offset=".5" stop-color="#a2532a"/><stop offset="1" stop-color="#6a2c12"/></radialGradient><radialGradient id="sy2" cx=".36" cy=".3" r=".75"><stop stop-color="#fff6cf"/><stop offset=".45" stop-color="#f7bf3d"/><stop offset="1" stop-color="#c17c08"/></radialGradient></defs><g class="mr"><circle cx="180" cy="176" r="150" class="dor"/>${[...Array(36)].map((_,i)=>{const r=i/36*6.28319-1.5708;return`<circle data-i="${i}" cx="${C(180+150*Math.cos(r))}" cy="${C(176+150*Math.sin(r))}" r="13" fill="url(#sy1)"/>`}).join('')}</g><image href="scroll/phunda.webp" x="150" y="318" width="60" height="73"/></svg><span><img src="roop/ram-likha.webp" alt=""><b><span id="syg">0</span> / 11</b></span></button><p class="sy-b" id="sym" role="status"></p>`,
lek:()=>`<div class="sy-c"><h3>राम नाम लेखन</h3><p>पन्ना छुओ, राम नाम लिखता जाएगा</p></div><button type="button" class="sy-k" data-sy="likho" aria-label="पन्ना छूकर राम नाम लिखो"><img data-src="${A}kitab.webp" alt="" decoding="async">${NAM.map(([x,y])=>`<i style="left:${x/10}%;top:${C(y/11.7)}%"></i>`).join('')}</button><p class="sy-b" id="syl" role="status"></p>`,
diy:()=>`<button type="button" class="sy-d" data-sy="diya" aria-pressed="false" aria-label="दीया जलाओ"><u></u><img data-src="${A}diya-0.webp" alt="" decoding="async"><img class="ja" data-src="${A}diya-1.webp" alt="" decoding="async"><span>दीया छुओ</span></button><blockquote class="sy-q" translate="no">मंगल भवन अमंगल हारी।<br>द्रवउ सो दसरथ अजिर बिहारी॥<cite>श्रीरामचरितमानस</cite></blockquote><p class="sy-b">रोज़ एक चौपाई, अर्थ के साथ</p>`,
kis:()=>chitra('kishkindha',0,60,1000,359,'किष्किंधा की पहाड़ी और गुफाएँ')+patti(365,650,545,'किष्किंधा','हनुमान जी यहीं मिले। यहीं से सीता जी की खोज शुरू हुई।','सीता खोज का खेल'),
set:()=>`<div class="sy-s"><small>सेतु बनाने में मदद करो</small><h3>रामसेतु के पत्थरों पर क्या लिखा था?</h3><div>${['ॐ','राम','विजय'].map((x,i)=>`<button type="button" data-sy="uttar" data-n="${i}" translate="no">${x}</button>`).join('')}</div><p id="syu" role="status"></p></div>`+chitra('setu',0,790,1000,427,'रामसेतु और समुद्र')+`<svg class="sy-pt" viewBox="0 0 1000 200" aria-hidden="true">${[0,1,2,3,4,5,6].map(i=>`<g transform="translate(${20+i*122} ${[66,58,64,56,62,57,65][i]})">${patthar(i)}</g>`).join('')}</svg><i class="sy-h" aria-hidden="true"></i>`+patti(60,1300,500,'रामसेतु','राम नाम से पत्थर भी तैर गए।','रामसेतु बिल्डर'),
lan:()=>chitra('lanka',0,30,1000,341,'सोने की लंका')+patti(365,450,545,'लंका','धर्म की जीत हुई और सीता जी मिल गईं।','लंका दहन और रावण युद्ध'),
ghar:()=>`<h2 class="sy-g">चौदह बरस बाद,<br>प्रभु घर लौटे</h2>`};
const DIN=['द्वार','अयोध्या','सरयू तट','चित्रकूट','साधना','किष्किंधा','रामसेतु','लंका','अयोध्या वापसी'],DIS=['dwar','ayo','sar','van','sad','kis','set','lan','ghar'];
let L,box,U=0,W=0,VH=0,seg=[],top={},raf=0,P=0,G=0,pt=0,el={},ho=false,sheet='',pakdo=0,muh=1,muhS=1,ginti=0,naam=0,setuOk=0,lit=0;
const kam=()=>calm();
// रास्ता: बिंदुओं से मुलायम लकीर। o = पिछले और अगले दृश्य का पास वाला बिंदु, ताकि जोड़ पर कोना न बने
const pados=i=>{const a=DR[i-1],c=DR[i+1],p=DR[i][2],z=a?.[2]?.at(-1);return[z&&z[0]===p[0][0]?[a[2].at(-2)[0],a[2].at(-2)[1]-a[1]]:null,c?.[2]&&c[2][0][0]===p.at(-1)[0]?[c[2][1][0],c[2][1][1]+DR[i][1]]:null]};
const lakeer=(p,o)=>{let s=`M${p[0]}`;for(let k=0;k<p.length-1;k++){const a=p[k-1]||o[0]||p[k],b=p[k],c=p[k+1],e=p[k+2]||o[1]||c;s+=`C${C(b[0]+(c[0]-a[0])/6)} ${C(b[1]+(c[1]-a[1])/6)} ${C(c[0]-(e[0]-b[0])/6)} ${C(c[1]-(e[1]-b[1])/6)} ${c}`}return s};
const banao=()=>{box=document.createElement('div');box.className='sy';
box.innerHTML=`<div class="sy-u"><button type="button" class="sy-bh" data-a="bhasha" data-l="${BHASHA.en()?'hi':'en'}" translate="no" lang="${BHASHA.en()?'hi':'en'}">${BHASHA.en()?'हिंदी':'English'}</button><button type="button" class="sy-sk" data-sy="andar">सीधे अंदर जाओ<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>
<div class="sy-r" role="progressbar" aria-label="यात्रा" aria-valuemin="0" aria-valuemax="${DIN.length}">${DIN.map(()=>`<i>${DIYA}</i>`).join('')}</div>
<div class="sy-pn" aria-hidden="true">${[...Array(7)].map(()=>'<i></i>').join('')}</div>
<button type="button" class="sy-n" data-sy="neeche"><span>नीचे चलो, यात्रा शुरू है</span><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></i></button>
<div class="sy-kl">${DR.map(([n,h,p],i)=>`<section class="sy-x x-${n}" data-n="${n}" style="--hh:${h}">${p?`<svg class="sy-ra" viewBox="0 0 1000 ${h}" aria-hidden="true">${['b','g','s','c'].map(c=>`<path class="${c}" d="${lakeer(p,pados(i))}" ${c==='b'?'':'pathLength="1"'}/>`).join('')}</svg>`:''}${HTML[n]()}</section>`).join('')}
<div class="sy-w" aria-hidden="true"><i class="la"></i><i class="si"></i><i class="ra"></i></div><i class="sy-o" aria-hidden="true"></i></div>
<div class="sy-dp"><div class="sy-ds"><p class="sy-dt pe">सरकाते जाओ,<br>दीये जलते जाएँगे</p><p class="sy-dt">देखो, सारे दीये<br>जल उठे</p><div class="sy-di"><img data-src="${A}raat-1.webp" alt="हज़ारों दीयों से जगमगाती अयोध्या" decoding="async"><div class="bj">${[0,1,2,3,4].map(i=>`<i style="--i:${i}"></i>`).join('')}</div><img class="tn" data-src="${A}teeno.webp" alt="" decoding="async"></div></div></div>
<section class="sy-a"><i class="kml"></i><h2>तुम्हारी यात्रा<br>यहीं से शुरू होती है</h2><p>रोज़ के दर्शन, राम नाम, कथा और खेल। सब मुफ़्त।</p><button type="button" class="cta" data-sy="new">${DIYA}<span>यात्रा शुरू करो</span>${TIR}</button><div class="sy-do"><button type="button" data-sy="in"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="9.500" r="3.500"/><path d="M5.500 19.500c1.500-3.500 11.500-3.500 13 0"/></svg>लॉगिन करो</button><button type="button" data-sy="mehman"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12c5-8 15-8 20 0-5 8-15 8-20 0Z"/><circle cx="12" cy="12" r="3"/></svg>बिना खाते के देखो</button></div>${FOOT()}</section>`;
const $1=s=>box.querySelector(s);
el={kl:$1('.sy-kl'),n:$1('.sy-n'),r:[...box.querySelectorAll('.sy-r i')],rp:$1('.sy-r'),w:$1('.sy-w'),wa:['ra','si','la'].map(c=>$1('.sy-w .'+c)),o:$1('.sy-o'),pn:[...box.querySelectorAll('.sy-pn i')],t:$1('.sy-t'),h:$1('.sy-h'),dp:$1('.sy-dp'),ds:$1('.sy-ds'),bj:[...box.querySelectorAll('.bj i')],tn:$1('.tn'),dt:$1('.sy-dt:not(.pe)'),dp1:$1('.sy-dt.pe'),di:$1('.sy-di'),g:$1('.sy-g'),a:$1('.sy-a'),u:$1('.sy-u')};
// रास्ते की नाप: ऊँचाई से दूरी निकालने की सूची
let y0=0;seg=[];for(const[n,h,p,s]of DR){top[n]=y0;if(p){const sv=$1('.x-'+n+' .sy-ra'),b=sv.querySelector('.b'),l=b.getTotalLength(),k=Math.ceil(l/8),q=[];for(let i=0;i<=k;i++){const t=b.getPointAtLength(l*i/k);q.push([t.x,Math.max(t.y,i?q[i-1][1]:-1e9)])}seg.push({n,y:y0,a:y0+p[0][1],z:y0+h,l,k,q,s,r:[...sv.querySelectorAll('path:not(.b)')],pr:-1})}y0+=h}top.dp=y0;
box.addEventListener('click',e=>{const b=e.target.closest('[data-sy]');if(b)KAAM[b.dataset.sy]?.(b)});
document.addEventListener('visibilitychange',jaag);addEventListener('resize',naap);
// पहले द्वार उतरे, बाकी चित्र उसके बाद
const d=$1('.sy-dw'),f=()=>{box.classList.add('chitra');lao();lao()};d.complete?f():(d.onload=d.onerror=f)};
// सारे चित्र क्रम से पहले ही उतार लो, ताकि तेज़ सरकाने पर भी कोई जगह खाली न मिले। दो-दो एक साथ।
const lao=()=>{const i=box.querySelector('img[data-src]:not([src])');if(!i)return;const s=i.dataset.src;i.src=s;const f=()=>{i.removeAttribute('data-src');if(/raat-1/.test(s)){lit=1;P===G&&rakho()}lao()};i.decode().then(f,()=>{if(i.complete&&i.naturalWidth)return f();i.onload=f;i.onerror=()=>setTimeout(()=>{i.removeAttribute('src');lao()},2500)})};
const kampan=()=>{if(ijazat('kampan'))navigator.vibrate?.(14)};
const KAAM={
neeche(){L.scrollTo({top:Math.min(top.ayo*U,L.scrollTop+VH*.9),behavior:kam()?'auto':'smooth'})},
andar(){kholo('in')},new(){kholo('new')},in(){kholo('in')},mehman(){kholo('mehman')},
mala(b){if(ginti>=11)ginti=0;ginti++;kampan();const m=b.querySelector('.mr');m.style.transform=`rotate(${-(pakdo=pakdo+1)*10}deg)`;m.querySelectorAll('[data-i]').forEach(c=>{const d=((pakdo-1-c.dataset.i)%36+36)%36;c.setAttribute('fill',d<ginti?'url(#sy2)':'url(#sy1)')});b.classList.remove('syh');void b.offsetWidth;b.classList.add('syh');box.querySelector('#syg').textContent=ginti;if(ginti===11){box.querySelector('#sym').textContent='वाह! 11 बार राम नाम पूरा हुआ।';pushp()}else box.querySelector('#sym').textContent=''},
likho(b){const i=[...b.querySelectorAll('i')];if(naam>=11){naam=0;i.forEach(x=>x.className='')}i[naam++].className='on';kampan();box.querySelector('#syl').textContent=naam===11?'पहला पन्ना पूरा! जय श्री राम।':'';if(naam===11)pushp()},
diya(b){const v=!b.classList.contains('on');b.classList.toggle('on',v);b.setAttribute('aria-pressed',v);b.closest('section').classList.toggle('ujala2',v);b.querySelector('span').textContent=v?'दीया जल गया':'दीया छुओ';if(v)kampan()},
uttar(b){if(setuOk)return;const u=box.querySelector('#syu');if(b.dataset.n!=='1'){b.classList.remove('nahi');void b.offsetWidth;b.classList.add('nahi');u.textContent='एक बार और सोचो।';return}b.classList.add('sahi2');u.textContent='सही! लो, सेतु बन गया।';kampan();setu()}};
const setu=()=>{if(setuOk)return;setuOk=1;box.querySelector('.sy-pt').classList.add('on')};
// ---------- नीचे से आने वाला login ----------
const kholo=m=>{sheet=m;act.km({m:m==='in'?'in':'new'});L.querySelector('form').querySelector('.sy-bd').focus({preventScroll:true})};
const band=()=>{sheet='';form()};
const form=()=>{const f=L.querySelector('form');L.classList.toggle('sheet',!!sheet);if(!sheet)return;if(km==='in'&&sheet==='mehman')sheet='in';f.classList.toggle('mehman',sheet==='mehman');
f.setAttribute('role','dialog');f.setAttribute('aria-modal','true');f.setAttribute('aria-label',sheet==='in'?'Login करो':sheet==='mehman'?'बिना खाते के देखो':'नया खाता');
if(!f.querySelector('.sy-bd')){const b=document.createElement('button');b.type='button';b.className='sy-bd';b.setAttribute('aria-label','बंद करो');b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';b.onclick=()=>{band();L.querySelector('[data-sy=new]').focus({preventScroll:true})};f.prepend(b)}
if(sheet==='mehman'){f.querySelector('h1').insertAdjacentHTML('afterend','<p class="sy-mh">बस अपना नाम लिखो, फ़ोटो लगाओ और अंदर आ जाओ। खाता बाद में भी बन जाएगा।</p>');f.querySelector('[data-a=guest]').className='go w sy-gw';f.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input')){e.preventDefault();act.guest()}})}};
// ---------- scroll के साथ सब कुछ ----------
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const jagah=(s,l)=>{const t=cl(l/s.l)*s.k,i=Math.min(s.k-1,t|0),f=t-i,a=s.q[i],b=s.q[i+1];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f+s.y]};
const duri=(s,y)=>{y-=s.y;let a=0,b=s.k;while(b-a>1){const m=a+b>>1;s.q[m][1]<y?a=m:b=m}const d=s.q[b][1]-s.q[a][1];return(a+(d>.01?cl((y-s.q[a][1])/d):0))/s.k*s.l};
const CHAL=[[145,250,1],[144,240,.95],[140,250,.99]];
const rakho=()=>{const y=P/U+VH*.58/U,ph=P/U;
let ab=null;for(const s of seg){const pr=y<=s.a?0:y>=s.z?1:duri(s,y)/s.l;if(y>s.a&&y<=s.z)ab=s;if(pr!==s.pr){s.pr=pr;for(const r of s.r){r.style.strokeDashoffset=1-pr;r.style.visibility=pr?'visible':'hidden'}}}
// रोशनी और साथ चलते राम, सीता, लक्ष्मण
if(ab){const l=ab.pr*ab.l,p=jagah(ab,l);el.o.style.transform=`translate(${p[0]*U}px,${p[1]*U}px)`;el.o.style.opacity=1;let o=ab.s?1:0;if(ab.n==='dwar')o=sm(1700,1830,y);if(ab.n==='sar')o=1-sm(ab.z-120,ab.z-10,y);if(ab.n==='kis')o=sm(ab.y+30,ab.y+160,y);if(ab.n==='lan')o=1-sm(ab.z-150,ab.z-20,y);
el.w.style.opacity=o;if(o){const H=cl(VH*.125,74,104);let n=0;muhS+=(muh-muhS)*.14;const q0=jagah(ab,l-60);if(Math.abs(p[0]-q0[0])>14)muh=p[0]>q0[0]?1:-1;
for(let i=0;i<3;i++){const e=el.wa[i];if(i===1&&ab.s===2){e.style.visibility='hidden';continue}e.style.visibility='';const m=n,pas=n++*H*.42/U,lp=l-pas;let q;if(lp>=0)q=jagah(ab,lp);else{const j=seg.indexOf(ab),k=seg[j-1];q=k&&k.s&&Math.abs(k.z-ab.y)<1?jagah(k,k.l+lp):jagah(ab,0)}
const c=CHAL[i],h=H*c[2],w=h*c[0]/c[1],kd=Math.floor((l+ab.y*1.2+i*70)*U/(H*.085)),fr=((kd%12)+12)%12;e.style.width=w+'px';e.style.height=h+'px';e.style.backgroundPosition=`${fr%6*20}% ${fr>5?100:0}%`;e.style.zIndex=Math.round(q[1]);e.style.transform=`translate(${cl(q[0]*U-w/2-muhS*Math.max(0,m*H*.36-Math.abs(p[0]-q[0])*U),2,W-w-2)}px,${q[1]*U-h*.97}px) scaleX(${muh})`}}}
else{el.o.style.opacity=0;el.w.style.opacity=0}
// नीचे चलो वाला इशारा
const n0=1-sm(20,160,P);el.n.style.opacity=n0;el.n.style.visibility=n0?'visible':'hidden';
// किनारे के दीये
const kul=top.dp+el.dpH,abhi=P/U+VH*.5/U;let kt=0;DIS.forEach((d,i)=>{const v=abhi>top[d]+(i?80:-1e9);if(v)kt=i+1;el.r[i].className=v?'on':''});el.r[kt-1].className='on ab';if(el.kt!==kt){el.kt=kt;el.rp.setAttribute('aria-valuenow',kt);el.rp.setAttribute('aria-valuetext',DIN[kt-1])}
const raat=ph>top.ghar-VH*.2/U&&ph<kul-VH*.35/U;box.classList.toggle('raat',raat);el.pn[0].parentNode.style.opacity=1-sm(top.lan+500,top.ghar+100,ph);el.rp.style.opacity=el.u.style.opacity=ph>kul-VH*.45/U?0:1;el.u.style.visibility=ph>kul-VH*.45/U?'hidden':'';
// वन में तीनों आगे बढ़ते हैं
{const v=sm(top.van-VH*.1/U,top.van+900,ph),k=v*26;el.t.style.transform=`translate(${v*14*U}px,${(-v*46+Math.abs(Math.sin(k))*-5)*U}px) rotate(${Math.sin(k)*.5}deg) scale(${1-v*.07})`}
// हनुमान जी समुद्र के ऊपर से
{const v=cl((y-top.set-560)/900);el.h.style.visibility=v>0&&v<1?'visible':'hidden';if(v>0&&v<1){el.h.style.transform=`translate(${(-330+v*1400)*U}px,${(1000-v*270+Math.sin(v*9)*18)*U}px)`;const f=Math.floor(v*34)%10;el.h.style.backgroundPosition=`${f%5*25}% ${f>4?100:0}%`}if(y>top.set+1130)setu()}
{const v=sm(top.ghar+230,top.ghar+430,y);el.g.style.opacity=v;el.g.style.transform=`translateY(${(1-v)*40*U}px)`}
// दीपों वाली अयोध्या: रुकी हुई screen, दीये पास से दूर तक जलते हैं
{const st=top.dp*U,a=VH*.3,q=cl((P-st+a)/(el.dpH*U-VH+a)),dw=Math.max(W,VH*.587);
// जली हुई तस्वीर उतरने तक अँधेरा नहीं हटता
el.bj.forEach((e,i)=>{e.style.opacity=lit?1-sm(.05+(4-i)*.125,.23+(4-i)*.125,q):1});const v=cl((q-.16)/.74),s=1-.76*Math.pow(v,.75),b=Math.sin(v*40);el.tn.style.transform=`translate(-50%,${-(1-s)/.76*.355*dw-Math.abs(b)*.003*dw*s}px) rotate(${b*.5}deg) scale(${s})`;el.tn.style.opacity=1-sm(.93,1,v);
const d=sm(.56,.7,q),d0=sm(.08,.2,q)*(1-sm(.44,.54,q));el.dt.style.opacity=d;el.dt.style.transform=`translateY(${(1-d)*16}px)`;el.dp1.style.opacity=d0;el.ds.style.setProperty('--ant',sm(.84,1,q).toFixed(3))}
// पंखुड़ियाँ
if(!kam())el.pn.forEach((e,i)=>{const g=.25+i%4*.13,yy=((i*173+P*g)%(VH+60))-30;e.style.transform=`translate(${Math.sin(P/260+i*2)*22}px,${VH-yy}px) rotate(${P*.12*(i%2?1:-1)+i*50}deg)`})};
const chal=t=>{raf=0;if(!dikh()){pt=0;return}const dt=Math.min(.05,(t-(pt||t-16))/1000);pt=t;if(L.scrollLeft)L.scrollLeft=0;G=L.scrollTop;P=kam()?G:P+(G-P)*(1-Math.exp(-dt*14));if(Math.abs(G-P)<.4)P=G;rakho();if(P!==G)raf=requestAnimationFrame(chal);else pt=0};
const dikh=()=>L&&!L.hidden&&!document.hidden&&box?.isConnected&&!sheet&&S&&!S.name;
const jaag=()=>{if(!raf&&dikh())raf=requestAnimationFrame(chal)};
// keyboard खुलने या पता-पट्टी के छिपने पर दृश्य उछले नहीं
const naap=()=>{if(!L||!box?.isConnected)return;const w=el.kl.clientWidth,h=L.clientHeight;if(!w||!h||sheet)return;if(w===W&&Math.abs(h-VH)<130&&VH)return;const q=U?L.scrollTop/U:0,pw=W;W=w;U=w/1000;VH=h;box.style.setProperty('--u',U+'px');box.style.setProperty('--vh1',h+'px');el.dpH=(h*2.1)/U;if(pw&&pw!==w)L.scrollTop=q*U;P=L.scrollTop;jaag();raf||requestAnimationFrame(()=>rakho())};
return{lagao(l){L=l;if(!box){banao();L.addEventListener('scroll',jaag,{passive:true});new ResizeObserver(naap).observe(L);L.addEventListener('keydown',e=>{if(e.key==='Escape'&&sheet){e.stopPropagation();band()}});L.addEventListener('click',e=>{if(e.target===L&&sheet)band()})}
L.classList.add('syo');L.querySelector('form').before(box);naap();form();rakho();jaag()},
shuru(s=''){sheet=s;form();L.scrollTop=0;P=G=0;rakho();jaag()},hatao(){sheet='';L?.classList.remove('syo','sheet')},laga:()=>!!box?.isConnected,kholo,_u:()=>U,_top:()=>top}})();
// app के login page से जोड़ो। जिसका नाम पहले से है (बिना खाते वाला), उसे सीधा छोटा page।
{const o=loginView;loginView=()=>{const l=$('#login'),y=l.scrollTop,naya=l.hidden||!YATRA.laga();o();if(S.name){YATRA.hatao();if(naya)l.scrollTop=0;return}
l.querySelector('.pic')?.remove();YATRA.lagao(l);if(!naya){l.scrollTop=y;return}
// log out करके आए, या भाषा बदली: form सीधे खुला मिले
let f='';try{f=sessionStorage.getItem('shriram-form');sessionStorage.removeItem('shriram-form')}catch{}YATRA.shuru(f==='sheet'?'new':isOut()?'in':'');if(isOut()&&km!=='in'){km='in';loginView()}}
const b=act.bhasha;act.bhasha=(d,e)=>{const s=$('#login.sheet');b(d,e);if(s)try{sessionStorage.setItem('shriram-form','sheet')}catch{}}}
