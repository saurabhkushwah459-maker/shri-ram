// फोटो से बने असली दिखने वाले किरदार। नए वालों का चेहरा और उँगलियाँ MakeHuman के शरीर से हैं।
// एक ही ढाँचा: चलना, दौड़ना, कूदना, बैठना, प्रणाम, आशीर्वाद
import { T, clamp } from './kit.js';

const V = (x, y, z) => new T.Vector3(x, y, z), DEG = Math.PI / 180, maal = {}, NAP = { divya: 1, bachcha: 1.5 }, NAAP = n => NAP[n.split('~')[0]] || (maal[n]?.haath ? 1.07 : 1), UTAR = [0, .74, .42];

// file उतारना: न उतरे तो false, तब पुराना किरदार ही चलता रहेगा
export const murtiLoad = naam => (maal[naam] ??= (async () => {
  try {
    const get = async (f, k) => { const r = await fetch(f); if (!r.ok) throw 0; return r[k](); };
    const [bin, blob] = await Promise.all([get(naam.split('~')[0] + '.bin', 'arrayBuffer'), get(naam.split('~').at(-1) + '.jpg', 'blob')]);
    const jl = new Uint32Array(bin, 0, 1)[0], { nv, n: [nl, nu, nd], d: door, h, u: seatY, p: hp, e: aankh } = JSON.parse(new TextDecoder().decode(new Uint8Array(bin, 4, jl))); let o = 4 + jl; const cut = (A, n) => { const a = new A(bin, o, n); o += a.byteLength; return a; };
    const p = Float32Array.from(cut(Int16Array, nv * 3), v => v / 8192), uv = cut(Uint16Array, nv * 2), n = cut(Int8Array, nv * 3), si = cut(Uint8Array, nv * 4), sw = cut(Uint8Array, nv * 4); o += o % 2;
    // तीन की जगह चार byte, ताकि हर phone का GPU सीधे पढ़ ले
    const n4 = new Int8Array(nv * 4); for (let i = 0; i < nv; i++) { n4[i * 4] = n[i * 3]; n4[i * 4 + 1] = n[i * 3 + 1]; n4[i * 4 + 2] = n[i * 3 + 2]; }
    const g = new T.BufferGeometry(), at = (k, a, s, z) => g.setAttribute(k, new T.BufferAttribute(a, s, z));
    at('position', p, 3); at('normal', n4, 4, true); at('uv', uv, 2, true); at('skinIndex', si, 4); at('skinWeight', sw, 4, true); g.setIndex(new T.BufferAttribute(cut(Uint16Array, nl + nu + nd + (door ? door[0] + door[1] + door[2] : 0)), 1));
    // क्रम: पालथी, ऊपर का शरीर, नीचे का शरीर। खड़े में पालथी छिपी, पालथी में नीचे का शरीर छिपा
    const b = g.clone(); b.setDrawRange(0, nl + nu); g.setDrawRange(nl, nu + nd);
    // दूर खड़े लोगों के लिए हल्का रूप, ताकि phone पर game न अटके
    let g2, b2; if (door) { const q = nl + nu + nd; g2 = g.clone(); b2 = g.clone(); b2.setDrawRange(q, door[0] + door[1]); g2.setDrawRange(q + door[0], door[1] + door[2]); }
    const u = URL.createObjectURL(blob), im = new Image(); im.src = u; await im.decode(); URL.revokeObjectURL(u);
    const t = new T.Texture(im); t.colorSpace = T.SRGBColorSpace; t.flipY = false; t.anisotropy = 4; t.needsUpdate = true;
    return maal[naam] = { g, b, g2, b2, h, u: seatY, e: aankh, haath: !!hp, jod: hp ? jod2(h, p, si, sw, hp) : jod(h, p, si, sw), m: new T.MeshLambertMaterial({ map: t, side: T.DoubleSide }) };
  } catch { maal[naam] = null; return null; }
})());
export const murtiHai = naam => !!maal[naam]?.g;

