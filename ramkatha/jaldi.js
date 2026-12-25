// 3D नगरी बनने से पहले ही लेवल की पट्टी दिखा दो, ताकि दूसरा लेवल चुनने के लिए रुकना न पड़े। game.js बाद में यही पट्टी पूरी बनाता है।
import { NAAM } from './suchi.js';
const $ = i => document.getElementById(i), Q = new URLSearchParams(location.search), t = (Q.get('t') || '').split(',').map(Number); let SV = {}; try { SV = JSON.parse(localStorage.getItem('ramkatha1') || '{}'); } catch {}
const tara = n => Math.max((n === 1 ? SV : SV['l' + n])?.stars || 0, t[n - 1] || 0), khula = n => n === 1 || (n === 2 ? SV.done : SV['l' + (n - 1)]?.done) || tara(n - 1) > 0 || tara(n) > 0, ab = +Q.get('lv') || SV.lv || 1;
if (!window.__rk && !$('lvs').children.length) {
  $('lvs').innerHTML = NAAM.slice(1).map((_, i) => `<button class="al ${i + 1 === ab ? 'on' : ''}" ${khula(i + 1) ? '' : 'disabled'} aria-label="लेवल ${i + 1}: ${NAAM[i + 1]}"><b>${i + 1}</b><i>${[1, 2, 3].map(q => `<u class="${tara(i + 1) >= q ? 'k' : ''}"></u>`).join('')}</i></button>`).join('');
  [...$('lvs').children].forEach((b, i) => { b.onclick = () => { if (i + 1 === ab) return; SV.lv = i + 1; try { localStorage.setItem('ramkatha1', JSON.stringify(SV)); } catch {} Q.delete('lv'); location.replace(location.pathname + '?' + Q); }; });
  $('lvn').textContent = `लेवल ${ab}: ${NAAM[ab]}।`; $('lvs').children[ab - 1]?.scrollIntoView({ inline: 'center', block: 'nearest' });
}
