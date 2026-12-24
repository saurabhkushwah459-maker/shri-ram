// राम कथा, लेवल 6: गुरु वशिष्ठ का आश्रम। सेवा, मंत्र और रेत पर राम नाम
import { part, cyl, ball, lathe, ring } from './kit.js';
import { VAN, gurukul, RAAH_G, kishor, LOG, GHAT } from './duniya.js';
import { auzaar, yaadRakho, ramLikho } from './khel4.js';
import { kv } from './kv.js';
export const raah = RAAH_G, pankh = [[VAN - 16, 27], [VAN + 24, 30], [VAN + 22, -12], [VAN - 17, -12], [VAN + 5, -20]], kram = ['shishya', 'vashishth', 'shishya~k-ram', 'shishya~k-lakshman', 'shishya~k-bharat', 'shishya~k-shatru', 'rishi1', 'rishi3'], load = ['z-bansi'];
export const duniya = ctx => { const D = gurukul(ctx), a = D.add; D.guru = a({ ...LOG.vashishth, seat: 1 }, 0, -4.2, 0, D.van, .58, 1.04); D.shishya = a(LOG.shishya, 1.8, 35.4, .2);
  [D.ram, D.lakshman, D.bharat, D.shatru] = ['ram', 'lakshman', 'bharat', 'shatru'].map((n, i) => a(kishor(n), [-3.4, 3.4, -5.4, 5.4][i], [6, 6.6, 4.6, 5][i], Math.PI, D.van, 0, .93 - (i === 1 ? .02 : i === 3 ? .04 : 0))); D.r1 = a({ ...LOG.rishi3, seat: 1 }, -14.6, 1.6, .9, D.van, .02); D.r2 = a(LOG.rishi1, 12.6, -.4, -.6); };
