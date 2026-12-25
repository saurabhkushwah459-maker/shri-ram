// इन पेजों की भाषा app की setting से चलती है
(()=>{const K='shriram-bhasha',$=s=>document.querySelector(s);let L='hi';try{L=localStorage.getItem(K)==='en'?'en':'hi'}catch{}
const M=JSON.parse($('#naam').textContent),lagao=()=>{document.documentElement.lang=L;document.querySelectorAll('[data-b]').forEach(e=>{e.hidden=e.dataset.b!==L});document.title=M[L];const b=$('#bh');b.textContent=L==='hi'?'English':'हिंदी';b.lang=L==='hi'?'en':'hi'};
$('#bh').onclick=()=>{L=L==='hi'?'en':'hi';try{localStorage.setItem(K,L)}catch{}lagao()};lagao();
// app के अंदर से आए हो तो वहीं लौटो जहाँ थे
document.querySelectorAll('.wapas').forEach(a=>{a.onclick=e=>{let r='';try{r=new URL(document.referrer)}catch{}if(r&&r.origin===location.origin&&history.length>1&&!/\/(about|sampark|madad|privacy|terms)(\.html)?$/.test(r.pathname)){e.preventDefault();history.back()}}});
// ---------- संपर्क ----------
const f=$('#sf');if(!f)return;
const SB='https://ylhkuzcvhwtaligbwlgz.supabase.co',KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlsaGt1emN2aHd0YWxpZ2J3bGd6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc4NDc1ODIsImV4cCI6MjExMzQyMzU4Mn0.GJHp1D-EZm-pd6ZtaYcvHulQ-vhpfb_jI5YgKKXGX4I',
T={hi:{chhota:'थोड़ा और लिखो, ताकि बात समझ आए।',lamba:'संदेश बहुत लंबा है। 2,000 अक्षर तक रखो।',limit:'अभी बहुत सारे संदेश आ चुके हैं। एक घंटे बाद भेजो।',net:'संदेश नहीं गया। इंटरनेट देखकर फिर से भेजो।',ja:'भेज रहे हैं...'},en:{chhota:'Please write a little more so we can understand.',lamba:'The message is too long. Keep it under 2,000 characters.',limit:'Too many messages right now. Please try again in an hour.',net:'The message was not sent. Check your internet and try again.',ja:'Sending...'}};
try{const s=JSON.parse(localStorage.getItem('shriram1')||'{}');if(s.name)$('#sn').value=s.name}catch{}
f.onsubmit=async e=>{e.preventDefault();const b=$('#sg'),k=$('#kya'),bolo=(x,g)=>{k.textContent=T[L][x];k.className=g?'galat':''};if($('#sm').value.trim().length<5)return bolo('chhota',1);
b.disabled=true;bolo('ja');let r='net';try{let at=KEY;try{const s=JSON.parse(localStorage.getItem('shriram-auth')||'null');if(s&&s.ex>Date.now()+60000)at=s.at}catch{}
const x=await fetch(SB+'/rest/v1/rpc/sampark_bhejo',{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+at,'Content-Type':'application/json'},body:JSON.stringify({prakar:$('#sp').value,baat:$('#sm').value,naam:$('#sn').value,jawab:$('#sj').value})});if(x.ok)r=await x.json()}catch{}
b.disabled=false;if(r==='ok'){f.hidden=true;$('#pahunch').hidden=false;$('#pahunch').focus()}else bolo(T[L][r]?r:'net',1)}})();
