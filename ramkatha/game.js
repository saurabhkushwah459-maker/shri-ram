// राम कथा, लेवल 1: चलना, बातचीत, मिशन, सवाल और scene
import { T, M, makeMaterials, part, box, cyl, ball, ring, lathe, smooth, clamp } from './kit.js';
import { person, animate } from './people.js';
import { murti, murtiLoad, murtiHai, pehno, aankhY } from './murti.js';
import { makeWorld, walls, ground, WATER, HALL, SUN, SHOPS } from './ayodhya.js';
import { BOL } from './bol.js';
import { BOL2 } from './bol2.js';
import { JAWAB } from './jawab.js';
import { makeYagya, RAAH, VAN } from './yagya.js';
import { level2 } from './lev2.js';
import { BOL3 } from './bol3.js';
import { makeJanma, PALNE } from './janma.js';
import { level3 } from './lev3.js';
import { janwarTick } from './janwar.js';
import { KUL, NAAM, SWAGAT } from './suchi.js';
import { pad, padIn, padMove, padUp, makeSetting, TEZ } from './setting.js';

const $ = s => document.getElementById(s), KEY = 'ramkatha1', wait = ms => new Promise(r => setTimeout(r, ms));
let SV = { m: 0, stars: 0, done: 0, girl: 0, music: 1, snd: 1, lite: null }; try { SV = { ...SV, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
SV.q ??= SV.lite === true ? 0 : SV.lite === false ? 2 : 'auto'; SV.ctl ??= 'btn'; SV.sen ??= 3; SV.cam ??= 3; SV.kam ??= matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 0;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(SV)); } catch {} };
// कौन सा लेवल: हर लेवल का हिसाब अलग रहता है
const Q0 = new URLSearchParams(location.search), lvQ = +Q0.get('lv') || 0, tare = (Q0.get('t') || '').split(',').map(Number), taraN = n => Math.max((n === 1 ? SV : SV['l' + n])?.stars || 0, tare[n - 1] || 0, +(n === 1 && Q0.get('k')) || 0, +(n === 2 && Q0.get('k2')) || 0),
  khulaN = n => n === 1 || (n === 1 ? SV.done : n === 2 ? SV.done : SV['l' + (n - 1)]?.done) || taraN(n - 1) > 0 || lvQ === n || taraN(n) > 0, LVm = clamp(Math.floor(lvQ || SV.lv || 1), 1, KUL), LV = (() => { let n = LVm; while (!khulaN(n)) n--; return n; })(), PG = LV > 1 ? (SV['l' + LV] ??= { m: 0, stars: 0, done: 0, p: null }) : SV;
const goLv = n => { SV.lv = n; save(); Q0.delete('lv'); location.replace(location.pathname + '?' + Q0); };
if (LV === 2) Object.assign(BOL, BOL2); if (LV === 3) Object.assign(BOL, BOL3);
// लेवल 4 से आगे: हर लेवल अपनी अलग file में, खेलते समय ही उतरता है
const AG = LV > 3 ? await import(`./lev${LV}.js`) : null; if (AG) { const v = await import('./bol4.js'); Object.assign(BOL, v.BOL4); Object.assign(JAWAB, v.JAWAB4); }
const weak = (navigator.deviceMemory || 8) < 4 || (navigator.hardwareConcurrency || 8) < 5; let ql = SV.q === 'auto' ? (weak ? 1 : 2) : SV.q, lite = ql < 2;   // ql: 0 हल्की, 1 ठीक, 2 बढ़िया, 3 सबसे बढ़िया

// ---------- आवाज़ ----------
let ac, mg, sg; const buf = {}, loops = {};
const load = n => buf[n] ??= fetch(n + '.mp3').then(r => r.arrayBuffer()).then(d => new Promise((k, j) => { const p = ac.decodeAudioData(d, k, j); p?.then?.(k, j); })).catch(() => null);
const audio = () => { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); mg = ac.createGain(); sg = ac.createGain(); mg.connect(ac.destination); sg.connect(ac.destination); vol(); try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {} } catch { return; } } if (ac.state !== 'running') ac.resume().catch(() => {}); };
const vol = () => { if (!ac) return; mg.gain.setTargetAtTime(SV.music ? 1 : 0, ac.currentTime, .1); sg.gain.setTargetAtTime(SV.snd ? 1 : 0, ac.currentTime, .1); };
const play = async (n, v = 1, rate = 1) => { if (!ac) return; const b = await load(n); if (!b) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.playbackRate.value = rate; g.gain.value = v; s.connect(g).connect(sg); s.start(); return s; };
// बोली: WebAudio न जागे तो सीधे <audio> से
const bolPlay = async (n, v, thik) => { if (!ac) return; const b = await load(n); if (await JAG.chalu(() => ac) && b) return thik() ? play(n, v) : undefined; if (!thik()) return; if (SV.snd) return await JAG.baja('bol', n + '.mp3', { v, abhi: thik }) || undefined; const o = { onended: null, stop() { clearTimeout(o.x); } }; o.x = setTimeout(() => o.onended?.(), (b?.duration || 2) * 1000); return o; };
const loop = async (n, v, bus) => { if (!ac || loops[n]) return; loops[n] = { v: 0 }; const b = await load(n); if (!b) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.loop = true; g.gain.value = 0; s.connect(g).connect(bus); s.start(); loops[n] = { g, v }; };
const lv = (n, v) => { const l = loops[n]; if (l?.g && Math.abs(l.v - v) > .01) { l.v = v; l.g.gain.setTargetAtTime(v, ac.currentTime, .5); } };
const tone = (f, t = .15, v = .1, at = 0) => { if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + at; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.0001, n); g.gain.exponentialRampToValueAtTime(v, n + .01); g.gain.exponentialRampToValueAtTime(.0001, n + t); o.connect(g).connect(sg); o.start(n); o.stop(n + t + .05); };
const good = () => [523, 659, 784].forEach((f, i) => tone(f, .35, .1, i * .09)), bad = () => tone(196, .3, .12);
let surN = ''; const surS = new Set(['z-bansi', 'z-utsav']), sur = n => { surN = n; if (n) surS.add(n); if (n) loop(n, 0, mg); };
let vo = null; const hush = () => { try { vo?.stop(); } catch {} vo = null; };
// सामने वाला बोले: नई बात शुरू हो या पुरानी बंद हो, तो पिछली आवाज़ रुक जाती है
let bs = null, bid = 0; const chup = () => { bid++; try { bs?.stop(); } catch {} bs = null; };
const bolo = async (f, fin) => { chup(); const id = bid, s = await bolPlay(f, .95, () => id === bid); if (!s) { if (id === bid) fin(); return; } if (id !== bid) { try { s.stop(); } catch {} return; } bs = s; s.onended = () => { if (id === bid) { bs = null; fin(); } }; };
const BM = [['n', 'mata', 'bachcha'], ['sadhu', 'kv1'], ['phool', 'kumhar', 'phal', 'kapda', 'sunar'], ['sainik'], ['dash', 'mantri', 'rishi', 'kv2']], bolLoad = i => { if (ac) Object.values(BOL).forEach(([f]) => { if (LV > 3 ? f.startsWith(`b/${LV}-${i}-`) : LV > 1 ? f.startsWith(`${LV === 2 ? 'y' : 'z'}${LV === 2 ? i + 1 : i}-`) : BM[i]?.some(p => f.startsWith('b-' + p))) load(f); }); };
// सही जवाब खिलाड़ी की आवाज़ में बोला जाए; गलत जवाब की कोई आवाज़ नहीं
const jawab = t => new Promise(r => { const v = JAWAB[t]; if (!v || !SV.snd || !ac) { r(false); return; } let ok = false; const fin = () => { if (!ok) { ok = true; r(true); } }; setTimeout(fin, v[1] * 1000 + 1500); bolo(v[0], fin); });
const jawabLoad = () => Object.values(JAWAB).forEach(([f]) => load(f));
const talkOver = async (n, subs) => { hush(); const id = talkOver.id = {}; const s = await bolPlay(n, 1.15, () => talkOver.id === id); if (talkOver.id !== id) { try { s?.stop(); } catch {} return; } vo = s; const t0 = clock; $('sb').hidden = false; subT = { id, subs, t0 }; };
let subT = null; const subsTick = () => { if (!subT) return; const t = clock - subT.t0, l = subT.subs, c = [...l].reverse().find(q => t >= q[0]); if (c && c[1] === '') { subT = null; $('sb').hidden = true; return; } if (c && $('sb').textContent !== c[1]) $('sb').textContent = c[1]; };
const noSub = () => { talkOver.id = null; hush(); subT = null; $('sb').hidden = true; };

