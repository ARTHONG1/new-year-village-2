// 노래와 마을의 소리를 튼다. 모두 그 자리에서 합성한다. 곡과 악기와 효과음을 만드는 법은 song.js
/* global SINGER */
import { player, score, brew, NAMES, RATE } from './song.js';

const CHUNK = RATE / 2, AHEAD = 8, PRE = 12, MANY = 18; // 반 초씩 만들어 8초 앞까지 깔아 둔다. 효과음은 한꺼번에 18개까지
let ac, master, fx, music, sun, tone, waves, meter, seen, on = true, sheet, singer, local, brewing, asked = 0, ready = [], laid = [], frame = 0, next = 0, hush = 0, still, tried = -1e9, glided = 0, side = 1;
const SLOW = ['bell', 'sea'], made = {}, kept = {}, last = {}, live = [], goal = { sea: 0, sunrise: 0 }; let todo = [], late = [];
const some = (a, b) => a + Math.random() * (b - a), unit = x => Math.max(0, Math.min(1, +x || 0)), far = d => Math.max(0, Math.min(2000, +d || 0));
const buffer = d => { const b = ac.createBuffer(d.length, d[0].length, RATE); d.forEach((x, c) => b.copyToChannel(x, c)); return b; };

/** 노래와 효과음을 미리 만들기 시작한다. 갈래를 못 여는 브라우저에서는 여기서 아주 조금씩 만든다 */
function sing() {
  if (singer || local) return;
  try {
    singer = new Worker(URL.createObjectURL(new Blob([SINGER], { type: 'text/javascript' })));
    singer.onmessage = ({ data: { name, d } }) => { if (name) made[name] = d; else { asked--; ready.push(d); } lay(); };
    singer.onerror = e => { e.preventDefault?.(); alone(); }; more(); NAMES.forEach(n => singer.postMessage(n));
  } catch { alone(); }
}
function alone() { if (local) return; singer?.terminate?.(); singer = null; asked = frame = 0; ready = []; todo = NAMES.filter(n => !made[n]).sort((a, b) => SLOW.indexOf(a) - SLOW.indexOf(b)); local = player(sheet); tend(); }
/** 한 번에 8ms쯤만 만들고 화면에 자리를 비켜 준다. 짧은 소리부터, 파도와 종은 나중에 */
function tend() {
  let wait = 30;
  try {
    const until = performance.now() + 8;
    do {
      const ahead = ready.length * .1 + (ac ? Math.max(0, next - ac.currentTime) : 0);
      if (ahead < 1.5 || ahead < 6 && !brewing && !todo.length) ready.push(local.take(RATE / 10));
      else if (brewing || todo.length) { if (!brewing) { const name = todo.shift(); brewing = { name, b: brew(name) }; } const d = brewing.b.step(2048); if (d) { made[brewing.name] = d; brewing = null; } }
      else { wait = 150; break; }
    } while (performance.now() < until);
    lay();
  } catch { brewing = null; wait = 500; }
  setTimeout(tend, wait);
}
function more() { while (singer && asked + ready.length < PRE) { asked++; singer.postMessage(CHUNK); } }
/** 만들어진 조각을 빈틈없이 이어 붙인다. 해가 뜰 때 커지는 갈래는 따로 흐른다 */
function lay() {
  if (!ac || ac.state !== 'running') return;
  while (ready.length && next < ac.currentTime + AHEAD) {
    if (next < ac.currentTime + .03) { if (next) sound.gaps++; next = Math.ceil((ac.currentTime + .08) * ac.sampleRate) / ac.sampleRate; }
    const d = ready.shift(); [[d.slice(0, 2), music], [d.slice(2), sun]].forEach(([x, to]) => { const s = ac.createBufferSource(); s.buffer = buffer(x); s.connect(to); s.start(next); });
    laid.push([next, frame]); if (laid.length > 120) laid.shift(); frame += d[0].length; next += d[0].length / RATE;
  }
  more(); if (!seen && made.sea) shore(); glide();
}
/** 같은 파도를 때를 달리해 양쪽에 둔다 */
function shore() { seen = true; const b = buffer(made.sea); for (const [x, at] of [[-.65, 0], [.65, 8.3]]) { const s = ac.createBufferSource(); s.buffer = b; s.loop = true; pan(s, x).connect(waves); s.start(0, at); } }
function pan(node, x) { if (!x || !ac.createStereoPanner) return node; const p = ac.createStereoPanner(); p.pan.value = x; node.connect(p); return p; }
/** 파도와 햇살의 크기를 천천히 따라간다 */
function glide() {
  if (!ac || ac.currentTime - glided < .1 && glided) return; const t = ac.currentTime, { sea, sunrise: s } = goal; glided = t || 1e-6;
  for (const [p, v, k] of [[waves.gain, .75 * sea ** 1.4, .35], [sun.gain, 1.1 * s, .8], [music.gain, .88 + .08 * s, .8], [tone.frequency, 4200 * 4 ** s, .8]]) if (p.goal === undefined || Math.abs(p.goal - v) > .004 * Math.max(1, v)) { p.goal = v; p.setTargetAtTime(v, t, k); }
}
/** 지금 울리는 화음 */
function tones() { let at = 0; for (const [w, f] of laid) if (w <= ac.currentTime) at = f / RATE + ac.currentTime - w; at %= sheet.length; let t = sheet.chords[0].tones; for (const c of sheet.chords) { if (c.at > at) break; t = c.tones; } return t; }
/** 지금 화음에 어울리는 음을 from부터 위로 n개 */
function rise(from, n) { const t = tones(), out = []; for (let m = from; out.length < n; m++) if (t.includes(m % 12)) out.push(m); return out; }

