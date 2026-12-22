// Blender में बना राजमहल और नगर का मुख्य द्वार। file न उतरे तो पुराना महल ही दिखता रहेगा
import { T, M } from './kit.js';

const MAAL = [['stone', '#e9bd86', .25], ['carve', '#fbeed6', .3], ['stone', '#c65c38', .25], ['gold', '#f0b23a', 0], ['glow', '#ffa544', 0], ['glow', '#5e2c12', 0]];

export const imaratLoad = async naam => {
  try {
    const r = await fetch(naam + '.bin'); if (!r.ok) throw 0;
    const buf = await r.arrayBuffer(), jl = new Uint32Array(buf, 0, 1)[0], h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, jl))), g = new T.Group(); let o = 4 + jl;
    for (const [m, nv, ni] of h.p) {
      const [mat, rang, u] = MAAL[m], na = new Int8Array(buf, o, nv * 4), ab = new Uint8Array(buf, o, nv * 4); o += nv * 4;
      const p = new Int16Array(buf, o, nv * 3); o += nv * 6 + (nv % 2) * 2; const ix = new Uint16Array(buf, o, ni); o += (ni + ni % 2) * 2;
      const P = new Float32Array(nv * 3), N = new Int8Array(nv * 4), C = new Uint8Array(nv * 4), U = new Float32Array(nv * 2), c = new T.Color(rang);
      for (let i = 0; i < nv; i++) {
        const x = P[i * 3] = p[i * 3] / h.s, y = P[i * 3 + 1] = p[i * 3 + 1] / h.s, z = P[i * 3 + 2] = p[i * 3 + 2] / h.s + h.z;
        const nx = N[i * 4] = na[i * 4], ny = N[i * 4 + 1] = na[i * 4 + 1], nz = N[i * 4 + 2] = na[i * 4 + 2];
        // कोनों की छाया: गहरे में थोड़ी गरम
        const a = m > 3 ? 1 : .42 + .58 * Math.min(1, ab[i * 4 + 3] / 225); C[i * 4] = 255 * Math.min(1, c.r * Math.pow(a, .9)); C[i * 4 + 1] = 255 * Math.min(1, c.g * Math.pow(a, 1.08)); C[i * 4 + 2] = 255 * Math.min(1, c.b * Math.pow(a, 1.25)); C[i * 4 + 3] = 255;
        if (u) { const X = Math.abs(nx), Y = Math.abs(ny), Z = Math.abs(nz); if (Y > 79) { U[i * 2] = x * u; U[i * 2 + 1] = z * u; } else { U[i * 2] = (X > Z ? z : x) * u; U[i * 2 + 1] = y * u; } }
      }
      const G = new T.BufferGeometry(); G.setAttribute('position', new T.BufferAttribute(P, 3)); G.setAttribute('normal', new T.BufferAttribute(N, 4, true)); G.setAttribute('color', new T.BufferAttribute(C, 4, true)); G.setAttribute('uv', new T.BufferAttribute(U, 2)); G.setIndex(new T.BufferAttribute(ix.slice(), 1));
      const w = new T.Mesh(G, M[mat]); w.castShadow = m < 3; w.receiveShadow = m < 4; g.add(w);
    }
    return { g, flags: h.f };
  } catch { return null; }
};
