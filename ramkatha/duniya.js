// लेवल 4 से आगे की दुनिया: नए किरदारों का साज, फूल और चिनगारी, गुरुकुल, सरयू का रास्ता और ताड़का वन
import { T, M, Build, part, box, cyl, ball, ring, rock, lathe, onion, plane, rnd, pick, smooth, clamp } from './kit.js';
import { person } from './people.js';
import { walls, C, tree, jhaad, mala, deep, kalash } from './ayodhya.js';
import { janwar } from './janwar.js';

export const VAN = 800;
export const wall = (x, z, w, d, h = 3) => { const q = [VAN + x - w / 2, z - d / 2, VAN + x + w / 2, z + d / 2, h]; walls.push(q); return q; };
export const hatao = q => { const i = walls.indexOf(q); if (i >= 0) walls.splice(i, 1); };
const GAINDA = ['#ff8a1c', '#ffcf3a'];

// ---------- किरदारों का साज: मुकुट, तरकश, धनुष, सींग ----------
const oopar = (g, k) => { const h = g.H.find(q => q[0] === k); return h ? h[2] : [0, 1.5, 0]; };
const sirPar = (g, o) => { const p = oopar(g, 'head'); let y = 0; const P = g.children[0].children.find(q => q.isSkinnedMesh).geometry.attributes.position; for (let i = 0; i < P.count; i++) y = Math.max(y, P.getY(i)); o.position.y = y - p[1]; g.B.head.add(o); return y - p[1]; };
export const mukut = (rang = '#c3141c', s = 1, o = {}) => part(b => {
  b.add('gold', lathe([[.92, 0], [1, .05], [.97, .16], [1.02, .3], [.9, .3], [.88, 0]], 20), C.gold, [0, -.02, 0], [.088 * s, .15 * s, .1 * s]);
  for (let i = 0; i < 9; i++) { const a = (i - 4) * .5, h = i === 4 ? .13 : .095 - Math.abs(i - 4) * .011; b.add('gold', cyl(.05, 5), '#ffd35c', [Math.sin(a) * .087 * s, .02 * s, Math.cos(a) * .098 * s], [.021 * s, h * s, .012 * s], [-.1 * Math.cos(a), 0, .1 * Math.sin(a)]); b.add('paint', ball(6, 5), i === 4 ? rang : '#fff6e2', [Math.sin(a) * .091 * s, .012 * s, Math.cos(a) * .103 * s], (i === 4 ? .017 : .009) * s); }
  void o;
});
export const tarkash = () => part(b => { b.at([.03, .02, -.135], 0, 1, () => { b.add('paint', cyl(1.15, 10), '#8a3a1c', [.08, -.22, 0], [.052, .44, .052], [0, 0, .42]); b.add('gold', ring(.16, 12), C.gold, [-.085, .16, 0], [.062, .06, .062], [0, 0, .42]); for (let i = 0; i < 5; i++) { b.add('paint', cyl(1, 4), '#e9d3a0', [-.08 + (i % 3) * .018, .12, (i - 2) * .014], [.005, .25, .005], [0, 0, .42]); b.add('cloth', box(), i % 2 ? '#e8364f' : '#fff1dc', [-.165 + (i % 3) * .018, .31, (i - 2) * .014], [.03, .07, .004], [0, i, .42]); } }); });
export const dhanushG = (s = 1) => { const pts = []; for (let i = 0; i <= 20; i++) { const t = i / 20 * 2 - 1; pts.push(new T.Vector3(0, t * .62 * s, (.2 - .26 * t * t + (Math.abs(t) > .86 ? (Math.abs(t) - .86) * .5 : 0)) * s)); }
  const g = new T.Group(), m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 26, .014 * s, 6), new T.MeshStandardMaterial({ color: '#a8521c', metalness: .25, roughness: .45 })); g.add(m); g.add(part(b => { for (const y of [-.6, .6]) b.add('gold', ball(8, 6), C.gold, [0, y * s, -.03 * s], .026 * s); b.add('gold', cyl(1, 8), C.gold, [0, -.09 * s, .2 * s], [.021 * s, .18 * s, .021 * s]); for (const y of [-.34, .34]) b.add('gold', ring(.3, 8), C.gold, [0, y * s, .118 * s], [.018 * s, .02 * s, .018 * s]); }));
  const dg = new T.BufferGeometry(); dg.setAttribute('position', new T.Float32BufferAttribute([0, .6 * s, -.03 * s, 0, 0, -.03 * s, 0, -.6 * s, -.03 * s], 3)); const d = new T.Line(dg, new T.LineBasicMaterial({ color: '#fff3d8' })); g.add(d); g.dori = k => { dg.attributes.position.setZ(1, (-.03 - k * .36) * s); dg.attributes.position.needsUpdate = true; }; return g; };
