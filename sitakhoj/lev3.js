// पहला section, लेवल 3 से 10
import{Banao,B,log,rakshas,chamgadar,todo,G_,barsat,kaante,saanp,jhund,magar,gidh,maya,agni,pashan,asurraj,asurPatti,agnidhar,chakra,bijli,p,G,spr,ptr,glow,flame,txt,puff,say,ring,shake,boom,jharna}from'./cheez2.js';
import{sfx,music}from'./awaaz.js';
const tod=(b,x,y,o={})=>{G_.length=0;b.e(todo(x,y,{h:170,...o}));b.W.sol.push(...G_);return b};
// शुरुआत की बात और आख़िर का मंदिर
const shuru=(W,n,k,h,mu)=>{W.sx=140;W.sy=0;W.intro=()=>{music(...mu);G.talk([B('kath',k,n+'-1'),B('han',h,n+'-2')],()=>W.sikhao?.(W.sikh))};W.wapas=()=>music(...mu)};
const mandir=(b,naam)=>{const W=b.W;b.g(1000,{noped:1,saj:.5});const q=b.c.x-1000,y=b.c.y;W.deco.push({k:'khamba',x:q+260,y:y+6,s:.85},{k:'mandir',x:q+640,y:y+8,s:1.1},{k:'khamba',x:q+940,y:y+6,s:.85});b.mashaal(q+400,y);b.mashaal(q+850,y);b.naam(q+80,y-60,6);b.khatam(q+560,{f:()=>{W.lock=1;p.auto=.5;G.later(.5,()=>{p.auto=null;p.vx=0;p.pose='pranam';sfx('ghanta',.7);G.later(1.3,()=>{p.pose='jeet';sfx('shankh',.6);G.say('जय श्री राम!',p.x,p.y-180,36);G.finish()})})}});W.x1=b.c.x-60;W.naamL=naam;return W};
// ---------------------------------------------------------------- 3
export const l3=()=>{const TH={sky:['#26323f','#465a69','#7f959c'],badal:1,badalk:'x-badal',badalc:'#74838f',mul:'#a9bccb',mul2:'#86a0a6',haze:'#73899a',mist:'#647c84',dark:'#0d1318',far:{mul:'#90a2b6',haze:'#768b9c',a:.6},barish:1,jal:['#3f7180','#0a2430','#9fc0c8']};
  const b=new Banao(TH,{seed:31,yr:0,water:210,y1:900,yc1:40}),W=b.W;W.sikh='saanp';
  b.g(860);b.naam(360,-60,6);b.e(saanp(700,0));b.gap(130);b.g(380,{dy:-40});b.kml(1040,-190,2);b.gir('s',80,-60);b.gir('s',80,-90);b.g(620,{dy:40});let q=b.c.x-620;b.jhanda(q+70);b.e(saanp(q+260,0),saanp(q+470,0));b.naam(q+180,-60,7,{g:56});
  // पानी में बहते पत्थर
  b.chal('m',70,-10,60,0,3.6);b.pl('s',130,-80);b.kml(b.c.x-48,-190);b.chal('m',120,-120,0,70,3.4);b.pl('s',90,-200,{stay:1});b.gem(0,b.c.x+138,-400);b.pl('s',30,-310,{stay:1});b.pl('m',120,-40);b.gap(90);
  // हवा और बिजली की घाटी
  b.g(1500,{ped:[1,2]});q=b.c.x-1500;b.jhanda(q+80);b.e(bijli(q+200,q+1450,2.4));b.e(saanp(q+480,0),kaante(q+760,0),rakshas(q+1020,0,{a:q+900,b:q+1180}),saanp(q+1330,0));b.naam(q+330,-60,6);b.naam(q+680,-70,5,{arc:90,g:44});b.ch('kavach',q+560,-110);b.naam(q+1100,-60,6,{g:50});
  b.pl('m',-760,-150,{stay:1});b.pl('s',-560,-270,{stay:1});b.kml(b.c.x-540,-330,1);b.kml(b.c.x-720,-210,2);
  // झूले
  const z=b.c.x;b.jhanda(z-60);for(let i=0;i<3;i++){b.bel(z+180+i*300,-470,300,.75,i*1.9);b.naam(z+114+i*300,-120,4,{g:44,arc:-22})}b.c.x=z+180+600+240;
  b.g(460,{dy:-60});q=b.c.x-460;b.e(saanp(q+260,-60));b.laddu(q+380,-170);b.lata(b.c.x-16,-400,-50);b.g(620,{dy:-340});q=b.c.x-620;b.jhanda(q+120);b.e(rakshas(q+380,-400,{ty:1,a:q+320,b:q+460}));b.naam(q+180,-460,6);
  // आँधी में उतराई
  b.gir('s',90,30);b.gir('s',90,90);b.gir('m',90,140);b.kml(b.c.x-120,-340,2);b.gir('s',90,220);b.pl('m',-330,-60,{stay:1});b.gem(1,b.c.x-250,-560);b.gap(100);
  b.g(1300,{dy:400,ped:[1,2]});q=b.c.x-1300;b.jhanda(q+90);b.e(bijli(q+200,q+1250,2));tod(b,q+420,0,{hp:2});b.e(saanp(q+620,0),saanp(q+760,0),rakshas(q+1000,0,{ty:2,a:q+860,b:q+1130}));b.naam(q+520,-60,10,{g:62});b.ch('chumbak',q+300,-120);
  b.pl('s',90,-30);b.chal('s',100,-80,0,80,2.8);b.kml(b.c.x-47,-260);b.chal('s',110,-80,0,80,2.8,.5);b.pl('s',90,-150,{stay:1});b.pl('s',160,-280,{stay:1});b.gem(2,b.c.x+208,-370);b.pl('m',110,-20);b.gap(110);
  b.g(900,{ped:[1]});q=b.c.x-900;b.jhanda(q+60);b.e(bijli(q+100,q+880,1.9),saanp(q+300,0),rakshas(q+520,0,{a:q+440,b:q+640}),saanp(q+760,0));b.naam(q+200,-60,10,{g:60});b.gap(150);
  shuru(W,'3','आसमान काला हो गया। बरसाती घाटी में हर कदम पर बिजली और ज़हरीले साँप हैं।','बिजली कड़के या बादल गरजे, राम का काम नहीं रुकेगा।',['yatra',.3]);
  W.back=T=>jharna(z+420,-620,170,830,T,.8);let gt=4;W.step=dt=>{gt-=dt;if(gt<0){gt=G.RN(7,13);sfx('garaj',.22);G.flashy(.12)}};return mandir(b,'बरसाती घाटी')};
