// अयोध्या नगरी: द्वार, राजमार्ग, सरयू घाट, बाज़ार, महल और दरबार
import { T, M, Build, part, box, cyl, ball, dome, ring, rock, lathe, onion, plane, rnd, pick, smooth, clamp } from './kit.js';
import { imaratLoad } from './mahal.js';
import { person, cow, hathi, mor } from './people.js';
import { janwar } from './janwar.js';

export const walls = [];            // [x0,z0,x1,z1,h] जिनसे टकराते हैं
const wall = (x, z, w, d, h = 9) => walls.push([x - w / 2, z - d / 2, x + w / 2, z + d / 2, h]);
const C = { cream: '#f2dcb4', sand: '#e6bd84', rose: '#dc9a78', ochre: '#e3a550', pale: '#f7ead0', wood: '#6b3a1c', dark: '#3a1d10', gold: '#f0b23a', saf: '#f47b0b', red: '#c3281c', brick: '#b5633c' };
export const SUN = new T.Vector3(.72, .42, .5).normalize();
export const HALL = 400;            // दरबार शहर से दूर, अलग कमरे में

// ज़मीन की ऊँचाई
export const ground = (x, z) => {
  if (x > 600) return 0;
  if (x > 300) return z < -16.5 ? 1.05 : z < -13 ? Math.min(3, Math.floor((-13 - z) / 1.17 + 1)) * .35 : 0;
  if (x < -41 && z > -26 && z < 48) return -Math.min(9, Math.floor((-41 - x) / 1.15 + 1)) * .26;
  if (Math.abs(x) < 15 && z < -49) return Math.min(6, Math.floor((-49 - z) / .9 + 1)) * .27;
  return 0;
};
export const WATER = -2.05;

// ---------- हिस्से ----------
const flags = [];
const flag = (b, x, y, z, h = 2.4, c = C.saf) => {
  b.add('gold', cyl(1, 6), C.gold, [x, y, z], [.045, h, .045]); b.add('gold', ball(8, 6), C.gold, [x, y + h, z], .1);
  const p = new T.Vector3(x, y + h - .15, z).applyMatrix4(b.M); flags.push([p, h * .75, c, b.naam || 0]);
};
const kalash = (b, x, y, z, s = 1) => b.add('gold', lathe([[0, 0], [.34, .02], [.2, .16], [.48, .42], [.4, .72], [.16, .86], [.24, .98], [.07, 1.2], [0, 1.65]], 12), C.gold, [x, y, z], s);
const chhatri = (b, x, y, z, s = 1, c = C.cream, top = C.rose) => b.at([x, y, z], 0, s, () => {
  b.add('carve', cyl(1, 8), c, [0, 0, 0], [1.25, .22, 1.25]);
  for (let i = 0; i < 6; i++) { const a = i * 1.0472; b.add('stone', cyl(.85, 7), C.pale, [Math.cos(a), .2, Math.sin(a)], [.12, 1.5, .12]); }
  b.add('carve', cyl(.86, 12), c, [0, 1.68, 0], [1.42, .2, 1.42]); b.add('stone', onion(), top, [0, 1.86, 0], [.98, .82, .98]); kalash(b, 0, 3.3, 0, .52);
});
const pillar = (b, x, y, z, h, r = .32, c = C.pale) => {
  b.add('carve', box(), C.sand, [x, y, z], [r * 3, h * .09, r * 3]); b.add('stone', lathe([[1.25, 0], [1.25, .05], [.95, .1], [1, .5], [.86, .86], [1.15, .92], [1.4, 1]], 12), c, [x, y + h * .08, z], [r, h * .84, r]);
  b.add('gold', ring(.12, 14), C.gold, [x, y + h * .5, z], [r * 1.02, r, r * 1.02]); b.add('carve', box(), C.sand, [x, y + h * .91, z], [r * 3.2, h * .09, r * 3.2]);
};
// मेहराब वाला दरवाज़ा या खिड़की (दीवार से थोड़ा बाहर)
const archG = (() => { let g; return () => g ??= (() => { const s = new T.Shape(); s.moveTo(-.5, 0); s.lineTo(-.5, .62); s.quadraticCurveTo(-.48, .86, -.2, .9); s.quadraticCurveTo(-.04, .93, 0, 1); s.quadraticCurveTo(.04, .93, .2, .9); s.quadraticCurveTo(.48, .86, .5, .62); s.lineTo(.5, 0); return new T.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false, curveSegments: 5 }).toNonIndexed(); })(); })();
const door = (b, x, y, z, w, h, ry = 0, col = C.wood) => b.at([x, y, z], ry, 1, () => {
  b.add('carve', archG(), C.pale, [0, 0, -.02], [w * 1.28, h * 1.13, .1]); b.add('paint', archG(), C.dark, [0, 0, .05], [w * 1.02, h * 1.01, .05]); b.add('paint', archG(), col, [0, 0, .08], [w * .93, h * .95, .04]);
  b.add('paint', box(), C.dark, [0, 0, .115], [.035, h * .86, .02]); for (const s of [-1, 1]) b.add('gold', ring(.2, 10), C.gold, [s * w * .13, h * .45, .14], .075, [1.57, 0, 0]);
});
const jharokha = (b, x, y, z, ry = 0, s = 1, top = C.rose) => b.at([x, y, z], ry, s, () => {
  b.add('carve', lathe([[0, -.55], [.35, -.35], [.62, 0]], 8), C.sand, [0, 0, .1], [1, 1, .8]); b.add('carve', box(), C.pale, [0, 0, .1], [1.35, .5, .85]);
  b.add('paint', box(), '#4a2414', [0, .5, .02], [1.1, .95, .5]); for (const q of [-.6, 0, .6]) b.add('stone', cyl(1, 6), C.pale, [q, .5, .46], [.055, .95, .055]);
  b.add('carve', box(), C.sand, [0, 1.42, .12], [1.55, .12, 1]); b.add('stone', onion(), top, [0, 1.52, .1], [.6, .42, .48]); kalash(b, 0, 2.24, .1, .28);
});
const mala = (b, a, z, n = 16, sag = .8, r = .13) => { for (let i = 0; i <= n; i++) { const t = i / n, q = (t * 2 - 1); b.add('paint', ball(6, 4), i % 2 ? '#ff8a1c' : '#ffcf3a', [a[0] + (z[0] - a[0]) * t, a[1] + (z[1] - a[1]) * t - (1 - q * q) * sag, a[2] + (z[2] - a[2]) * t], r, 0, 0); } };

const house = (b, x, z, w, d, h, ry, col, k) => {
  const sw = Math.abs(Math.cos(ry)) > .7; wall(x, z, sw ? w : d, sw ? d : w, h);
  b.at([x, 0, z], ry, 1, () => {
    const two = h > 5, zf = d / 2;
    b.add('carve', box(), C.sand, [0, 0, 0], [w + .35, .55, d + .35]); b.add('stone', box(), col, [0, .5, 0], [w, h - .5, d]);
    b.add('carve', box(), C.pale, [0, 3.2, 0], [w + .28, .35, d + .28]); b.add('carve', box(), C.pale, [0, h - .1, 0], [w + .55, .42, d + .55]);
    const n = Math.floor(w / .95); for (let i = 0; i < n; i++) for (const s of [-1, 1]) b.add('stone', cyl(.55, 4), C.pale, [-w / 2 + (i + .5) * w / n, h + .3, s * (d / 2 + .05)], [.32, .5, .2], [0, .785, 0]);
    door(b, 0, .1, zf, 1.35, 2.5, 0, pick([C.wood, '#2f5d62', '#7a2a1a'])); b.add('carve', box(), C.sand, [0, 0, zf + .55], [2.1, .16, 1]);
    for (const s of [-1, 1]) if (w > 5) { b.add('paint', archG(), '#5a2d18', [s * w * .32, 1.25, zf - .02], [.85, 1.3, .08]); b.add('carve', box(), C.pale, [s * w * .32, 1.08, zf + .06], [1.15, .16, .25]); b.add('cloth', box(), pick([C.red, C.saf, '#2f7a6a', '#c79a2c']), [s * w * .32, 2.72, zf + .42], [1.35, .05, .95], [.42, 0, 0]); }
    if (two) for (const q of w > 7 ? [-1, 0, 1] : [-.62, .62]) jharokha(b, q * w * .32, 4, zf, 0, .92, pick([C.rose, C.ochre, C.brick]));
    if (k % 3 === 0) chhatri(b, 0, h + .3, 0, .92, C.pale, pick([C.rose, C.saf, C.ochre])); else if (k % 3 === 1) { for (const s of [-1, 1]) chhatri(b, s * (w / 2 - .9), h + .3, d / 2 - .9, .52, C.pale, C.ochre); } else { b.add('paint', cyl(1, 5), C.wood, [w * .25, h + .3, 0], [.05, 1.9, .05]); b.add('paint', cyl(1, 5), C.wood, [-w * .25, h + .3, 0], [.05, 1.9, .05]); for (let i = 0; i < 4; i++) b.add('cloth', box(), pick([C.saf, C.red, '#2f7a8a', '#e8c23a', '#f4ead2']), [-w * .17 + i * w * .11, h + .85, 0], [w * .1, 1.15, .03]); }
    if (k % 4 === 0) mala(b, [-w / 2, 3.15, zf + .3], [0, 3.15, zf + .3], 11, .45), mala(b, [0, 3.15, zf + .3], [w / 2, 3.15, zf + .3], 11, .45);
    b.add('paint', lathe([[0, 0], [.2, 0], [.33, .22], [.28, .42], [.16, .5], [.22, .58]], 10), '#a8512a', [w / 2 - .5, .55, zf + .42], .9);
  });
};

