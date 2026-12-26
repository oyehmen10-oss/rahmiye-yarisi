// Süleymaniye'nin üstündeki dış merdivenli ev: iki kollu merdiven, taş duvarlı teras, bordo saçak, yanında yeşil çatılı kamelya; çıkmaz yol evin yanında biter.
// Ölçüler Mayıs 2026 sokak görünümünün beş noktasının kesişiminden. Ev ekseni: +z batı (yol), +x güney (cadde).
import * as THREE from 'three';
import * as M from '../malzeme.js';
import * as K from '../sokak.js';
import { V, rastgele } from '../geo.js';
import { YOL } from '../yol.js';
import { duvar, kiremitDiz, mahyaDiz, yon, KRM } from '../evler.js';
import { P, KP, LO, BK, SVT, HB, uzakPen, bahceDuvar } from '../yapi.js';
import { MT, PL, YP, AH, blokM, saksi, yaprakci, sandalye } from '../ayrinti.js';
export const kimler = ['k1'];
const EX = 81.5, EZ = 80.4, F = [-.9934, -.115], X = 5.2, Z = 5.6, SB = .4, KH_ = 2.7, H = SB + 2 * KH_, K1 = SB + KH_, S = YOL.suleymaniye, L = YOL.kuzey;
const BY = 0xe9ebec, GR_ = 0x9a988b, BO = 0x6b2229, KV = 0x5a2f29, AHS = 0x4a3228;
/** ev ekseninden dünyaya */
const c = (x, z) => [EX - F[1] * -x + F[0] * z, EZ - F[0] * x + F[1] * z];
const tas = () => M.tasM('patlat'), W = () => SVT();
export const agaclar = { cali: [[72.7, 72.5, 1.75], [71.6, 70.0, 1.45], [75.0, 71.6, 1.2]], meyve1: [[79.9, 96.8, .74], [85.9, 98.0, 1.2]], incir: [[76.1, 94.8, .98]] };
export const KAPALI = [[[65, 104], [66, 76], [75, 75], [101, 84], [101, 108]]];

export function alan({ AVLU, ALAN, nk }) {
  const d = 1.75; // yolun iki yanı düz bitmez: sağda direğe, solda ota kadar genişler
  AVLU.push({ P: [...[99.9, 97, 94, 91, 88, 84.7].map((z) => nk(L, [70.4, z], -d + .2)), c(5.2, Z + 2.52), c(6.2, Z + 2.33), c(8.75, Z + 2.0), c(9.15, Z + 1.7), [73.75, 96.8], [74.3, 99.6], nk(S, [75.4, 103.4], 2.4), nk(S, [72.2, 102.9], 2.4)], tur: 'parke' });
  AVLU.push({ P: [...[99.9, 97, 94, 91, 87.4].map((z) => nk(L, [70.4, z], d - .2)), [68.62, 87.8], [68.42, 89.6], [68.12, 91.5], [67.8, 93.5], [67.55, 95.4], [67.25, 97.1], [66.75, 98.45], [65.7, 99.25], [64.6, 99.25], [63.2, 99.2], [62.6, 100.1], [61.6, 100.75], nk(S, [60.6, 101.4], 2.4), nk(S, [64.4, 102.0], 2.4), nk(S, [68.2, 102.5], 2.4)], tur: 'parke' });
  AVLU.push({ P: [nk(L, [70.9, 84.6], -d + .15), nk(L, [71.4, 80], -d + .15), nk(L, [71.9, 75.6], -d + .15), c(-4.0, Z + 2.45), c(.62, Z + 2.45), c(.62, Z + 1.5), c(1.74, Z + 1.5), c(1.74, Z + 2.62), c(5.2, Z + 2.62)], tur: 'parke' });
  AVLU.push({ P: [c(X, Z - .6), c(X, Z + 2.52), c(6.2, Z + 2.33), c(8.75, Z + 2.0), c(8.75, Z - .6)], tur: 'betonY' }, { P: [[64.5, 98.9], [65.0, 98.3], [65.9, 98.2], [66.6, 98.55], [66.5, 99.1], [65.6, 99.35], [64.8, 99.3]], tur: 'betonY' }, { P: [[60.7, 99.0], [61.3, 98.45], [62.3, 98.5], [62.75, 99.3], [62.4, 100.05], [61.3, 100.3], [60.75, 99.9]], tur: 'betonY' });
  ALAN.push({ P: [[52.4, 101.2], [52.6, 97.2], [56.5, 96.9], [58.8, 97.9], [60.7, 98.8], [60.7, 100.6], [57, 101.6]], t: 1, g: .9 });
}

/** sivri saç şapkalı beton baca */
const baca = (e, x, z, h) => { const Y = e.Y, y = e.catiY(x, z), B = HB(), S_ = M.metalM(0x3b3a3a, { puruz: .6 }); Y.kutu(B, x - .26, y - .7, z - .26, x + .26, y + h - .28, z + .26, { pah: .012, renk: 0xbab5aa }); Y.kutu(B, x - .31, y + h - .28, z - .31, x + .31, y + h - .2, z + .31, { pah: .01, renk: 0x8f8a80 }); Y.kutu(B, x - .24, y + h - .2, z - .24, x + .24, y + h, z + .24, { pah: .01, renk: 0x6d6963 }); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) Y.cubuk(S_, V(x + a * .22, y + h, z + b * .22), V(x + a * .22, y + h + .16, z + b * .22), .03, .03, { pah: 0 }); for (const s of [1, -1]) Y.cubuk(S_, V(x + s * .4, y + h + .14, z), V(x, y + h + .42, z), .8, .02, { yan: V(0, 0, 1), pah: 0 }); };