// ---------------------------------------------------------------- 4
export const l4=()=>{const TH={sky:['#5cb4ee','#b7e2f6','#fff0dc','#ffd9de'],sun:[.7,.15,46,'255,224,150'],badal:1,badalk:'x-badal',badalc:'#fff0f0',mul:'#fff2e6',mul2:'#ffdbe2',haze:'#ffe6dd',mist:'#f3d3da',dark:'#26161c',far:{mul:'#f3e8ff',haze:'#cfdcf2',a:.45},kiran:.22,kan:['255,180,210',18,6,10],jal:['#5cc6c0','#15586a','#ffdfe8']};
  const b=new Banao(TH,{seed:44,yr:0,water:210,y1:900,yc1:40,jh:[[300,-240,34,320],[800,-200,24,260]]}),W=b.W;W.sikh='patta';
  b.g(820,{ped:[4,2]});b.naam(320,-60,6);b.patta(60,30);b.naam(b.c.x-56,-160,4,{dy:-62,g:0});b.g(420,{dy:-300});b.jhanda(b.c.x-340);b.e(...jhund(b.c.x-150,-470,2));b.kml(b.c.x-260,-360,3);
  b.gap(110);b.g(680,{dy:300,ped:[2,4]});let q=b.c.x-680;b.e(...jhund(q+380,-190,3));b.naam(q+160,-60,8,{g:56});
  // कमलों की कतार
  b.patta(70,20);b.naam(b.c.x+40,-330,3,{arc:50,g:60});b.patta(230,20);b.naam(b.c.x+40,-330,3,{arc:50,g:60});b.patta(230,20);b.gem(0,b.c.x-56,-560);b.patta(230,20);b.kml(b.c.x+60,-340,3);b.gap(210);
  b.g(560,{ped:[2]});q=b.c.x-560;b.jhanda(q+70);b.e(rakshas(q+320,0,{ty:2,a:q+220,b:q+450}));b.ch('chumbak',q+470,-130);b.naam(q+160,-60,7);
  // ऊपर बादलों के टापू
  b.patta(60,20);b.pl('m',90,-330);b.naam(b.c.x-140,-390,4);b.pl('s',120,-400);b.pl('l',120,-440);b.e(...jhund(b.c.x-60,-620,3));b.kml(b.c.x-220,-500,4);b.pl('s',130,-380);b.chal('m',120,-400,90,0,3.8);b.laddu(b.c.x-80,-520);b.pl('l',160,-350);b.naam(b.c.x-220,-410,5);b.gem(1,b.c.x-125,-640);b.pl('s',-160,-500,{stay:1});b.gap(80);
  b.g(1080,{ped:[4,2,1]});q=b.c.x-1080;b.jhanda(q+80);b.e(...jhund(q+420,-180,3),rakshas(q+620,0,{a:q+520,b:q+720}),...jhund(q+880,-200,3));b.naam(q+250,-60,12,{g:62});b.ch('kavach',q+320,-120);
  const z=b.c.x;for(let i=0;i<4;i++){b.bel(z+180+i*290,-500,300,.8,i*1.4);if(i%2)b.kml(z+160+i*290,-130,1);else b.naam(z+114+i*290,-140,4,{g:44,arc:-22})}b.pl('m',560,60,{stay:1});b.c.x=z+180+870+230;
  b.g(520,{dy:-30});q=b.c.x-520;b.jhanda(q+90);b.e(...jhund(q+320,-230,3));b.lata(b.c.x-16,-450,-20);b.g(460,{dy:-420});q=b.c.x-460;b.e(rakshas(q+280,-450,{ty:1,a:q+230,b:q+370}));b.naam(q+60,-510,6);
  b.patta(110,-300+320);b.kml(b.c.x-56,-560,3,60);b.patta(260,0);b.naam(b.c.x+30,-360,4,{arc:60,g:60});b.patta(270,20);b.pl('s',120,-560,{stay:1});b.gem(2,b.c.x+168,-650);b.gap(200);
  b.g(900,{dy:450,ped:[2,4]});q=b.c.x-900;b.jhanda(q+80);tod(b,q+330,0);b.e(...jhund(q+560,-200,4),rakshas(q+720,0,{ty:2,a:q+620,b:q+820}));b.naam(q+430,-60,7,{g:60});b.gap(140);
  shuru(W,'4','बारिश थमी, और सामने खुल गई फूलों की घाटी। पर फूलों के पास मधुमक्खियाँ भी हैं।','कितनी सुंदर घाटी है! इन कमलों पर कूदकर मैं और ऊँचा जाऊँगा।',['yatra',.3,'jungle',.14]);
  W.step=dt=>{if(Math.random()<dt*5)G.petals(1)};return mandir(b,'फूलों की घाटी')};
