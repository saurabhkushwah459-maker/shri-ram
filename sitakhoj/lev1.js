import{Banao,B,log,rakshas,todo,G_,barsat,kaante,p,G,spr,ptr,glow,txt,puff,say,ring,shake,jharna,flame}from'./cheez.js';
import{sfx,music}from'./awaaz.js';
const TH={sky:['#4aa3e6','#9ad8f6','#ffeec6','#ffdca0'],sun:[.74,.17,46,'255,214,130'],badal:.95,mul:'#fff3dc',mul2:'#dff0c4',haze:'#f5e2b8',mist:'#e3ebbd',dark:'#1d1410',far:{mul:'#e6ecff',haze:'#b9d9ea',a:.42},kiran:.2,kan:['255,240,170',16,5,12],jal:['#49b7bd','#0e4a63','#d8f0dc']};
export default()=>{
  G_.length=0;const b=new Banao(TH,{seed:11,yr:0,water:210,y1:900,yc1:40,jh:[[420,-250,34,330],[950,-190,22,240]]}),W=b.W;
  // ---- शुरुआत: दौड़ और कूद
  b.g(900);b.naam(420,-60,5);b.naam(700,-60,4,{arc:60,g:50});
  b.gap(150);b.naam(880,-120,5,{arc:70,g:45});b.g(420,{dy:-20});
  b.g(330,{dy:-90,noped:1});b.naam(1530,-170,5,{g:50});
  // ऊपर की राह: पहला गहना
  b.pl('m',-250,-150,{stay:1});b.pl('s',-60,-290,{stay:1});b.gem(0,b.c.x-10,b.c.y-360);
  b.g(560,{dy:110});b.e(rakshas(b.c.x-210,b.c.y,{a:b.c.x-380,b:b.c.x-90}));b.naam(b.c.x-420,b.c.y-60,5);
  b.jhanda(b.c.x-60);
  // ---- नदी: पत्थरों पर छलाँग
  let y=b.c.y;b.pl('m',90,-10);b.naam(b.c.x-120,y-80,3);b.pl('s',95,-60);b.chal('m',150,-70,85,0,4.4);b.naam(b.c.x-130,y-150,3);b.gir('s',165,-50);b.gir('s',80,-90);b.gir('s',80,-50);b.laddu(b.c.x-130,y-190);b.pl('m',100,-20);
  b.gap(80);b.g(640,{ped:[1,3]});let q=b.c.x-640;
  b.e(rakshas(q+300,y,{a:q+180,b:q+420}),rakshas(q+500,y,{ty:1,a:q+470,b:q+560}));b.naam(q+120,y-60,8,{g:56});
  G_.length=0;b.e(todo(q+606,y,{h:170}));W.sol.push(...G_);
  // ---- लताओं पर झूलो
  b.jhanda(q+60);const z=b.c.x;
  for(let i=0;i<4;i++){const X=z+190+i*300;W.deco.push({k:'t-1',x:X-30,y:y+30-0,s:0.001});b.bel(X,y-470+(i%2)*20,300-(i%2)*10,.72,i*1.7);b.naam(X-66,y-120,4,{g:44,arc:-22})}
  b.pl('l',560,40,{stay:1});b.gem(1,z+190+300*1.5,y-330);b.c.x=z+190+900+230;
  b.g(520,{dy:-30});b.jhanda(b.c.x-420);q=b.c.x-520;y=b.c.y;b.e(kaante(q+330,y));b.naam(q+240,y-60,5,{arc:90,g:44});
  // ---- पहाड़ी पर चढ़ाई
  b.g(300,{dy:-120,noped:1});b.g(260,{dy:-120,noped:1});b.e(rakshas(b.c.x-130,b.c.y,{ty:2,a:b.c.x-220,b:b.c.x-50}));
  b.lata(b.c.x-16,b.c.y-330,b.c.y+10);b.g(520,{dy:-330,ped:[3,4]});y=b.c.y;q=b.c.x-520;b.naam(q+140,y-60,6);b.naam(q-14,y+60,5,{dy:52,g:0});b.laddu(q+440,y-120);
  // ऊँचाई से छलाँग, नीचे राम नाम की धार
  b.gap(120);b.naam(b.c.x-90,y-80,8,{g:36,dy:44});b.g(420,{dy:300,ped:[1,2]});y=b.c.y;b.pl('s',40,-120,{stay:1});b.pl('m',170,-240,{stay:1});b.gem(2,b.c.x+250,y-330);b.pl('m',110,-20);b.pl('s',110,-60);b.gap(100);
  // ---- राक्षसों का पहरा
  b.g(980,{ped:[1,2,3],nl:0});q=b.c.x-980;y=b.c.y;b.jhanda(q+80);
  const gir=[rakshas(q+400,y,{a:q+320,b:q+520}),rakshas(q+620,y,{ty:2,a:q+480,b:q+720}),rakshas(q+800,y,{ty:1,a:q+760,b:q+860})];b.e(...gir);b.naam(q+240,y-60,10,{g:62});
  G_.length=0;const db=todo(q+930,y,{h:200,hp:3});b.e(db);W.sol.push(...G_);
  // ---- सुग्रीव का द्वार
  b.g(1300,{noped:1,saj:.6});q=b.c.x-1300;W.deco.push({k:'mandir',x:q+900,y:y+8,s:1.12},{k:'khamba',x:q+430,y:y+6,s:.9},{k:'khamba',x:q+1240,y:y+6,s:.9});
  const sg=log('sugriv',q+840,y),an=log('angad',q+990,y),v1=log('vanar',q+1080,y),v2=log('vanar',q+600,y,{f:1});b.e(v2,an,v1,sg);b.naam(q+180,y-60,5);
  W.sx=150;W.sy=0;W.intro=()=>{music('gungun',.3,'jungle',.22);G.talk([B('kath','किष्किंधा का वन। हनुमान जी को महाराज सुग्रीव ने बुलाया है।','1-1'),B('han','जय श्री राम! मैं अभी पहुँचता हूँ।','1-2')],()=>W.sikhao?.('daud'))};
  W.wapas=()=>music('gungun',.3,'jungle',.22);
  W.trig.push({x:760,f:()=>W.sikhao?.('kood')},{x:1700,f:()=>W.sikhao?.('gada')},{x:z-20,f:()=>W.sikhao?.('bel')},{x:z+1900,f:()=>W.sikhao?.('lata'),c:()=>W.climb.some(c=>Math.abs(c.x-p.x)<130)});
  b.khatam(q+640,{f:()=>{W.lock=1;p.auto=.55;G.later(.9,()=>{p.auto=null;p.vx=0;p.pose='pranam';G.talk([B('sug','आओ हनुमान! सीता माता को रावण उठा ले गया है। श्रीराम बहुत दुखी हैं।','1-3'),B('sug','हमारी सेना में तुमसे बलवान और बुद्धिमान कोई नहीं। माता को खोज लाओ!','1-4'),B('han','महाराज, जब तक माता सीता नहीं मिलतीं, मैं विश्राम नहीं करूँगा।','1-5')],()=>{p.pose='jeet';sfx('shankh',.6);G.later(.2,()=>G.say('जय श्री राम!',p.x+60,p.y-190,36));G.finish()})})}});W.x1=b.c.x-60;
  // पीछे चलता झरना और नदी किनारे
  W.back=T=>{jharna(z+640,-560,150,770,T,.9)};W.step=(dt)=>{if(Math.random()<dt*2.2)G.petals(1)};W.naamL='किष्किंधा का जंगल';return W}
