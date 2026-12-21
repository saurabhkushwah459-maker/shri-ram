// राम कथा का 3D औज़ार: textures, materials और चीज़ें जोड़ने वाला builder
import * as T from './lib/three.module.min.js';

let seed = 7;
export const rnd = (a = 1, b) => {
  seed = (seed * 16807) % 2147483647;
  const v = seed / 2147483647;
  return b === undefined ? v * a : a + v * (b - a);
};
export const pick = a => a[Math.floor(rnd(a.length))];
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

// ---------- textures, सब code से बने ----------
const canvasTex = (w, h, draw, repeat = true) => {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = 4;
  return t;
};
const speckle = (x, w, h, n, dark, light) => {
  for (let i = 0; i < n; i++) {
    x.fillStyle = rnd() < .5 ? dark : light;
    x.fillRect(rnd(w), rnd(h), rnd(1, 4), rnd(1, 3));
  }
};
const stoneTex = () => canvasTex(512, 512, (x, w, h) => {
  x.fillStyle = '#efe6da'; x.fillRect(0, 0, w, h);
  for (let r = 0; r < 8; r++) for (let c = -1; c < 5; c++) {
    const X = c * 128 + (r % 2) * 64, Y = r * 64, v = 222 + rnd(33);
    x.fillStyle = `rgb(${v},${v - 6},${v - 16})`; x.fillRect(X + 2, Y + 2, 124, 60);
    x.fillStyle = '#ffffff55'; x.fillRect(X + 2, Y + 2, 124, 3);
    x.fillStyle = '#7a5a3a3a'; x.fillRect(X + 2, Y + 57, 124, 5);
  }
  speckle(x, w, h, 2600, '#8a6a4a22', '#ffffff33');
});
const carveTex = () => canvasTex(512, 512, (x, w, h) => {
  x.fillStyle = '#eee3d2'; x.fillRect(0, 0, w, h);
  const line = '#6b43225c', lit = '#ffffffa0';
  for (let r = 0; r < 4; r++) {
    const Y = r * 128;
    x.fillStyle = '#8a5a2e40'; x.fillRect(0, Y, w, 7);
    x.fillStyle = lit; x.fillRect(0, Y + 7, w, 4);
    for (let i = 0; i < 8; i++) {
      const X = i * 64 + 32;
      if (r % 2 === 0) {          // कमल की पंखुड़ियाँ
        x.fillStyle = '#8a5a2e3a'; x.beginPath(); x.moveTo(X - 26, Y + 118); x.quadraticCurveTo(X - 28, Y + 50, X, Y + 22); x.quadraticCurveTo(X + 28, Y + 50, X + 26, Y + 118); x.fill();
        x.fillStyle = '#f7efe0'; x.beginPath(); x.moveTo(X - 18, Y + 118); x.quadraticCurveTo(X - 18, Y + 60, X, Y + 38); x.quadraticCurveTo(X + 18, Y + 60, X + 18, Y + 118); x.fill();
        x.strokeStyle = line; x.lineWidth = 2; x.beginPath(); x.moveTo(X, Y + 46); x.lineTo(X, Y + 116); x.stroke();
      } else {                    // जालीदार फूल
        x.strokeStyle = line; x.lineWidth = 5; x.beginPath(); x.arc(X, Y + 68, 24, 0, 7); x.stroke();
        for (let k = 0; k < 8; k++) { const a = k * .785; x.fillStyle = '#8a5a2e50'; x.beginPath(); x.ellipse(X + Math.cos(a) * 12, Y + 68 + Math.sin(a) * 12, 8, 4, a, 0, 7); x.fill(); }
        x.fillStyle = lit; x.beginPath(); x.arc(X, Y + 68, 5, 0, 7); x.fill();
      }
    }
  }
  speckle(x, w, h, 1500, '#8a6a4a1c', '#ffffff2c');
});
const paveTex = () => canvasTex(512, 512, (x, w, h) => {
  x.fillStyle = '#c9aa84'; x.fillRect(0, 0, w, h);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    const v = rnd(-14, 14);
    x.fillStyle = `rgb(${224 + v},${200 + v},${166 + v})`; x.fillRect(c * 128 + 4, r * 128 + 4, 120, 120);
    x.strokeStyle = '#ffffff50'; x.lineWidth = 3; x.strokeRect(c * 128 + 7, r * 128 + 7, 114, 114);
    if ((r + c) % 2 === 0) {
      x.fillStyle = '#b0703c40'; x.save(); x.translate(c * 128 + 64, r * 128 + 64);
      for (let k = 0; k < 8; k++) { x.rotate(.785); x.beginPath(); x.ellipse(0, -26, 9, 22, 0, 0, 7); x.fill(); }
      x.restore();
    }
  }
  speckle(x, w, h, 5000, '#6b4a2a22', '#fff6e033');
});
const grassTex = () => canvasTex(256, 256, (x, w, h) => {
  x.fillStyle = '#dfe6c8'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) {
    const X = rnd(w), Y = rnd(h), v = rnd(140, 255);
    x.strokeStyle = `rgba(${v - 30},${v},${v - 80},.5)`; x.lineWidth = 1.4;
    x.beginPath(); x.moveTo(X, Y); x.lineTo(X + rnd(-4, 4), Y - rnd(4, 11)); x.stroke();
  }
});
const clothTex = () => canvasTex(128, 128, (x, w, h) => {
  x.fillStyle = '#fff'; x.fillRect(0, 0, w, h);
  x.fillStyle = '#0000001c'; for (let i = 0; i < 4; i++) x.fillRect(i * 32, 0, 14, h);
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, 6);
});