// ---------------------------------------------------------------- 5
export const l5=()=>{const TH={sky:['#43316e','#a4527c','#f08c58','#ffd38e'],sun:[.3,.3,60,'255,150,80'],badal:.9,badalc:'#ffc0a0',mul:'#ffd2b4',mul2:'#d99a8c',haze:'#f0a57e',mist:'#c97f78',dark:'#1f0f1a',far:{mul:'#c9a0c8',haze:'#d98a80',a:.55},kan:['255,200,140',12,5,9],nojun:1};
  const b=new Banao(TH,{seed:52,yr:-1300,y1:900,yc1:40}),W=b.W;W.sikh='lata';let q,y;const up=(h,w,o)=>{b.lata(b.c.x-16,b.c.y-h,b.c.y+10);b.naam(b.c.x-34,b.c.y-120,Math.floor((h-150)/60)+1,{g:0,dy:-60});b.g(w,{dy:-h,...o});q=b.c.x-w;y=b.c.y};
  b.g(700,{ped:[3]});b.naam(300,-60,5);b.e(gidh(560,-330));up(330,480);b.jhanda(q+110);b.e(rakshas(q+310,y,{a:q+220,b:q+400}));
  // ऊपर जाती चट्टानें
  b.pl('s',70,-110);b.pl('s',70,-220);b.pl('m',-190,-340,{stay:1});b.kml(b.c.x-160,b.c.y-400,3);b.pl('m',60,-310);b.gap(60);b.g(520,{dy:-330,noped:1});q=b.c.x-520;y=b.c.y;b.jhanda(q+80);b.e(gidh(q+330,y-330),kaante(q+330,y));b.naam(q+230,y-70,5,{arc:90,g:44});
  up(380,560);b.e(barsat(q+140,q+540,y,.95));b.ch('kavach',q+90,y-110);b.naam(q+200,y-60,6);b.kml(q+470,y-200,1);
  b.chal('m',60,-40,0,120,3.6);b.naam(b.c.x-100,b.c.y-290,3);b.chal('m',80,-190,0,110,3.6,.4);b.pl('s',80,-300);b.pl('s',-250,-430,{stay:1});b.gem(0,b.c.x-200,b.c.y-540);b.gap(80);b.g(620,{dy:-320});q=b.c.x-620;y=b.c.y;b.jhanda(q+80);b.e(gidh(q+240,y-320),gidh(q+520,y-360));b.naam(q+150,y-60,8,{g:54});b.laddu(q+560,y-120);
  // हवा वाला पुल
  const hx=b.c.x;b.gir('m',60,-10);b.gir('s',70,-40);b.gir('m',70,-60);b.gir('s',70,-30);b.kml(b.c.x-300,b.c.y-200,4,60);b.gir('m',70,0);b.gap(70);b.g(460,{noped:1});q=b.c.x-460;y=b.c.y;const hx2=q;b.jhanda(q+90);
  up(420,420);b.e(rakshas(q+260,y,{ty:1,a:q+220,b:q+330}));up(300,640);b.jhanda(q+110);b.e(pashan(q+400,y,{a:q+240,b:q+560}));b.naam(q+180,y-60,8,{g:54});
  // गिद्धों का घोंसला
  b.pl('m',70,-90);b.e(gidh(b.c.x,b.c.y-420));b.pl('s',90,-190);b.pl('m',80,-290);b.kml(b.c.x-120,b.c.y-350,2);b.pl('s',-60,-420,{stay:1});b.gem(1,b.c.x-12,b.c.y-520);b.pl('s',90,-230);b.e(gidh(b.c.x+80,b.c.y-460));b.pl('m',90,-170);b.gap(70);
  b.g(1000,{dy:-140,noped:1});q=b.c.x-1000;y=b.c.y;b.jhanda(q+80);b.e(barsat(q+200,q+950,y,.8),gidh(q+520,y-360),kaante(q+460,y),rakshas(q+760,y,{ty:2,a:q+620,b:q+880}));b.naam(q+350,y-70,5,{arc:100,g:44});b.naam(q+600,y-60,7);b.ch('chumbak',q+240,y-120);
  up(360,500);b.jhanda(q+110);b.e(gidh(q+330,y-330));b.pl('m',-120,-160,{stay:1});b.pl('s',20,-290,{stay:1});b.gem(2,b.c.x+68,y-390);b.gap(150);b.naam(b.c.x-130,y-70,8,{g:36,dy:40});b.g(560,{dy:280});q=b.c.x-560;y=b.c.y;b.e(rakshas(q+300,y,{a:q+200,b:q+420}));b.gap(130);
  shuru(W,'5','अब सीधी चढ़ाई। इस पहाड़ पर बड़े-बड़े गिद्ध पहरा देते हैं।','जितना ऊँचा पहाड़, उतनी ऊँची मेरी छलाँग!',['yatra',.32]);
  W.wind=(X)=>X>hx&&X<hx2?[Math.sin(G.T*.9)*70,0]:0;W.over=T=>{if(p.x>hx-300&&p.x<hx2+100){const x=G.x;x.strokeStyle='#fff6e044';x.lineWidth=2.5;for(let i=0;i<14;i++){const d=Math.sin(T*.9)<0?-1:1,X=hx+((i*197+T*420*d)%(hx2-hx)+(hx2-hx))%(hx2-hx),Y=p.y-260+i*37%420;x.beginPath();x.moveTo(X,Y);x.lineTo(X+70,Y);x.stroke()}}};
  // खाई में गिरो तो जल्दी वापस
  W.step=()=>{let g=0;for(const s of W.sol)if(s.k==='g'&&Math.abs(s.x+s.w/2-p.x)<s.w/2+420)g=Math.max(g,s.y);W.y1=(g||p.y)+520;W.yc1=undefined};mandir(b,'गिद्धों का पहाड़');W.agla=[];return W};