export const teerG = (s = 1) => part(b => { b.add('paint', cyl(1, 5), '#e2bd7c', [0, 0, 0], [.009 * s, .95 * s, .009 * s], [1.5708, 0, 0]); b.add('gold', cyl(0, 4), '#fff0c0', [0, 0, .93 * s], [.026 * s, .12 * s, .026 * s], [1.5708, 0, 0]); for (let i = 0; i < 3; i++) b.add('cloth', box(), i ? '#fff1dc' : '#e8364f', [0, 0, .02 * s], [.005 * s, .045 * s, .15 * s], [0, 0, i * 2.094]); });
// s: कौन सा साज
export const SAJ = {
  mukut: (r, s) => g => { sirPar(g, new T.Group()); const p = oopar(g, 'head'), m = mukut(r, s); m.position.y = g.saj0 = sirY(g) - p[1] - .06 * s; m.position.z = .008; m.scale.set(1.16, 1.12, 1.14); g.B.head.add(m); },
  veer: (r, s) => g => { SAJ.mukut(r, s)(g); const t = tarkash(); t.position.y = .12; g.B.spine.add(t); },
  danda: g => { const h = part(b => { b.add('paint', cyl(.8, 7), '#7a4a22', [0, 0, 0], [.02, 1.75, .02]); b.add('gold', ring(.2, 9), C.gold, [0, 1.5, 0], [.026, .04, .026]); }); h.position.set(-.34, 0, .3); g.add(h); g.danda = h; }
};
const sirY = g => { let y = 0; const P = g.children[0].children.find(q => q.isSkinnedMesh).geometry.attributes.position; for (let i = 0; i < P.count; i++) y = Math.max(y, P.getY(i)); return y; };
const seeng = (b, s = 1, c = '#e8dcc0') => { for (const q of [-1, 1]) for (let i = 0; i < 6; i++) { const a = i * .3; b.add('paint', cyl(.82, 7), i > 3 ? '#2a1a14' : c, [q * (.07 + Math.sin(a) * .13) * s, (.0 + (1 - Math.cos(a)) * .24 + i * .012) * s, -.01 * s], [(.032 - i * .0045) * s, .062 * s, (.032 - i * .0045) * s], [0, 0, -q * (.95 - i * .22)]); } };
export const daitya = (bada) => g => {
  const y = sirY(g) - oopar(g, 'head')[1], h = part(b => { b.at([0, y - .05, .015], 0, 1, () => seeng(b, bada ? 1.35 : 1));
    for (const s of [-1, 1]) { b.add('glow', ball(8, 6), '#ff3a1c', [s * .032, y - .118, .094], [.014, .01, .01]); b.add('paint', cyl(0, 5), '#fff4dc', [s * .022, y - .197, .098], [.0065, .04, .0065], [.2, 0, 0]); }
    if (bada) for (let i = 0; i < 34; i++) { const a = 1.1 + (i / 34) * 4.1, l = .22 + (i * .618 % 1) * .26; b.add('paint', cyl(.1, 4), i % 3 ? '#1a0f12' : '#3a1218', [Math.sin(a) * .085, y - .07 - (i % 4) * .03, Math.cos(a) * .085], [.026, l * 1.25, .026], [Math.cos(a) * 2.45, 0, -Math.sin(a) * 2.45]); } });
  g.B.head.add(h);
  if (bada) { const m = part(b => { for (let i = 0; i < 9; i++) { const a = (i - 4) * .3; b.add('paint', ball(8, 6), '#efe4cc', [Math.sin(a) * .16, .02 - Math.cos(a) * .1, .11 + Math.cos(a) * .035], [.026, .031, .026]); for (const s of [-1, 1]) b.add('paint', ball(5, 4), '#1a0a08', [Math.sin(a) * .16 + s * .009, .025 - Math.cos(a) * .1, .134 + Math.cos(a) * .035], .006); } }); m.position.y = .14; g.B.spine.add(m); for (const c of ['L', 'R']) { const H = g.B['ung' + c]; if (H) H.add(part(b => { for (let i = 0; i < 4; i++) b.add('paint', cyl(0, 4), '#efe4cc', [(i - 1.5) * .017, -.07, .01], [.007, .06, .007], [2.9, 0, 0]); })); } }
};
export const LOG = {
  bram: { roop: 'bachcha~b-ram', child: 1, skin: '#5f96dc', dhoti: '#f4b61e', saj: SAJ.mukut('#c3141c', .96) }, bbharat: { roop: 'bachcha~b-bharat', child: 1, skin: '#6fa0dc', dhoti: '#2f9a5c', saj: SAJ.mukut('#1f8a5a', .96) }, blakshman: { roop: 'bachcha~b-lakshman', child: 1, skin: '#d09a68', dhoti: '#d8455f', saj: SAJ.mukut('#e8364f', .96) }, bshatru: { roop: 'bachcha~b-shatru', child: 1, skin: '#d09a68', dhoti: '#7a4cc0', saj: SAJ.mukut('#7a3ab0', .96) },
  kram: { roop: 'shishya~k-ram', skin: '#5f96dc', dhoti: '#f4b61e', bun: 1 }, klakshman: { roop: 'shishya~k-lakshman', skin: '#d09a68', dhoti: '#e8651a', bun: 1 }, kbharat: { roop: 'shishya~k-bharat', skin: '#6fa0dc', dhoti: '#2f9a5c', bun: 1 }, kshatru: { roop: 'shishya~k-shatru', skin: '#d09a68', dhoti: '#8a4cc0', bun: 1 },
  vishwa: { roop: 'rishi2~r-vishwa', skin: '#b8743f', dhoti: '#b8391c', sash: '#e8821e', beard: 1.2, long: 1, bun: 1, hair: '#3a3230', tilak: '#ffcf3a', saj: SAJ.danda }, vashishth: { roop: 'vashishth', skin: '#b8743f', dhoti: C.saf, sash: C.saf, white: 1, beard: 1.5, long: 1, bun: 1, old: 1, tilak: '#ffcf3a' },
  dashrath: { roop: 'dashrath', skin: '#c98a5a', dhoti: '#f4c23a', border: C.red, sash: C.red, crown: 1, beard: .75, hair: '#3a2a20', mooch: 1, tilak: '#c3141c', gem: 1 }, kaushalya: { roop: 'kaushalya', skin: '#d9a878', fem: 1, gem: 1, border: C.gold, dhoti: '#f4c23a', blouse: '#c3281c', odh: '#ffd870' }, sumitra: { roop: 'sumitra', fem: 1, gem: 1, border: C.gold, skin: '#c98a5a', dhoti: '#2f8a5a', blouse: '#f47b0b', odh: '#8fce9a' }, kaikeyi: { roop: 'kaikeyi', fem: 1, gem: 1, border: C.gold, skin: '#d9a878', dhoti: '#a81f5a', blouse: '#f4c23a', odh: '#f08ab0' },
  shishya: { roop: 'shishya', skin: '#c98a5a', dhoti: '#fff3d8', border: C.saf, sash: C.saf, bun: 1, tilak: '#ffcf3a' }, rishi1: { roop: 'rishi1', skin: '#b8743f', dhoti: C.saf, sash: C.saf, beard: 1, bun: 1, long: 1 }, rishi3: { roop: 'rishi3', skin: '#b8743f', dhoti: C.saf, sash: C.saf, white: 1, beard: 1.3, bun: 1, long: 1, old: 1 }, kisan: { roop: 'kisan', skin: '#a5673a', dhoti: '#f4ead2', turban: '#e8d9b0', mooch: 1 },
  tadaka: { roop: 'mataji~t-tadaka', skin: '#4c5a52', fem: 1, dhoti: '#5a1420', border: '#2a0a10', blouse: '#2a0a10', hair: '#1a0f12', saj: daitya(1) }, rakshas: { roop: 'kisan~t-rakshas', skin: '#5a4a5c', dhoti: '#3a2228', hair: '#120a0a', beard: 1, saj: daitya(0) }
};
export const kishor = (n, s) => ({ ...LOG['k' + n], saj: s || SAJ.mukut({ ram: '#c3141c', lakshman: '#e8364f', bharat: '#1f8a5a', shatru: '#7a3ab0' }[n], .98) });

// ---------- रोशनी के मौसम ----------
export const MAUSAM = {
  subah: { fog: '#ffdfa8', dens: .0062, hemi: '#fff0d0', hi: 2.05, sun: 3, ex: 1.1, sc: '#ffd296', sham: 0 }, van: { fog: '#dcd6a0', dens: .0085, hemi: '#f6f0c8', hi: 1.95, sun: 3.1, ex: 1.1, sc: '#ffd8a0', sham: 0 },
  shaam: { fog: '#c98a6a', dens: .009, hemi: '#e8c0b0', hi: 1.5, sun: 1.7, ex: 1.1, sc: '#ff9a5a', sham: .55 }, raat: { fog: '#27304e', dens: .012, hemi: '#9db2f0', hi: 1.5, sun: .95, ex: 1.18, sc: '#b8ccff', sham: 1 },
  tadaka: { rang: [.3, .46, .5], fog: '#2c3436', dens: .03, hemi: '#8fa89c', hi: 1.45, sun: .75, ex: 1.12, sc: '#a8c8b8', sham: .9 }, yudh: { rang: [.72, .36, .3], fog: '#4a3030', dens: .018, hemi: '#d09a8c', hi: 1.6, sun: 1.5, ex: 1.15, sc: '#ff8a5a', sham: .8 }, hara: { fog: '#e8e6b0', dens: .0075, hemi: '#fbf6d0', hi: 2.1, sun: 3.2, ex: 1.12, sc: '#ffe0a8', sham: 0 }
};

