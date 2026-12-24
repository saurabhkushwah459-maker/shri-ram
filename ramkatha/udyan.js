// राज उद्यान को बचपन वाले लेवल (4, 5, 9) के लिए तैयार करना
import { makeJanma } from './janma.js';
import { walls } from './ayodhya.js';
import { neev, LOG, kishor, VAN } from './duniya.js';
export const udyan = (ctx, mausam, bade) => {
  const J = makeJanma(ctx.scene, ctx.W, ctx.flame, ctx.hi, ctx.lt), D = neev(ctx, 'राज उद्यान', mausam); D.J = J; J.haal(7);
  J.palne.forEach(g => { g.visible = false; }); for (let i = walls.length - 1; i >= 0; i--) { const [a, b, c, d] = walls[i]; if (a > 600 && (b + d) / 2 < -20 && Math.abs(c - a - 1.7) < .01 && Math.abs(d - b - .8) < .01) walls.splice(i, 1); }
  const n = ['ram', 'bharat', 'lakshman', 'shatru'], p = [[-2, 24], [-.7, 24.6], [.7, 24.6], [2, 24]]; D.bhai = n.map((k, i) => D.add(bade ? kishor(k) : { ...LOG['b' + k] }, p[i][0], p[i][1], 0, D.van, 0, bade ? .93 - (i > 1 ? .03 : 0) : 1.0 - i * .035)); [D.ram, D.bharat, D.lakshman, D.shatru] = D.bhai;
  D.sneh = () => J.sneh.filter(s => s.zone === 'van').map(s => [s.g, s.l, s.bol, s.sur, s.r]); return D;
};
export { VAN };