// ---------------------------------------------------------------- 6
export const l6=()=>{const TH={sky:['#050920','#0f1d46','#2b4474'],taare:1,sun:[.72,.16,44,'170,200,255'],sunc:'#f4f7ff',badal:.35,badalk:'x-badal',badalc:'#4a5f94',mul:'#93a6dc',mul2:'#5f76b0',haze:'#34508a',mist:'#2b4274',dark:'#080b1c',far:{mul:'#6f86c0',haze:'#2c4680',a:.62},kan:['190,255,140',22,5,6],jal:['#2a5a92','#071430','#86a6dc']};
  const b=new Banao(TH,{seed:66,yr:0,water:210,y1:900,yc1:40,andhera:'rgba(5,8,34,.66)',roshni:300}),W=b.W;W.sikh='maya';let q;
  b.g(900,{ped:[1,3]});b.naam(320,-60,6);b.mashaal(240,0);b.e(maya(720,0,{a:560,b:860}));b.gap(140);b.g(620,{ped:[1]});q=b.c.x-620;b.jhanda(q+70);b.e(chamgadar(q+300,-240),chamgadar(q+460,-200),saanp(q+440,0));b.naam(q+180,-60,8,{g:52});
  b.gir('s',80,-50);b.gir('s',90,-110);b.pl('m',90,-160);b.kml(b.c.x-120,-220,2);b.e(chamgadar(b.c.x,-340));b.gir('s',80,-110);b.pl('s',60,-290,{stay:1});b.gem(0,b.c.x+108,-390);b.gir('s',90,-50);b.gap(90);
  b.g(1200,{ped:[1,3]});q=b.c.x-1200;b.jhanda(q+80);b.mashaal(q+200,0);b.e(maya(q+480,0,{a:q+320,b:q+640}),kaante(q+740,0),maya(q+960,0,{a:q+840,b:q+1120}));b.naam(q+300,-60,6);b.naam(q+650,-70,5,{arc:90,g:44});b.naam(q+860,-60,6);b.ch('kavach',q+250,-120);b.pl('m',-760,-160,{stay:1});b.pl('m',-560,-280,{stay:1});b.kml(b.c.x-540,-340,3);
  // जुगनुओं वाली बेलें
  const z=b.c.x;for(let i=0;i<5;i++){b.bel(z+180+i*285,-490+(i%2)*30,300,.8,i*2.1);i%2?b.kml(z+180+i*285,-140,1):b.naam(z+114+i*285,-130,4,{g:44,arc:-22})}b.e(chamgadar(z+600,-420),chamgadar(z+1100,-420));b.c.x=z+180+1140+230;
  b.g(520,{dy:-30});q=b.c.x-520;b.jhanda(q+80);b.mashaal(q+180,-30);b.e(maya(q+360,-30,{a:q+230,b:q+480}));b.lata(b.c.x-16,-430,-20);b.g(760,{dy:-400,ped:[3]});q=b.c.x-760;b.e(maya(q+330,-430,{a:q+180,b:q+460}),saanp(q+600,-430));b.naam(q+160,-490,9,{g:56});b.pl('s',-470,-580+430,{stay:1});b.pl('s',-300,-690+430,{stay:1});b.gem(1,b.c.x-252,-780);b.laddu(q+690,-540);
  b.gir('s',80,60);b.gir('s',80,140);b.gir('s',80,220);b.kml(b.c.x-400,-400,4,100);b.gir('m',80,300);b.gap(80);
  b.g(1500,{dy:430,ped:[1,3]});q=b.c.x-1500;b.jhanda(q+80);b.mashaal(q+220,0);b.mashaal(q+1320,0);tod(b,q+420,0,{hp:3});b.e(maya(q+640,0,{a:q+520,b:q+760}),chamgadar(q+820,-230),chamgadar(q+920,-260),maya(q+1040,0,{a:q+900,b:q+1160}),rakshas(q+1260,0,{ty:2,a:q+1180,b:q+1380}));b.naam(q+520,-60,14,{g:60});b.ch('chumbak',q+300,-120);
  b.chal('m',80,-30,0,80,3.2);b.chal('s',110,-110,80,0,3);b.kml(b.c.x-47,-240);b.chal('s',170,-160,0,90,2.8);b.pl('s',70,-330,{stay:1});b.gem(2,b.c.x+118,-430);b.gir('m',130,-60);b.gap(100);
  b.g(1000,{ped:[1]});q=b.c.x-1000;b.jhanda(q+80);b.mashaal(q+180,0);b.e(maya(q+380,0,{a:q+260,b:q+500}),maya(q+640,0,{a:q+540,b:q+760}),saanp(q+860,0));b.naam(q+240,-60,12,{g:58});b.gap(140);
  shuru(W,'6','रात हो गई। इस वन में मायावी राक्षस रहते हैं, जो दिखते हैं और पल में ग़ायब हो जाते हैं।','छिपकर वार करने वालों, राम नाम के उजाले से कहाँ भागोगे?',['gufa',.36,'jungle',.12]);return mandir(b,'मायावी वन')};
