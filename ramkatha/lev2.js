// राम कथा, लेवल 2: पुत्रेष्टि यज्ञ के मिशन और scene
import { smooth } from './kit.js';
import { person } from './people.js';
import { pehno } from './murti.js';
import { HALL, SHOPS, walls, ground } from './ayodhya.js';
import { VAN, DHVAJ, CHIZ, RAKHO, NAAM, KUND, SEAT } from './yagya.js';
import { SUB } from './bol2.js';

export const level2 = K => {
  const { W, say, tick1, done, at, toast, wait, play, good, bad, tone, film, camTo, fade, talkOver, noSub, chuno, cinema, tween } = K, Y = W.Y, L = W.log, city = W.city;
  const GV = 'गुरु वशिष्ठ', RD = 'राजा दशरथ', RM = 'ऋष्यशृंग मुनि';
  // बोलने वाले के चेहरे के सामने camera
  const mukh = (o, q = .42, D = 2.5, up = .1) => { const s = o.scale.y, r = o.rotation.y + q, hy = o.position.y + (1.64 - (o.sit || 0)) * s, x = o.position.x, z = o.position.z; return [x + Math.sin(r) * D, hy + up, z + Math.cos(r) * D, x, hy - .4 * s, z]; };
  const bol = async (o, name, text, cam) => { const was = o.pose; const p = say(null, name, text); if (was !== 'patra') o.pose = 'talk'; camTo(...(cam || mukh(o))); await p; o.pose = was; };
  const raho = (o, v) => { o.off = !v; o.visible = v; };
  const chalo = (o, pts, sp = 3) => new Promise(res => { let i = 0; const f = (t, dt) => { if (i >= pts.length) { o.sp = 0; const k = W.tick.indexOf(f); if (k >= 0) W.tick.splice(k, 1); res(); return; } const [x, z] = pts[i], dx = x - o.position.x, dz = z - o.position.z, d = Math.hypot(dx, dz); if (d < .12) { i++; return; } o.sp = sp; const s = Math.min(d, sp * dt); o.position.x += dx / d * s; o.position.z += dz / d * s; o.position.y += (ground(o.position.x, o.position.z) - o.position.y) * Math.min(1, dt * 12); let q = Math.atan2(dx, dz) - o.rotation.y; q = Math.atan2(Math.sin(q), Math.cos(q)); o.rotation.y += q * Math.min(1, dt * 7); }; W.tick.push(f); });
  const dwarKholo = () => { W.khula = 1; W.kiwad.forEach((g, i) => { g.rotation.y = (i ? 1 : -1) * -1.75; }); const i = walls.indexOf(W.gateWall); if (i >= 0) walls.splice(i, 1); };
  dwarKholo();

  // ---------- उठाने वाली चीज़ें नगर में ----------
  const JAGAH = { kalash: [-37.6, 9.4], lakdi: [-11.2, 21.6], thali: [-25.4, -35.2] }, NAKLI = { kalash: ['ghada', [-37.6, 12.6], 'टूटा घड़ा उठाओ', 'टूटे घड़े में जल नहीं रुकेगा'], lakdi: ['geeli', [-8.6, 22.6], 'गीली टहनी उठाओ', 'गीली, हरी टहनी से अग्नि नहीं जलेगी'], thali: ['khali', [-22.4, -35.2], 'खाली थाली उठाओ', 'ये थाली तो खाली है'] };
  const mod = {}, rakh = (k, [x, z]) => { const g = CHIZ[k](); g.position.set(x, .02, z); g.scale.setScalar(1.5); g.visible = false; city.add(g); return g; };
  for (const k in JAGAH) { mod[k] = rakh(k, JAGAH[k]); mod['x' + k] = rakh(NAKLI[k][0], NAKLI[k][1]); }
  const samaan = v => { for (const k in JAGAH) { mod[k].visible = v && !done(k); mod['x' + k].visible = v && !done(k); } };

  // ---------- यज्ञ में बैठना ----------
  let me2 = null; const KC = [.15, 3.3, -32.9, 0, 1.15, -42.4];
  const baitho = () => { Y.sabha(true); Object.values(Y.put).forEach(g => { g.visible = true; }); const me = K.me(); me.position.set(SEAT[0], 0, SEAT[1]); if (!me2) { me2 = person({ ...K.look(), seat: 1, pose: 'namaste' }); me2.scale.setScalar(.95); me2.position.set(SEAT[0], .1, SEAT[1]); me2.rotation.y = Math.atan2(KUND[0] - SEAT[0], KUND[1] - SEAT[1]); W.mandap.add(me2); W.people.push(me2); if (me.chalo) pehno(me2, 'yatri2'); } raho(me2, true); K.lock(true); };
  const utho = () => { if (me2) raho(me2, false); K.lock(false); const me = K.me(); me.position.set(1.5, 0, -38); me.rotation.y = Math.PI; K.yaw(0); };
  const bhabhak = (v = 1.55, ms = 700) => { const a = Y.agni; const b = a.to; a.to = v; setTimeout(() => { if (a.to === v) a.to = b; }, ms); };

  // ---------- दिव्य पुरुष ----------
  const prakat = async () => {
    baitho(); const d = Y.divya, A = Y.agni; Y.raja.off = true; A.to = 1.1; A.k = Math.max(A.k, .8);
    await cinema(async () => {
      camTo(1.4, 2.5, -34.6, 0, 1.9, -42.2); await wait(700); play('a-dhol', .6); A.to = 2.1; tween(3000, k => { A.sona = k; }); await wait(1500); play('a-shankh', .8); raho(d, true); d.pose = 'patra'; d.patra.visible = true; d.position.y = -2.6; camTo(.9, 2.3, -35.6, 0, 2.5, -42.2);
      await tween(3800, k => { d.position.y = -2.6 + 3.05 * smooth(k); }); A.to = 1; await wait(1100);
    });
    await bol(d, 'दिव्य पुरुष', 'राजन! यह दिव्य पायस ग्रहण कीजिए और इसे अपनी रानियों में वितरित कीजिए। आपकी मनोकामना पूर्ण होने का समय निकट है।', [.7, 2.9, -37.1, 0, 2.05, -42.2]);
    await cinema(async () => {
      const r = Y.raja; raho(Y.rajaY, false); raho(r, true); r.position.set(-1.75, .05, -40.55); r.rotation.y = Math.atan2(1.75, -1.65); r.pose = 'patra'; r.patra.visible = false; camTo(1.9, 2.4, -36.9, -.7, 1.5, -41.4); await wait(1100);
      play('a-ghanta', .5); d.patra.visible = false; r.patra.visible = true; good(); d.pose = 'bless'; await wait(2100); play('a-shankh', .4); await tween(2600, k => { d.position.y = .45 - 3.05 * smooth(k); A.sona = 1 - k; }); raho(d, false); A.to = .75;
    });
    K.cc(null); utho(); tick1('dp'); K.yaad(); chalo(Y.raja, [[-3.45, -41], [-3.55, -46.6], [0, -50], [0, -57.5]], 2.5);
  };
  // रानियों वाला दरबार
  const raniwas = () => { K.darbar(); raho(L.dashrath, false); Y.rani.forEach(([, p]) => raho(p, true)); raho(Y.rajaH, true); Y.rajaH.pose = 'patra'; Y.rajaH.patra.visible = !done('ra'); Y.rajaH.position.set(HALL, 0, -11.2); Y.rajaH.rotation.y = 0; const me = K.me(); me.position.set(HALL, 0, 0); me.rotation.y = Math.PI; K.yaw(0); };
  let busy = false;

  const MI = [
    { t: 'मिशन 1: गुरु वशिष्ठ से परामर्श', k: [{ id: 'ra', t: 'महाराज दशरथ को प्रणाम करो' }, { id: 'va', t: 'गुरु वशिष्ठ से बात करो' }, { id: 'ja', t: 'यज्ञ के बारे में पूछो', n: 2 }, { id: 'st', t: 'यज्ञशाला की जगह चुनो' }, { id: 'ba', t: 'राजमहल से बाहर निकलो' }], a: () => [
      { p: [HALL, -12.2], r: 3, npc: L.dashrath, id: 'ra', l: 'प्रणाम करो', f: async () => { const me = K.me(); me.pose = 'namaste'; L.dashrath.pose = 'bless'; K.face(me, L.dashrath); camTo(HALL + 1.9, 2.1, -9.6, HALL - .1, 1.75, -18); await wait(2600); me.pose = ''; L.dashrath.pose = ''; K.cc(null); tick1('ra'); } },
      { ...at(L.rishi, 3), id: 'va', on: () => done('ra'), l: 'बात करो', f: async () => { await say(L.rishi, GV, 'महाराज, संतान प्राप्ति के लिए आप पुत्रेष्टि यज्ञ का आयोजन कर सकते हैं। इस यज्ञ के लिए योग्य ऋषि का मार्गदर्शन आवश्यक होगा।'); await say(L.dashrath, RD, 'गुरुदेव, कृपया मुझे उचित मार्ग दिखाइए। मैं इस यज्ञ की सभी तैयारियाँ करवाने के लिए तत्पर हूँ।'); tick1('va'); } },
      { ...at(L.rishi, 3), id: 'ja', on: () => done('va'), l: 'यज्ञ के बारे में पूछो', f: async () => { const S = [['ये यज्ञ किसलिए होता है?', 'संतान की कामना से किया जाने वाला यज्ञ पुत्रेष्टि यज्ञ कहलाता है।'], ['ये यज्ञ कौन कराएगा?', 'इसके लिए ऋष्यशृंग मुनि को आमंत्रित करना होगा। वे वन के आश्रम में मिलेंगे।']].slice(K.count('ja')); while (S.length) { const c = await say(L.rishi, GV, 'पूछो यात्री, यज्ञ के बारे में क्या जानना है?', S.map(q => q[0])); const [q] = S.splice(c, 1); await say(L.rishi, GV, q[1]); tick1('ja'); } } },
      { ...at(L.rishi, 3), id: 'st', on: () => done('ja'), l: 'जगह चुनो', f: async () => { await chuno(L.rishi, GV, 'बताओ यात्री, यज्ञशाला कहाँ बननी चाहिए?', ['भीड़ वाले बाज़ार के बीच', 'राजमहल के सामने खुले मैदान में', 'नगर के बाहर, सबसे दूर'], 1); await say(L.rishi, GV, 'उत्तम! अब राजमहल से बाहर निकलो और मुनि को निमंत्रण दो।'); tick1('st'); } },
      { p: [HALL, 18.4], r: 3, id: 'ba', auto: 1, on: () => done('st'), f: async () => { tick1('ba'); } }], go: () => { K.darbar(1); } },

    { t: 'मिशन 2: ऋष्यशृंग मुनि को निमंत्रण', k: [{ id: 'ra', t: 'केसरिया झंडे देखकर आश्रम का रास्ता खोजो', n: 3 }, { id: 'va', t: 'आश्रम के शिष्य से बात करो' }, { id: 'mu', t: 'ऋष्यशृंग मुनि को प्रणाम करो' }, { id: 'ni', t: 'उन्हें अयोध्या आने का निमंत्रण दो' }], a: () => [
      ...DHVAJ.map(([x, z], i) => ({ p: [VAN + x, z], r: 3.3, id: 'ra', key: 'f' + i, auto: 1, hint: 1, on: () => K.count('ra') >= i, f: async () => { play('a-ghanta', .35); toast(['सही रास्ता! अब अगला झंडा खोजो', 'बहुत अच्छे! आश्रम पास ही है', 'वो रहा आश्रम!'][i]); tick1('ra'); } })),
      { ...at(Y.shishya), id: 'va', on: () => done('ra'), l: 'बात करो', f: async () => { await say(Y.shishya, 'आश्रम का शिष्य', 'प्रणाम यात्री! यह ऋष्यशृंग मुनि का आश्रम है। वे सामने बड़े बरगद के नीचे बैठे हैं।'); Y.shishya.pose = 'namaste'; tick1('va'); } },
      { p: [VAN - .7, -34.2], r: 2.4, npc: Y.muni, id: 'mu', on: () => done('va'), l: 'प्रणाम करो', f: async () => { const me = K.me(); K.face(me, Y.muni); me.pose = 'namaste'; Y.rajaV.pose = 'namaste'; Y.muni.pose = 'bless'; camTo(VAN + 2.7, 2.3, -31.2, VAN, 1.2, -36.2); await wait(2300); Y.muni.pose = 'lap'; await bol(Y.rajaV, RD, 'हे मुनिवर! मैं आपसे विनम्र निवेदन करता हूँ कि अयोध्या में आयोजित होने वाले पुत्रेष्टि यज्ञ का मार्गदर्शन स्वीकार करें।'); me.pose = ''; tick1('mu'); } },
      { p: [VAN - .7, -34.2], r: 2.4, npc: Y.muni, id: 'ni', on: () => done('mu'), l: 'निमंत्रण दो', f: async () => { const me = K.me(); K.face(me, Y.muni); me.pose = 'reach'; camTo(VAN + 2.7, 2.3, -31.2, VAN, 1.2, -36.2); tone(880, .4, .06); await wait(1300); me.pose = 'namaste'; await bol(Y.muni, RM, 'राजन, मैं आपके इस धार्मिक अनुष्ठान में अवश्य सहयोग करूँगा।', mukh(Y.muni, .3, 2.7)); me.pose = ''; tick1('ni'); } },
      ...Y.hiran.map((h, i) => ({ p: [h.position.x, h.position.z], r: 2, id: 'hi' + i, key: 'h' + i, opt: 1, l: 'हिरन को सहलाओ', f: async () => { const me = K.me(); K.face(me, h); me.pose = 'reach'; tone(990, .2, .05); tone(1320, .3, .05, .15); await wait(1400); me.pose = ''; toast('हिरन खुश हो गया!'); } }))],
      go: async P => { if (P) { K.van(); return; } await cinema(async () => { fade(1); await wait(800); K.van(); const me = K.me(); me.position.set(VAN, 0, 43); me.rotation.y = Math.PI; K.yaw(0); play('a-jungle', .5); setTimeout(() => fade(0), 200); await film([[VAN + 9, 15, 40], [VAN + 5, 11, 18], [VAN - 3, 7.5, 2], [VAN + 1, 4.2, -17]], [[VAN, 2, 10], [VAN - 2, 1, -10], [VAN + 2, 1.5, -26], [VAN, 1.7, -37]], 7.5); fade(1); await wait(650); K.snap(); fade(0); }); toast('केसरिया झंडे आश्रम का रास्ता बताते हैं'); } },

    { t: 'मिशन 3: यज्ञशाला की तैयारी', k: [{ id: 'mala', t: 'बाज़ार से फूलों की माला' }, { id: 'aasan', t: 'कपड़े की दुकान से आसन' }, { id: 'kalash', t: 'सरयू घाट से जल का कलश' }, { id: 'lakdi', t: 'फव्वारे के पास से यज्ञ की लकड़ियाँ' }, { id: 'thali', t: 'शिव मंदिर से पूजा सामग्री' }, { id: 'rk', t: 'यज्ञशाला में सब सही जगह रखो', n: 5 }], a: () => {
      const sab = () => RAKHO.every(([k]) => done(k)), mila = k => { tick1(k); toast(NAAM[k] + (k === 'mala' || k === 'thali' ? ' मिल गई!' : k === 'kalash' ? ' मिल गया!' : ' मिल गए!').replace('मिल गए', k === 'lakdi' ? 'मिल गईं' : 'मिल गए')); };
      const dukan = (i, npc, nm, k, q, o, haan, na) => ({ p: [SHOPS[i][1], SHOPS[i][2] + (SHOPS[i][3] ? -2.1 : 2.1)], r: 2, npc, id: k, l: 'दुकान देखो', f: async () => { const c = await say(npc, nm, q, o); if (c === 0) { await say(npc, nm, haan); mila(k); } else { bad(); toast(na); } } });
      return [dukan(0, L.phool, 'फूलवाली', 'mala', 'बोलो, क्या दूँ?', ['यज्ञ के लिए फूलों की माला', 'सूखे हुए पत्ते'], 'ये लो, आज सुबह ही गूँथी है।', 'यज्ञशाला तो ताज़े फूलों से सजेगी'), dukan(3, L.kapda, 'कपड़े वाले', 'aasan', 'रेशम देखो यात्री, रेशम!', ['ऋषियों के लिए कुश के आसन', 'एक रेशमी कपड़ा'], 'ये लो, यज्ञ के लिए कुश के साफ़ आसन।', 'रेशम नहीं, ऋषियों के लिए आसन चाहिए'),
        ...Object.keys(JAGAH).flatMap(k => [{ p: JAGAH[k], r: 1.7, id: k, l: k === 'kalash' ? 'जल का कलश उठाओ' : k === 'lakdi' ? 'सूखी लकड़ियाँ उठाओ' : 'पूजा की थाली उठाओ', f: async () => { const me = K.me(); me.pose = 'reach'; await wait(750); mod[k].visible = mod['x' + k].visible = false; me.pose = ''; mila(k); } }, { p: NAKLI[k][1], r: 1.4, id: 'x' + k, opt: 1, on: () => !done(k), l: NAKLI[k][2], f: async () => { bad(); toast(NAKLI[k][3]); } }]),
        ...RAKHO.map(([k, nm, p], i) => ({ p, r: 1.6, id: 'rk', key: 'r' + k, on: sab, l: 'यहाँ रखो', f: async () => { const bache = RAKHO.map(q => q[0]).filter(q => !Y.put[q].visible && q !== k), o = [...bache.slice(0, 2)]; o.splice((i * 2 + 1) % (o.length + 1), 0, k); await chuno(null, nm, 'इस जगह पर क्या रखोगे?', o.map(q => NAAM[q]), o.indexOf(k)); const me = K.me(); me.pose = 'reach'; await wait(600); Y.put[k].visible = true; tone(700, .3, .08); await wait(400); me.pose = ''; tick1('rk'); } }))]; },
      go: async P => { K.nagar(); samaan(true); if (P) { for (const [k] of RAKHO) Y.put[k].visible = !!P.g?.includes('r' + k); return; } await cinema(async () => { fade(1); await wait(800); K.nagar(); samaan(true); const me = K.me(); me.position.set(0, 0, -32); me.rotation.y = Math.PI; K.yaw(0); setTimeout(() => fade(0), 200); const v = talkOver('y3-kv2', SUB['y3-kv2']); await film([[-46, 17, 26], [-22, 24, 6], [6, 17, -12], [7, 5.5, -27.5]], [[-10, 4, -10], [0, 5, -40], [0, 5, -48], [0, 2.4, -42]], 11.5); await v; fade(1); await wait(600); K.snap(); fade(0); noSub(); }); },
      end: async () => { play('a-shankh', .7); toast('यज्ञ की तैयारी पूरी!'); samaan(false); await wait(2400); } },

    { t: 'मिशन 4: पुत्रेष्टि यज्ञ', k: [{ id: 'ba', t: 'यज्ञशाला में अपने आसन पर बैठो' }, { id: 'kr', t: 'अनुष्ठान का सही क्रम चुनो', n: 3 }, { id: 'ah', t: 'पूर्णाहुति तक आहुति दो', n: 5 }], a: () => [
      { p: SEAT, r: 1.9, id: 'ba', l: 'आसन पर बैठो', f: async () => {
        baitho(); await cinema(async () => { play('a-shankh', .7); const v = talkOver('y4-kv3', SUB['y4-kv3']); await film([[8.6, 5, -31], [3, 3.9, -30.6], [-4.5, 2.6, -34], [-2.4, 2.4, -34.2]], [[0, 1.6, -42], [0, 1.3, -42], [0, 1.2, -43], [.4, 1.1, -43]], 11.8); await v; noSub(); });
        await bol(Y.muniY, RM, 'राजन, श्रद्धा और विधि के साथ इस यज्ञ को पूर्ण कीजिए।', [.5, 2, -40.1, 0, 1, -44.75]); tick1('ba');
        const KR = ['संकल्प लेना', 'अग्नि प्रज्वलित करना', 'घी और सामग्री की आहुति देना', 'पूर्णाहुति देना'];
        for (let i = 0; i < 3; i++) {
          const o = KR.slice(i); const s = o.splice(0, 1)[0]; o.splice([1, 2, 1][i], 0, s); const p = chuno(null, RM, i ? 'अब इसके बाद क्या होगा?' : 'यात्री, बताओ, सबसे पहले क्या होगा?', o, o.indexOf(s)); Y.muniY.pose = 'talk'; camTo(...KC); await p; Y.muniY.pose = 'lap';
          await cinema(async () => { camTo(...KC); if (i === 0) { Y.rajaY.pose = 'reach'; tone(660, .5, .06); play('a-ghanta', .4); await wait(1700); Y.rajaY.pose = 'namaste'; } if (i === 1) { Y.muniY.pose = 'reach'; await wait(600); Y.agni.to = .8; play('a-shankh', .5); await wait(1900); Y.muniY.pose = 'lap'; } if (i === 2) { Y.rajaY.pose = 'reach'; bhabhak(1.35, 900); play('a-ghanta', .4); await wait(1700); Y.rajaY.pose = 'namaste'; } }); camTo(...KC); tick1('kr');
        }
        toast('अब तुम भी आहुति दो'); } },
      { p: SEAT, r: 6, id: 'ah', on: () => done('kr') && !busy, l: 'आहुति दो', f: async () => { busy = true; me2.pose = Y.rajaY.pose = 'reach'; await wait(350); const n = K.count('ah'); bhabhak(1.2 + n * .16, 650); play('a-ghanta', .35, 1 + n * .05); tone(392 + n * 55, .5, .08); await wait(750); me2.pose = Y.rajaY.pose = 'namaste'; await wait(250); tick1('ah'); busy = false; } }],
      go: () => { K.nagar(); samaan(false); Y.sabha(true); Object.values(Y.put).forEach(g => { g.visible = true; }); const me = K.me(); me.position.set(.4, 0, -35.6); me.rotation.y = Math.PI; K.yaw(0); }, end: async () => { bhabhak(1.9, 1600); play('a-shankh', .6); await wait(900); } },

    { t: 'मिशन 5: दिव्य प्रसाद', k: [{ id: 'dp', t: 'दिव्य पुरुष के दर्शन करो' }, { id: 'ma', t: 'महाराज के साथ राजमहल चलो' }, { id: 'ra', t: 'तीनों रानियों को पायस दिलाओ', n: 3 }, { id: 'su', t: 'महाराज की बात सुनो' }, { id: 'gy', t: 'गुरु वशिष्ठ के 3 सवालों के जवाब दो' }], a: () => [
      { p: [0, -57], r: 3.4, npc: null, id: 'ma', auto: 1, on: () => done('dp'), f: async () => { await cinema(async () => { fade(1); await wait(800); raniwas(); setTimeout(() => fade(0), 200); await film([[HALL + 4.5, 5.4, 4], [HALL + 2.6, 3.2, -1], [HALL, 2.7, -2.4]], [[HALL, 2, -12], [HALL, 1.4, -9], [HALL, 1.3, -9.5]], 5); K.snap(); }); tick1('ma'); K.yaad(); } },
      ...Y.rani.map(([nm, p], i) => ({ p: [p.position.x, p.position.z + 1.5], npc: p, r: 1.6, id: 'ra', key: 'q' + i, on: () => done('ma') && !busy, l: 'पायस दिलाओ', f: async () => { busy = true; const r = Y.rajaH, x = p.position.x, z = p.position.z; await cinema(async () => { const s = x > HALL ? -1 : 1; i === 1 ? camTo(x + 1.35, 1.95, z - 3.7, x - .1, 1.25, z - .5) : camTo(x + 2.7 * s, 1.75, z - .5, x, 1.2, z - .75); await chalo(r, [[x, z - 1.3]], 2.6); r.rotation.y = 0; p.pose = 'reach'; await wait(700); play('a-ghanta', .35); good(); await wait(1000); p.pose = 'namaste'; await wait(700); }); K.cc(null); toast(nm + ' जी को पायस मिला'); if (K.count('ra') === 2) { r.patra.visible = false; r.pose = ''; await chalo(r, [[HALL, -11.2]], 2.6); r.rotation.y = 0; await say(null, 'ज्ञान', 'वाल्मीकि रामायण में बताया है कि सुमित्रा जी को पायस दो बार मिला था।'); } busy = false; tick1('ra'); } })),
      { p: [HALL, -9.4], r: 1.9, npc: Y.rajaH, id: 'su', on: () => done('ra'), l: 'बात सुनो', f: async () => { const r = Y.rajaH; r.rotation.y = 0; await bol(r, RD, 'आज हमारे जीवन में एक नई आशा का आगमन हुआ है। ईश्वर की कृपा से हमारा परिवार पूर्ण होने की ओर अग्रसर है।', [HALL + .9, 1.95, -8.1, HALL, 1.45, -11.2]); Y.rani.forEach(([, p]) => { p.pose = 'namaste'; }); tick1('su'); } },
      { ...at(L.rishi, 3), id: 'gy', on: () => done('su'), l: 'बात करो', f: () => K.quiz(GV, 'यात्री, अब मेरे तीन सवालों के जवाब दो।', [['पुत्रेष्टि यज्ञ का आयोजन किसने करवाया था?', ['राजा जनक', 'राजा दशरथ', 'राजा सुग्रीव'], 1, 40], ['यज्ञ का संचालन किस ऋषि ने किया था?', ['ऋषि विश्वामित्र', 'ऋषि अगस्त्य', 'ऋष्यशृंग मुनि'], 2, 30], ['यज्ञ के बाद राजा दशरथ को क्या प्राप्त हुआ?', ['दिव्य पायस', 'दिव्य धनुष', 'स्वर्ण मुकुट'], 0, 30]], 'बहुत सुंदर! तुमने पूरा यज्ञ मन से देखा है।') }],
      go: async P => { samaan(false); if (P && done('ma')) { raniwas(); return; } K.nagar(); Object.values(Y.put).forEach(g => { g.visible = true; }); Y.sabha(true); if (P && done('dp')) { raho(Y.rajaY, false); raho(Y.raja, true); Y.raja.pose = 'patra'; Y.raja.patra.visible = true; Y.raja.position.set(0, ground(0, -57), -57); Y.raja.rotation.y = 0; Y.agni.to = .75; return; } await prakat(); },
      end: () => K.samapt({ film: [[[-64, 22, 40], [-30, 30, 30], [14, 25, 0], [20, 16, -18]], [[0, 5, -20], [0, 6, -42], [0, 7, -50], [0, 9, -56]], 12.6], vo: 'y5-kv4', subs: SUB['y5-kv4'], naam: 'पुत्रेष्टि यज्ञ', agla: 'लेवल 3: श्रीराम जन्मोत्सव', aglaT: 'वो दिव्य उत्सव, जिसका इंतज़ार पूरी अयोध्या कर रही थी। जल्दी आ रहा है।' }) }
  ];

  const opening = async () => {
    await cinema(async () => {
      fade(1); K.darbar(); const me = K.me(); me.position.set(HALL, 0, 5); me.rotation.y = Math.PI; me.visible = false; K.skip(true); play('a-shankh', .7); await wait(1400); fade(0); const S = () => K.skipped();
      const ti = K.title('लेवल 2', 'पुत्रेष्टि यज्ञ'); void ti;
      const kaho = async (o, n, dur, cam, cam2) => { if (S()) return; const w = o?.pose; if (o) o.pose = 'talk'; talkOver(n, SUB[n]); await film(cam, cam2, dur); if (o) o.pose = w; };
      await kaho(null, 'y0-kv1', 10.2, [[HALL + 3, 6.4, 15], [HALL - 1.5, 4.2, 4], [HALL + .6, 2.8, -8.5]], [[HALL, 3, -18], [HALL, 2.4, -18], [HALL, 2.2, -18.7]]);
      await kaho(L.dashrath, 'y0-dash1', 14.6, [[HALL + 1.9, 2.75, -14.4], [HALL + .9, 2.65, -14.9], [HALL - .5, 2.6, -15.5]], [[HALL, 2.35, -18.7], [HALL, 2.35, -18.7], [HALL, 2.4, -18.7]]);
      await kaho(L.rishi, 'y0-vash1', 7.4, [[HALL + 2.5, 1.75, -11.4], [HALL + 2.7, 1.65, -11.9]], [[HALL + 4.9, 1.25, -13.2], [HALL + 4.9, 1.25, -13.2]]);
      fade(1); noSub(); await wait(600); K.skip(false); me.visible = true; K.yaw(0); K.snap(); fade(0);
    });
  };
  return { MI, opening };
};
