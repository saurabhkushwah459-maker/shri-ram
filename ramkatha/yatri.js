// असली दिखने वाला यात्री: फोटो से बना 3D शरीर, 14 हड्डियाँ, और चलना, दौड़ना, कूदना, प्रणाम
import { T, clamp } from './kit.js';

// नाम, किससे जुड़ी, कहाँ (मीटर)
const HADDI = [['hips', -1, [0.0012, 0.7023, 0.0071]], ['spine', 0, [0.0012, 0.9516, 0.0071]], ['head', 1, [-0.0012, 1.4074, -0.0143]], ['uarmR', 1, [-0.2149, 1.3124, -0.0428]], ['farmR', 3, [-0.2434, 0.9706, -0.0285]], ['uarmL', 1, [0.2148, 1.3124, -0.0428]], ['farmL', 5, [0.2504, 0.9706, -0.0285]], ['thighR', 0, [-0.0867, 0.6667, -0.0048]], ['shinR', 7, [-0.108, 0.3225, -0.0285]], ['footR', 8, [-0.1175, 0.0922, -0.0523]], ['thighL', 0, [0.0866, 0.6667, -0.0048]], ['shinL', 10, [0.0985, 0.3225, -0.0285]], ['footL', 11, [0.108, 0.0922, -0.0523]], ['bag', 0, [0.1863, 0.9753, -0.1116]]];
const NAP = 1.07, V = (x, y, z) => new T.Vector3(x, y, z), DEG = Math.PI / 180;
let maal = null;
// file उतारना: न उतरे तो null, तब पुराना यात्री ही चलता रहेगा
export const yatriLoad = async () => {
  try {
    const get = async (f, k) => { const r = await fetch(f); if (!r.ok) throw 0; return r[k](); };
    const [bin, blob] = await Promise.all([get('yatri.bin', 'arrayBuffer'), get('yatri.jpg', 'blob')]);
    const [nv, ni] = new Uint32Array(bin, 0, 2); let o = 8; const cut = (A, n) => { const a = new A(bin, o, n); o += a.byteLength; return a; };
    const p = Float32Array.from(cut(Int16Array, nv * 3), v => v / 8192), uv = cut(Uint16Array, nv * 2), n = cut(Int8Array, nv * 3), si = cut(Uint8Array, nv * 4), sw = cut(Uint8Array, nv * 4); o += o % 2;
    const g = new T.BufferGeometry(), at = (k, a, s, z) => g.setAttribute(k, new T.BufferAttribute(a, s, z));
    // तीन की जगह चार byte, ताकि हर phone का GPU सीधे पढ़ ले
    const n4 = new Int8Array(nv * 4); for (let i = 0; i < nv; i++) { n4[i * 4] = n[i * 3]; n4[i * 4 + 1] = n[i * 3 + 1]; n4[i * 4 + 2] = n[i * 3 + 2]; }
    at('position', p, 3); at('normal', n4, 4, true); at('uv', uv, 2, true); at('skinIndex', si, 4); at('skinWeight', sw, 4, true); g.setIndex(new T.BufferAttribute(cut(Uint16Array, ni), 1));
    const u = URL.createObjectURL(blob), im = new Image(); im.src = u; await im.decode(); URL.revokeObjectURL(u);
    const t = new T.Texture(im); t.colorSpace = T.SRGBColorSpace; t.flipY = false; t.anisotropy = 4; t.needsUpdate = true;
    maal = { g, m: new T.MeshLambertMaterial({ map: t, side: T.DoubleSide }) };
  } catch { maal = null; }
  return !!maal;
};
export const yatriHai = () => !!maal;

export const yatri = () => {
  const g = new T.Group(), root = new T.Group(), B = {}, bones = HADDI.map(([k, j, p]) => { const b = new T.Bone(), q = j < 0 ? [0, 0, 0] : HADDI[j][2]; b.position.set(p[0] - q[0], p[1] - q[1], p[2] - q[2]); return B[k] = b; });
  HADDI.forEach(([, j], i) => (j < 0 ? root : bones[j]).add(bones[i]));
  const s = new T.SkinnedMesh(maal.g, maal.m); s.castShadow = s.receiveShadow = true; s.frustumCulled = false; root.add(s); root.updateMatrixWorld(true);
  s.bind(new T.Skeleton(bones, HADDI.map(([, , p]) => new T.Matrix4().makeTranslation(-p[0], -p[1], -p[2]))), new T.Matrix4());
  root.scale.setScalar(NAP); g.add(root);
  g.B = B; g.hip = B.hips.position.clone(); g.pose = ''; g.mv = 0; g.air = 0; g.ph = 0; g.t = 0; g.o = {}; g.chalo = chalo;
  return g;
};

