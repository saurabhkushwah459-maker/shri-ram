// राम कथा, लेवल 2 की जगहें: ऋष्यशृंग मुनि का वन-आश्रम, राजमहल के सामने यज्ञशाला, अग्नि और दिव्य पुरुष
import { T, M, Build, part, box, cyl, ball, ring, rock, lathe, plane, rnd, pick, smooth, clamp } from './kit.js';
import { person } from './people.js';
import { janwar } from './janwar.js';
import { walls, C, HALL, tree, jhaad, mala, deep, kalash, ground } from './ayodhya.js';

export const VAN = 800, KUND = [0, -42];
const wall = (x, z, w, d, h = 2) => walls.push([x - w / 2, z - d / 2, x + w / 2, z + d / 2, h]);
// आश्रम तक का रास्ता, और दो पगडंडियाँ जो कहीं नहीं जातीं
export const RAAH = [[0, 44], [0, 32], [-9, 22], [-8, 9], [7, -1], [6, -14], [0, -24], [0, -33]];
const BHATKO = [[[-9, 22], [-19, 17], [-24, 8]], [[7, -1], [18, 3], [25, -4]]];
export const DHVAJ = [[-9, 20.5], [6.6, -1], [4.6, -15.5]];

const segD = (p, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz), 0, 1); return Math.hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dz * t); };
const pathD = p => Math.min(...[RAAH, ...BHATKO].flatMap(l => l.slice(1).map((b, i) => segD(p, l[i], b))));

const dhvaj = (b, x, z, h = 3.6) => { b.add('paint', cyl(.8, 7), C.wood, [x, 0, z], [.07, h, .07]); b.add('gold', ball(8, 6), C.gold, [x, h + .05, z], .11); };
const kutiya = (b, x, z, s, ry) => { wall(VAN + x, z, 4.6 * s, 4.6 * s, 4); b.at([x, 0, z], ry, s, () => {
  b.add('stone', cyl(1, 16), '#c9a27a', [0, 0, 0], [2.7, .3, 2.7]); b.add('paint', cyl(1, 16), '#c98f5c', [0, .25, 0], [2.2, 2.1, 2.2]);
  for (let i = 0; i < 9; i++) { const a = i * .698 + .35; b.add('paint', cyl(1, 5), '#fff0d0', [Math.sin(a) * 2.21, 1.2, Math.cos(a) * 2.21], [.13, .05, .13], [1.57, 0, 0]); }
  for (const [y, r, h, c] of [[2.05, 3.1, 1.1, '#b98a44'], [2.75, 2.35, 1.1, '#cda052'], [3.45, 1.55, 1.3, '#dcb565']]) b.add('leaf', cyl(.18, 14), c, [0, y, 0], [r, h, r]);
  b.add('paint', box(), '#3a1d10', [0, .28, 2.13], [1, 1.75, .16]); for (const q of [-1, 1]) b.add('paint', cyl(1, 6), C.wood, [q * .56, .28, 2.2], [.07, 1.85, .07]); b.add('paint', box(), C.wood, [0, 2.05, 2.2], [1.3, .12, .14]);
  mala(b, [-.6, 2.05, 2.34], [.6, 2.05, 2.34], 9, .25); dhvaj(b, 1.9, 1.9, 3.9); }); };
const bargad = (b, x, z) => { wall(VAN + x, z, 2.6, 2.2, 5); b.at([x, 0, z], 0, 1, () => {
  b.add('paint', cyl(.7, 12), '#6f4a2a', [0, 0, 0], [1.25, 4.6, 1.05]); for (let i = 0; i < 9; i++) { const a = i * .7; b.add('paint', cyl(.5, 6), '#7a5230', [Math.cos(a) * 1, 0, Math.sin(a) * .9], [.34, 1.5, .34], [Math.sin(a) * -.45, 0, Math.cos(a) * .45]); }
  for (let i = 0; i < 6; i++) { const a = i * 1.047; b.add('paint', cyl(.45, 7), '#6f4a2a', [0, 3.6, 0], [.38, 4.4, .38], [Math.sin(a) * .95, 0, -Math.cos(a) * .95]); }
  for (let i = 0; i < 22; i++) { const a = i * 2.4, r = 1.2 + i * .19; b.add('leaf', rock(1), pick(['#3f7a34', '#4f8f3c', '#35692e', '#5f9d42']), [Math.cos(a) * r, 6.2 + Math.sin(i) * .7 - r * .16, Math.sin(a) * r], [1.9, 1.35, 1.9], [rnd(3), rnd(3), 0], 0); }
  for (let i = 0; i < 16; i++) { const a = i * 2.1, r = 1.9 + (i % 5) * .62; if (Math.sin(a) > .55) continue; b.add('paint', cyl(.7, 4), '#8a6238', [Math.cos(a) * r, 2.2 + (i % 3) * .5, Math.sin(a) * r], [.035, 3.4, .035]); }
  b.add('stone', cyl(1, 14), '#d9b88a', [0, 0, .2], [3, .32, 2.9]); }); };