// ---------------------------------------------------------------- 7
export const l7=()=>{const TH={sky:['#7fb8c8','#bfe0dc','#eef4dc'],sun:[.25,.14,40,'255,244,190'],badal:.8,badalk:'x-badal',badalc:'#f4fbf6',mul:'#e2f2e4',mul2:'#a9cdb4',haze:'#cfe6d8',mist:'#a9cdbf',dark:'#0f1f1c',far:{mul:'#cfe4ee',haze:'#b4d4d6',a:.6},kan:['230,255,220',12,6,5],jal:['#3f9a8a','#0b3a3c','#cfeede']};
  const b=new Banao(TH,{seed:77,yr:0,water:150,y1:800,yc1:20}),W=b.W,wy=150;W.sikh='magar';let q;const M=(dx,o)=>b.e(magar(b.c.x+dx,wy,o));
  b.g(760,{ped:[2,4]});b.naam(300,-60,6);
  M(55);b.gap(110);b.g(260,{noped:1});M(60,{ph:1.2});b.pl('m',120,-10);M(55,{ph:.4});b.pl('m',110,-30);b.naam(b.c.x-130,-90,3);M(60,{ph:1.9});b.gap(120);b.g(520,{ped:[4]});q=b.c.x-520;b.jhanda(q+70);b.e(saanp(q+330,0));b.naam(q+180,-60,6);
  // मगर की पीठ पर से
  b.peeth(60,40);b.naam(b.c.x-110,-40,2);b.peeth(110,40);b.kml(b.c.x-75,-60);b.peeth(110,40);b.naam(b.c.x-110,-40,2);b.pl('m',100,0);b.pl('s',-20,-140,{stay:1});b.pl('s',120,-260,{stay:1});b.gem(0,b.c.x+168,-350);b.peeth(110,40,{f:1});b.peeth(120,40);b.kml(b.c.x-75,-70);b.gap(70);
  b.g(900,{ped:[2]});q=b.c.x-900;b.jhanda(q+80);b.e(rakshas(q+360,0,{a:q+260,b:q+480}),rakshas(q+650,0,{ty:1,a:q+600,b:q+720}));tod(b,q+800,0);b.naam(q+240,-60,9,{g:58});b.ch('kavach',q+200,-120);
  // बहते लट्ठे और उछलते मगर
  b.chal('l',60,-10,70,0,4.2);M(100,{h:300});b.chal('m',190,-40,60,0,3.6);b.naam(b.c.x-130,-110,3);M(80,{ph:1,h:300});b.chal('m',170,-70,0,60,3);b.kml(b.c.x-80,-250);M(70,{ph:.6,h:320});b.pl('s',140,-110);b.pl('s',60,-240,{stay:1});b.gem(1,b.c.x+108,-380);b.gir('m',110,-60);M(60);b.gap(130);
  b.g(420,{noped:1});q=b.c.x-420;b.jhanda(q+80);b.laddu(q+260,-110);b.e(...jhund(q+300,-240,2));
  b.patta(60,40);b.kml(b.c.x-56,-300,2,60);b.peeth(200,40);b.patta(80,40);b.naam(b.c.x-56,-240,4,{g:0,dy:-60});b.pl('m',120,-330);b.kml(b.c.x-120,-390,2);b.pl('m',130,-300);b.e(gidh(b.c.x+60,-620));b.pl('s',130,-220);b.gir('m',110,-120);b.gap(90);
  b.g(1100,{ped:[2,4]});q=b.c.x-1100;b.jhanda(q+80);b.e(saanp(q+340,0),rakshas(q+560,0,{ty:2,a:q+460,b:q+680}),saanp(q+800,0),saanp(q+940,0));b.naam(q+240,-60,13,{g:58});b.ch('chumbak',q+260,-120);
  b.jhanda(b.c.x-60);b.peeth(70,40);M(55,{ph:.5,h:280});b.peeth(120,40);M(55,{ph:1.5,h:280});b.peeth(120,40,{f:1});b.naam(b.c.x-120,-60,2);b.pl('s',110,-40);b.pl('m',50,-170,{stay:1});b.gem(2,b.c.x+128,-330);M(60,{ph:.2,h:320});b.peeth(120,40);M(55,{ph:1.1,h:280});b.peeth(120,40);b.kml(b.c.x-75,-70);b.gap(90);
  b.g(560,{ped:[4]});q=b.c.x-560;b.jhanda(q+80);b.e(rakshas(q+300,0,{a:q+220,b:q+420}));M(65);b.gap(130);
  shuru(W,'7','आगे चौड़ी नदी है। और पानी के नीचे भूखे मगरमच्छ छिपे हैं।','मगरमच्छों, मुँह बंद रखो! मुझे तुम्हारी पीठ से होकर जाना है।',['yatra',.32]);return mandir(b,'मगरमच्छों की नदी')};