// प्रणाम: हथेलियाँ सीने के ठीक सामने, कोहनियाँ थोड़ी बाहर। नाप किरदार के अपने शरीर से
const jod = (h, p, si, sw) => {
  const at = k => V(...h.find(q => q[0] === k)[2]), id = k => h.findIndex(q => q[0] === k), Sy = at('uarmR').y, ty = Sy - .07; let chz = 0;
  const main = i => { let m = 0; for (let k = 1; k < 4; k++) if (sw[i * 4 + k] > sw[i * 4 + m]) m = k; return si[i * 4 + m]; }, sp = id('spine');
  for (let i = 0; i < p.length / 3; i++) if (Math.abs(p[i * 3 + 1] - ty) < .08 && Math.abs(p[i * 3]) < .1 && main(i) === sp) chz = Math.max(chz, p[i * 3 + 2]);
  return ['R', 'L'].map((c, j) => {
    const s = j ? 1 : -1, S = at('uarm' + c), E = at('farm' + c), f = id('farm' + c); let my = 9; for (let i = 0; i < p.length / 3; i++) if (main(i) === f) my = Math.min(my, p[i * 3 + 1]);
    const H = V(0, 0, 0); let nn = 0; for (let i = 0; i < p.length / 3; i++) if (main(i) === f && p[i * 3 + 1] < my + .07) { H.x += p[i * 3]; H.y += p[i * 3 + 1]; H.z += p[i * 3 + 2]; nn++; } H.divideScalar(nn);
    const u0 = E.clone().sub(S), v0 = H.clone().sub(E), L1 = u0.length(), L2 = v0.length(), to = V(s * .012, ty, chz + .075), d = to.clone().sub(S), D = Math.min(d.length(), L1 + L2 - .005); d.normalize();
    const c1 = (L1 * L1 - L2 * L2 + D * D) / (2 * D), q = Math.sqrt(Math.max(0, L1 * L1 - c1 * c1)), pole = V(s * .55, -1, -.15); pole.addScaledVector(d, -pole.dot(d)).normalize();
    const u = d.clone().multiplyScalar(c1).addScaledVector(pole, q).normalize(), v = to.sub(S).addScaledVector(u, -L1).normalize(), A = new T.Quaternion().setFromUnitVectors(u0.normalize(), u);
    return [A, new T.Quaternion().setFromUnitVectors(v0.normalize(), v.applyQuaternion(A.clone().invert()))];
  });
};

// उँगलियों वाले किरदार: कलाई अलग मुड़ती है, इसलिए दोनों हथेलियाँ सच में जुड़ती हैं और उँगलियाँ ऊपर रहती हैं
const jod2 = (h, p, si, sw, hp) => {
  const at = k => V(...h.find(q => q[0] === k)[2]), id = k => h.findIndex(q => q[0] === k), Sy = at('uarmR').y, ty = Sy - .1; let chz = 0; const sp = id('spine');
  for (let i = 0; i < p.length / 3; i++) if (Math.abs(p[i * 3 + 1] - ty) < .1 && Math.abs(p[i * 3]) < .1 && si[i * 4] === sp && sw[i * 4] > 200) chz = Math.max(chz, p[i * 3 + 2]);
  const base = (d, n) => { const x = d.clone().normalize(), z = n.clone().addScaledVector(x, -n.dot(x)).normalize(); return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x, new T.Vector3().crossVectors(z, x), z)); };
  return ['R', 'L'].map((c, j) => {
    const s = j ? 1 : -1, S = at('uarm' + c), E = at('farm' + c), H = at('hath' + c), u0 = E.clone().sub(S), v0 = H.clone().sub(E), L1 = u0.length(), L2 = v0.length(), to = V(s * .021, ty - .06, chz + .085), d = to.clone().sub(S), D = Math.min(d.length(), L1 + L2 - .005); d.normalize();
    const c1 = (L1 * L1 - L2 * L2 + D * D) / (2 * D), q = Math.sqrt(Math.max(0, L1 * L1 - c1 * c1)), pole = V(s * .62, -1, -.15); pole.addScaledVector(d, -pole.dot(d)).normalize();
    const u = d.clone().multiplyScalar(c1).addScaledVector(pole, q).normalize(), v = to.sub(S).addScaledVector(u, -L1).normalize(), A = new T.Quaternion().setFromUnitVectors(u0.normalize(), u), B = new T.Quaternion().setFromUnitVectors(v0.normalize(), v.applyQuaternion(A.clone().invert()));
    const Q = base(V(0, .94, .34), V(-s, 0, 0)).multiply(base(V(...hp[c][0]), V(...hp[c][1])).invert());
    return [A, B, A.clone().multiply(B).invert().multiply(Q)];
  });
};

