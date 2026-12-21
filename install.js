// Phone में app की तरह लगाना: Android पर सीधा Install, iPhone पर Safari का तरीका
let instE=null;const isApp=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone===true,iOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),chalu=()=>/(FBAN|FBAV|Instagram|WhatsApp|Line)\//.test(navigator.userAgent);
const instBar=()=>isApp()?'':`<button class="inst" data-a="inst"><img src="icon-192.png" alt=""><span><b>App phone में लगाओ</b>Home screen से एक दबाव में खुलेगी</span><i>लगाओ</i></button>`;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();instE=e});addEventListener('appinstalled',()=>{instE=null;document.querySelector('.inst')?.remove();toast('App phone में लग गई। जय श्री राम!')});
const steps=(h,l)=>box(`<div class="pic" style="width:92px"><img src="icon-192.png" alt="" style="border-radius:22px"></div><h2>${h}</h2><ol class="instl">${l.map(x=>`<li>${x}</li>`).join('')}</ol><button class="go" data-a="shut">समझ गया</button>`);
act.inst=async()=>{if(instE){const e=instE;instE=null;e.prompt();try{await e.userChoice}catch{}return}
if(chalu())return steps('पहले browser में खोलो',['ऊपर या नीचे तीन बिंदु (⋯) वाला button दबाओ।',iOS?'<b>Open in Safari</b> चुनो।':'<b>Open in Chrome</b> चुनो।','वहाँ फिर से "App phone में लगाओ" दबाओ।']);
if(iOS)return steps('iPhone में ऐसे लगाओ',['ये page <b>Safari</b> में खोलो।','<b>Share</b> button दबाओ (चौकोर डिब्बा, ऊपर तीर)। न दिखे तो पहले तीन बिंदु (⋯) दबाओ।','नीचे जाकर <b>Add to Home Screen</b> चुनो।','<b>Add</b> दबाओ। App home screen पर आ जाएगी।']);
steps('Android में ऐसे लगाओ',['ये page <b>Chrome</b> में खोलो।','ऊपर तीन बिंदु (⋮) दबाओ।','<b>Install app</b> या <b>Add to Home screen</b> चुनो।','<b>Install</b> दबाओ। App बाकी apps के साथ दिखेगी।'])};
if('serviceWorker'in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
