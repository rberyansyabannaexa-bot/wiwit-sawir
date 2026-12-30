// semua suara disintesis langsung di browser, tanpa file audio
let ctx: AudioContext | undefined, master: GainNode, timer: number | undefined;

function nada(f: number, kapan = 0, lama = 0.5, vol = 0.2, jenis: OscillatorType = "sine") {
  if (!ctx) return;
  const t = ctx.currentTime + kapan, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = jenis; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + lama);
  o.connect(g).connect(master); o.start(t); o.stop(t + lama);
}
export function siapkan() {
  if (!ctx) { ctx = new AudioContext(); master = ctx.createGain(); master.connect(ctx.destination); }
  ctx.resume();
}
export const bisu = (b: boolean) => { if (master) master.gain.value = b ? 0 : 1; };
export const ketuk = (n: number) => { nada(220 * n, 0, 0.18, 0.3, "triangle"); nada(330 * n, 0.07, 0.2, 0.2, "triangle"); };
export const meriah = () => [523, 659, 784, 1047, 1319].forEach((f, i) => nada(f, i * 0.09, 0.9, 0.18, "triangle"));
export const letup = () => [1568, 2093, 2637].forEach((f, i) => nada(f, i * 0.04, 0.35, 0.07));

// melodi kotak musik buatan sendiri
const LAGU = [523, 659, 784, 659, 880, 784, 659, 587, 523, 587, 659, 784, 587, 0, 523, 0];
export function musik() {
  clearInterval(timer);
  let i = 0;
  timer = window.setInterval(() => {
    const f = LAGU[i % LAGU.length];
    if (f) { nada(f, 0, 1.3, 0.07); nada(f * 2, 0, 0.6, 0.02); }
    if (i % 4 === 0) nada(f ? f / 4 : 147, 0, 1.6, 0.06);
    i++;
  }, 420);
}
export const stop = () => clearInterval(timer);
