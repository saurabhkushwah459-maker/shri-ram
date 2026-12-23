// राम कथा: 169 लेवल का अलग 3D गेम। ये ramkatha/ folder में है और app के अंदर एक frame में खुलता है।
DATA.pts.rk=20;DATA.ptsName.rk='राम कथा';
const TARA=n=>`<span class="tara" role="img" aria-label="${n} सितारे">${[1,2,3].map(i=>`<svg viewBox="0 0 24 24" fill="${i<=n?'#ffc24a':'#fff6df55'}"><path d="M12 1.800l3.100 6.600 7.200.900-5.300 5 1.400 7.100L12 17.900l-6.400 3.500L7 14.300l-5.300-5 7.200-.900z"/></svg>`).join('')}</span>`;
const kathaAage=()=>{try{const d=JSON.parse(localStorage.getItem('ramkatha1')||'{}');return !!(d.p||d.m>0||d.l2?.p||d.l2?.m>0||d.l3?.p||d.l3?.m>0)}catch{return false}};
const kathaNaya=()=>S.rk?.[2]&&!S.rk?.[3]&&!kathaAage();
const kathaCard=()=>{const s=S.rk?.[1]||0,s2=S.rk?.[2]||0,s3=S.rk?.[3]||0;return `<button class="katha" data-a="play" data-g="katha"><img src="ramkatha/card.jpg" alt=""><span class="kt"><b>राम कथा</b><span>अयोध्या से लंका तक की 3D यात्रा, लेवल 3 आ गया है</span><span class="kl">लेवल 1: अयोध्या नगरी ${s?TARA(s):''}</span><span class="kl">लेवल 2: पुत्रेष्टि यज्ञ ${s2?TARA(s2):''}</span><span class="kl">लेवल 3: श्रीराम जन्मोत्सव ${s3?TARA(s3):''}</span><i>${kathaAage()?'आगे खेलो, जहाँ छोड़ा था':kathaNaya()?'लेवल 3 खेलो':s?'फिर से खेलो':'खेलना शुरू करो'}</i></span></button>`};
GAMES.katha=()=>{window.kathaOn=true;setTimeout(()=>{window.kathaLv=''},0);hush();quiet();bgmStop();$('#game').innerHTML=`<iframe class="kf" src="ramkatha/?app=1&snd=${S.snd?1:0}&k=${S.rk?.[1]||0}&k2=${S.rk?.[2]||0}${window.kathaLv?'&lv='+window.kathaLv:kathaNaya()?'&lv=3':''}" title="राम कथा" allow="autoplay; fullscreen"></iframe>`;$('.kf').onload=e=>{try{e.target.contentWindow.focus()}catch{}};history.pushState({katha:1},'');onStop(()=>{window.kathaOn=false;if(history.state?.katha)history.back();setTimeout(bgmGo,400)})};
window.kathaBand=()=>act.quit();
addEventListener('message',e=>{const f=$('.kf');if(!f||e.source!==f.contentWindow||e.origin!==location.origin)return;const d=e.data;if(d?.rk==='close')act.quit();
if(d?.rk==='done'){const l=+d.level,st=Math.max(1,Math.min(3,+d.stars||1)),was=S.rk?.[l]||0;S.rk={...S.rk,[l]:Math.max(was,st)};if(!was)won('rk',1,PT('rk'),'राम कथा, लेवल '+l);save()}});
// Phone का back button दबाने पर गेम से घर, app से बाहर नहीं
addEventListener('popstate',()=>{if(window.kathaOn)act.quit()});if(history.state?.katha)history.replaceState(null,'');