// ---------- हर दुनिया की नींव ----------
export const neev = ({ scene, W, flame, hi, lt }, naam, mausam, cell = 40) => {
  const jan = !!W.J, D = W.D = {}, tick = W.tick, van = W.van ||= new T.Group(); if (!van.parent) { van.visible = false; scene.add(van); }
  W.vanNaam = naam; D.hi = hi; D.van = van; D.lt = lt; D.scene = scene; D.W = W;
  const sc = new T.Color(); let cur = MAUSAM[mausam], to = null, k = 1; const V = {};
  const lagao = (a, b, q) => { const L = (x, y) => x + (y - x) * q; sc.set(a.fog).lerp(new T.Color(b.fog), q); V.fog = '#' + sc.getHexString(); V.hemi = '#' + sc.set(a.hemi).lerp(new T.Color(b.hemi), q).getHexString(); V.sc = '#' + sc.set(a.sc).lerp(new T.Color(b.sc), q).getHexString(); for (const n of ['dens', 'hi', 'sun', 'ex', 'sham']) V[n] = L(a[n], b[n]); W.vanRang = V; if (van.visible) { scene.fog.color.set(V.fog); scene.fog.density = V.dens; lt.hemi.color.set(V.hemi); lt.hemi.intensity = V.hi; lt.sun.intensity = V.sun; lt.sun.color.set(V.sc); lt.sky.uniforms.sham.value = V.sham; const ra = a.rang || [1, 1, 1], rb = b.rang || [1, 1, 1]; V.rang = ra.map((x, i) => L(x, rb[i])); lt.sky.uniforms.rang.value.set(...V.rang); } };
  D.mausam = (n, sec = 0) => { if (!sec) { cur = MAUSAM[n]; to = null; lagao(cur, cur, 1); } else { cur = { ...V }; to = MAUSAM[n]; k = 0; D.msec = sec; } }; lagao(cur, cur, 1);
  // janma वाली दुनिया अपनी रोशनी खुद बदलती है, इसलिए यहाँ हर frame लगाना ज़रूरी है
  tick.push((t, dt) => { if (!van.visible) return; if (to) { k = Math.min(1, k + dt / D.msec); lagao(cur, to, smooth(k)); if (k >= 1) { cur = to; to = null; } } else if (jan) lagao(cur, cur, 1); });
  if (!W.J) W.J = { subah: () => { const sh = van.visible; lt.sky.uniforms.sham.value = sh ? V.sham : 0; lt.sun.color.set(sh ? V.sc : '#ffd296'); } };
  D.add = (o, x, z, ry = 0, par = van, y = 0, s = 1) => { const p = person(o); p.position.set((par === van ? VAN : 0) + x, y, z); p.rotation.y = ry; p.scale.multiplyScalar(s); par.add(p); W.people.push(p); p.home = ry; p.off = false; return p; };
  D.build = c => { const b = new Build(c || cell); b.M = new T.Matrix4().makeTranslation(VAN, 0, 0); return b; };
  D.jan = (n, x, z, ry, o = {}) => { const g = janwar(n, van, VAN + x, o.y || 0, z, ry, o); if (o.w) wall(x, z, o.w, o.w, 1.6); return g; };
  D.lau = (x, y, z, s) => flame(VAN + x, y, z, s, van);
  // चमक
  const gT = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 2, 64, 64, 64); g.addColorStop(0, '#fff'); g.addColorStop(.25, '#ffffffa0'); g.addColorStop(.6, '#ffffff30'); g.addColorStop(1, '#ffffff00'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; })(); D.gT = gT;
  D.chamak = (par, x, y, z, s, op = .6, c = '#ffd070', add = true) => { const m = new T.Sprite(new T.SpriteMaterial({ map: gT, color: c, blending: add ? T.AdditiveBlending : T.NormalBlending, depthWrite: false, transparent: true, opacity: op })); m.position.set(x, y, z); m.scale.setScalar(s); par.add(m); return m; };
  // फूलों की वर्षा, और टूटने पर उड़ते टुकड़े
  const o3 = new T.Object3D(), cl = new T.Color(), NP = hi ? 260 : 140, pg = new T.CircleGeometry(.075, 6), ph = new T.InstancedMesh(pg, new T.MeshLambertMaterial({ side: T.DoubleSide, emissive: '#fff', emissiveIntensity: .08 }), NP); ph.frustumCulled = false; ph.visible = false; scene.add(ph); for (let i = 0; i < NP; i++) ph.setColorAt(i, cl.set(pick(['#ff8a1c', '#ffcf3a', '#e8364f', '#f48ab0', '#fff0e0'])));
  const PS = [...Array(NP)].map(() => [rnd(-1, 1), rnd(1), rnd(-1, 1), rnd(6), rnd(.7, 1.3)]), v = D.varsha = { on: 0, k: 0, c: new T.Vector3(), r: 9, h: 8 };
  tick.push((t, dt) => { v.k += (v.on - v.k) * Math.min(1, dt * 1.5); ph.visible = v.k > .02; if (!ph.visible) return; const n = NP * v.k; for (let i = 0; i < NP; i++) { const [a, q, c, f, s] = PS[i], u = (q + t * .11 * s) % 1; o3.position.set(v.c.x + a * v.r + Math.sin(t * 1.1 + f) * .5, v.c.y + (1 - u) * v.h, v.c.z + c * v.r + Math.cos(t * .9 + f) * .5); o3.rotation.set(t * 1.7 * s + f, f + t * .6, t * 1.2 + f); o3.scale.setScalar(i < n ? 1 : 0); o3.updateMatrix(); ph.setMatrixAt(i, o3.matrix); } ph.instanceMatrix.needsUpdate = true; });
  D.phool = (x, z, r = 9, h = 8, on = 1) => { v.c.set(x, 0, z); v.r = r; v.h = h; v.on = on; };
  const tuk = [...Array(5)].map(() => { const m = new T.InstancedMesh(new T.IcosahedronGeometry(.09, 0), new T.MeshLambertMaterial({ color: '#fff' }), 22); m.frustumCulled = false; m.visible = false; m.t = 9; m.v = [...Array(22)].map(() => [rnd(-1, 1), rnd(.2, 1.5), rnd(-1, 1), rnd(6)]); scene.add(m); return m; }); let ti = 0;
  D.tukde = (p, c = '#b5633c', s = 1, zor = 1) => { const m = tuk[ti++ % 5]; m.t = 0; m.s = s; m.zor = zor; m.visible = true; m.position.copy(p); m.material.color.set(c); }; tick.push((t, dt) => tuk.forEach(m => { if (!m.visible) return; m.t += dt; if (m.t > 1.3) { m.visible = false; return; } const q = m.t; m.v.forEach(([a, b, c, f], i) => { o3.position.set(a * q * 3 * m.zor, b * q * 4 * m.zor - q * q * 6, c * q * 3 * m.zor); o3.rotation.set(q * 9 + f, f, q * 7); o3.scale.setScalar(m.s * (1.6 - q)); o3.updateMatrix(); m.setMatrixAt(i, o3.matrix); }); m.instanceMatrix.needsUpdate = true; }));
  // हाथ की मशाल या खिलाड़ी के पास का उजाला
  const pl = D.ujala = new T.PointLight('#ffb050', 0, 15, 1.25); pl.k = 0; scene.add(pl); tick.push((t, dt, me) => { if (me) pl.position.set(me.x, me.y + 2.2, me.z); pl.intensity = van.visible ? pl.k * (1 + Math.sin(t * 13) * .06 + Math.sin(t * 7.3) * .05) : 0; });
  return D;
};
export const segD = (p, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz || 1), 0, 1); return Math.hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dz * t); };
export const pagdandi = (b, l, w, cs = ['#cba36c', '#c89f68', '#cea670']) => l.slice(1).forEach((q, i) => { const p = l[i], dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz), n = Math.ceil(L / 1.1); for (let k = 0; k <= n; k++) b.add('paint', cyl(1, 14), pick(cs), [p[0] + dx * k / n + rnd(-.25, .25), -.045 + rnd(.012), p[1] + dz * k / n + rnd(-.25, .25)], [w * rnd(.85, 1.1), .05, w * rnd(.85, 1.1)], 0, 0); });
const sasta = (b, x, z, s, cs = ['#4a8538', '#5f9d42', '#3a7030', '#74a94a']) => { b.add('paint', cyl(.7, 6), '#6b4728', [x, 0, z], [.3 * s, 2.6 * s, .3 * s]); for (let i = 0; i < 4; i++) { const a = i * 2.1; b.add('leaf', rock(1), pick(cs), [x + Math.cos(a) * .8 * s, (3.1 + i * .55) * s, z + Math.sin(a) * .8 * s], [(1.55 - i * .17) * s, 1.15 * s, (1.55 - i * .17) * s], [rnd(3), rnd(3), 0], 0); } };
export const kutiya = (b, x, z, s, ry) => { wall(x, z, 4.6 * s, 4.6 * s, 4); b.at([x, 0, z], ry, s, () => {
  b.add('stone', cyl(1, 16), '#c9a27a', [0, 0, 0], [2.7, .3, 2.7]); b.add('paint', cyl(1, 16), '#c98f5c', [0, .25, 0], [2.2, 2.1, 2.2]); for (let i = 0; i < 9; i++) { const a = i * .698 + .35; b.add('paint', cyl(1, 5), '#fff0d0', [Math.sin(a) * 2.21, 1.2, Math.cos(a) * 2.21], [.13, .05, .13], [1.57, 0, 0]); }
  for (const [y, r, h, c] of [[2.05, 3.1, 1.1, '#b98a44'], [2.75, 2.35, 1.1, '#cda052'], [3.45, 1.55, 1.3, '#dcb565']]) b.add('leaf', cyl(.18, 14), c, [0, y, 0], [r, h, r]);
  b.add('paint', box(), '#3a1d10', [0, .28, 2.13], [1, 1.75, .16]); for (const q of [-1, 1]) b.add('paint', cyl(1, 6), C.wood, [q * .56, .28, 2.2], [.07, 1.85, .07]); b.add('paint', box(), C.wood, [0, 2.05, 2.2], [1.3, .12, .14]); mala(b, [-.6, 2.05, 2.34], [.6, 2.05, 2.34], 9, .25); }); };