export function evler(ev) { const KT = KRM.toprak;
  const sv = { sove: GR_, soveG: .15, soveK: .035 }, pn = { dog: 0xf4f4f1, kn: 2 };
  const yanKat = (y) => [P(-3.65, 1.35, 1.15, y, pn), P(1.4, 1.35, 1.15, y, pn)];
  ev('k1', EX, EZ, 2 * X, 2 * Z, F, { kat: 2, oto: 0, h: KH_, sub: SB, renk: BY, siva: W(), dog: 0xf4f4f1, ...sv, gorHep: ['on', 'sag', 'arka'], cati: { t: 'kirma', tur: KT, s: .65, eg: .36, sacak: 0xe2e0d9, oluk: KV, tahta: KV, inis: 0 },
    on: [[P(.1, .42, .36, 1.66, { kn: 1, dog: 0x5f6266, pr: 0 }), LO(1.5, .98, 2.1, { der: .42, kork: 0, renk: BY, ic: [KP(0, .92, 2.06, { renk: 0x3d2a22 })] })], [P(.1, .42, .42, 1.68, { kn: 1, dog: 0x5f6266, pr: 0 }), LO(1.5, .98, 2.15, { der: .42, kork: 0, renk: 0xb9b8b3, ic: [KP(0, .92, 2.1, { renk: 0x8a8985 })] })]],
    sag: [[P(-3.3, .95, 1.12, .72, pn), P(.3, 2.3, 1.92, .03, { dog: 0xf4f4f1, kn: 4, dz: 0 }), P(3.27, 1.4, 1.12, .72, pn)], [P(-3.3, .95, 1.15, .82, pn), LO(.3, 2.3, 2.02, { der: 1.45, kork: 'demir', demir: 0x4a4e50, kh: .85, renk: BY, ic: [BK(-.3, .9, 2.0, { dog: 0xf4f4f1 }), P(.65, .8, 1.1, .85, { dog: 0xf4f4f1, kn: 1 })] }), P(3.27, 1.4, 1.15, .82, pn)]],
    arka: [yanKat(.72), yanKat(.82)], sol: [[P(-2.6, 1.3), P(2.2, 1.3)], [P(-2.6, 1.3), P(2.2, 1.3)]],
    ek: (e) => { cephe(e); merdiven(e); teras(e); cikinti(e, KT); baca(e, 2.79, 1.3, 1.55); baca(e, -2.13, 2.46, 1.3); } });
}

function cephe(e) { const Y = e.Y, D = e.D;
  // yatay derzler, taş etek, köşe şeritleri
  for (let y = 1.16; y < H - .2; y += .62) e.kusak('hep', y, y + .016, 0xaeb2b4, { kes: 1, k: .004 }); for (const a of ['sag', 'arka', 'sol']) e.kusak(a, -.05, .62, 0xffffff, { m: tas(), k: .05, kes: 1 }); Y.kutu(tas(), -X - .05, -.05, Z - .02, -3.87, .62, Z + .05, { pah: .01 });
  for (const sx of [1, -1]) for (const sz of [1, -1]) { const a = sx * (X + .04), b = sx * (X - .36), p = sz * (Z + .04), q = sz * (Z - .27); Y.kutu(W(), Math.min(a, b), .62, Math.min(p, q), Math.max(a, b), H - .03, Math.max(p, q), { pah: .008, renk: GR_ }); }
  // locanın ve sürgülü kapının çerçevesi
  e.yuz('sag', () => { const x0 = .3 - 1.15, x1 = .3 + 1.15, y0 = K1 + .02, y1 = y0 + 2.02, g = .16; for (const [a, b, p, q] of [[x0 - g, y0 - .12, x1 + g, y0], [x0 - g, y1, x1 + g, y1 + g], [x0 - g, y0, x0, y1], [x1, y0, x1 + g, y1]]) Y.kutu(W(), a, b, -.02, p, q, .035, { pah: .006, renk: GR_ });
    // sayaç kutusu, doğal gaz kutusu, menfez, kamera
    D.kutu(PL(), -5.12, 1.4, 0, -4.84, 1.82, .16, { pah: .012, renk: 0xcfcdc6 }); D.kutu(PL(), -5.1, .12, .04, -4.72, .82, .27, { pah: .015, renk: 0xe3e1da }); Y.boru(PL(), [V(-4.98, .82, .12), V(-4.98, 1.4, .1)], .016, { seg: 6, renk: 0xd6a62a }); Y.boru(PL(), [V(-4.98, 1.82, .05), V(-4.98, 2.7, .05), V(-4.3, 2.7, .05)], .014, { seg: 6, renk: 0xd8d8d4 }); Y.silindir(PL(), 0, 0, 0, 0, 0, .001, 3); Y.it(-4.35, 4.95, .02, 0, () => Y.silindir(PL(), 0, 0, 0, .1, .1, .05, 16, { renk: 0x8d8c86 }), Math.PI / 2); D.kutu(PL(), -2.05, 4.98, 0, -1.93, 5.06, .22, { pah: .01, renk: 0xdadbd8 }); });
  e.camasir('sag', -.78, 1.38, K1 + .98, .1, { renk: [0x24262c, 0x2b2d33, 0xbd4a30, 0xe6e4de], boy: .9, tohum: 5 }); e.canakD('arka', -1.35, 2.95, .42); e.klima('arka', -2.3, 4.5); e.klima('arka', -2.3, 1.75);
  // saçağın koyu alın tahtası
  { const T = M.metalM(KV, { puruz: .6 }), a = X + .61, b = Z + .61, y0 = H - .015, y1 = H + .15; for (const s of [1, -1]) { Y.kutu(T, s > 0 ? a : -a - .02, y0, -b, s > 0 ? a + .02 : -a, y1, b, { pah: 0 }); Y.kutu(T, -a - .02, y0, s > 0 ? b : -b - .02, a + .02, y1, s > 0 ? b + .02 : -b, { pah: 0 }); } }
  // beyaz iniş boruları
  const I = (P_) => Y.boru(PL(), P_, .045, { seg: 9, don: .08, renk: 0xe9e9e5 }); I([V(X + .6, H + .06, Z - .45), V(X + .56, H - .14, Z - .45), V(X + .1, H - .62, Z - .45), V(X + .1, .1, Z - .45)]); I([V(-X + .12, H + .06, Z + .6), V(-X + .12, H - .14, Z + .56), V(-X + .12, H - .62, Z + .1), V(-X + .12, .1, Z + .1)]); I([V(X + .6, H + .06, -Z + .5), V(X + .56, H - .14, -Z + .5), V(X + .1, H - .62, -Z + .5), V(X + .1, .1, -Z + .5)]);
}