// नागर शैली का शिखर
const shikhar = (b, x, y, z, w, h, col, mini = true) => b.at([x, y, z], 0, 1, () => {
  const n = 11; for (let i = 0; i < n; i++) { const t = i / n, k = w * (1 - Math.pow(t, 1.9) * .74), H = h / n; b.add('carve', box(), col, [0, t * h, 0], [k, H * .86, k]); b.add('stone', box(), C.pale, [0, t * h + H * .82, 0], [k * 1.05, H * .2, k * 1.05]); b.add('carve', box(), col, [0, t * h, 0], [k * 1.13, H * .86, k * .52]); b.add('carve', box(), col, [0, t * h, 0], [k * .52, H * .86, k * 1.13]); }
  b.add('stone', cyl(1, 12), C.pale, [0, h, 0], [w * .16, h * .04, w * .16]); b.add('carve', ball(18, 8), C.sand, [0, h * 1.07, 0], [w * .27, h * .045, w * .27]); kalash(b, 0, h * 1.1, 0, w * .17);
  if (mini) for (const [q, r] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) shikhar(b, q * w * .52, 0, r * w * .52, w * .42, h * .52, col, false);
});
const mandir = (b, x, z, s, col = C.sand, solid = true, ry = 0) => {
  if (solid) wall(x, z, 8.6 * s, 8.6 * s, 12);
  b.at([x, 0, z], ry, s, () => {
    b.add('carve', box(), C.sand, [0, 0, 0], [10, .5, 10]); b.add('stone', box(), C.pale, [0, .5, 0], [9, .5, 9]); b.add('carve', box(), col, [0, 1, -.8], [6, 4, 6]); b.add('carve', box(), C.pale, [0, 4.9, -.8], [6.6, .45, 6.6]);
    shikhar(b, 0, 5.3, -.8, 5.2, 10, col); flag(b, 0, 18, -.8, 3);
    for (const X of [-2.6, -.95, .95, 2.6]) pillar(b, X, 1, 3.7, 3.2, .22); b.add('carve', box(), C.sand, [0, 4.15, 3.1], [6.6, .4, 2.4]); b.add('stone', onion(), C.rose, [0, 4.5, 3.1], [1.9, 1, 1.1]); kalash(b, 0, 6.2, 3.1, .5);
    door(b, 0, 1, 2.2, 1.5, 2.8); for (let i = 0; i < 3; i++) b.add('stone', box(), C.pale, [0, i * .3, 5.3 - i * .35], [3.2, .33, 1]);
    mala(b, [-2.6, 4.1, 3.95], [0, 4.1, 3.95], 13, .6); mala(b, [0, 4.1, 3.95], [2.6, 4.1, 3.95], 13, .6);
  });
};
const tree = (b, x, z, s = 1, kind = 0) => b.at([x, 0, z], rnd(6), s, () => {
  if (kind === 1) { for (let i = 0; i < 7; i++) b.add('paint', cyl(.94, 7), i % 2 ? '#9a7448' : '#86623a', [Math.sin(i * .16) * .5, i * .95, 0], [.2 - i * .012, 1, .2 - i * .012]); for (let i = 0; i < 9; i++) { const a = i * .698; for (let k = 0; k < 4; k++) b.add('leaf', rock(0), k % 2 ? '#5d9a3a' : '#4c8a34', [.45 + Math.cos(a) * (.4 + k * .52), 6.8 + Math.sin(k * .9) * .32 - k * k * .13, Math.sin(a) * (.4 + k * .52)], [.42, .07, .15], [0, -a, -.12 - k * .22], 0); } return; }
  b.add('paint', cyl(.62, 8), '#7a5230', [0, 0, 0], [.34, 2.3, .34]); for (const q of [-1, 1]) b.add('paint', cyl(.6, 6), '#7a5230', [q * .1, 1.6, 0], [.17, 1.5, .17], [.2 * q, 0, -q * .6]);
  const cs = kind === 2 ? ['#e88a2a', '#f0a838', '#d9701f'] : ['#4f8f3c', '#69a544', '#3f7a34', '#7fb34c'];
  for (const [X, Y, Z, r] of [[0, 3.5, 0, 1.5], [1.1, 3.1, .3, 1.05], [-1.1, 3.2, -.2, 1.1], [.2, 3.2, 1.1, 1.05], [-.2, 3.1, -1.1, 1], [.3, 4.5, .1, 1], [1.2, 3.9, .9, .62], [-1.2, 4, .7, .66], [.9, 4, -1, .66], [-.8, 2.6, 1.2, .6], [1.6, 2.7, -.6, .55], [-1.7, 2.8, -.8, .58], [0, 2.7, -1.6, .6]]) b.add('leaf', rock(1), pick(cs), [X, Y, Z], [r, r * .82, r], [rnd(3), rnd(3), 0], 0);
  if (kind === 0) for (let i = 0; i < 6; i++) b.add('paint', ball(6, 5), '#ffb52e', [rnd(-1.5, 1.5), rnd(2.4, 3), rnd(-1.5, 1.5)], [.1, .14, .1], 0, 0);
});
const jhaad = (b, x, z, s = 1) => { for (let i = 0; i < 4; i++) b.add('leaf', rock(0), pick(['#5a9440', '#6fa84a', '#437f38']), [x + rnd(-.4, .4) * s, .25 * s, z + rnd(-.4, .4) * s], rnd(.35, .6) * s, [rnd(3), rnd(3), 0], 0); for (let i = 0; i < 6; i++) b.add('paint', ball(5, 4), pick(['#ff8a1c', '#f490ab', '#fff2c8', '#e8361f']), [x + rnd(-.7, .7) * s, rnd(.4, .75) * s, z + rnd(-.7, .7) * s], .085, 0, 0); };
const deep = (b, x, y, z, s = 1) => { b.add('gold', lathe([[0, 0], [.3, 0], [.1, .12], [.08, .8], [.32, .95], [.36, 1.05], [.05, 1.0]], 10), C.gold, [x, y, z], s); };

