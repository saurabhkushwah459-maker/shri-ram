// राम नाम लेखन: खेल नहीं, भक्ति। जाप वाले बटन में माला के साथ रहता है।
// lekhan = मुख्य, lekhan:likho = लिखने का पन्ना, lekhan:poora = लक्ष्य पूरा, lekhan:yatra = महीने का हिसाब
const LK=108,RAMP='M59.8 83.9V67.6H137.2V83.9H114.7Q122.7 96 123.8 108.3Q124.9 120.7 118 131.2Q111.1 141.7 96.9 147Q109.3 165 132.1 176.3L127.3 182.4Q119.5 178 113.8 174.3Q108.1 170.6 100.1 164.7Q92.1 158.7 86.4 153.1Q80.7 147.4 75.3 139.5Q69.8 131.7 66.9 123.6Q70.7 112.8 74.8 108.1Q76.3 106.2 80.4 108.3Q84.5 110.3 87.7 113.4Q88.9 114.5 89.8 119.4Q90.8 124.2 91.8 126.6Q98.6 124.4 102.3 119.6Q106 114.7 106.7 108.6Q107.4 102.5 106.5 96.4Q105.5 90.2 103.2 83.9ZM134.1 83.9V67.6H181.2V83.9H168.1V182.4L147 172.9V83.9ZM179.5 83.9V67.6H300.2V83.9H287.4V182.4L266.4 172.9V143.6H231.2Q231.2 152.3 228.9 158.2Q226.6 164.2 223.3 166.7Q220 169.1 216 169.9Q212.1 170.6 209.2 170.1Q206.4 169.6 204.7 168.4Q193.6 161 186.6 152.6Q184.9 150.6 184.4 147.4Q183.9 144.1 184.9 140.4Q186 136.6 188.6 133.3Q191.2 130 196.8 128.1Q202.4 126.1 210.1 126.4V83.9ZM231.2 127 266.4 126.8V83.9H231.2ZM209.9 142.9Q204.7 142.3 201.4 144.1Q198.2 146 198.1 148.5Q198 151.1 199.4 153.3Q200.9 154.5 203.3 154.9Q205.7 155.3 207.8 152.1Q209.9 148.9 209.9 142.9Z';
const lkAaj=()=>{roll();return S.day.c.lekhan||0};
// किस दिन कितने नाम। पुराने दिन saved पन्नों और पिछले कामों की सूची से पहचाने जाते हैं।
const lkDin=()=>{const a={},b={},o={...(S.ld||{})};for(const p of pages)if(p.t&&Array.isArray(p.n)){const d=dk(new Date(+p.t));a[d]=(a[d]||0)+p.n.length}for(const x of S.log)if(x.w==='लेखन'){const d=dk(new Date(x.t));b[d]=(b[d]||0)+1}for(const m of[a,b])for(const d in m)o[d]=Math.max(o[d]||0,m[d]);const n=lkAaj();if(n)o[dk()]=Math.max(n,o[dk()]||0);return o};
const lkLagatar=(o=lkDin())=>{const d=new Date;let n=0;if(!o[dk(d)])d.setDate(d.getDate()-1);while(o[dk(d)]){n++;d.setDate(d.getDate()-1)}return n};
const PATTI=k=>`<div class="lks" role="group" aria-label="माला जाप या राम नाम लेखन"><button data-a="play" data-g="mala" class="${k==='mala'?'on':''}" aria-pressed="${k==='mala'}"><svg viewBox="0 0 24 24" aria-hidden="true">${NIC.jaap}</svg>माला जाप</button><button data-a="play" data-g="lekhan" class="${k==='mala'?'':'on'}" aria-pressed="${k!=='mala'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.500 3.500C13 4 7.500 8.500 6 16l-2.500 4.500M6 16c6 .5 11-3 14.500-12.500M9.500 12.500l4-.5"/></svg>राम नाम लेखन</button></div>`;
const LKH=(a,r)=>`<header class="yh"><button class="bk gol" data-a="${a}" aria-label="वापस"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.500 5.500L8 12l6.500 6.500"/></svg></button><div></div>${r}</header>`;
const lkAnk=()=>`<button class="yk" data-a="pkya" aria-label="आज के अंक ${N(S.day.p)}, जानकारी देखो"><img src="roop/diya.webp" alt=""><span><small>आज के अंक</small><b>${N(S.day.p)}</b></span></button>`;
const LKN=`<p class="lkn">अपने भाव से लिखो, हर नाम एक जप</p>`;
GAMES.lekhan=x=>{if(x==='likho')return S.seen['kp'+kpHal().c]?lkLikho():kpJild();if(x==='copy')return kpSuchi();{const m=/^(copy|puri)-(\d+)$/.exec(x||'');if(m){const c=+m[2],h=kpHal().c;if(m[1]==='puri'&&c<h)return kpPoori(c);return c<=h?kpDekho(c):kpSuchi()}}if(x==='poora'&&lkAaj()>=LK)return lkPoora();if(x==='yatra')return lkYatra();
const n=lkAaj(),r=rangAbhi()==='raat';$('#game').innerHTML=`<div class="lk ml lkm"><div class="lkt">${LKH('quit',lkAnk())}${SHIR(r?'रात्रि लेखन':'राम नाम लेखन',r?'शांत मन, राम नाम':'उंगली से लिखो, मन से जपो')}${PATTI('lekhan')}
<div class="lkg"><button data-a="play" data-g="lekhan:yatra" aria-label="आज ${N(n)} नाम, लेखन यात्रा देखो"><small>आज के नाम</small><b>${N(n)}</b></button><button data-a="play" data-g="lekhan:yatra" aria-label="कुल ${N(S.w)} नाम, लेखन यात्रा देखो"><small>कुल नाम</small><b>${bade(S.w)}</b></button><div class="gola" role="img" aria-label="आज का लक्ष्य ${LK} में से ${Math.min(LK,n)}"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="a" cx="60" cy="60" r="52" pathLength="100" stroke-dasharray="${Math.min(100,n/LK*100)} 200" ${n?'':'opacity="0"'}/></svg><b>${N(Math.min(LK,n))}<i> / ${LK}</i></b><small>आज का लक्ष्य</small></div></div>${kpCard()}</div>
<div class="lka" role="img" aria-label="खुली कॉपी, जिसमें राम नाम लिखा है"></div>
<div class="lkb">${CTA(n?(n>=LK?'और नाम लिखो':'आगे लिखो'):'लिखना शुरू करो','data-a="play" data-g="lekhan:likho"')}<div class="lk2"><button class="lky" data-a="play" data-g="lekhan:copy">मेरी कॉपियाँ<span aria-hidden="true"> ›</span></button><button class="lky" data-a="play" data-g="lekhan:yatra">मेरी लेखन यात्रा<span aria-hidden="true"> ›</span></button></div></div></div>`};
// अंदर के पन्ने से एक कदम पीछे
act.lkp=()=>{if(history.state?.d)history.back();else play('lekhan')};
// ---------- लिखने का पन्ना ----------
// हर नाम 360 x 250 की जगह में नापा जाता है (पुराने पन्ने भी इसी नाप में हैं), इसलिए हर screen पर एक जैसा चलता है।
// ऊपर अपने हाथ से लिखो, नीचे खुली कॉपी के दोनों पेज पर नाम वैसे ही दिखते हैं जैसे लिखे गए। बायाँ भरे तो दायाँ, दोनों भरें तो पन्ना पलटे।
const PANNA=11,LKHINT='हल्के अक्षरों के ऊपर उंगली चलाकर राम लिखो।',lkRekha=n=>String(n).split('|').map(s=>/^[\d., -]+$/.test(s)?`<polyline points="${s}" fill="none" stroke="#b23a08" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>`:'').join('');
const lkLikho=()=>{const n0=lkAaj();$('#game').innerHTML=`<div class="lk ml lkw">${RMP}<div class="lkt"><header class="yh"><button class="bk gol" data-a="lkp" aria-label="वापस"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.500 5.500L8 12l6.500 6.500"/></svg></button><h1 class="kpt" id="kpt"></h1><span class="yk"><img src="roop/diya.webp" alt=""><span><small>आज के नाम</small><b id="gp">${N(n0)}</b></span></span></header>
<div class="kph"><p><span id="kpi"></span><span id="kpu"></span></p><div class="kpl"><i id="kpw"></i></div></div></div>
<div class="lkp"><div class="kgz do2" id="kgz"><div class="lkc" id="lkz"><canvas id="lk0" aria-hidden="true"></canvas><canvas id="lk1" aria-label="यहाँ उंगली से राम लिखो"></canvas></div><p id="lkh">${LKHINT}</p><div class="kbk" id="kbk"></div></div><img class="qlm" id="qlm" src="roop/kalam.webp" alt=""></div>
<div class="lkb do"><button class="alt" data-a="lkx"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 20h11M14.500 5.500l5 5-8.500 8.500H7l-3.500-3.500Z M9.500 10.500l5 5"/></svg>मिटाओ</button><button class="cta" data-a="lkn"><span>लिख लिया</span>${TIR}</button></div></div>`;
const K=$('#kgz'),Z=$('#lkz'),c0=$('#lk0'),c1=$('#lk1'),q=$('#qlm'),h=$('#lkh'),P=new Path2D(RAMP),D=Math.min(halka()?1.5:2.5,devicePixelRatio||1);
let W=0,H=0,s=1,ox=0,oy=0,st=[],cur=null,done=false,af=0,T=0;
// जाँच के लिए 180 x 125 के दो छोटे नक्शे: असली अक्षर, और उनके आसपास की छूट
const w2=180,h2=125,nk=lw=>{const c=document.createElement('canvas');c.width=w2;c.height=h2;const x=c.getContext('2d',{willReadFrequently:true});x.scale(.5,.5);x.fill(P);if(lw){x.lineWidth=lw;x.lineJoin='round';x.stroke(P)}const d=x.getImageData(0,0,w2,h2).data,a=new Uint8Array(w2*h2);for(let i=0;i<a.length;i++)a[i]=d[i*4+3]>120?1:0;return a},akshar=nk(0),chhoot=nk(32),kul=akshar.reduce((a,b)=>a+b,0);
const jaanch=()=>{const ch=new Uint8Array(w2*h2),r=8.5;let hua=0,u=0,and=0;const bindu=(X,Y)=>{const a=X/2,b=Y/2;u++;if(chhoot[(b|0)*w2+(a|0)]&&a>=0&&a<w2&&b>=0&&b<h2)and++;for(let y=Math.max(0,b-r|0);y<=Math.min(h2-1,b+r);y++)for(let x=Math.max(0,a-r|0);x<=Math.min(w2-1,a+r);x++){const i=y*w2+x;if(akshar[i]&&!ch[i]&&(x-a)**2+(y-b)**2<=r*r){ch[i]=1;hua++}}};
for(const l of st){bindu(...l[0]);for(let j=1;j<l.length;j++){const a=l[j-1],b=l[j],k=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/4));for(let i=1;i<=k;i++)bindu(a[0]+(b[0]-a[0])*i/k,a[1]+(b[1]-a[1])*i/k)}}return{pura:hua/kul,sahi:u?and/u:0}};
const naap=()=>{const w=Z.clientWidth,hh=Z.clientHeight;if(!w||!hh||w===W&&hh===H)return;W=w;H=hh;s=Math.min(W/300,H/170);ox=(W-360*s)/2;oy=(H-250*s)/2;for(const c of[c0,c1]){c.width=W*D;c.height=H*D}
const x=c0.getContext('2d');x.setTransform(D*s,0,0,D*s,D*ox,D*oy);x.fillStyle='#eec48a';x.globalAlpha=.5;x.fill(P);x.globalAlpha=.75;x.strokeStyle='#b8733a';x.lineWidth=1.5;x.lineCap='round';x.setLineDash([.1,4.6]);x.stroke(P);rakhoQ(276,214);rang()};
// अपनी लिखावट: उंगली जहाँ गई, स्याही वहीं
const rang=()=>{af=0;const x=c1.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c1.width,c1.height);x.setTransform(D*s,0,0,D*s,D*ox,D*oy);x.strokeStyle='#b23a08';x.lineWidth=13;x.lineCap=x.lineJoin='round';for(const l of st){const z=l.at(-1);x.beginPath();x.moveTo(...l[0]);for(let i=1;i<l.length-1;i++)x.quadraticCurveTo(l[i][0],l[i][1],(l[i][0]+l[i+1][0])/2,(l[i][1]+l[i+1][1])/2);x.lineTo(z[0]+.1,z[1]);x.stroke()}},mango=()=>{af=af||requestAnimationFrame(rang)};
const rakhoQ=(X,Y)=>{q.style.transform=`translate(${ox+X*s}px,${oy+Y*s}px)`};
const jagah=e=>{const r=LF(e,c1);return[Math.round((r.u*W-ox)/s),Math.round((r.v*H-oy)/s)]};
// खुली कॉपी के दोनों पेज। baen = बाएँ पेज की लिखावट, जब दाएँ पर लिख रहे हों
const B=$('#kbk');let baen=[];
const dono=(k,n)=>k%2?kpPej(k-1,baen,PANNA)+kpPej(k,n,n.length,1):kpPej(k,n,n.length,1)+kpPej(k+1,[],0),khane=(k,n)=>{B.innerHTML=dono(k,n)};
{const z=kpHal();if(z.k%2){const dal=r=>{const n=r[z.k-1];if(!n||!B.isConnected)return!!n;baen=n;const e=B.querySelector(`:scope>[data-k="${z.k-1}"] ol`);if(e)e.innerHTML=khaneHTML(n,PANNA);return true};KPB.phone(z.c).then(r=>dal(r)||KPB.lao(z.c).then(dal)).catch(()=>{})}}
// हमेशा दिखने वाला हिसाब: कॉपी नंबर, पेज नंबर, इस कॉपी के नाम, पूरी कॉपियाँ
const hisab=(w=S.w)=>{const z=kpHal(w);$('#kpt').innerHTML=`<span>${kpNaam(z.c)}</span><small>पेज ${z.k+1} / ${PEJ}</small>`;$('#kpi').textContent=`कॉपी में ${N(z.i)} / ${N(KP)}`;$('#kpu').textContent=`पूरी कॉपियाँ ${N(z.c)}`;$('#kpw').style.width=Math.max(3,z.i/KP*100)+'%'};
let lt=Date.now();
const likhna=t=>{h.textContent=t};
const naya=()=>{st=[];cur=null;clearTimeout(T);rakhoQ(276,214);rang()};
c1.onpointerdown=e=>{e.preventDefault();if(done||cur)return;clearTimeout(T);try{c1.setPointerCapture(e.pointerId)}catch{}cur=[jagah(e)];cur.id=e.pointerId;st.push(cur);rakhoQ(...cur[0]);q.classList.add('ch');likhna(LKHINT);mango()};
c1.onpointermove=e=>{if(!cur||e.pointerId!==cur.id)return;const z=e.getCoalescedEvents?.()||[];for(const g of z.length?z:[e]){const p=jagah(g),l=cur.at(-1);if(Math.hypot(p[0]-l[0],p[1]-l[1])>=3)cur.push(p)}rakhoQ(...cur.at(-1));mango()};
// पूरा नाम लिखकर उंगली हटाई और एक सेकंड रुके, तो नाम अपने आप पन्ने पर। बीच में फिर लिखने लगे तो रुक जाता है।
c1.onpointerup=c1.onpointercancel=e=>{if(!cur||e.pointerId!==cur.id)return;cur=null;q.classList.remove('ch');const j=jaanch();if(j.pura>.93&&j.sahi>.75)T=later(1000,poora)};
const poora=()=>{if(done||!st.length)return;done=true;cur=null;clearTimeout(T);q.classList.remove('ch');
const z=kpHal(),kc=(S.kc??={})[z.c]??={s:0,t0:Date.now(),a:z.i};if(z.i&&kc.a===z.i&&!kc.s){const d=Object.keys(lkDin()).sort()[0];if(d)kc.t0=+new Date(d+'T00:00')}
const T1=Date.now();kc.s+=Math.min(60,Math.round((T1-lt)/1000));lt=T1;kpPanna();
S.pg.push(kpHalka(st.map(a=>a.map(p=>p.join(',')).join(' ')).join('|')));jap(1,'w');S.ld=S.ld||{};S.ld[dk()]=(S.day.c.lekhan||0)+1;{const k=Object.keys(S.ld);if(k.length>400)k.sort().slice(0,k.length-400).forEach(d=>delete S.ld[d])}
const dikh=[...S.pg],i=dikh.length-1,bhara=dikh.length>=PANNA,copyPuri=S.w%KP===0;if(copyPuri){kc.t1=T1;kc.d=kpDin(z.c)}
if(bhara){KPB.likho(z.c,z.k,S.pg);S.pg=[]}const p=did('lekhan'),n=lkAaj();save();
if(ijazat('kampan'))navigator.vibrate?.(18);if(ijazat('dhwani'))naamBolo();
khane(z.k,dikh);naya();hisab(bhara?S.w-1:S.w);if(bhara)$('#kpi').textContent=`कॉपी में ${N(copyPuri?KP:S.w%KP)} / ${N(KP)}`;
// लिखा हुआ नाम ऊपर से उतरकर अपने खाने में बैठता है
const li=B.querySelector('.on ol').children[i],v=li?.querySelector('svg');if(v&&!calm()){let x=0,y=0;for(let o=li;o&&o!==K;o=o.offsetParent){x+=o.offsetLeft;y+=o.offsetTop}const w=li.offsetWidth,hh=li.offsetHeight,k=300*s/Math.min(w,hh*300/170);const pj=li.closest('.kpP');pj.classList.add('ud2');v.style.zIndex=5;v.animate([{transform:`translate(${W/2-x-w/2}px,${H/2-y-hh/2}px) scale(${k})`},{transform:'none'}],{duration:420,easing:'cubic-bezier(.3,.7,.3,1)'}).onfinish=()=>{v.style.zIndex='';pj.classList.remove('ud2')}}
if(p)udao('+'+N(p),c1);$('#gp').textContent=N(n);likhna(bhara?z.k%2?'दोनों पेज पूरे हुए और save हो गए।':'पेज पूरा हुआ। अब सामने वाले पेज पर लिखो।':'बहुत सुंदर! अगला राम लिखो।');
if(copyPuri)return later(1500,()=>play('lekhan:puri-'+z.c));
if(n===LK)return later(1300,()=>play('lekhan:poora'));
// बायाँ पेज भरा तो दाएँ पर आओ। दोनों भरे तो थोड़ी देर दिखें, फिर पन्ना पलटे।
if(bhara){const aage=()=>{done=false;lt=Date.now()};if(z.k%2===0){baen=dikh;return later(700,()=>{khane(z.k+1,[]);hisab();aage()})}
return later(1100,()=>{baen=[];kpPalto(B,dono(z.k+1,[])).then(()=>{if(!B.isConnected)return;hisab();likhna(LKHINT);aage()})})}
later(calm()?0:300,()=>{done=false})};
act.lkx=()=>{if(!done){naya();likhna(LKHINT)}};
const tok=t=>{likhna(t);if(!calm())h.animate([{transform:'none'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],{duration:300})};
act.lkn=()=>{if(done)return;clearTimeout(T);if(!st.length)return tok('पहले राम लिखो।');const j=jaanch();if(j.sahi<.5)return tok('लिखावट अक्षरों से बाहर जा रही है। मिटाकर ध्यान से लिखो।');if(j.pura<.6)return tok('कुछ हिस्सा छूट गया है। पूरा राम लिखो, ऊपर की रेखा भी।');poora()};
khane(kpHal().k,kpPanna());hisab();naap();const ro=new ResizeObserver(naap);ro.observe(Z);onStop(()=>{ro.disconnect();cancelAnimationFrame(af);clearTimeout(T)})};
// ---------- लक्ष्य पूरा ----------
const lkPoora=()=>{const n=lkAaj();$('#game').innerHTML=`<div class="lk ml lkq">${LKH('lkp',lkAnk())}${SHIR('आज का लक्ष्य पूरा','वाह! आपका भाव, राम नाम में')}<div class="lka" role="img" aria-label="${LK} राम नाम लिखे"></div>${n>LK?`<p class="lkn">आज कुल ${N(n)} नाम लिखे</p>`:''}<div class="lkb"><button class="cta wp" data-a="lks">${WAP}<span>WhatsApp पर भेजो</span></button>${CTA('कल फिर लिखेंगे','data-a="quit"')}<button class="lky" data-a="play" data-g="lekhan:likho">अभी और लिखो<span aria-hidden="true"> ›</span></button></div></div>`;pushp();if(ijazat('dhwani'))SND.bell(0,.08);lkTasveer().catch(()=>{})};
// भेजने वाली तस्वीर: नाम, तारीख़ और shreeramapp.com के साथ
let lkB=null,lkBk='';const lkTasveer=async()=>{const n=Math.max(LK,lkAaj()),key=dk()+S.name+n;if(lkB&&lkBk===key)return lkB;try{await Promise.all(['64px Shir','28px Mukta'].map(f=>document.fonts.load(f,'राम A')))}catch{}
const im=await new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src='roop/lekhan-poora.webp'}),W=1080,H=1620,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.fillStyle='#fdeed3';x.fillRect(0,0,W,H);const h=W*im.height/im.width,y=165;x.drawImage(im,0,y,W,h);
for(const[a,b]of[[y,y+110],[y+h,y+h-110]]){const g=x.createLinearGradient(0,a,0,b);g.addColorStop(0,'#fdeed3');g.addColorStop(1,'#fdeed300');x.fillStyle=g;x.fillRect(0,Math.min(a,b)-1,W,111)}
x.textAlign='center';const Y='Ank,Shir,"Yatra One",Mukta,sans-serif',M='Ank,Mukta,sans-serif',t=(s,y,z,f,col)=>{x.font=`${z}px ${f}`;while(x.measureText(s).width>W-120&&z>20){z-=2;x.font=`${z}px ${f}`}x.fillStyle=col;x.fillText(s,W/2,y)};
t('आज का लक्ष्य पूरा',120,84,Y,'#7f1d1d');t(S.name,y+h+38,74,Y,'#a8480b');t(new Date().toLocaleDateString('hi-IN',{day:'numeric',month:'long',year:'numeric'})+(n>LK?`  |  कुल ${N(n)} नाम`:''),y+h+88,34,M,'#6b3a1e');t('shreeramapp.com',y+h+142,42,M,'#7f1d1d');
lkB=await new Promise(r=>c.toBlob(r,'image/jpeg',.9));lkBk=key;return lkB};
act.lks=async()=>{const txt=BHASHA.en()?`Jai Shri Ram! I wrote ${N(lkAaj())} Ram Naam today. Write with me.\n${SITE}ram-naam-lekhan`:`जय श्री राम! मैंने आज ${N(lkAaj())} राम नाम लिखे। आप भी मेरे साथ लिखो।\n${SITE}ram-naam-lekhan`;let b;try{b=await lkTasveer()}catch{}
if(b){const f=new File([b],'ram-naam-lekhan.jpg',{type:'image/jpeg'});if(navigator.canShare?.({files:[f]}))try{return await navigator.share({files:[f],text:txt})}catch(e){if(e.name==='AbortError')return}}window.open(wa(txt),'_blank','noopener')};
// ---------- मेरी लेखन यात्रा ----------
let lkM=0;act.lkmah=d=>{lkM=Math.min(0,lkM+ +d.n);lkYatra(1)};
const lkYatra=ruk=>{if(!ruk)lkM=0;const o=lkDin(),a=new Date;a.setDate(1);a.setMonth(a.getMonth()+lkM);const y=a.getFullYear(),m=a.getMonth(),din=new Date(y,m+1,0).getDate(),aaj=dk(),n=lkAaj(),L=lkLagatar(o),sc=ruk?$('.lkY').scrollTop:0;
$('#game').innerHTML=`<div class="lk ml lkY">${LKH('lkp',lkAnk())}${SHIR('मेरी लेखन यात्रा','हर नाम, आपकी भक्ति की कहानी')}
<div class="lkg tn"><div>${DIYA}<b>${N(L)} दिन</b><small>लगातार लेखन</small></div><div>${ART.sym('kalash')}<b>${bade(S.w)}</b><small>कुल नाम</small></div><div>${ART.sym('kamal')}<b>${N(n)}</b><small>आज के नाम</small></div></div>
<section class="cal"><header><h2>${a.toLocaleDateString('hi-IN',{month:'long',year:'numeric'})}</h2><button class="bk gol" data-a="lkmah" data-n="-1" aria-label="पिछला महीना"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.500 5.500L8 12l6.500 6.500"/></svg></button><button class="bk gol" data-a="lkmah" data-n="1" aria-label="अगला महीना" ${lkM?'':'disabled'}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.500 5.500L16 12l-6.500 6.500"/></svg></button></header><div class="cg">${['रवि','सोम','मंगल','बुध','गुरु','शुक्र','शनि'].map(x=>`<b>${x}</b>`).join('')}${'<i></i>'.repeat(new Date(y,m,1).getDay())}${[...Array(din)].map((_,i)=>{const d=`${y}-${pad(m+1)}-${pad(i+1)}`,k=o[d]||0;return`<span class="${k>=LK?'pu':''} ${d===aaj?'aa':d>aaj?'ag':''}" ${k?`role="img" aria-label="${i+1}, ${N(k)} नाम"`:''}>${i+1}${k?'<img src="roop/diya.webp" alt="">':''}</span>`}).join('')}</div><p><span><img src="roop/diya.webp" alt="">नाम लिखे</span><span><u class="pu"></u>${LK} पूरे</span><span><u class="aa"></u>आज</span></p></section>
${kpCard()}
<div class="lkb">${CTA(n?'आज आगे लिखो':'आज लिखना शुरू करो','data-a="play" data-g="lekhan:likho"')}</div>
</div>`;if(ruk)$('.lkY').scrollTop=sc};