const bargad = (b, x, z, s = 1) => { wall(x, z, 2.6 * s, 2.2 * s, 5); b.at([x, 0, z], 0, s, () => {
  b.add('paint', cyl(.7, 12), '#6f4a2a', [0, 0, 0], [1.25, 4.6, 1.05]); for (let i = 0; i < 9; i++) { const a = i * .7; b.add('paint', cyl(.5, 6), '#7a5230', [Math.cos(a), 0, Math.sin(a) * .9], [.34, 1.5, .34], [Math.sin(a) * -.45, 0, Math.cos(a) * .45]); }
  for (let i = 0; i < 6; i++) { const a = i * 1.047; b.add('paint', cyl(.45, 7), '#6f4a2a', [0, 3.6, 0], [.38, 4.4, .38], [Math.sin(a) * .95, 0, -Math.cos(a) * .95]); }
  for (let i = 0; i < 22; i++) { const a = i * 2.4, r = 1.2 + i * .19; b.add('leaf', rock(1), pick(['#3f7a34', '#4f8f3c', '#35692e', '#5f9d42']), [Math.cos(a) * r, 6.2 + Math.sin(i) * .7 - r * .16, Math.sin(a) * r], [1.9, 1.35, 1.9], [rnd(3), rnd(3), 0], 0); } for (let i = 0; i < 16; i++) { const a = i * 2.1, r = 1.9 + (i % 5) * .62; if (Math.sin(a) > .55) continue; b.add('paint', cyl(.7, 4), '#8a6238', [Math.cos(a) * r, 2.2 + (i % 3) * .5, Math.sin(a) * r], [.035, 3.4, .035]); } }); };
