// AI photos और चलते videos। हर नाम की दो files हैं: नाम.jpg (photo) और नाम.mp4 (वही photo चलती हुई)।
window.MUSE={hero:'hero.jpg',ram:'ram.jpg',darbar:'darbar.jpg',mandir:'mandir.jpg',setu:'setu.jpg',hanuman:'hanuman.jpg',wide:'ram-wide.jpg',thali:'thali-cut.webp',face:{ram:'face-ram.jpg',sita:'face-sita.jpg',lakshman:'face-lakshman.jpg',hanuman:'face-hanuman.jpg'}};
// दर्शन: [file, नाम, एक line, चौड़ी है या नहीं]
const DAR=[['ram','प्रभु श्रीराम','मुस्कुराते हुए श्रीराम'],['darbar','राम दरबार','सीता जी, लक्ष्मण जी और हनुमान जी के साथ'],['hanuman','हनुमान जी','संजीवनी वाला पर्वत लेकर'],['mandir','राम मंदिर','हज़ारों दीयों की रोशनी में'],['setu','राम सेतु','वानर सेना सेतु बनाते हुए'],['wide','दीपोत्सव','दीयों से सजा मंदिर',1],['thali','आरती','पाँच दीयों वाली थाली',1]];
// photo हमेशा दिखती है, video उतर जाए तो उसके ऊपर चलता है
const LIVE=(k,alt,cls='')=>`<div class="live ${cls}"><img src="${k}.jpg" alt="${alt}" ${k==='hero'?'':'loading="lazy"'}><video class="film" data-f="${k}" loop muted playsinline aria-hidden="true" tabindex="-1"></video></div>`;
const FILM={},still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||/\b(calm|halka)\b/.test(document.documentElement.className);
const getFilm=k=>FILM[k]??=fetch(k+'.mp4').then(r=>r.ok?r.blob():Promise.reject()).then(b=>URL.createObjectURL(b.type==='video/mp4'?b:new Blob([b],{type:'video/mp4'}))).catch(()=>{delete FILM[k];return ''});
// सिर्फ़ वही video चले जो सामने है, ताकि phone और battery पर ज़ोर न पड़े
const hid=v=>!v.isConnected||!v.dataset.v||(v.closest('#v')&&(!document.getElementById('game').hidden||!!document.querySelector('.dv')));
const film=async v=>{if(still()||hid(v))return v.pause();v.muted=true;v.onplaying=()=>v.classList.add('on');if(!v.src){const u=await getFilm(v.dataset.f);if(!u||hid(v))return;v.src=u}v.play().catch(()=>{})};
const seen=new IntersectionObserver(l=>l.forEach(e=>{e.target.dataset.v=e.isIntersecting?'1':'';film(e.target)}),{threshold:.15});
const films=()=>document.querySelectorAll('video.film').forEach(v=>{if(!v.dataset.o){v.dataset.o=1;seen.observe(v)}else film(v)});
new MutationObserver(()=>films()).observe(document.getElementById('game'),{attributes:true,attributeFilter:['hidden'],childList:true});
