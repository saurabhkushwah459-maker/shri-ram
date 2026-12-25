// खड़ी या आड़ी screen। हर गेम में, आगे बनने वालों में भी, ऊपर की पट्टी का बटन यही चलाता है।
// Phone खुद न घूमे (lock लगा हो, iPhone हो या Android app हो) तो पूरा गेम घुमाकर दिखाते हैं। iframe वाले गेम को बस नई चौड़ाई-ऊँचाई मिलती है।
const GHK='shriram-ghumao';let ghP={},GR=0,ghL=null,ghY=0;try{ghP=JSON.parse(localStorage.getItem(GHK)||'{}')||{}}catch{}
const ghKey=()=>gnow.split(':')[0];
// किसी चीज़ के अंदर उंगली कहाँ है (0 से 1), घूमी हुई screen पर भी सही
const LF=(e,el)=>{const r=el.getBoundingClientRect(),X=e.clientX,Y=e.clientY;return GR>0?{u:(Y-r.top)/r.height,v:(r.right-X)/r.width}:GR<0?{u:(r.bottom-Y)/r.height,v:(X-r.left)/r.width}:{u:(X-r.left)/r.width,v:(Y-r.top)/r.height}};
const ghLand=()=>document.documentElement.classList.contains('land');
// canvas वाले गेम की दुनिया कितनी चौड़ी हो, जब ऊँचाई gh हो
const ghW=(gw,gh,mx,side=0)=>{const s=document.documentElement.style;if(!ghLand())return gw;const W=parseFloat(s.getPropertyValue('--W'))-60-side,H=parseFloat(s.getPropertyValue('--H'))-28;return Math.round(Math.max(gw,Math.min(mx,gh*W/H)))};
const ghSet=()=>{const R=document.documentElement,b=document.body,on=!$('#game').hidden&&!!gnow,btn=$('#gho');btn.hidden=!on;
if(!on){if(ghL!==null){ghL=null;GR=0;R.classList.remove('gr','land');['--W','--H','--vh','--dvh','--vw'].forEach(p=>R.style.removeProperty(p));b.style.transform='';scrollTo(0,ghY)}return}
// लिखते समय keyboard खुलने से screen न घूमे
if(ghL!==null&&document.activeElement?.matches?.('input,textarea'))return;
const vw=innerWidth,vh=innerHeight,wide=vw>vh,p=ghP[ghKey()],want=p||(wide?'a':'k'),phone=matchMedia('(pointer:coarse)').matches&&Math.min(vw,vh)<=600;let W=vw,H=vh,t='translate(0,0)';GR=0;
if(want==='a'&&!wide){GR=1;W=vh;H=vw;t=`translate(${vw}px,0) rotate(90deg)`}
else if(want==='k'&&wide){if(phone){GR=(screen.orientation?.angle??window.orientation)===90?-1:1;W=vh;H=vw;t=GR>0?`translate(${vw}px,0) rotate(90deg)`:`translate(0,${vh}px) rotate(-90deg)`}else{W=Math.min(vw,Math.round(vh*.62));t=`translate(${Math.round((vw-W)/2)}px,0)`}}
const land=W>H&&(H<=600||p==='a');if(ghL===null)ghY=scrollY;
R.classList.add('gr');R.classList.toggle('land',land);for(const[k,v]of[['--W',W],['--H',H],['--vh',H/100],['--dvh',H/100],['--vw',W/100]])R.style.setProperty(k,v+'px');b.style.transform=t;
btn.querySelector('b').textContent=W>H?'सीधी screen':'चौड़ी screen';btn.setAttribute('aria-label',W>H?'गेम खड़ी screen में करो':'गेम आड़ी screen में करो');
const old=ghL;ghL=land;
// जिन गेम की दुनिया canvas पर बनती है, वो नई चौड़ाई में level दोबारा शुरू करते हैं
if(old!==null&&old!==land){const k=ghKey();if($('#gc,#bc')&&!$('#ov').innerHTML){const ch=$('#bc')||window.__g?.run;play(k);if(ch)toast('Level नई screen में शुरू से है।')}}};
act.ghumao=()=>{const s=document.documentElement.style,a=parseFloat(s.getPropertyValue('--W'))>parseFloat(s.getPropertyValue('--H'));ghP[ghKey()]=a?'k':'a';try{localStorage.setItem(GHK,JSON.stringify(ghP))}catch{}ghSet();try{$('.kf')?.contentWindow.focus()}catch{}};
addEventListener('resize',()=>{ghSet();setTimeout(ghSet,250)});addEventListener('orientationchange',()=>setTimeout(ghSet,250));document.addEventListener('focusout',()=>setTimeout(ghSet,300));
