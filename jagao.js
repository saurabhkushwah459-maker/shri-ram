// आवाज़ जगाओ: हर browser में आवाज़ चले, इसका इंतज़ाम। app और सारे game इसे सबसे पहले load करते हैं।
// 1. हर छूने पर AudioContext को जगाता है ("suspended" और iPhone का "interrupted", दोनों)।
// 2. WebAudio फिर भी न जागे तो सीधे <audio> से बजाने का दूसरा रास्ता देता है। iPhone सिर्फ़ उसी <audio> को बजने देता है जो एक बार छूने पर चल चुका हो।
window.JAG=(()=>{
const all=new Set(),el={},blob={};let khula=false,chup='';
for(const k of['AudioContext','webkitAudioContext']){const O=window[k];if(O&&!O.__jag){const P=new Proxy(O,{construct(T,a,N){const c=Reflect.construct(T,a,N===P?T:N);all.add(c);return c},get:(T,p)=>p==='__jag'?true:Reflect.get(T,p)});try{window[k]=P}catch{}}}
const mook=()=>{if(chup)return chup;const n=800,b=new Uint8Array(44+n),v=new DataView(b.buffer),w=(o,s)=>[...s].forEach((c,i)=>b[o+i]=c.charCodeAt(0));w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);b.fill(128,44);return chup=URL.createObjectURL(new Blob([b],{type:'audio/wav'}))};
const E=k=>{if(!el[k]){const a=el[k]=new Audio();a.setAttribute('playsinline','');a.preload='auto'}return el[k]};
const kholo=()=>{if(khula)return;for(const k of['bol','sur']){const a=E(k);if(a.my)continue;try{a.src=mook();a.play().then(()=>{khula=true},()=>{})}catch{}}};
const jaago=()=>{for(const c of all){if(c.state==='closed'){all.delete(c);continue}if(c.state==='running')continue;try{c.resume()?.catch?.(()=>{});const s=c.createBufferSource();s.buffer=c.createBuffer(1,1,22050);s.connect(c.destination);s.start(0)}catch{}}kholo()};
for(const e of['pointerup','touchend','click','keydown'])addEventListener(e,jaago,{capture:true,passive:true});
// f() से मिला context चल पड़ा या नहीं, ms तक रुककर देखो
const chalu=async(f,ms=900)=>{for(let t=0;;t+=50){if(f()?.state==='running')return true;if(t>=ms)return false;await new Promise(r=>setTimeout(r,50))}};
// दूसरा रास्ता: file सीधे <audio> से। लौटाता है {stop,onended,t}, न चले तो null
const baja=async(k,u,{loop=false,v=1,abhi=()=>true}={})=>{const a=E(k),o={onended:null,stop(){if(a.my===o){a.my=null;a.pause()}},t:()=>a.currentTime};a.my?.stop();a.my=o;
try{const b=await(blob[u]??=fetch(u).then(r=>r.ok?r.blob():Promise.reject()).then(b=>URL.createObjectURL(b.type.startsWith('audio')?b:new Blob([b],{type:'audio/mpeg'}))).catch(e=>{delete blob[u];throw e}));if(a.my!==o)return null;if(!abhi()){a.my=null;return null}a.loop=loop;a.volume=Math.min(1,v);a.onended=()=>{if(a.my===o){a.my=null;o.onended?.()}};a.src=b;await a.play();return a.my===o?o:null}catch{if(a.my===o)a.my=null;return null}};
document.addEventListener('visibilitychange',()=>{if(document.hidden)el.bol?.my?.onended&&el.bol.pause();else if(el.bol?.my)el.bol.play().catch(()=>{})});
return{jaago,chalu,baja}})();