function merdiven(e) { const Y = e.Y; e.yuz('on', () => {
  const n = 9, rh = .172, tr = .28, bx = .2, yS = 1.55, mr = { renk: 0x8a6d57 }, bs = { pah: .006, renk: 0xc3b09a };
  const basamak = (x0, yn, y0, z0, z1, kal = 9) => { for (let i = 0; i < n; i++) { const a = x0 + yn * i * tr, b = a + yn * tr, y = y0 + (i + 1) * rh, p = Math.min(a, b), q = Math.max(a, b); Y.kutu(HB(), p, Math.max(-.1, y - kal), z0, q, y - .028, z1, { pah: 0, ...mr }); Y.kutu(HB(), p - (yn > 0 ? .025 : 0), y - .028, z0, q + (yn < 0 ? .025 : 0), y, z1, bs); } };
  basamak(bx, -1, 0, 1.45, 2.4); basamak(bx - n * tr, 1, yS, .02, 1.3, .42); const xs = bx - n * tr; // alt kol, üst kol
  Y.kutu(HB(), -3.74, 1.38, .02, xs + .02, yS, 2.4, bs); // ara sahanlık
  // dış duvar: altı taş, üstü beyaz, korkuluğu basamakla birlikte iner
  const dis = [[-3.87, -.1], [.32, -.1], [.32, 1.02], [xs + .12, 2.47], [-3.87, 2.47]]; Y.it(0, 0, 2.4, 0, () => Y.levha(W(), dis, .15, [], { renk: BY })); Y.kutu(tas(), -3.05, -.1, 2.5, .34, 1.0, 2.585, { pah: .008 }); Y.kutu(tas(), .3, -.1, 2.38, .36, 1.0, 2.585, { pah: .008 }); Y.kutu(W(), -3.87, -.1, 0, -3.72, 2.47, 2.5, { pah: .008, renk: BY });
  const kp = { pah: .008, renk: 0xf2f1ec }, eg = (p, q, z) => Y.cubuk(W(), V(p[0], p[1] + .02, z), V(q[0], q[1] + .02, z), .21, .05, { ...kp, yan: V(0, 0, 1) }); eg([.36, .995], [xs + .12, 2.47], 2.475); Y.kutu(W(), -3.9, 2.47, 2.37, xs + .14, 2.52, 2.58, kp); Y.kutu(W(), -3.9, 2.47, 0, -3.69, 2.52, 2.4, kp);
  // iki kol arasındaki duvar ve üst sahanlık
  const orta = [[xs, -.1], [bx + .02, -.1], [bx + .02, 2.9], [2.25, 2.9], [2.25, 3.96], [.12, 3.96], [xs, 2.5]]; Y.it(0, 0, 1.3, 0, () => Y.levha(W(), orta, .15, [], { renk: BY })); eg([xs - .03, 2.5], [.12, 3.96], 1.375); Y.kutu(W(), .1, 3.96, 1.27, 2.28, 4.01, 1.48, kp);
  Y.kutu(W(), 2.1, 2.9, 0, 2.25, 3.96, 1.31, { pah: .008, renk: BY }); Y.kutu(W(), 2.07, 3.96, 0, 2.28, 4.01, 1.28, kp); Y.kutu(HB(), bx - .02, 2.92, -.02, 2.12, K1 - .01, 1.32, bs);
  for (const y of [3.4]) { Y.kutu(MT(), -.8, y, 1.449, 2.252, y + .014, 1.455, { pah: 0, renk: 0xaeb2b4 }); Y.kutu(MT(), 2.249, y, 0, 2.255, y + .014, 1.455, { pah: 0, renk: 0xaeb2b4 }); } for (const y of [1.6, 2.1]) Y.kutu(MT(), -3.87, y, 2.549, Math.min(.3, .3 - (y - 1.03) * 1.738), y + .014, 2.555, { pah: 0, renk: 0xaeb2b4 });
  // merdiven altı: güneye bakan demirli pencere
  Y.it(bx + .022, 0, 0, Math.PI / 2, () => { duvar(Y, W(), -1.32, 0, -.1, 2.92, .12, [[-1.02, .95, -.3, 1.95]], { renk: BY }); uzakPen(Y, { x: -.66, y: .95, w: .72, h: 1.0, dog: M.dograma(0x3b3f42), kanat: 1 }); const B = { renk: 0xe4e4df, seg: 5 }; for (let k = 0; k < 3; k++) { const m = -.9 + k * .24, q = []; for (const [u, v] of [[0, 0], [.03, .14], [.09, .24], [.09, .72], [.03, .82], [0, .96]]) q.push([u, .97 + v]); for (const s of [1, -1]) Y.boru(PL(), q.map(([u, v]) => V(m + s * u, v, .045)), .008, B); } for (const y of [1.3, 1.6]) Y.cubuk(PL(), V(-1.02, y, .045), V(-.3, y, .045), .014, .01, { pah: 0, renk: 0xe4e4df }); for (const [a, b, p, q] of [[-1.04, .93, -.28, .96], [-1.04, 1.94, -.28, 1.97], [-1.04, .95, -1.01, 1.95], [-.31, .95, -.28, 1.95]]) Y.kutu(MT(), a, b, .03, p, q, .06, { pah: 0, renk: 0xe4e4df }); });
  // sahanlığın altındaki alçak kapı
  Y.kutu(MT(), -3.72, .02, 2.54, -3.12, 1.42, 2.575, { pah: .006, renk: 0xe8e8e4 }); Y.dort(M.karanlik(), V(-3.58, .98, 2.58), V(-3.24, .98, 2.58), V(-3.24, 1.32, 2.58), V(-3.58, 1.32, 2.58)); for (let x = -3.58; x <= -3.23; x += .085) Y.kutu(MT(), x - .006, .98, 2.58, x + .006, 1.32, 2.595, { pah: 0, renk: 0xd9d9d4 }); Y.kutu(MT(), -3.22, .66, 2.575, -3.18, .78, 2.62, { pah: .005, renk: 0x6a6d70 });
  // merdiven dibinde açık duran beyaz demir kapı
  for (const y of [.12, .5, .9]) Y.cubuk(MT(), V(.42, y, 2.44), V(1.02, y, 2.62), .025, .025, { pah: 0, renk: 0xe6e6e1 }); for (let i = 0; i <= 4; i++) Y.cubuk(MT(), V(.42 + i * .15, .1, 2.44 + i * .045), V(.42 + i * .15, .92, 2.44 + i * .045), .02, .02, { pah: 0, renk: 0xe6e6e1 });
  Y.engel(-3.9, 0, .36, 2.6); }); }

