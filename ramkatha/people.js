// लोग, पशु और उनका चलना
import { T, M, Build, part, box, cyl, ball, dome, ring, lathe, face, clamp, rnd } from './kit.js';

const GOLD = '#f0b23a', faces = {};
const faceMat = o => faces[JSON.stringify(o)] ??= new T.MeshLambertMaterial({ map: face(o) });

// o: skin, dhoti, border, sash, hair, turban, crown, beard, fem, child, robe, seat, bag, spear
export const person = (o = {}) => {
  const skin = o.skin || '#c08050', d = o.dhoti || '#f4ead2', bd = o.border || '#c8321e', g = new T.Group(), hip = .86;
  const body = part(b => {
    if (o.fem || o.robe) {
      const top = o.robe ? d : (o.blouse || bd);
      b.add('paint', lathe([[.36, .03], [.35, .1], [.27, .45], [.2, .8], [.165, .98]], 16), d, [0, 0, 0]);
      b.add(o.fem ? 'gold' : 'paint', lathe([[.368, .06], [.362, .13]], 16), o.fem ? GOLD : bd, [0, 0, 0]);
      b.add('paint', lathe([[.165, .96], [.17, 1.08], [.205, 1.22], [.21, 1.33], [.17, 1.41], [.07, 1.47]], 14), top, [0, 0, 0], [1, 1, .74]);
      for (const s of [-1, 1]) b.add('paint', ball(8, 6), skin, [s * .1, .04, .2], [.06, .045, .11]);
    } else {
      b.add('paint', lathe([[.15, .9], [.17, 1.04], [.225, 1.22], [.235, 1.32], [.2, 1.4], [.07, 1.47]], 16), o.kurta || skin, [0, 0, 0], [1, 1, .7]);
      if (o.seat !== 1) b.add('paint', lathe([[.235, .52], [.225, .7], [.185, .9], [.16, .96]], 14), d, [0, 0, 0], [1, 1, .86]);
      if (o.seat !== 1) b.add('paint', box(), bd, [0, .5, .205], [.1, .42, .03], [-.08, 0, 0]);
      b.add('gold', ring(.09, 16), GOLD, [0, .94, 0], [.18, .3, .15]);
    }
    if (o.sash) { b.add('paint', ring(.17, 18), o.sash, [0, 1.17, 0], [.27, .3, .19], [0, 0, .72]); b.add('paint', box(), o.sash, [.2, .66, -.06], [.09, .42, .035], [0, 0, .1]); }
    b.add('paint', cyl(1, 8), skin, [0, 1.42, 0], [.062, .11, .062]);
    if (o.gem || o.crown || o.fem) { b.add('gold', ring(.16, 16), GOLD, [0, 1.385, .03], [.125, .2, .12], [.35, 0, 0]); if (o.crown) { b.add('gold', ring(.09, 18), GOLD, [0, 1.3, .06], [.17, .3, .15], [.75, 0, 0]); b.add('paint', ball(8, 6), '#c3141c', [0, 1.19, .17], .026); } }
    if (o.odh) b.add('cloth', lathe([[.37, .3], [.3, .7], [.245, 1.1], [.235, 1.36]], 12, 1.9, 2.5), o.odh, [0, 0, 0]);
    if (o.bag) { b.add('paint', ring(.09, 16), '#8a5a2a', [0, 1.1, 0], [.29, .3, .2], [0, 0, -.8]); b.add('cloth', box(), '#c46a2c', [.26, .72, 0], [.12, .24, .22]); }
  });
  g.add(body);
  // सिर
  const head = new T.Group(); head.position.y = 1.64; head.scale.setScalar(1.17);
  const hm = new T.Mesh(ball(20, 16), faceMat({ skin, fem: o.fem, old: o.old, white: o.white, mooch: o.mooch, tilak: o.tilak })); hm.scale.set(.158, .185, .165); hm.castShadow = true; head.add(hm);
  const hair = o.white ? '#f1ece2' : (o.hair || '#1c100a');
  head.add(part(b => {
    for (const s of [-1, 1]) { b.add('paint', ball(8, 6), skin, [s * .158, -.01, 0], [.025, .042, .03]); if (o.fem || o.crown || o.gem) b.add('gold', ball(8, 6), GOLD, [s * .168, -.075, .005], [.018, .034, .018]); }
    b.add('paint', ball(16, 10), hair, [0, .032, -.03], [.171, .178, .164]);
    if (o.long) b.add('paint', ball(10, 8), hair, [0, -.13, -.1], [.15, .19, .09]);
    if (o.bun) b.add('paint', ball(10, 8), hair, [0, .23, -.02], [.075, .085, .075]), b.add('gold', ring(.2, 12), o.white ? '#c46a2c' : GOLD, [0, .19, -.02], [.066, .1, .066]);
    if (o.fem && !o.odh) b.add('paint', ball(10, 8), hair, [0, -.02, -.19], [.09, .1, .075]);
    if (o.beard) b.add('paint', ball(12, 8), hair, [0, -.16, .075], [.115, o.beard * .16, .085]), b.add('paint', ball(10, 6), hair, [0, -.16 - o.beard * .1, .07], [.07, o.beard * .15, .055]);
    if (o.turban) { b.add('cloth', ball(14, 8), o.turban, [0, .15, -.02], [.175, .115, .175]); for (let i = 0; i < 3; i++) b.add('cloth', ring(.24, 16), o.turban, [0, .115 + i * .04, -.015], [.162 - i * .02, .16, .162 - i * .02], [.12, 0, (i % 2 ? .13 : -.13)]); if (o.gem) b.add('gold', ball(8, 6), GOLD, [0, .18, .165], [.026, .045, .02]); }
    if (o.odh) b.add('cloth', lathe([[0, .215], [.1, .205], [.17, .12], [.196, 0], [.2, -.16], [.24, -.32]], 14, 1.15, 4), o.odh, [0, 0, -.02]);
    if (o.crown) {
      b.add('gold', lathe([[.172, 0], [.186, .02], [.186, .085], [.165, .1], [.15, .19], [.1, .3], [.045, .39], [.02, .41], [.034, .44], [0, .48]], 18), GOLD, [0, .07, -.01]);
      for (let i = 0; i < 7; i++) { const a = -1.2 + i * .4; b.add('paint', ball(6, 5), i % 2 ? '#1f8a5a' : '#c3141c', [Math.sin(a) * .187, .125, Math.cos(a) * .187 - .01], .018); }
      b.add('paint', ball(8, 6), '#c3141c', [0, .22, .14], [.024, .034, .018]);
    }
  }));
  g.add(head);
  // हाथ
  const arm = s => {
    const a = new T.Group(); a.position.set(s * (o.fem ? .205 : .228), 1.33, 0);
    const sleeve = o.robe ? d : o.kurta || (o.fem ? (o.blouse || bd) : skin);
    a.add(part(b => { b.add('paint', ball(8, 6), sleeve, [0, 0, 0], [.078, .085, .078]); b.add('paint', cyl(1.12, 8), sleeve, [0, -.27, 0], [.058, .29, .058]); if (o.crown || o.gem) b.add('gold', ring(.2, 10), GOLD, [0, -.15, 0], [.06, .09, .06]); }));
    const f = new T.Group(); f.position.y = -.27; f.add(part(b => { b.add('paint', cyl(1.2, 8), skin, [0, -.25, 0], [.042, .26, .042]); b.add('paint', ball(8, 6), skin, [0, -.29, .01], [.042, .062, .036]); if (o.fem || o.crown || o.gem) b.add('gold', ring(.2, 10), GOLD, [0, -.21, 0], [.05, .1, .05]); if (o.spear && s > 0) { b.add('paint', cyl(1, 6), '#6b3a16', [0, -.29, -1.1], [.018, 2.3, .018], [1.5708, 0, 0]); b.add('gold', cyl(0, 6), '#dfe3e8', [0, -.29, 1.18], [.05, .24, .02], [1.5708, 0, 0]); } }));
    a.add(f); a.f = f; g.add(a); return a;
  };
  const leg = s => {
    const l = new T.Group(); l.position.set(s * .1, hip, 0);
    l.add(part(b => { b.add('paint', cyl(1.2, 8), d, [0, -.56, 0], [.088, .56, .09]); b.add('paint', ring(.12, 10), bd, [0, -.55, 0], [.086, .12, .088]); b.add('paint', cyl(1.2, 8), skin, [0, -.8, 0], [.046, .28, .048]); b.add('paint', ball(8, 6), o.shoe || skin, [0, -.82, .05], [.055, .042, .11]); }));
    g.add(l); return l;
  };
  g.a = [arm(-1), arm(1)]; g.l = o.fem || o.robe ? null : [leg(-1), leg(1)];
  g.head = head; g.body = body; g.o = o; g.ph = rnd(6); g.pose = o.pose || ''; g.mv = 0; g.air = 0;
  if (o.child) { g.scale.setScalar(.68); head.scale.setScalar(1.4); }
  if (o.seat) sit(g, o.seat);
  return g;
};
// पालथी मारकर बैठना (1) या सिंहासन पर बैठना (2)
const sit = (g, k) => {
  if (g.l) g.l.forEach((l, i) => { const s = i ? 1 : -1; if (k === 1) { l.visible = false; } else { l.rotation.x = -1.45; l.scale.y = .62; } });
  const drop = k === 1 ? .74 : .42; g.sit = drop;
  if (k === 1) g.add(part(b => { for (const s of [-1, 1]) b.add('paint', ball(10, 8), g.o.dhoti || '#f4ead2', [s * .2, drop + .1, .1], [.25, .11, .19], [0, s * .5, 0]); b.add('paint', ball(10, 8), g.o.dhoti || '#f4ead2', [0, drop + .08, .05], [.3, .11, .26]); }));
  else g.add(part(b => { for (const s of [-1, 1]) { b.add('paint', cyl(1.1, 8), g.o.dhoti, [s * .1, .5, .52], [.075, .38, .075]); b.add('paint', ball(8, 6), g.o.shoe || g.o.skin, [s * .1, .46, .6], [.055, .05, .12]); } }));
  g.children.forEach(c => { c.position.y -= drop; });
  if (g.l) g.l.forEach(l => { if (k === 2) l.visible = true; });
};
// नमस्ते: दोनों कोहनियाँ बाहर, हथेलियाँ सीने के सामने जुड़ी हुई, उँगलियाँ ऊपर
const JOD = [.032, 1.16, .262], _v = () => new T.Vector3(), DN = new T.Vector3(0, -1, 0);
const namaste = g => {
  if (g.jod) return g.jod; const L1 = .27, L2 = .27, rot = [-1, 1].map(s => {
    const S = g.a[s > 0 ? 1 : 0].position, sh = _v().set(s * Math.abs(S.x), 1.33, 0), d = _v().set(s * JOD[0], JOD[1], JOD[2]).sub(sh), D = d.length(); d.normalize();
    const c = (L1 * L1 - L2 * L2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, L1 * L1 - c * c)), pole = _v().set(s * .75, -1, -.1); pole.addScaledVector(d, -pole.dot(d)).normalize();
    const u = d.clone().multiplyScalar(c).addScaledVector(pole, h).normalize(), v = _v().set(s * JOD[0], JOD[1], JOD[2]).sub(sh).addScaledVector(u, -L1).normalize();
    const A = new T.Quaternion().setFromUnitVectors(DN, u), B = new T.Quaternion().setFromUnitVectors(DN, v.applyQuaternion(A.clone().invert())), e = q => { const x = new T.Euler().setFromQuaternion(q); return [x.x, x.y, x.z]; };
    return [e(A), e(B)]; });
  const sk = g.o.skin || '#c08050', hath = part(b => { for (const s of [-1, 1]) { b.add('paint', ball(10, 8), sk, [s * .017, .05, 0], [.019, .062, .043]); b.add('paint', ball(8, 6), sk, [s * .03, .045, -.036], [.013, .042, .015], [.35, 0, 0]); for (let i = 0; i < 4; i++) b.add('paint', ball(6, 5), sk, [s * .0135, .118 - Math.abs(i - 1.4) * .006, -.029 + i * .0195], [.0125, .058, .0112]); } });
  hath.position.set(0, JOD[1] - (g.sit || 0), JOD[2] + .012); hath.rotation.x = .16; hath.visible = false; g.add(hath); return g.jod = { rot, hath };
};
const mix = (o, k, v, t) => { o[k] += (v - o[k]) * t; };
// हर frame: चलना, साँस लेना, प्रणाम, बातें करना
export const animate = (g, T0, dt, speed = 0) => {
  if (g.naya) { g.naya.pose = g.pose; g.naya.chalo(g.naya, dt, speed); return; }
  const t = T0 + g.ph, q = Math.min(1, dt * 10); mix(g, 'mv', clamp(speed / 4.2, 0, 1.6), Math.min(1, dt * 9));
  const w = g.mv, f = t * (6.2 + w * 3.2), sw = Math.sin(f) * .62 * Math.min(1.15, w);
  const base = g.sit ? 0 : Math.abs(Math.cos(f)) * .045 * w; g.body.position.y = (g.sit ? -g.sit : 0) + base; g.head.position.y = 1.64 - (g.sit || 0) + base + Math.sin(t * 1.7) * .005;
  g.body.rotation.x = w * .07 + (g.air ? .1 : 0); g.body.rotation.y = -sw * .13; g.body.scale.y = 1 + Math.sin(t * 1.7) * .006;
  if (g.l && !g.sit) { g.l[0].rotation.x = g.air ? -.7 : sw; g.l[1].rotation.x = g.air ? .4 : -sw; }
  let L = [-sw * .8, .1, -.25 - w * .4], R = [sw * .8, .1, -.25 - w * .4];
  if (g.pose === 'talk') { L = [-.5 + Math.sin(t * 2.6) * .22, .16, -1.1 + Math.sin(t * 3.1) * .25]; }
  if (g.pose === 'bless') { R = [-1.25, .05, -1.15]; }
  if (g.pose === 'spear') { R = [-.5, .12, -1.07]; }
  if (g.pose === 'lap') { L = [-.55, .1, -1.0]; R = L; }
  if (g.pose === 'reach') { L = [-1.3, 0, -.25]; R = L; }
  if (g.pose === 'patra') { L = [-.72, -.12, -.95]; R = L; }
  if (g.pose === 'wave') { R = [-.4, 1.9 + Math.sin(t * 7) * .25, -.5]; }
  if (g.pose === 'godi') { L = [-.62, -.1, -1.35]; R = L; }
  if (g.pose === 'nach') { L = [-2.5 + Math.sin(t * 5) * .3, .35, -.7]; R = [-2.5 - Math.sin(t * 5) * .3, .35, -.7]; g.body.position.y += Math.abs(Math.sin(t * 5)) * .04; }
  if (g.pose === 'dhol') { L = [-.55, .15, -.9 + Math.sin(t * 10) * .3]; R = [-.55, .15, -.9 - Math.sin(t * 10) * .3]; }
  if (g.pose === 'shehnai') { L = [-1, -.2, -1.35]; R = L; }
  if (g.pose === 'phenk') { L = [-1.9 + Math.sin(t * 6) * .8, .1, -.5]; R = L; }
  const J = g.pose === 'namaste' ? namaste(g) : null; let far = 0;
  [L, R].forEach((v, i) => { const a = g.a[i], s = i ? 1 : -1, [A, F] = J ? J.rot[i] : [[v[0], 0, s * v[1]], [v[2], 0, 0]]; 'xyz'.split('').forEach((k, n) => { mix(a.rotation, k, A[n], q); mix(a.f.rotation, k, F[n], q); far = Math.max(far, Math.abs(a.rotation[k] - A[n]), Math.abs(a.f.rotation[k] - F[n])); }); });
  if (g.jod) g.jod.hath.visible = !!J && far < .22;
  mix(g.head.rotation, 'x', g.pose === 'namaste' ? .32 : g.pose === 'talk' ? Math.sin(t * 3) * .05 : 0, q);
  if (!g.look) mix(g.head.rotation, 'y', w > .2 ? 0 : Math.sin(t * .5) * .25, q);
};