// दुकान: 0 फूल, 1 बर्तन और दीये, 2 फल, 3 कपड़े, 4 गहने
export const SHOPS = [['फूल', 25, -1.4, 0], ['बर्तन', 32, -1.4, 0], ['फल', 39, -1.4, 0], ['कपड़े', 28.5, 13.6, Math.PI], ['गहने', 36, 13.6, Math.PI]];
const shop = (b, k, x, z, ry) => {
  wall(x, z, 5, 2.6, 3.3);
  b.at([x, 0, z], ry, 1, () => {
    const cl = [['#f47b0b', '#fff0cf'], ['#b3261a', '#f4d9a0'], ['#2f8a5a', '#fff0cf'], ['#7a3a8a', '#f7d9a0'], ['#1f6a9a', '#fff0cf']][k];
    for (const X of [-2.3, 2.3]) for (const Z of [-1.1, 1.3]) b.add('paint', cyl(1, 6), C.wood, [X, 0, Z], [.07, Z > 0 ? 2.45 : 3.1, .07]);
    for (let i = 0; i < 8; i++) { b.add('cloth', box(), cl[i % 2], [-2.27 + i * .65, 2.72, .15], [.65, .05, 3.1], [.25, 0, 0], 0); b.add('cloth', cyl(.3, 4), cl[i % 2], [-2.27 + i * .65, 2.34, 1.66], [.33, .2, .05], [3.14, 0, 0], 0); }
    b.add('stone', box(), C.sand, [0, 0, 0], [4.7, .75, 1.9]); b.add('cloth', box(), cl[0], [0, .75, .1], [4.75, .06, 2]); b.add('cloth', box(), cl[0], [0, .3, 1.09], [4.7, .48, .04]);
    const tokri = X => b.add('paint', lathe([[0, 0], [.4, 0], [.52, .28], [.46, .3], [.36, .08], [0, .06]], 12), '#a8743a', [X, .8, .35]);
    if (k === 0) { [-1.7, -.6, .5, 1.6].forEach((X, i) => { tokri(X); for (let q = 0; q < 26; q++) { const a = rnd(6.28), r = rnd(.4); b.add('paint', ball(6, 4), [['#ff8a1c', '#ffb52e'], ['#f4648a', '#ffb0c4'], ['#ffd93a', '#fff0a0'], ['#fff6e8', '#f2d9d9']][i][q % 2], [X + Math.cos(a) * r, 1.08 + (.4 - r) * .5, .35 + Math.sin(a) * r], .085, 0, 0); } }); for (let i = 0; i < 7; i++) if (i !== 3) mala(b, [-2 + i * .66, 2.5, -.6], [-2 + i * .66 + .4, 2.5, -.6], 14, 1.05); }
    if (k === 1) { for (let i = 0; i < 9; i++) if (i !== 2 && i !== 7) b.add('paint', lathe([[0, 0], [.2, 0], [.34, .22], [.28, .44], [.15, .52], [.2, .6], [.14, .6]], 12), pick(['#b8542a', '#a4461f', '#c96a38']), [-1.9 + (i % 5) * .95, .8 + (i > 4 ? 0 : .02), i > 4 ? .75 : -.25], rnd(.8, 1.15)); for (let i = 0; i < 8; i++) b.add('paint', lathe([[0, 0], [.09, 0], [.15, .07], [.12, .07], [0, .03]], 9), '#c96a38', [-1.5 + i * .4, .8, 1], 1.1); for (const X of [-2.9, 2.9]) b.add('paint', lathe([[0, 0], [.35, 0], [.6, .45], [.48, .85], [.25, 1], [.36, 1.15]], 14), '#b8542a', [X, 0, .8]); }
    if (k === 2) [['#e8361f', .1], ['#ffc02e', .12], ['#7fb34c', .11], ['#f47b0b', .1]].forEach(([c, r], i) => { const X = -1.7 + i * 1.12; tokri(X); for (let q = 0; q < 18; q++) { const a = q * 2.4, d = .4 * Math.sqrt(1 - q / 19); b.add('paint', ball(8, 6), c, [X + Math.cos(a) * d * .9, 1.05 + q * .015, .35 + Math.sin(a) * d * .9], [r, i === 1 ? r * 1.4 : r, r]); } if (i % 2) for (let q = 0; q < 6; q++) b.add('paint', cyl(.4, 6), '#ffdc4a', [X - .3 + q * .1, 1.9, -.5], [.05, .4, .05], [0, 0, -.5 + q * .2]); });
    if (k === 3) { for (let i = 0; i < 12; i++) b.add('cloth', cyl(1, 10), ['#c3281c', '#f47b0b', '#e8c23a', '#2f8a5a', '#1f6a9a', '#a83a7a'][i % 6], [-2 + (i % 6) * .7 + .3, .92 + Math.floor(i / 6) * .24, .35], [.13, .62, .13], [0, 0, 1.57]); ['#c3281c', '#f4c23a', '#1f6a9a', '#2f8a5a', '#a83a7a'].forEach((c, i) => { if (i === 2) return; b.add('cloth', box(), c, [-1.85 + i * .92, 1.2, -.85], [.72, 1.5, .05]); b.add('gold', box(), C.gold, [-1.85 + i * .92, 1.22, -.82], [.72, .09, .04]); }); }
    if (k === 4) for (let i = 0; i < 14; i++) { const X = -1.95 + (i % 7) * .65, Z = i > 6 ? .75 : .1; b.add('paint', cyl(.8, 10), '#7a1a22', [X, .8, Z], [.22, .07, .22]); i % 3 ? b.add('gold', ring(.2, 14), C.gold, [X, .92, Z], [.14, .2, .14]) : b.add('gold', lathe([[0, 0], [.09, 0], [.05, .14], [.14, .3], [.1, .32], [0, .1]], 10), C.gold, [X, .87, Z]); b.add('paint', ball(6, 5), pick(['#c3141c', '#1f8a5a', '#2b5fc0']), [X, .95, Z + .13], .035); }
  });
};

const naav = () => part(b => {
  b.add('paint', lathe([[0, 0], [.5, .06], [.82, .32], [1, .72], [.92, .72], [.72, .34], [0, .16]], 18), '#7a4a26', [0, 0, 0], [.95, 1, 2.6]); b.add('gold', ring(.05, 24), C.gold, [0, .7, 0], [.98, 1, 2.6]);
  for (const z of [-1, .2, 1.3]) b.add('paint', box(), '#a8713c', [0, .45, z], [1.5, .07, .35]); for (const z of [-1.1, .5]) for (const x of [-.7, .7]) b.add('paint', cyl(1, 5), C.wood, [x, .5, z], [.04, 1.7, .04]);
  b.add('cloth', lathe([[1, 0], [.8, .32], [0, .62]], 4), C.saf, [0, 2.15, -.3], [1.35, 1, 1.5], [0, .785, 0]); b.add('paint', cyl(1, 5), '#8a5a2e', [1, -.6, .8], [.04, 2.6, .04], [.3, 0, -.5]);
});