const sasta = (b, x, z, s) => { b.add('paint', cyl(.7, 6), '#6b4728', [x, 0, z], [.3 * s, 2.6 * s, .3 * s]); for (let i = 0; i < 4; i++) { const a = i * 2.1; b.add('leaf', rock(1), pick(['#4a8538', '#5f9d42', '#3a7030', '#74a94a']), [x + Math.cos(a) * .8 * s, (3.1 + i * .55) * s, z + Math.sin(a) * .8 * s], [(1.55 - i * .17) * s, 1.15 * s, (1.55 - i * .17) * s], [rnd(3), rnd(3), 0], 0); } };

export const hiran = (o = {}) => { const g = new T.Group(), c = '#c07a3c'; const bd = part(b => {
  b.add('paint', ball(12, 8), c, [0, .82, 0], [.2, .23, .44]); b.add('paint', ball(10, 6), '#f6e6cc', [0, .72, 0], [.17, .17, .38]); for (let i = 0; i < 12; i++) b.add('paint', ball(5, 4), '#fff0d8', [(i % 2 ? 1 : -1) * .175, .86 + (i % 3) * .05, -.3 + i * .052], .028);
  for (const s of [-1, 1]) for (const z of [-.3, .28]) b.add('paint', cyl(1.4, 6), c, [s * .11, 0, z], [.028, .72, .032]); b.add('paint', ball(6, 5), '#fff6e6', [0, .92, -.45], [.05, .1, .05]); });
  const hd = new T.Group(); hd.position.set(0, .95, .34); hd.add(part(b => { b.add('paint', cyl(.7, 8), c, [0, 0, 0], [.1, .48, .11], [.55, 0, 0]); b.add('paint', ball(10, 8), c, [0, .5, .32], [.095, .1, .17]); b.add('paint', ball(6, 5), '#2a140a', [0, .48, .48], .035);
    for (const s of [-1, 1]) { b.add('paint', ball(6, 4), '#d99a5c', [s * .13, .58, .24], [.085, .03, .05], [0, 0, s * .4]); b.add('paint', ball(6, 5), '#140a06', [s * .085, .53, .36], .022); if (o.sing) { b.add('paint', cyl(.4, 5), '#6b4a2a', [s * .05, .56, .26], [.018, .42, .018], [-.35, 0, -s * .35]); b.add('paint', cyl(.3, 5), '#6b4a2a', [s * .13, .76, .18], [.013, .2, .013], [.3, 0, -s * .7]); } } }));
  g.add(bd, hd); g.hd = hd; return g; };