const pahad = (b, cs, R = 105) => { for (let i = 0; i < 14; i++) { const a = i * .449; b.add('leaf', rock(2), pick(cs), [Math.cos(a) * R, -10, Math.sin(a) * R], [34, rnd(18, 34), 30], [0, rnd(6), 0], 0); } };
// चलता पानी
export const paani = (D, x, z, w, d, y = -.02, c = ['#2f7f92', '#8fd0d8']) => { const m = new T.Mesh(new T.PlaneGeometry(w, d).rotateX(-1.5708), new T.ShaderMaterial({ fog: false, uniforms: { t: { value: 0 }, a: { value: new T.Color(c[0]) }, b: { value: new T.Color(c[1]) }, fc: { value: new T.Color() }, fd: { value: .01 }, r: { value: 1 } }, vertexShader: 'varying vec3 p;varying float q;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;vec4 v=viewMatrix*w;q=-v.z;gl_Position=projectionMatrix*v;}', fragmentShader: `varying vec3 p;varying float q;uniform float t,fd,r;uniform vec3 a,b,fc;void main(){vec2 u=p.xz;float s=sin(u.x*1.3+t*1.1+sin(u.y*.7+t*.6)*1.4)*sin(u.y*1.7-t*1.4+sin(u.x*.9)*1.2);float k=smoothstep(.62,.98,s)*.75;float l=.5+.5*sin(u.x*.23+u.y*.31+t*.35);vec3 c=mix(a,a*1.35,l*.5);c=mix(c,b,k)*r;float f=1.-exp(-fd*fd*q*q);gl_FragColor=vec4(mix(c,fc,f),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` })); m.position.set(VAN + x, y, z); D.van.add(m); D.W.tick.push(t => { if (!D.van.visible) return; const u = m.material.uniforms; u.t.value = t; u.fc.value.copy(D.scene.fog.color); u.fd.value = D.scene.fog.density; u.r.value = .55 + .45 * Math.min(1, D.lt.sun.intensity / 2.6); }); return m; };
export const titli = (D, n, R) => { const tg = new T.BufferGeometry(); tg.setAttribute('position', new T.Float32BufferAttribute([0, 0, -.05, .13, .02, -.1, .15, .02, .05, 0, 0, -.05, .15, .02, .05, 0, 0, .06, 0, 0, 0, .11, .01, .06, .06, 0, .14], 3)); tg.computeVertexNormals(); for (let i = 0; i < n; i++) { const g = new T.Group(), m = new T.MeshBasicMaterial({ color: pick(['#ff9a2a', '#ffd23c', '#5ab0f0', '#f47ab0', '#fff0d0']), side: T.DoubleSide }), a = new T.Mesh(tg, m), z = new T.Mesh(tg, m); z.scale.x = -1; g.add(a, z); D.van.add(g); const cx = VAN + rnd(R[0], R[1]), cz = rnd(R[2], R[3]), f = rnd(9); D.W.tick.push(t => { if (!D.van.visible) return; const w = t * .5 + f; g.position.set(cx + Math.sin(w) * 2.2, .9 + Math.sin(w * 1.9) * .45, cz + Math.cos(w * .8) * 2.4); g.rotation.y = Math.atan2(Math.cos(w), -Math.sin(w * .8)); a.rotation.z = Math.sin(t * 15 + f) * .95 + .2; z.rotation.z = -a.rotation.z; }); } };