export const makeWorld = (scene, hi, yagya) => {
  const city = new T.Group(), hall = new T.Group(); scene.add(city, hall); hall.visible = false;
  let b = new Build(52); const tick = [], W = { city, hall, tick, people: [], spots: {}, flames: [] };

  // ज़मीन
  for (let i = 0; i < 5; i++) for (let j = -4; j < 4; j++) b.add('grass', plane(), i % 2 === Math.abs(j) % 2 ? '#a5bb5c' : '#9cb355', [i * 40 - 21, -.06, j * 40 + 40], [40, 40, 1], [-1.5708, 0, 0]);
  const pv = (x, z, w, d, c = '#f0d3a2') => b.add('pave', box(), c, [x, -.3, z], [w, .3, d]);
  pv(0, 10, 13, 118); pv(-26, 12, 40, 9); pv(26, 6, 42, 14); pv(0, 12, 26, 26, '#f6dcb0'); pv(0, -46, 44, 14, '#f6dcb0'); pv(-38, 11, 7, 74); pv(0, 84, 22, 30, '#e4c08c');
  for (const s of [-1, 1]) for (let z = -38; z < 58; z += 1) if (Math.abs(z - 12) > 13.5 && !(s > 0 && z > -2 && z < 14)) b.add('stone', box(), C.pale, [s * 6.6, 0, z], [.3, .22, .94]);

  // मुख्य द्वार
  const gate = (z, w, h, col, big) => {
    for (const s of [-1, 1]) {
      const X = s * (w / 2 + 2.4); wall(X, z, 5, 5, h + 4);
      b.add('carve', box(), C.sand, [X, 0, z], [5.4, .9, 5.4]); b.add('stone', box(), col, [X, .9, z], [4.8, h, 4.8]); b.add('carve', box(), C.pale, [X, h * .42, z], [5.05, .5, 5.05]); b.add('carve', box(), C.pale, [X, h + .7, z], [5.5, .6, 5.5]);
      chhatri(b, X, h + 1.3, z, 1.75, C.pale, big ? C.saf : C.rose); jharokha(b, X, h * .56, z + 2.4, 0, 1.25); jharokha(b, X, h * .56, z - 2.4, Math.PI, 1.25); door(b, X, .9, z + 2.4, 1.3, 2.2);
      for (const q of [-1, 1]) flag(b, X + q * 2, h + 1.3, z, 2.8, q > 0 ? C.saf : C.red);
    }
    b.add('carve', box(), C.sand, [0, h * .72, z], [w + .6, h * .32, 3.6]); b.add('carve', box(), C.pale, [0, h * 1.03, z], [w + 1.4, .5, 4.2]);
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) b.add('carve', box(), C.sand, [s * (w / 2 - .22 - i * i * .1), h * .72 - .5 - (4 - i) * .0 - (i ? 0 : 0) + i * 0, z], [.5 + i * .55, .52 - i * .07, 3.3]);
    for (const q of [-1.6, 0, 1.6]) chhatri(b, q * w * .2, h * 1.05 + .4, z, q ? .82 : 1.25, C.pale, q ? C.ochre : C.saf);
    b.add('gold', ball(20, 6), C.gold, [0, h * .88, z + 1.85], [.85, .85, .12]); for (let i = 0; i < 16; i++) b.add('gold', cyl(0, 4), C.gold, [Math.cos(i * .3927) * .95, h * .88 + Math.sin(i * .3927) * .95, z + 1.86], [.11, .5, .05], [0, 0, i * .3927 - 1.5708]);
    for (let i = 0; i < 4; i++) mala(b, [-w / 2 + i * w / 4, h * .7, z + 1.95], [-w / 2 + (i + 1) * w / 4, h * .7, z + 1.95], 14, .75);
    for (const s of [-1, 1]) for (let i = 0; i < 9; i++) b.add('paint', ball(6, 4), i % 2 ? '#ff8a1c' : '#ffcf3a', [s * (w / 2 - .15), h * .7 - .2 - i * .28, z + 2], .14, 0, 0);
  };
  const PD = new Build(1e6), PM = new Build(1e6); PD.naam = 'dwar'; PM.naam = 'mahal';   // पुराना द्वार और महल: नया उतरते ही हट जाते हैं
  { const nb = b; b = PD; gate(60, 9, 8.5, C.sand, true); b = nb; }
  // नगर की दीवार
  const parkota = (x, z, w, d) => { wall(x, z, w, d, 5); b.add('stone', box(), C.sand, [x, 0, z], [w, 4.4, d]); b.add('carve', box(), C.pale, [x, 4.2, z], [w + .4, .5, d + .4]); const L = Math.max(w, d), n = Math.floor(L / 1.5); for (let i = 0; i < n; i++) b.add('stone', box(), C.pale, w > d ? [x - w / 2 + (i + .5) * L / n, 4.7, z] : [x, 4.7, z - d / 2 + (i + .5) * L / n], [.85, .75, .85]); };
  parkota(-26, 60, 32, 1.6); parkota(35, 60, 52, 1.6); parkota(61, 2, 1.6, 116); parkota(-26.5, -57, 21, 1.6); parkota(38, -57, 46, 1.6);
  for (const [x, z] of [[-42, 60], [61, 60], [61, 24], [61, -20], [61, -57]]) { b.add('stone', cyl(.92, 12), C.sand, [x, 0, z], [2.6, 6, 2.6]); b.add('carve', cyl(1, 12), C.pale, [x, 5.8, z], [2.9, .5, 2.9]); chhatri(b, x, 6.2, z, 1.5, C.pale, C.rose); wall(x, z, 4.6, 4.6, 6); }

  // घर
  const cols = [C.cream, C.sand, '#f0c9a0', '#eab88c', '#f5e2bf', '#e0a884']; let k = 0;
  const row = (list, ry) => list.forEach(([x, z, w, h, d = 6.4]) => house(b, x, z, w, d, h, ry, cols[k % 6], k++));
  row([[-11, 50, 8, 7], [-11, 40.5, 7.4, 4.8], [-11, 31, 8, 7.4], [-11, -8, 8, 6.8], [-11, -18, 8.4, 4.8], [-11, -28.5, 8, 7.4]], Math.PI / 2);
  row([[11, 50, 8, 4.8], [11, 40.5, 7.6, 7.2], [11, 31, 7.6, 6.6], [11, -9.5, 7, 7.2], [11, -19, 8, 6.6], [11, -29, 8.4, 4.8]], -Math.PI / 2);
  row([[-20, 20.8, 7.6, 6.8], [-29.5, 20.8, 7.4, 4.8]], Math.PI); row([[-20, 3.2, 7.6, 4.8], [-29.5, 3.2, 7.4, 7]], 0);
  row([[-21, 34, 7, 6.6], [-21, 46, 7, 7.4], [-21, -10, 7, 7], [-21, -24, 7.4, 6.4]], Math.PI / 2); row([[-32, 32, 7, 4.8], [-32, 44, 7.4, 7], [-32, -8, 7, 6.6], [-32, -20, 7.4, 4.8]], -Math.PI / 2);
  row([[22, 28, 8, 7], [32, 28, 7.6, 4.8], [42, 28, 8, 7.2], [52, 28, 7.6, 6.4], [24, 45, 8, 6.8], [36, 45, 8, 7.4], [48, 45, 8, 5]], Math.PI);
  row([[24, -13, 7.6, 7], [33.5, -13, 7.8, 4.8], [43, -13, 7.8, 7.2], [52, -13, 7, 6.4], [26, -32, 8, 7.2], [38, -32, 8, 6.4], [50, -32, 8, 7]], 0); row([[52.5, 6, 8, 7]], -Math.PI / 2);

  // मंदिर
  mandir(b, -33, -41, 1.15, C.sand); mandir(b, 47, -46, 1, C.rose); mandir(b, 54, 40, .01, C.sand, false);
  // घाट का छोटा मंदिर, घंटी इसी के सामने
  mandir(b, -36.5, 41, .62, C.ochre, true, -Math.PI / 2);

  // फव्वारा
  wall(0, 12, 8.4, 8.4, 1); b.add('carve', cyl(1, 8), C.sand, [0, 0, 12], [4.7, .35, 4.7]); b.add('carve', cyl(1, 8), C.pale, [0, .3, 12], [4.2, .6, 4.2]); b.add('paint', cyl(1, 8), '#2d8ca0', [0, .84, 12], [3.8, .08, 3.8], 0, 0);
  b.add('carve', lathe([[.7, 0], [.45, .3], [.4, 1.2], [1.6, 1.75], [1.75, 1.95], [.35, 1.75], [.28, 2.7], [.85, 3], [.95, 3.15], [.2, 3], [0, 3.6]], 16), C.pale, [0, .5, 12]); kalash(b, 0, 3.9, 12, .5);
  for (let i = 0; i < 8; i++) deep(b, Math.cos(i * .785 + .39) * 4.4, .35, 12 + Math.sin(i * .785 + .39) * 4.4, .7);

  // घाट की सीढ़ियाँ
  for (let i = 0; i < 9; i++) b.add('stone', box(), i % 2 ? C.pale : '#ecd2a4', [-41.6 - i * 1.15, -3.4, 11], [1.2, 3.4 - (i + 1) * .26 + .0, 74]);
  for (const z of [-20, -2, 28, 46]) { b.add('carve', cyl(1, 10), C.sand, [-46.5, -3, z], [2.6, 3.1, 2.6]); chhatri(b, -46.5, .1, z, 1.7, C.pale, pick([C.saf, C.rose])); wall(-46.5, z, 4, 4, 4); }
  parkota(-41, -27, 1.4, 1.4); parkota(-44, -27.5, 8, 1.6); parkota(-44, 49.5, 8, 1.6);
  for (const [z, d] of [[-90, 124], [110, 124]]) { b.add('grass', box(), '#8f9f58', [-45, -4, z], [9, 3.9, d]); for (let i = 0; i < 26; i++) { const Z = z + rnd(-58, 58); jhaad(b, -44.5 + rnd(-2, 2), Z, rnd(.7, 1.3)); } }
  // घंटी
  b.at([-39.5, 0, 32.5], 0, 1, () => { for (const s of [-1, 1]) pillar(b, 0, 0, s * 1.3, 3.4, .17); b.add('carve', box(), C.sand, [0, 3.3, 0], [.6, .35, 3.6]); kalash(b, 0, 3.6, 0, .4); mala(b, [.25, 3.3, -1.5], [.25, 3.3, 1.5], 16, .4); });
  const bell = part(q => { q.add('gold', lathe([[0, .1], [.06, .1], [.09, 0], [.26, -.12], [.33, -.5], [.46, -.72], [.4, -.74], [0, -.5]], 18), C.gold, [0, 0, 0]); q.add('gold', cyl(1, 6), '#8a5a2e', [0, .05, 0], [.03, .55, .03]); q.add('gold', ball(8, 6), C.gold, [0, -.74, 0], .09); });
  bell.position.set(-39.5, 2.75, 32.5); city.add(bell); W.bell = bell; bell.swing = 0; tick.push((t, dt) => { bell.swing = Math.max(0, bell.swing - dt * .45); bell.rotation.x = Math.sin(t * 6.5) * bell.swing * .8; });

  // पेड़ और फूल
  for (const z of [54.5, 45.5, 36, -3.6, -13.5, -23.8, ...(yagya ? [] : [-35])]) for (const s of [-1, 1]) { tree(b, s * 5.5, z, .62, 0); wall(s * 5.5, z, .7, .7, 2); jhaad(b, s * 5.5, z + 1.2, .6); }
  for (const [x, z, s, q] of [[-15, 25.5, 1, 0], [15.5, 23, 1.1, 0], [-37, 23.5, 1.25, 0], [-37, 5, 1, 1], [-37.6, -14, 1.2, 1], [17, -3.5, .9, 2], [46, 16.5, 1.1, 0], [21, 17.5, .9, 2], [-26, 27, 1, 0], [30, 36, 1.2, 0], [44, 36, 1.1, 2], [-27, -32, 1.2, 0], [-14, -42, 1, 0], [18, -42, 1, 0], [32, -45, 1.2, 0], [-14, 78, 1.4, 0], [15, 82, 1.5, 0], [-18, 92, 1.3, 1], [20, 95, 1.5, 0], [-30, 74, 1.6, 0], [34, 74, 1.7, 0], [-8, 101, 1.3, 0], [10, 103, 1.2, 1]]) { tree(b, x, z, s, q); wall(x, z, .8 * s, .8 * s, 2); }
  for (let i = 0; i < 46; i++) { const x = rnd(-60, 60), z = rnd(66, 108); if (Math.abs(x) > 12) jhaad(b, x, z, rnd(.8, 1.5)); }
  for (let i = 0; i < 26; i++) tree(b, rnd(-75, 95), rnd(112, 150), rnd(1.3, 2.2), i % 5 === 0 ? 1 : 0);

  // दुकानें
  SHOPS.forEach((s, i) => shop(b, i, s[1], s[2], s[3]));
  mala(b, [19, 5, -2], [19, 5, 14], 34, 1.2); for (let q = 0; q < 3; q++) { const X = 23 + q * 9; for (let i = 0; i < 13; i++) b.add('cloth', cyl(0, 3), [C.saf, C.red, '#ffd23c', '#2f8a5a'][i % 4], [X, 4.7 - Math.sin(i / 12 * 3.14) * .7, i * 1.15 - .8], [.32, .55, .04], [3.14, 1.57, 0], 0); }
  // बैलगाड़ी
  b.at([46, 0, 11.5], 2.2, 1, () => { b.add('paint', box(), '#8a5a2e', [0, .85, 0], [1.7, .12, 2.8]); for (const s of [-1, 1]) { b.add('paint', box(), '#a8713c', [s * .85, .9, 0], [.08, .5, 2.8]); b.add('paint', ring(.1, 18), C.wood, [s * 1.05, .75, 0], [.75, .75, .75], [0, 0, 1.57]); for (let i = 0; i < 4; i++) b.add('paint', box(), C.wood, [s * 1.05, .75, 0], [.06, .72, .06], [i * 1.57, 0, 0]); } for (let i = 0; i < 9; i++) b.add('leaf', rock(1), '#d9b252', [rnd(-.6, .6), rnd(1.1, 1.6), rnd(-1, 1)], .5, 0, 0); }); wall(46, 11.5, 2.6, 2.6, 1.6);

  // महल
  const pz = -64; b.add('stone', box(), C.sand, [0, 0, pz - 9], [58, 1.62, 26]);
  for (let i = 0; i < 6; i++) b.add('stone', box(), i % 2 ? C.pale : '#ecd2a4', [0, 0, -49.45 - i * .9], [30, .27 * (i + 1), .95]);
  b.add('pave', box(), '#f6dcb0', [0, 0, -57.3], [31, 1.62, 5.8]);   // सीढ़ी और द्वार के बीच का चबूतरा
  const nb = b; b = PM;
  for (const s of [-1, 1]) { wall(s * 22, pz - 1, 14.5, 26, 14); b.add('carve', box(), C.sand, [s * 15.6, 0, -51.5], [1.4, 2.4, 5.6]); }
  for (const s of [-1, 1]) {
    b.at([s * 21.5, 1.6, pz - 5], 0, 1, () => {
      b.add('stone', box(), C.cream, [0, 0, 0], [13, 11, 17]); for (const y of [3.7, 7.4, 10.8]) b.add('carve', box(), C.pale, [0, y, 0], [13.6, .5, 17.6]);
      for (const y of [.9, 4.5, 8.1]) for (const x of [-4, 0, 4]) y < 1 ? door(b, x, 0, 8.5, 1.8, 2.9) : jharokha(b, x, y, 8.5, 0, 1.25, C.saf); for (const y of [4.5, 8.1]) for (const z of [-4, 1, 6]) jharokha(b, -s * 6.5, y, z, -s * Math.PI / 2, 1.1, C.rose);
      b.add('stone', onion(), C.saf, [0, 11.3, 0], [4.4, 3.9, 4.4]); b.add('carve', cyl(1, 18), C.pale, [0, 11.1, 0], [4.7, .8, 4.7]); kalash(b, 0, 18.3, 0, 1.6); for (const x of [-5.4, 5.4]) for (const z of [-7.2, 7.2]) chhatri(b, x, 11.2, z, 1.25, C.pale, C.rose); flag(b, 0, 20.6, 0, 3.2);
    });
  }
  // बीच का भाग: खंभे, बड़ा दरवाज़ा
  b.add('stone', box(), C.cream, [-9.7, 1.6, -61.5], [11, 13, 3]); b.add('stone', box(), C.cream, [9.7, 1.6, -61.5], [11, 13, 3]); b.add('stone', box(), C.cream, [0, 8.8, -61.5], [9, 5.8, 3]); wall(-9.8, -61.5, 11, 3, 14); wall(9.8, -61.5, 11, 3, 14);
  for (const y of [8, 14.3]) b.add('carve', box(), C.pale, [0, y, -61.2], [31, .6, 4]); for (const x of [-13.6, -10.4, -7.2, 7.2, 10.4, 13.6]) { pillar(b, x, 1.62, -56.6, 6.4, .5); wall(x, -56.6, 1.4, 1.4, 8); } b.add('carve', box(), C.sand, [0, 7.9, -57.4], [30.5, .7, 5]);
  for (const x of [-12, -8, 8, 12]) jharokha(b, x, 10, -60, 0, 1.4, C.saf); jharokha(b, 0, 9.9, -60, 0, 2, C.saf);
  b.add('carve', cyl(1, 24), C.pale, [0, 14.6, -66], [8, 2.4, 8]); b.add('gold', onion(), C.gold, [0, 16.8, -66], [7.2, 6.6, 7.2]); kalash(b, 0, 28.8, -66, 2.6); flag(b, 0, 32.6, -66, 4.5); for (let i = 0; i < 12; i++) b.add('paint', archG(), '#5a2d18', [Math.sin(i * .5236) * 7.95, 15.1, -66 + Math.cos(i * .5236) * 7.95], [1.2, 1.7, .1], [0, i * .5236, 0]);
  for (const x of [-13, 13]) chhatri(b, x, 14.7, -61, 1.7, C.pale, C.saf); for (let i = 0; i < 6; i++) mala(b, [-13.6 + i * 4.53, 7.8, -54.8], [-13.6 + (i + 1) * 4.53, 7.8, -54.8], 16, .9);
  b.add('carve', archG(), C.gold, [0, 1.6, -59.98], [9.6, 7.9, .16]); b.add('paint', archG(), '#1c0c06', [0, 1.6, -59.95], [8, 7, .2]);
  b = nb;
  const kiwad = [-1, 1].map(s => { const g = new T.Group(); g.position.set(s * 4, 1.62, -59.55); g.add(part(q => { q.add('paint', box(), '#7a3a18', [-s * 1.98, 0, 0], [3.95, 5.9, .22]); for (const y of [.5, 2.2, 3.9, 5.4]) q.add('gold', box(), C.gold, [-s * 1.98, y, .12], [3.8, .14, .06]); for (let i = 0; i < 12; i++) q.add('gold', ball(8, 6), C.gold, [-s * (.7 + (i % 3) * 1.25), 1.3 + Math.floor(i / 3) * 1.25, .13], [.2, .2, .1]); q.add('gold', ring(.18, 14), C.gold, [-s * 3.5, 2.7, .22], .26, [1.57, 0, 0]); })); city.add(g); return g; });
  W.kiwad = kiwad; W.khula = 0; W.gateWall = [-4.5, -60.6, 4.5, -59, 8]; walls.push(W.gateWall); tick.push((t, dt) => { if (W.khula > 0 && W.khula < 1) { W.khula = Math.min(1, W.khula + dt * .4); kiwad.forEach((g, i) => g.rotation.y = (i ? 1 : -1) * smooth(W.khula) * -1.75); } });
  for (const s of [-1, 1]) { deep(b, s * 5.4, 1.62, -57.8, 1.5); W.flames.push([s * 5.4, 3.3, -57.8, .5]); jhaad(b, s * 17, -47, 1.3); jhaad(b, s * 19, -46, 1.1); }
  // महल के पीछे दूर का नगर और पहाड़ (सिर्फ़ दिखावट)
  for (const [x, z, s, c] of [[-46, -90, 1.5, C.sand], [-20, -108, 1.9, C.rose], [24, -112, 2.1, C.sand], [52, -92, 1.6, C.ochre], [84, -60, 1.7, C.sand], [88, -8, 1.5, C.rose], [86, 46, 1.6, C.sand], [-62, -72, 1.1, C.ochre]]) mandir(b, x, z, s, c, false);
  for (let i = 0; i < 26; i++) { const x = rnd(68, 110), z = rnd(-90, 70); b.add('stone', box(), pick(cols), [x, 0, z], [rnd(6, 10), rnd(4, 9), rnd(6, 10)]); }
  for (let i = 0; i < 22; i++) { const x = rnd(-50, 66), z = rnd(-125, -86); b.add('stone', box(), pick(cols), [x, 0, z], [rnd(6, 10), rnd(4, 9), rnd(6, 10)]); }
  b.into(city); const purana = { dwar: PD.into(new T.Group()), mahal: PM.into(new T.Group()) }; city.add(purana.dwar, purana.mahal);
  const far = new Build(1e6); for (let i = 0; i < 24; i++) { const a = i / 24 * 6.28, r = 330 + rnd(60); far.add('leaf', rock(2), pick(['#8fa56a', '#9aad78', '#7f9a68', '#a8b488']), [Math.cos(a) * r, -18, Math.sin(a) * r], [rnd(60, 95), rnd(28, 66), rnd(60, 95)], [0, rnd(6), 0], 0); }
  far.add('grass', plane(), '#a0b45c', [169, -.12, 300], [420, 400, 1], [-1.5708, 0, 0]); far.into(city, { cast: false, receive: false });
  const near = new Build(1e6); near.add('grass', plane(), '#98a860', [-330, WATER + .35, 200], [380, 420, 1], [-1.5708, 0, 0]); near.add('grass', plane(), '#a9b768', [190, -.12, 110], [300, 460, 1], [-1.5708, 0, 0]); for (let i = 0; i < 40; i++) tree(near, rnd(-190, -152), rnd(-160, 180), rnd(1.6, 2.8), i % 3 === 0 ? 1 : 0); near.into(city, { cast: false, receive: false });

  // सरयू
  const water = new T.Mesh(new T.PlaneGeometry(112, 420, 1, 1).rotateX(-1.5708), new T.ShaderMaterial({
    uniforms: { t: { value: 0 }, sun: { value: SUN }, fc: { value: new T.Color('#f5b970') }, sham: { value: 0 } }, fog: false,
    vertexShader: 'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader: `varying vec3 w;uniform float t;uniform vec3 sun,fc;uniform float sham;
      void main(){vec2 p=w.xz;float a=sin(p.x*.55+t*1.1+sin(p.y*.23))+sin(p.y*.8-t*.9+p.x*.3),b=sin(p.y*.42+t*.8)+sin(p.x*1.1+p.y*.9+t*1.7)*.6;
      vec2 q=p*3.1;a+=.5*sin(q.x+t*2.3+sin(q.y));b+=.5*sin(q.y*1.2-t*2.);
      vec3 n=normalize(vec3(a*.05,1.,b*.05)),v=normalize(cameraPosition-w),r=reflect(-v,n);float f=pow(1.-max(dot(v,n),0.),3.);
      vec3 sky=mix(vec3(1.,.56,.22),vec3(.16,.36,.66),smoothstep(0.,.7,r.y));vec3 c=mix(vec3(.02,.2,.23),sky,.24+f*.7);
      c+=vec3(1.,.8,.5)*pow(max(dot(r,sun),0.),90.)*1.6;c+=vec3(1.,.85,.6)*smoothstep(1.55,2.2,a+b)*.12;
      c=mix(c,c*vec3(.42,.36,.62),sham);float d=length(cameraPosition-w);c=mix(c,fc,1.-exp(-d*d*.0000115));gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` }));
  water.position.set(-104, WATER, 20); city.add(water); W.pani = water.material; tick.push(t => { water.material.uniforms.t.value = t; });
  // नावें
  for (const [x, z, s, v] of [[-60, 8, 1, .8], [-74, -20, 1.2, -.6], [-88, 40, 1.3, .7], [-66, 52, 1, -.9]]) { const n = naav(); n.scale.setScalar(s); city.add(n); const o = person({ roop: 'kisan', dhoti: '#f4ead2', skin: '#8a5230', turban: C.red, pose: 'talk' }); o.scale.setScalar(.95); o.position.set(0, .45, 1.6); n.add(o); W.people.push(o); let Z = z; tick.push((t, dt) => { Z += v * dt; if (Z > 75) Z = -60; if (Z < -60) Z = 75; n.position.set(x + Math.sin(t * .1 + z) * 2, WATER - .12 + Math.sin(t * 1.3 + z) * .07, Z); n.rotation.set(Math.sin(t + z) * .02, v > 0 ? 0 : Math.PI, Math.sin(t * 1.1 + z) * .04); }); }

  // झंडे
  const fg = new T.PlaneGeometry(1.5, .85, 8, 1).translate(.75, 0, 0), fp = fg.attributes.position; for (let i = 0; i < fp.count; i++) { const u = fp.getX(i) / 1.5; fp.setY(i, fp.getY(i) * (1 - u * .72)); }
  const fu = { value: 0 }; const jhande = (fl, par) => ['#f47b0b', '#c3281c'].forEach(col => {
    const l = fl.filter(f => f[2] === col); if (!l.length) return; const m = new T.MeshLambertMaterial({ color: col, side: T.DoubleSide, emissive: col, emissiveIntensity: .18 });
    m.onBeforeCompile = s => { s.uniforms.ut = fu; s.vertexShader = 'uniform float ut;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat ph=instanceMatrix[3].x*.7+instanceMatrix[3].z;transformed.z+=sin(transformed.x*4.2-ut*6.+ph)*.16*transformed.x;transformed.y+=sin(ut*3.+ph)*.05*transformed.x;'); };
    const I = new T.InstancedMesh(fg, m, l.length), o = new T.Object3D(); l.forEach((f, i) => { o.position.copy(f[0]).add(new T.Vector3(0, -.35, 0)); o.rotation.y = .5; o.scale.setScalar(Math.max(.8, f[1] * .62)); o.updateMatrix(); I.setMatrixAt(i, o.matrix); }); I.frustumCulled = false; par.add(I);
  }); for (const k of [0, 'dwar', 'mahal']) jhande(flags.filter(f => f[3] === k), k ? purana[k] : city);
  tick.push(t => { fu.value = t; });

  // पक्षी
  const birds = [...Array(hi ? 14 : 8)].map((_, i) => { const g = new T.Group(), m = new T.MeshBasicMaterial({ color: '#5a3a2a', side: T.DoubleSide }), wg = new T.BufferGeometry(); wg.setAttribute('position', new T.Float32BufferAttribute([0, 0, -.25, 0, 0, .3, .95, .1, -.12], 3)); const a = new T.Mesh(wg, m), z = new T.Mesh(wg, m); z.scale.x = -1; g.add(a, z); city.add(g); return [g, a, z, i]; });
  tick.push(t => birds.forEach(([g, a, z, i]) => { const w = t * .12 + i * .16 + (i % 3) * 2, r = 42 + i % 3 * 16; g.position.set(Math.cos(w) * r - 10, 25 + Math.sin(t * .4 + i) * 2 + i % 3 * 5, Math.sin(w) * r); g.rotation.y = -w + Math.PI; a.rotation.z = Math.sin(t * 7 + i) * .55; z.rotation.z = -a.rotation.z; }));

  // फव्वारे की बूँदें
  const N = hi ? 150 : 70, dp = new Float32Array(N * 3), dg = new T.BufferGeometry(); dg.setAttribute('position', new T.BufferAttribute(dp, 3)); const drops = new T.Points(dg, new T.PointsMaterial({ color: '#dff6ff', size: .13, transparent: true, opacity: .85 })); drops.frustumCulled = false; city.add(drops);
  tick.push(t => { for (let i = 0; i < N; i++) { const q = (t * .75 + i / N * 7.3) % 1, a = i * 2.39996, up = i % 3; const v = up ? 1.35 : .75, y0 = up ? 4.1 : 2.4; dp[i * 3] = Math.cos(a) * q * v * 1.5; dp[i * 3 + 1] = y0 + q * 2.6 - q * q * (y0 + 1.7); dp[i * 3 + 2] = 12 + Math.sin(a) * q * v * 1.5; } dg.attributes.position.needsUpdate = true; });

  // ---------- लोग ----------
  const add = (o, x, z, ry, opt = {}) => { const p = person(o); p.position.set(x, opt.y ?? ground(x, z), z); p.rotation.y = ry; (opt.hall ? hall : city).add(p); W.people.push(p); p.home = ry; return p; };
  const L = W.log = {};
  L.n1 = add({ roop: 'grihastha', skin: '#b8743f', dhoti: '#fff3d8', border: C.red, sash: C.saf, turban: C.saf, mooch: 1, tilak: '#c3141c' }, -3.4, 52, .5);
  L.n2 = add({ roop: 'mataji', skin: '#d09a68', fem: 1, dhoti: '#c3281c', border: '#f4b83a', blouse: '#2f8a5a', odh: '#f4a52a' }, 4, 38, -.6);
  L.bachcha = add({ roop: 'bachcha', skin: '#c98a5a', dhoti: '#ffd23c', border: C.red, sash: C.red, child: 1 }, -5.4, 24.5, .9);
  L.sadhu = add({ roop: 'sadhu', skin: '#b8743f', dhoti: C.saf, sash: C.saf, white: 1, beard: 1.35, long: 1, bun: 1, tilak: '#ffcf3a', old: 1, seat: 1, pose: 'lap' }, -39.3, 17, 1.2, { y: .32 });
  L.phool = add({ roop: 'phoolwali', skin: '#c98a5a', fem: 1, dhoti: '#2f8a5a', border: C.gold, blouse: '#c3281c', odh: '#f4648a' }, 25, -3.4, 0);
  L.kumhar = add({ roop: 'kumhar', skin: '#a5673a', dhoti: '#f4ead2', border: '#8a4a1e', turban: '#e8d9b0', mooch: 1 }, 32, -3.4, 0);
  L.phal = add({ roop: 'phalwala', skin: '#b8743f', dhoti: '#fff3d8', border: '#2f8a5a', kurta: '#e8c23a', turban: '#2f8a5a', mooch: 1, white: 1, old: 1 }, 39, -3.4, 0);
  L.kapda = add({ roop: 'kapdewala', skin: '#d09a68', dhoti: '#f4ead2', kurta: '#7a3a8a', turban: '#f4c23a', mooch: 1 }, 28.5, 15.6, Math.PI);
  L.sunar = add({ roop: 'sunar', skin: '#c98a5a', dhoti: '#fff3d8', kurta: '#1f6a9a', turban: C.red, mooch: 1, gem: 1 }, 36, 15.6, Math.PI);
  const sain = { roop: 'sainik', skin: '#b06f3c', dhoti: C.red, border: C.gold, kurta: '#8a1f16', turban: '#c79a2c', gem: 1, mooch: 1, spear: 1, pose: 'spear', shoe: '#3a1d10' };
  L.sainik = add(sain, 3, -53.2, 0); L.sainik.position.y = ground(3, -53.2); add(sain, -5.2, -57.6, 0); add(sain, 5.4 + .9, -58.6, 0); add(sain, -5.9, 57, 0); add(sain, 5.9, 57, 0);
  // घाट पर पूजा करते लोग
  add({ roop: 'kisan', skin: '#c98a5a', dhoti: '#fff3d8', border: C.saf, pose: 'namaste' }, -47.8, 14, -1.57); add({ roop: 'grihini', skin: '#d9a878', fem: 1, dhoti: '#f4a52a', border: C.red, blouse: C.red, odh: '#e8574a', pose: 'namaste' }, -46.6, 9.5, -1.57); add({ roop: 'karigar', skin: '#a5673a', dhoti: '#f4ead2', white: 1, old: 1, pose: 'reach' }, -48.9, 20, -1.57); add({ roop: 'nagar2', skin: '#c98a5a', fem: 1, dhoti: '#a83a7a', border: C.gold, blouse: '#f4c23a', odh: '#d977a8', pose: 'namaste' }, -48, 24, -1.4);
  add({ roop: 'rishi1', skin: '#b8743f', dhoti: C.saf, sash: C.saf, beard: 1, hair: '#2a1a10', long: 1, bun: 1, seat: 1, pose: 'lap', tilak: '#ffcf3a' }, -43.4, 1.5, -1.57, { y: ground(-43.4, 2) });
  // राह चलते लोग: [रास्ते के बिंदु, रफ़्तार, कपड़े]
  const cl = [{ roop: 'kisan', dhoti: '#f4ead2', border: C.red, sash: '#2f8a5a', turban: '#e8c23a', mooch: 1 }, { roop: 'grihini', fem: 1, dhoti: '#1f6a9a', border: C.gold, blouse: '#f47b0b', odh: '#6fb0d8' }, { roop: 'karigar', dhoti: '#ffe0a0', border: C.saf, kurta: '#c96a38' }, { roop: 'nagar2', fem: 1, dhoti: '#e8574a', border: C.gold, blouse: '#7a1a22', odh: '#ffb0a0' }, { roop: 'grihastha', dhoti: '#fff3d8', border: '#1f6a9a', sash: C.red, white: 1, old: 1, mooch: 1 }, { roop: 'nagar2', fem: 1, dhoti: '#5a9a3a', border: C.gold, blouse: '#c3281c', odh: '#b8d978' }, { roop: 'bachcha', dhoti: C.saf, border: C.red, sash: C.saf, child: 1 }, { fem: 1, child: 1, dhoti: '#f4648a', border: C.gold, blouse: '#7a3a8a' }];
  const paths = [[[-2.4, 50], [-2.4, 24], [-8, 20], [-8, 4], [-2.4, 0], [-2.4, -36], [2.6, -36], [2.6, 0], [8, 4], [8, 20], [2.6, 24], [2.6, 50]], [[-9, 13.5], [-34, 13.5], [-34, 10.2], [-9, 10.2]], [[12, 3.4], [44, 3.4], [44, 8.6], [12, 8.6]], [[-39, 8], [-39, -20], [-37, -20], [-37, 14]], [[-16, -42], [14, -42], [14, -46], [-16, -46]]];
  const walkers = []; (hi ? [[0, 0], [0, .22], [0, .45], [0, .66], [0, .85], [1, .1], [1, .6], [2, 0], [2, .3], [2, .55], [2, .8], [3, .3], [4, .1], [4, .55]] : [[0, 0], [0, .4], [0, .7], [1, .2], [2, .1], [2, .6], [4, .3]]).forEach(([pi, at], i) => {
    const pts = paths[pi], o = add({ skin: pick(['#b8743f', '#c98a5a', '#d9a878', '#a5673a']), ...cl[i % 8] }, 0, 0, 0); let s = Math.floor(at * pts.length), f = 0; const v = rnd(1, 1.5) * (o.o.child ? 1.25 : 1); o.position.set(pts[s][0], 0, pts[s][1]); o.v = v; walkers.push(o);
    tick.push((t, dt, me) => { const A = pts[(s + 1) % pts.length], dx = A[0] - o.position.x, dz = A[1] - o.position.z, d = Math.hypot(dx, dz); if (d < .3) { s++; return; } const near = me && Math.hypot(me.x - o.position.x, me.z - o.position.z) < 1.5; f += ((near ? 0 : v) - f) * Math.min(1, dt * 5); o.sp = f; o.position.x += dx / d * f * dt; o.position.z += dz / d * f * dt; let q = Math.atan2(dx, dz) - o.rotation.y; q = Math.atan2(Math.sin(q), Math.cos(q)); o.rotation.y += q * Math.min(1, dt * 5); o.pose = near ? 'namaste' : ''; });
  }); W.walkers = walkers;
  // पशु
  for (const [x, z, r] of [[-16, 8.6, 1.9], [14.5, 14.6, -2.2], [-36.8, -4, 2.6]]) { const c = cow(pick(['#f3ead9', '#e0c8a4']), pick(['#a5673a', '#5a3a26'])); c.position.set(x, 0, z); c.rotation.y = r; city.add(c); janwar('gaay', city, x, 0, z, r, { purana: [c], chare: .7 }); wall(x, z, 1.3, 1.6, 1.5); tick.push(t => { c.tail.rotation.z = Math.sin(t * 2 + x) * .4; }); }
  for (const s of [-1, 1]) { const h = hathi(); h.position.set(s * 12.5, 0, -44.5); h.rotation.y = -s * .5; city.add(h); janwar('hathi', city, s * 12.5, 0, -44.5, -s * .5, { purana: [h] }); wall(s * 12.5, -44.5, 3, 4, 4); tick.push(t => { h.seg.forEach((q, i) => { q.rotation.x = Math.sin(t * .9 + i * .5 + s) * .11 + (i > 2 ? -.12 : .06); q.rotation.z = Math.sin(t * .7 + i * .4) * .07; }); h.rotation.z = Math.sin(t * .8 + s) * .008; }); }
  for (const [x, z, r] of [[-17.5, -45.5, 1], [19, -40.5, -1], [16.5, 25.6, 2.6]]) { const m = mor(); m.position.set(x, 0, z); m.rotation.y = r; m.scale.setScalar(1.15); city.add(m); janwar('mor', city, x, 0, z, r, { purana: [m], s: 1.15 }); tick.push(t => { m.rotation.y = r + Math.sin(t * .4 + x) * .5; }); }

  // ---------- राजदरबार ----------
  walls.push([HALL - 13, -30, HALL - 11.6, 24, 9], [HALL + 11.6, -30, HALL + 13, 24, 9], [HALL - 13, 21, HALL + 13, 24, 9], [HALL - 13, -30, HALL + 13, -20.4, 9]);
  const h = new Build(1e6); h.M = new T.Matrix4().makeTranslation(HALL, 0, 0);
  h.add('pave', box(), '#f3dcb8', [0, -.3, 0], [26, .3, 50]); h.add('cloth', box(), '#8f1f17', [0, 0, 4], [3.6, .03, 34]); for (const s of [-1, 1]) h.add('gold', box(), C.gold, [s * 1.85, 0, 4], [.16, .04, 34]);
  h.add('stone', box(), '#eec28c', [-12.6, 0, -3], [1, 10, 52]); h.add('stone', box(), '#eec28c', [12.6, 0, -3], [1, 10, 52]); h.add('carve', box(), '#f0cf9a', [0, 0, -22], [26, 10, 1]); h.add('carve', box(), '#f0cf9a', [0, 0, 22.4], [26, 10, 1]); h.add('carve', box(), '#c98a4a', [0, 9.6, 0], [26, .5, 48]);
  door(h, 0, 0, 21.85, 4, 5.6, Math.PI); for (const z of [-17, -11, -5, 1, 7, 13, 19]) for (const s of [-1, 1]) {
    h.at([s * 8.4, 0, z], 0, 1, () => { pillar(h, 0, 0, 0, 9.2, .5, '#f8e6c4'); for (const y of [2.6, 6.6]) h.add('gold', ring(.14, 16), C.gold, [0, y, 0], [.52, .8, .52]); }); walls.push([HALL + s * 8.4 - .7, z - .7, HALL + s * 8.4 + .7, z + .7, 9]);
    h.add('carve', box(), '#e0a45c', [s * 8.4, 8.9, z + 3], [.9, .7, 6]); if (z < 19) { h.add('cloth', lathe([[1.5, 0], [1.4, .55], [.9, 1.1], [.2, 1.3]], 10, -.8, 1.6), z % 4 ? C.red : C.saf, [s * 8.4 - s * 1.0, 7.4, z + 3], [1.2, 1.1, 2], [0, s * 1.57, 0]); h.add('paint', archG(), '#6b3416', [s * 12.02, 2, z + 3], [2.6, 4.4, .12], [0, -s * 1.5708, 0]); h.add('glow', archG(), '#ffcf86', [s * 11.95, 2.3, z + 3], [2, 3.7, .08], [0, -s * 1.5708, 0]); for (const q of [-.55, 0, .55]) h.add('stone', cyl(1, 6), C.pale, [s * 11.8, 2.3, z + 3 + q], [.06, 3.3, .06]); mala(h, [s * 8.3, 6.8, z], [s * 8.3, 6.8, z + 6], 20, 1.1); }
    if (z > -12) { deep(h, s * 6.9, 0, z, 1.35); W.flames.push([HALL + s * 6.9, 1.5, z, .42]); }
  }
  for (const z of [-8, 4, 15]) { h.add('gold', cyl(1, 6), C.gold, [0, 7.2, z], [.04, 2.5, .04]); h.add('gold', ring(.05, 24), C.gold, [0, 7.1, z], [1.3, 1.6, 1.3]); for (let i = 0; i < 10; i++) { const a = i * .628; h.add('gold', cyl(.7, 7), C.gold, [Math.cos(a) * 1.3, 7.1, z + Math.sin(a) * 1.3], [.08, .16, .08]); h.add('glow', ball(6, 5), '#ffe08a', [Math.cos(a) * 1.3, 7.36, z + Math.sin(a) * 1.3], [.055, .12, .055]); } }
  for (let i = 0; i < 3; i++) h.add('carve', box(), i % 2 ? '#f8e6c4' : '#eec28c', [0, 0, -17.6 - i * .6], [13 - i * .8, .35 * (i + 1), 9.2 - i * 1.2]); h.add('cloth', box(), '#b3261a', [0, 1.05, -17.8], [3.6, .02, 5.6]);
  // सिंहासन और सूर्य का चिह्न
  h.add('gold', box(), C.gold, [0, 1.06, -18.9], [2.3, .42, 1.6]); h.add('cloth', ball(12, 8), '#b3261a', [0, 1.52, -18.8], [.95, .16, .66]); h.add('gold', archG(), C.gold, [0, 1.3, -19.75], [2.5, 2.9, .2]); h.add('cloth', archG(), '#b3261a', [0, 1.5, -19.58], [1.85, 2.3, .1]); kalash(h, 0, 4.15, -19.65, .45);
  for (const s of [-1, 1]) { h.add('gold', cyl(1, 8), C.gold, [s * 1.12, 1.4, -18.6], [.09, .62, .09]); h.add('gold', box(), C.gold, [s * 1.12, 1.98, -18.7], [.24, .1, 1]); h.add('gold', ball(10, 8), '#ffcf5c', [s * 1.12, 2.13, -18.1], [.18, .2, .2]); h.add('gold', cyl(1, 6), C.gold, [s * 1.9, 1.05, -19.4], [.05, 3.9, .05]); }
  h.add('cloth', lathe([[1.55, 0], [1.4, .25], [.7, .6], [0, .85]], 18), C.saf, [0, 4.85, -18.9]); h.add('gold', ring(.05, 24), C.gold, [0, 4.87, -18.9], [1.55, 1.6, 1.55]); kalash(h, 0, 5.65, -18.9, .5);
  h.add('gold', ball(24, 8), C.gold, [0, 7.5, -21.35], [1.05, 1.05, .14]); for (let i = 0; i < 20; i++) h.add('gold', cyl(0, 4), C.gold, [Math.cos(i * .314) * 1.2, 7.5 + Math.sin(i * .314) * 1.2, -21.35], [.14, .7, .05], [0, 0, i * .314 - 1.5708]);
  // मंत्रियों के आसन
  const seats = [[-4.9, -13.2], [-4.9, -9.8], [4.9, -13.2], [4.9, -9.8]]; seats.forEach(([x, z]) => { h.add('gold', box(), C.gold, [x, 0, z], [1.5, .34, 1.4]); h.add('cloth', box(), C.red, [x, .34, z], [1.4, .16, 1.3]); h.add('cloth', cyl(1, 10), '#f4c23a', [x + Math.sign(x) * .75, .72, z - .5], [.2, 1, .2], [1.57, 0, 0]); walls.push([HALL + x - .9, z - .8, HALL + x + .9, z + .8, 2]); });
  // खाली पालना: अगली कहानी का इशारा
  h.at([4.3, 1.05, -18.4], -.4, 1, () => { for (const s of [-1, 1]) { h.add('gold', cyl(.7, 7), C.gold, [s * .75, 0, 0], [.07, 1.75, .07]); h.add('gold', ball(8, 6), C.gold, [s * .75, 1.8, 0], .1); } h.add('gold', cyl(1, 6), C.gold, [-.75, 1.68, 0], [.04, 1.5, .04], [0, 0, -1.57]); }); walls.push([HALL + 3.3, -19.4, HALL + 5.3, -17.4, 3]);
  h.into(hall, { cast: hi });
  const palna = part(q => { q.add('gold', lathe([[0, 0], [.7, .05], [1, .4], [.94, .4], [.62, .12], [0, .1]], 16), C.gold, [0, -1.3, 0], [.62, .9, .4]); q.add('cloth', ball(12, 6), '#fff3d8', [0, -1.12, 0], [.52, .1, .32]); for (const s of [-1, 1]) q.add('gold', cyl(1, 5), C.gold, [s * .56, -.95, 0], [.015, .95, .015]); mala(q, [-.6, -.92, .3], [.6, -.92, .3], 12, .12); }); palna.position.set(HALL + 4.3, 2.73, -18.4); palna.rotation.order = 'YXZ'; palna.rotation.y = -.4; hall.add(palna); tick.push(t => { palna.rotation.x = Math.sin(t * 1.3) * .16; }); W.palna = palna;
  L.dashrath = add({ skin: '#c98a5a', dhoti: '#f4c23a', border: C.red, sash: C.red, crown: 1, beard: .75, hair: '#3a2a20', mooch: 1, tilak: '#c3141c', gem: 1, seat: 2, shoe: C.gold }, HALL, -18.75, 0, { hall: 1, y: 1.3 });
  L.dashrath.scale.setScalar(1.14);
  const raj = { gem: 1, mooch: 1, seat: 1, pose: '' }; L.mantri = add({ roop: 'sumantra', ...raj, skin: '#c98a5a', dhoti: '#fff3d8', kurta: '#c96a38', turban: C.saf, white: 1, beard: .7, old: 1, tilak: '#c3141c' }, HALL - 4.9, -13.2, 1.1, { hall: 1, y: .5 }); add({ roop: 'kapdewala', ...raj, skin: '#b8743f', dhoti: '#f4ead2', kurta: '#2f7a6a', turban: '#e8c23a' }, HALL - 4.9, -9.8, 1.3, { hall: 1, y: .5 });
  L.rishi = add({ skin: '#b8743f', dhoti: C.saf, sash: C.saf, white: 1, beard: 1.5, long: 1, bun: 1, old: 1, tilak: '#ffcf3a', seat: 1, pose: 'lap' }, HALL + 4.9, -13.2, -1.1, { hall: 1, y: .5 }); add({ roop: 'rishi2', skin: '#c98a5a', dhoti: '#e8a040', sash: '#e8a040', beard: 1.1, hair: '#2a1a10', long: 1, bun: 1, tilak: '#ffcf3a', seat: 1, pose: 'lap' }, HALL + 4.9, -9.8, -1.3, { hall: 1, y: .5 });
  for (const [x, z] of [[-6.4, 18], [6.4, 18], [-6.6, -15.4], [6.6, -15.4]]) add(sain, HALL + x, z, z > 0 ? Math.PI : 0, { hall: 1 });
  add({ roop: 'phoolwali', skin: '#d9a878', fem: 1, dhoti: '#c3281c', border: C.gold, blouse: '#f4a52a', bun: 1, pose: 'reach' }, HALL - 1.9, -19.7, .6, { hall: 1, y: 1.05 });

  // Blender वाला महल और द्वार
  W.imarat = (async () => { for (const [k, mz] of [['dwar', [[-4.3, 7.9, -57.75, 0], [-4.3, 7.9, -62.25, 0]]], ['mahal', []]]) {
    const n = await imaratLoad(k); if (!n) continue; jhande(n.flags.map(([x, y, z, q]) => [new T.Vector3(x, y - .05, z), q, C.saf]), n.g);
    const ph = new Build(1e6); if (k === 'dwar') for (const z of [-1.95, 1.95]) for (let i = 0; i < 4; i++) mala(ph, [-4.4 + i * 2.2, 10.2, 60 + z * 1.12], [-2.2 + i * 2.2, 10.2, 60 + z * 1.12], 14, .6);
    else for (let i = 0; i < 6; i++) { mala(ph, [-13.6 + i * 4.53, 11.7, -54.6], [-13.6 + (i + 1) * 4.53, 11.7, -54.6], 16, .9); for (let j = 0; j < 7; j++) ph.add('paint', ball(6, 4), j % 2 ? '#ff8a1c' : '#ffcf3a', [-13.6 + i * 4.53, 11.6 - j * .27, -54.6], .14, 0, 0); }
    ph.into(n.g); n.g.updateMatrixWorld(true); city.add(n.g); city.remove(purana[k]); purana[k].traverse(o => o.geometry?.dispose()); W[k] = n.g;
  } W.mahal ??= null; })();

  W.spots = { bell: [-39.5, 32.5], diye: [[-42.8, 21], [-42.8, 23.4], [-42.8, 25.8]], pankh: [[-14.4, 62.6, 0], [15.9, 55.6, 0], [-37, 47.6, 0], [47.5, 20.5, 0], [-18.6, -48.6, 0]] };
  return W;
};

export { C, tree, jhaad, mala, deep, kalash };