// ---------------------------------------------------------------- 8
const AAG={raakh:1,sky:['#170508','#4a0f10','#a8361a','#f28a30'],badal:.7,badalc:'#5a2018',mul:'#dca088',mul2:'#8a3a2a',haze:'#8f3018',mist:'#6a2014',dark:'#190607',far:{mul:'#7a3a38',haze:'#8a2a16',a:.62},kan:['255,150,60',26,6,42],jal:['#ff9a24','#9c1204','#ffd66a'],nojun:1};
const sookha=(b,x,y,h)=>b.chitr('x-sukha',x,y+6,h);
export const l8=()=>{const b=new Banao(AAG,{seed:88,yr:0,water:190,y1:900,yc1:40}),W=b.W;W.sikh='aag';let q;const S={noped:1,saj:.5};
  b.g(800,S);sookha(b,220,0,300);sookha(b,640,0,240);b.naam(300,-60,5);b.e(agnidhar(600,0));b.gap(130);b.g(560,S);q=b.c.x-560;b.e(agnidhar(q+180,0),agnidhar(q+400,0,{ph:.5}));b.naam(q+240,-60,3);b.jhanda(q+500);
  b.gir('s',80,-30);b.gir('s',80,-70);b.gir('s',80,-100);b.kml(b.c.x-220,-240,3,80);b.pl('m',80,-60);b.gap(80);b.g(760,S);q=b.c.x-760;sookha(b,q+100,0,320);b.e(agni(q+460,0,{a:q+360,b:q+600}));b.naam(q+160,-60,9,{g:58});b.ch('kavach',q+120,-120);
  // लावा के ऊपर
  b.jhanda(b.c.x-60);b.chal('m',70,-10,0,60,3);b.chal('m',110,-80,80,0,3.6);b.naam(b.c.x-120,-150,3);b.gir('s',160,-120);b.gir('s',90,-160);b.pl('m',90,-210);b.pl('s',-40,-340,{stay:1});b.gem(0,b.c.x+8,-450);b.kml(b.c.x-110,-270,2);b.gir('s',100,-130);b.gir('m',90,-60);b.gap(80);
  b.g(1100,S);q=b.c.x-1100;b.jhanda(q+80);sookha(b,q+980,0,300);b.e(agnidhar(q+260,0),pashan(q+560,0,{a:q+400,b:q+760}),agnidhar(q+900,0,{ph:.4}));b.naam(q+340,-60,9,{g:56});b.laddu(q+1020,-110);
  b.lata(b.c.x-16,-360,10);b.g(620,{dy:-360,...S});q=b.c.x-620;b.jhanda(q+110);b.e(agni(q+400,-360,{a:q+320,b:q+500}));b.naam(q+180,-420,6);b.pl('m',-260,-150,{stay:1});b.kml(b.c.x-230,-570,3);
  b.pl('s',90,30);b.e(gidh(b.c.x+60,-640));b.chal('s',100,60,0,80,2.8);b.pl('s',100,40);b.chal('m',90,20,70,0,3);b.pl('s',80,-140,{stay:1});b.gem(1,b.c.x+128,-620);b.gap(180);
  b.g(1200,{dy:360,...S});q=b.c.x-1200;b.jhanda(q+80);sookha(b,q+200,0,340);b.e(agnidhar(q+320,0,{per:2.2}),agnidhar(q+470,0,{per:2.2,ph:.33}),agnidhar(q+620,0,{per:2.2,ph:.66}),agni(q+840,0,{a:q+760,b:q+940}),barsat(q+720,q+1180,0,1.1));b.naam(q+260,-60,14,{g:58});b.ch('chumbak',q+200,-120);
  const z=b.c.x;b.jhanda(z-60);for(let i=0;i<4;i++){b.bel(z+180+i*285,-490,300,.85,i*1.6);b.e(agnidhar(z+322+i*285,180,{per:2.8,ph:i*.25,h:260}));b.kml(z+180+i*285,-140,1)}b.c.x=z+180+855+230;
  b.g(700,{dy:-20,...S});q=b.c.x-700;b.jhanda(q+80);b.e(agni(q+320,-20,{a:q+260,b:q+400}),agni(q+560,-20,{a:q+480,b:q+640}));b.naam(q+180,-80,8,{g:56});b.pl('m',60,-90);b.pl('s',30,-220,{stay:1});b.pl('s',170,-340,{stay:1});b.gem(2,b.c.x+218,-450);b.gir('s',90,-60);b.gir('s',90,-20);b.gir('m',90,20);b.gap(80);
  b.g(900,{dy:20,...S});q=b.c.x-900;b.jhanda(q+80);b.e(agnidhar(q+240,0,{per:2}),pashan(q+520,0,{a:q+380,b:q+680}),agnidhar(q+780,0,{per:2,ph:.5}));b.naam(q+320,-60,8,{g:56});b.gap(150);
  shuru(W,'8','ज़मीन आग उगल रही है! ये है अग्नि घाटी।','आग से मुझे डर नहीं लगता। जय श्री राम!',['bhag',.28]);return mandir(b,'अग्नि घाटी')};
