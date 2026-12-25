// भाषा: हिंदी (शुरू से यही) या English। Code में शब्द जैसे हैं वैसे रहते हैं, screen पर आते समय यहीं बदलते हैं।
// हिंदी: point, level जैसे अंग्रेज़ी शब्द भी हिंदी में। English: angrezi.js की सूची से।
// जो बदलना नहीं है (नाम, चौपाई, स्तुति) उस पर translate="no" लगाओ।
const BHASHA=(()=>{
const K='shriram-bhasha';let L='hi';try{L=localStorage.getItem(K)==='en'?'en':'hi'}catch{}
// लंबे शब्द पहले
const HI=[['Edit Profile','प्रोफ़ाइल बदलो'],['Admin panel','एडमिन पैनल'],['Memory Match','जोड़ी मिलाओ'],['तस्वीर Puzzle','टूटी तस्वीर जोड़ो'],['silent mode','साइलेंट मोड'],['refer code','कोड'],['log ?out','लॉग आउट'],['App Download करो','ऐप लगाओ'],['points?','अंक'],['games?','खेल'],['levels?','लेवल'],['badges?','पदक'],['quiz','क्विज़'],['puzzle','टूटी तस्वीर'],['memory','जोड़ी मिलाओ'],['codes?','कोड'],['link','लिंक'],['copy','कॉपी'],['download','लगाओ'],['status','स्टेटस'],['apps?','ऐप'],['phone','फ़ोन'],['ID','आईडी'],['password','पासवर्ड'],['login','लॉगिन'],['save','सेव'],['online','ऑनलाइन'],['internet','इंटरनेट'],['net','नेट'],['admin','एडमिन'],['browser','ब्राउज़र'],['screenshot','स्क्रीनशॉट'],['server','सर्वर'],['profile','प्रोफ़ाइल'],['home','घर'],['stages?','चरण'],['streak','लगातार भक्ति'],['screen','स्क्रीन'],['list','सूची'],['menu','मेनू'],['photo','फ़ोटो'],['card','कार्ड'],['files?','फ़ाइल'],['share','शेयर'],['volume','वॉल्यूम'],['buttons?','बटन'],['challenge','चुनौती'],['page','पेज'],['tab','टैब'],['earphone','ईयरफ़ोन'],['active','सक्रिय'],['bonus','इनाम'],['Combo','लगातार'],['science','विज्ञान'],['section','भाग'],['map','नक्शा'],['English','अंग्रेज़ी'],['install','लगाओ'],['Bluetooth','ब्लूटूथ'],['OTP','ओटीपी'],['editor','एडिटर'],['video','वीडियो'],['data','जानकारी'],['settings?','सेटिंग']].map(([a,b])=>[new RegExp('(?<![A-Za-z0-9./@_-])'+a+'(?![A-Za-z0-9@_]|[./-][A-Za-z])','gi'),b]);
const yaad=new Map(),DEV=/[\u0900-\u0963\u0966-\u097f]/,LAT=/[A-Za-z]/,NUM=/\d+(?:,\d+)*(?:\.\d+)?/g,chhuta=new Set();
const saaf=s=>s.replace(/\s+/g,' ').trim();
const ek=s=>{const D=window.ANGREZI||{},n=[],k=s.replace(NUM,m=>{n.push(m);return'#'}),v=D[k];if(v===undefined)return null;let i=0;return v.replace(/#(\d)?/g,(m,x)=>n[x?+x-1:i++]??'').replace(/(?<![\d,.:])1 (day|hour|star|mala|minute|point|level)s\b/g,'1 $1')};
// पूरा वाक्य न मिले तो टुकड़ों में देखो
const angrezi=s=>{const p=ek(s);if(p!==null)return p;for(const[r,f]of window.ANGREZI_R||[]){const m=s.match(r);if(m)return f(m,angrezi)}
for(const d of[/(। |! |\? )/,/(: )/,/(, )/,/( \/ )/,/( से )/]){const a=s.split(d);if(a.length<3)continue;const b=a.map((x,i)=>i%2?({'। ':'. ',' से ':' '}[x]||x):!DEV.test(x)?x:angrezi(x.replace(/।$/,m=>m)));if(b.every(x=>!DEV.test(x)))return b.join('')}
if(s.endsWith('।')){const q=ek(s.slice(0,-1));if(q!==null)return q+'.'}return s};
const shabd=s=>{if(L==='en'?!DEV.test(s):!LAT.test(s))return s;let o=yaad.get(s);if(o===undefined){if(L==='en'){const c=saaf(s);o=s.match(/^\s*/)[0]+(DEV.test(o=angrezi(c))&&chhuta.add(c.replace(NUM,'#')),o)+s.match(/\s*$/)[0]}else{o=s;for(const[r,b]of HI)o=o.replace(r,b)}if(yaad.size>4000)yaad.clear();yaad.set(s,o)}return o};
const AT=['placeholder','aria-label','title','alt'],NA='[translate=no],script,style,textarea,.rcode,.dls b,#sbox .sl,.quote .y,.dqo span,.op button,.q,.ws,.wl';
const node=n=>{if(!(L==='en'?DEV:LAT).test(n.data)||n.parentElement?.closest(NA))return;const v=shabd(n.data);if(v!==n.data)n.data=v};
const attr=(e,a)=>{const x=e.getAttribute(a);if(x&&!e.closest('[translate=no]')){const v=shabd(x);if(v!==x)e.setAttribute(a,v)}};
const sab=r=>{if(r.nodeType===3)return node(r);if(r.nodeType!==1)return;const w=document.createTreeWalker(r,5);let n=r;do{if(n.nodeType===3)node(n);else for(const a of AT)if(n.hasAttribute(a))attr(n,a)}while(n=w.nextNode())};
document.documentElement.lang=L;
new MutationObserver(l=>{for(const m of l)if(m.type==='childList')m.addedNodes.forEach(n=>n.isConnected&&sab(n));else if(m.type==='characterData')node(m.target);else attr(m.target,m.attributeName)}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT});
sab(document.documentElement);
// games के अंदर canvas पर लिखे शब्द भी
for(const f of['fillText','strokeText','measureText']){const o=CanvasRenderingContext2D.prototype[f];CanvasRenderingContext2D.prototype[f]=function(s,...a){return o.call(this,typeof s==='string'&&s.length>1&&this.canvas.closest?.('#game')?shabd(s):s,...a)}}
return{kaun:()=>L,en:()=>L==='en',shabd,chhuta,badlo(l){if(l===L)return;try{localStorage.setItem(K,l);if(!S.name)sessionStorage.setItem('shriram-form','1')}catch{}if(S.name)local();location.reload()}}
})();
