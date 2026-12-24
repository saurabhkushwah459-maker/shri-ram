// लेवल 7, 8 और 13: खिलाड़ी स्वयं श्रीराम
import { SAJ, dhanushG } from './duniya.js';
export const heroNaam = 'shishya~k-ram';
export const hero = (hai, murti, person) => { if (!hai(heroNaam)) return person({ skin: '#5f96dc', dhoti: '#f4b61e', sash: '#ffd35a', crown: 1 }); const g = murti(heroNaam); SAJ.veer('#c3141c', .98)(g); const d = dhanushG(1); d.rotation.set(0, Math.PI, .5); d.position.set(-.02, .05, -.17); g.B.spine.add(d); g.dhanush = d; d.visible = false; return g; };
