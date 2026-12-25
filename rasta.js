// हर हिस्से का अपना पता: /games, /jaap, /stuti... ताकि कोई भी हिस्सा share या bookmark हो, और back बटन ठीक चले।
const RASTA=(()=>{
const BASE=new URL('.',location.href).pathname,TB={home:'',games:'games',board:'bhakt',me:'profile',kaam:'aaj-ke-kaam',sankalp:'vishwa-sankalp',patra:'samman-patra'},
GP={mala:'jaap',quiz:'quiz',katha:'ram-katha',khoj:'sita-khoj',vanvas:'vanvas-adventure',lekhan:'ram-naam-lekhan'},// बाकी games का पता उनका अपना नाम है
NM=()=>({home:'श्री राम: राम नाम जाप और रामायण के games',games:'भक्ति games: श्री राम app',board:'राम भक्त: श्री राम app',me:'मेरी यात्रा: श्री राम app',kaam:'आज के काम: श्री राम app',sankalp:'विश्व राम नाम संकल्प: श्री राम app',patra:'सम्मान-पत्र: श्री राम app',admin:'Admin',stuti:'श्री राम स्तुति: शब्द और अर्थ'}),
gname=k=>k==='katha'?'राम कथा':(GM.concat(GM2).find(x=>x[0]===k)||[])[1];
const pata=k=>BASE+(k in TB?TB[k]:k==='stuti'?'stuti':GP[k]||k),naam=k=>{document.title=NM()[k]||(gname(k)?gname(k)+': श्री राम app':'श्री राम')};
// पते से हिस्सा
const kya=()=>{const s=decodeURIComponent(location.pathname.slice(BASE.length)).replace(/\/+$|\.html$/g,'');if(!s)return'home';if(s==='stuti')return s;for(const o of[TB,GP])for(const k in o)if(o[k]===s)return k;return GAMES[s]&&gname(s)?s:'home'};
const H=(f,s,k)=>{try{history[f+'State'](s,'',pata(k))}catch{}naam(k)};
let chup=false;
// tab बदलना
// game खुला हो तो पहले उसका पता history से हटे, तब नए tab का पता जुड़े। दोनों साथ करने पर browser पीछे चला जाता था।
const ot=act.tab;act.tab=d=>{const b=tab,aage=()=>{if(d.t!==b)H('push',{t:d.t},d.t);else naam(d.t)};if(!$('#game').hidden&&history.state?.g&&!chup){const n=history.state.d?-2:-1;chup=true;ot(d);addEventListener('popstate',()=>setTimeout(aage,0),{once:true});history.go(n)}else{ot(d);aage()}};
// game खोलना और बंद करना। बड़े games (iframe वाले) अपना history खुद रखते हैं, उन्हें बस पता दे दो।
const op=play;play=function(id){const b=$('#game').hidden;op(id);if($('#game').hidden)return;const k=id.split(':')[0];if(window.kathaOn)H('replace',{katha:1},k);else if(b)H('push',{g:id},k);else if(history.state?.g){const a=history.state,L=x=>/^lekhan:/.test(x);/* लेखन के अंदर का पन्ना एक कदम आगे गिना जाता है */if(L(id)&&!a.d)H('push',{g:id,d:1},k);else if(L(id)||!a.d)H('replace',{g:id,...(a.d?{d:1}:{})},k);else{chup=true;addEventListener('popstate',()=>{H('replace',{g:id},k)},{once:true});history.back()}}};
const oq=act.quit;act.quit=d=>{const b=!$('#game').hidden;oq(d);if(b&&history.state?.g&&!chup)history.go(history.state.d?-2:-1);else if(b)naam(tab)};
const os=act.stuti;act.stuti=d=>{os(d);if(history.state?.o!=='stuti')H('push',{o:'stuti'},'stuti')};
const ox=act.stx;act.stx=d=>{ox(d);if(history.state?.o==='stuti'&&!chup)history.back();else naam(tab)};
addEventListener('popstate',()=>{if(window.kathaOn)return;if(chup){chup=false;return}const s=history.state;chup=true;try{
if(!$('#game').hidden&&!s?.g&&!s?.katha)act.quit();if(document.querySelector('#sbox')&&s?.o!=='stuti')act.stx();
if(s?.g&&($('#game').hidden||s.g!==gnow&&/^lekhan/.test(gnow)))op(s.g);else if(s?.katha){tab='home';H('replace',null,'home');draw()}
const k=kya();if(k in TB&&k!==tab){tab=k;draw();scrollTo(0,0)}naam(k)}finally{chup=false}});
// सीधा link खुला: नीचे घर रहे, ताकि back दबाने पर app ही खुले। नाम न हो तो पहले login, फिर वही हिस्सा।
let ruka='';const chalo=()=>{const k=ruka;if(!k||!S.name||!$('#login').hidden)return;ruka='';if(k in TB)act.tab({t:k});else if($('#ov').innerHTML==='')play(k)};
return{shuru(){const k=kya();if(k==='home'){if(location.pathname!==BASE)H('replace',null,'home');return naam('home')}H('replace',null,'home');if(k==='stuti')return act.stuti();ruka=k;naam(k);if(k in TB)chalo();else setTimeout(chalo,1200);new MutationObserver(()=>setTimeout(chalo,1500)).observe($('#login'),{attributes:true,attributeFilter:['hidden']})},naam,pata}
})();