export const face = (o = {}) => canvasTex(512, 256, (x, w, h) => {
  const skin = o.skin || '#c98a5a', cx = 128;
  x.fillStyle = skin; x.fillRect(0, 0, w, h);
  const bl = x.createRadialGradient(cx, 150, 8, cx, 150, 74); bl.addColorStop(0, '#ffffff26'); bl.addColorStop(1, '#ffffff00');
  x.fillStyle = bl; x.fillRect(0, 60, 256, 180);
  for (const s of [-1, 1]) {
    const X = cx + s * 27, Y = 118;
    x.fillStyle = '#ff6a4a26'; x.beginPath(); x.ellipse(cx + s * 38, 148, 15, 10, 0, 0, 7); x.fill();
    x.fillStyle = '#fffaf2'; x.beginPath(); x.ellipse(X, Y, 15, o.old ? 7 : 10.5, 0, 0, 7); x.fill();
    x.fillStyle = '#3a1c0c'; x.beginPath(); x.arc(X, Y + 1, 8, 0, 7); x.fill();
    x.fillStyle = '#120804'; x.beginPath(); x.arc(X, Y + 1, 4.4, 0, 7); x.fill();
    x.fillStyle = '#fff'; x.beginPath(); x.arc(X + 3, Y - 3, 2.6, 0, 7); x.fill();
    x.strokeStyle = '#1c0d07'; x.lineCap = 'round'; x.lineWidth = o.fem ? 5 : 3.6;
    x.beginPath(); x.moveTo(X - 16, Y + 1); x.quadraticCurveTo(X, Y - 17, X + 16, Y + (o.fem ? -4 : 0)); x.stroke();
    x.strokeStyle = o.white ? '#eee8dc' : '#1c0d07'; x.lineWidth = o.fem ? 4 : 6.5;
    x.beginPath(); x.moveTo(X - 17, Y - 19 + (s < 0 ? 0 : 0)); x.quadraticCurveTo(X, Y - 29, X + 17, Y - 19); x.stroke();
  }
  x.strokeStyle = '#6b2e1470'; x.lineWidth = 3.4; x.beginPath(); x.moveTo(cx - 3, 122); x.quadraticCurveTo(cx + 9, 146, cx - 1, 148); x.stroke();
  x.strokeStyle = o.fem ? '#a3262a' : '#8c3a2a'; x.lineWidth = 5; x.beginPath(); x.moveTo(cx - 15, 163); x.quadraticCurveTo(cx, 175, cx + 15, 163); x.stroke();
  if (o.mooch) { x.strokeStyle = o.white ? '#f3eee4' : '#1c0d07'; x.lineWidth = 7; x.beginPath(); x.moveTo(cx - 25, 152); x.quadraticCurveTo(cx - 12, 161, cx, 154); x.quadraticCurveTo(cx + 12, 161, cx + 25, 152); x.stroke(); }
  if (o.fem) { x.fillStyle = '#c3141c'; x.beginPath(); x.arc(cx, 92, 5.5, 0, 7); x.fill(); }
  else if (o.tilak) { x.fillStyle = o.tilak; x.beginPath(); x.ellipse(cx, 88, 4, 14, 0, 0, 7); x.fill(); x.strokeStyle = '#fff3d0'; x.lineWidth = 3; x.beginPath(); x.moveTo(cx - 10, 74); x.quadraticCurveTo(cx - 9, 104, cx, 105); x.quadraticCurveTo(cx + 9, 104, cx + 10, 74); x.stroke(); }
  if (o.old) { x.strokeStyle = '#5a2a1240'; x.lineWidth = 2; for (const q of [70, 78]) { x.beginPath(); x.moveTo(cx - 26, q); x.quadraticCurveTo(cx, q - 5, cx + 26, q); x.stroke(); } }
}, false);