function teras(e) { const Y = e.Y, r = rastgele(81); e.yuz('on', () => {
  const D_ = 2.7, x0 = 1.72, k = .18; Y.kutu(HB(), .02, -.1, 0, X, .34, 1.46, { pah: .01, renk: 0xc9bda9 }); Y.kutu(HB(), x0, -.1, 1.44, X, .34, D_ - .02, { pah: .01, renk: 0xc9bda9 }); Y.kutu(HB(), .5, -.1, 1.45, x0, .17, 1.8, { pah: .012, renk: 0xc3b09a });
  Y.kutu(tas(), x0, -.1, D_ - k, X, .98, D_, { pah: .008 }); Y.kutu(tas(), X - k, -.1, 0, X + .002, .98, D_ - k + .01, { pah: .008 }); Y.kutu(tas(), x0 - .002, -.1, 1.9, x0 + k, .98, D_ - k + .01, { pah: .008 }); const kp = { pah: .01, renk: 0xf3f2ee }; Y.kutu(HB(), x0 - .04, .98, D_ - k - .04, X + .04, 1.03, D_ + .04, kp); Y.kutu(HB(), X - k - .04, .98, 0, X + .04, 1.03, D_ - k - .03, kp); Y.kutu(HB(), x0 - .04, .98, 1.86, x0 + k + .04, 1.03, D_ - k - .03, kp);
  // saçak: koyu üst yüz, bordo kenar, ahşap direkler
  const a = Math.atan(.72 / 3.1), ca = Math.cos(a), yU = 3.34, UST = M.metalM(0x4b3431, { puruz: .75 }), KN = M.metalM(BO, { puruz: .42 }), ALT = M.ahsapBoya(0x8a6a4c), T = M.ahsapBoya(0x77543a, { asinma: { oran: .1, alt: 0xa08a70 } }), ys = (z) => yU - z * Math.tan(a), xa = 0, xb = X + .06, xl = 2.27, zl = 1.47, dz = 3.1;
  Y.it(0, yU, 0, 0, () => { for (const [p, q, u, v] of [[xl, xb, 0, dz], [xa, xl + .01, zl, dz]]) { Y.kutu(UST, p, -.03, u / ca, q, 0, v / ca, { pah: 0 }); Y.kutu(ALT, p + .03, -.055, u / ca, q - .03, -.03, v / ca - .04, { pah: 0 }); } for (let z = .5; z < 3.1; z += .55) Y.kutu(UST, z > zl ? xa : xl, 0, z / ca, xb, .006, z / ca + .03, { pah: 0 });
    Y.kutu(KN, xb - .03, -.17, -.02, xb + .03, .025, dz / ca + .02, { pah: .006 }); Y.kutu(KN, xa - .03, -.17, zl, xa + .03, .025, dz / ca + .02, { pah: .006 }); Y.kutu(KN, xa - .03, -.17, dz / ca - .02, xb + .03, .02, dz / ca + .03, { pah: .006 }); }, a);
  Y.boru(PL(), [V(xa, ys(dz) - .07, dz + .11), V(xb, ys(dz) - .07, dz + .11)], .06, { seg: 10, renk: BO }); Y.kutu(KN, xl, yU - .03, -.01, xb, yU + .13, .03, { pah: .005 }); Y.kutu(KN, xa, ys(zl) - .03, 1.45, xl + .02, ys(zl) + .11, 1.485, { pah: .005 }); Y.it(xl, yU, 0, 0, () => Y.kutu(KN, -.02, 0, 0, .02, .12, zl / ca, { pah: .005 }), a);
  const zd = 2.61; Y.cubuk(T, V(.12, ys(zd) - .17, zd), V(xb - .06, ys(zd) - .17, zd), .11, .13, { pah: .008 }); for (const [x, y0] of [[X - .1, 1.03], [2.56, 1.03], [.2, 1.1]]) Y.kutu(T, x - .06, y0, zd - .06 - (x < 1 ? .12 : 0), x + .06, ys(zd) - .2, zd + .06 - (x < 1 ? .12 : 0), { pah: .01 }); for (const x of [xb - .1, 3.9, 2.56]) Y.cubuk(T, V(x, ys(.05) - .1, .05), V(x, ys(dz - .1) - .1, dz - .1), .06, .09, { pah: .004 }); Y.cubuk(T, V(.2, ys(1.5) - .1, 1.5), V(.2, ys(dz - .1) - .1, dz - .1), .06, .09, { pah: .004 });
  Y.boru(PL(), [V(.12, ys(dz) - .1, dz + .1), V(.12, ys(dz) - .3, dz + .08), V(.44, ys(dz) - .52, 2.72), V(.44, .08, 2.72)], .042, { seg: 9, don: .1, renk: 0xe9e9e5 });
  // duvar üstünde saksılar, terasta sandalye ve masa
  for (const [x, w] of [[4.55, .5], [3.9, .62], [2.95, .36]]) { Y.kutu(PL(), x - w / 2, 1.03, D_ - k + .0, x + w / 2, 1.17, D_ - .02, { pah: .012, renk: 0xa85a38 }); for (let i = 0; i < 3; i++) yaprakci(Y, x + (i - 1) * w * .3, 1.16, D_ - .1, .1, r.ar(.16, .3), 20, r, { yap: 1.3 }); }
  for (const [z, ci] of [[.55, 0], [.95, 1], [1.35, 1], [1.8, 0]]) { saksi(Y, X - .09, 1.03, z, r, { r: .12, h: .15, renk: 0xecebe6, n: 8, boy: .14 }); if (ci) for (let i = 0; i < 2; i++) yaprakci(Y, X - .1, 1.16, z + i * .16 - .08, .16, .3, 30, r, { renk: [0x9a2456, 0xb02a63, 0x7d1c46, 0x4f7a3a], yap: 1.3 }); for (const s of [-1, 1]) Y.cubuk(PL(), V(X - .09, 1.17, z + s * .1), V(X - .09, 1.55, z), .008, .008, { pah: 0, renk: 0xe6e6e2 }); }
  Y.kutu(AH(), 3.1, .34 + .68, .75, 4.2, .34 + .72, 1.4, { pah: .01, renk: 0x7a5a40 }); for (const [x, z] of [[3.18, .82], [4.12, .82], [3.18, 1.33], [4.12, 1.33]]) Y.kutu(AH(), x - .03, .34, z - .03, x + .03, .34 + .68, z + .03, { pah: .004, renk: 0x6b4d36 }); Y.it(0, .34, 0, 0, () => { sandalye(Y, 2.65, 1.05, 1.5, 0xd8cdb4); sandalye(Y, 4.62, 1.05, -1.6, 0xd8cdb4); });
  Y.kutu(M.metalM(0x2a55a0, { puruz: .35 }), X - .02, .78, D_ - .42, X + .012, .9, D_ - .22, { pah: .004 });
  for (const [x, z, R, h, rk] of [[.95, 3.0, .2, .32, 0x1f5a48], [1.95, 2.98, .19, .3, 0x1f5a48], [2.42, 2.98, .17, .28, 0xa8583c]]) saksi(Y, x, .02, z, r, { r: R, h, renk: rk, n: 34, boy: .34 });
  Y.engel(x0, 1.9, X, D_); Y.engel(X - k, 0, X, D_); Y.engel(0, 0, X, .1); }); }

