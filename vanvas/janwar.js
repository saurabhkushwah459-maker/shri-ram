// पशु-पक्षी: अपने हाथ से गढ़े 3D रूप, हड्डियों के साथ। चलना, चरना, पूँछ-कान-सूँड हिलाना
import { T, clamp } from '../ramkatha/kit.js';

const MERE = new Set('bhalu bagh lomdi sambar neelgai saras titli ajgar baya gharial gilhari girgit jugnu kathfodwa kilkila koyal langur madhumakkhi makdi mendhak neelkanth nevla oodbilav sahi tendua ullu'.split(' '));
const maal = {}, sab = []; let M0 = null;
const V = (x, y, z) => new T.Vector3(x, y, z);
export const jvLoad = naam => (maal[naam] ??= (async () => {
  try {
    const r = await fetch(new URL((MERE.has(naam) ? 'k/jv-' : '../ramkatha/jv-') + naam + '.bin', import.meta.url)); if (!r.ok) throw 0; const buf = await r.arrayBuffer(), jl = new Uint32Array(buf, 0, 1)[0], { nv, n: [na, nb], s, h } = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, jl))); let o = 4 + jl;
    const p = Float32Array.from(new Int16Array(buf, o, nv * 3), v => v / s); o += nv * 6 + (nv % 2) * 2; const n = new Int8Array(buf, o, nv * 4); o += nv * 4; const c = new Uint8Array(buf, o, nv * 4); o += nv * 4; const si = new Uint8Array(buf, o, nv * 4); o += nv * 4; const sw = new Uint8Array(buf, o, nv * 4); o += nv * 4;
    const g = new T.BufferGeometry(), at = (k, a, z, y) => g.setAttribute(k, new T.BufferAttribute(a, z, y)); at('position', p, 3); at('normal', n, 4, true); at('color', rang(c), 4, true); at('skinIndex', si, 4); at('skinWeight', sw, 4, true); g.setIndex(new T.BufferAttribute(new Uint16Array(buf, o, na + nb), 1));
    if (naam === 'hathi') { const I = g.index.array, y = i => p[i * 3 + 1], cut = (a, b) => { const o = []; for (let i = a; i < b; i += 3) if (Math.min(y(I[i]), y(I[i + 1]), y(I[i + 2])) < (p[I[i] * 3 + 2] < .95 ? 2.95 : 3.1) && Math.max(y(I[i]), y(I[i + 1]), y(I[i + 2])) < 3.2) o.push(I[i], I[i + 1], I[i + 2]); return o; }, A = cut(0, na), B = cut(na, na + nb); g.setIndex(new T.BufferAttribute(new Uint16Array([...A, ...B]), 1)); const dr = g.clone(); dr.setDrawRange(A.length, B.length); g.setDrawRange(0, A.length); return maal[naam] = { g, door: dr, h, nv }; }
    const door = g.clone(); door.setDrawRange(na, nb); g.setDrawRange(0, na); return maal[naam] = { g, door, h, nv };
  } catch { return maal[naam] = null; }
})());
// रंग file में gamma वाला है, यहाँ सीधा किया
const rang = c => { const u = new Uint16Array(c.length); for (let i = 0; i < c.length; i++) u[i] = i % 4 === 3 ? 65535 : Math.pow(c[i] / 255, 2.2) * 65535; return u; };
const mat = () => M0 ??= new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide });

