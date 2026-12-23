// सेटिंग का परदा और तीर वाले बटन। गेम का बाकी code game.js में है।
const $ = s => document.getElementById(s);
export const QN = ['हल्की', 'ठीक', 'बढ़िया', 'सबसे बढ़िया'], TEZ = [.5, .75, 1, 1.35, 1.8];
const TN = ['बहुत धीमी', 'धीमी', 'बीच की', 'तेज़', 'बहुत तेज़'];

// ---------- तीर वाले बटन: उंगली उठाए बिना एक से दूसरे पर सरका सकते हो ----------
export const pad = { l: 0, r: 0, u: 0, d: 0, id: null };
const el = $('dp'), bt = Object.fromEntries([...el.children].map(b => [b.dataset.k, b]));
const lagao = (l, r, u, d) => { Object.assign(pad, { l, r, u, d }); for (const k of 'lrud') bt[k].classList.toggle('on', !!pad[k]); };
export const padIn = e => { if (el.hidden) return false; const b = el.getBoundingClientRect(), g = 16; return e.clientX > b.left - g && e.clientX < b.right + g && e.clientY > b.top - g && e.clientY < b.bottom + g; };
export const padMove = e => { const b = el.getBoundingClientRect(), x = e.clientX - b.left - b.width / 2, y = b.top + b.height / 2 - e.clientY;
  if (Math.hypot(x, y) < b.width * .13) { lagao(0, 0, 1, 0); return; }              // बीच में दबाओ तो सीधा
  const a = Math.abs(Math.atan2(x, y)) * 57.3, s = x > 0; if (a > 140) lagao(0, 0, 0, 1); else lagao(+(a > 32 && !s), +(a > 32 && s), +(a < 62), 0); };
export const padUp = () => { pad.id = null; lagao(0, 0, 0, 0); };

// ---------- परदा ----------
export const makeSetting = (SV, badla) => {
  const se = $('se'), step = (id, n, max) => { $(id + 'p').innerHTML = Array.from({ length: max }, (_, i) => `<i class="${i < n ? 'k' : ''}"></i>`).join(''); $(id + '-').disabled = n <= (id === 'q' ? 0 : 1); $(id + '+').disabled = n >= max; };
  const two = (a, b, v) => { [[a, v], [b, !v]].forEach(([k, o]) => { $(k).classList.toggle('on', o); $(k).setAttribute('aria-pressed', o); }); };
  const dikhao = () => { two('c0', 'c1', SV.ctl !== 'gol'); two('a0', 'a1', !SV.kam); const q = SV.q === 'auto' ? 0 : SV.q + 1; step('q', q, 4); $('qn').textContent = q ? QN[q - 1] : 'अपने आप'; step('s', SV.sen, 5); $('sen').textContent = TN[SV.sen - 1]; step('k', SV.cam, 5); $('kn').textContent = TN[SV.cam - 1]; };
  const set = (k, v) => { SV[k] = v; badla(k); dikhao(); }, hd = (id, k) => { [-1, 1].forEach(d => { $(id + (d < 0 ? '-' : '+')).onclick = () => set(k, Math.max(1, Math.min(5, SV[k] + d))); }); };
  $('c0').onclick = () => set('ctl', 'btn'); $('c1').onclick = () => set('ctl', 'gol'); $('a0').onclick = () => set('kam', 0); $('a1').onclick = () => set('kam', 1); hd('s', 'sen'); hd('k', 'cam');
  $('q-').onclick = () => set('q', SV.q === 0 || SV.q === 'auto' ? 'auto' : SV.q - 1); $('q+').onclick = () => set('q', SV.q === 'auto' ? 0 : Math.min(3, SV.q + 1));
  $('sx').onclick = () => { se.hidden = true; }; return () => { dikhao(); se.hidden = false; se.scrollTop = 0; };
};