function make() {
  if (ac) return; const AC = window.AudioContext || window.webkitAudioContext;
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* 아이폰 무음 스위치가 켜져 있어도 노래가 나오게 한다. 없는 기기는 그대로 둔다 */ }
  try { ac = new AC({ sampleRate: RATE, latencyHint: 'interactive' }); } catch { ac = new AC(); }
  const gain = (v, to) => { const g = ac.createGain(); g.gain.value = v; g.connect(to); return g; };
  // 여러 소리가 겹쳐 커져도 찢어지지 않게 끝에서 부드럽게 누른다. .7까지는 그대로 지나간다
  const soft = ac.createWaveShaper(), curve = new Float32Array(8193); for (let i = 0; i <= 8192; i++) { const x = (i / 4096 - 1) * 4, a = Math.abs(x); curve[i] = a < .7 ? x : Math.sign(x) * (.7 + .27 * Math.tanh((a - .7) / .27)); }
  soft.curve = curve; soft.connect(ac.destination); meter = ac.createAnalyser(); meter.fftSize = 4096; soft.connect(meter);
  master = gain(0, gain(.25, soft)); master.gain.setTargetAtTime(on ? 1 : 0, ac.currentTime, .3); fx = gain(.8, master); waves = gain(0, master);
  tone = ac.createBiquadFilter(); tone.type = 'lowpass'; tone.Q.value = .5; tone.frequency.value = 4200; tone.connect(master); music = gain(.88, tone); sun = gain(0, tone);
  ac.onstatechange = () => { lay(); if (sound.playing) { const now = performance.now(), l = late; late = []; for (const [f, t] of l) if (now - t < 700) safe(f); } sound.changed(); }; setInterval(lay, 200);
}
/** iOS 16 이하는 소리 없는 파일을 함께 틀어야 무음 스위치를 지나간다 */
function quiet(play) {
  if (navigator.audioSession || !/iP(hone|ad|od)/.test(navigator.userAgent)) return;
  if (!still) { const n = 4000, b = new Uint8Array(44 + n).fill(128), v = new DataView(b.buffer), w = (s, i) => { for (const c of s) b[i++] = c.charCodeAt(0); }; w('RIFF', 0); v.setUint32(4, 36 + n, true); w('WAVEfmt ', 8); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w('data', 36); v.setUint32(40, n, true); still = new Audio(URL.createObjectURL(new Blob([b], { type: 'audio/wav' }))); still.loop = true; still.setAttribute('playsinline', ''); }
  if (play) still.play()?.catch?.(() => {}); else still.pause();
}