// खड़ी जगह पर ख़ाली group तुरंत, रूप उतरते ही उसमें आ जाता है। purana: पुराना सादा पशु, जो तब हट जाता है
export const janwar = (naam, par, x, y, z, ry = 0, o = {}) => {
  const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(o.s || 1); par.add(g); Object.assign(g, { naam, sp: 0, ph: Math.random() * 6, t: Math.random() * 20, mv: 0, khush: 0, B: null, chare: o.chare ?? 0, o });
  Promise.resolve(jvLoad(naam)).then(K => { if (!K?.g) return; const root = new T.Group(), B = {}, bones = K.h.map(([k, j, p]) => { const b = new T.Bone(), q = j < 0 ? [0, 0, 0] : K.h[j][2]; b.position.set(p[0] - q[0], p[1] - q[1], p[2] - q[2]); return B[k] = b; });
    K.h.forEach(([, j], i) => (j < 0 ? root : bones[j]).add(bones[i])); const s = new T.SkinnedMesh(K.g, mat()); s.castShadow = false; s.frustumCulled = false; root.add(s); root.updateMatrixWorld(true); s.bind(new T.Skeleton(bones, K.h.map(([, , p]) => new T.Matrix4().makeTranslation(-p[0], -p[1], -p[2]))), new T.Matrix4());
    if (o.purana) o.purana.forEach(q => { q.visible = false; }); g.add(root); g.B = B; g.s = s; g.K = K; o.taiyar?.(g, s); g.y0 = B.dhad.position.y; });
  sab.push(g); return g;
};
const m = (b, x = 0, y = 0, z = 0, k = .1) => { if (!b) return; const r = b.rotation; r.x += (x - r.x) * k; r.y += (y - r.y) * k; r.z += (z - r.z) * k; };
const NAP = { ghoda: [.42, 2.6, .62], gaay: [.3, 3.2, .5], bachhda: [.34, 4.6, .55], hathi: [.26, 1.9, .34], hiran: [.42, 4.4, .6], hirani: [.42, 4.8, .6], bhalu: [.3, 3.4, .45], bagh: [.36, 3.6, .5], lomdi: [.42, 5.6, .6], sambar: [.38, 3.6, .55], neelgai: [.36, 3.6, .55], tendua: [.36, 3.8, .5], nevla: [.4, 7, .5], oodbilav: [.36, 5.5, .5], gilhari: [.4, 9, .5], sahi: [.32, 5, .4], langur: [.4, 4.4, .55] }, PAKSHI = new Set('ullu kathfodwa koyal neelkanth kilkila baya'.split(' '));
const chal = (g, dt) => {
  const { B, naam } = g, t = g.t += dt, si = Math.sin, k = Math.min(1, dt * 7); g.mv += (g.sp - g.mv) * Math.min(1, dt * 4); g.khush = Math.max(0, g.khush - dt); const w = clamp(g.mv, 0, 1.6), kh = clamp(g.khush, 0, 1), N = NAP[naam];
  if (N) {
    g.ph += dt * g.mv * N[1]; const A = N[0] * Math.min(1, w * 1.1); [['AL', .25], ['AR', .75], ['PL', 0], ['PR', .5]].forEach(([l, f]) => { const a = g.ph + f * 6.283, c = Math.max(0, Math.cos(a)); m(B[l + '1'], -si(a) * A, 0, 0, k * 2); m(B[l + '2'], c * N[2] * Math.min(1, w), 0, 0, k * 2); m(B[l + '3'], c * N[2] * .5 * Math.min(1, w), 0, 0, k * 2); });
    B.dhad.position.y = g.y0 + Math.abs(si(g.ph)) * .018 * w; m(B.dhad, si(g.ph * 2) * .012 * w, 0, si(g.ph) * .02 * w, k);
    // खड़े-खड़े चरना, फिर सिर उठाकर देखना
    const ch = !kh && w < .1 && g.chare && si(t * .35 + g.ph) > -.1 ? g.chare : 0, d = si(t * .8 + g.ph) * .5 + .5;
    if (B.gardan) { m(B.gardan, ch * (.95 + si(t * 2.2) * .04) + si(g.ph * 2) * .05 * w - kh * .12, si(t * .37) * .22 * (1 - ch), 0, k * .35); m(B.sir, ch * .35 + (d * .08 - .04) - kh * .1 + si(t * 6) * .05 * kh, si(t * .6 + 1) * .18, si(t * 5) * .1 * kh, k * .5); }
    else m(B.sir, si(t * .9) * .05 - kh * .16, si(t * .5) * .1, 0, k * .4);
    const f = Math.pow(Math.max(0, si(t * 1.7 + g.ph)), 8); m(B.kaanL, 0, naam === 'hathi' ? -(si(t * 1.4) * .5 + .5) * .45 : f * .4, f * .35 * (naam === 'hathi' ? 0 : 1), k); m(B.kaanR, 0, naam === 'hathi' ? (si(t * 1.4) * .5 + .5) * .45 : -f * .4, -f * .35 * (naam === 'hathi' ? 0 : 1), k);
    m(B.poonch, .05 + w * .25, 0, si(t * 2.1) * .28, k); m(B.poonch2, 0, 0, si(t * 2.1 - .9) * .5, k);
    if (B.s1) for (let i = 1; i < 6; i++) m(B['s' + i], (i === 1 ? .02 : 0) + si(t * .8 + i * .55) * .1 - kh * [.95, .5, .3, .25, .3][i - 1], 0, si(t * .55 + i * .5) * .08, k * .5);
    return;
  }
  const f = Math.pow(Math.max(0, si(t * 1.9 + g.ph)), 10);
  if (naam === 'mor') { m(B.gardan, si(t * 1.1) * .08, si(t * .7) * .5, 0, k * .4); m(B.sir, si(t * 2.3) * .1, si(t * .9) * .3, 0, k); m(B.pankh, -.06 + si(t * .6) * .05, si(t * 1.3) * .06, si(t * (kh ? 26 : 1.1)) * (kh ? .012 : .02), kh ? 1 : k); m(B.AL, si(g.ph += dt * g.mv * 7) * .5 * w, 0, 0, k); m(B.AR, -si(g.ph) * .5 * w, 0, 0, k); }
  if (naam === 'saras') { m(B.gardan, si(t * .7) * .1 + (kh ? -.25 : 0), si(t * .4) * .35, 0, k * .4); m(B.sir, si(t * 1.3) * .1, si(t * .8) * .4, 0, k); const p = kh ? si(t * 9) * .5 + .7 : 0; m(B.pankhL, 0, 0, p, k * 2); m(B.pankhR, 0, 0, -p, k * 2); B.dhad.position.y = g.y0 + kh * Math.abs(si(t * 4.5)) * .25; }
  if (naam === 'titli') { const p = si(t * 15) * .8 + .35; B.pankhL.rotation.z = p; B.pankhR.rotation.z = -p; }
  if (PAKSHI.has(naam)) { const u = naam === 'ullu', th = naam === 'kathfodwa' && kh ? Math.max(0, si(t * 34)) * .7 : 0; m(B.gardan, si(t * 1.3) * .08 + th, u ? si(t * .55) * 1.1 : si(t * .9) * .5, 0, th ? 1 : k * .6); m(B.sir, si(t * 2.1) * .1 + (naam === 'koyal' ? -kh * .5 : 0), si(t * 1.4) * (u ? .5 : .35), 0, k); m(B.pankh, si(t * 2.6) * .12, 0, 0, k); const p = kh && !th ? si(t * 17) * .5 + .55 : f * .15; m(B.pankhL, 0, 0, p, k * 2); m(B.pankhR, 0, 0, -p, k * 2); }
  if (naam === 'jugnu' || naam === 'madhumakkhi') { const p = si(t * 55) * .7 + .4; B.pankhL.rotation.z = p; B.pankhR.rotation.z = -p; }
  if (naam === 'mendhak') { m(B.sir, si(t * 3) * .05 - kh * .15, 0, 0, k); const h = Math.max(0, si(t * (kh ? 6 : 1.1)) - .55) * (kh ? .35 : .1); B.dhad.position.y = g.y0 + h; const q = 1 + (kh ? si(t * 13) * .05 : si(t * 2) * .02); B.dhad.scale.set(q, 2 - q, q); }
  if (naam === 'ajgar') { const q = 1 + si(t * 1.2) * .018; B.dhad.scale.set(q, 1, q); B.dhad.rotation.y = si(t * .4) * .12; }
  if (naam === 'gharial') { m(B.sir, -kh * .3 + si(t * .7) * .04, si(t * .4) * .16, 0, k); m(B.poonch, 0, si(t * .9) * .18, 0, k); m(B.poonch2, 0, si(t * .9 - .8) * .3, 0, k); }
  if (naam === 'girgit') { m(B.sir, si(t * .8) * .1, si(t * .5) * .4, 0, k); m(B.poonch, si(t * .9) * .08, 0, 0, k); if (g.s) { const c = si(t * .5) * .5 + .5; g.s.material = g.gm ??= g.s.material.clone(); g.gm.color.setRGB(1 + c * .5, 1 - c * .25, 1 - c * .3); } }
  if (naam === 'makdi') { B.dhad.position.y = g.y0 + si(t * 1.4) * .03; B.dhad.rotation.y = si(t * .6) * .2; }
  if (naam === 'hans') { m(B.g1, si(t * .7) * .1, si(t * .4) * .25, 0, k * .4); m(B.g2, si(t * .9) * .12 + (si(t * .23 + g.ph) > .8 ? .5 : 0), 0, 0, k * .3); m(B.sir, si(t * 1.3) * .08, si(t * .8) * .4, 0, k); const p = kh ? si(t * 13) * .5 + .5 : f * .15; m(B.pankhL, 0, 0, p, k * 2); m(B.pankhR, 0, 0, -p, k * 2); }
  if (naam === 'khargosh') { m(B.sir, si(t * 1.6) * .08 - kh * .2, si(t * .8) * .4, 0, k); m(B.kaanL, f * .5, 0, si(t * .9) * .1, k); m(B.kaanR, f * .3, 0, -si(t * .9) * .1, k); const h = w > .05 ? Math.abs(si(g.ph += dt * 7)) : kh ? Math.abs(si(t * 9)) * .7 : 0; B.dhad.position.y = g.y0 + h * .14; B.dhad.rotation.x = -h * .25; }
  if (naam === 'tota') { m(B.sir, si(t * 2.7) * .14, si(t * 1.1) * .9, si(t * 1.7) * .2, k); const u = g.ude ? si(t * 24) * .9 + .6 : f * .3 + kh * .8; m(B.pankhL, 0, 0, u, g.ude ? 1 : k); m(B.pankhR, 0, 0, -u, g.ude ? 1 : k); }
  if (naam === 'bandar') { m(B.sir, si(t * .9) * .12, si(t * .6 + g.ph) * .7, si(t * 1.3) * .1, k * .6); const kj = si(t * .4 + g.ph) > .55; m(B.hathR, kj ? -1.5 + si(t * 14) * .12 : si(t) * .05, 0, kj ? .5 : 0, k); m(B.hathL, -kh * 2.2, 0, -kh * .5, k); m(B.poonch, 0, si(t * .8) * .25, 0, k); m(B.poonch2, 0, si(t * 1.1) * .5, 0, k); B.dhad.position.y = g.y0 + Math.abs(si(t * 8)) * .07 * kh; }
  if (naam === 'kachhua') { m(B.sir, si(t * .5) * .15, si(t * .4) * .4, 0, k); const a = si(g.ph += dt * (1 + g.mv * 9)) * .5; m(B.AL1, 0, a, 0, k); m(B.AR1, 0, a, 0, k); m(B.PL1, 0, -a, 0, k); m(B.PR1, 0, -a, 0, k); }
};
export const janwarTick = (dt, dikhe) => { for (const g of sab) if (g.B && g.visible) { const d = dikhe(g); if (g.s.visible !== d) g.s.visible = d; if (d) chal(g, dt); } };