// ---------- materials ----------
export const M = {};
export const makeMaterials = renderer => {
  const L = (map, o = {}) => new T.MeshLambertMaterial({ map, vertexColors: true, ...o });
  M.stone = L(stoneTex()); M.carve = L(carveTex()); M.pave = L(paveTex()); M.grass = L(grassTex());
  M.paint = L(null); M.cloth = L(clothTex(), { side: T.DoubleSide });
  M.leaf = L(null, { flatShading: true });
  M.glow = new T.MeshBasicMaterial({ vertexColors: true });
  // सोने की चमक के लिए छोटा सा आसमान
  const s = new T.Scene(), g = new T.SphereGeometry(10, 24, 16), col = [];
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 10, c = new T.Color().lerpColors(new T.Color('#6b3510'), new T.Color('#fff0cf'), smooth(y * .5 + .5)); if (p.getX(i) > 6 && y > 0 && y < .6) c.multiplyScalar(4); col.push(c.r, c.g, c.b); }
  g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  s.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
  const pm = new T.PMREMGenerator(renderer);
  M.gold = new T.MeshStandardMaterial({ vertexColors: true, metalness: .85, roughness: .3, envMap: pm.fromScene(s).texture, envMapIntensity: 1.1 });
  pm.dispose();
};
const UV = { stone: .25, carve: .3, pave: .2, grass: .2, cloth: .5 };

// ---------- मूल आकार ----------
const cache = {}, G = (k, f) => cache[k] ??= f();
export const box = () => G('box', () => new T.BoxGeometry(1, 1, 1).translate(0, .5, 0));
export const cyl = (top = 1, n = 12) => G(`c${top},${n}`, () => new T.CylinderGeometry(top, 1, 1, n).translate(0, .5, 0));
export const ball = (a = 14, b = 10) => G(`b${a},${b}`, () => new T.SphereGeometry(1, a, b));
export const dome = (n = 16) => G('d' + n, () => new T.SphereGeometry(1, n, 8, 0, 6.2832, 0, 1.5708));
export const ring = (t = .1, n = 18) => G(`r${t},${n}`, () => new T.TorusGeometry(1, t, 6, n).rotateX(1.5708));
export const rock = (d = 1) => G('k' + d, () => new T.IcosahedronGeometry(1, d));
export const lathe = (pts, n = 14, from = 0, len = 6.2832) => G('l' + pts + n + from + len, () => new T.LatheGeometry(pts.map(q => new T.Vector2(q[0], q[1])), n, from, len));
export const onion = () => lathe([[0, 0], [1, 0], [1.13, .28], [1.1, .6], [.86, 1], [.45, 1.3], [.16, 1.55], [.05, 1.8], [0, 1.85]], 18);
export const plane = () => G('pl', () => new T.PlaneGeometry(1, 1, 1, 1).translate(0, .5, 0));