// ---------- पशु ----------
export const cow = (c = '#f3ead9', spot = '#a5673a') => {
  const g = new T.Group();
  g.add(part(b => {
    b.add('paint', ball(14, 10), c, [0, 1.05, 0], [.38, .4, .78]); b.add('paint', ball(10, 8), spot, [.16, 1.18, -.3], [.26, .27, .34]); b.add('paint', ball(10, 8), c, [0, 1.42, .4], [.2, .2, .26]);
    b.add('paint', cyl(.8, 8), c, [0, 1.15, .6], [.19, .55, .22], [.75, 0, 0]); b.add('paint', ball(10, 8), c, [0, 1.62, 1.08], [.16, .18, .3], [.35, 0, 0]); b.add('paint', ball(8, 6), '#d79a86', [0, 1.5, 1.34], [.12, .1, .1]);
    for (const s of [-1, 1]) { b.add('paint', cyl(.15, 6), '#5a3a1e', [s * .1, 1.76, .96], [.035, .3, .035], [-.2, 0, -s * .6]); b.add('paint', ball(8, 5), spot, [s * .24, 1.66, .95], [.13, .05, .08]); b.add('paint', ball(6, 5), '#120804', [s * .14, 1.67, 1.16], .026); for (const z of [-.5, .48]) b.add('paint', cyl(1.3, 7), c, [s * .2, .08, z], [.075, .8, .085]), b.add('paint', cyl(1, 7), '#3a2212', [s * .2, 0, z], [.085, .1, .1]); }
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; b.add('paint', ball(6, 5), i % 2 ? '#ff8a1c' : '#ffd23c', [Math.cos(a) * .24, 1.38 + Math.sin(a) * .2, .72 - Math.sin(a) * .1], .055); }
  }));
  g.tail = part(b => { b.add('paint', cyl(1, 5), c, [0, -.75, 0], [.022, .75, .022]); b.add('paint', ball(6, 5), '#3a2212', [0, -.8, 0], [.05, .12, .05]); }); g.tail.position.set(0, 1.3, -.76); g.add(g.tail);
  return g;
};
export const hathi = () => {
  const c = '#8d8078', g = new T.Group();
  g.add(part(b => {
    b.add('paint', ball(16, 12), c, [0, 2.2, 0], [1, 1.05, 1.5]); b.add('paint', ball(14, 10), c, [0, 2.75, 1.65], [.66, .72, .64]);
    for (const s of [-1, 1]) { b.add('paint', ball(12, 8), '#9c8d83', [s * .82, 2.7, 1.45], [.5, .62, .09], [0, s * .5, 0]); b.add('paint', ball(6, 5), '#160c08', [s * .4, 2.92, 2.14], .055); b.add('paint', cyl(.1, 8), '#fff4dd', [s * .3, 2.2, 2.1], [.085, .8, .085], [1.75, 0, 0]); for (const z of [-.85, .85]) b.add('paint', cyl(1, 10), c, [s * .52, 0, z], [.32, 1.6, .34]), b.add('paint', cyl(1, 10), '#e8d9c0', [s * .52, 0, z + .04], [.33, .12, .35]), b.add('gold', ring(.12, 12), GOLD, [s * .52, .42, z], [.33, .5, .35]); }
    b.add('cloth', dome(16), '#c3281c', [0, 2.35, -.1], [1.06, .98, 1.08]); b.add('gold', ring(.05, 24), GOLD, [0, 2.38, -.1], [1.07, 1.2, 1.09]);
    b.add('gold', cyl(1, 6), GOLD, [0, 3.3, -.1], [.62, .14, .8]); for (const x of [-.5, .5]) for (const z of [-.7, .5]) b.add('gold', cyl(1, 6), GOLD, [x, 3.4, z], [.035, .85, .035]); b.add('cloth', lathe([[0, .7], [.3, .5], [.75, .1], [.95, 0]], 12), '#f47b0b', [0, 4.2, -.1]); b.add('gold', ball(8, 6), GOLD, [0, 4.95, -.1], .09);
    b.add('cloth', ball(12, 8), '#c3281c', [0, 3.02, 1.9], [.42, .5, .46]); b.add('gold', ball(8, 6), GOLD, [0, 3.06, 2.36], .09);
  }));
  g.nose = new T.Group(); let par = g.nose; g.nose.position.set(0, 2.5, 2.2); g.seg = [];
  for (let i = 0; i < 6; i++) { const s = part(b => { b.add('paint', cyl(1, 9), c, [0, -.36, 0], [.23 - i * .027, .38, .23 - i * .027]); b.add('paint', ball(8, 6), c, [0, -.36, 0], .225 - i * .027); }); if (i) s.position.y = -.35; par.add(s); g.seg.push(s); par = s; }
  g.add(g.nose); return g;
};
export const mor = () => {
  const g = new T.Group(); g.add(part(b => {
    b.add('paint', ball(10, 8), '#1b5fa8', [0, .42, 0], [.15, .17, .26]); b.add('paint', cyl(.55, 8), '#1b6fc0', [0, .5, .16], [.075, .38, .075], [.2, 0, 0]); b.add('paint', ball(8, 6), '#1b6fc0', [0, .92, .24], [.065, .075, .085]); b.add('paint', cyl(0, 5), '#e8c06a', [0, .91, .3], [.022, .1, .022], [1.57, 0, 0]);
    for (const s of [-1, 0, 1]) b.add('paint', cyl(1, 4), '#2fae8a', [s * .02, .97, .23], [.005, .12, .005], [0, 0, -s * .3]), b.add('paint', cyl(1, 4), '#8a6a3a', [s * .06, 0, 0], [s ? .013 : .001, .3, .013]);
    for (let i = 0; i < 13; i++) { const a = (i - 6) * .2; b.add('leaf', ball(6, 4), i % 2 ? '#1f8a5a' : '#2f9a6a', [Math.sin(a) * .6, .5 + Math.cos(a) * .55, -.28], [.075, .52, .02], [-.15, 0, -a]); b.add('paint', ball(6, 5), '#1b4fa8', [Math.sin(a) * 1.02, .5 + Math.cos(a) * .97, -.3], [.06, .07, .025]); b.add('gold', ball(6, 5), '#ffd35c', [Math.sin(a) * 1.02, .5 + Math.cos(a) * .97, -.285], [.032, .04, .025]); }
  })); return g;
};
