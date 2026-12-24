// वनवास एडवेंचर: तिरछे view वाला बड़ा जंगल। ये vanvas/ folder में है और app के अंदर एक frame में खुलता है। सितारे S.rk में v1 नाम से।
DATA.ptsName.vanvas='वनवास एडवेंचर: हर लेवल';
{const m=GM2.find(x=>x[0]==='vanvas');m[1]='वनवास एडवेंचर';m[2]='नया: बड़ा जंगल, जानवर और सवाल-जवाब';m[3]='vanvas/a/t1.jpg';m[4]='p-trio.webp';G2.vanvas.n=1;GM2.splice(GM2.indexOf(m),1);GM2.unshift(m)}
GAMES.vanvas=()=>{window.kathaOn=true;hush();quiet();bgmStop();$('#game').innerHTML=`<iframe class="kf" src="vanvas/?app=1&snd=${S.snd?1:0}" title="वनवास एडवेंचर" allow="autoplay; fullscreen"></iframe>`;$('.kf').onload=e=>{try{e.target.contentWindow.focus()}catch{}};history.pushState({katha:1},'');onStop(()=>{window.kathaOn=false;if(history.state?.katha)history.back();setTimeout(bgmGo,400)})};
addEventListener('message',e=>{const f=$('.kf');if(!f||e.source!==f.contentWindow||e.origin!==location.origin)return;const d=e.data;if(d?.vk==='close')act.quit();
if(d?.vk==='done'){const st=Math.max(1,Math.min(3,+d.stars||1));S.rk={...S.rk,v1:Math.max(S.rk?.v1||0,st)};won('vanvas',1,PT('vanvas')+2,'वनवास एडवेंचर, लेवल 1');save()}});
try{if(new URLSearchParams(location.search).get('vanvas')!==null){history.replaceState(null,'',location.pathname);setTimeout(()=>{if(S.name&&$('#login').hidden)play('vanvas')},1200)}}catch{}