// baith: 0 खड़े, 1 पालथी, 2 सिंहासन
export const murti = (naam, baith = 0) => {
  const K = maal[naam], g = new T.Group(), root = new T.Group(), B = {}, bones = K.h.map(([k, j, p]) => { const b = new T.Bone(), q = j < 0 ? [0, 0, 0] : K.h[j][2]; b.position.set(p[0] - q[0], p[1] - q[1], p[2] - q[2]); return B[k] = b; });
  K.h.forEach(([, j], i) => (j < 0 ? root : bones[j]).add(bones[i]));
  const s = new T.SkinnedMesh(baith === 1 ? K.b : K.g, K.m); s.castShadow = s.receiveShadow = true; s.frustumCulled = false; root.add(s); root.updateMatrixWorld(true);
  s.bind(new T.Skeleton(bones, K.h.map(([, , p]) => new T.Matrix4().makeTranslation(-p[0], -p[1], -p[2]))), new T.Matrix4());
  const nap = NAAP(naam), utar = baith === 1 && K.u ? K.u * nap : UTAR[baith]; root.scale.setScalar(nap); root.position.y = -utar; s.pas = 1; g.add(root);
  return Object.assign(g, { B, hip: B.hips.position.clone(), jod: K.jod, baith, pose: '', mv: 0, air: 0, ph: 0, t: Math.random() * 6, o: {}, chalo, haath: K.haath, H: K.h, naari: K.haath && !K.u, mukh: K.e ? K.e * nap - utar : 0, door: v => { if (!K.g2 || s.pas === !v) return; s.pas = !v; s.geometry = v ? (baith === 1 ? K.b2 : K.g2) : (baith === 1 ? K.b : K.g); } });
};
// गेम में पहले से खड़े इंसान को नया रूप देना: उसकी जगह, pose और हाथ की चीज़ें वही रहती हैं
// आँखों की ऊँचाई: बातचीत का camera इसी पर टिकता है
export const aankhY = o => o.naya?.mukh || 1.64 - (o.sit || 0);
export const pehno = (p, naam) => { if (!p || p.naya || !murtiHai(naam)) return; for (const c of p.children) if (c !== p.patra) c.visible = false; p.naya = murti(naam, p.o.seat || 0); p.add(p.naya); if (p.o.spear) bhala(p.naya); p.o.saj?.(p.naya); };
// सैनिक का भाला: ज़मीन पर टिका, दाएँ हाथ की मुट्ठी में
const bhala = g => { const b = new T.Group(), m = (geo, c, y, me) => { const x = new T.Mesh(geo, new T.MeshStandardMaterial({ color: c, metalness: me, roughness: .5 })); x.position.y = y; x.castShadow = true; b.add(x); }; m(new T.CylinderGeometry(.015, .017, 2.1, 7), '#6b3a16', 1.05, 0); m(new T.ConeGeometry(.042, .27, 4).scale(1, 1, .4), '#dfe3e8', 2.22, .5); m(new T.SphereGeometry(.03, 8, 6), '#f0b23a', 2.09, .6); g.add(b); g.bhala = b; };