const safe = f => { try { f(); } catch { /* 소리가 없어도 마을은 돌아간다 */ } };
/** 효과음 하나. 꺼졌거나 막혔으면 지나간다. 첫 터치로 막 깨어나는 중이면 깨어난 뒤에 낸다. gap초 안에 다시 부르면 무시한다 */
const act = (name, gap, f) => safe(() => {
  if (!on || !ac || document.hidden) return; const now = performance.now(); if (now - (last[name] ?? -1e9) < gap * 1000) return;
  if (sound.playing) { last[name] = now; f(); } else if (now - tried < 1000 && late.length < 4) { last[name] = now; late.push([f, now]); }
});
/** 만들어 둔 파형을 튼다. vol 크기, rate 빠르기, wait 늦게, x 자리, cut 이 위의 높은 소리는 덜기, big이면 자리가 모자라도 먼저 지킨다 */
function hit(name, { vol = 1, rate = 1, wait = 0, x = 0, cut = 0, big = false } = {}) {
  if (!made[name]) return;
  if (live.length >= MANY) { const i = Math.max(0, live.findIndex(v => !v.big)), v = live.splice(i, 1)[0]; v.g.gain.cancelScheduledValues(ac.currentTime); v.g.gain.setTargetAtTime(0, ac.currentTime, .015); v.s.stop(ac.currentTime + .1); }
  const s = ac.createBufferSource(), g = ac.createGain(), v = { s, g, big }; let out = s; s.buffer = kept[name] ??= buffer(made[name]); s.playbackRate.value = rate; g.gain.value = vol;
  if (cut && cut < 16000) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = .5; f.frequency.value = cut; out.connect(f); out = f; }
  pan(out, x).connect(g); g.connect(fx); live.push(v); s.onended = () => { const i = live.indexOf(v); if (i >= 0) live.splice(i, 1); g.disconnect(); }; s.start(ac.currentTime + wait);
}
const HOME = { pluck: 65, low: 48, glint: 84 }, note = (name, m, o) => hit(name, { ...o, rate: 2 ** ((m - HOME[name]) / 12) * some(.998, 1.002) });
/** 멀수록 작고, 늦고, 어둡다 */
const away = (d, half) => ({ vol: 1 / (1 + (d / half) ** 1.3), wait: Math.min(3, d / 343), cut: 350 + 15000 * Math.exp(-d / (half * 2.2)) });

