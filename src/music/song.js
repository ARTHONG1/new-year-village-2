// 새벽 마을의 노래와 소리. 악보도 악기도 효과음도 코드다. 음원 파일은 없다
// 올드 랭 사인(스코틀랜드 전통 선율, 1799년 악보)은 저작권이 없다. 앞뒤와 사이의 간주는 직접 지었다
// 악보는 다장조로 적고 KEY만큼 옮긴다. 대문자는 가온다 옥타브, '는 한 옥타브 위, ,는 아래, R은 쉼. 뒤 숫자는 박, /는 숨
export const RATE = 44100;
const KEY = 5, BEAT = .84, METER = 4;
const VERSE = `C1.5 C.5 C1 E1 | D1.5 C.5 D1 E1 / | C1.5 C.5 E1 G1 | A3 / A1 | G1.5 E.5 E1 C1 | D1.5 C.5 D1 E1 / | C1.5 A,.5 A,1 G,1 | C3 /`;
const CHORUS = `G1.5 E.5 E1 C1 | D1.5 C.5 D1 A1 / | G1.5 E.5 E1 G1 | A3 / A1 | G1.5 E.5 E1 C1 | D1.5 C.5 D1 E1 / | C1.5 A,.5 A,1 G,1 | C3 /`;
/** gaya, dae, pad, run, drum은 가야금 선율, 대금 선율, 현, 가야금 반주, 북의 크기. 1절은 가야금, 후렴은 대금, 2절부터 함께 */
export const PARTS = [
  { name: '여는 간주', tune: 'G,1 C1 D1 E1 | G3 E1 | D1 E.5 D.5 C1 A,1 | G,2 R1 G,1', chords: 'C | Am | Dm7:2 F:2 | G7', gaya: .95, pad: .55, drum: .5 },
  { name: '1절', tune: VERSE + ' A1', chords: 'C | G7 | C:2 C7:2 | F | C | G7 | F:2 G7:2 | C', gaya: 1, pad: .7, drum: 0 },
  { name: '후렴 1', tune: CHORUS + ' R1', chords: 'C/E | Dm7:2 G7:2 | C/E | F | C/G | Dm7:2 G7:2 | F:2 G7:2 | C', dae: .9, pad: .8, run: .75, drum: .6 },
  { name: '가운데 간주', tune: 'E1.5 D.5 C1 A,1 | G,3 / A,.5 C.5 | D1.5 E.5 D1 C1 | A,3 / R1 | C1.5 D.5 E1 G1 | A1.5 G.5 E1 D1 / | E1 D1 C1 A,1 | D3 / G,1', chords: 'Am | C/E | Dm7 | F | C | Am | Am:2 F:2 | G7', dae: .85, pad: .75, run: .7, drum: .4 },
  { name: '2절', tune: VERSE + ' A1', chords: 'C | G/B | Am | F | C/E | Dm7:2 G7:2 | F:2 G7:2 | C', gaya: .8, dae: .7, pad: .85, run: .4, drum: .6 },
  { name: '후렴 2', tune: CHORUS + ' R1', chords: 'C/E | Dm7:2 G7:2 | Am | F | C/G | Dm7:2 G7:2 | F:2 G7:2 | C', gaya: .6, dae: .9, pad: .95, run: .55, drum: .8 },
  { name: '닫는 간주', tune: 'E1.5 D.5 C1 A,1 | C1 D1 E1 G1 | A1 G.5 E.5 D1 C1 | D3 R1', chords: 'Am | C/E | F:2 Dm7:2 | G7', gaya: .95, pad: .65, drum: .3 }
];