/** üst sahanlığın üstüne çıkan çatı: kirişler, tavan, üç kiremit yüzü */
function cikinti(e, tur) { const Y = e.Y, s = .65, p = 1.4, xa = -.85, xb = 2.8, w = xb - xa, m = (xa + xb) / 2, eg = .36, ey = H + .16, z1 = Z + s + p, hy = w / 2, a = Math.atan(eg), ca = Math.cos(a), sa = Math.sin(a), Lk = hy / ca, z0 = Z + s, sc = 0xe2e0d9;
  e.yuz('on', () => { for (const x of [-.35, 1.87]) Y.kutu(W(), x, H - .5, -.05, x + .24, H - .02, 1.42, { pah: .008, renk: BY }); }); Y.kutu(W(), xa + .05, H - .02, z0 - .1, xb - .05, H + .13, z1 - .05, { pah: .01, renk: sc });
  { const T = M.metalM(KV, { puruz: .6 }), y0 = H - .015, y1 = H + .15; Y.kutu(T, xa + .02, y0, z1 - .05, xb - .02, y1, z1 - .03, { pah: 0 }); for (const [p, q] of [[xa + .03, xa + .05], [xb - .05, xb - .03]]) Y.kutu(T, p, y0, z0 - .02, q, y1, z1 - .04, { pah: 0 }); }
  const yz = (ox, oz, ry, en, sek, sec, toh) => { const mt = new THREE.Matrix4().makeRotationY(ry).setPosition(ox, 0, oz).multiply(new THREE.Matrix4().makeBasis(V(1, 0, 0), V(0, sa, -ca), V(0, ca, sa)).setPosition(0, ey, 0)); kiremitDiz(Y, tur, mt, en, Lk - .01, { tohum: toh, sekil: sek, sec }); };
  yz(xa, z1, 0, w, [[0, -.05], [w, -.05], [w / 2, Lk]], (u, v) => u > v * ca - .06 && u < w - v * ca + .06, 41);
  yz(xb, z1, Math.PI / 2, p + hy, [[0, -.05], [p, -.05], [p + hy, Lk], [hy, Lk]], (u, v) => u > v * ca - .06 && u < p + v * ca + .05, 42);
  yz(xa, z0 - hy, -Math.PI / 2, p + hy, [[hy, -.05], [hy + p, -.05], [p, Lk], [0, Lk]], (u, v) => u > hy - v * ca - .05 && u < hy + p - v * ca + .06, 43);
  const ty = ey + hy * eg + .045; mahyaDiz(Y, tur, V(m, ty, z0 - hy - .1), V(m, ty, z1 - hy), V(0, 1, 0), { tohum: 44 }); for (const x of [xa, xb]) mahyaDiz(Y, tur, V(x, ey + .07, z1), V(m, ty, z1 - hy), V(0, 1, 0), { tohum: 45 + x });
  e.oluklar([[xa, z1 + .06, xb, z1 + .06], [xb + .06, z1, xb + .06, z0 + .1], [xa - .06, z0 + .1, xa - .06, z1]], ey - .03, KV, [], s);
}