export const sound = {
  gaps: 0, /* 노래가 제때 이어지지 못한 횟수 */ changed() {}, get on() { return on; }, get playing() { return on && ac?.state === 'running'; },
  /** 지금 울리는 효과음 수와 다 만들어진 효과음 수 */
  get voices() { return live.length; }, get brewed() { return Object.keys(made).length; },
  prepare() { sheet ??= score(); sing(); },
  /** 손이 닿은 순간에 부른다. 브라우저는 그 전에는 소리를 막는다 */
  start() { if (!on || document.hidden || this.playing) return; try { tried = performance.now(); this.prepare(); make(); clearTimeout(hush); quiet(true); ac.resume()?.catch?.(() => {}); lay(); } catch (e) { console.info('소리를 낼 수 없음', e?.message); } },
  toggle() {
    on = !this.playing; clearTimeout(hush); if (on) this.start(); if (ac) { master.gain.cancelScheduledValues(ac.currentTime); master.gain.setTargetAtTime(on ? 1 : 0, ac.currentTime, .08); if (!on) hush = setTimeout(() => { quiet(false); ac.suspend()?.catch?.(() => {}); }, 500); }
    this.changed();
  },
  /** 지금 스피커로 나가는 소리의 크기 */
  level() { if (ac?.state !== 'running') return 0; const d = this.wave ??= new Float32Array(4096); meter.getFloatTimeDomainData(d); let s = 0; for (const v of d) s += v * v; return Math.sqrt(s / d.length); },
  /** 매 프레임 불러도 된다. 값만 적어 두고 0.1초에 한 번 옮긴다 */
  place(o) { const { sea, sunrise } = o || {}; if (sea !== undefined) goal.sea = unit(sea); if (sunrise !== undefined) goal.sunrise = unit(sunrise); if (this.playing) safe(glide); },
  step(kind) { act('step', .12, () => { const k = kind === 'stone' || kind === 'wood' ? kind : 'snow'; let i; do i = Math.random() * 4 | 0; while (i === last.foot); last.foot = i; side = -side; hit(k + i, { vol: some(.3, .42), rate: some(.92, 1.09), x: side * .14 }); }); },
  jump() { act('jump', .15, () => hit('jump', { vol: .6, rate: some(.94, 1.08) })); },
  land() { act('land', .15, () => hit('land', { vol: .6, rate: some(.93, 1.06) })); },
  bell(dist) { act('bell', .4, () => hit('bell', { ...away(far(dist), 22), big: true })); },
  bow() { act('bow', .5, () => { hit('bow', { vol: .8, rate: some(.95, 1.05) }); note('low', rise(48, 1)[0], { vol: .35, wait: .35 }); }); },
  pouch() { act('pouch', .2, () => { rise(65, 5).forEach((m, i) => note('pluck', m, { vol: .42 + i * .03, wait: i * .075 + some(0, .012), x: -.3 + i * .15 })); note('glint', rise(84, 3)[2], { vol: .3, wait: .4 }); hit('bells', { vol: .5, wait: .34, rate: some(.95, 1.05) }); }); },
  wish() { act('wish', .5, () => { hit('wish', { vol: .6 }); rise(77, 5).forEach((m, i) => note('glint', m, { vol: .26 - i * .025, wait: .1 + i * .19 + some(0, .03), x: (i % 2 ? .3 : -.3) })); }); },
  lantern() { act('lantern', .3, () => { hit('lantern', { vol: .75, rate: some(.94, 1.06) }); rise(60, 3).forEach((m, i) => note('pluck', m, { vol: .22, wait: .3 + i * .28 })); }); },
  paper() { act('paper', .15, () => hit('paper', { vol: .7, rate: some(.93, 1.07) })); },
  /** 글이 드러나는 순간. 지금 울리는 화음에 맞춘다 */
  chime() { act('chime', .3, () => rise(72, 7).forEach((m, i) => note('glint', m, { vol: .24 - i * .02, wait: i * .06, x: -.3 + i * .1 }))); },
  firework(dist) { act('firework', .05, () => hit('fire' + (Math.random() * 3 | 0), { ...away(far(dist), 60), rate: some(.85, 1.15), x: some(-.5, .5) })); },
  greet() { act('greet', .4, () => { const [a, , b] = rise(65, 3); note('pluck', a, { vol: .4 }); note('pluck', b, { vol: .46, wait: .16 }); hit('bells', { vol: .22, wait: .16 }); }); },
  // 놀이 소리. v는 가까운 만큼
  tick() { act('tick', .05, () => hit('tock', { vol: .5, rate: some(.97, 1.03) })); },
  piece(v = 1) { act('piece', .06, () => hit('piece', { vol: .55 * v, rate: some(.93, 1.08) })); },
  sticks(v = 1) { act('sticks', .2, () => hit('sticks', { vol: .85 * v, rate: some(.94, 1.06) })); },
  throwing(v = 1) { act('throwing', .15, () => hit('throwing', { vol: .55 * v, rate: some(.92, 1.1) })); },
  /** n이 0이면 바닥, 1이면 항아리, 2이면 항아리 귀 */
  thunk(v = 1, n = 0) { act('thunk', .08, () => { hit(n ? 'potted' : 'thud', { vol: .75 * v, rate: n === 2 ? 1.18 : some(.95, 1.05) }); if (n) rise(n === 2 ? 79 : 74, n + 1).forEach((m, i) => note('glint', m, { vol: .2 * v, wait: .06 + i * .09 })); }); },
  kick(v = 1, best) { act('kick', .1, () => { hit('kick', { vol: .7 * v, rate: some(.95, 1.07) }); if (best) note('glint', rise(84, 1)[0], { vol: .12 * v, wait: .02 }); }); },
  whip(v = 1, kind = 5) { act('whip', .1, () => { hit(kind === 6 ? 'throwing' : 'whip', { vol: (kind === 6 ? .4 : .7) * v, rate: some(.94, 1.08) }); if (kind === 2) note('glint', rise(81, 1)[0], { vol: .12 * v, wait: .1 }); }); },
  snap(v = 1) { act('snap', .3, () => hit('snap', { vol: .8 * v })); },
  win(v = 1) { act('win', .4, () => { rise(65, 6).forEach((m, i) => note('pluck', m, { vol: (.36 + i * .03) * v, wait: i * .09, x: -.3 + i * .12 })); hit('drum', { vol: .5 * v, wait: .02 }); hit('bells', { vol: .4 * v, wait: .5 }); }); },
  sigh() { act('sigh', .4, () => { const [a, b] = rise(53, 2); note('low', b, { vol: .4 }); note('low', a, { vol: .42, wait: .28 }); }); }
};
const wake = e => { if (!on || sound.playing || e?.target?.closest?.('#mute') || navigator.userActivation && !navigator.userActivation.isActive) return; sound.start(); };
for (const t of ['pointerup', 'touchend', 'mousedown', 'click', 'keydown']) document.addEventListener(t, wake, { capture: true, passive: true });
const back = () => { if (!ac) return; if (document.hidden) { quiet(false); ac.suspend()?.catch?.(() => {}); } else if (on) sound.start(); };
document.addEventListener('visibilitychange', back); addEventListener('pageshow', back);
