// वनवास एडवेंचर के 3D cartoon किरदार: चलना, दौड़ना, कूदना, बैठना, बोलना, पलक झपकाना, धनुष चलाना
import { T, clamp } from '../ramkatha/kit.js';
const maal = {}, si = Math.sin, co = Math.cos;
const rang = c => { const u = new Uint16Array(c.length); for (let i = 0; i < c.length; i++) u[i] = i % 4 === 3 ? 65535 : Math.pow(c[i] / 255, 2.2) * 65535; return u; };
export const binLoad = f => (maal[f] ??= (async () => {
  const r = await fetch(new URL(f, import.meta.url)); if (!r.ok) throw Error(f); const buf = await r.arrayBuffer(), jl = new Uint32Array(buf, 0, 1)[0], { nv, n: [na, nb], s, h } = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, jl))); let o = 4 + jl;
  const p = Float32Array.from(new Int16Array(buf, o, nv * 3), v => v / s); o += nv * 6 + (nv % 2) * 2; const cut = A => { const a = new A(buf, o, nv * 4); o += nv * 4; return a; }, n = cut(Int8Array), c = cut(Uint8Array), sx = cut(Uint8Array), sw = cut(Uint8Array);
  const g = new T.BufferGeometry(), at = (k, a, z, y) => g.setAttribute(k, new T.BufferAttribute(a, z, y)); at('position', p, 3); at('normal', n, 4, true); at('color', rang(c), 4, true); at('skinIndex', sx, 4); at('skinWeight', sw, 4, true); g.setIndex(new T.BufferAttribute(new Uint16Array(buf, o, na + nb), 1));
  const door = g.clone(); door.setDrawRange(na, nb); g.setDrawRange(0, na); return { g, door, h, m: new T.MeshLambertMaterial({ vertexColors: true }) };
})().catch(e => { delete maal[f]; throw e; }));
export const haddi = (K, par) => {
  const root = new T.Group(), B = {}, bones = K.h.map(([k, j, p]) => { const b = new T.Bone(), q = j < 0 ? [0, 0, 0] : K.h[j][2]; b.position.set(p[0] - q[0], p[1] - q[1], p[2] - q[2]); return B[k] = b; });
  K.h.forEach(([, j], i) => (j < 0 ? root : bones[j]).add(bones[i])); const s = new T.SkinnedMesh(K.g, K.m); s.castShadow = true; s.frustumCulled = false; root.add(s); root.updateMatrixWorld(true);
  s.bind(new T.Skeleton(bones, K.h.map(([, , p]) => new T.Matrix4().makeTranslation(-p[0], -p[1], -p[2]))), new T.Matrix4()); par.add(root); return { root, B, s };
};
const _e = new T.Euler(), _q = new T.Quaternion(), mud = (b, x, y, z, k) => b?.quaternion.slerp(_q.setFromEuler(_e.set(x, y, z)), k);

// धनुष: बाएँ हाथ में, डोरी खिंचती है
const LM = (c, o) => new T.MeshLambertMaterial({ color: c, ...o });
export const dhanush = () => {
  const g = new T.Group(), pts = []; for (let i = -10; i <= 10; i++) { const t = i / 10; pts.push(new T.Vector3(0, t * .62, .17 * (1 - t * t) - .06 * Math.pow(Math.abs(t), 6) + (Math.abs(t) > .9 ? .03 : 0))); }
  const m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 40, .017, 8), LM('#a8561c')); m.castShadow = true; g.add(m); for (const y of [-.62, -.3, 0, .3, .62]) { const b = new T.Mesh(new T.SphereGeometry(y ? .024 : .03, 10, 8), LM('#ffc53a')); b.scale.y = y ? .7 : 2.2; b.position.set(0, y, .17 * (1 - (y / .62) ** 2) + (Math.abs(y) > .6 ? -.03 : 0)); g.add(b); }
  const lg = new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array(9), 3)), l = new T.Line(lg, new T.LineBasicMaterial({ color: '#fff3d0' })); l.frustumCulled = false; g.add(l); g.khich = v => { const p = lg.attributes.position; p.setXYZ(0, 0, .62, -.03); p.setXYZ(1, 0, 0, -.03 - v * .42); p.setXYZ(2, 0, -.62, -.03); p.needsUpdate = true; }; g.khich(0); return g;
};
export const teerMesh = () => { const g = new T.Group(), a = (geo, c, z) => { const m = new T.Mesh(geo, LM(c)); m.position.z = z; g.add(m); return m; }; a(new T.CylinderGeometry(.011, .011, .8, 6).rotateX(1.5708), '#c99a5a', 0); a(new T.ConeGeometry(.03, .1, 6).rotateX(1.5708), '#ffd35c', .44); for (const r of [0, 1.5708]) a(new T.BoxGeometry(.075, .006, .14), '#e2452c', -.36).rotation.z = r; return g; };