/** yeşil şıngıl çatılı, ahşap küçük kamelya */
function kamelya(Y, x, z, ry) { const T = M.ahsapBoya(AHS), PB = M.ahsapBoya(0xc79c84), SG = M.sivaM(0x5d7560, { kaba: 1.2 }), E = 1.27, P_ = .92, y0 = 2.02, yt = 2.6; Y.it(x, 0, z, ry, () => {
  for (const a of [-1, 1]) for (const b of [-1, 1]) { Y.kutu(T, a * P_ - .065, .02, b * P_ - .065, a * P_ + .065, y0 + .04, b * P_ + .065, { pah: .01 }); for (const [u, v] of [[-a, 0], [0, -b]]) Y.cubuk(T, V(a * P_, 1.6, b * P_), V(a * P_ + u * .42, y0, b * P_ + v * .42), .07, .07, { pah: .005 }); }
  for (const s of [-1, 1]) { Y.kutu(T, s * P_ - .05, y0, -E + .1, s * P_ + .05, y0 + .12, E - .1, { pah: .008, cev: 1 }); Y.kutu(T, -P_, y0 - .02, s * P_ - .05, P_, y0 + .1, s * P_ + .05, { pah: .008, cev: 1 }); }
  // çatı: mahyası z boyunca; dört sıra şıngıl
  const eg = Math.atan((yt - y0 - .06) / E); for (const s of [1, -1]) { Y.cubuk(T, V(s * E, y0 + .05, 0), V(0, yt - .01, 0), 2 * E - .06, .03, { yan: V(0, 0, 1), pah: 0 }); for (let i = 0; i < 6; i++) { const t0 = i / 6, t1 = (i + 1.12) / 6, q = (t) => V(s * (E + .03) * (1 - t), y0 + .07 + (yt - y0 - .05) * t + .012, 0); Y.cubuk(SG, q(t0), q(Math.min(1, t1)), 2 * E + .02, .016 + .001 * i, { yan: V(0, 0, 1), pah: 0, renk: i % 2 ? 0xf2f6ef : 0xffffff }); } for (const b of [-1, 1]) Y.cubuk(PB, V(s * (E + .02), y0 + .0, b * E), V(0, yt - .05, b * E), .19, .03, { yan: V(-s * Math.sin(eg), Math.cos(eg), 0), pah: .004 }); Y.kutu(PB, s * E - .015, y0 - .08, -E, s * E + .015, y0 + .08, E, { pah: .004, cev: 1 }); } Y.kutu(SG, -.09, yt - .0, -E - .01, .09, yt + .03, E + .01, { pah: .01 });
  // masa, iki bank, korkuluk
  Y.kutu(T, -.36, .7, -.66, .36, .75, .66, { pah: .01 }); for (const b of [-.42, .42]) { Y.kutu(T, -.3, .02, b - .04, -.22, .7, b + .04, { pah: .006 }); Y.kutu(T, .22, .02, b - .04, .3, .7, b + .04, { pah: .006 }); } for (const s of [-1, 1]) { Y.kutu(T, s * .68 - .16, .4, -.78, s * .68 + .16, .445, .78, { pah: .01 }); for (const b of [-.6, .6]) Y.kutu(T, s * .68 - .12, .02, b - .035, s * .68 + .12, .4, b + .035, { pah: .006 }); }
  for (const y of [.5, .88]) Y.kutu(T, P_ - .03, y, -P_, P_ + .03, y + .08, P_, { pah: .006, cev: 1 }); for (const y of [.5, .88]) Y.kutu(T, -P_, y, -P_ - .03, P_, y + .08, -P_ + .03, { pah: .006, cev: 1 }); Y.engel(-P_ - .07, -P_ - .07, P_ + .07, P_ + .07); }); }