// ---------- builder: सैकड़ों चीज़ें कुछ ही mesh में ----------
const _m = new T.Matrix4(), _q = new T.Quaternion(), _e = new T.Euler(), _p = new T.Vector3(), _s = new T.Vector3(), _n = new T.Matrix3(), _v = new T.Vector3(), _w = new T.Vector3(), _c = new T.Color();
const compose = (p = [0, 0, 0], r = [0, 0, 0], s = 1) => new T.Matrix4().compose(_p.set(...p), _q.setFromEuler(_e.set(...(r || [0, 0, 0]))), Array.isArray(s) ? _s.set(...s) : _s.setScalar(s));
export class Build {
  constructor(cell = 48) { this.b = new Map(); this.cell = cell; this.M = new T.Matrix4(); }
  at(p, ry, s, f) { const o = this.M; this.M = o.clone().multiply(compose(p, [0, ry, 0], s)); f(this); this.M = o; return this; }
  add(mat, geo, color, p, s = 1, r, ao = 1) {
    _m.multiplyMatrices(this.M, compose(p, r, s)); _n.getNormalMatrix(_m);
    const e = _m.elements, k = mat + '|' + Math.floor(e[12] / this.cell) + '|' + Math.floor(e[14] / this.cell);
    let B = this.b.get(k); if (!B) this.b.set(k, B = { mat, pos: [], nor: [], col: [], uv: [], idx: [] });
    const P = geo.attributes.position, N = geo.attributes.normal, off = B.pos.length / 3, u = UV[mat]; _c.set(color);
    const flat = mat !== 'glow' && mat !== 'gold' && ao;
    for (let i = 0; i < P.count; i++) {
      _v.fromBufferAttribute(P, i).applyMatrix4(_m); _w.fromBufferAttribute(N, i).applyMatrix3(_n).normalize();
      B.pos.push(_v.x, _v.y, _v.z); B.nor.push(_w.x, _w.y, _w.z);
      const a = flat && this.cell < 1e5 ? .66 + .34 * smooth((_v.y + .2) / 2.6) - (_w.y < -.5 ? .2 : 0) : 1;
      B.col.push(_c.r * a, _c.g * a, _c.b * a);
      if (u) { const ax = Math.abs(_w.x), ay = Math.abs(_w.y), az = Math.abs(_w.z); ay > .62 ? B.uv.push(_v.x * u, _v.z * u) : ax > az ? B.uv.push(_v.z * u, _v.y * u) : B.uv.push(_v.x * u, _v.y * u); } else B.uv.push(0, 0);
    }
    const flip = _m.determinant() < 0;
    if (geo.index) for (let i = 0; i < geo.index.count; i += 3) { const a = geo.index.getX(i), b = geo.index.getX(i + 1), c = geo.index.getX(i + 2); flip ? B.idx.push(off + a, off + c, off + b) : B.idx.push(off + a, off + b, off + c); }
    else for (let i = 0; i < P.count; i += 3) flip ? B.idx.push(off + i, off + i + 2, off + i + 1) : B.idx.push(off + i, off + i + 1, off + i + 2);
    return this;
  }
  geos() {
    return [...this.b.values()].map(B => {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(B.pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(B.nor, 3));
      g.setAttribute('color', new T.Float32BufferAttribute(B.col, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(B.uv, 2));
      g.setIndex(B.idx); return [B.mat, g];
    });
  }
  into(parent, { cast = true, receive = true } = {}) {
    for (const [m, g] of this.geos()) { const o = new T.Mesh(g, M[m]); o.castShadow = cast && m !== 'glow' && m !== 'pave' && m !== 'grass'; o.receiveShadow = receive && m !== 'glow'; parent.add(o); }
    return parent;
  }
}
// छोटी चलती चीज़ (हाथ, पैर, नाव) का अलग group
export const part = f => { const b = new Build(1e6); f(b); return b.into(new T.Group()); };
export { T };