const _w = new T.Vector3(), _e = new T.Euler(), _q = new T.Quaternion(), mud = (b, x, y, z, k) => b?.quaternion.slerp(_q.setFromEuler(_e.set(x, y, z)), k);
// हर frame
function chalo(g, dt, speed) {
  const B = g.B, k = Math.min(1, dt * 12), si = Math.sin, bt = g.baith; g.t += dt; g.mv += ((bt ? 0 : speed) - g.mv) * Math.min(1, dt * 9);
  const v = g.mv, w = clamp(v / 1.6, 0, 1), r = clamp((v - 2.6) / 3.4, 0, 1), t = g.t; if (v > .05) g.ph += dt * (4.6 + v * 1.08); else g.ph = 0;
  const sk = g.naari ? .5 : 1, sth = (20 + 17 * r) * w * sk, kn = (34 + 40 * r) * w * sk;
  ['L', 'R'].forEach((c, i) => {
    const a = g.ph + i * Math.PI, s = i ? -1 : 1; let th = -sth * si(a) - sth * .16, sh = kn * Math.pow(clamp(Math.cos(a + .35), 0, 1), 1.5) + 4 * w;
    if (g.air) { th = i ? 8 : -38; sh = i ? 34 : 48; } if (bt === 2) { th = -80; sh = 78; }
    mud(B['thigh' + c], th * DEG, 0, 0, k); mud(B['shin' + c], sh * DEG, 0, 0, k); mud(B['foot' + c], (g.air ? 16 : bt ? 0 : clamp(-(th + sh) * .55, -22, 22) * w) * DEG, 0, 0, k);
    const A = (17 + 20 * r) * w * si(a), el = -(5 + (6 + 40 * r) * w) + (6 + 10 * r) * w * Math.min(0, si(a)); let U = [A * DEG, 0, s * (1.5 + si(t * 1.7) * .5) * DEG], F = el * DEG;
    if (g.air) { U = [-25 * DEG, 0, s * 14 * DEG]; F = -30 * DEG; }
    if (g.pose === 'namaste') { const [q1, q2, q3] = g.jod[i ? 0 : 1]; if (q3) { B['hath' + c].quaternion.slerp(q3, Math.min(1, dt * 8)); mud(B['ung' + c], 0, 0, 0, k); mud(B['por' + c], 0, 0, 0, k); } B['uarm' + c].quaternion.slerp(q1, Math.min(1, dt * 8)); B['farm' + c].quaternion.slerp(q2, Math.min(1, dt * 8)); return; }
    const bh = g.bhala && s < 0 && g.pose === 'spear'; if (bt) { U = [-.3, 0, s * .07]; F = -.78; if (g.haath && bt === 1) { U = [-.36, 0, -s * .17]; F = -.62; } }
    if (g.pose === 'reach') { U = [-1.25, 0, -s * .06]; F = -.25; }
    else if (g.pose === 'talk' && s > 0) { U = [-.5 + si(t * 2.6) * .15, 0, s * .1]; F = -1.15 + si(t * 3.1) * .2; }
    else if (g.pose === 'bless' && s < 0) { U = [-1.15, 0, 0]; F = -1.1; }
    else if (g.pose === 'patra') { U = [-.62, 0, -s * .12]; F = -.95; }
    else if (g.pose === 'wave' && s < 0) { U = [-.4, 0, -1.9 - si(t * 7) * .25]; F = -.5; }
    else if (g.pose === 'godi') { U = [-.36, 0, -s * .16]; F = -1.72; }
    else if (g.pose === 'nach') { const q = si(t * 5.2 + (s > 0 ? 0 : 1.6)); U = [-2.35 + q * .28, 0, s * (.42 + q * .12)]; F = -.75 - q * .3; }
    else if (g.pose === 'dhol') { U = [-.42, 0, s * .22]; F = -1.02 + si(t * 10.4 + (s > 0 ? 0 : 3.14)) * .3; }
    else if (g.pose === 'shehnai') { U = [-.72, 0, -s * .24]; F = -1.75 + si(t * 3 + s) * .03; }
    else if (g.pose === 'phenk') { U = [-1.55 - Math.max(0, si(t * 7)) * 1.05, 0, s * .12]; F = -.55; }
    else if (g.pose === 'dhanush') { U = s > 0 ? [-1.5, 0, .12] : [-1.42, -.5, -.35]; F = s > 0 ? -.06 : -1.9; }
    else if (g.pose === 'dar') { U = [-2.2 + si(t * 9 + s) * .12, 0, -s * .3]; F = -1.5; }
    else if (g.pose === 'hamla') { const q = (t * .55 + (s > 0 ? .5 : 0)) % 1; U = [-2.7 + Math.max(0, q - .6) * 5, 0, s * .3]; F = -.5; }
    if (g.danda && s < 0 && g.pose !== 'bless') { U = [-.42, 0, -.16]; F = -1.02; }
    if (bh) { U = [-.42, 0, -.16]; F = -1.02; }
    // उँगलियाँ: आराम में ढीली, दौड़ते समय मुट्ठी, आशीर्वाद में सीधी
    if (g.haath) { const m = bh ? 1.25 : g.pose === 'bless' && s < 0 || g.pose === 'wave' && s < 0 ? .04 : g.pose === 'reach' || g.pose === 'patra' || g.pose === 'godi' ? .3 : g.pose === 'dhol' || g.pose === 'shehnai' ? .9 : .22 + .62 * r + .1 * w; mud(B['ung' + c], 0, 0, -s * m, k); mud(B['por' + c], 0, 0, -s * m * 1.15, k); const up = g.pose === 'bless' && s < 0; mud(B['hath' + c], up ? -.35 : 0, up ? -1.35 : g.pose === 'patra' || g.pose === 'godi' ? s * 1.1 : bt && (g.pose === 'lap' || !g.pose) ? s * 1.35 : 0, 0, k); }
    mud(B['uarm' + c], ...U, k); mud(B['farm' + c], F, 0, 0, k);
  });
  const dnd = g.bhala || g.danda; if (dnd) { const h = B.hathR.getWorldPosition(_w); g.worldToLocal(h); dnd.position.set(h.x + .01, 0, h.z + .055); }
  const a = g.ph, nm = g.pose === 'namaste', bol = g.pose === 'talk'; mud(B.hips, (2 + 8 * r) * w * DEG, 4 * w * si(a) * DEG, 1.4 * w * Math.cos(a) * DEG, k); mud(B.spine, ((1 + 3 * r) * w + (nm ? 5 : .8 * si(t * 1.7))) * DEG, -7 * w * si(a) * DEG, -1.6 * w * Math.cos(a) * DEG, k);
  mud(B.head, (nm ? 12 : bol ? 3 * si(t * 3) : -(2 + 6 * r) * w) * DEG, (w > .2 ? 3 * si(a) : si(t * .5) * (bol ? 4 : 9)) * DEG, 0, Math.min(1, dt * 7)); mud(B.bag, 5 * w * si(2 * a + .6) * DEG, 0, 2 * w * si(a) * DEG, k);
  if (g.pose === 'nach') { const q = si(t * 5.2); mud(B.hips, 0, si(t * 2.6) * .22, q * .09, k); mud(B.spine, .03, 0, -q * .12, k); ['L', 'R'].forEach((c, i) => { const l = Math.max(0, i ? q : -q) * (g.naari ? .45 : 1); mud(B['thigh' + c], -.5 * l, 0, 0, k); mud(B['shin' + c], .85 * l, 0, 0, k); }); }
  B.hips.position.y = (g.pose === 'nach' ? Math.abs(si(t * 5.2)) * .035 : 0) + g.hip.y - (.012 + .02 * r) * w - (.011 + .016 * r) * w * Math.cos(2 * a);
}