// ================= गुरु वशिष्ठ का आश्रम (लेवल 6, 7, 8) =================
export const GHAT = [-18.6, 10];
export const RAAH_G = [['v0', 0, 44], ['v1', 0, 30, 'v0'], ['v2', 0, 17, 'v1'], ['v3', -10, 11, 'v2'], ['v4', 10, 13, 'v2'], ['v5', -7, 3, 'v3', 'v2'], ['v6', 7.5, 3, 'v4', 'v2'], ['v7', -8.5, -9, 'v5'], ['v8', 8.5, -9, 'v6'], ['v9', -4, -18, 'v7'], ['v10', 4, -18, 'v8', 'v9'], ['v11', 0, -22, 'v9', 'v10']].map(([k, x, z, ...a]) => [k, VAN + x, z, ...a]);
export const gurukul = ctx => {
  const { W, hi } = ctx, D = neev(ctx, 'गुरु वशिष्ठ का आश्रम', 'van'), b = D.build(); W.had = [-19.6, 26, -25, 45];
  const RP = [[0, 46], [0, 30], [0, 17], [0, 4]], path = [RP, [[0, 17], [-10, 11], [-19, 10]], [[0, 17], [10, 13], [17, 15]], [[0, 4], [-8, -4], [-4, -18], [0, -22]], [[0, 4], [8, -4], [4, -18], [0, -22]]], pd = (x, z) => Math.min(...path.flatMap(l => l.slice(1).map((q, i) => segD([x, z], l[i], q))));
  for (let i = -3; i < 4; i++) for (let j = -3; j < 3; j++) { if (i === -2 || i < -2) continue; b.add('grass', plane(), (i + j) % 2 ? '#86a950' : '#8fb157', [i * 20 + 10, -.05, j * 20 + 20], [20, 20, 1], [-1.5708, 0, 0]); } b.add('grass', plane(), '#7f9f4c', [-62, -.05, 0], [44, 200, 1], [-1.5708, 0, 0]); b.add('grass', plane(), '#86a950', [40, -.05, -60], [140, 120, 1], [-1.5708, 0, 0]); b.add('grass', plane(), '#86a950', [40, -.05, 100], [140, 80, 1], [-1.5708, 0, 0]); b.add('grass', plane(), '#8aad53', [-5, -.055, -60], [30, 120, 1], [-1.5708, 0, 0]);
  path.forEach((l, i) => pagdandi(b, l, i ? 1.15 : 1.5)); b.add('paint', cyl(1, 30), '#d2ab74', [0, -.04, -2], [9.6, .055, 8.4], 0, 0); b.add('paint', cyl(1, 26), '#cda56c', [0, -.042, -21], [7, .055, 4.4], 0, 0); b.add('paint', box(), '#c9a46c', [0, -.075, -36], [13, .05, 27], 0, 0);
  // नदी और घाट
  paani(D, -30, 0, 21, 220, -.14); for (let i = 0; i < 4; i++) b.add('stone', box(), i % 2 ? C.pale : C.sand, [-19.6 - i * .5, -.1 - i * .1, 10], [1, .16, 8]); for (let i = 0; i < 46; i++) { const z = -46 + i * 2.1; if (Math.abs(z - 10) < 4.6) continue; b.add('stone', rock(1), pick(['#a89a88', '#b8a890', '#978a78']), [-20 + rnd(-.5, .4), -.02, z], [rnd(.4, .8), rnd(.2, .45), rnd(.5, .9)], [0, rnd(6), 0]); if (i % 3 === 0) for (let k = 0; k < 5; k++) b.add('leaf', cyl(.2, 4), '#6f9a48', [-21 + rnd(-.4, .4), -.1, z + rnd(-.6, .6)], [.035, rnd(.8, 1.5), .035], [rnd(-.15, .15), 0, rnd(-.15, .15)], 0); }
  for (let i = 0; i < 9; i++) { const x = -24 - (i % 3) * 1.6, z = -4 + i * 3.6; b.add('leaf', cyl(1, 11), '#4a9a4a', [x, -.1, z], [.5, .015, .5], 0, 0); if (i % 2) for (let k = 0; k < 7; k++) b.add('paint', ball(6, 4), '#f490ab', [x + Math.cos(k * .9) * .14, .03, z + Math.sin(k * .9) * .14], [.09, .16, .05], [0, -k * .9, .4], 0); }
  // द्वार
  for (const s of [-1, 1]) { b.add('paint', cyl(.85, 9), C.wood, [s * 2.7, 0, 38], [.17, 4.3, .17]); wall(s * 2.7, 38, .5, .5, 4); kalash(b, s * 2.7, 4.25, 38, .3); } b.add('paint', cyl(1, 8), C.wood, [-3.3, 3.8, 38], [.13, 6.6, .13], [0, 0, -1.5708]); b.add('leaf', box(), '#c9a052', [0, 4.05, 38], [6.4, .14, 1.5], [.1, 0, 0], 0); mala(b, [-2.7, 3.8, 38.2], [2.7, 3.8, 38.2], 30, .8, .09);
  // बरगद, गुरु का आसन, वेदी
  bargad(b, 0, -7, .95); b.add('stone', cyl(1, 24), '#d9b88a', [0, 0, -5.4], [3.3, .3, 3]); b.add('stone', cyl(1, 12), C.pale, [0, .3, -4.2], [1.15, .26, .9]); b.add('cloth', cyl(1, 14), '#d9a24a', [0, .56, -4.2], [.9, .05, .7]); D.aasan = wall(0, -4.8, 2.6, 2.2, 1); for (const s of [-1, 1]) { deep(b, s * 1.9, .3, -3.9, .8); D.lau(s * 1.9, 1.3, -3.9, .34); }
  for (let i = 0; i < 3; i++) b.add('stone', box(), i % 2 ? C.pale : C.brick, [0, i * .13, 3.4], [1.7 - i * .3, .13, 1.7 - i * .3]); wall(0, 3.4, 1.8, 1.8, .6); D.lau(0, .8, 3.4, .85);
  for (const [x, z] of [[-3, 0], [-1.4, -.6], [1.4, -.6], [3, 0]]) { b.add('cloth', box(), '#d9b64a', [x, 0, z], [.95, .05, .85], [0, x * -.12, 0], 0); b.add('cloth', box(), C.red, [x, .01, z], [1, .035, .9], [0, x * -.12, 0], 0); }
  kutiya(b, -13, -3, 1, 1.2); kutiya(b, 14.2, -4, 1.05, -1.1); kutiya(b, -12.5, 20.5, .85, 2); kutiya(b, 10.5, 24, .8, -2.2); kutiya(b, 19, 5, .85, -1.3);
  // गौशाला
  b.at([18, 0, 17], -.3, 1, () => { for (const x of [-2.6, 2.6]) for (const z of [-2, 2]) b.add('paint', cyl(.9, 7), C.wood, [x, 0, z], [.1, 2.5, .1]); for (const s of [-1, 1]) b.add('leaf', box(), '#c9a052', [0, 2.8, s * 1.2], [6.2, .16, 3], [s * .42, 0, 0], 0); b.add('paint', box(), '#8a5a2e', [0, 0, 1.7], [2.4, .5, .7]); }); wall(18, 18.6, 2.6, 1, 1); D.gaay = D.jan('gaay', 16.6, 15.4, -1.3, { w: 1.4, chare: .7 }); D.jan('bachhda', 19.6, 14.6, 2.3, { w: 1, chare: .5 });
  // मटके और लकड़ी की जगह
  D.matke = [0, 1, 2].map(i => { b.add('paint', lathe([[0, 0], [.2, 0], [.36, .24], [.33, .44], [.2, .56], [.25, .64], [.19, .64]], 16), '#b5603a', [-6.4 + i * .95, 0, 9.4 + (i % 2) * .4], 1.25); const p = new T.Mesh(new T.CircleGeometry(.21, 16).rotateX(-1.5708), new T.MeshBasicMaterial({ color: '#5fb6c8' })); p.position.set(VAN - 6.4 + i * .95, .7, 9.4 + (i % 2) * .4); p.visible = false; D.van.add(p); return p; }); wall(-5.45, 9.5, 2.9, .9, .8);
  // पेड़-पौधे
  const free = (x, z, m) => pd(x, z) > m && Math.hypot(x / 11, (z + 1) / 10) > 1 && !(z < -17 && Math.abs(x) < 11) && Math.abs(x + 5) > 0 && !(Math.hypot(x - 18, z - 16) < 4.6) && ![[-13, -3], [14.2, -4], [-12.5, 20.5], [10.5, 24], [19, 5]].some(q => Math.hypot(x - q[0], z - q[1]) < 4) && !(Math.hypot(x + 5.5, z - 9.5) < 2.6);
  for (let i = 0, n = 0; i < 900 && n < (hi ? 22 : 14); i++) { const x = rnd(-17.5, 25), z = rnd(-22, 44); if (!free(x, z, 3)) continue; n++; const s = rnd(1, 1.6); tree(b, x, z, s, n % 6 === 0 ? 1 : n % 5 === 0 ? 2 : 0); wall(x, z, .9 * s, .9 * s, 2.4); }
  for (let i = 0, n = 0; i < 900 && n < (hi ? 100 : 60); i++) { const x = rnd(-60, 50), z = rnd(-72, 66); if ((x > -42 && x < 27 && z > -26 && z < 46) || (Math.abs(x) < 11 && z < -20 && z > -52) || (x < -18 && x > -42)) continue; n++; sasta(b, x, z, rnd(1.1, 2.2)); }
  for (let i = 0, n = 0; i < 500 && n < 40; i++) { const x = rnd(-18, 25), z = rnd(-23, 44); if (!free(x, z, 2.1)) continue; n++; jhaad(b, x, z, rnd(.7, 1.2)); }
  pahad(b, ['#6f9258', '#7a9a62', '#628650', '#7fa07a']);
  // अभ्यास का मैदान: पीछे मिट्टी की ढलान
  for (let i = 0; i < 9; i++) b.add('leaf', rock(2), pick(['#a8834e', '#9c7a48', '#b08c56']), [-13 + i * 3.2, -.6, -49 + Math.abs(i - 4) * .5], [2.6, rnd(2.2, 3.4), 2], [0, i, 0], 0); for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { b.add('paint', cyl(.9, 6), C.wood, [s * 7.2, 0, -25 - i * 4], [.07, 1.1, .07]); b.add('paint', cyl(1, 6), '#a8763c', [s * 7.2, .85, -25 - i * 4], [.045, 4, .045], [-1.5708, 0, 0]); }
  b.into(D.van, { cast: hi }); titli(D, hi ? 10 : 5, [-15, 22, -14, 38]);
  D.jan('hiran', -9.5, 27, 1.1, { w: .7, chare: .8 }); D.jan('hirani', -8, 29.4, 2.4, { w: .7, chare: 1 }); D.jan('mor', 7.4, 32.4, -1, { w: .9, s: 1.1 }); D.jan('khargosh', 6, 20, 2, { s: 1.3 }); D.jan('tota', -2.8, 38, .4, { y: 4.1, s: 1.6 }); { const h = [0, 1].map(i => D.jan('hans', -26, 6 + i * 2, 0, { s: 1.2, y: -.1 })); W.tick.push(t => { if (D.van.visible) h.forEach((g, i) => { const w = t * .09 + i * .5; g.position.set(VAN - 28 + Math.cos(w) * 3, -.1, 8 + Math.sin(w) * 9); g.rotation.y = -w; }); }); }
  return D;
};

