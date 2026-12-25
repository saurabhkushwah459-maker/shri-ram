// असली आवाज़ें: v-*.mp3 बोली हुई lines (कहानी और पात्र), a-*.mp3 sound effects। file न मिले तो code वाली पुरानी आवाज़ चलती है।
const BUF={},getB=n=>BUF[n]??=(async()=>{const a=AC();if(!a)throw 0;const r=await fetch(n+'.mp3');if(!r.ok)throw 0;const d=await r.arrayBuffer();return await new Promise((k,j)=>{const p=a.decodeAudioData(d,k,j);p?.then?.(k,j)})})().then(b=>(BUF[n]=b),()=>{delete BUF[n];return null});
const preload=l=>l.forEach(n=>{if(S.snd&&AC())getB(n)});
const isB=b=>b&&typeof b.duration==='number';
const sfx=(n,v=.7,alt,rate=1)=>{if(!S.snd)return;const a=AC(),b=BUF[n];if(!a)return;if(!isB(b)){getB(n);alt?.();return}const s=a.createBufferSource(),g=a.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=v;s.connect(g).connect(a.destination);s.start()};
let vo=null,vTok=0,amb=null;
const duck=on=>{if(!amb||!ac)return;const a=ac;amb.g.gain.cancelScheduledValues(a.currentTime);amb.g.gain.setTargetAtTime(on?amb.v*.3:amb.v,a.currentTime,.25)};
const hush=()=>{vTok++;if(vo){const o=vo;vo=null;if(o.e)o.e.stop();else try{o.g.gain.setTargetAtTime(0,ac.currentTime,.08);o.s.stop(ac.currentTime+.4)}catch{}duck(false)}};
// एक समय में एक ही आवाज़ बोले
const voice=async(n,v=1)=>{hush();if(!S.snd)return;const t=vTok;AC();const b=await getB(n),thik=()=>t===vTok&&S.snd&&!document.hidden;if(!thik())return;const ch=isB(b)&&await JAG.chalu(()=>ac);if(!thik())return;
// WebAudio नहीं जागा: सीधे <audio> से बोलो
if(!ch){const e=await JAG.baja('bol',n+'.mp3',{v,abhi:thik});if(!e)return;if(!thik())return e.stop();const me=vo={e};duck(true);e.onended=()=>{if(vo===me){vo=null;duck(false)}};return}
const a=ac,s=a.createBufferSource(),g=a.createGain();s.buffer=b;g.gain.value=v;s.connect(g).connect(a.destination);vo={s,g};duck(true);s.onended=()=>{if(vo?.s===s){vo=null;duck(false)}};s.start()};
const quiet=()=>{if(amb){const o=amb;amb=null;try{o.g.gain.setTargetAtTime(0,ac.currentTime,.2);o.s.stop(ac.currentTime+1)}catch{}}};
const mahol=async(n,v=.35)=>{quiet();if(!n||!S.snd)return;const a=AC(),k={};mahol.k=k;if(!a)return;const b=await getB(n);if(!isB(b)||mahol.k!==k||$('#game').hidden)return;const s=a.createBufferSource(),g=a.createGain();s.buffer=b;s.loop=true;s.loopStart=.05;s.loopEnd=b.duration-.05;g.gain.value=0;g.gain.setTargetAtTime(vo?v*.3:v,a.currentTime,.6);s.connect(g).connect(a.destination);s.start();amb={s,g,v}};
{const o={...SND};SND.twang=()=>sfx('a-teer',.6,o.twang,RN(.92,1.08));SND.splash=()=>sfx('a-splash',.9,o.splash,RN(.92,1.08));let lf=0;SND.fire=()=>{const n=Date.now();if(n-lf<500)return;lf=n;sfx('a-aag',.35,o.fire,RN(.9,1.1))};SND.gada=()=>sfx('a-gada',.9,o.hit,RN(.9,1.1));SND.matki=()=>sfx('a-matki',.6,o.hit,RN(.92,1.1));SND.garaj=()=>sfx('a-garaj',1,o.boom);SND.shankh=()=>sfx('a-shankh',.55,o.bell);SND.ghanta=()=>sfx('a-ghanta',.6,()=>o.bell())}
document.addEventListener('visibilitychange',()=>{if(document.hidden){hush();quiet()}});
// App खुलने पर पहली बार छूते ही "राम राम जी"। Browser बिना छुए आवाज़ चलाने नहीं देता।
let namaskar=false;const greet=()=>{if(namaskar)return;namaskar=true;removeEventListener('click',greet,true);removeEventListener('keyup',greet,true);if(!S.snd||!ijazat('ghanti'))return;preload(['v-ram','a-shankh','a-ghanta','a-teer']);setTimeout(()=>{if($('#game').hidden&&!vo)voice('v-ram')},60)};addEventListener('click',greet,true);addEventListener('keyup',greet,true);