// naam: ram, sita, lakshman, rishi, kevat, shabari, hanuman
export const kirdar = async (naam, o = {}) => {
  const K = await binLoad('k/kd-' + naam + '.bin'), g = new T.Group(), { root, B, s } = haddi(K, g); if (o.s) root.scale.setScalar(o.s);
  Object.assign(g, { naam, B, s, K, root, hy: B.hips.position.y, naari: naam === 'sita' || naam === 'shabari' || naam === 'rishi', t: Math.random() * 9, ph: 0, mv: 0, air: 0, pose: o.pose || '', bol: 0, palak: 2, khich: 0, dekh: 0, pal: 0 });
  if (naam === 'ram' || naam === 'lakshman') { const d = dhanush(); d.position.set(.012, -.085, .02); d.rotation.set(1.42, 0, 0); B.hathL.add(d); g.dhanush = d; }
  if (naam === 'hanuman') { const q = new T.Group(), a = (geo, c, y) => { const m = new T.Mesh(geo, new T.MeshStandardMaterial({ color: c, metalness: .5, roughness: .35 })); m.position.y = y; m.castShadow = true; q.add(m); }; a(new T.CylinderGeometry(.018, .022, .7, 10), '#e0a63c', .1); a(new T.SphereGeometry(.13, 20, 14), '#ffc53a', .56); a(new T.ConeGeometry(.04, .1, 10), '#ffe08a', .72); a(new T.TorusGeometry(.1, .014, 8, 24).rotateX(1.57), '#c3281c', .56); q.rotation.set(-2.6, 0, .1); q.position.set(0, -.09, .02); B.hathR.add(q); }
  return g;
};
export const kdTick = (g, dt, speed = 0) => {
  const B = g.B, k = Math.min(1, dt * 12), t = g.t += dt, bt = g.pose === 'baith'; g.mv += ((bt ? 0 : speed) - g.mv) * Math.min(1, dt * 9);
  const v = g.mv, w = clamp(v / 1.7, 0, 1), r = clamp((v - 2.8) / 3, 0, 1), N = g.naari ? .55 : 1, po = g.pose; if (v > .05) g.ph += dt * (4.8 + v * 1.25); else g.ph = 0;
  const a = g.ph, sth = (.4 + .42 * r) * w * N, kn = (.6 + .85 * r) * w * N;
  ['L', 'R'].forEach((c, i) => {
    const q = a + i * Math.PI, s = i ? -1 : 1; let th = -sth * si(q) - sth * .15, sh = kn * Math.pow(clamp(co(q + .35), 0, 1), 1.5) + .06 * w, tz = 0;
    if (g.air) { th = i ? .15 : -.8 * N; sh = i ? .7 * N : 1 * N; } if (bt && !g.naari) { th = -1.5; sh = 2.35; tz = s * .72; }
    mud(B['thigh' + c], th, 0, tz, k); mud(B['shin' + c], sh, 0, 0, k); mud(B['foot' + c], g.air ? .35 : bt ? .5 : clamp(-(th + sh) * .5, -.4, .45) * w, 0, 0, k);
    let U = [(.32 + .5 * r) * w * si(q) + .04, 0, s * (.02 + .02 * si(t * 1.6) + .1 * r)], F = -(.14 + (.15 + 1.1 * r) * w), H = 0, HY = 0;
    if (g.air) { U = [-.6, 0, s * .75]; F = -.5; }
    if (bt) { U = [-.42, 0, s * .16]; F = -.85; }
    if (po === 'bol' && (s < 0 || !g.dhanush)) { U = [-.52 + si(t * 2.5 + i) * .16, 0, s * .16]; F = -1.2 + si(t * 3.3 + i * 2) * .28; HY = s * .7; }
    if (po === 'namaste') { U = [-.72, -s * .62, -s * .02]; F = -1.62; HY = s * .3; H = .1; }
    if (po === 'ashish' && s < 0) { U = [-1.05, 0, -.12]; F = -1.25; HY = -1.3; }
    if (po === 'ishara' && s < 0) { U = [-1.45, 0, .1]; F = -.12; }
    if (po === 'uthao') { U = [-.95, 0, -s * .06]; F = -.35; }
    if (po === 'khushi') { U = [-2.6 + si(t * 9 + i) * .16, 0, s * .32]; F = -.35; }
    if (po === 'teer') { U = s > 0 ? [-1.53, .1, .1] : [-1.35 - .05 * g.khich, 0, -.35 - g.khich * .55]; F = s > 0 ? -.03 : -1.1 - g.khich * .85; }
    if (po === 'chappu') { const z = si(t * 2.6); U = [-.8 + z * .38, 0, s * .08]; F = -.85 - z * .35; }
    if (po === 'thok') { U = s < 0 ? [-1.5 + si(t * 11) * .7, 0, 0] : [-.7, 0, 0]; F = -.8; }
    mud(B['uarm' + c], U[0], U[1], U[2], k); mud(B['farm' + c], F, 0, 0, k); mud(B['hath' + c], H, HY, 0, k);
  });
  const jhuk = po === 'uthao' ? .55 : po === 'namaste' ? .12 : po === 'thok' ? .35 : 0; mud(B.hips, (.03 + .13 * r) * w + jhuk * .4, (po === 'teer' ? -.0 : .07 * w * si(a)), .025 * w * co(a), k); mud(B.spine, (.02 + .05 * r) * w + .014 * si(t * 1.6) + jhuk, -.13 * w * si(a) + (po === 'chappu' ? si(t * 2.6) * .15 : 0), -.03 * w * co(a), k);
  const gd = clamp(g.dekh, -.9, .9) * .75; mud(B.head, (po === 'namaste' ? .2 : g.bol ? .05 * si(t * 3.1) : -.03 - .08 * r * w) - jhuk * .5, gd + (w > .2 ? .04 * si(a) : g.dekh ? 0 : si(t * .5) * .14), g.bol ? .045 * si(t * 1.9) : 0, Math.min(1, dt * 6));
  B.hips.position.y = g.hy - (bt ? (g.naari ? .42 : .66) : 0) - (.012 + .03 * r) * w - (.013 + .03 * r) * w * co(2 * a) + (po === 'khushi' ? Math.abs(si(t * 7)) * .09 : 0);
  if (bt && g.naari) B.hips.position.y = g.hy - .02;
  // पलक और होंठ
  g.palak -= dt; if (g.palak < -.13) g.palak = 1.6 + Math.random() * 3.2; const bl = g.palak < 0 ? .1 : 1; B.palak.scale.y += (bl - B.palak.scale.y) * Math.min(1, dt * 38);
  const mo = g.bol ? .75 + .85 * Math.abs(si(t * 9.5) * si(t * 5.3 + 1)) : .5; B.muh.scale.y += (mo * (g.bol ? 1.5 : 1) - B.muh.scale.y) * Math.min(1, dt * 22);
  if (g.dhanush) { const T0 = po === 'teer'; g.dhanush.rotation.x += ((T0 ? 1.53 : 1.42) - g.dhanush.rotation.x) * k; g.dhanush.khich(T0 ? g.khich : 0); }
};