// ---------------------------------------------------------------- 9
export const l9=()=>{const TH={sky:['#171230','#40305c','#8a5668','#d08a66'],badal:.6,badalc:'#6a5074',raakh:1,mul:'#c9b4c4',mul2:'#6f5a78',haze:'#6c5270',mist:'#4c3a58',dark:'#120c18',far:{mul:'#7d6c96',haze:'#6a4e6c',a:.62},kan:['255,190,120',10,5,10],jal:['#7a4a2a','#1c0d0a','#b08060'],nojun:1};
  const b=new Banao(TH,{seed:99,yr:0,water:260,y1:900,yc1:60}),W=b.W;W.sikh='chaabi';let q;const S={noped:1,saj:.35};
  b.g(900,S);b.mashaal(200,0);b.mashaal(560,0);b.naam(280,-60,6);b.e(rakshas(520,0,{a:420,b:640}),rakshas(760,0,{ty:1,a:700,b:820}));
  // घूमते चक्र
  b.gap(120);b.g(900,S);q=b.c.x-900;b.jhanda(q+70);b.mashaal(q+160,0);b.e(chakra(q+470,-46,{ax:170,per:4}),chakra(q+780,-130,{ay:110,per:3}));b.naam(q+280,-150,8,{g:54});b.pl('c',-560,-170,{stay:1});b.pl('c',-330,-290,{stay:1});b.kml(b.c.x-310,-350,3);
  // पहली चाबी: ऊपर का बुर्ज
  b.lata(b.c.x-16,-420,10);b.g(620,{dy:-420,...S});q=b.c.x-620;b.jhanda(q+110);b.mashaal(q+200,-420);b.e(rakshas(q+400,-420,{ty:2,a:q+300,b:q+520}));b.ch('chaabi',q+540,-500);b.naam(q+180,-480,6);b.pl('c',-420,-150,{stay:1});b.pl('c',-200,-280,{stay:1});b.gem(0,b.c.x-120,-790);
  b.gir('c',80,60);b.e(chakra(b.c.x+30,-480,{ay:130,per:3.2}));b.gir('c',80,140);b.pl('c',80,220);b.e(chakra(b.c.x+30,-330,{ay:130,per:3.2,ph:.5}));b.gir('c',80,300);b.gap(70);
  b.g(1200,{dy:420,...S});q=b.c.x-1200;b.jhanda(q+80);b.mashaal(q+180,0);b.mashaal(q+1080,0);tod(b,q+360,0,{hp:3});b.e(maya(q+560,0,{a:q+450,b:q+680}),rakshas(q+800,0,{ty:1,a:q+760,b:q+860}),pashan(q+980,0,{a:q+880,b:q+1100}));b.naam(q+460,-60,12,{g:56});b.ch('kavach',q+250,-120);
  // दूसरी चाबी: काँटों के ऊपर चलती पटरियाँ
  b.jhanda(b.c.x-50);const k0=b.c.x;b.chal('c',70,-20,60,0,3.2);b.chal('c',160,-90,0,80,2.8);b.kml(b.c.x-80,-260);b.e(chakra(b.c.x+45,-60,{ay:150,per:2.8}));b.gir('c',100,-120);b.pl('c',90,-190);b.ch('chaabi',b.c.x-80,-290);b.e(gidh(b.c.x,-560));b.e(chakra(b.c.x+45,-160,{ay:150,per:2.8,ph:.5}));b.gir('c',100,-130);b.chal('c',150,-60,70,0,3);b.pl('s',60,-230,{stay:1});b.gem(1,b.c.x+108,-360);b.gap(130);
  b.g(1000,S);q=b.c.x-1000;b.jhanda(q+80);b.mashaal(q+170,0);b.e(agnidhar(q+300,0,{per:2.2}),agni(q+520,0,{a:q+440,b:q+620}),agnidhar(q+720,0,{per:2.2,ph:.5}),rakshas(q+860,0,{ty:2,a:q+790,b:q+950}));b.naam(q+240,-60,12,{g:58});b.laddu(q+410,-130);
  // तीसरी चाबी: तीन मंज़िल
  b.lata(b.c.x-16,-330,10);b.g(520,{dy:-330,...S});q=b.c.x-520;b.jhanda(q+110);b.e(maya(q+340,-330,{a:q+220,b:q+460}));b.kml(q+200,-400,3);b.lata(b.c.x-16,-680,-320);b.g(760,{dy:-350,...S});q=b.c.x-760;b.jhanda(q+110);b.mashaal(q+220,-680);b.e(chakra(q+420,-726,{ax:190,per:3.4}),rakshas(q+680,-680,{ty:1,a:q+650,b:q+720}));b.ch('chaabi',q+700,-780);b.pl('c',-460,-160,{stay:1});b.pl('c',-240,-290,{stay:1});b.gem(2,b.c.x-160,-1060);b.naam(q+230,-820,6);
  b.gir('c',80,90);b.gir('c',80,190);b.naam(b.c.x-300,-700,6,{g:58,dy:46});b.gir('c',80,290);b.gir('c',80,390);b.pl('c',80,490);b.gap(80);
  b.g(1300,{dy:680,...S});q=b.c.x-1300;b.jhanda(q+80);b.mashaal(q+190,0);b.mashaal(q+560,0);b.e(rakshas(q+360,0,{a:q+260,b:q+460}),maya(q+520,0,{a:q+420,b:q+620}));b.naam(q+240,-60,8,{g:56});b.ch('chumbak',q+240,-130);
  b.chaabiDwar(q+960,0,3,()=>G.talk([B('han','द्वार बंद है। पहले तीनों चाबियाँ ढूँढनी होंगी।','9-2')]));
  shuru(W,'9','ये राक्षसों का किला है। तीन सोने की चाबियाँ मिलेंगी, तभी इसका द्वार खुलेगा।','',['bhag',.26]);W.intro=()=>{music('bhag',.26);G.talk([B('kath','ये राक्षसों का किला है। तीन सोने की चाबियाँ मिलेंगी, तभी इसका द्वार खुलेगा।','9-1')],()=>W.sikhao?.('chaabi'))};
  // पीछे किले की दीवार
  W.back=()=>{const x=G.x,i=396,Y=60,c=G.cam,l=c.x-G.VW-i,r=c.x+G.VW;for(const k of[0,1])for(let X=Math.floor(l/i)*i;X<r;X+=i)ptr('x-deewar',X+i/2,Y-k*240,278);x.fillStyle='#20142cb0';x.fillRect(l,Y-484,r-l+i,490);};
  return mandir(b,'राक्षसों का किला')};