// ---------- उठाने वाली चीज़ें ----------
export const CHIZ = {
  kalash: () => part(b => { b.add('gold', lathe([[0, 0], [.1, 0], [.08, .05], [.24, .2], [.25, .34], [.12, .46], [.11, .52], [.18, .58], [0, .56]], 16), C.gold, [0, 0, 0]); for (let i = 0; i < 5; i++) b.add('leaf', ball(6, 4), '#3f8a34', [Math.cos(i * 1.257) * .13, .66, Math.sin(i * 1.257) * .13], [.05, .14, .02], [Math.sin(i * 1.257) * .6, -i * 1.257, -Math.cos(i * 1.257) * .6], 0); b.add('paint', ball(10, 8), '#8a5a2e', [0, .68, 0], [.12, .14, .12]); b.add('paint', ring(.16, 14), C.red, [0, .5, 0], [.12, .14, .12]); }),
  lakdi: () => part(b => { for (let i = 0; i < 11; i++) b.add('paint', cyl(1, 6), i % 2 ? '#8a5a2e' : '#a4713c', [-.45, .07 + Math.floor(i / 4) * .11, -.17 + (i % 4) * .115], [.055, .9 + (i % 3) * .06, .055], [0, 0, -1.5708]); for (const x of [-.22, .2]) b.add('paint', ring(.1, 12), C.saf, [x, .18, 0], [.27, .3, .27], [0, 0, 1.57]); }),
  mala: () => part(b => { for (let i = 0; i < 22; i++) { const a = i / 22 * 6.283; b.add('paint', ball(7, 5), i % 2 ? '#ff8a1c' : '#ffcf3a', [Math.cos(a) * .32, .08, Math.sin(a) * .32], .075, 0, 0); } }),
  thali: () => part(b => { b.add('gold', lathe([[0, 0], [.34, 0], [.42, .07], [.4, .07], [.33, .02], [0, .02]], 20), C.gold, [0, 0, 0]); for (const [x, z, c] of [[-.17, .1, '#f4c23a'], [.17, .1, '#c3141c'], [0, -.18, '#fff6e8'], [-.18, -.12, '#ff8a1c']]) { b.add('gold', cyl(1.2, 9), C.gold, [x, .03, z], [.07, .06, .07]); b.add('paint', ball(8, 5), c, [x, .09, z], [.075, .045, .075], 0, 0); } b.add('paint', lathe([[0, 0], [.06, 0], [.1, .05], [0, .03]], 9), '#c96a38', [.14, .03, -.14]); b.add('glow', ball(6, 5), '#ffd870', [.14, .13, -.14], [.022, .05, .022]); }),
  aasan: () => part(b => { for (let i = 0; i < 4; i++) { b.add('cloth', box(), ['#d9b64a', '#c3281c', '#e3c25a', '#f47b0b'][i], [0, i * .075, 0], [.72, .065, .5], [0, (i % 2 - .5) * .12, 0], 0); } }),
  ghada: () => part(b => b.add('paint', lathe([[0, 0], [.13, 0], [.26, .16], [.24, .3], [.2, .34]], 9, 0, 4.6), '#9a5a34', [0, 0, 0], 1, [0, 0, .35])),
  geeli: () => part(b => { for (let i = 0; i < 5; i++) { b.add('paint', cyl(.5, 5), '#5a7a34', [-.35, .05, -.15 + i * .08], [.03, .8, .03], [0, i * .12, -1.5]); for (let k = 0; k < 4; k++) b.add('leaf', ball(5, 4), '#5fae3a', [-.1 + k * .16, .13, -.18 + i * .09], [.09, .02, .05], [0, k, .3], 0); } }),
  khali: () => part(b => b.add('paint', lathe([[0, 0], [.34, 0], [.42, .07], [.4, .07], [.33, .02], [0, .02]], 20), '#8a7a66', [0, 0, 0]))
};
// यज्ञशाला में कौन सी चीज़ कहाँ
export const RAKHO = [['lakdi', 'हवन कुंड के पास', [-1.75, -40.2]], ['kalash', 'वेदी का कोना', [1.9, -43.9]], ['mala', 'यज्ञशाला का द्वार', [0, -37.6]], ['thali', 'पूजा की चौकी', [2.3, -40.3]], ['aasan', 'ऋषियों के बैठने की जगह', [-2.6, -44.2]]];
export const NAAM = { lakdi: 'यज्ञ की सूखी लकड़ियाँ', kalash: 'पवित्र जल का कलश', mala: 'फूलों की माला', thali: 'पूजा की सामग्री', aasan: 'कुश के आसन' };

