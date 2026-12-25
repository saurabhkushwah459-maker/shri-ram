// /games, /jaap जैसे पते: वही app, पर Google और WhatsApp को उस हिस्से का अपना शीर्षक और विवरण दिखे
const P={
games:['रामायण और भक्ति के खेल','राम कथा, रामायण क्विज़, सीता जी की खोज, वनवास एडवेंचर और दूसरे मुफ़्त भक्ति खेल।'],
jaap:['राम नाम जाप: 108 मनकों की माला','फ़ोन पर राम नाम जाप करो। 108 मनकों की माला, गिनती अपने आप सेव होती है।'],
'ram-naam-lekhan':['राम नाम लेखन: उंगली से लिखो','फ़ोन पर उंगली से राम नाम लिखो। रोज़ 108 नाम का लक्ष्य, कॉपी के पन्ने जैसा, गिनती अपने आप सेव।'],
quiz:['रामायण क्विज़: 400 सवाल','रामायण के 400 सवाल हिंदी में। हर सही जवाब पर एक दीया जलाओ।'],
'ram-katha':['राम कथा: 3D रामायण खेल','अयोध्या नगरी से ताड़का वध तक, 13 लेवल का 3D रामायण खेल हिंदी आवाज़ के साथ।'],
'sita-khoj':['सीता जी की खोज: हनुमान जी का खेल','हनुमान जी के साथ जंगल, गुफा और आग पार करो। 10 लेवल का मुफ़्त खेल।'],
'vanvas-adventure':['वनवास एडवेंचर: रामायण खेल','श्रीराम, सीता जी और लक्ष्मण जी के साथ 10 जंगल पार करो।'],
stuti:['श्री राम स्तुति: शब्द, अर्थ और आवाज़','श्री रामचन्द्र कृपालु भजु मन: पूरी स्तुति, आसान हिंदी अर्थ और सुनने के लिए आवाज़।'],
bhakt:['राम भक्त: विश्व राम नाम संकल्प','सबका मिलाकर कितना राम नाम हुआ और आज के अग्रणी भक्त कौन हैं।']};
export const pata=k=>async({request,env})=>{const[t,d]=P[k],T=t+' | श्री राम ऐप',u='https://shreeramapp.com/'+k,r=await env.ASSETS.fetch(new URL('/',request.url));
const s=(a,v)=>({element(e){e.setAttribute(a,v)}});
return new HTMLRewriter().on('title',{element(e){e.setInnerContent(T)}}).on('meta[name=description]',s('content',d)).on('link[rel=canonical]',s('href',u)).on('meta[property="og:title"]',s('content',T)).on('meta[property="og:description"]',s('content',d)).on('meta[property="og:url"]',s('content',u)).transform(new Response(r.body,r))};