// ---------------------------------------------------------------- 10
export const l10=()=>{const TH={...AAG,sky:['#120818','#3a1430','#9a4030','#f0a050'],mul:'#e0b0a0',haze:'#7a3030',mist:'#54202a',dark:'#160810',far:{mul:'#7a4a58',haze:'#803830',a:.6},jal:['#ff9a24','#9c1204','#ffd66a']};
  const b=new Banao(TH,{seed:110,yr:0,water:210,y1:900,yc1:40}),W=b.W;W.sikh=null;let q;const S={noped:1,saj:.4};
  b.g(800,S);sookha(b,180,0,300);b.naam(280,-60,6);b.e(rakshas(520,0,{ty:2,a:420,b:640}),agni(700,0,{a:660,b:760}));b.gap(140);b.g(600,S);q=b.c.x-600;b.jhanda(q+70);b.e(saanp(q+260,0),maya(q+430,0,{a:q+330,b:q+540}));b.naam(q+180,-60,7,{g:54});
  b.patta(60,30);b.kml(b.c.x-56,-300,3,60);b.gir('c',210,-60);b.chal('m',90,-100,70,0,3);b.e(gidh(b.c.x,-440));b.gir('s',160,-140);b.pl('s',-10,-280,{stay:1});b.gem(0,b.c.x+38,-400);b.chal('s',100,-90,0,90,2.6);b.gir('m',100,-40);b.gap(90);
  b.g(1100,S);q=b.c.x-1100;b.jhanda(q+80);sookha(b,q+980,0,320);b.e(agnidhar(q+280,0,{per:2}),chakra(q+520,-46,{ax:150,per:3.4}),agnidhar(q+760,0,{per:2,ph:.5}),pashan(q+920,0,{a:q+840,b:q+1040}));b.naam(q+340,-150,8,{g:56});b.pl('m',-660,-170,{stay:1});b.pl('s',-440,-290,{stay:1});b.gem(1,b.c.x-390,-400);b.kml(b.c.x-640,-230,2);b.ch('kavach',q+200,-120);
  b.lata(b.c.x-16,-380,10);b.g(640,{dy:-380,...S});q=b.c.x-640;b.jhanda(q+110);b.e(agni(q+420,-380,{a:q+340,b:q+520}),gidh(q+300,-720));b.naam(q+180,-440,7);const z=b.c.x;for(let i=0;i<3;i++){b.bel(z+180+i*285,-860,300,.85,i*1.6);b.naam(z+114+i*285,-520,4,{g:44,arc:-22})}b.pl('s',420,-160,{stay:1});b.gem(2,z+468,-640);b.c.x=z+180+570+230;
  b.g(500,{dy:0,...S});q=b.c.x-500;b.jhanda(q+90);b.laddu(q+260,-490);b.laddu(q+320,-490);b.kml(q+380,-500,2);b.gap(110);b.naam(b.c.x-60,-420,7,{g:34,dy:50});
  // अखाड़ा
  b.g(1500,{dy:380,saj:0});const A=b.c.x-1500,C=A+1400;b.jhanda(A+130);const wl={x:A-30,y:-520,w:60,h:520,k:'',off:true},wr={x:C,y:-900,w:70,h:900,k:''};W.sol.push(wl,wr);W.ent.push({x:C+35,y:0,bk:1,draw(){if(!wr.off)for(let i=0;i<5;i++)spr('r-3',C+35,-i*150+30,{s:.95,f:i%2})}});b.pl('m',-1160,-170,{stay:1,s:{kona:1}});b.pl('m',-560,-170,{stay:1});b.mashaal(A+300,0,140);b.mashaal(C-200,0,140);
  let as=null;const banao=()=>{as=asurraj(C-260,0,A+130,C-130,{gussa:d=>{if(d===1)G.voice?.('10-4');say(d===1?'पाषाणासुर को गुस्सा आ गया!':'आख़िरी वार! संभलकर!',p.x,p.y-190,28,'#ff9a5a');W.coin.push({x:A+260+(d*520),y:-240,k:'laddu'},{x:A+260+d*520+60,y:-240,k:'laddu'})},mara:()=>{W.peechha=0;G.later(.6,()=>G.talk([B('asur','नहीं... ये कैसा बल है... राम का नाम...','10-5')],()=>{W.lock=0;wr.off=true;boom(C+35,-120,26);sfx('dham',.7);W.zoom=1;W.jeeta=1;music('yatra',.32);say('रास्ता खुल गया!',p.x,p.y-180,30)}))}});W.ent.push(as)};banao();
  const ladai=()=>{if(W.jeeta)return;wl.off=false;W.lock=1;p.vx=0;W.zoom=.8;W.camT=[C-420,-150];sfx('garaj',.8);shake(14);G.talk([B('asur','कौन है ये वानर, जो मेरे पहाड़ पर आ गया? हा हा हा!','10-3'),B('han','पाषाणासुर! मेरा रास्ता छोड़ दे, नहीं तो ये गदा तुझे चूर-चूर कर देगी!','10-2')],()=>{W.camT=null;W.lock=0;as.so=0;music('yudh',.4)})};
  W.trig.push({x:A+330,f:ladai});W.onRespawn=()=>{if(W.jeeta)return;wl.off=true;W.zoom=1;W.camT=null;W.lock=0;if(as)as.rm=1;W.ent=W.ent.filter(e=>e!==as);banao();for(const t of W.trig)if(t.f===ladai)t.d=0;music('bhag',.26)};
  W.top=(T,G2,VW,VH)=>asurPatti(as,VW,VH);
  // सागर तट पर संपाती
  b.g(1300,{noped:1,saj:.3});q=b.c.x-1300;const sm={x:q+760,y:0,bk:0,draw(T){glow(q+760,-90,150,'255,220,150',.4);ptr('x-sampati',q+760,6,190,{f:1,sy:1+Math.sin(T*2)*.008})}};b.e(sm);b.jhanda(q+130);b.naam(q+240,-60,8);b.mashaal(q+960,0);
  W.sx=140;W.sy=0;W.intro=()=>{music('bhag',.26);G.talk([B('kath','आख़िरी पड़ाव। यहाँ पत्थरों का राजा रहता है, पाषाणासुर!','10-1')])};W.wapas=n=>{if(n>=W.cps.length){W.jeeta=1;wr.off=true;as.rm=1;W.ent=W.ent.filter(e=>e!==as);as=null;music('yatra',.32)}else music('bhag',.26)};
  b.khatam(q+600,{f:()=>{W.lock=1;p.vx=0;p.f=1;p.pose='pranam';G.talk([B('sam','आओ पवनपुत्र! मैं संपाती हूँ, जटायु का बड़ा भाई।','10-s1'),B('han','पक्षीराज, क्या आपने माता सीता को देखा है?','10-6'),B('sam','मेरी आँखें सौ योजन दूर तक देखती हैं। माता सीता सागर के पार, रावण की लंका में हैं।','10-s2'),B('sam','जाओ हनुमान! तुम्हारे सिवा ये सागर कोई नहीं लाँघ सकता।','10-s3'),B('han','माता का पता मिल गया! अब सागर भी मुझे नहीं रोक सकता। जय श्री राम!','10-8'),B('kath','हनुमान जी ने पहला पड़ाव पार कर लिया। अब सामने है विशाल सागर।','10-9')],()=>{p.pose='jeet';sfx('shankh',.7);G.say('जय श्री राम!',p.x,p.y-190,36);G.finish()})}});W.x1=b.c.x-60;W.naamL='पाषाणासुर का पहाड़';
  W.back=T=>{const x=G.x;if(W.jeeta||p.x>C-200){const l=x.createLinearGradient(q+300,0,q+1300,0);l.addColorStop(0,'#ffe9b000');l.addColorStop(1,'#ffe0a0cc');x.fillStyle=l;x.fillRect(q+300,-900,1400,1000)}};return W};
