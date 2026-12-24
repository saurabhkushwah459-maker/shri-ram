// सुनाने वाले की आवाज़: file, subtitle और समय
import { SUB4 } from './bol4.js';
export const kv = (naam, text) => { const s = SUB4[naam]; if (s) return ['b/' + naam, s, s.at(-1)[0]]; const w = text.split(' '), l = []; let c = [], n = 0, k = 0; for (const q of w) { c.push(q); n += q.length + 1; if (/[।!?]$/.test(q) || c.join(' ').length > 46) { l.push([+(k / 13.5).toFixed(1), c.join(' ')]); k = n; c = []; } } if (c.length) l.push([+(k / 13.5).toFixed(1), c.join(' ')]); l.push([+(n / 13.5).toFixed(1), '']); return ['b/' + naam, l, n / 13.5]; };