const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, KIND = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10] }, FIVE = [0, 2, 4, 7, 9];
const mod = (a, n) => (a % n + n) % n;
/** 마디마다 [{ q: 시작 박, d: 길이, m: 음(쉼이면 0), breath }] */
const bars = s => s.split('|').map(b => { let q = 0; const out = []; for (const x of b.trim().split(/\s+/)) { if (x === '/') { out[out.length - 1].breath = true; continue; } const [, l, o, d] = x.match(/^([A-GR])([',]?)([\d.]+)$/); out.push({ q, d: +d, m: l === 'R' ? 0 : 60 + KEY + PC[l] + (o === "'" ? 12 : o ? -12 : 0) }); q += +d; } return out; });
const chord = s => { const [, r, k, , b] = s.match(/^([A-G])(m7|m|7|)(\/([A-G]))?$/); return { tones: KIND[k].map(i => (PC[r] + i + KEY) % 12), bass: (PC[b || r] + KEY) % 12, fifth: (PC[r] + 7 + KEY) % 12 }; };
/** 씨앗이 같으면 늘 같은 연주가 된다 */
const dice = s => () => { s = s + 0x6d2b79f5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

/** 앞 화음에서 가장 적게 움직이는 세 음 */
function voice(tones, last) {
  const pool = [], must = tones.length > 3 ? [tones[1], tones[3]] : tones; let best = last, low = 1e9; for (let m = 53; m <= 70; m++) if (tones.includes(m % 12)) pool.push(m);
  for (let i = 0; i < pool.length; i++) for (let j = i + 1; j < pool.length; j++) for (let k = j + 1; k < pool.length; k++) {
    const v = [pool[i], pool[j], pool[k]], has = v.map(m => m % 12); if (!must.every(t => has.includes(t)) || v[1] - v[0] < 3 || v[2] - v[1] < 3) continue;
    const c = v.reduce((s, m, n) => s + Math.abs(m - last[n]), 0) + Math.abs(v[1] - 61) * .3; if (c < low) { low = c; best = v; }
  }
  return best;
}

/** 악보를 소리 목록으로 푼다. dawn이 붙은 소리는 해가 뜰수록 커지는 갈래로 간다 */
export function score() {
  const list = [], chords = [], melody = [], parts = [], rnd = dice(108); let t = .35, last = [57, 60, 65];
  const put = (kind, m, at, len, v, o) => { const e = { kind, m, at: Math.max(0, at + (rnd() - .5) * .02), len, v: v * (.9 + rnd() * .2), pan: 0, ...o }; list.push(e); return e; };
  PARTS.forEach((s, no) => {
    const tune = bars(s.tune), plan = s.chords.split('|').map(b => b.trim().split(/\s+/).map(x => { const [c, d] = x.split(':'); return [chord(c), +(d || METER)]; }));
    parts.push({ name: s.name, at: t }); let phrase = [], sung = 0;
    const breathe = () => { if (!phrase.length) return; const a = phrase[0].at, end = phrase[phrase.length - 1]; list.push({ kind: 'daegeum', at: a, m: phrase[0].m, len: end.at + end.d - a, v: s.dae, pan: .22, notes: phrase.map(p => ({ t: p.at - a, d: p.d, m: p.m, v: p.v })) }); phrase = []; };
    tune.forEach((bar, b) => {
      const left = tune.length - b, end = no === PARTS.length - 1, B = BEAT * (left === 1 ? (end ? 1.2 : 1.07) : left === 2 && end ? 1.08 : 1) * (.99 + rnd() * .02), at = q => t + q * B, swell = .86 + .18 * Math.sin(Math.PI * (b % 4 + .5) / 4), now = q => { let e = 0; for (const [c, d] of plan[b]) { e += d; if (q < e - 1e-6) return c; } return plan[b][0][0]; };
      for (const { q, d, m, breath } of bar) {
        if (m) {
          const v = swell * (q === 0 ? 1.06 : q % 1 ? .82 : .95), when = at(q) + (rnd() - .5) * .022, above = [1, 2, 3, 4].map(i => m + i).find(x => FIVE.includes(mod(x - KEY, 12))); melody.push({ at: when, d: d * B, m, kind: s.dae ? 'daegeum' : 'gaya' });
          if (s.gaya) {
            const lead = !s.dae, u = lead ? when : when + .012 + rnd() * .03; // 함께할 때는 가야금이 조금 늦게 따라온다
            if (d >= 1.5 && rnd() < .5) list.push({ kind: 'gaya', m: above, at: Math.max(0, u - .085), len: .08, v: .3 * v * s.gaya, pan: -.12 });
            list.push({ kind: 'gaya', m: m + (lead ? 0 : 12), at: u, len: d * B * 1.5, v: (lead ? .95 : .55) * v * s.gaya, pan: -.12, shake: d >= 1 ? .7 + rnd() * .5 : 0 });
            if (lead && q === 0) put('gaya', m - 12, u + .022, d * B * 1.4, .45 * v * s.gaya, { pan: -.2 });
          }
          if (s.dae) { if (d >= 3) phrase.push({ at: when, d: .1, m: above, v: v * .8 }, { at: when + .1, d: d * B - .1, m, v }); else phrase.push({ at: when, d: d * B, m, v }); }
          put('string', m + 12, at(q) - .08, d * B + .1, .5 * v, { pan: .3, dawn: true });
          sung++;
        }
        if (breath || !m) breathe();
        if (d >= 3) { const c = now(q + 1); let k = 0; for (let x = 72 + (no % 2) * 2; k < 4; x++) if (c.tones.includes(x % 12)) { put('gaya', x, at(q + 1 + k * .5), B * 1.6, .34 * (1 - k * .12), { pan: -.35 + k * .1, dawn: !!s.dae && !s.run }); k++; } } // 긴 음 사이를 가야금이 채운다
      }
      let e = 0;
      for (const [c, d] of plan[b]) {
        const v = last = voice(c.tones, last), bass = 36 + mod(c.bass - 38, 12) + 2, five = 48 + c.fifth % 12, L = d * B; chords.push({ at: at(e), tones: c.tones });
        put('gaya', bass, at(e), L * 1.2, .62 * swell, { pan: -.05 });
        v.forEach((m, i) => put('string', m, at(e) - .22, L + .25, .5 * s.pad * swell, { pan: (i - 1) * .5 }));
        put('string', bass + 12, at(e) - .15, L + .2, .4 * s.pad * swell, { pan: -.1 });
        put('string', v[1] + 12, at(e) - .1, L + .2, .5 * swell, { pan: -.4, dawn: true }); put('string', v[2] + 12, at(e) - .1, L + .2, .45 * swell, { pan: .45, dawn: true });
        const run = [0, five, v[1], v[2], v[0] + 12, v[2], v[1], five]; // 여덟 갈래로 풀어 뜯는 반주
        if (s.run) { for (let i = 1; i < d * 2; i++) { const k = (e * 2 + i) % 8; if (k === 7 && rnd() < .5) continue; put('gaya', run[k] || v[0], at(e + i / 2), B * 1.3, (k % 2 ? .3 : .38) * s.run * swell, { pan: -.3 + (k % 4) * .1 }); } }
        else for (let i = 2; i < d; i += 2) put('gaya', v[i / 2 % 3], at(e + i), B * 1.5, .32 * swell, { pan: -.25 });
        for (let i = 0; i < d * 2; i++) { const x = v[[0, 1, 2, 1][i % 4]] + 12; if (i % 4 !== 0) put('gaya', x, at(e + i / 2 + .25), B, .27 * swell, { pan: .4 - (i % 4) * .15, dawn: true }); } // 해가 뜨면 사이사이 반짝이는 가야금
        if (e === 0) put('stone', v[2] + 24 > 92 ? v[2] + 12 : v[2] + 24, at(0), 1, .5 * swell, { pan: .35, dawn: true });
        e += d;
      }
      if (s.drum && (b % 2 === 0 || s.drum > .7)) put('drum', 0, at(0), 1, .55 * s.drum);
      if (s.drum > .5 && b % 2) { put('drum', 0, at(2.5), 1, .26 * s.drum); put('drum', 0, at(3), 1, .36 * s.drum); }
      if (b % 2 === 0) put('drum', 0, at(2), 1, .4, { dawn: true });
      t += METER * B;
    });
    breathe();
  });
  list.sort((a, b) => a.at - b.at); return { list, chords, melody, parts, length: t };
}

const hz = m => 440 * 2 ** ((m - 69) / 12), TAU = Math.PI * 2, STEP = 32, clamp = (x, a, b) => x < a ? a : x > b ? b : x;
/** 여러 소리를 하나로 묶는다 */
class Many { constructor(...a) { this.a = a; } fill(o, from, to) { let go = false; for (const s of this.a) if (!s.done) { if (s.fill(o, from, to)) go = true; else s.done = true; } return go; } }
/** 잦아드는 사인파 여러 개로 된 악기: [주파수, 크기, 60dB 줄어드는 시간] */
class Struck {
  constructor(parts, rise) {
    const k = this.k = parts.length; this.a = new Float64Array(k); this.b = new Float64Array(k); this.x = new Float64Array(k); this.y = new Float64Array(k); this.n = 0; this.rise = rise * RATE; let long = 0;
    parts.forEach(([f, amp, d], i) => { const w = TAU * f / RATE, r = Math.exp(-6.9 / (d * RATE)); this.a[i] = 2 * r * Math.cos(w); this.b[i] = -r * r; this.x[i] = -amp * Math.sin(w) / r; this.y[i] = -amp * Math.sin(2 * w) / (r * r); long = Math.max(long, d); }); this.end = long * 1.15 * RATE | 0;
  }
  fill(o, from, to) {
    const { a, b, x, y, k, rise } = this, up = this.n < rise ? this.t = new Float32Array(to) : o;
    for (let i = 0; i < k; i++) { const p = a[i], q = b[i]; let u = x[i], w = y[i]; for (let s = from; s < to; s++) { const v = p * u + q * w; w = u; u = v; up[s] += v; } x[i] = u; y[i] = w; }
    if (up !== o) { for (let s = from, g = this.n; s < to; s++, g++) o[s] += g < rise ? up[s] * (.5 - .5 * Math.cos(Math.PI * g / rise)) : up[s]; this.t = null; }
    this.n += to - from; return this.n < this.end;
  }
}
const SIN = new Float32Array(4097); for (let i = 0; i <= 4096; i++) SIN[i] = Math.sin(TAU * i / 4096);
const lose = {};
/** 줄을 한 바퀴 돌 때 잃는 양. 높은 배음이 먼저 사라진다 */
function loss(m) {
  if (lose[m]) return lose[m]; const f = hz(m), T = 3.5 * (200 / f) ** .42, w0 = TAU * f / RATE, w3 = TAU * Math.max(3000, f * 3) / RATE, mag = (d, w) => (1 - d) / Math.sqrt(1 - 2 * d * Math.cos(w) + d * d), g = 10 ** (-3 / (f * T)), want = 10 ** (-3 / (f * T * .2)) / g; let a = 0, b = .95;
  for (let i = 0; i < 30; i++) { const d = (a + b) / 2; if (mag(d, w3) / mag(d, w0) > want) a = d; else b = d; } const d = (a + b) / 2;
  return lose[m] = { T, d, g: Math.min(.99997, g / mag(d, w0)), late: Math.atan2(d * Math.sin(w0), 1 - d * Math.cos(w0)) / w0 };
}
/** 뜯은 명주실. 실을 한 바퀴 도는 파동을 흉내 내고, 농현은 실의 길이를 흔들어 만든다 */
class Plucked {
  constructor({ m, v, len, shake = 0 }, rnd) {
    const q = loss(m), f = hz(m), P = RATE / f, n = Math.ceil(P * 1.08) + 8, w = this.w = new Float32Array(2048), at = .11 + rnd() * .05, soft = 900 + 2600 * v; let e = 0;
    for (let k = 1; k * f < 8500 && k < 48; k++) { const h = k * f, g = Math.sin(Math.PI * k * at) / k ** .75 * Math.exp(-h / soft) * (1 + .8 * Math.exp(-(((h - 260) / 90) ** 2)) + .6 * Math.exp(-(((h - 540) / 150) ** 2)) + .4 * Math.exp(-(((h - 1200) / 320) ** 2))); e += g * g / 2; for (let i = 1; i <= n; i++) w[2048 - i] += g * SIN[mod(-i / P * k, 1) * 4096 | 0]; }
    e = .3 * v / Math.sqrt(e); for (let i = 1; i <= n; i++) w[2048 - i] *= e;
    this.P = P; this.q = q; this.g = q.g; this.lp = w[2047]; this.n = 0; this.i = 0; this.shake = shake; this.rate = 4.9 + rnd() * .8; this.D = P * .994 - q.late; this.off = len * RATE; this.soft = 10 ** (-3 / (f * .32)); this.end = Math.min(q.T * 1.15, len + .36) * RATE | 0;
  }
  fill(o, from, to) {
    const { w, q } = this, keep = 1 - q.d; let { i, lp, D } = this;
    for (let s = from; s < to;) {
      const e = Math.min(to, s + STEP), t = (this.n + e - s) / RATE, u = t - .28, cents = 11 * Math.exp(-t / .05) + (this.shake && u > 0 ? this.shake * 26 * Math.min(1, u / .45) * Math.exp(-u / 1.4) * Math.sin(TAU * this.rate * u) : 0), goal = this.P * 2 ** (-cents / 1200) - q.late, dD = (goal - D) / (e - s); if (this.n > this.off) this.g = this.soft; const g = this.g;
      for (let r = this.n; s < e; s++, r++) {
        D += dD; const at = i - D, k = Math.floor(at), x = at - k, a = w[k - 1 & 2047], b = w[k & 2047], c = w[k + 1 & 2047], d = w[k + 2 & 2047], y = b + x * ((c - a / 3 - b / 2 - d / 6) + x * ((a + c) / 2 - b + x * ((d - a) / 6 + (b - c) / 2)));
        lp += keep * (y - lp); const v = lp * g; w[i & 2047] = v; i = i + 1 & 2047 | 2048; o[s] += r < 70 ? v * r / 70 : v;
      }
      this.n = t * RATE + .5 | 0;
    }
    this.i = i; this.lp = lp; this.D = D; return this.n < this.end;
  }
}
/** 거른 잡음. f(t)는 자를 높이, a(t)는 크기. type: 0 낮은 쪽, 1 가운데, 2 높은 쪽 */
class Hiss {
  constructor(rnd, len, type, q, f, a) { Object.assign(this, { rnd, type, k: 1 / q, f, a, n: 0, end: len * RATE | 0, x: 0, y: 0, g: 0 }); }
  fill(o, from, to) {
    const { rnd, type, k } = this; let { x, y, g } = this;
    for (let s = from; s < to && this.n < this.end;) {
      const e = Math.min(to, s + STEP), t = this.n / RATE, c = Math.tan(Math.PI * clamp(this.f(t), 20, 18000) / RATE), a1 = 1 / (1 + c * (c + k)), goal = this.n + e - s >= this.end ? 0 : this.a(t), dg = (goal - g) / (e - s); this.n += e - s;
      for (; s < e; s++) { const v = rnd() * 2 - 1, h = (v - (k + c) * x - y) * a1, b = c * h + x, l = c * b + y; x = c * h + b; y = c * b + l; g += dg; o[s] += g * (type === 1 ? b * k : type ? h : l); }
    }
    this.x = x; this.y = y; this.g = g; return this.n < this.end;
  }
}
const N = 2048, waves = {};
const wave = (n, amp) => { const w = new Float32Array(N + 1); for (let k = 1; k <= n; k++) { const g = amp(k), p = k * k * 1.7; for (let i = 0; i <= N; i++) w[i] += g * Math.sin(TAU * k * i / N + p); } let e = 0; for (let i = 0; i < N; i++) e += w[i] * w[i]; e = .28 / Math.sqrt(e / N); for (let i = 0; i <= N; i++) w[i] *= e; return w; };
const bow = m => waves[m] ??= wave(Math.min(32, 6000 / hz(m) | 0), k => { const h = k * hz(m); return 1 / k / (1 + (h / 1200) ** 2) * (1 + .5 * Math.exp(-(((h - 480) / 160) ** 2)) + .3 * Math.exp(-(((h - 1100) / 250) ** 2))); });
/** 조금씩 어긋나게 켜는 네 사람. 천천히 부풀었다 가라앉는다 */
class Bowed {
  constructor({ m, v, len }, rnd) { this.w = bow(m); this.v = v * .26; this.n = 0; this.len = len; this.up = Math.min(.55, len * .45); this.end = (len + .8) * RATE | 0; this.g = 0; this.p = [-7, -2.5, 3, 6.5].map(c => ({ f: hz(m) * 2 ** (c / 1200) * N / RATE, at: rnd() * N, l: rnd() * TAU, r: (4.4 + rnd()) * TAU })); }
  fill(o, from, to) {
    const { w, p, up, len } = this; let { g } = this;
    for (let s = from; s < to;) {
      const e = Math.min(to, s + STEP), t = (this.n + e - s) / RATE, goal = this.v * .25 * (t < up ? .5 - .5 * Math.cos(Math.PI * t / up) : 1) * (t > len ? .5 + .5 * Math.cos(Math.PI * Math.min(1, (t - len) / .8)) : 1), dg = (goal - g) / (e - s);
      for (const q of p) { const d = q.f * (1 + .0022 * Math.sin(q.l + q.r * t)); let a = q.at, h = g; for (let i = s; i < e; i++) { const k = a | 0; h += dg; o[i] += (w[k] + (w[k + 1] - w[k]) * (a - k)) * h; a += d; if (a >= N) a -= N; } q.at = a; }
      g = goal; this.n += e - s; s = e;
    }
    this.g = g; return this.n < this.end;
  }
}
let reed;
/** 대금. 한 숨에 부는 음들을 끊지 않고 잇는다. 세게 불면 갈대청이 떨려 밝아진다 */
class Blown {
  constructor({ notes, v, len }, rnd) { reed ??= [wave(6, k => [1, .34, .13, .05, .02, .01][k - 1]), wave(14, k => 1 / k ** .7 * Math.exp(-k / 7))]; Object.assign(this, { notes, v, len, rnd, n: 0, k: 0, p: notes[0].m - .6, at: 0, amp: 0, g: 0, x: 0, y: 0, l: rnd() * TAU, wob: 0, end: (len + .6) * RATE | 0 }); }
  fill(o, from, to) {
    const { notes, len, rnd } = this, [soft, buzz] = reed; let { at, g, x, y } = this;
    for (let s = from; s < to;) {
      const e = Math.min(to, s + STEP), n = e - s, dt = n / RATE, t = this.n / RATE; while (this.k + 1 < notes.length && t >= notes[this.k + 1].t) this.k++;
      const q = notes[this.k], u = t - q.t, over = t > len - .05, same = this.k && notes[this.k - 1].m === q.m, long = Math.max(0, u - .35);
      let goal = over ? 0 : q.v * (.84 + .16 * Math.min(1, u / .35)) * (1 - .22 * clamp(long / 2.4, 0, 1)); if (this.k && u < .05) goal *= same ? .12 : .62;
      this.amp += (goal - this.amp) * (1 - Math.exp(-dt / (over ? .075 : !this.k && u < .3 ? .055 : .016))); this.p += (q.m - this.p) * (1 - Math.exp(-dt / (this.k ? .014 : .035))); this.wob += (rnd() - .5) * .012 - this.wob * .02; this.l += TAU * (4.5 + .5 * Math.min(1, long)) * dt;
      const deep = Math.min(1, long / .7), sway = Math.sin(this.l), f = hz(this.p + .24 * deep * sway + this.wob), d = f * N / RATE, next = this.amp * this.v * (1 + .1 * deep * sway), dg = (next - g) / n, b = clamp(this.amp * this.amp * .42, 0, .6), air = .16 + (u < .09 && !same ? .22 : 0), c = Math.tan(Math.PI * Math.min(9000, f * 2.6) / RATE), k = .9, a1 = 1 / (1 + c * (c + k));
      for (; s < e; s++) {
        g += dg; const i = at | 0, z = at - i, w = (soft[i] + (soft[i + 1] - soft[i]) * z) * (1 - b) + (buzz[i] + (buzz[i + 1] - buzz[i]) * z) * b; at += d; if (at >= N) at -= N;
        const v = rnd() * 2 - 1, h = (v - (k + c) * x - y) * a1, m = c * h + x, l = c * m + y; x = c * h + m; y = c * m + l; o[s] += g * .62 * (w + (m * .8 + h * .12) * air);
      }
      this.n += n;
    }
    this.at = at; this.g = g; this.x = x; this.y = y; return this.n < this.end;
  }
}
const PLAY = {
  gaya(e, rnd) { return new Many(new Plucked(e, rnd), new Struck([[118, e.v * .05, .09], [207, e.v * .04, .07], [430 + rnd() * 60, e.v * .025, .04]], .002)); },
  daegeum: (e, rnd) => new Blown(e, rnd), string: (e, rnd) => new Bowed(e, rnd),
  /** 얇은 돌을 매달아 치는 편경 */
  stone({ m, v }) { const f = hz(m), d = 2.8 * (1000 / f) ** .4; return new Struck([[f * .9997, v * .15, d], [f * 1.0005, v * .1, d * 1.25], [f * 2.004, v * .02, d * .5], [f * 2.76, v * .022, d * .35], [f * 5.4, v * .01, d * .12]].filter(p => p[0] < 12000), .003); },
  drum({ v }, rnd) { const f = 66 * (.985 + rnd() * .03); return new Many(new Struck([[f, v * .62, .85], [f * 1.59, v * .3, .5], [f * 2.14, v * .16, .32], [f * 2.9, v * .07, .2]], .006), new Hiss(rnd, .09, 0, .7, () => 420, t => v * .28 * Math.exp(-t / .018))); }
};
const WET = { gaya: .24, daegeum: .42, string: .4, stone: .5, drum: .2 }, LOUD = { gaya: .66, daegeum: .5, string: 1.15, stone: .8, drum: 1 };

/** 여덟 갈래로 되도는 울림 */
class Room {
  constructor(sec = 2.6, damp = .45) { this.line = [1687, 1933, 2137, 2377, 2593, 2861, 3109, 3389].map(n => ({ d: new Float32Array(n), i: 0, lp: 0, g: 10 ** (-3 * n / RATE / sec) })); this.damp = damp; this.pre = new Float32Array(2048); this.pi = 0; }
  add(wl, wr, L, R, at, n) {
    const { line, pre, damp } = this; let { pi } = this;
    for (let i = 0; i < n; i++) {
      const inL = pre[pi], inR = pre[pi + 1]; pre[pi] = wl[i]; pre[pi + 1] = wr[i]; pi = pi + 2 & 2047; let sum = 0, a = 0, b = 0;
      for (let k = 0; k < 8; k++) { const q = line[k], v = q.d[q.i]; q.lp += (v - q.lp) * damp; sum += q.lp * q.g; if (k & 1) b += k & 2 ? -v : v; else a += k & 2 ? -v : v; } sum *= .25;
      for (let k = 0; k < 8; k++) { const q = line[k]; q.d[q.i] = q.lp * q.g - sum + (k & 1 ? inR : inL) * .5 + 1e-20; if (++q.i === q.d.length) q.i = 0; }
      L[at + i] += a * .62; R[at + i] += b * .62;
    }
    this.pi = pi;
  }
}
const BLOCK = 1024;
/** 소리들을 자리에 놓고 울림을 입혀 두 귀로 보낸다 */
class Bus {
  constructor(room, top) { this.room = room; this.top = top; this.live = []; this.one = new Float32Array(BLOCK); this.wl = new Float32Array(BLOCK); this.wr = new Float32Array(BLOCK); this.h = [0, 0, 0, 0]; }
  add(s, from, pan, wet, loud = 1) { const a = (clamp(pan, -1, 1) * .75 + 1) * Math.PI / 4; this.live.push({ s, from, l: Math.cos(a) * 1.3 * loud, r: Math.sin(a) * 1.3 * loud, w: wet }); }
  block(L, R, at, n) {
    const { one, wl, wr, h, top } = this, knee = top * .75, rest = top - knee; wl.fill(0); wr.fill(0);
    this.live = this.live.filter(v => { one.fill(0); const go = v.s.fill(one, v.from, n); for (let i = v.from; i < n; i++) { const a = one[i] * v.l, b = one[i] * v.r; L[at + i] += a; R[at + i] += b; wl[i] += a * v.w; wr[i] += b * v.w; } v.from = 0; return go; });
    this.room?.add(wl, wr, L, R, at, n);
    [L, R].forEach((o, c) => { let y = h[c], x = h[c + 2]; for (let i = at; i < at + n; i++) { const v = o[i]; y = .9965 * (y + v - x); x = v; const a = Math.abs(y); o[i] = a > knee ? Math.sign(y) * (knee + rest * Math.tanh((a - knee) / rest)) : y; } h[c] = y; h[c + 2] = x; }); // 아주 낮은 떨림은 덜고, 갑자기 커지는 순간만 부드럽게 누른다
  }
}
export const TOP = [.62, .36];
/** 이어지는 노래를 필요한 만큼씩 만든다. [왼쪽, 오른쪽, 해돋이 왼쪽, 해돋이 오른쪽]. 끝나면 울림을 남긴 채 처음으로 이어진다 */
export function player(sheet = score()) {
  const rnd = dice(7), total = Math.round(sheet.length * RATE), bus = TOP.map(t => new Bus(new Room(), t)); let now = 0, next = 0, turn = 0;
  const due = () => Math.round(sheet.list[next].at * RATE) + turn * total;
  return { sheet, take(n) {
    const out = [0, 1, 2, 3].map(() => new Float32Array(n));
    for (let i = 0; i < n; i += BLOCK) { const k = Math.min(BLOCK, n - i); while (sheet.list.length && due() < now + k) { const e = sheet.list[next]; bus[e.dawn ? 1 : 0].add(PLAY[e.kind](e, rnd), Math.max(0, due() - now), e.pan + (e.kind === 'gaya' ? (e.m - 62) * .012 : 0), WET[e.kind], LOUD[e.kind]); if (++next === sheet.list.length) { next = 0; turn++; } } bus[0].block(out[0], out[1], i, k); bus[1].block(out[2], out[3], i, k); now += k; }
    return out;
  } };
}

/* ── 효과음 ── 한 번만 만들어 두고 틀 때마다 높이와 크기를 조금씩 바꾼다 */
const hump = (t, a, b) => t < a || t > b ? 0 : Math.sin(Math.PI * (t - a) / (b - a)) ** 2, fall = (t, a, d) => t < a ? 0 : Math.min(1, (t - a) / .004) * Math.exp(-(t - a) / d);
const grit = (rnd, rare, base) => () => rnd() < rare ? .4 + rnd() * .6 : base; // 알갱이가 부서지는 결
/** 눈을 밟는 소리: 뒤꿈치와 앞꿈치가 차례로 눌린다 */
const snow = (rnd, v = 1) => { const g = grit(rnd, .2, .1), k = grit(rnd, .35, .05), a = .1 + rnd() * .03, f = 1500 + rnd() * 700; return [[0, new Hiss(rnd, .34, 1, .8, () => f, t => v * g() * (hump(t, 0, .13) + .75 * hump(t, a, .32)))], [0, new Hiss(rnd, .3, 1, 5, t => 620 + rnd() * 160 + 900 * t, t => v * .8 * k() * hump(t, .02, .26))], [0, new Hiss(rnd, .12, 0, .7, () => 190, t => v * 1.1 * fall(t, 0, .03))]]; };
const tap = (rnd, at, v, modes, hiss) => [[at, new Struck(modes.map(([f, a, d]) => [f * (.95 + rnd() * .1), a * v * (.7 + rnd() * .6), d]), .0015)], [at, new Hiss(rnd, .07, 1, .7, () => hiss, t => v * .35 * fall(t, 0, .011))]];
const WAVES = [[.6, 1, 2.7, 1.9], [7.3, .72, 2.2, 1.6], [12.9, .88, 3, 2]], SEA = 19;
const tide = (t, cut) => WAVES.reduce((s, [at, v, up, out]) => { const u = mod(t - at, SEA); return s + v * (u < up ? cut ? 0 : (u / up) ** 2 : Math.min(1, cut ? (u - up) / .25 : 1) * Math.exp(-(u - up) / (cut ? out * .8 : out))); }, 0);
/** 이름: [길이, 가장 큰 값, 울림, 소리들 [언제, 소리, 자리]] */
const FX = {
  /** 바닷물이 밀려왔다 빠진다. 처음과 끝이 이어진다 */
  sea: rnd => [SEA, .5, 0, [[0, new Hiss(rnd, SEA + 3, 0, .7, t => 150 + 90 * tide(t), t => .5 + .7 * tide(t))], [0, new Hiss(rnd, SEA + 3, 1, .5, t => 380 + 900 * tide(t), t => .06 + .55 * tide(t))], [0, new Hiss(rnd, SEA + 3, 2, .7, () => 3400, t => .006 + .07 * tide(t, true))]]],
  /** 범종. 가까운 두 음이 짝을 이뤄 맥놀이가 생긴다 */
  bell: rnd => [18, .8, .22, [[0, new Struck([[87.1, 1, 32], [87.5, .8, 30], [229.4, .85, 25], [229.95, .62, 24], [349.6, .34, 17], [350.5, .26, 16], [466, .3, 11], [467.2, .2, 10], [612, .2, 5.5], [613.6, .13, 5], [779, .13, 3.8], [963, .1, 2.8], [1184, .07, 2], [1430, .05, 1.4], [1755, .035, .9], [2210, .02, .5]].map(([f, a, d]) => [f, a * .3, d]), .007)], [0, new Struck([[58, .32, .35], [121, .2, .2], [173, .12, .14]], .003)], [0, new Hiss(rnd, .2, 0, .7, () => 700, t => .35 * fall(t, 0, .03))]]],
  pluck: rnd => [2.6, .6, .3, [[0, PLAY.gaya({ m: 65, v: .85, len: 2, shake: .5 }, rnd)]]],
  low: rnd => [3.4, .6, .3, [[0, PLAY.gaya({ m: 48, v: .7, len: 3, shake: .4 }, rnd)]]],
  glint: rnd => [3.2, .5, .5, [[0, PLAY.stone({ m: 84, v: 1 }, rnd)]]],
  bells: rnd => [1.6, .35, .4, [0, .07, .15, .26, .4].map((at, i) => [at, new Struck(Array.from({ length: 7 }, () => [2900 + rnd() * 4300, .05 * (1 - i * .13), .12 + rnd() * .4]), .002), rnd() - .5])],
  drum: rnd => [1.4, .6, .3, [[0, PLAY.drum({ v: 1 }, rnd)]]],
  jump: rnd => [.4, .3, .1, [[0, new Hiss(rnd, .3, 1, .8, t => 500 + 3400 * t, t => hump(t, 0, .26))], ...snow(rnd, .5)]],
  land: rnd => [.7, .6, .12, [[0, new Struck([[72, .5, .2], [118, .25, .13]], .004)], ...snow(rnd, 1), [.03, snow(rnd, .7)[0][1]]]],
  bow: rnd => { const g = grit(rnd, .1, .4); return [1.5, .3, .15, [[0, new Hiss(rnd, 1.4, 1, .7, t => 900 + 700 * Math.sin(t * 2.4), t => g() * (hump(t, 0, .6) + .7 * hump(t, .55, 1.35)))], [.5, new Struck([[96, .12, .2]], .01)]]]; },
  wish: rnd => [2.6, .3, .5, [[0, new Hiss(rnd, 2, 1, 1.4, t => 900 + 1500 * t, t => .5 * hump(t, 0, 2))], [.2, new Hiss(rnd, 2, 2, .7, () => 6000, t => .07 * hump(t, 0, 2))]]],
  lantern: rnd => [3.2, .4, .25, [[0, new Hiss(rnd, 2.8, 0, .8, t => 260 + 260 * t, t => (.75 + .25 * Math.sin(t * 41 + 3 * Math.sin(t * 13))) * hump(t, -.3, 2.8))], [.1, new Hiss(rnd, 2.4, 1, 1, t => 700 + 500 * t, t => .3 * hump(t, 0, 2.4))]]],
  paper: rnd => { let k = 0; const c = () => { if (rnd() < .06) k = rnd(); return k *= .93; }; return [1, .4, .12, [[0, new Hiss(rnd, .95, 1, .6, () => 2600, t => (.16 + c()) * hump(t, 0, .95))], [0, new Hiss(rnd, .95, 2, .7, () => 5200, t => .3 * k * hump(t, 0, .95))]]]; }
};
for (let i = 0; i < 4; i++) {
  FX['snow' + i] = rnd => [.5, .5, .05, snow(rnd)];
  FX['stone' + i] = rnd => { const m = [[390, .1, .05], [820, .12, .04], [1650, .1, .03], [2750, .06, .02]]; return [.4, .45, .16, [...tap(rnd, 0, 1, m, 2300), ...tap(rnd, .075 + rnd() * .025, .5, m, 3000)]]; };
  FX['wood' + i] = rnd => { const m = [[118, .3, .16], [236, .24, .13], [415, .14, .09], [760, .07, .05]]; return [.6, .5, .14, [...tap(rnd, 0, 1, m, 900), ...tap(rnd, .085 + rnd() * .03, .45, m, 1300)]]; };
}
for (let i = 0; i < 3; i++) FX['fire' + i] = rnd => { const c = grit(rnd, .035, 0), b = .3 + rnd() * .15; return [3.4, .8, .35, [[0, new Struck([[52 + rnd() * 8, .8, .7], [83, .4, .45]], .004)], [0, new Hiss(rnd, 1.6, 0, .7, t => 130 + 2200 * Math.exp(-t / .16), t => 1.5 * fall(t, 0, .28))], [b, new Hiss(rnd, 2, 1, .8, () => 3800, t => .85 * c() * hump(t, -.5, 1.9)), .5], [b, new Hiss(rnd, 2, 1, .8, () => 4700, t => .85 * c() * hump(t, -.4, 2)), -.5]]]; };
/* 놀이 소리. 씨앗이 차례에서 나오므로 새 소리는 늘 맨 뒤에 보탠다 */
const clack = (rnd, at, v, x = 0) => { const k = .92 + rnd() * .2; return [[at, new Struck([[620 * k, .3 * v, .05], [1180 * k, .22 * v, .035], [2150 * k, .12 * v, .02], [3400 * k, .05 * v, .012]], .0012), x], [at, new Hiss(rnd, .05, 1, .8, () => 3200, t => .3 * v * fall(t, 0, .007)), x]]; };
Object.assign(FX, {
  /** 윷가락 넷이 멍석에 떨어져 서로 부딪친다 */
  sticks: rnd => [.9, .6, .14, [0, .035, .08, .12, .19, .27].flatMap((at, i) => clack(rnd, at + rnd() * .015, 1 - i * .13, rnd() - .5)).concat([[0, new Struck([[96, .3, .09], [160, .16, .06]], .003)]])],
  /** 나무 말을 판에 놓는다 */
  piece: rnd => [.3, .4, .1, clack(rnd, 0, .8)],
  /** 휙 날아가는 화살 */
  throwing: rnd => [.6, .28, .08, [[0, new Hiss(rnd, .5, 1, 1.6, t => 900 + 2600 * Math.sin(Math.PI * Math.min(1, t / .5)), t => hump(t, 0, .48))]]],
  /** 눈밭에 툭 */
  thud: rnd => [.4, .42, .06, [[0, new Struck([[88, .5, .09], [140, .22, .06]], .003)], ...snow(rnd, .5)]],
  /** 항아리 안에서 달그락 */
  potted: rnd => [1.2, .55, .3, [[0, new Struck([[412, .34, .26], [845, .24, .17], [1310, .14, .1], [2240, .06, .05]], .0015)], ...clack(rnd, .004, .7), ...clack(rnd, .11, .35, .2), ...clack(rnd, .19, .2, -.2)]],
  /** 제기를 툭 찬다. 술이 바스락거린다 */
  kick: rnd => [.4, .5, .08, [[0, new Struck([[178, .5, .05], [310, .22, .03]], .002)], [0, new Struck([[2600, .07, .06], [4100, .04, .04]], .001)], [.02, new Hiss(rnd, .25, 2, .7, () => 4600, t => .2 * hump(t, 0, .22))]]],
  /** 팽이채가 감기며 찰싹 */
  whip: rnd => [.5, .5, .16, [[0, new Hiss(rnd, .1, 1, 1.4, t => 1200 + 26000 * t, t => .3 * hump(t, 0, .1))], [.08, new Hiss(rnd, .16, 1, .7, () => 2700, t => 1.2 * fall(t, 0, .02))], [.08, new Struck([[520, .18, .04], [980, .1, .03]], .001)]]],
  /** 연줄이 끊어진다 */
  snap: rnd => [1.1, .5, .2, [[0, new Struck([[1480, .3, .05], [2300, .16, .03]], .001)], [0, new Hiss(rnd, .06, 2, .7, () => 3500, t => fall(t, 0, .01))], [.04, new Hiss(rnd, .9, 1, 2, t => 1900 - 1500 * t, t => .3 * hump(t, 0, .9))]]],
  tock: rnd => [.2, .35, .06, clack(rnd, 0, .5)]
});
export const NAMES = Object.keys(FX);
/** 효과음 하나를 조금씩 만든다. step(n)은 n칸을 더 만들고, 다 되면 [왼쪽, 오른쪽]을 준다 */
export function brew(name) {
  const [len, peak, wet, list] = FX[name](dice(NAMES.indexOf(name) * 97 + 11)), loop = name === 'sea', join = loop ? 2 * RATE : 0, size = (len * RATE | 0), n = size + join, L = new Float32Array(n), R = new Float32Array(n), bus = new Bus(wet ? new Room(2.2) : null, 1e9); let at = 0, wait = list.slice();
  return { step(k = 16384) {
    for (const stop = Math.min(n, at + k); at < stop;) { const m = Math.min(BLOCK, n - at); wait = wait.filter(([t, s, pan = 0]) => { const i = t * RATE | 0; if (i >= at + m) return true; bus.add(s, Math.max(0, i - at), pan, wet); return false; }); bus.block(L, R, at, m); at += m; }
    if (at < n) return null; let top = 0;
    for (const o of [L, R]) { if (loop) for (let i = 0; i < join; i++) { const x = i / join; o[i] = o[i] * Math.sqrt(x) + o[size + i] * Math.sqrt(1 - x); } else for (let i = 0, f = Math.min(size, RATE * .15 | 0); i < f; i++) o[size - 1 - i] *= i / f; for (let i = 0; i < size; i++) top = Math.max(top, Math.abs(o[i])); }
    const g = peak / top, out = (loop ? [L] : [L, R]).map(o => o.slice(0, size)); for (const o of out) for (let i = 0; i < size; i++) o[i] *= g; return out;
  } };
}