const _e = new T.Euler(), _q = new T.Quaternion(), mud = (b, x, y, z, k) => b.quaternion.slerp(_q.setFromEuler(_e.set(x, y, z)), k);
// प्रणाम: हथेलियाँ सीने के सामने, कोहनियाँ थोड़ी बाहर
const at = k => { const p = HADDI.find(h => h[0] === k)[2]; return V(...p); }, jod = ['R', 'L'].map((c, i) => {
  const s = i ? 1 : -1, S = at('uarm' + c), E = at('farm' + c), H = V(s * .262, .69, .02), u0 = E.clone().sub(S), v0 = H.clone().sub(E), L1 = u0.length(), L2 = v0.length();
  const to = V(s * .004, 1.24, .285), d = to.clone().sub(S), D = Math.min(d.length(), L1 + L2 - .005); d.normalize();
  const c1 = (L1 * L1 - L2 * L2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, L1 * L1 - c1 * c1)), pole = V(s * .55, -1, -.15); pole.addScaledVector(d, -pole.dot(d)).normalize();
  const u = d.clone().multiplyScalar(c1).addScaledVector(pole, h).normalize(), v = to.clone().sub(S).addScaledVector(u, -L1).normalize(), A = new T.Quaternion().setFromUnitVectors(u0.normalize(), u);
  return [A, new T.Quaternion().setFromUnitVectors(v0.normalize(), v.applyQuaternion(A.clone().invert()))];
});

// हर frame
function chalo(g, dt, speed) {
  const B = g.B, k = Math.min(1, dt * 12); g.t += dt; g.mv += (speed - g.mv) * Math.min(1, dt * 9);
  const v = g.mv, w = clamp(v / 1.6, 0, 1), r = clamp((v - 2.6) / 3.4, 0, 1), t = g.t; if (v > .05) g.ph += dt * (4.6 + v * 1.08); else g.ph = 0;
  const sth = (20 + 17 * r) * w, kn = (34 + 40 * r) * w, si = Math.sin;
  ['L', 'R'].forEach((c, i) => {
    const a = g.ph + i * Math.PI, s = i ? -1 : 1; let th = -sth * si(a) - sth * .16, sh = kn * Math.pow(clamp(Math.cos(a + .35), 0, 1), 1.5) + 4 * w;
    if (g.air) { th = i ? 8 : -38; sh = i ? 34 : 48; }
    mud(B['thigh' + c], th * DEG, 0, 0, k); mud(B['shin' + c], sh * DEG, 0, 0, k); mud(B['foot' + c], (g.air ? 16 : clamp(-(th + sh) * .55, -22, 22) * w) * DEG, 0, 0, k);
    const A = (17 + 20 * r) * w * si(a), el = -(5 + (6 + 40 * r) * w) + (6 + 10 * r) * w * Math.min(0, si(a)); let U = [A * DEG, 0, s * (1.5 + si(t * 1.7) * .5) * DEG], F = el * DEG;
    if (g.air) { U = [-25 * DEG, 0, s * 14 * DEG]; F = -30 * DEG; }
    if (g.pose === 'namaste') { const [q1, q2] = jod[i ? 0 : 1]; B['uarm' + c].quaternion.slerp(q1, Math.min(1, dt * 8)); B['farm' + c].quaternion.slerp(q2, Math.min(1, dt * 8)); return; }
    if (g.pose === 'reach') { U = [-1.25, 0, -s * .06]; F = -.25; }
    else if (g.pose === 'talk' && s > 0) { U = [-.45 + si(t * 2.6) * .15, 0, s * .1]; F = -1.05 + si(t * 3.1) * .2; }
    else if (g.pose === 'bless' && s < 0) { U = [-1.1, 0, 0]; F = -1.1; }
    else if (g.pose === 'patra' || g.pose === 'lap') { U = [-.65, 0, -s * .1]; F = -.95; }
    else if (g.pose === 'wave' && s < 0) { U = [-.4, 0, -1.9 - si(t * 7) * .25]; F = -.5; }
    mud(B['uarm' + c], ...U, k); mud(B['farm' + c], F, 0, 0, k);
  });
  const a = g.ph, nm = g.pose === 'namaste'; mud(B.hips, (2 + 8 * r) * w * DEG, 4 * w * si(a) * DEG, 1.4 * w * Math.cos(a) * DEG, k); mud(B.spine, ((1 + 3 * r) * w + (nm ? 6 : .8 * si(t * 1.7))) * DEG, -7 * w * si(a) * DEG, -1.6 * w * Math.cos(a) * DEG, k);
  mud(B.head, (nm ? 13 : -(2 + 6 * r) * w) * DEG, (w > .2 ? 3 * si(a) : si(t * .5) * 11) * DEG, 0, Math.min(1, dt * 7)); mud(B.bag, 5 * w * si(2 * a + .6) * DEG, 0, 2 * w * si(a) * DEG, k);
  B.hips.position.y = g.hip.y - (.012 + .02 * r) * w - (.011 + .016 * r) * w * Math.cos(2 * a);
}