const LAK = [[-11, 16], [5.4, 11], [13, 8.6], [11.5, -9.4], [-10.5, -11]];
export const level = K => {
  const H = auzaar(K), { W, say, tick1, done, at, toast, wait, play, cinema, film } = K, { bol, raho, dekho, chalo, rakho, uthao, baat, on, cheez, pranam } = H, D = W.D, G = D.guru, GV = 'गुरु वशिष्ठ', me = () => K.me(); let ghada = 0;
  const lak = LAK.map(([x, z]) => cheez(part(b => { for (let i = 0; i < 8; i++) b.add('paint', cyl(1, 6), i % 2 ? '#8a5a2e' : '#a4713c', [-.36, .06 + Math.floor(i / 3) * .1, -.12 + (i % 3) * .11], [.05, .74, .05], [0, 0, -1.5708]); }), VAN + x, z, .12)); lak.forEach(g => { g.visible = false; });
  const gh = part(b => { b.add('gold', lathe([[0, 0], [.1, 0], [.08, .04], [.22, .18], [.23, .32], [.11, .42], [.1, .46], [.16, .52]], 16), '#d8933a', [0, 0, 0]); b.add('paint', cyl(1, 12), '#5fb6c8', [0, .47, 0], [.12, .02, .12]); }); gh.visible = false; W.van.add(gh); W.tick.push(() => { const m = me(); if (!m) return; gh.visible = !!ghada && m.visible; gh.position.set(m.position.x + Math.sin(m.rotation.y) * .34, m.position.y + .86, m.position.z + Math.cos(m.rotation.y) * .34); });
  const baithao = () => { [[D.ram, -1.4], [D.lakshman, 1.4], [D.bharat, -3], [D.shatru, 3]].forEach(([p, x], i) => { p.position.set(VAN + x, 0, i < 2 ? .4 : 1); dekho(p, G); p.pose = 'namaste'; }); };
  const MI = [
    { t: 'मिशन 1: आश्रम में प्रवेश', k: [{ id: 'sh', t: 'द्वार पर शिष्य से मिलो' }, { id: 'gu', t: 'गुरु वशिष्ठ को प्रणाम करो' }], a: () => [
      baat(D.shishya, 'sh', 'शिष्य', ['आश्रम में स्वागत है यात्री! यहाँ सब सूरज से पहले उठते हैं और दिन सेवा से शुरू होता है।']),
      { p: [VAN, -.9], npc: G, r: 2.8, id: 'gu', on: on('sh'), l: 'प्रणाम करो', f: async () => { await pranam(G); G.pose = 'bless'; await say(G, GV, 'कल्याण हो! यहाँ राजा का बेटा भी पानी भरता है। पहला पाठ किताब से नहीं, सेवा से शुरू होता है।'); G.pose = ''; await bol(D.ram, 'श्रीराम', 'गुरुदेव, आपकी सेवा करना भी तो हमारी पढ़ाई है।', undefined, 'namaste'); tick1('gu'); } }, ...sn()],
      go: () => { baithao(); } },
    { t: 'मिशन 2: गुरु सेवा', k: [{ id: 'pa', t: 'नदी से पानी लाकर मटके भरो', n: 3 }, { id: 'lk', t: 'हवन की सूखी लकड़ियाँ चुनो', n: 5 }, { id: 'ga', t: 'गौ माता को चारा दो' }], a: () => [
      { p: [VAN + GHAT[0], GHAT[1]], r: 2.6, id: 'pa', k0: 1, l: 'घड़ा भरो', on: () => !ghada, f: async () => { me().rotation.y = -Math.PI / 2; play('../a-splash', .6); await uthao(900); ghada = 1; toast('अब इसे मटके में डालो'); } },
      { p: [VAN - 5.4, 11], r: 2, id: 'pa', l: 'मटका भरो', on: () => !!ghada, f: async () => { me().rotation.y = Math.PI; await uthao(800); play('../a-splash', .45, 1.2); ghada = 0; const n = K.count('pa'); D.matke[n].visible = true; tick1('pa'); } },
      ...LAK.map(([x, z], i) => ({ p: [VAN + x, z], r: 1.8, id: 'lk', key: 'l' + i, on: on('pa'), l: 'लकड़ी उठाओ', f: async () => { await uthao(450); lak[i].visible = false; tick1('lk'); } })),
      { p: [VAN + 15.4, 14], r: 2.6, id: 'ga', on: on('lk'), l: 'चारा दो', f: async () => { K.face(me(), D.gaay); D.gaay.khush = 4; play('z-gaay', .7); await uthao(1500); toast('गौ माता खुश हो गईं!'); tick1('ga'); } }, ...sn()],
      go: P => { lak.forEach((g, i) => { g.visible = !P?.g.includes('l' + i); }); const n = P?.k.pa || 0; D.matke.forEach((q, i) => { q.visible = i < n; }); const c = [[D.ram, -15.4, 8.6, -5.4, 11.8, 2.3], [D.lakshman, -14.4, 11.4, -4, 12.6, 2.5]]; c.forEach(([p, a, b, x, z, s]) => { p.pose = ''; (async () => { while (!done('pa')) { await chalo(p, [[VAN + a, b]], s); p.pose = 'reach'; await wait(1100); p.pose = ''; await chalo(p, [[VAN + x, z]], s); p.pose = 'reach'; await wait(900); p.pose = ''; } })(); }); D.bharat.position.set(VAN + 12, 0, 10); D.shatru.position.set(VAN - 9.6, 0, -9.6); D.bharat.pose = D.shatru.pose = 'reach'; },
      end: async () => { await bol(D.lakshman, 'लक्ष्मण', 'भैया, कल से मैं अकेले चार घड़े उठाऊँगा!', undefined, 'wave'); } },
    { t: 'मिशन 3: मंत्र और अक्षर', k: [{ id: 'ma', t: 'गुरु के साथ मंत्र दोहराओ' }, { id: 'li', t: 'रेत पर राम नाम लिखो' }], a: () => [
      { p: [VAN, -.9], npc: G, r: 3, id: 'ma', l: 'मंत्र सीखो', f: async () => { await say(G, GV, 'विद्या सुनने से आती है। जो मैं बोलूँ, उसे उसी क्रम में दोहराओ।'); await yaadRakho(K, { t: 'मंत्र दोहराओ', p: 'पहले ध्यान से सुनो और देखो', s: ['ॐ', 'श्री', 'राम', 'नमः'], n: 5 }); tick1('ma'); } },
      { p: [VAN + 4.4, 4.6], r: 2.2, id: 'li', on: on('ma'), l: 'रेत पर लिखो', f: async () => { await ramLikho(K, { bata: 'सुनहरी लकीर पर उंगली फेरो, रेत पर राम नाम उभर आएगा।' }); tick1('li'); } }, ...sn()],
      go: () => { baithao(); } },
    { t: 'मिशन 4: गुरु की परीक्षा', k: [{ id: 'gy', t: 'गुरु वशिष्ठ के 3 सवालों के जवाब दो' }], a: () => [
      { p: [VAN, -.9], npc: G, r: 3, id: 'gy', l: 'बात करो', f: () => K.quiz(GV, 'बैठो यात्री। देखें, आश्रम से क्या सीखा?', [['चारों राजकुमारों के गुरु कौन थे?', ['गुरु वशिष्ठ', 'राजा जनक', 'मंत्री सुमंत्र'], 0, 30], ['आश्रम में पहला पाठ क्या था?', ['युद्ध', 'सेवा', 'व्यापार'], 1, 40], ['राजकुमार आश्रम में कैसे रहते थे?', ['राजा की तरह', 'सेवकों के साथ', 'सबके बराबर'], 2, 30]], 'साधु! जो सेवा सीख गया, वो सब सीख जाएगा।', G) }],
      go: () => { baithao(); },
      end: () => K.samapt({ pehle: () => { K.van(); K.sur('z-bansi'); D.mausam('shaam'); baithao(); G.pose = 'bless'; D.phool(VAN, 0, 7, 7, .7); }, film: [[[VAN + 9, 3, 12], [VAN - 5, 2.4, 9], [VAN, 2, 5.2]], [[VAN, 1.4, -2], [VAN, 1.3, -3], [VAN, 1.4, -4]], 12], vo: V2[0], subs: V2[1], naam: 'गुरु वशिष्ठ का आश्रम', mi: '4/4', padak: 'सेवा पदक', agla: 'लेवल 7: धनुष विद्या', aglaT: 'अगले लेवल में आप स्वयं श्रीराम बनोगे।' }) }
  ];
  function sn() { return H.sneh([[D.gaay, 'गाय को सहलाओ', 'गौ माता खुश हो गईं!', 'z-gaay', 2.2]]); }
  const V1 = kv('6-x-kv1', 'अब शिक्षा का समय आया। चारों राजकुमार महल का सुख छोड़कर गुरु वशिष्ठ के आश्रम पहुँचे। यहाँ न कोई राजा था, न कोई सेवक। सब बराबर थे।'), V2 = kv('6-x-kv2', 'थोड़े ही समय में राजकुमारों ने वेद और शास्त्र सीख लिए। अब गुरु वशिष्ठ उन्हें वो विद्या देने वाले थे, जिससे एक दिन पूरे संसार की रक्षा होनी थी।');
  const opening = async () => { await H.shuru(V1, [[VAN - 32, 8, 40], [VAN - 27, 4, 22], [VAN - 10, 7, 14], [VAN + 3, 2.6, 11]], [[VAN - 10, 1, 10], [VAN - 8, 1.5, 4], [VAN, 1, -2], [VAN, 1.3, -4]], 'गुरु वशिष्ठ का आश्रम', () => { K.van(); K.sur('z-bansi'); baithao(); }); rakho(VAN, 42.5, Math.PI); H.shuruKhatm(); };
  void raho; void ball; void ring; void at;
  return { MI, opening, pehle: () => { K.van(); K.sur('z-bansi'); } };
};