// ---------- दृश्य ----------
const cv = $('c'), R = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.12; R.shadowMap.type = T.PCFSoftShadowMap; makeMaterials(R);
const scene = new T.Scene(), cam = new T.PerspectiveCamera(62, .5, .15, 900); scene.fog = new T.FogExp2('#f5b970', .0034);
const hemi = new T.HemisphereLight('#ffe9cc', '#b98a58', 1.9), sun = new T.DirectionalLight('#ffd296', 3.3); scene.add(hemi, sun, sun.target);
sun.shadow.mapSize.set(1536, 1536); Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 5, far: 130 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .05;
const sky = new T.Mesh(new T.SphereGeometry(800, 24, 14), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { sun: { value: SUN }, t: { value: 0 }, sham: { value: 0 }, rang: { value: new T.Vector3(1, 1, 1) } },
  vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec3 d;uniform vec3 sun;uniform float t,sham;uniform vec3 rang;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float b(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.1+3.;a*=.5;}return v;}
  void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(vec3(1.,.56,.2),vec3(.95,.63,.36),smoothstep(0.,.17,y));c=mix(c,vec3(.13,.33,.66),smoothstep(.1,.6,y));
  float s=max(dot(v,sun),0.);c+=vec3(1.,.42,.1)*pow(s,7.)*.34+vec3(1.,.55,.2)*pow(s,70.)*.55+vec3(4.,2.7,1.3)*smoothstep(.9991,.9995,s);
  if(v.y>.02){vec2 p=v.xz/(v.y+.22)*1.5+t*.006;float k=smoothstep(.48,.78,b(p));c=mix(c,mix(vec3(1.,.6,.36),vec3(1.,.86,.7),smoothstep(.5,.8,b(p+.08))),k*.75*smoothstep(.02,.16,v.y));}
  if(sham>0.){vec3 e=mix(vec3(.86,.34,.2),vec3(.34,.15,.36),smoothstep(0.,.22,y));e=mix(e,vec3(.045,.06,.2),smoothstep(.12,.6,y));vec3 g=floor(v*150.);float q=fract(sin(dot(g,vec3(12.9,78.2,37.7)))*43758.5);e+=vec3(1.,.95,.8)*step(.9972,q)*smoothstep(.12,.4,y)*(.6+.4*sin(t*3.+q*900.));e+=(c-vec3(.4))*.14;c=mix(c,e,sham);}
  gl_FragColor=vec4(c*rang,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }` })); scene.add(sky);

const W = makeWorld(scene, !lite, LV === 2);
// लौ
const fT = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 96; const x = c.getContext('2d'), g = x.createRadialGradient(32, 62, 2, 32, 56, 34); g.addColorStop(0, '#fff8d8'); g.addColorStop(.3, '#ffcf4a'); g.addColorStop(.65, '#ff7a1cbb'); g.addColorStop(1, '#ff3a0000'); x.fillStyle = g; x.beginPath(); x.moveTo(32, 2); x.bezierCurveTo(38, 30, 60, 48, 52, 74); x.bezierCurveTo(46, 94, 18, 94, 12, 74); x.bezierCurveTo(4, 48, 26, 30, 32, 2); x.fill(); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; })();
const flames = []; const flame = (x, y, z, s, par = scene) => { const f = new T.Sprite(new T.SpriteMaterial({ map: fT, blending: T.AdditiveBlending, depthWrite: false, transparent: true })); f.position.set(x, y, z); f.s = s; f.p = x * 3 + z; par.add(f); flames.push(f); return f; };
W.flames.forEach(f => flame(...f, f[0] > 300 ? W.hall : W.city));
if (LV === 2) {
  // यज्ञशाला के बीच से गुज़रने वाले राहगीर हटाओ, और मोर पंख नई जगह
  W.walkers.filter(o => o.position.z < -40).forEach(o => { W.people.splice(W.people.indexOf(o), 1); o.removeFromParent(); });
  makeYagya(scene, W, flame, !lite); W.spots.pankh = [[-27.5, -34], [18, 9.4], [-36.8, 19.6], [VAN - 20.4, 14.6], [VAN + 23.4, -3]];
}

if (LV === 3) { makeJanma(scene, W, flame, !lite, { hemi, sun, sky: sky.material, cam }); W.spots.pankh = [[-27.5, -34], [18, 9.4], [VAN - 18, 28], [VAN + 19.5, 8.2], [VAN - 13, 3.4]]; }
else W.tick.push((t, dt) => janwarTick(dt, cam.position, !lite));
if (AG) { scene.add(cam); AG.duniya({ scene, W, flame, hi: !lite, lt: { hemi, sun, sky: sky.material, cam } }); W.spots.pankh = AG.pankh; }

// ---------- खिलाड़ी ----------
const looks = [{ skin: '#a86c46', dhoti: '#eddfc4', border: '#d8c39a', kurta: '#efe2c8', turban: '#f1e6cf', bag: 1, beard: .5, mooch: 1, shoe: '#6b3a1c' }, { skin: '#d09a68', fem: 1, dhoti: '#f08a24', border: '#f0b23a', blouse: '#c3281c', odh: '#ffd23c', bag: 1 }];
let me; const makeMe = () => { const o = me; me = AG?.hero ? AG.hero(murtiHai, murti, person) : !SV.girl && murtiHai('yatri3') ? murti('yatri3') : person(looks[SV.girl ? 1 : 0]); me.scale.setScalar(.95); scene.add(me); if (o) { me.position.copy(o.position); me.rotation.copy(o.rotation); me.visible = o.visible; me.pose = o.pose; me.air = o.air; scene.remove(o); } else { me.position.set(0, 0, 80); me.rotation.y = Math.PI; } }; makeMe(); 
// फोटो से बने किरदार: एक-एक करके उतरें, और उतरते ही पुराने वाले की जगह ले लें
(async () => {
  if (await murtiLoad(AG?.heroNaam || 'yatri3') && (AG?.hero || !SV.girl)) makeMe();
  await murtiLoad('dashrath'); [W.log.dashrath, ...(W.Y ? [W.Y.raja, W.Y.rajaV, W.Y.rajaY, W.Y.rajaH] : [])].forEach(p => pehno(p, 'dashrath'));
  await murtiLoad('vashishth'); [W.log.rishi, W.Y?.vashY].forEach(p => pehno(p, 'vashishth'));
  if (W.Y) { await murtiLoad('kaushalya'); pehno(W.Y.rani[0][1], 'kaushalya'); }
  // बाकी सब: जिसके कपड़ों में 'roop' लिखा है, वह उसी नाम का रूप पहनता है। पास के मिशन वाले पहले
  const kram = AG ? AG.kram || [] : LV === 3 ? ['grihini', 'nagar2', 'kaushalya', 'phoolwali', 'sainik', 'kaikeyi', 'sumitra', 'sumantra', 'kapdewala', 'sunar', 'grihastha', 'mataji', 'bachcha'] : LV === 2 ? ['sumantra', 'rishyashring', 'shishya', 'divya', 'sumitra', 'kaikeyi', 'rishi1', 'rishi2', 'rishi3', 'sainik', 'phoolwali', 'kapdewala'] : ['grihastha', 'mataji', 'bachcha', 'kisan', 'grihini', 'nagar2', 'karigar', 'sainik', 'sadhu', 'phoolwali', 'kumhar', 'phalwala', 'kapdewala', 'sunar', 'sumantra', 'rishi1', 'rishi2'], sab = [...new Set(W.people.map(p => p.o?.roop).filter(Boolean))];
  for (const n of [...kram.filter(k => sab.includes(k)), ...sab.filter(k => !kram.includes(k))]) { await murtiLoad(n); W.people.filter(p => p.o?.roop === n).forEach(p => pehno(p, n)); await wait(60); }
  W.sajSab = 1;
})();
const blob = new T.Mesh(new T.CircleGeometry(.42, 16).rotateX(-1.5708), new T.MeshBasicMaterial({ color: '#2a1206', transparent: true, opacity: .3, depthWrite: false })); scene.add(blob);
let vy = 0, spd = 0, yaw = 0, pit = .26, dist = 5.4, lastDrag = -9, clock = 0, mode = 'menu', jx = 0, jy = 0; const keys = {};
const hallIn = () => me.position.x > 300 && me.position.x < 600, vanIn = () => me.position.x > 600;
let lock = false, hintT = 0; const setLock = v => { lock = v; me.visible = !v; $('jm').hidden = v; ctlDikhao(); }; const ctlDikhao = () => { $('jo').hidden = lock || SV.ctl !== 'gol'; $('dp').hidden = lock || SV.ctl === 'gol'; };

// ---------- निशान ----------
const mark = part(b => { b.add('gold', cyl(0, 4), '#ffd35c', [0, .62, 0], [.3, .62, .3], [3.1416, 0, 0]); b.add('gold', ball(8, 6), '#fff0b0', [0, .82, 0], .1); }); mark.traverse(o => { o.castShadow = false; });
const halo = new T.Mesh(new T.RingGeometry(.62, .8, 32).rotateX(-1.5708), new T.MeshBasicMaterial({ color: '#ffd35c', transparent: true, opacity: .8, depthWrite: false })); scene.add(mark, halo);
const NT = 14, trail = new T.InstancedMesh(new T.CircleGeometry(.13, 10).rotateX(-1.5708), new T.MeshBasicMaterial({ color: '#ffb92e', transparent: true, opacity: .95, depthWrite: false }), NT); trail.frustumCulled = false; scene.add(trail);
const ND = { s: [0, 80], a: [0, 60], b: [0, 25], w: [-9, 12], e: [9, 12], n: [0, 0], g: [-36.4, 12], gd: [-39.6, 22], gb: [-38.4, 30], b1: [18, 5], b2: [32, 4], b3: [40, 6], p: [0, -36], p2: [1, -51] }, ED = 's-a a-b b-w b-e w-n e-n w-g g-gd gd-gb e-b1 n-b1 b1-b2 b2-b3 n-p p-p2'.split(' ').map(e => e.split('-'));
if (AG?.raah) { AG.raah.forEach(([k, x, z, ...a]) => { ND[k] = [x, z]; a.forEach(q => ED.push([k, q])); }); }
if (LV === 3 || AG?.udyan) { Object.assign(ND, { r2: [-17, -38.6], r3: [-24, -33], g1: [VAN, 42], g2: [VAN, 24], g3: [VAN - 9.6, 21], g4: [VAN - 9.6, 7], g5: [VAN + 9.6, 21], g6: [VAN + 9.6, 7], g7: [VAN, 4.6], g8: [VAN, -4], g9: [VAN, -11] }); ED.push(['p', 'r2'], ['r2', 'r3'], ...'g1-g2 g2-g3 g2-g5 g3-g4 g5-g6 g4-g7 g6-g7 g7-g8 g8-g9'.split(' ').map(e => e.split('-'))); }
if (LV === 2) { Object.assign(ND, { q1: [7.6, -37.6], q2: [7.6, -49] }); ED.splice(ED.findIndex(e => e[0] === 'p' && e[1] === 'p2'), 1, ['p', 'q1'], ['q1', 'q2'], ['q2', 'p2']); ED.push(['p', 'r1'], ['r1', 'r2'], ['r2', 'r3']); Object.assign(ND, { r1: [-7.6, -36], r2: [-17, -38.6], r3: [-23, -34] });
  RAAH.forEach((p, i) => { ND['v' + i] = [VAN + p[0], p[1]]; if (i) ED.push(['v' + (i - 1), 'v' + i]); }); [['w1', -19, 17, 'v2'], ['w2', -24, 8, 'w1'], ['w3', 18, 3, 'v4'], ['w4', 25, -4, 'w3']].forEach(([k, x, z, a]) => { ND[k] = [VAN + x, z]; ED.push([k, a]); }); }
const D2 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
// बीच में दीवार तो नहीं?
const clear = (A, B) => { const d = D2(A, B), n = Math.ceil(d / .5), r = .3; for (let i = 1; i < n; i++) { const x = A[0] + (B[0] - A[0]) * i / n, z = A[1] + (B[1] - A[1]) * i / n; for (const [a, b, c, e] of walls) if (x > a - r && x < c + r && z > b - r && z < e + r) return false; } return true; };
const route = (A, Z) => { if (hallIn() || clear(A, Z)) return [A, Z]; const ks = Object.keys(ND), near = p => { const l = ks.map(k => [k, D2(p, ND[k])]).sort((x, y) => x[1] - y[1]), v = l.slice(0, 7).filter(q => clear(p, ND[q[0]])); return v.length ? v : l.slice(0, 2); }, d = {}, pr = {}, q = new Set(ks); near(A).forEach(([k, v]) => { d[k] = v; });
  while (q.size) { let u = null; for (const k of q) if (d[k] !== undefined && (u === null || d[k] < d[u])) u = k; if (u === null) break; q.delete(u); for (const [a, b] of ED) { const v = a === u ? b : b === u ? a : null; if (v && q.has(v)) { const n = d[u] + D2(ND[u], ND[v]); if (d[v] === undefined || n < d[v]) { d[v] = n; pr[v] = u; } } } }
  let best = null, bv = 1e9; for (const [k, v] of near(Z)) if (d[k] !== undefined && d[k] + v < bv) { bv = d[k] + v; best = k; } const l = [Z]; while (best) { l.unshift(ND[best]); best = pr[best]; } l.unshift(A); return l; };

// मोर पंख
let pankh = 0; const feathers = W.spots.pankh.map(([x, z]) => { const g = part(b => { b.add('paint', cyl(1, 5), '#e8d9a0', [0, -.5, 0], [.014, .7, .014]); b.add('leaf', ball(10, 6), '#1f9a5a', [0, .32, 0], [.2, .34, .02], 0, 0); b.add('gold', ball(10, 6), '#ffc24a', [0, .34, 0], [.12, .18, .035]); b.add('paint', ball(10, 6), '#1b6fc0', [0, .32, 0], [.085, .12, .05]); b.add('paint', ball(8, 6), '#14205a', [0, .3, 0], [.045, .06, .062]); }); g.position.set(x, 1.1, z); scene.add(g); return g; });

// ---------- मिशन ----------
let mi = -1, tasks = [], acts = [], tgt = null, kn = 0; const L = W.log;
const at = (o, r = 2.5) => ({ p: [o.position.x, o.position.z], r, npc: o });
const hudM = () => { const m = MI[mi]; $('mt').textContent = m ? m.t : ''; $('ml').innerHTML = tasks.map(t => `<li class="${t.k ? 'k' : ''}">${t.t}${t.n ? ` (${t.c || 0}/${t.n})` : ''}</li>`).join(''); };
// ठीक वही जगह याद रखना: मिशन, कौन से काम हुए, कहाँ खड़े हो, मोर पंख
const yaad = () => { if (mi < 0 || lock) return; const all = tasks.every(t => t.k), p = me.position; if (all && PG.m <= mi) return;
  PG.p = { m: all ? PG.m : mi, k: all ? {} : Object.fromEntries(tasks.filter(t => t.c).map(t => [t.id, t.c])), g: all ? [] : acts.filter(a => a.key && a.gone).map(a => a.key), x: +p.x.toFixed(2), z: +p.z.toFixed(2), r: +me.rotation.y.toFixed(2), f: feathers.flatMap((f, i) => f.visible ? [] : [i]) }; save(); };
const tick1 = id => { hintT = clock; const t = tasks.find(q => q.id === id); if (!t || t.k) return; t.c = (t.c || 0) + 1; if (!t.n || t.c >= t.n) { t.k = 1; good(); } else tone(700, .2, .1); hudM(); if (tasks.every(q => q.k)) next(); else yaad(); };
const done = id => tasks.find(q => q.id === id)?.k;
const toast = t => { $('tl').innerHTML = `<div id="ts"></div>`; $('ts').textContent = t; const q = $('ts'); setTimeout(() => q.remove(), 3300); };
const next = async () => { const m = MI[mi]; tgt = null; if (m?.end) await m.end(); if (mi < MI.length - 1) { toast(`मिशन ${mi + 1} पूरा!`); play('a-ghanta', .5); PG.m = mi + 1; save(); await wait(900); start(mi + 1); } };
let dest = null; const start = (i, P) => { mi = i; hintT = clock; dest = null; const m = MI[i]; bolLoad(i); setTimeout(() => bolLoad(i + 1), 9000); tasks = m.k.map(q => ({ ...q })); acts = m.a(); if (P && (LV > 2 || i !== 3)) wapas(P); hudM(); return m.go?.(P); };
const wapas = P => { tasks.forEach(t => { if (P.k[t.id]) { t.c = P.k[t.id]; if (!t.n || t.c >= t.n) t.k = 1; } }); acts.forEach(a => { if (P.g.includes(a.key)) a.gone = 1; }); };

let MI = [
  { t: 'मिशन 1: अयोध्या में प्रवेश', k: [{ id: 'n1', t: 'द्वार पर नगरवासी से मिलो' }, { id: 'n2', t: 'राजमार्ग पर माता जी से मिलो' }, { id: 'ch', t: 'छोटे बच्चे से मिलो' }], a: () => [
    { ...at(L.n1), id: 'n1', l: 'बात करो', f: async () => { await say(L.n1, 'नगरवासी', 'स्वागत है यात्री! आप अयोध्या नगरी में पधारे हैं।'); tick1('n1'); } },
    { ...at(L.n2), id: 'n2', l: 'बात करो', f: async () => { await say(L.n2, 'नगरवासी', 'हमारे महाराज दशरथ जी के शासन में पूरी नगरी सुख और शांति से रहती है।'); tick1('n2'); } },
    { ...at(L.bachcha), id: 'ch', l: 'बात करो', f: async () => { const c = await say(L.bachcha, 'छोटा बच्चा', 'क्या आप राजमहल देखने जा रहे हैं?', ['हाँ, राजमहल देखना है!', 'पहले पूरी नगरी घूमूँगा।']); await say(L.bachcha, 'छोटा बच्चा', c ? 'तो सरयू माँ के दर्शन ज़रूर करना!' : 'तो पहले सरयू माँ के दर्शन करो। सब यही करते हैं!'); L.bachcha.pose = 'wave'; tick1('ch'); } }] },
  { t: 'मिशन 2: सरयू नदी के दर्शन', k: [{ id: 'gh', t: 'सरयू घाट तक पहुँचो' }, { id: 'be', t: 'मंदिर की घंटी बजाओ' }, { id: 'di', t: 'नदी में दीपक बहाओ', n: 3 }, { id: 'sa', t: 'साधु महाराज से बात करो' }], a: () => [
    { p: [-37.6, 14], r: 3.6, id: 'gh', auto: 1, f: async () => { tick1('gh'); talkOver('kv2', [[0, 'अयोध्या की जीवनरेखा थी पवित्र सरयू नदी।'], [3.3, 'इसके तट पर लोग पूजा-अर्चना करते, ध्यान लगाते'], [6.8, 'और अपने दिन की शुरुआत करते थे।'], [9.6, '']]); } },
    { p: W.spots.bell, r: 2.6, id: 'be', l: 'घंटी बजाओ', f: async () => { me.pose = 'reach'; W.bell.swing = 1; play('a-ghanta', .9); await wait(900); me.pose = ''; tick1('be'); } },
    ...W.spots.diye.map((p, i) => ({ p, r: 1.7, id: 'di', key: 'd' + i, l: 'दीपक जलाओ', f: async () => { me.pose = 'reach'; diya(p[0], p[1]); await wait(800); me.pose = 'namaste'; await wait(700); me.pose = ''; tick1('di'); } })),
    { ...at(L.sadhu, 2.7), id: 'sa', l: 'बात करो', f: async () => { me.pose = 'namaste'; await say(L.sadhu, 'साधु महाराज', 'पुत्र, जीवन में हमेशा सत्य और धर्म के मार्ग पर चलना। यही मनुष्य का सबसे बड़ा कर्तव्य है।'.replace('पुत्र', SV.girl ? 'पुत्री' : 'पुत्र')); me.pose = ''; tick1('sa'); } }],
    end: () => say(null, 'ज्ञान', 'अयोध्या नगरी सरयू नदी के तट पर स्थित मानी जाती है।') },
  { t: 'मिशन 3: अयोध्या का बाज़ार', k: [{ id: 'du', t: 'फूलवाली से मिलो' }, { id: 'v0', t: 'फूलों की माला लो' }, { id: 'v1', t: 'मिट्टी का दीपक लो' }, { id: 'v2', t: 'पूजा के लिए फल लो' }], a: () => {
    const need = () => done('du'), shop = (i, npc, nm, q, o, bol) => ({ p: [SHOPS[i][1], SHOPS[i][2] + (SHOPS[i][3] ? -2.1 : 2.1)], r: 2, npc, id: i < 3 ? 'v' + i : 'x' + i, opt: i > 2, on: need, l: 'दुकान देखो', f: async () => { const c = await say(npc, nm, q, o); if (i > 2) { if (c === 0) { bad(); await say(npc, nm, bol); } return; } if (c === 0) { await say(npc, nm, bol); tick1('v' + i); } else { bad(); await say(npc, nm, 'सोच लो यात्री। पूजा की थाली में क्या जाता है?'); } } });
    return [{ p: [25, 1.2], r: 2.6, npc: L.phool, id: 'du', l: 'बात करो', f: async () => { await say(L.phool, 'फूलवाली', 'आइए यात्री! अयोध्या के बाज़ार में आपका स्वागत है।'); await say(L.phool, 'फूलवाली', 'आज राजमहल में विशेष तैयारियाँ चल रही हैं। पूरी नगरी में उत्सव जैसा माहौल है।'); await say(L.phool, 'फूलवाली', 'महल जा रहे हो? तो पूजा की तीन चीज़ें लेते जाओ: माला, दीपक और फल।'); tick1('du'); } },
      shop(0, L.phool, 'फूलवाली', 'बोलो, क्या दूँ?', ['गेंदे की ताज़ी माला', 'सूखे हुए पत्ते'], 'ये लो, आज सुबह ही गूँथी है।'), shop(1, L.kumhar, 'कुम्हार', 'मेरे बर्तन अयोध्या में सबसे अच्छे हैं। क्या चाहिए?', ['मिट्टी का दीपक', 'पानी का बड़ा घड़ा'], 'ये दीपक लो। घी डालोगे तो देर तक जलेगा।'), shop(2, L.phal, 'फलवाले काका', 'मीठे आम, केले, अनार! पूजा के लिए क्या दूँ?', ['पूजा के लिए ताज़े फल', 'कच्ची खट्टी इमली'], 'ये लो, सबसे मीठे वाले चुनकर दिए हैं।'),
      shop(3, L.kapda, 'कपड़े वाले', 'रेशम देखो यात्री, रेशम!', ['एक रेशमी कपड़ा लेना है', 'अभी नहीं, धन्यवाद'], 'कपड़ा तो अच्छा है, पर पूजा के लिए माला, दीपक और फल चाहिए।'), shop(4, L.sunar, 'सुनार', 'सोने के कंगन, मोतियों के हार!', ['एक हार दिखाओ', 'अभी नहीं, धन्यवाद'], 'हार तो सुंदर है, पर पहले पूजा की चीज़ें पूरी कर लो।')]; } },
  { t: 'मिशन 4: राजमहल की ओर', k: [{ id: 'sk', t: 'महल के सैनिक से बात करो' }, { id: 'an', t: 'महल के अंदर जाओ' }], a: () => [
    { ...at(L.sainik, 2.9), id: 'sk', l: 'बात करो', f: async () => { let c = await say(L.sainik, 'सैनिक', 'रुकिए यात्री! यह महाराज दशरथ का राजमहल है। यहाँ प्रवेश के लिए अनुमति आवश्यक है।', ['मैं पूजा की माला, दीपक और फल लाया हूँ।'.replace('लाया', SV.girl ? 'लाई' : 'लाया'), 'मुझे बस अंदर जाना है!']); if (c === 1) { bad(); await say(L.sainik, 'सैनिक', 'ऐसे नहीं यात्री। बताइए, आपके हाथ में क्या है?', ['पूजा की माला, दीपक और फल।']); } await say(L.sainik, 'सैनिक', 'आप नगर भ्रमण के लिए आए हैं? आइए, मैं आपको राजमहल के बारे में बताता हूँ।'); await say(L.sainik, 'सैनिक', 'यहीं महाराज का दरबार लगता है। द्वार खोलो!'); tick1('sk'); await dwar(); } }] },
  { t: 'मिशन 5: राजा दशरथ का दरबार', k: [{ id: 'ra', t: 'महाराज दशरथ के पास जाओ' }, { id: 'pr', t: 'महाराज को प्रणाम करो' }, { id: 'gy', t: 'ऋषि के 3 सवालों के जवाब दो' }], a: () => [
    { p: [HALL, -12], r: 2.6, id: 'ra', auto: 1, f: async () => { await say(L.dashrath, 'राजा दशरथ', 'अयोध्या में आपका स्वागत है। हमारे राज्य में सभी नागरिकों का सुख और कल्याण ही हमारा सबसे बड़ा कर्तव्य है।'); await say(L.mantri, 'मंत्री', 'महाराज, आपकी न्यायप्रियता और प्रजा के प्रति प्रेम के कारण अयोध्या समृद्ध है।'); tick1('ra'); } },
    { p: [HALL, -12.4], r: 3, id: 'pr', on: () => done('ra'), l: 'प्रणाम करो', f: async () => { me.pose = 'namaste'; L.dashrath.pose = 'bless'; face(me, L.dashrath); camTo(HALL + 1.9, 2.1, -9.6, HALL - .1, 1.75, -18); talkOver('kv3', [[0, 'राजा दशरथ अपने पराक्रम, दयालुता और धर्मनिष्ठा के लिए प्रसिद्ध थे।'], [5.3, 'उनका राज्य सूर्यवंश की गौरवशाली परंपरा को'], [8.5, 'आगे बढ़ा रहा था।'], [10.3, '']]); await until(() => !subT, 12000); me.pose = ''; L.dashrath.pose = ''; cc = null; tick1('pr'); } },
    { ...at(L.rishi, 3), id: 'gy', on: () => done('pr'), l: 'बात करो', f: () => quiz() },
    { p: [HALL + 3.1, -15.4], r: 1.9, id: 'pl', opt: 1, on: () => done('pr'), l: 'पालना देखो', f: () => say(W.palna, 'खाली पालना', 'पालना खाली है। महाराज दशरथ के यहाँ अभी कोई संतान नहीं है।') }], go: () => {}, end: () => samapt() }
];

const until = async (f, max = 1e9) => { const e = clock + max / 1000; while (!f() && clock < e) await wait(60); };
const face = (o, p) => { const q = p.position || p; o.rotation.y = Math.atan2(q.x - o.position.x, q.z - o.position.z); };
// नदी में दीया
const boats = []; const diya = (x, z) => { const g = part(b => { b.add('leaf', lathe([[0, 0], [.2, .02], [.26, .09], [0, .05]], 9), '#4f8f3c', [0, 0, 0], 1.2, 0, 0); b.add('paint', lathe([[0, .04], [.1, .04], [.16, .12], [.13, .12], [0, .08]], 10), '#c96a38', [0, 0, 0], 1, 0, 0); for (let i = 0; i < 6; i++) b.add('paint', ball(6, 4), i % 2 ? '#ff8a1c' : '#f4648a', [Math.cos(i) * .2, .1, Math.sin(i) * .2], .05, 0, 0); }); g.position.set(x - .7, ground(x - .7, z) + .05, z); scene.add(g); const f = flame(0, .26, 0, .32, g); boats.push({ g, t: 0, x0: x - .7, z0: z, f }); tone(880, .3, .06); };

// ---------- बातचीत ----------
let dRes = null, cc = null, npcNow = null; const camTo = (x, y, z, a, b, c, cut) => { cc = { p: new T.Vector3(x, y, z), l: new T.Vector3(a, b, c) }; if (cut) { cam.position.copy(cc.p); look.copy(cc.l); } };
const say = (o, name, text, opts) => new Promise(res => {
  mode = 'talk'; jx = jy = 0; $('hud').hidden = true; if (o || !opts) noSub();
  if (o && o !== W.palna) { npcNow = o; me.visible = false; if (!o.sit) face(o, me); if (Math.hypot(o.position.x - me.position.x, o.position.z - me.position.z) > .1) face(me, o); if (o.pose !== 'lap' && o.pose !== 'spear' && o.pose !== 'godi') { o.was ??= o.pose; o.pose = 'talk'; }
    const s = o.scale.y, hy = o.position.y + aankhY(o) * s, dx = me.position.x - o.position.x, dz = me.position.z - o.position.z, d = Math.hypot(dx, dz) || 1, r = o.sit ? o.rotation.y : Math.atan2(dx, dz); const dk = [L.phool, L.kumhar, L.phal, L.kapda, L.sunar].includes(o), q = dk ? o.home : r + (o === L.mantri ? .5 : .38), D = dk ? 1.75 : 1.95 * s + .55; if (dk) o.rotation.y = o.home; camTo(o.position.x + Math.sin(q) * D, hy + (dk ? .24 : .06), o.position.z + Math.cos(q) * D, o.position.x, hy - .42 * s - .04, o.position.z); }
  else if (o) camTo(HALL + 3.4, 2.6, -14.6, HALL + 4.3, 1.5, -18.4);
  $('dl').hidden = false; $('dn').textContent = name; $('op').innerHTML = ''; $('dx').hidden = true; const vb = BOL[text] || BOL[name + ': ' + text], who = npcNow, still = () => { if (who?.pose === 'talk') who.pose = who.was || ''; }; let bolta = !!vb && !!SV.snd;
  let i = 0, fin = false; const T1 = [...text], t0 = performance.now(), cps = bolta ? T1.length / (vb[1] * .9) : 58, end = () => { if (fin) return; fin = true; clearInterval(tm); $('dt').textContent = text; if (!bolta) still(); if (opts) opts.forEach((t, k) => { const b = document.createElement('button'); b.textContent = t; b.onclick = async e => { e.stopPropagation(); if (dRes?.hold) { close(k, b); return; } if (b.parentNode.dataset.b) return; if (JAWAB[t] && SV.snd) { const op = b.parentNode; op.dataset.b = 1; still(); b.classList.add('ok'); await jawab(t); delete op.dataset.b; } close(k, b); }; $('op').append(b); }); else $('dx').hidden = false; };
  const tm = setInterval(() => { i = (performance.now() - t0) / 1000 * cps; $('dt').textContent = T1.slice(0, Math.floor(i)).join(''); if (i >= T1.length) end(); }, 34);
  const close = (k, b) => { if (dRes?.hold) { dRes.hold(k, b); return; } chup(); still(); $('dl').hidden = true; dRes = null; npcNow = null; cc = null; me.visible = !lock; mode = 'play'; $('hud').hidden = false; tone(520, .08, .05); res(k); };
  if (bolta) bolo(vb[0], () => { bolta = false; if (fin) still(); });
  dRes = { tap: () => { if (!fin) end(); else if (!opts) close(0); }, close };
});
$('dl').onclick = () => dRes?.tap(); $('dx').onclick = e => { e.stopPropagation(); dRes?.tap(); };

// सही जवाब चुनने तक रुको; पहली बार में सही हो तो true
const chuno = async (npc, nm, q, o, a) => { let first = true; const pr = say(npc, nm, q, o); dRes.hold = async (k, b) => { if (b.classList.contains('ok') || chuno.busy) return; if (k === a) { chuno.busy = 1; b.classList.add('ok'); chup(); good(); await wait(450); if (!await jawab(o[k])) await wait(300); chuno.busy = 0; const d = dRes; d.hold = null; d.close(k); } else { first = false; chup(); b.classList.add('no'); bad(); } }; await pr; return first; };
async function sawal(nm, aao, Q, jao, npc = L.rishi) { await say(npc, nm, aao); kn = 0; for (const [q, o, a, p] of Q) if (await chuno(npc, nm, q, o, a)) kn += p; await say(npc, nm, jao); tick1('gy'); }
const quiz = () => sawal('ऋषि', 'यात्री, अयोध्या घूम आए? तो मेरे तीन सवालों के जवाब दो।', [['अयोध्या किस नदी के किनारे बसी थी?', ['गंगा', 'सरयू', 'नर्मदा'], 1, 40], ['अयोध्या के राजा कौन थे?', ['राजा जनक', 'राजा दशरथ', 'राजा सुग्रीव'], 1, 30], ['अयोध्या किस वंश की राजधानी थी?', ['सूर्यवंश', 'चंद्रवंश', 'यदुवंश'], 0, 30]], 'बहुत अच्छे! तुमने अयोध्या को सिर्फ़ देखा नहीं, समझा भी है।');

// ---------- scene ----------
const look = new T.Vector3(0, 1.5, 70); let cine = null, skip = false; $('sk').onclick = () => { skip = true; };
const fade = v => { $('bk').style.opacity = v; }; const film = (ps, ls, dur, ease = 1) => new Promise(r => { cine = { a: new T.CatmullRomCurve3(ps.map(p => new T.Vector3(...p)), false, 'centripetal'), b: new T.CatmullRomCurve3(ls.map(p => new T.Vector3(...p)), false, 'centripetal'), t: 0, dur, ease, r }; });
const hudOn = v => { $('hud').hidden = !v; };
async function opening() {
  mode = 'cine'; hudOn(false); skip = false; $('sk').hidden = false; fade(1); play('a-shankh', .8); W.city.visible = true; W.hall.visible = false; await wait(1500); fade(0);
  const f = film([[-138, 7, 96], [-116, 4.2, 70], [-86, 3.2, 38], [-62, 12, 16], [-30, 27, 34], [-4, 25, 62], [0, 12, 84], [0, 3.1, 86.2]], [[10, 40, 196], [20, 26, 70], [-30, 9, -4], [0, 9, -30], [0, 8, -50], [0, 9, -62], [0, 5, -20], [0, 1.6, 76]], 25);
  const v = (async () => { await wait(900); if (!skip) talkOver('kv1', [[0, 'बहुत समय पहले, त्रेतायुग में सरयू नदी के पवित्र तट पर बसी थी'], [4.8, 'एक अद्भुत नगरी... अयोध्या।'], [7.45, 'यह केवल एक नगर नहीं, बल्कि धर्म, संस्कृति,'], [11.1, 'शांति और समृद्धि का प्रतीक थी।'], [13.55, 'इस महान नगरी पर सूर्यवंश के प्रतापी राजा दशरथ शासन करते थे।'], [18.6, '']]); await until(() => skip || cine === null || cine.t > 19.8); if (!skip) { $('tl').innerHTML = '<div id="ti"><p>लेवल 1</p><h1>अयोध्या नगरी</h1></div>'; const ti = $('tl').firstChild; setTimeout(() => ti.remove(), 5100); } })();
  await f; await v; if (skip) { fade(1); noSub(); await wait(500); } $('sk').hidden = true; yaw = 0; pit = .24; mode = 'play'; hudOn(true); fade(0);
}
async function dwar() {
  mode = 'cine'; hudOn(false); play('a-dhol', .5); W.khula = .01; walls.splice(walls.indexOf(W.gateWall), 1); const p = me.position; await film([[p.x + 2, 3, p.z + 5], [0, 6.5, -44], [0, 5, -51], [0, 4, -58.6]], [[0, 4.5, -60], [0, 6, -61], [0, 5, -64], [0, 4.4, -72]], 4.6); fade(1); await wait(750); darbar(); tick1('an');
  W.hall.position.y = 0; const f = film([[HALL + 4, 7.6, 18], [HALL - 2.5, 5, 8], [HALL, 3, 0], [HALL, 3.2, 19.5]], [[HALL, 5, -18], [HALL, 3, -18], [HALL, 2.4, -18], [HALL, 2, 0]], 7); fade(0); await f; mode = 'play'; hudOn(true); yaw = 0;
}
const darbar = keep => { W.city.visible = false; W.hall.visible = true; if (W.van) W.van.visible = false; if (!keep) { me.position.set(HALL, 0, 16.5); me.rotation.y = Math.PI; yaw = 0; } scene.fog.color.set('#f5b970'); hemi.color.set('#ffe9cc'); scene.fog.density = .004; hemi.intensity = 2.5; sun.intensity = 1.5; R.toneMappingExposure = 1.05; };
const nagar = () => { W.city.visible = true; W.hall.visible = false; if (W.van) W.van.visible = false; scene.fog.color.set('#f5b970'); hemi.color.set('#ffe9cc'); scene.fog.density = .0034; hemi.intensity = 1.9; sun.intensity = 3.3; R.toneMappingExposure = 1.12; };
const van = () => { W.city.visible = W.hall.visible = false; W.van.visible = true; const v = W.vanRang || { fog: '#d9cf94', dens: .0085, hemi: '#f6f0c8', hi: 1.9, sun: 3.1, ex: 1.1 }; scene.fog.color.set(v.fog); scene.fog.density = v.dens; hemi.color.set(v.hemi); hemi.intensity = v.hi; sun.intensity = v.sun; R.toneMappingExposure = v.ex; W.J?.subah(); };
async function samapt(o = {}) {
  $('hb').hidden = true;
  mode = 'cine'; hudOn(false); fade(1); await wait(800); if (o.pehle) o.pehle(); else nagar(); me.visible = false; play('a-shankh', .7); play('a-ghanta', .5); skip = false; $('sk').hidden = false; fade(0);
  const f = film(...(o.film || [[[-70, 20, 60], [-30, 34, 80], [30, 40, 70], [52, 44, 20], [20, 40, 40]], [[0, 4, 0], [0, 6, -10], [0, 8, -30], [0, 10, -50], [0, 14, -64]], 15])); talkOver(o.vo || 'kv4', o.subs || [[0, 'आपने अयोध्या नगरी की यात्रा पूरी कर ली है।'], [3.4, 'लेकिन इस महान नगरी की कहानी में अभी बहुत कुछ बाकी है।'], [7.6, 'एक ऐसा दिव्य अध्याय आने वाला है,'], [9.9, 'जो पूरी अयोध्या के इतिहास को बदल देगा।'], [13.2, '']]); await f; noSub(); $('sk').hidden = true;
  const st = 1 + (pankh >= 3) + (kn === 100); PG.stars = Math.max(PG.stars, st); const first = !PG.done; PG.done = 1; PG.m = 0; PG.p = null; save(); good(); play('a-ghanta', .5);
  const s = v => `<svg viewBox="0 0 24 24" fill="${v ? '#ffc24a' : '#ffffff22'}"><path d="M12 1.800l3.100 6.600 7.200.9-5.300 5 1.400 7.100L12 17.900l-6.400 3.500L7 14.300l-5.300-5 7.200-.9z"/></svg>`;
  $('rs').innerHTML = `<h2>लेवल पूरा हुआ!</h2><p>${o.naam || 'अयोध्या नगरी'}</p><div class="st" role="img" aria-label="${st} सितारे">${s(1)}${s(st > 1)}${s(st > 2)}</div><dl><dt>मिशन पूरे</dt><dd>${o.mi || '5/5'}</dd><dt>मोर पंख (3 पर सितारा)</dt><dd>${pankh}/5</dd><dt>ज्ञान (पहली बार में सही)</dt><dd>${kn}/100</dd>${LV > 1 ? `<dt>कुल अंक</dt><dd>${100 + kn}/200</dd>` : ''}${o.padak ? `<dt>उपलब्धि</dt><dd>${o.padak}</dd>` : ''}</dl><div class="nx"><b class="d" style="font-size:22px;color:#ffc24a">अगला अध्याय</b><p>${o.agla || 'लेवल 2: पुत्रेष्टि यज्ञ'}</p>${o.aglaT ? `<p>${o.aglaT}</p>` : ''}</div>${LV < KUL ? `<button class="go" id="rn">लेवल ${LV + 1} खेलो</button>` : ''}<button class="${LV < KUL ? 'al' : 'go'}" id="ra">फिर से खेलो</button>`; if (LV < KUL) $('rn').onclick = () => goLv(LV + 1); $('rs').hidden = false; $('ra').onclick = () => location.reload();
  if (inApp.has('app')) { parent.postMessage({ rk: 'done', level: LV, stars: st }, location.origin); $('rs').insertAdjacentHTML('beforeend', '<button class="al" id="rh">श्री राम ऐप पर लौटो</button>'); $('rh').onclick = $('p6').onclick; }
}

// ---------- हर frame ----------
const push = (x, z, r) => { for (let k = 0; k < 2; k++) for (const [a, b, c, d] of walls) { if (x > a - r && x < c + r && z > b - r && z < d + r) { const nx = clamp(x, a, c), nz = clamp(z, b, d); let dx = x - nx, dz = z - nz, q = Math.hypot(dx, dz); if (q > 1e-4) { if (q < r) { x = nx + dx / q * r; z = nz + dz / q * r; } } else { const e = [x - a, c - x, z - b, d - z], m = Math.min(...e); if (m === e[0]) x = a - r; else if (m === e[1]) x = c + r; else if (m === e[2]) z = b - r; else z = d + r; } } }
  for (const o of W.people) if (!o.v && !o.off && (hallIn() ? o.parent === W.hall : vanIn() ? o.parent === W.van : o.parent === W.city || (W.mandap && o.parent === W.mandap))) { const dx = x - o.position.x, dz = z - o.position.z, q = Math.hypot(dx, dz), R1 = o.sit ? .8 : .72; if (q < R1 && q > .001) { x = o.position.x + dx / q * R1; z = o.position.z + dz / q * R1; } }
  if (x > 600) { const h = W.had || [-27, 27, -47, 46]; x = clamp(x, VAN + h[0], VAN + h[1]); z = clamp(z, h[2], h[3]); }
  if (x < 300) { x = clamp(x, -50.8, 60); z = clamp(z, -63, 105); if (z > 61) x = clamp(x, -27, 27); } return [x, z]; };
const blocked = (x, y, z) => { for (const [a, b, c, d, h] of walls) if (x > a - .15 && x < c + .15 && z > b - .15 && z < d + .15 && y < h) return true; return false; };
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)); const tv = new T.Vector3(), tl = new T.Vector3(), o3 = new T.Object3D(); const DOOR = [42, 60, 95, 140], PAAS = [5, 8, 13, 20]; let fovB = 62; let cd = 5.4, hot = null, stepT = 0, rT = 0, rt = null, near2 = null;

// दौड़ते पैरों से उड़ती हल्की धूल
let hilna = 0, mud = 0, uT = 0, dhI = 0, fovN = 0; const dhT = (() => { const c = document.createElement('canvas'); c.width = c.height = 48; const x = c.getContext('2d'), g = x.createRadialGradient(24, 24, 1, 24, 24, 23); g.addColorStop(0, '#fff'); g.addColorStop(1, '#fff0'); x.fillStyle = g; x.fillRect(0, 0, 48, 48); return new T.CanvasTexture(c); })();
const dhl = Array.from({ length: 10 }, () => { const m = new T.Sprite(new T.SpriteMaterial({ map: dhT, color: '#e9c793', transparent: true, opacity: 0, depthWrite: false })); m.visible = false; m.k = 1; scene.add(m); return m; });
const dhool = (x, y, z) => { const m = dhl[dhI++ % dhl.length]; m.k = 0; m.visible = true; m.position.set(x + (Math.random() - .5) * .4, y + .08, z + (Math.random() - .5) * .4); }; const dhoolTick = dt => { for (const m of dhl) if (m.visible) { m.k += dt * 1.7; if (m.k >= 1) { m.visible = false; continue; } m.position.y += dt * .35; m.scale.setScalar(.22 + m.k * .65); m.material.opacity = .34 * (1 - m.k); } };

const tick = dt => {
  clock += dt; const p = me.position; subsTick();
  // चलना
  // बटन: बाएँ-दाएँ मुड़ो, बीच वाले से सीधा। चलने वाला हमेशा उधर ही जाता है जिधर camera देख रहा है।
  // गोला: जिधर धकेलो, उधर ही; camera सिर्फ़ आगे चलते समय हल्का सा साथ आता है, इसलिए रास्ता अपने आप नहीं मुड़ता।
  const btn = SV.ctl !== 'gol', chal = mode === 'play' && me.pose === '' && !lock, kl = pad.l || (btn && keys.a), kr = pad.r || (btn && keys.d), ku = pad.u || (btn && keys.w), kd = pad.d || (btn && keys.s), tez = TEZ[SV.sen - 1] || 1, mo = chal ? (kr ? 1 : 0) - (kl ? 1 : 0) : 0; let v = 0, jhuk = 0;
  mud += (mo - mud) * Math.min(1, dt * (mo ? 6 : 12)); if (Math.abs(mud) < .004) mud = 0;
  if (chal && (kl || kr || ku || kd || (btn && mud && !jx && !jy))) { yaw -= mud * 1.9 * tez * dt; jhuk = mud; uT = ku ? uT + dt : 0;
    if (ku || kd || mo) { v = kd ? 3 : ku ? (uT > .5 ? 6.6 : 4.2) : 2.3; me.rotation.y += wrap(yaw + (kd ? 0 : Math.PI - mud * .4) - me.rotation.y) * Math.min(1, dt * 11); if (clock - lastDrag > 1.6) pit += (.26 - pit) * Math.min(1, dt * 1.2); } }
  else { uT = 0; let X = jx, Y = jy; if (!btn) { if (keys.a) X = -1; if (keys.d) X = 1; if (keys.w) Y = 1; if (keys.s) Y = -1; } const mag = Math.min(1, Math.hypot(X, Y));
    if (chal && mag > .14) { const an = Math.atan2(X, Y), dir = yaw + Math.PI - an; v = mag > .85 ? 6.6 : mag * 4.6; const e0 = wrap(dir - me.rotation.y); me.rotation.y += e0 * Math.min(1, dt * 11); jhuk = clamp(-e0 * .8, -1, 1); if (clock - lastDrag > .9 && Math.abs(an) < 1) yaw -= an * dt * .6 * tez; } }
  const pura = !SV.kam; me.rotation.z += ((pura && mode === 'play' ? jhuk * .09 * Math.min(1, spd / 5) : 0) - me.rotation.z) * Math.min(1, dt * 7);
  spd += (v - spd) * Math.min(1, dt * 9); if (spd > .05) { const r = push(p.x + Math.sin(me.rotation.y) * spd * dt, p.z + Math.cos(me.rotation.y) * spd * dt, .4); p.x = r[0]; p.z = r[1]; stepT += dt * spd; if (stepT > 2.1 && !me.air) { stepT = 0; if (pura && spd > 4.5 && !hallIn()) dhool(p.x, ground(p.x, p.z), p.z); tone(90 + Math.random() * 30, .05, .03); } }
  const gy = ground(p.x, p.z); if (me.air) { vy -= 15 * dt; p.y += vy * dt; if (p.y <= gy) { p.y = gy; me.air = 0; if (pura && !hallIn()) for (let i = 0; i < 3; i++) dhool(p.x, gy, p.z); } } else p.y += (gy - p.y) * Math.min(1, dt * 14);
  me.chalo ? me.chalo(me, dt, spd) : animate(me, clock, dt, spd); blob.position.set(p.x, gy + .03, p.z); blob.visible = me.visible;
  dhoolTick(dt);
  // दुनिया
  W.tick.forEach(f => f(clock, dt, p)); for (const o of W.people) { const P = o.parent; if (P === W.hall || (W.van && P === W.van) ? !P.visible : !W.city.visible) continue; const far = Math.hypot(o.position.x - cam.position.x, o.position.z - cam.position.z); if (P === W.city || (W.van && (P === W.van || P === W.mandap))) o.visible = !o.off && far < DOOR[ql]; if (o.visible && o.naya?.door) o.naya.door(far > PAAS[ql]); if (o.visible && (far < 45 || !o.v)) animate(o, clock, dt, o.sp || 0); }
  for (const f of flames) { const s = f.s * (1 + Math.sin(clock * 11 + f.p) * .1 + Math.sin(clock * 17 + f.p * 2) * .06); f.scale.set(s * .8, s * 1.25, 1); }
  for (const b of boats) { b.t += dt; const k = smooth((b.t - .8) / 3.2), x = b.x0 - k * 9.5 - Math.max(0, b.t - 4) * .35; b.g.position.set(x, x < -51 ? WATER + .06 + Math.sin(clock * 1.6 + b.z0) * .04 : Math.max(WATER + .06, ground(x, b.z0) + .05 + Math.sin(k * 3.14) * .3), b.z0 + Math.max(0, b.t - 3) * .3); }
  feathers.forEach((g, i) => { if (!g.visible) return; g.rotation.y = clock * 1.6 + i; g.position.y = 1.15 + Math.sin(clock * 2 + i) * .12; if (mode === 'play' && Math.hypot(g.position.x - p.x, g.position.z - p.z) < 1.5) { g.visible = false; pankh++; $('pn').textContent = pankh + '/5'; good(); toast('मोर पंख मिला!'); } });
  if (!hallIn()) { lv('a-lehar', clamp(1 - (p.x + 50) / 34, 0, 1) * .4); lv('a-jungle', vanIn() ? W.jangal ?? .42 : .22); if (W.Y) lv('../a-aag', vanIn() ? 0 : Math.min(1, W.Y.agni.k) * clamp(1 - (Math.hypot(p.x, p.z + 42) - 4) / 16, 0, 1) * .55); } else { lv('a-lehar', 0); lv('a-jungle', .04); } { const b = bs || (vo && subT) ? .3 : 1; lv('bgm', surN ? 0 : .2 * b); for (const n in loops) if (surS.has(n)) lv(n, surN === n ? (n === 'z-utsav' ? .34 : .3) * b : 0); }
  // पास क्या है
  if (mode === 'play') {
    const l = acts.filter(a => (!a.on || a.on()) && !done(a.id) && !a.gone && (a.id !== 'v0' || done('du'))); hot = null; let bd = 1e9; near2 = null; let nb = 1e9;
    for (const a of l) { const d = Math.hypot(a.p[0] - p.x, a.p[1] - p.z); if (d < a.r && d < bd) { hot = a; bd = d; } if (!a.opt && d < nb) { nb = d; near2 = a; } }
    if (hot?.auto) { const a = hot; hot = null; a.gone = 1; a.f(); }
    const ac1 = $('ac'), s = hot && me.pose === '' ? hot.l : ''; if (ac1.hidden !== !s) ac1.hidden = !s; if (s && ac1.textContent !== s) ac1.textContent = s; if (dest && (hallIn() || D2(dest.p, [p.x, p.z]) < 3)) { if (!hallIn()) toast(dest.n + ' आ गया!'); dest = null; } tgt = dest || near2; if (tgt?.hint && clock - hintT < 14) tgt = null;
    if (!me.pose && !me.air && (yT -= dt) < 0) { yT = 2; yaad(); }
  } else hot = null;
  const show = mode === 'play' && tgt && !lock; mark.visible = halo.visible = trail.visible = !!show; if (show) { const gx = tgt.npc ? tgt.npc.position.x : tgt.p[0], gz = tgt.npc ? tgt.npc.position.z : tgt.p[1], sh = tgt.npc ? (tgt.npc.sit ? 1.35 : 2.05 * tgt.npc.scale.y) + tgt.npc.position.y : 1.5 + ground(gx, gz); mark.position.set(gx, sh + Math.sin(clock * 3) * .1, gz); mark.rotation.y = clock * 2; const hy = ground(tgt.p[0], tgt.p[1]) + .06; halo.position.set(tgt.npc && !tgt.npc.sit && !W.hall.visible && mi !== 2 && LV === 1 ? gx : tgt.p[0], hy, tgt.npc && !tgt.npc.sit && mi !== 2 && LV === 1 ? gz : tgt.p[1]); halo.scale.setScalar(1 + Math.sin(clock * 4) * .12);
    if ((rT -= dt) < 0) { rT = .35; rt = route([p.x, p.z], tgt.p); } let k = 0, off = (clock * 1.6) % 1.3 + 1; for (let i = 0; i < rt.length - 1 && k < NT; i++) { const A = i ? rt[i] : [p.x, p.z], B = rt[i + 1], d = D2(A, B); while (off < d && k < NT) { const q = off / d, x = A[0] + (B[0] - A[0]) * q, z = A[1] + (B[1] - A[1]) * q; o3.position.set(x, ground(x, z) + .05, z); o3.scale.setScalar(1 - k / NT * .6); o3.updateMatrix(); trail.setMatrixAt(k++, o3.matrix); off += 1.3; } off -= d; } for (; k < NT; k++) { o3.scale.setScalar(0); o3.updateMatrix(); trail.setMatrixAt(k, o3.matrix); } trail.instanceMatrix.needsUpdate = true; }
  // camera
  if (cine) { cine.t += dt; if (skip) cine.t = cine.dur; const k = clamp(cine.t / cine.dur, 0, 1), e = k * .65 + smooth(k) * .35; cam.position.copy(cine.a.getPoint(e)); look.copy(cine.b.getPoint(e)); if (k >= 1) { const r = cine.r; cine = null; cd = 5.4; r(); } }
  else if (mode === 'menu') { const a = Math.sin(clock * .12) * .5; cam.position.set(Math.sin(a) * 6 + 1.6, 1.5, 80 - Math.cos(a) * 4.6); look.set(p.x, 1.05, p.z); cam.position.set(Math.sin(a + .25) * 5.2, 1.35, 80 + Math.cos(a + .25) * 5.2); look.set(0, 2.5, 74); }
  else if (cc) { const k = 1 - Math.exp(-dt * 6); cam.position.lerp(cc.p, k); look.lerp(cc.l, k); }
  else { const hy = p.y + 1.75; tl.set(p.x, hy, p.z); const cp = Math.cos(pit); let D = dist; const sx = Math.sin(yaw) * cp, sy = Math.sin(pit), sz = Math.cos(yaw) * cp; for (let i = 2; i <= 12; i++) { const q = dist * i / 12; if (blocked(p.x + sx * q, hy + sy * q, p.z + sz * q)) { D = Math.max(1.3, q - .55); break; } } cd += (D - cd) * Math.min(1, dt * (D < cd ? 14 : 3)); tv.set(p.x + sx * cd, Math.max(ground(p.x, p.z) + .4, hy + sy * cd), p.z + sz * cd); const k = 1 - Math.exp(-dt * 12); cam.position.lerp(tv, k); look.lerp(tl, k); }
  { const g = pura && mode === 'play' && !cine && !cc ? clamp((spd - 3.5) / 3, 0, 1) * 5 : 0; if (Math.abs(g - fovN) > .03) { fovN += (g - fovN) * Math.min(1, dt * 3.5); cam.fov = fovB + fovN; cam.updateProjectionMatrix(); } }
  if (hilna > .001) { hilna *= Math.exp(-dt * 3.4); const h = SV.kam ? hilna * .3 : hilna; cam.position.x += Math.sin(clock * 47) * h * .16; cam.position.y += Math.sin(clock * 59) * h * .13; }
  cam.lookAt(look); sky.position.copy(cam.position); sky.material.uniforms.t.value = clock;
  const f = cine ? look : p; const c = cine ? .35 : 1; sun.target.position.set(f.x, f.y, f.z); sun.position.set(f.x + SUN.x * 60, f.y + SUN.y * 60 * (hallIn() ? 2.4 : 1), f.z + SUN.z * 60);
};

// ---------- control ----------
const jo = $('jo'), kn1 = jo.firstElementChild; let jid = null, cid = null, cx = 0, cy = 0;
// गोला वहीं आ जाता है जहाँ उंगली रखो, इसलिए छूते ही गलत दिशा में नहीं भागता
let jcx = 0, jcy = 0; const jshuru = e => { jo.style.transform = ''; const r = jo.getBoundingClientRect(), h = r.width / 2, f = fr.getBoundingClientRect(); jcx = clamp(e.clientX, f.left + h + 6, f.right - h); jcy = clamp(e.clientY, f.top + h, f.bottom - h - 6); jo.style.transform = `translate(${jcx - r.left - h}px,${jcy - r.top - h}px)`; };
const jmove = e => { const R1 = jo.offsetWidth / 2; let x = (e.clientX - jcx) / R1, y = (e.clientY - jcy) / R1; const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; } jx = x; jy = -y; kn1.style.transform = `translate(${x * R1 * .62}px,${y * R1 * .62}px)`; };
const fr = $('fr'); fr.addEventListener('pointerdown', e => { if (mode !== 'play' || e.target.closest('button')) return; const b = fr.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; if (SV.ctl !== 'gol' && pad.id === null && padIn(e)) { pad.id = e.pointerId; padMove(e); } else if (SV.ctl === 'gol' && jid === null && x < b.width * .52 && y > b.height * .55) { jid = e.pointerId; jshuru(e); jmove(e); } else if (cid === null) { cid = e.pointerId; cx = e.clientX; cy = e.clientY; } try { fr.setPointerCapture(e.pointerId); } catch {} });
fr.addEventListener('pointermove', e => { if (e.pointerId === pad.id) padMove(e); else if (e.pointerId === jid) jmove(e); else if (e.pointerId === cid) { const q = TEZ[SV.cam - 1] || 1; yaw -= (e.clientX - cx) * .0062 * q; pit = clamp(pit + (e.clientY - cy) * .0045 * q, -.12, .95); cx = e.clientX; cy = e.clientY; lastDrag = clock; } });
const chhodo = () => { padUp(); jid = cid = null; jx = jy = 0; kn1.style.transform = jo.style.transform = ''; };
const up = e => { if (e.pointerId === pad.id) padUp(); if (e.pointerId === jid) { jid = null; jx = jy = 0; kn1.style.transform = jo.style.transform = ''; } if (e.pointerId === cid) cid = null; }; fr.addEventListener('pointerup', up); fr.addEventListener('pointercancel', up); document.addEventListener('contextmenu', e => e.preventDefault()); document.addEventListener('touchmove', e => { if (!e.target.closest?.('button,#se,.pn')) e.preventDefault(); }, { passive: false });
const doAct = async () => { if (mode !== 'play' || !hot || me.pose) return; const a = hot; hot = null; if (a.key) a.gone = 1; await a.f(); }; const jump = () => { if (mode === 'play' && !me.air && !me.pose) { me.air = 1; vy = 5.6; me.position.y += .02; tone(300, .12, .05); } };
$('ac').onclick = doAct; $('jm').onpointerdown = jump; const KM = { ArrowUp: 'w', ArrowDown: 's', ArrowLeft: 'a', ArrowRight: 'd', w: 'w', a: 'a', s: 's', d: 'd' };
addEventListener('keydown', e => { if (KM[e.key]) keys[KM[e.key]] = 1; else if (e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); mode === 'talk' ? dRes?.tap() : jump(); } else if ((e.key === 'e' || e.key === 'Enter') && !e.target.closest('button')) { mode === 'talk' ? dRes?.tap() : doAct(); } else if (e.key === 'Escape') { if (!$('se').hidden) $('se').hidden = true; else if (!$('mv').hidden) closeMap(); else pause(); } }); addEventListener('keyup', e => { if (KM[e.key]) keys[KM[e.key]] = 0; });
let paused = false; const setP = () => { $('p2').textContent = 'संगीत: ' + (SV.music ? 'चालू' : 'बंद'); $('p3').textContent = 'आवाज़ें: ' + (SV.snd ? 'चालू' : 'बंद'); };
const pause = () => { if (mode !== 'play') return; paused = true; chhodo(); setP(); $('pa').hidden = false; ac?.suspend(); }; const resume = () => { paused = false; $('pa').hidden = true; ac?.resume(); };
$('mn').onclick = pause; $('p1').onclick = resume; $('p2').onclick = () => { SV.music = SV.music ? 0 : 1; save(); vol(); setP(); }; $('p3').onclick = () => { SV.snd = SV.snd ? 0 : 1; save(); vol(); setP(); }; const seKholo = makeSetting(SV, k => { if (k === 'ctl') { chhodo(); ctlDikhao(); } if (k === 'q') { ql = SV.q === 'auto' ? (weak ? 1 : 2) : SV.q; lite = ql < 2; qual(); } save(); tone(620, .06, .04); }); $('p4').onclick = $('sg').onclick = seKholo; ctlDikhao(); $('p5').onclick = () => { PG.m = 0; PG.p = null; save(); location.reload(); };
// घर लौटना
const inApp = Q0, goHome = () => window.__ghar();
$('hb').onclick = () => { paused = true; chhodo(); ac?.suspend(); $('gt').textContent = `अभी तक का खेल सेव है। दोबारा आओगे तो ठीक यहीं से शुरू होगा।`; if (mode === 'play' && !me.pose) yaad(); $('gh').hidden = false; }; $('g3').onclick = goHome; $('g4').onclick = () => { $('gh').hidden = true; paused = false; ac?.resume(); };
// नक्शा: ऊपर महल, नीचे द्वार, बाईं तरफ़ सरयू
const PL = [['मुख्य द्वार', 0, 62], ['सरयू घाट', -39, 14], ['घाट की घंटी', -38, 31], ['फव्वारा', -7, 18], ['बाज़ार', 32, 4], ['राजमहल', 0, -47], ['शिव मंदिर', -26, -38]], MB = [-66, 64, -82, 92];
const drawMap = () => {
  const c = $('mc'), w = c.clientWidth, h = c.clientHeight, dp = Math.min(devicePixelRatio || 1, 2); c.width = w * dp; c.height = h * dp; const x = c.getContext('2d'); x.scale(dp, dp);
  const k = Math.min(w / (MB[1] - MB[0]), h / (MB[3] - MB[2])), ox = (w - (MB[1] - MB[0]) * k) / 2, oy = (h - (MB[3] - MB[2]) * k) / 2, X = v => ox + (v - MB[0]) * k, Y = v => oy + (v - MB[2]) * k, box2 = (a, b, q, d, col) => { x.fillStyle = col; x.fillRect(X(a), Y(b), (q - a) * k, (d - b) * k); };
  x.fillStyle = '#c9cf86'; x.fillRect(0, 0, w, h); x.fillStyle = '#4fa3b5'; x.fillRect(0, 0, X(-51), h); x.strokeStyle = '#ffffff66'; x.lineWidth = 2; for (let i = 0; i < h; i += 26) { x.beginPath(); x.moveTo(6, i); x.quadraticCurveTo(X(-60), i + 9, X(-53), i); x.stroke(); }
  box2(-51, -26, -41, 48, '#f3dfb4'); x.strokeStyle = '#c79a5c'; x.lineWidth = 1; for (let i = -50; i < -41; i += 2) { x.beginPath(); x.moveTo(X(i), Y(-26)); x.lineTo(X(i), Y(48)); x.stroke(); }
  for (const r of [[-6.5, -49, 6.5, 92], [-46, 7.5, -6, 16.5], [5, -1, 47, 13], [-13, -1, 13, 25], [-22, -53, 22, -39], [-41.5, -26, -34.5, 48]]) box2(...r, '#f6e2b6');
  for (const [a, b, q, d, ht] of walls) { if (a > 300 || (q - a) * (d - b) < 9 || ht === 1) continue; const thin = Math.min(q - a, d - b) < 2; box2(a, b, q, d, thin ? '#a8713c' : ht > 10 ? '#d99a4a' : ht < 4 ? '#c3281c' : '#dd9b74'); if (!thin) { x.strokeStyle = '#8a4a26'; x.lineWidth = 1; x.strokeRect(X(a), Y(b), (q - a) * k, (d - b) * k); } }
  box2(-29, -78, 29, -60, '#e8b75c'); for (const [a, b, r] of [[0, -68, 7], [-21, -69, 4.5], [21, -69, 4.5]]) { x.fillStyle = '#f0a020'; x.beginPath(); x.arc(X(a), Y(b), r * k, 0, 7); x.fill(); x.strokeStyle = '#8a4a1a'; x.stroke(); }
  x.fillStyle = '#2d8ca0'; x.beginPath(); x.arc(X(0), Y(12), 4.2 * k, 0, 7); x.fill(); x.strokeStyle = '#8a4a26'; x.stroke();
  const p = hallIn() ? { x: 0, z: -64 } : me.position; if (!hallIn() && tgt) { const r = route([p.x, p.z], tgt.p); x.strokeStyle = '#b3261a'; x.lineWidth = 3.5; x.setLineDash([7, 6]); x.beginPath(); r.forEach((q, i) => i ? x.lineTo(X(q[0]), Y(q[1])) : x.moveTo(X(q[0]), Y(q[1]))); x.stroke(); x.setLineDash([]); const e = r.at(-1); x.fillStyle = '#b3261a'; x.beginPath(); x.moveTo(X(e[0]), Y(e[1])); x.arc(X(e[0]), Y(e[1]) - 15, 9, 2.6, .55); x.closePath(); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(X(e[0]), Y(e[1]) - 15, 3.5, 0, 7); x.fill(); }
  document.querySelectorAll('#mw button').forEach(b => b.remove()); PL.forEach(([n, a, b]) => { const q = document.createElement('button'); q.textContent = n; q.className = dest?.n === n ? 'on' : ''; q.style.left = clamp(X(a) + (innerWidth > innerHeight ? a < -30 ? -44 : a < -20 ? -26 : 0 : a < -30 ? 8 : 0), 52, w - 52) + 'px'; q.style.top = Y(b) + 'px'; q.onclick = () => { if (hallIn()) return; dest = { n, p: [a, b], opt: 1 }; closeMap(); toast(`${n} का रास्ता दिख रहा है`); }; $('mw').append(q); });
  x.save(); x.translate(X(p.x), Y(p.z)); x.rotate(Math.PI - (hallIn() ? Math.PI : me.rotation.y)); x.fillStyle = '#1b4fa8'; x.strokeStyle = '#fff'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, -13); x.lineTo(10, 10); x.lineTo(0, 5); x.lineTo(-10, 10); x.closePath(); x.stroke(); x.fill(); x.restore();
};
const closeMap = () => { $('mv').hidden = true; paused = false; ac?.resume(); }; $('mx').onclick = closeMap;
$('mp').onclick = () => { if (mode !== 'play' || lock) return; if (vanIn()) { toast(W.vanNaam ? `ये ${W.vanNaam} है। सुनहरी बिंदियाँ रास्ता बताती हैं` : 'ये वन है। केसरिया झंडे ही रास्ता बताते हैं'); hintT = -99; return; } paused = true; chhodo(); $('mv').hidden = false; $('mh').textContent = hallIn() ? 'आप अभी राजमहल के अंदर हो।' : 'नीला तीर आप हो, लाल निशान वहाँ जहाँ जाना है। किसी जगह को दबाओ तो उसका रास्ता दिखेगा।'; drawMap(); };
 if (inApp.has('app')) { const back = goHome; $('p6').hidden = $('hm').hidden = false; $('p6').onclick = $('hm').onclick = back; if (inApp.get('snd') === '0') SV.snd = SV.music = 0; }
document.addEventListener('visibilitychange', () => { if (document.hidden) { ac?.suspend(); if (mode === 'play') pause(); } else if (!paused) ac?.resume(); });

// ---------- quality ----------
let pr = 1; const size = () => { const w = fr.clientWidth, h = fr.clientHeight; if (!w || !h) return; R.setPixelRatio(pr); R.setSize(w, h, false); cam.aspect = w / h; fovB = w / h < .62 ? 66 : w / h > 1.3 ? 50 : 58; cam.fov = fovB + fovN; cam.updateProjectionMatrix(); if (paused) R.render(scene, cam); };
const qual = () => { const sh = !lite; pr = Math.min(devicePixelRatio || 1, [.85, 1.2, 1.8, 2.6][ql]); const sm = ql > 2 ? 2048 : 1536; if (sun.shadow.mapSize.x !== sm) { sun.shadow.mapSize.set(sm, sm); sun.shadow.map?.dispose(); sun.shadow.map = null; } if (R.shadowMap.enabled !== sh) { R.shadowMap.enabled = sh; sun.castShadow = sh; Object.values(M).forEach(m => { m.needsUpdate = true; }); } blob.material.opacity = sh ? .16 : .32; size(); }; sun.castShadow = false; R.shadowMap.enabled = false; qual(); new ResizeObserver(() => { size(); if (!$('mv').hidden) drawMap(); }).observe(fr);
let last = performance.now(), slow = 0, fast = 0, kaha = 0; const frame = t => { requestAnimationFrame(frame); const raw = (t - last) / 1000; last = t; if (paused || window.__hold) return; const dt = Math.min(.05, raw); if (raw < .5 && mode !== 'menu') { if (raw > .034) slow++; else fast++; if (slow + fast > 150) { if (slow > 95) { if (SV.q !== 'auto') { if (ql && !kaha) { kaha = 1; toast('गेम अटके तो सेटिंग में चित्र की बारीकी कर लो'); } } else if (ql > 1) { ql = 1; lite = true; qual(); } else if (pr > .8) { pr = Math.max(.75, pr - .2); size(); } } slow = fast = 0; } } tick(dt); R.render(scene, cam); };

// ---------- शुरुआत ----------
let khelF = null, L2go = null;
if (LV > 1) {
  const cinema = async f => { mode = 'cine'; hudOn(false); await f(); mode = 'play'; hudOn(true); };
  const tween = async (ms, f) => { const t0 = clock; for (;;) { const k = clamp((clock - t0) * 1000 / ms, 0, 1); f(k); if (k >= 1) return; await wait(16); } };
  const snap = () => { cc = null; const p = me.position, cp = Math.cos(pit); cd = dist; cam.position.set(p.x + Math.sin(yaw) * cp * cd, p.y + 1.75 + Math.sin(pit) * cd, p.z + Math.cos(yaw) * cp * cd); look.set(p.x, p.y + 1.75, p.z); hintT = clock; };
  const L2 = (AG ? AG.level : LV === 3 ? level3 : level2)({ scene, cam, flame, T, LV, SV, hudOn, sunao: t => { const v = BOL[t]; if (v) bolo(v[0], () => {}); }, taiyar: () => until(() => (AG?.kram || []).slice(0, 4).every(murtiHai), 9000), clock: () => clock, hil: k => { hilna = k; }, vege: () => spd, tgt: () => tgt, sur, mode: v => { mode = v; hudOn(v === 'play'); if (v !== 'play') jx = jy = 0; }, khel: f => { khelF = f; }, chitra: s => { $('ct').hidden = !s; if (s) $('ct').src = s; }, W, say, tick1, done, at, toast, wait, play, good, bad, tone, camTo, fade, talkOver, noSub, chuno, cinema, tween, snap, darbar, nagar, van, yaad, samapt, face, quiz: sawal,
    film: async (a, b, d) => { await film(a, b, d); camTo(...a.at(-1), ...b.at(-1)); }, me: () => me, look: () => looks[SV.girl ? 1 : 0], lock: setLock, yaw: v => { yaw = v; }, cc: v => { cc = v; }, count: id => tasks.find(q => q.id === id)?.c || 0,
    skip: v => { skip = false; $('sk').hidden = !v; }, skipped: () => skip, title: (a, b) => { $('tl').innerHTML = '<div id="ti"><p></p><h1></h1></div>'; const t = $('tl').firstChild; t.children[0].textContent = a; t.children[1].textContent = b; setTimeout(() => t.remove(), 5100); } });
  MI = L2.MI; MI.opening = L2.opening; L2go = L2.pehle;
}
// लेवल चुनना
document.querySelectorAll('#st .two').forEach(e => { e.hidden = false; }); $('lvn').textContent = `लेवल ${LV}: ${NAAM[LV]}।`; $('lvs').innerHTML = NAAM.slice(1).map((t, i) => `<button class="al" id="l${i + 1}" aria-label="लेवल ${i + 1}: ${t}"><b>${i + 1}</b><i>${[1, 2, 3].map(q => `<u class="${taraN(i + 1) >= q ? 'k' : ''}"></u>`).join('')}</i></button>`).join(''); $('l' + LV).classList.add('on'); if (AG?.hero) $('g0').parentNode.style.display = 'none'; [...Array(KUL)].forEach((_, j) => { const n = j + 1, e = $('l' + n); e.onclick = () => LV !== n && goLv(n); if (!khulaN(n)) { e.disabled = true; e.title = `पहले लेवल ${n - 1} पूरा करो`; e.lastChild.remove(); e.insertAdjacentHTML('beforeend', ' <svg width="14" height="16" viewBox="0 0 14 16" aria-label="बंद"><rect x="1" y="7" width="12" height="8" rx="2" fill="currentColor"/><path d="M4 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="2"/></svg>'); } }); if (LV === 3) $('rz').textContent = ''; setTimeout(() => $('l' + LV).scrollIntoView({ inline: 'center', block: 'nearest' }), 60);
const pickG = g => { SV.girl = g; save(); $('g0').classList.toggle('on', !g); $('g1').classList.toggle('on', !!g); makeMe(); }; $('g0').onclick = () => pickG(0); $('g1').onclick = () => pickG(1); pickG(SV.girl);
try { const n = JSON.parse(localStorage.getItem('shriram1') || 'null')?.name; if (n) $('sn').textContent = `${n}, ${AG ? SWAGAT[LV] : LV === 3 ? 'श्रीराम के जन्मोत्सव में आपका स्वागत है।' : LV === 2 ? 'महाराज दशरथ के यज्ञ में साथ चलो।' : 'यात्री बनकर त्रेतायुग की अयोध्या में चलो।'}`; } catch {} if (AG && !$('sn').textContent.includes(SWAGAT[LV])) $('sn').textContent = SWAGAT[LV];
const chaloSeekho = () => (SV.ctl === 'gol' ? 'बाएँ गोले से चलो।' : 'ऊपर वाले तीर से सीधा चलो, बाएँ-दाएँ वाले से मुड़ो।') + ' खाली जगह पर उंगली सरकाकर चारों ओर देखो।';
let yT = 2; const begin = async (m, P) => { audio(); $('st').hidden = true; $('hb').hidden = false; ['a-shankh', 'a-ghanta', 'a-dhol', 'kv1', 'kv2', 'kv3', 'kv4'].forEach(load); setTimeout(jawabLoad, 5000); loop('bgm', .2, mg); loop('a-jungle', .22, sg); loop('a-lehar', 0, sg);
  if (LV > 1) {
    if (LV === 2) { loop('../a-aag', 0, sg); ['y0-kv1', 'y0-dash1', 'y0-vash1', 'y3-kv2', 'y4-kv3', 'y5-kv4'].forEach(load); } else if (AG) { ['../a-teer', '../a-gada', '../a-splash', ...(AG.load || [])].forEach(load); bolLoad('x'); } else { ['z0-kv1', 'z1-kv2', 'z3-kv3', 'z4-kv4', 'z5-kv5', 'z5-kv6', 'z-jay', 'z-hathi', 'z-mor', 'z-gaay', 'z-ghoda', 'z-shishu'].forEach(load); setTimeout(() => ['z-bansi', 'z-utsav'].forEach(load), 2500); }
    if (P) { P.f.forEach(i => { feathers[i].visible = false; }); pankh = P.f.length; $('pn').textContent = pankh + '/5'; }
    if (!m && !P) { await MI.opening(); start(0); $('hi').hidden = false; $('hi').textContent = chaloSeekho(); setTimeout(() => { $('hi').hidden = true; }, 6000); return; }
    mode = 'play'; hudOn(true); L2go?.(m); start(m, P); const zn = x => x > 600 ? 2 : x > 300 ? 1 : 0;
    if (P && mode === 'play' && (LV > 2 || m !== 3)) { const z = W.van.visible ? 2 : W.hall.visible ? 1 : 0; if (zn(P.x) === z) { me.position.set(P.x, ground(P.x, P.z), P.z); me.rotation.y = P.r; yaw = P.r + Math.PI; } else { me.position.set([0, HALL, VAN][z], 0, [-33, 5, 42][z]); me.rotation.y = Math.PI; yaw = 0; } }
    if (P && mode === 'play') { look.set(me.position.x, 1.5, me.position.z); toast('जहाँ छोड़ा था, वहीं से शुरू'); } return;
  }
  if (P) {
    if (m === 4) { W.khula = 1; darbar(); }
    if ((P.x > 300) === (m === 4)) { me.position.set(P.x, ground(P.x, P.z), P.z); me.rotation.y = P.r; yaw = P.r + Math.PI; }
    P.f.forEach(i => { feathers[i].visible = false; }); pankh = P.f.length; $('pn').textContent = pankh + '/5'; start(m);
    // सैनिक से बात के तुरंत बाद द्वार खुलता है, इसलिए वो बात दोबारा होगी
    if (m !== 3) { wapas(P); hudM(); }
    look.set(me.position.x, 1.5, me.position.z); mode = 'play'; hudOn(true); toast('जहाँ छोड़ा था, वहीं से शुरू');
  } else if (!m) { await opening(); $('hi').hidden = false; $('hi').textContent = chaloSeekho(); setTimeout(() => { $('hi').hidden = true; }, 7500); start(0); }
  else { const s = [0, [-9, 12], [12, 6], [0, -20], 0][m]; if (m === 4) { W.khula = 1; darbar(); } else { me.position.set(s[0], 0, s[1]); me.rotation.y = m === 1 ? -1.57 : m === 2 ? 1.57 : Math.PI; yaw = me.rotation.y + Math.PI; } mode = 'play'; hudOn(true); start(m); if (m === 4) tick1('an'); } };
const aage = PG.p || PG.m > 0, naya = () => { PG.m = 0; PG.p = null; save(); begin(0); }, wahi = () => { const P = PG.p; begin(P ? P.m : PG.m, P); };
$('go').onclick = aage ? wahi : naya; $('rz').onclick = naya; if (aage) { $('rz').hidden = false; $('rz').textContent = 'शुरू से खेलो'; }
W.city.updateMatrixWorld(true); tick(.016); R.compile(scene, cam); R.render(scene, cam); fade(0); $('go').disabled = false; $('go').textContent = aage ? `आगे खेलो (मिशन ${(PG.p ? PG.p.m : PG.m) + 1})` : PG.done ? 'फिर से शुरू करो' : 'यात्रा शुरू करो'; requestAnimationFrame(frame);
window.__rk = { LV, pad, q: () => ({ ql, pr, lite }), khel: () => { const f = khelF; khelF = null; f?.(); }, mode: () => mode, SV,  lock: () => lock, PG, T, W, cam, look, R, scene, tick, bol: () => !!bs, begin, start, me: () => me, st: () => ({ mode, mi, tasks, hot: hot?.id, near: near2?.id, bot: near2?.bot, hotb: hot?.bot, clock, pankh, kn, info: R.info.render }), act: doAct, tap: () => dRes?.tap(), choose: k => $('op').children[k]?.click(), set: (x, y) => { jx = x; jy = y; }, yaw: v => v === undefined ? yaw : (yaw = v), route, skip: () => { skip = true; }, walls, tgt: () => tgt };