export const makeYagya = (scene, W, flame, hi) => {
  const Y = W.Y = { flags: [], got: {}, put: {} }, tick = W.tick, van = W.van = new T.Group(); van.visible = false; scene.add(van);
  const add = (o, x, z, ry, par, y = 0, s = 1) => { const p = person(o); p.position.set(x, y, z); p.rotation.y = ry; p.scale.multiplyScalar(s); par.add(p); W.people.push(p); p.home = ry; p.off = false; return p; };

  // ---------- वन और आश्रम ----------
  const b = new Build(40); b.M = new T.Matrix4().makeTranslation(VAN, 0, 0);
  for (let i = -3; i < 3; i++) for (let j = -3; j < 3; j++) b.add('grass', plane(), (i + j) % 2 ? '#7f9f4c' : '#87a853', [i * 40 + 20, -.05, j * 40 + 40], [40, 40, 1], [-1.5708, 0, 0]);
  const pagdandi = (l, w) => l.slice(1).forEach((q, i) => { const p = l[i], dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz), n = Math.ceil(L / 1.1); for (let k = 0; k <= n; k++) b.add('paint', cyl(1, 16), pick(['#cba36c', '#c89f68', '#cea670']), [p[0] + dx * k / n + rnd(-.25, .25), -.045 + rnd(.012), p[1] + dz * k / n + rnd(-.25, .25)], [w * rnd(.85, 1.1), .05, w * rnd(.85, 1.1)], 0, 0); });
  pagdandi(RAAH, 1.6); BHATKO.forEach(l => pagdandi(l, 1.05)); b.add('paint', cyl(1, 26), '#cfa66e', [0, -.04, -35], [12, .055, 9.5], 0, 0);
  const free = (x, z, m) => pathD([x, z]) > m + (z > 32 ? 2.6 : 0) && !(z > 42 && Math.abs(x) < 7) && !(Math.hypot(x / 13.5, (z + 35) / 11) < 1);
  for (let i = 0, n = 0; i < 900 && n < (hi ? 26 : 16); i++) { const x = rnd(-24, 24), z = rnd(-50, 46); if (!free(x, z, 3.1)) continue; n++; const s = rnd(1, 1.7); tree(b, x, z, s, n % 7 === 0 ? 1 : 0); wall(VAN + x, z, .9 * s, .9 * s, 2.4); }
  for (let i = 0, n = 0; i < 900 && n < (hi ? 110 : 70); i++) { const x = rnd(-46, 46), z = rnd(-68, 62); if (!free(x, z, 3.4)) continue; n++; const s = rnd(1.1, 2.1); sasta(b, x, z, s); wall(VAN + x, z, .8 * s, .8 * s, 2.4); }
  for (let i = 0, n = 0; i < 500 && n < 46; i++) { const x = rnd(-26, 26), z = rnd(-48, 46); if (!free(x, z, 2.2)) continue; n++; jhaad(b, x, z, rnd(.7, 1.3)); }
  for (let i = 0, n = 0; i < 300 && n < 16; i++) { const x = rnd(-22, 22), z = rnd(-46, 44); if (!free(x, z, 2)) continue; n++; b.add('stone', rock(1), pick(['#a89a88', '#978a78', '#b8a890']), [x, .15, z], [rnd(.4, .9), rnd(.3, .6), rnd(.4, .8)], [0, rnd(6), 0]); }
  // पहाड़ और दूर के पेड़
  for (let i = 0; i < 12; i++) { const a = i * .5236; b.add('leaf', rock(2), pick(['#6f9258', '#7a9a62', '#628650']), [Math.cos(a) * 105, -10, Math.sin(a) * 105], [34, rnd(18, 32), 30], [0, rnd(6), 0], 0); }
  bargad(b, 0, -39.4); kutiya(b, -9.2, -36.5, .95, .75); kutiya(b, 9.4, -37.5, 1, -.7); kutiya(b, -8.4, -28.4, .68, 1.4);
  // मुनि का आसन, हवन कुंड, दीये
  b.add('stone', cyl(1, 12), C.pale, [0, .3, -36.9], [1.25, .22, .95]); b.add('cloth', cyl(1, 14), '#d9a24a', [0, .52, -36.9], [.95, .05, .75]); for (const s of [-1, 1]) deep(b, s * 1.7, .3, -36.4, .8);
  for (let i = 0; i < 3; i++) b.add('stone', box(), i % 2 ? C.pale : C.brick, [4.6, i * .13, -31.6], [1.5 - i * .26, .13, 1.5 - i * .26]); wall(VAN + 4.6, -31.6, 1.6, 1.6, .5);
  for (const s of [-1, 1]) { dhvaj(b, s * 2.6, -26.2, 4.2); wall(VAN + s * 2.6, -26.2, .4, .4, 4); } mala(b, [-2.6, 4, -26.2], [2.6, 4, -26.2], 24, .8);
  for (const [x, z] of DHVAJ) { dhvaj(b, x + 1.9, z, 4.4); for (let i = 0; i < 6; i++) b.add('paint', ball(6, 4), i % 2 ? '#ff8a1c' : '#ffcf3a', [x + 1.9 + Math.cos(i * 1.05) * .22, .08, z + Math.sin(i * 1.05) * .22], .1, 0, 0); }
  // पानी का छोटा ताल, पगडंडी के अंत में
  b.add('stone', cyl(1, 18), '#a89a78', [-25.5, -.03, 5.5], [4.4, .06, 3.6], 0, 0); b.add('glow', cyl(1, 18), '#4f9fae', [-25.5, 0, 5.5], [3.9, .05, 3.1]); wall(VAN - 25.5, 5.5, 6.6, 5, 1); for (let i = 0; i < 7; i++) { const a = i * 1.7; b.add('leaf', cyl(1, 9), '#4a9a4a', [-25.5 + Math.cos(a) * 2.2, .055, 5.5 + Math.sin(a) * 1.7], [.42, .02, .42], 0, 0); if (i % 2) for (let k = 0; k < 6; k++) b.add('paint', ball(6, 4), '#f490ab', [-25.5 + Math.cos(a) * 2.2 + Math.cos(k * 1.05) * .13, .16, 5.5 + Math.sin(a) * 1.7 + Math.sin(k * 1.05) * .13], [.09, .15, .05], [0, -k * 1.05, .4], 0); }
  b.into(van, { cast: hi });
  const jh = (x, z, h, ry = 0) => { const f = part(q => q.add('cloth', lathe([[0, 0], [.01, 1]], 3), C.saf, [0, 0, 0], .001)), g = new T.Mesh(new T.PlaneGeometry(1.5, .9, 7, 1).translate(.75, 0, 0), new T.MeshLambertMaterial({ color: C.saf, side: T.DoubleSide, emissive: C.saf, emissiveIntensity: .35 })), P = g.geometry.attributes.position, o = P.array.slice(); for (let i = 0; i < P.count; i++) o[i * 3 + 1] *= 1 - o[i * 3] / 1.5 * .75; g.position.set(x, h - .55, z); g.rotation.y = ry; van.add(g); tick.push(t => { if (!van.visible) return; for (let i = 0; i < P.count; i++) { const u = o[i * 3]; P.setY(i, o[i * 3 + 1] + Math.sin(t * 3 + x) * .05 * u); P.setZ(i, Math.sin(u * 4 - t * 6) * .14 * u); } P.needsUpdate = true; }); };
  DHVAJ.forEach(([x, z]) => jh(VAN + x + 1.9, z, 4.4, .3)); for (const s of [-1, 1]) jh(VAN + s * 2.6, -26.2, 4.2, s > 0 ? .2 : Math.PI - .2);
  for (const s of [-1, 1]) flame(VAN + s * 1.7, 1.3, -36.4, .34, van); flame(VAN + 4.6, .75, -31.6, .75, van);
  const rs = { skin: '#b8743f', dhoti: C.saf, sash: C.saf, long: 1, bun: 1, tilak: '#ffcf3a', seat: 1, pose: 'lap' }, MUNI = { ...rs, roop: 'rishyashring', skin: '#c98a5a', dhoti: '#f08a24', sash: '#e8651a', beard: 1, hair: '#2a1a10' };
  Y.muni = add(MUNI, VAN, -36.8, 0, van, .55, 1.1);
  Y.shishya = add({ roop: 'shishya', skin: '#c98a5a', dhoti: '#fff3d8', border: C.saf, sash: C.saf, bun: 1, tilak: '#ffcf3a' }, VAN - 2.8, -24.4, .3, van);
  add({ ...rs, roop: 'rishi3', white: 1, beard: 1.3, old: 1 }, VAN + 4.4, -33.5, .1, van, .02); add({ ...rs, dhoti: '#e8a040', sash: '#e8a040', beard: .9, hair: '#2a1a10', roop: 'rishi1' }, VAN + 6.4, -31.4, -1.5, van, .02); add({ roop: 'shishya', skin: '#d09a68', dhoti: '#f4ead2', sash: C.saf, bun: 1, pose: 'reach' }, VAN - 6.4, -31.6, 2.3, van);
  const RAJA = { skin: '#c98a5a', dhoti: '#f4c23a', border: C.red, sash: C.red, crown: 1, beard: .75, hair: '#3a2a20', mooch: 1, tilak: '#c3141c', gem: 1, shoe: C.gold };
  Y.rajaV = add(RAJA, VAN + 1.5, -33.9, Math.PI + .3, van, 0, 1.06);
  // हिरन
  Y.hiran = [[-11, 25.5, 2.2, 1], [-5.5, 6.5, -1.2, 0], [10.2, -4.5, -2, 1], [5.2, -26.8, -1.8, 0], [-5.2, -26.6, 1.4, 0]].map(([x, z, r, s], i) => { const h = hiran({ sing: s }); h.scale.setScalar(s ? 1.15 : .95); h.position.set(VAN + x, 0, z); h.rotation.y = r; van.add(h); janwar(s ? 'hiran' : 'hirani', van, VAN + x, 0, z, r, { purana: [h], s: s ? 1 : .95, chare: .9 }); tick.push((t, dt, me) => { if (!van.visible) return; const n = me && Math.hypot(me.x - h.position.x, me.z - h.position.z) < 4.5; h.hd.rotation.x += ((n ? -.05 : Math.sin(t * .5 + i * 2) > .1 ? 1.15 : 0) - h.hd.rotation.x) * Math.min(1, dt * 2.5); h.hd.rotation.y = n ? Math.sin(t * 1.4 + i) * .25 : Math.sin(t * .7 + i) * .15; }); return h; });

  // ---------- यज्ञशाला ----------
  const ms = W.mandap = new T.Group(); W.city.add(ms); const m = new Build(1e6), [KX, KZ] = KUND, H = 4.7, R = 4.35; m.M = new T.Matrix4().makeTranslation(KX, 0, KZ);
  m.add('pave', box(), '#f8e0b0', [0, 0, 0], [9.6, .05, 9.6]);
  for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; m.add('paint', ball(8, 4), i % 2 ? '#fff6e8' : '#c3281c', [Math.cos(a) * 1.72, .06, Math.sin(a) * 1.72], [.17, .01, .1], [0, -a, 0], 0); m.add('paint', ball(8, 4), i % 2 ? '#f47b0b' : '#ffd23c', [Math.cos(a) * 2.05, .06, Math.sin(a) * 2.05], [.13, .01, .13], [0, -a, 0], 0); }
  for (let i = 0; i < 4; i++) m.add('stone', box(), ['#b5633c', '#f7ead0', '#b5633c', '#f7ead0'][i], [0, .03 + i * .15, 0], [2.5 - i * .3, .15, 2.5 - i * .3]); m.add('paint', box(), '#2a120a', [0, .58, 0], [1.25, .06, 1.25]); for (let i = 0; i < 4; i++) for (const q of [-.5, 0, .5]) m.add('paint', ball(6, 4), '#ff8a1c', [i < 2 ? q * 1.6 : (i % 2 ? .8 : -.8), .66, i < 2 ? (i ? .8 : -.8) : q * 1.6], .09, 0, 0);
  for (const x of [-1, 1]) for (const z of [-1, 0, 1]) { if (!z) continue; const X = x * R, Z = z * R; wall(KX + X, KZ + Z, .5, .5, 4.6); m.add('carve', box(), C.sand, [X, 0, Z], [.62, .3, .62]); m.add('paint', cyl(.92, 10), '#c98a3a', [X, .3, Z], [.14, H - .3, .14]); for (let i = 0; i < 14; i++) m.add('paint', ball(6, 4), i % 2 ? '#ff8a1c' : '#ffd23c', [X + Math.cos(i * .9) * .18, .6 + i * .29, Z + Math.sin(i * .9) * .18], .1, 0, 0); m.at([X, .3, Z + (z > 0 ? .0 : 0)], 0, 1, () => {}); for (let i = 0; i < 5; i++) m.add('leaf', ball(7, 4), '#4f9a3a', [X + Math.cos(i * 1.257) * .42, 3.1, Z + Math.sin(i * 1.257) * .42], [.52, .03, .13], [0, -i * 1.257, -.5], 0); }
  // छत: पीला कपड़ा, ऊपर उठा हुआ, बीच से धुआँ निकलने की जगह
  for (const [w, y0, y1, c0] of [[4.9, H, H + 1.05, '#f4a52a'], [3, H + 1.05, H + 1.75, '#e8651a']]) for (let k = 0; k < 4; k++) m.add('cloth', lathe([[1, 0], [.61, 1]], 1, -.7854, 1.5708), k % 2 ? c0 : '#ffcf5a', [0, y0, 0], [w * 1.4142, y1 - y0, w * 1.4142], [0, k * 1.5708, 0], 0);
  for (let k = 0; k < 4; k++) m.at([0, 0, 0], k * 1.5708, 1, () => { m.add('paint', box(), '#8a4a1e', [0, H - .1, R], [R * 2 + .5, .14, .16]); for (let i = 0; i < 17; i++) m.add('cloth', cyl(0, 3), [C.red, '#ffd23c', C.saf][i % 3], [-R - .35 + i * .565, H + .02, 4.86], [.3, .42, .03], [3.14, 0, 0], 0); if (k !== 0) for (let i = 0; i < 3; i++) mala(m, [-R + i * R * 2 / 3, H - .1, R + .1], [-R + (i + 1) * R * 2 / 3, H - .1, R + .1], 13, .55); });
  kalash(m, 0, H + 1.75, 0, .01); for (const x of [-1, 1]) for (const z of [-1, 1]) kalash(m, x * R, H + .55, z * R, .4);
  // चौकी, दीये, आम के पत्तों का तोरण
  m.add('paint', box(), '#8a4a1e', [2.35, .05, 1.65], [.95, .3, .7]); m.add('cloth', box(), C.red, [2.35, .35, 1.65], [1, .03, .76]); wall(KX, KZ, 2.7, 2.7, 1); wall(KX + 2.35, KZ + 1.65, .9, .7, .8);
  for (const s of [-1, 1]) { deep(m, s * 3.5, .05, 3.6, 1); flame(KX + s * 3.5, 1.35, KZ + 3.6, .36, ms); deep(m, s * 3.5, .05, -3.6, 1); flame(KX + s * 3.5, 1.35, KZ - 3.6, .36, ms); }
  m.into(ms, { cast: hi });
  // रखने की जगहों पर रखी हुई चीज़ें
  const lay = { lakdi: [[-1.75, .05, 1.8], .5], kalash: [[1.9, .05, -1.9], 0], thali: [[2.35, .38, 1.65], 0], mala: null, aasan: null };
  for (const k in lay) { let g; if (k === 'mala') g = part(q => { for (let i = 0; i < 3; i++) mala(q, [KX - R + i * R * 2 / 3, H - .1, KZ + R + .1], [KX - R + (i + 1) * R * 2 / 3, H - .1, KZ + R + .1], 13, .55); for (const s of [-1, 1]) mala(q, [KX + s * (R - .2), H - .2, KZ + R + .1], [KX + s * (R - .25), 1.4, KZ + R + .1], 13, .02); }); else if (k === 'aasan') g = part(q => { for (const [x, z] of AAS) q.add('cloth', box(), '#d9b64a', [KX + x, .05, KZ + z], [.95, .05, .85], [0, 0, 0], 0), q.add('cloth', box(), C.red, [KX + x, .06, KZ + z], [1, .035, .9], [0, 0, 0], 0); }); else { g = CHIZ[k](); g.position.set(KX + lay[k][0][0], lay[k][0][1], KZ + lay[k][0][2]); g.rotation.y = lay[k][1]; } g.visible = false; ms.add(g); Y.put[k] = g; }

  // अग्नि: लपटें, चिनगारियाँ, रोशनी
  const F = Y.agni = { k: 0, to: 0, sona: 0 }, fl = []; for (let i = 0; i < 9; i++) { const a = i * 2.4, r = i ? .16 + (i % 3) * .13 : 0, f = flame(KX + Math.cos(a) * r, .7, KZ + Math.sin(a) * r, 0, ms); f.k0 = i ? .75 + (i % 4) * .17 : 1.7; f.visible = false; fl.push(f); }
  const lt = new T.PointLight('#ff9a3c', 0, 16, 1.5); lt.position.set(KX, 1.9, KZ); ms.add(lt);
  const N = hi ? 90 : 45, sp = new Float32Array(N * 3), sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(sp, 3)); const spk = new T.Points(sg, new T.PointsMaterial({ color: '#ffc860', size: .075, transparent: true, opacity: .95, blending: T.AdditiveBlending, depthWrite: false })); spk.frustumCulled = false; ms.add(spk);
  const gT = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 2, 64, 64, 64); g.addColorStop(0, '#fff2c0'); g.addColorStop(.25, '#ffce60aa'); g.addColorStop(.6, '#ff9a2a40'); g.addColorStop(1, '#ff7a0000'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; })();
  const abha = new T.Sprite(new T.SpriteMaterial({ map: gT, blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); abha.position.set(KX, 2.2, KZ - .5); abha.scale.setScalar(8); ms.add(abha); Y.glow = gT;
  tick.push((t, dt) => { if (!W.city.visible || !ms.visible) return; F.k += (F.to - F.k) * Math.min(1, dt * 2.4); const k = F.k; fl.forEach((f, i) => { f.visible = k > .02; f.s = f.k0 * k * (1 + (i ? .12 : .08) * Math.sin(t * 9 + i * 2)); f.position.y = .62 + f.s * .5; }); lt.intensity = k * 8 * (1 + Math.sin(t * 13) * .1 + Math.sin(t * 23) * .06) + F.sona * 2.5; spk.visible = k > .05; if (spk.visible) { for (let i = 0; i < N; i++) { const q = (t * (.35 + (i % 5) * .07) + i / N * 9.1) % 1, a = i * 2.4 + q * 2; sp[i * 3] = KX + Math.cos(a) * (.2 + q * .75); sp[i * 3 + 1] = .7 + q * (1.6 + k * 2.4); sp[i * 3 + 2] = KZ + Math.sin(a) * (.2 + q * .75); } sg.attributes.position.needsUpdate = true; } abha.material.opacity = F.sona * .36; abha.scale.setScalar(7 + Math.sin(t * 2) * .4); });

  // यज्ञ में बैठे लोग
  const G = Y.log = []; const y = (...a) => { const p = add(...a); G.push(p); return p; };
  Y.muniY = y(MUNI, KX, KZ - 2.75, 0, ms, .1, 1.05); Y.rajaY = y({ ...RAJA, seat: 1, pose: 'namaste' }, KX - 2.45, KZ + .1, 1.57, ms, .1, 1.06);
  y({ ...rs, roop: 'rishi3', white: 1, beard: 1.4, old: 1 }, KX - 2.3, KZ - 2.4, .75, ms, .1); y({ ...rs, dhoti: '#e8a040', sash: '#e8a040', beard: .8, hair: '#2a1a10', roop: 'rishi2' }, KX + 2.75, KZ - 2.35, -.8, ms, .1);
  const V = Y.vashY = y({ skin: '#b8743f', dhoti: C.saf, sash: C.saf, white: 1, beard: 1.5, long: 1, bun: 1, old: 1, tilak: '#ffcf3a', seat: 1, pose: 'namaste' }, KX + 2.9, KZ - .5, -1.4, ms, .1); void V;
  const praja = [{ roop: 'mataji', skin: '#d09a68', fem: 1, dhoti: '#c3281c', border: C.gold, blouse: '#2f8a5a', odh: '#f4a52a' }, { roop: 'grihastha', skin: '#b8743f', dhoti: '#fff3d8', border: C.red, sash: C.saf, turban: C.saf, mooch: 1 }, { roop: 'bachcha', skin: '#c98a5a', dhoti: '#ffd23c', border: C.red, sash: C.red, child: 1 }, { roop: 'nagar2', skin: '#c98a5a', fem: 1, dhoti: '#1f6a9a', border: C.gold, blouse: C.saf, odh: '#6fb0d8' }, { roop: 'kisan', skin: '#a5673a', dhoti: '#f4ead2', turban: '#e8d9b0', white: 1, mooch: 1 }];
  [[-5.8, -1], [-6.1, .8], [-5.7, 2.2], [5.9, 0], [6.1, 1.8], [-5.6, -2.8], [5.8, -2]].forEach(([x, z], i) => y({ ...praja[i % 5], pose: 'namaste' }, KX + x, KZ + z, Math.atan2(-x, -z), ms));
  G.forEach(p => { p.off = true; p.visible = false; });
  Y.sabha = v => G.forEach(p => { p.off = !v; p.visible = v; });
  // महाराज खड़े: पायस लेते और महल जाते हुए
  Y.raja = add(RAJA, KX - 1.9, KZ + 1.7, 2.6, W.city, 0, 1.06); Y.raja.off = true;

  // पायस का स्वर्ण पात्र
  const patra = () => { const g = part(q => { q.add('gold', lathe([[0, 0], [.13, 0], [.1, .04], [.24, .14], [.3, .3], [.27, .31], [.2, .17], [0, .1]], 18), '#ffc83c', [0, 0, 0]); q.add('paint', ball(14, 6), '#fffaf0', [0, .24, 0], [.255, .075, .255]); q.add('paint', ball(6, 4), '#ff9a2a', [.07, .31, .05], .02); q.add('paint', ball(6, 4), '#ff9a2a', [-.06, .31, -.04], .02); }); const s = new T.Sprite(new T.SpriteMaterial({ map: gT, blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity: .55 })); s.scale.setScalar(1.3); s.position.y = .25; g.add(s); return g; }; Y.patra = patra;
  // दिव्य पुरुष: अग्नि जैसा तेज, लाल वस्त्र, दोनों हाथों में स्वर्ण पात्र
  const d = Y.divya = add({ roop: 'divya', skin: '#e0954a', dhoti: '#c3141c', border: C.gold, sash: '#e8341c', crown: 1, hair: '#3a1a0a', long: 1, tilak: '#ffe08a', gem: 1, beard: .5, mooch: 1, pose: 'patra' }, KX, KZ - .2, 0, ms, -2.6, 1.3); d.off = true;
  const dt0 = patra(); dt0.position.set(0, 1.1, .5); d.add(dt0); d.patra = dt0; d.traverse(o => { if (o.isMesh && o.material.emissive && o.parent !== dt0) { o.material = o.material.clone(); o.material.emissive.set('#ff8a1c'); o.material.emissiveIntensity = .12; } });
  for (const [k, r] of [[0, 1.5], [1, 1.9]]) { const s = new T.Mesh(new T.RingGeometry(.44 + k * .1, .47 + k * .12, 40), new T.MeshBasicMaterial({ color: '#ffd870', transparent: true, opacity: .8 - k * .35, side: T.DoubleSide, blending: T.AdditiveBlending, depthWrite: false })); s.position.set(0, 1.68, -.22); d.add(s); void r; }

  // ---------- दरबार की रानियाँ ----------
  const rani = (o, x, z) => { const p = add({ fem: 1, gem: 1, border: C.gold, ...o }, HALL + x, z, Math.PI, W.hall, 0, 1.0); const c = part(q => { q.add('gold', lathe([[.165, 0], [.175, .03], [.13, .09], [.06, .17], [0, .2]], 16), C.gold, [0, .1, -.01]); q.add('paint', ball(7, 5), '#c3141c', [0, .15, .15], [.02, .03, .015]); }); p.head.add(c); p.visible = false; p.off = true; return p; };
  Y.rani = [['महारानी कौशल्या', rani({ skin: '#d9a878', dhoti: '#f4c23a', blouse: '#c3281c', odh: '#ffd870' }, -1.9, -7.6)], ['महारानी सुमित्रा', rani({ roop: 'sumitra', skin: '#c98a5a', dhoti: '#2f8a5a', blouse: '#f47b0b', odh: '#8fce9a' }, 0, -7), ], ['महारानी कैकेयी', rani({ roop: 'kaikeyi', skin: '#d9a878', dhoti: '#a81f5a', blouse: '#f4c23a', odh: '#f08ab0' }, 1.9, -7.6)]];
  Y.rajaH = add(RAJA, HALL, -11.2, 0, W.hall, 0, 1.08); Y.rajaH.off = true; Y.rajaH.visible = false;
  for (const r of [Y.raja, Y.rajaH]) { const p = patra(); p.position.set(0, 1.1, .46); p.visible = false; r.add(p); r.patra = p; }
  return Y;
};
// ऋषियों के आसन (यज्ञकुंड से दूरी)
const AAS = [[0, -2.75], [-2.3, -2.4], [2.75, -2.35], [2.9, -.5], [-2.45, .1], [1.75, 2.75]];
export const SEAT = [KUND[0] + 1.75, KUND[1] + 2.75];
