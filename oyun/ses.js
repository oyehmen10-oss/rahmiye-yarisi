// Oyunun sesleri. Çarpma ve köy sesi hazır kayıt (ses/); motor, nitro, lastik ve yol sesi arac/ses_yap.py ile bu oyun için üretildi (ses/kart/).
const YER = '/ses/'; let ac = null, ana = null, B = {}, MT = [], ortam = null, D = {}, son = 0, onceki = 0, sesK = 1, sonT = 0;
const SEV = [0, .45, 1], DEVIR = [2000, 3300, 5000, 7200, 9800, 12600], ROL = 2100, VK = 456; // VK: m/s başına devir (21,5 m/s = 9800)
const sik = (v, a, b) => Math.max(a, Math.min(b, v));
const yukle = async (ad) => { try { const r = await fetch(YER + ad); if (!r.ok) return null; return await ac.decodeAudioData(await r.arrayBuffer()); } catch { return null; } };
export function sesAyar(k) { sesK = SEV[k] ?? 1; if (ana) ana.gain.setTargetAtTime(sesK, ac.currentTime, .08); }
/** ilk tıklamada bir kez çağrılır (tarayıcı daha önce ses çaldırmaz) */
export async function sesBasla() {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
  ac = new (window.AudioContext || window.webkitAudioContext)(); ana = ac.createGain(); ana.gain.value = sesK; const lim = ac.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 6; ana.connect(lim); lim.connect(ac.destination);
  const L = await Promise.all([...[0, 1, 2, 3, 4].flatMap((i) => ['yumusak' + i + '.ogg', 'plaka' + i + '.ogg']), 'koy.mp3', ...DEVIR.flatMap((_, i) => [`kart/motor${i}g.wav`, `kart/motor${i}k.wav`]), ...['nitro', 'nitro_ac', 'nitro_kapan', 'lastik', 'yol', 'cim'].map((a) => `kart/${a}.wav`)].map(async (a) => [a, await yukle(a)])); for (const [a, b] of L) if (b) B[a] = b;
  if (B['koy.mp3']) { ortam = dongu(B['koy.mp3'], 0); ortam.g.gain.setTargetAtTime(.22, ac.currentTime, 1.5); }
  for (const a of ['yol', 'cim', 'lastik']) if (B[`kart/${a}.wav`]) D[a] = dongu(B[`kart/${a}.wav`], 0);
  if (B['kart/motor0g.wav']) MT = [new Motor(1), new Motor(.955)];
}
addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });
function dongu(b, v, hedef = ana) { const s = ac.createBufferSource(); s.buffer = b; s.loop = true; const g = ac.createGain(); g.gain.value = v; s.connect(g); g.connect(hedef); s.start(0, Math.random() * b.duration); return { s, g }; }
function cal(ad, v, hiz, hedef = ana) { const b = B[ad]; if (!b) return; const s = ac.createBufferSource(); s.buffer = b; s.playbackRate.value = hiz; const g = ac.createGain(); g.gain.value = v; s.connect(g); g.connect(hedef); s.start(); }
/** bir gokartın motoru: devir katmanları (gazlı ve gaz kesik) birbirine karışarak akar */
class Motor {
  constructor(ton) { this.ton = ton; this.rpm = ROL; this.yuk = 0; this.nit = 0; this.pan = ac.createStereoPanner(); this.suz = ac.createBiquadFilter(); this.suz.type = 'lowpass'; this.suz.frequency.value = 16000; this.cik = ac.createGain(); this.cik.gain.value = 0; this.suz.connect(this.cik); this.cik.connect(this.pan); this.pan.connect(ana); this.K = DEVIR.map((_, i) => ['g', 'k'].map((y) => ({ ...dongu(B[`kart/motor${i}${y}.wav`], 0, this.suz), w: 0 }))); this.N = B['kart/nitro.wav'] ? dongu(B['kart/nitro.wav'], 0, this.suz) : null; }
  /** devir hedefi: hız tekerden gelir; kalkışta kavrama kayar, motor önden bağırır */
  devir(a, dt) { const v = Math.abs(a.hiz), gz = a.bosta || a.g.gaz, vk = v * VK, kav = ROL + gz * (a.bosta ? 6200 : 3500), h = Math.max(vk, kav); this.rpm += (h - this.rpm) * (1 - Math.exp(-dt / (h > this.rpm ? .11 : .20))); this.yuk += ((gz > .1 ? .35 + .65 * gz : 0) - this.yuk) * (1 - Math.exp(-dt / .06)); }
  sustur(t) { this.cik.gain.setTargetAtTime(0, t, .06); this.nit = 0; }
  yaz(a, t, dt, ses, yan, dop, parlak) { this.devir(a, dt); const r = sik(this.rpm, 1500, 14500), i1 = DEVIR.findIndex((q) => q > r), i = i1 < 0 ? DEVIR.length - 2 : Math.max(0, i1 - 1), f = sik(Math.log(r / DEVIR[i]) / Math.log(DEVIR[i + 1] / DEVIR[i]), 0, 1), y = this.yuk; const sars = 1 + (a.zemin.sar || 0) * Math.min(1, Math.abs(a.hiz) / 9) * .012 * Math.sin(t * 47);
    this.K.forEach((c, j) => { const w = j === i ? Math.cos(f * 1.5708) : j === i + 1 ? Math.sin(f * 1.5708) : 0; c.forEach((q, k) => { const g = w * (k ? Math.cos(y * 1.5708) * .75 : Math.sin(y * 1.5708)); if (g > 0 || q.w > 0) { q.g.gain.setTargetAtTime(g, t, .03); q.w = g; } if (w) q.s.playbackRate.setTargetAtTime(r / DEVIR[j] * this.ton * dop * sars, t, .025); }); });
    this.cik.gain.setTargetAtTime(ses * (.62 + .38 * sik((r - ROL) / 7000, 0, 1)), t, .05); this.pan.pan.setTargetAtTime(yan, t, .08); this.suz.frequency.setTargetAtTime(parlak, t, .1);
    if (a.nitAc && !this.nit) cal('kart/nitro_ac.wav', 1.05, .97 + Math.random() * .06, this.suz); if (!a.nitAc && this.nit && t - this.nitT > .25) cal('kart/nitro_kapan.wav', .9, .95 + Math.random() * .1, this.suz); if (a.nitAc && !this.nit) this.nitT = t; this.nit = a.nitAc; if (this.N) { this.N.g.gain.setTargetAtTime(1.0 * a.nitE, t, .05); this.N.s.playbackRate.setTargetAtTime((.92 + .16 * a.nitE) * dop, t, .08); } }
}
/** her karede: A oyuncu, C rakip (yoksa null), yuru: oyun akıyor mu */
export function sesKare(A, C, yuru) {
  if (!ac || ac.state !== 'running') return; const t = ac.currentTime, dt = sik(t - sonT, .001, .1); sonT = t;
  if (yuru && A.carpma > .9 && A.carpma > onceki * 1.25 && t - son > .16) { son = t; const g = Math.min(1, (A.carpma - .5) / 8), i = Math.random() * 5 | 0; cal('yumusak' + i + '.ogg', .25 + .75 * g, .92 + Math.random() * .16); if (g > .12) cal('plaka' + (Math.random() * 5 | 0) + '.ogg', .10 + .45 * g, .80 + Math.random() * .15); } onceki = A.carpma;
  MT.forEach((m, i) => { const a = i ? C : A; if (!a || !yuru) { m.sustur(t); return; } if (!i) { m.yaz(a, t, dt, .50, 0, 1, 15000); return; }
    const dx = a.x - A.x, dz = a.z - A.z, d = Math.hypot(dx, dz) || .01, yk = ((a.vx - A.vx) * dx + (a.vz - A.vz) * dz) / d; m.yaz(a, t, dt, .62 / (1 + d * d / 90), sik((dx * -Math.cos(A.yon) + dz * Math.sin(A.yon)) / 10, -.8, .8), 343 / (343 + sik(yk, -60, 60)), 15000 / (1 + d / 22)); });
  const y = (a, g, h) => { const q = D[a]; if (!q) return; q.g.gain.setTargetAtTime(yuru ? g : 0, t, .07); if (h) q.s.playbackRate.setTargetAtTime(h, t, .1); };
  const v = Math.abs(A.hiz), yum = A.zemin.ad === 'cim' || A.zemin.ad === 'toprak', kay = yum || v < 2.5 ? 0 : sik((Math.abs(A.yanal || 0) - 1.1) / 3.4, 0, 1) + (A.g.fren > .6 && v > 7 ? .30 : 0) + (A.g.el && v > 3 ? .30 : 0);
  y('yol', .55 * Math.min(1.5, (v / 21) ** 1.6) * (yum ? .5 : 1), .72 + v / 46); y('cim', yum ? .75 * Math.min(1, v / 9) : 0, .8 + v / 40); y('lastik', .42 * Math.min(1, kay), .90 + .16 * Math.min(1, kay) + v * .002);
}
/** deneme için: o anki devir ve katman boyları */
export const sesDurum = () => ({ ac, MT, D, ana });