// ================= सरयू के किनारे का रास्ता (लेवल 11) =================
export const RASTA = [[0, 43], [0, 33], [-10, 24], [-9, 13], [6, 5], [8, -6], [-2, -14], [0, -25]];
export const rasta = ctx => {
  const { W, hi } = ctx, D = neev(ctx, 'सरयू किनारे का रास्ता', 'subah'), b = D.build(); W.had = [-24, 24, -30, 45]; const pd = (x, z) => Math.min(...RASTA.slice(1).map((q, i) => segD([x, z], RASTA[i], q)));
  for (let i = -3; i < 3; i++) for (let j = 0; j < 4; j++) b.add('grass', plane(), (i + j) % 2 ? '#8fb157' : '#98ba5e', [i * 26 + 13, -.05, -6 + j * 26], [26, 26, 1], [-1.5708, 0, 0]);
  pagdandi(b, RASTA, 1.7); b.add('paint', box(), '#dcc08c', [0, -.09, -30], [160, .06, 7], 0, 0);
  paani(D, 0, -133, 260, 200, -.12); b.add('grass', plane(), '#7f9f4c', [0, -.04, -231], [260, 90, 1], [-1.5708, 0, 0]);
  // घाट और नाव बाँधने का खूँटा
  for (let i = 0; i < 4; i++) b.add('stone', box(), i % 2 ? C.pale : C.sand, [0, -.08 - i * .07, -31 - i * .6], [9, .16, 1.1]); for (const s of [-1, 1]) { b.add('paint', cyl(.9, 8), C.wood, [s * 4.2, -.3, -32.4], [.13, 1.7, .13]); }
  const free = (x, z, m) => pd(x, z) > m && z > -27 && !(Math.hypot(x - 11, z + 17) < 6);
  for (let i = 0, n = 0; i < 900 && n < (hi ? 24 : 15); i++) { const x = rnd(-24, 24), z = rnd(-26, 45); if (!free(x, z, 3.2)) continue; n++; const s = rnd(1, 1.6); tree(b, x, z, s, n % 5 === 0 ? 2 : n % 7 === 0 ? 1 : 0); wall(x, z, .9 * s, .9 * s, 2.4); }
  for (let i = 0, n = 0; i < 900 && n < (hi ? 90 : 55); i++) { const x = rnd(-60, 60), z = rnd(-26, 72); if (Math.abs(x) < 26 && z < 47) continue; n++; sasta(b, x, z, rnd(1.1, 2.1)); } for (let i = 0, n = 0; i < 400 && n < 40; i++) { const x = rnd(-23, 23), z = rnd(-26, 44); if (!free(x, z, 2.3)) continue; n++; jhaad(b, x, z, rnd(.7, 1.3)); }
  for (let i = 0; i < 60; i++) sasta(b, -100 + i * 3.4, -238 - rnd(14), rnd(1.6, 3)); pahad(b, ['#7fa460', '#8ab06a', '#769a58'], 150);
  for (let i = 0; i < 40; i++) for (let k = 0; k < 3; k++) b.add('leaf', cyl(.2, 4), '#7aa050', [-40 + i * 2.1 + rnd(-.5, .5), -.1, -32.6 + rnd(-.5, .5)], [.035, Math.abs(-40 + i * 2.1) < 6 ? 0.01 : rnd(.8, 1.6), .035], [rnd(-.15, .15), 0, rnd(-.15, .15)], 0);
  // दूर पीछे छूटती अयोध्या
  for (const [x, z, s, c] of [[-20, 96, 1.6, C.cream], [16, 100, 1.9, C.rose], [0, 112, 2.6, C.sand], [-42, 108, 1.5, C.ochre], [40, 110, 1.5, C.cream]]) b.at([x, 0, z], 0, s, () => { b.add('stone', box(), c, [0, 0, 0], [9, 10, 9]); b.add('carve', box(), C.pale, [0, 10, 0], [10, .7, 10]); b.add('stone', onion(), pick([C.saf, C.gold]), [0, 10.7, 0], [3.6, 3.4, 3.6]); kalash(b, 0, 16.8, 0, 1.3); });
  // पड़ाव की जगह
  b.add('paint', cyl(1, 24), '#cfa86e', [11, -.04, -17], [4.8, .055, 4.4], 0, 0); for (let i = 0; i < 8; i++) b.add('stone', rock(1), '#8a7c6c', [11 + Math.cos(i * .785) * .62, .06, -17 + Math.sin(i * .785) * .62], [.2, .15, .18], [0, i, 0]); wall(11, -17, 1.3, 1.3, .4);
  b.into(D.van, { cast: hi }); D.aag = D.lau(11, .5, -17, 0); titli(D, hi ? 8 : 4, [-18, 18, -20, 38]); D.jan('hiran', -16, 20, 1.2, { w: .7, chare: .8 }); D.jan('hirani', 14, 14, -1.4, { w: .7, chare: 1 }); D.jan('mor', 3, 24, -2, { w: .9, s: 1.1 });
  // नाव
  D.naav = (() => { const g = new T.Group(); g.add(part(q => { const n = 14; for (let i = 0; i < n; i++) { const t = i / (n - 1) * 2 - 1, w = .85 * Math.pow(1 - Math.pow(Math.abs(t), 2.6), .6) + .08, y = .42 * Math.pow(Math.abs(t), 2.5); q.add('paint', box(), i % 2 ? '#8a4f26' : '#955a2e', [0, y - .08, t * 2.7], [w * 1.7, .1, .42]); for (const s of [-1, 1]) q.add('paint', box(), i % 2 ? '#a8622e' : '#9c5828', [s * w, y - .06, t * 2.7], [.1, .55, .43], [0, 0, -s * .28]); } for (const z of [-1.3, 0, 1.3]) q.add('paint', box(), '#c98a4a', [0, .3, z], [1.75, .07, .42]); mala(q, [-.8, .5, 2.3], [.8, .5, 2.3], 14, .1, .06); q.add('gold', ball(8, 6), C.gold, [0, .75, 2.85], .1); })); g.position.set(VAN, .12, -35.6); g.rotation.y = Math.PI; D.van.add(g); return g; })();
  return D;
};

