// शुरुआत
const loadPic=()=>{$('#sp').innerHTML=HERO();films()};
const boot=d=>{try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o)S={...fresh(),...o};pages=JSON.parse(localStorage.getItem(PK)||'[]')}catch{}
if(d&&d.S)S={...fresh(),...d.S};if(d&&d.tab)tab=d.tab;if(!Array.isArray(pages))pages=[];roll();draw();if(!S.name)loginView();
const s=$('#splash');if(d&&d.S)s.remove();else{const bye=()=>{s.style.opacity=0;setTimeout(()=>s.remove(),500)};const t=setTimeout(bye,2700);s.onclick=()=>{clearTimeout(t);bye()}}
if(d&&d.game)play(d.game);if(S.name&&pend())setTimeout(applyPend,3000);if(!(d&&d.S))RASTA.shuru();connect()};
loadPic();
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,tab,game:$('#game').hidden?'':gnow}));window.__ja||(hot?.ready?hot.ready(boot):boot(hot?.data));
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(pushT);push()}else{const d=S.day.k;roll();if(d!==S.day.k&&$('#game').hidden)draw()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#ov').innerHTML)act.dvx();else if(!$('#game').hidden)act.quit()}});
document.addEventListener('keydown',e=>{const d=document.querySelector('.dv');if(d&&/^Arrow(Left|Right)$/.test(e.key))d.querySelectorAll('.btns .bk')[e.key==='ArrowRight'?1:0].click()});