export function cevre(bl, { cit }) {
  const Y = bl(74, 88), r = rastgele(52), a = yon(F[1], -F[0]) + Math.PI / 2; // evin yönü
  kamelya(Y, ...c(7.45, Z + .84), Math.atan2(F[0], F[1]));
  // kamelyanın yanında sarı bordür, yerde yatan beton direk ve altındaki taşlar
  { const A = c(6.2, Z + 2.28), B = c(8.75, Z + 1.95), n = 4, u = [(B[0] - A[0]) / n, (B[1] - A[1]) / n], l = Math.hypot(...u); for (let i = 0; i < n; i++) Y.it(A[0] + u[0] * i, 0, A[1] + u[1] * i, yon(u[0], u[1]) + r.n(.02), () => Y.kutu(HB(), .01, -.1, -.07, l - .01, .14, .07, { pah: .018, renk: i === 3 ? 0xe6e3da : 0xd8a436 })); }
  { const A = [73.75, 88.75], B = [74.5, 97.0], l = Math.hypot(B[0] - A[0], B[1] - A[1]), g = new THREE.CylinderGeometry(.175, .12, l, 16, 1); g.rotateX(Math.PI / 2); Y.it((A[0] + B[0]) / 2, .27, (A[1] + B[1]) / 2, Math.atan2(B[0] - A[0], B[1] - A[1]), () => { Y.it(0, 0, 0, 0, () => Y.geo(M.betonM(0xe6e0d4), g), .006); for (let z = -l / 2 + .5; z < l / 2; z += 1.75) Y.it(0, -.27, z, r.n(.15), () => Y.kutu(HB(), -.2, -.02, -.1, .2, .13, .1, { pah: .015, renk: r.sec([0xb8a28c, 0xa9a49a, 0xc0b8aa]) })); Y.engel(-.2, -l / 2, .2, l / 2); }); }
  cit([[75.45, 100.4], [74.75, 89.3]], .95, 1.35);
  // yolun bittiği yer: iki plastik koltuk, hortum, saksılar, çalı
  { const G = bl(72, 77); for (const [x, z, y] of [[71.45, 78.4, .5], [72.75, 78.3, -.35]]) Y.it(x, .035, z, y + Math.atan2(F[0], F[1]) + 1.6, () => sandalye(Y, 0, 0, 0, 0xd3c2a0)); for (const [x, z, k] of [[-4.3, 9.5, 0xa8583c], [-4.35, 9.0, 0x7d4030], [-4.2, 10.6, 0xa8583c], [-3.9, 8.45, 0x3f6f58]]) { const q = c(x, z); saksi(G, q[0], .03, q[1], r, { r: r.ar(.13, .18), renk: k, n: 40, boy: .45 }); } const h = [], q0 = c(-3.1, 8.6); for (let i = 0; i <= 46; i++) { const t = i / 46 * 17, R = .34 + .04 * Math.sin(i); h.push(V(q0[0] + .8 + Math.cos(t) * R, .05 + i * .001, q0[1] + 1.2 + Math.sin(t) * R)); } G.boru(PL(), h, .011, { egri: 1, seg: 5, n: 160, renk: 0x2f6fb0 }); }
  // direk ve sokak lambası, telleri eve
  { const D = bl(68, 82), x = 68.0, z = 81.6; K.ahsapDirek(D, x, z, .1); const G = M.galvaniz(); D.boru(G, [V(x, 6.1, z), V(x + .5, 6.42, z + .05), V(x + 1.0, 6.44, z + .1)], .025, { seg: 8, don: .15 }); D.it(x + 1.18, 6.42, z + .11, 0, () => { D.kutu(PL(), -.26, -.05, -.1, .26, .05, .1, { pah: .03, renk: 0xc9ccca }); D.kutu(PL(), -.16, -.07, -.075, .22, -.045, .075, { pah: .01, renk: 0xf2f0e2 }); }); const q = c(-.2, Z + 1.35); for (const [u, v] of [[6.95, 5.62], [6.6, 5.5]]) K.kablo(D, V(x, u, z), V(q[0], v, q[1]), .3, .009); }
  // iki direğin yanında kalmış eski ahşap çatkı, direkteki kutular
  { const D = bl(64, 98), T = M.tahtaM(0xa8967f); for (const [x, z, u, v, h] of [[64.0, 97.95, -.86, .30, 2.1], [68.0, 81.6, -.62, -.36, 1.6]]) { const l = Math.hypot(u, v), p = u / l, q = v / l; D.silindir(T, x + u, -.1, z + v, .05, .045, h + .12, 8); D.cubuk(T, V(x + u * 1.12, h, z + v * 1.12), V(x + p * .1, h - .05, z + q * .1), .07, .045, { pah: 0 }); D.cubuk(T, V(x + u * .55, h - .04, z + v * .55), V(x + p * .13, h - .95, z + q * .13), .06, .04, { pah: 0 }); } D.it(64.0, 0, 97.95, 0, () => { D.kutu(PL(), -.11, 1.5, .1, .11, 1.8, .22, { pah: .012, renk: 0x9fa4a2 }); D.kutu(PL(), -.09, 4.2, .08, .09, 4.5, .19, { pah: .012, renk: 0x9a9f9d }); const h = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * 15; h.push(V(-.02 + Math.cos(a) * .17, 2.35 + Math.sin(a) * .24, .14 + i * .0012)); } D.boru(PL(), h, .014, { egri: 1, seg: 5, n: 130, renk: 0x17181a }); D.boru(PL(), [V(.05, 1.8, .13), V(.05, 2.6, .12), V(.05, 4.2, .11)], .012, { seg: 5, renk: 0x17181a }); }); }
  { const G = bl(100, 75), w = [[90.6, 72.6], [97.2, 75.1], [103.4, 77.4], [108.4, 79.2]]; bahceDuvar(G, w, { h: 1.0, kal: .2, m: blokM(), renk: 0xd8d6d0, direk: 0 }); const T = M.metalM(0x5b4034, { puruz: .8 }), a = w[0], b = w[3], L_ = Math.hypot(b[0] - a[0], b[1] - a[1]), n = 9; for (let i = 0; i <= n; i++) { const k = (i + .15) / (n + .3); G.silindir(T, a[0] + (b[0] - a[0]) * k, .9, a[1] + (b[1] - a[1]) * k, .025, .025, 1.15, 7); } for (const y of [1.3, 1.65, 1.98]) G.cubuk(T, V(a[0] + .3, y, a[1] + .1), V(b[0] - .3, y, b[1] - .1), .008, .008, { pah: 0 }); }
  // bahçenin demir çatkısı: köşeli pas rengi direkler, üst kiriş, sarkan siyah hortum
  { const G = bl(90, 100), T = M.metalM(0x5d3830, { puruz: .8, asinma: { oran: .3, alt: 0x7d4c36 } }), w = [[80.9, 97.1], [84.4, 98.1], [91.3, 100.4], [97.8, 102.9]]; w.forEach(([x, z], i) => { G.it(x, 0, z, .3, () => G.kutu(T, -.065, -.1, -.065, .065, 2.12, .065, { pah: .006, cev: 1 })); G.engel(x - .08, z - .08, x + .08, z + .08); if (i) G.cubuk(T, V(w[i - 1][0], 2.06, w[i - 1][1]), V(x, 2.06, z), .1, .1, { pah: .006 }); }); const t = [[86.6, 97.6], [87.0, 93.2], [87.4, 88.6], [87.8, 84.2]]; t.forEach(([x, z]) => G.silindir(T, x, -.1, z, .025, .025, 1.75, 7)); for (let i = 1; i < 4; i++) { const p = V(t[i - 1][0], 1.05, t[i - 1][1]), q = V(t[i][0], 1.0, t[i][1]); K.kablo(G, p, q, .32, .018); K.kablo(G, p.clone().setY(1.55), q.clone().setY(1.55), .05, .004); } K.kablo(G, V(84.4, 1.7, 98.1), V(86.6, 1.05, 97.6), .25, .018); }
}