// ================= ताड़का वन (लेवल 12, 13) =================
export const TRAAH = [[0, 44], [0, 35], [11, 27], [11, 14], [-4, 8], [-13, -3], [-5, -14], [0, -22], [0, -33]];
export const TBHATKO = [[[0, 35], [-12, 30], [-17, 20]], [[11, 14], [20, 6], [18, -5]], [[-13, -3], [-20, -12]]];
const sookha = (b, x, z, s) => { const c = pick(['#4a3f3a', '#3f3634', '#554742']); b.add('paint', cyl(.55, 7), c, [x, 0, z], [.34 * s, 3 * s, .34 * s], [rnd(-.12, .12), rnd(6), rnd(-.12, .12)]); for (let i = 0; i < 6; i++) { const a = i * 1.047 + rnd(.6), y = (1.7 + i * .28) * s, l = rnd(1.1, 2.1) * s, t = rnd(.7, 1.2); b.add('paint', cyl(.35, 5), c, [x, y, z], [.13 * s, l, .13 * s], [Math.sin(a) * t, 0, -Math.cos(a) * t]); const X = x - -Math.cos(a) * Math.sin(t) * l * .75, Z = z + Math.sin(a) * Math.sin(t) * l * .75, Y = y + Math.cos(t) * l * .75; b.add('paint', cyl(.2, 4), c, [X, Y, Z], [.055 * s, l * .6, .055 * s], [Math.sin(a + .8) * 1, 0, -Math.cos(a + .8) * 1]); b.add('paint', cyl(.2, 4), c, [X, Y, Z], [.05 * s, l * .5, .05 * s], [Math.sin(a - .9) * .8, 0, -Math.cos(a - .9) * .8]); } for (let i = 0; i < 4; i++) { const a = i * 1.6; b.add('paint', cyl(.2, 5), c, [x + Math.cos(a) * .2 * s, .28 * s, z + Math.sin(a) * .2 * s], [.12 * s, .9 * s, .12 * s], [Math.sin(a) * 1.9, 0, -Math.cos(a) * 1.9]); } };
export const tadakaVan = (ctx, yudh) => {
  const { W, hi } = ctx, D = neev(ctx, 'ताड़का का वन', yudh ? 'yudh' : 'tadaka'); W.had = [-26, 26, -46, 46]; W.jangal = .1; const b = D.build(), all = [TRAAH, ...TBHATKO], pd = (x, z) => Math.min(...all.flatMap(l => l.slice(1).map((q, i) => segD([x, z], l[i], q))));
  for (let i = -4; i < 4; i++) for (let j = -4; j < 4; j++) b.add('grass', plane(), (i + j) % 2 ? '#6f7a5a' : '#667052', [i * 26 + 13, -.05, j * 26 + 13], [26, 26, 1], [-1.5708, 0, 0]);
  all.forEach((l, i) => pagdandi(b, l, i ? 1 : 1.6, ['#857460', '#7d6d5a', '#8c7a66'])); b.add('paint', cyl(1, 30), '#7f6e5c', [0, -.04, -35], [12.5, .055, 10.5], 0, 0);
  const free = (x, z, m) => pd(x, z) > m && !(Math.hypot(x / 13.5, (z + 35) / 11.5) < 1), jagah = [];
  for (let i = 0, n = 0; i < 1400 && n < (hi ? 62 : 40); i++) { const x = rnd(-26, 26), z = rnd(-47, 46); if (!free(x, z, 2.7) || jagah.some(q => Math.hypot(q[0] - x, q[1] - z) < 2.6)) continue; n++; const s = rnd(1.1, 1.9); jagah.push([x, z, s]); sookha(b, x, z, s); wall(x, z, .8, .8, 3); }
  for (let i = 0; i < (hi ? 70 : 40); i++) { const a = i * 2.4, r = 34 + rnd(26); sookha(b, Math.cos(a) * r, Math.sin(a) * r, rnd(1.6, 2.8)); }
  for (let i = 0, n = 0; i < 500 && n < 40; i++) { const x = rnd(-25, 25), z = rnd(-45, 45); if (!free(x, z, 1.9)) continue; n++; if (n % 2) { for (let k = 0; k < 6; k++) b.add('paint', cyl(.1, 4), '#4a3a34', [x + rnd(-.4, .4), 0, z + rnd(-.4, .4)], [.04, rnd(.7, 1.3), .04], [rnd(-.7, .7), 0, rnd(-.7, .7)]); } else b.add('stone', rock(1), pick(['#6a645c', '#5a554e', '#787068']), [x, .15, z], [rnd(.4, 1), rnd(.3, .8), rnd(.4, .9)], [0, rnd(6), 0]); }
  // हड्डियाँ
  for (let i = 0; i < 9; i++) { const [x, z] = [[-15.6, 21.5], [18.5, -4], [-19, -11], [5.6, 20], [-8, -9.6], [6, -31], [-7.5, -38], [3, 31.4], [-9.4, 12.2]][i]; b.at([x, 0, z], i, 1, () => { b.add('paint', ball(9, 7), '#d9ceb4', [0, .16, 0], [.17, .16, .2]); for (const s of [-1, 1]) b.add('paint', ball(6, 5), '#1a1210', [s * .07, .18, .16], [.045, .05, .05]); for (let k = 0; k < 3; k++) { b.add('paint', cyl(1, 5), '#d9ceb4', [.35 + k * .1, .05, -.2 + k * .16], [.03, .5, .03], [1.5, k, .4]); } }); }
  pahad(b, ['#3a4440', '#424c46', '#343e3a'], 95);
  const sg = D.sookha = new T.Group(); D.van.add(sg); b.into(sg, { cast: hi });
  // धुंध की परतें
  D.dhund = [...Array(hi ? 16 : 8)].map((_, i) => { const m = D.chamak(D.van, VAN + rnd(-22, 22), rnd(.5, 1.6), rnd(-42, 42), rnd(9, 16), .16, yudh ? '#a87a6a' : '#8fa8a0', false); m.x0 = m.position.x; m.f = i; return m; }); W.tick.push(t => { if (D.van.visible) D.dhund.forEach(m => { m.position.x = m.x0 + Math.sin(t * .13 + m.f) * 4; }); });
  // हरा होने के बाद का वन
  D.hara = null; D.haraKaro = () => { if (D.hara) return; const g = D.hara = new T.Group(), q = D.build(); for (let i = -4; i < 4; i++) for (let j = -4; j < 4; j++) q.add('grass', plane(), (i + j) % 2 ? '#7fae4a' : '#8aba54', [i * 26 + 13, -.05, j * 26 + 13], [26, 26, 1], [-1.5708, 0, 0]); all.forEach((l, i) => pagdandi(q, l, i ? 1 : 1.6)); q.add('paint', cyl(1, 30), '#cfa66e', [0, -.04, -35], [12.5, .055, 10.5], 0, 0); jagah.forEach(([x, z, s], i) => i % 3 ? sasta(q, x, z, s) : tree(q, x, z, s * .95, i % 2 ? 2 : 0)); for (let i = 0, n = 0; i < 400 && n < 46; i++) { const x = rnd(-25, 25), z = rnd(-45, 45); if (!free(x, z, 1.9)) continue; n++; jhaad(q, x, z, rnd(.7, 1.2)); } for (let i = 0; i < 50; i++) { const a = i * 2.4, r = 34 + rnd(26); sasta(q, Math.cos(a) * r, Math.sin(a) * r, rnd(1.6, 2.6)); } pahad(q, ['#6f9258', '#7a9a62', '#628650'], 95); q.into(g, { cast: hi }); D.van.add(g); g.visible = false; };
  D.badlo = v => { if (v) D.haraKaro(); if (D.hara) D.hara.visible = v; sg.visible = !v; D.dhund.forEach(m => { m.visible = !v; }); W.jangal = v ? .42 : .1; };
  return D;
};
void M; void GAINDA;
