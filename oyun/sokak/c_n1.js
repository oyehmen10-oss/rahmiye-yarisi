// Petrolün solundaki dar bina (n1 önde tek kat, n1c arkada iki kat), arkadaki alçak ev (n1b), petrol ofisi (ofis).
// Yön ve boy uydudan; ön/yan yüzler sokak görünümünden ölçüldü. Firma adı ve amblem yok.
import * as THREE from 'three';
import * as M from '../malzeme.js';
import { V } from '../geo.js';
import { kiremitDiz, mahyaDiz, olukluSac, KRM } from '../evler.js';
import { P, KP, BK, VT, SV, SVT, HB, yaziM } from '../yapi.js';
import { MT, PL } from '../ayrinti.js';
export const kimler = ['n1', 'n1c', 'n1b', 'ofis'];
const YB = [-.4147, .91], YO = [-.588, .809], YA = [-.485, .875];
const KREM = 0xe8d0a4, SIVA = 0xb9ada6, GRI = 0xaba49b, BEYAZ = 0xdedcd5, SACAK = 0x5a2f28, BETON = 0xa59b8b;
KRM.eskiKahve = { ad: 'eskiKahve', renk: [0x59443a, 0x634c40, 0x4f3c33, 0x6d574a], dag: .1, yosun: .5, bozuk: 1.3 };
const BY = () => M.plastik(BEYAZ, .45);
const yazi = (Y, t, x0, x1, y0, y1, z, zem, renk) => { const g = new THREE.PlaneGeometry(x1 - x0, y1 - y0); g.translate((x0 + x1) / 2, (y0 + y1) / 2, z); Y.geo(yaziM(t, zem, renk, (x1 - x0) / (y1 - y0)), g, { uv: 'koru' }); };
/** doğrama: çerçeve + dikmeler + yatay kayıt; içi verilen malzemeyle kaplı cam (folyolu vitrin) */
function folyo(Y, x0, x1, y0, y1, dik, o) { const m = BY(), g = .065, z = .05; const X = [x0, ...dik, x1]; if (o.alt) Y.kutu(m, x0, y0, 0, x1, y0 + o.alt, .035, { pah: .004 });
  for (let i = 0; i < X.length - 1; i++) { const c = o.renk[i] ?? o.renk.at(-1); Y.kutu(M.plastik(c, o.par ?? .32), X[i] + g / 2, y0 + (o.alt || 0), 0, X[i + 1] - g / 2, y1 - .03, .018, { pah: 0 }); }
  for (const x of X) Y.kutu(m, x - g / 2, y0, 0, x + g / 2, y1, z, { pah: .005 }); for (const y of [y0 + g / 2 + (o.alt || 0), y1 - g / 2, ...(o.kay || [])]) Y.kutu(m, x0, y - g / 2, 0, x1, y + g / 2, z - .004, { pah: .005 }); }
/** üç yanı akan, arkası yüksek bölüme dayanan kiremit çatı */
function dayaliCati(e, { x0, x1, zf, zr, H, eg, tur, sacak, renk }) { const Y = e.Y, W = x1 - x0, D = zf - zr, hy = W / 2, xm = (x0 + x1) / 2, ey = H + .16, a = Math.atan(eg), ca = Math.cos(a), sa = Math.sin(a), L = hy / ca, AH = M.ahsapBoya(0x6d4a38, { asinma: { oran: .2, alt: 0x9b9184 } });
  Y.kutu(SVT(), x0 + .05, H - .02, zr, x1 - .05, H + .13, zf - .05, { pah: .01, renk: sacak });
  const Q = [[xm, zf, 0, W, [[0, -.05], [W, -.05], [W / 2, L]], (u, v) => u > v * ca - .06 && u < W - v * ca + .06], [x1, (zf + zr) / 2, Math.PI / 2, D, [[0, -.05], [D, -.05], [D, L], [hy, L]], (u, v) => u > v * ca - .06], [x0, (zf + zr) / 2, -Math.PI / 2, D, [[0, -.05], [D, -.05], [D - hy, L], [0, L]], (u, v) => u < D - v * ca + .06]];
  Q.forEach(([x, z, ry, en, sek, sec], i) => { const m = new THREE.Matrix4().makeRotationY(ry).setPosition(x, 0, z).multiply(new THREE.Matrix4().makeBasis(V(1, 0, 0), V(0, sa, -ca), V(0, ca, sa)).setPosition(-en / 2, ey, 0)); kiremitDiz(Y, tur, m, en, L - .01, { tohum: 41 + i, sekil: sek, sec }); Y.matris(m, () => Y.it(0, 0, -.075, 0, () => Y.levha(AH, sek, .07, []))); });
  const ty = ey + hy * eg + .045; mahyaDiz(Y, tur, V(xm, ty, zr), V(xm, ty, zf - hy), V(0, 1, 0), { tohum: 5 }); for (const x of [x0, x1]) mahyaDiz(Y, tur, V(x, ey + .07, zf), V(xm, ty, zf - hy), V(0, 1, 0), { tohum: 7 + x });
  Y.it(0, 0, zr + .02, 0, () => Y.levha(SV(), [[x0 + .12, H + .1], [x1 - .12, H + .1], [xm, ty - .2]], .07, [], { renk: SIVA }));
  const F = M.plastik(renk, .5); Y.kutu(F, x0, H - .04, zf - .03, x1, H + .15, zf + .012, { pah: .004 }); for (const [p, q] of [[x0 - .012, x0 + .03], [x1 - .03, x1 + .012]]) Y.kutu(F, p, H - .04, zr, q, H + .15, zf, { pah: .004 });
  e.oluklar([[x0, zf + .07, x1, zf + .07], [x1 + .07, zf, x1 + .07, zr], [x0 - .07, zr, x0 - .07, zf]], ey - .03, renk, [], .5); }

export function evler(ev, R) { const { KY, KH, KZ, ANT, KABA, W2 } = R;
  // --- önde: tek katlı bölüm. Caddeye bakan yüz düz beyaz pano, sağ yan krem yalı kaplama ve mavi folyolu giriş, sağda geniş saçak
  const X0 = -3.25, X1 = 4.8, ZF = 3.05, EG = .37, HA = 3.7;
  ev('n1', 332.1, 111.6, 5.6, 5.1, YB, { on2: 1, avluI: 1, h: 3.3, sub: .4, renk: SIVA, yuzRenk: { sag: KREM }, siva: SV(), subRenk: BETON, dog: 0xe4e2da, oto: 0, kor: 1, gorHep: ['on', 'sag', 'sol'],
    cati: { t: 'yok', fy: (x, z) => HA + .18 + EG * Math.max(0, Math.min(x - X0, X1 - x, ZF - z)) }, on: [[]], sag: [[]], arka: [[]], sol: [[P(1.5, 1.42, 1.5, 1.62, { kn: 2, sv: 0, pr: false })]],
    ek: (e, Y) => { dayaliCati(e, { x0: X0, x1: X1, zf: ZF, zr: -2.55, H: HA, eg: EG, tur: KRM.eskiKahve, sacak: 0xe6e2d8, renk: SACAK });
      e.baca(-1.85, 1.5, .5, { r: .2, renk: 0x94604e, sapka: 0 }); { const y = e.catiY(-1.85, 1.5) + .57, K = M.metalM(0x3a3532, { puruz: .7 }); for (const a of [-1, 1]) for (const b of [-1, 1]) Y.kutu(K, -1.85 + a * .19 - .02, y, 1.5 + b * .19 - .02, -1.85 + a * .19 + .02, y + .16, 1.5 + b * .19 + .02, { pah: 0 }); Y.kutu(K, -2.17, y + .16, 1.18, -1.53, y + .3, 1.82, { pah: .03 }); } e.canak(2.35, 4.72, -2.0, .55, .52);
      // cephe panosu: beyaz levha, ince çerçeve, solmuş yazı ve kırmızı yay
      e.yuz('on', () => { const m = M.metalM(0xb1b2b0, { puruz: .55 }); Y.kutu(m, -2.86, .46, .02, 2.9, 3.62, .09, { pah: .008 }); for (const y of [.44, 3.6]) Y.kutu(M.galvaniz(), -2.88, y, .01, 2.92, y + .04, .105, { pah: 0 }); for (const x of [-2.88, -.98, .94, 2.89]) Y.kutu(M.metalM(x === -2.88 || x === 2.89 ? 0x9b9d9c : 0xa6a7a5, { puruz: .5 }), x, .46, .02, x + .012 + (x === -2.88 || x === 2.89 ? .02 : 0), 3.62, .096, { pah: 0 });
        for (const [k, c] of [[0, 0xb23a3c], [.035, 0xb23a3c], [.07, 0xc56a68]]) Y.boru(M.plastik(c, .5), Array.from({ length: 8 }, (_, i) => { const t = i / 7; return V(.78 + k + .62 * t * t, 2.62 + .98 * t, .088); }), .02, { egri: 1, seg: 6, n: 18 }); yazi(Y, 'AKARYAKIT', 1.5, 2.72, 3.27, 3.5, .0925, 0xb1b2b0, 0x55585b);
        for (const [x, w, h] of [[-2.5, .5, .22], [-1.4, .35, .14], [1.6, .6, .1]]) Y.kutu(SV(), x, .02, .02, x + w, .02 + h + .12, .034, { pah: 0, renk: 0x5d574e }); });
      // sol yan: altta sıvasız beton, üstte pencere, altında siyah levha, boru ve kablo
      e.yama('sol', -2.55, 2.55, 0, 1.0, BETON, { m: HB(), k: .032 }); e.yuz('sol', () => { Y.kutu(BY(), .82, 3.02, -.12, 2.18, 3.07, -.05, { pah: .004 }); Y.kutu(HB(), .72, 1.95, -.02, 2.28, 2.02, .07, { pah: .006, renk: 0x9d968a }); Y.kutu(M.plastik(0x24272a, .4), 1.28, 1.34, .03, 2.5, 1.88, .12, { pah: .012 }); for (const x of [1.45, 2.3]) Y.kutu(MT(), x - .03, 1.84, 0, x + .03, 1.93, .06, { pah: 0, renk: 0x3a3d40 });
        Y.boru(PL(), [V(-.1, 3.52, .06), V(2.46, 3.57, .06), V(2.46, 1.0, .06)], .028, { seg: 8, renk: 0x6b4a3e, don: .06 }); for (const x of [.2, 1.3, 2.2]) Y.kutu(MT(), x - .012, 3.47, 0, x + .012, 3.6, .1, { pah: 0, renk: 0x55585a }); Y.kutu(M.plastik(0x8a3a30, .7), .62, .12, .03, .67, .92, .036, { pah: 0 }); });
      // sol sundurma: oluklu sac, beyaz direkler, çapraz payandalar, beton zemin
      e.sundurma('sol', -6.1, .3, 2.72, 2.45, { renk: 0x86695c, dus: .32, direkRenk: 0xd9d5c9 }); e.yuz('sol', () => { const D = MT(), n = 2; for (let i = 0; i <= n; i++) { const x = -6.02 + 6.24 * i / n, z = 2.33; for (const s of i === 0 ? [1] : i === n ? [-1] : [-1, 1]) Y.cubuk(D, V(x, 1.85, z), V(x + s * .42, 2.36, z), .045, .045, { pah: 0, renk: 0xd9d5c9 }); Y.kutu(HB(), x - .13, -.05, z - .13, x + .13, .17, z + .13, { pah: .012, renk: 0x9d968a }); } Y.kutu(HB(), -6.3, -.1, .03, 1.5, .13, 2.62, { pah: .012, renk: 0xc4bbab }); });
      // sağ yan: yalı kaplama, köşe çıtaları, mavi folyolu üç göz, MESCİT levhası
      const G = [-1.38, .42, 1.76, 2.8]; (e.dl.sag ??= []).push([...G]); e.kaplama('sag', .42, 3.66, { renk: KREM, adim: .165, k: .03 });
      e.yuz('sag', () => { for (const [a, b] of [[-2.6, -2.5], [2.5, 2.6]]) Y.kutu(BY(), a, .4, -.01, b, 3.66, .045, { pah: .006 }); Y.kutu(BY(), -2.55, 3.58, 0, 2.55, 3.69, .05, { pah: .006 }); folyo(Y, -1.38, 1.38, .42, 2.8, [-.47, .43], { alt: .17, kay: [2.2], renk: [0x22509c, 0x22509c, 0x1f4a92] }); Y.kutu(BY(), 1.4, .42, 0, 1.76, 2.8, .04, { pah: .006 }); Y.kutu(M.plastik(0xe9e7df, .7), -.28, 1.72, .018, -.05, 2.02, .022, { pah: 0 }); Y.kutu(M.metalM(0xb9bcbe, { puruz: .3 }), .52, 1.32, .05, .56, 1.56, .1, { pah: .005 });
        Y.kutu(M.metalM(0x252c55, { puruz: .5 }), -2.45, 2.32, .02, -1.47, 2.8, .07, { pah: .006 }); yazi(Y, 'MESCİT', -2.4, -1.52, 2.4, 2.73, .073, 0x252c55, 0xd8653a); Y.kutu(M.plastik(0xc98a4c, .6), -2.45, 2.27, .02, -1.47, 2.32, .06, { pah: 0 }); Y.kutu(M.plastik(0xa89c80, .7), -1.86, 1.9, .03, -1.62, 2.16, .036, { pah: 0 }); });
      e.lamba('sag', 2.12, 2.75);
      // fayanslı iki basamaklı giriş sahanlığı (n1c'nin önüne uzanır)
      const S = 0xd2c4ae; Y.kutu(SVT(), 2.79, -.1, -3.5, 3.85, .4, 2.56, { pah: .012, renk: S }); Y.kutu(SVT(), 3.85, -.1, -3.5, 4.17, .2, 2.56, { pah: .012, renk: S }); for (let z = -3.2; z < 2.5; z += .33) for (const [a, b, y] of [[2.8, 3.84, .4], [3.86, 4.16, .2]]) Y.kutu(M.plastik(0x8f8373, .8), a, y, z, b, y + .002, z + .006, { pah: 0 }); for (const x of [3.13, 3.46]) Y.kutu(M.plastik(0x8f8373, .8), x, .4, -3.5, x + .006, .402, 2.55, { pah: 0 }); Y.kutu(M.bezM(0x4a4440), 2.95, .4, -1.35, 3.4, .415, -.5, { pah: .004 }); Y.engel(2.8, -3.5, 4.17, 2.56);
      Y.silindir(PL(), 3.9, HA - .06, -.2, .07, .07, .05, 14, { renk: 0xe9e4d2 }); } });
  // --- arkada: iki katlı bölüm
  ev('n1c', 335.12, 105, 5.55, 9.4, YB, { kat: 2, h: 3.05, sub: .4, renk: SIVA, yuzRenk: { sol: GRI, sag: KREM }, siva: SV(), subRenk: BETON, dog: 0xe4e2da, oto: 0, kor: 1, gorHep: ['sag'], cati: { t: 'kirma', tur: KZ, s: .35, eg: .36, sacak: 0xd9d4c8, oluk: SACAK, inis: 0 }, on: [[], []], sol: [[], []], arka: [[P(0, 1.1, 1.1, 1.1)], [P(-1.2, 1.2), P(1.2, 1.2)]],
    sag: [[], [P(-2.4, 3.0, 1.75, .9, { kn: 3, sv: 0, pr: false }), P(1.15, 2.6, 1.75, .9, { kn: 3, sv: 0, pr: false })]],
    ek: (e, Y) => { e.dl.sag.push([-4.55, .55, -.8, 2.88], [-.1, .55, 4.25, 2.88]); e.kaplama('sag', .4, 6.44, { renk: KREM, adim: .165, k: .03 }); e.yama('sol', -4.7, 4.7, 0, .95, BETON, { m: HB(), k: .032 });
      e.yuz('sag', () => { for (const [a, b] of [[-4.72, -4.62], [4.62, 4.74]]) Y.kutu(BY(), a, .4, -.01, b, 6.46, .045, { pah: .006 }); folyo(Y, -4.55, -.8, .55, 2.88, [-4.05, -2.45], { renk: [0x2c3338, 0x8d9294, 0x8d9294], par: .5 }); folyo(Y, -.1, 4.25, .55, 2.88, [.35, 2.3], { renk: [0x2c3338, 0x8d9294, 0x8d9294], par: .5 }); for (const x of [-3.5, 1.3]) for (let k = 0; k < 3; k++) Y.kutu(M.plastik(0x74797c, .6), x, 2.2 - k * .3, .018, x + .7 - k * .12, 2.34 - k * .3, .021, { pah: 0 });
        // arka uçta koyu bez afiş ve ince beyaz saçak
        Y.kutu(M.bezM(0x2b2e33), 2.86, 3.78, .03, 4.4, 6.1, .055, { pah: .004 }); for (const [y, a, b, c] of [[5.55, 3.0, 4.25, .22], [5.1, 3.0, 4.05, .1], [4.85, 3.0, 4.2, .1], [4.3, 3.2, 4.1, .16]]) Y.kutu(M.plastik(0x9da1a5, .7), a, y, .055, b, y + c, .058, { pah: 0 }); Y.kutu(SVT(), 2.75, 3.36, 0, 4.8, 3.48, .95, { pah: .012, renk: 0xdcd8cd }); });
      e.atik('sol', -4.35, 6.3, 0xa8a39a); e.atik('sol', 4.45, 6.3, 0x8f8a82); Y.it(0, 0, 0, 0, () => e.yuz('sol', () => Y.kutu(HB(), -4.7, 3.38, 0, 4.7, 3.42, .012, { pah: 0, renk: 0x8f897f }))); e.sundurma('arka', -2.7, 2.7, 3.2, .75, { renk: 0xd9dad6, dus: .15, ayak: 0 }); } });
  // --- arkadaki alçak, uzun kiremit çatılı ev; ağaçların ardında, ön yanı direkli açık bölme
  ev('n1b', 329.95, 81.25, 11.2, 13.2, YA, { h: 2.75, sub: .2, renk: 0x8d8579, siva: KABA(), dog: 0xc2beb2, avluI: 0, yakin: 0, cati: { t: 'besik', ek: 'x', tur: KH, s: .4, eg: .27, oluk: 0, kalkan: 0x8d8579 }, on: [[P(-4.15, 2.3, 1.5, .85, { kn: 2, sv: 0, pr: false }), P(-1.7, 2.3, 1.5, .85, { kn: 2, sv: 0, pr: false }), P(.75, 2.3, 1.5, .85, { kn: 2, sv: 0, pr: false }), KP(3.6, 1, 2.05, { renk: 0x6b5a48, sun: 0 })]], sag: [[P(-4), P(0), P(4)]], sol: [[P(-4), P(0), P(4)]], arka: [[KP(0, 1, 2.05, { renk: 0x6b5a48, sun: 0 }), P(-3), P(3)]],
    ek: (e) => { e.sundurma('arka', -5.6, 5.6, 2.72, 2.9, { renk: 0xd6d8d5, dus: .3, direkRenk: 0x8b8f90 }); e.baca(3, -1.5); } });
  // --- petrol ofisi: krem üç kat, ikili dar pencereler, solda üst üste iki kapalı balkon, altta vitrin ve lacivert bant
  const IKI = () => [...W2(-4.95, .5, 1.1), ...W2(-1.3, .5, 1.1), ...W2(2, .5, 1.1), ...W2(5.2, .5, 1.1)];
  ev('ofis', 369.9, 112.4, 14.2, 9.5, YO, { kat: 3, h: 3.1, sub: .15, renk: 0xe0d1b0, yuzRenk: { sol: 0xcec3ae, sag: 0xcec3ae, arka: 0xcec3ae }, siva: SVT(), dog: 0xdfdcd2, avluI: 0, gorHep: ['on', 'sol'], cati: { t: 'kirma', tur: KY, s: .55, eg: .32, sacak: 0xe6e2d8, oluk: 0xdedad0 },
    on: [[VT(-4.6, 2.3, 2.3, { dog: ANT }), VT(-1.9, 2.5, 2.3, { dog: ANT }), KP(.25, 1.2, 2.3, { cam: true, renk: ANT, sun: 0 }), VT(2.5, 2.7, 2.3, { dog: ANT }), VT(5.4, 2.6, 2.3, { dog: ANT })], IKI(), IKI()], sol: [[], [BK(-2.8, 1.5), ...W2(2.55, .45, 1.2)], [BK(-2.8, 1.5), ...W2(2.55, .45, 1.2)]], sag: [[P(2, 1.2)], [P(-2.4, 1.2), P(2, 1.2)], [P(-2.4, 1.2), P(2, 1.2)]],
    ek: (e, Y) => { e.yuz('on', () => { Y.kutu(MT(), -6.5, 2.62, -.02, 7.08, 3.2, .16, { pah: .012, renk: 0x232d5a }); yazi(Y, 'MARKET', -1.2, 1.6, 2.7, 3.12, .164, 0x232d5a, 0xe6e4de); Y.kutu(MT(), -7.08, 2.55, -.02, -6.5, 3.2, .14, { pah: .01, renk: 0xd6d3ca }); });
      // solda iki kat kapalı balkon: sıvalı etek, beyaz doğramalı cam kuşak
      e.yuz('sol', () => { const x0 = -4.6, x1 = -.95, d = 1.25, B = 0xcec3ae; for (const y of [3.12, 6.22]) { Y.kutu(SVT(), x0, y, -.02, x1, y + 1.02, d, { pah: .014, renk: B }); Y.kutu(M.plastik(0x39434a, .18), x0 + .09, y + 1.02, 0, x1 - .09, y + 2.4, d - .09, { pah: 0 }); Y.kutu(SVT(), x0, y + 2.4, -.02, x1, y + (y > 5 ? 3.16 : 3.1), d, { pah: .014, renk: B }); const w = BY(), n = 4; for (let i = 0; i <= n; i++) { const x = x0 + .04 + (x1 - x0 - .08) * i / n; Y.kutu(w, x - .035, y + 1.02, d - .09, x + .035, y + 2.4, d - .02, { pah: .004 }); } for (const x of [x0 + .02, x1 - .09]) for (const z of [0, .6]) Y.kutu(w, x, y + 1.02, z, x + .07, y + 2.4, z + .06, { pah: .004 });
          for (const h of [1.02, 1.95, 2.34]) { Y.kutu(w, x0 + .03, y + h, d - .085, x1 - .03, y + h + .06, d - .025, { pah: .004 }); for (const x of [x0 + .025, x1 - .085]) Y.kutu(w, x, y + h, 0, x + .06, y + h + .06, d - .03, { pah: .004 }); } Y.kutu(HB(), x0 - .04, y + 1.0, 0, x1 + .04, y + 1.045, d + .05, { pah: .006, renk: 0xd8d4ca }); } olukluSac(Y, M.metalM(0x93573f, { puruz: .5 }), x0 - .1, x1 + .1, d + .13, 9.4, .42, 9.445); });
      e.klima('sol', 3.5, 2.75); e.sundurma('on', -7, 6.9, 5.95, 1.85, { renk: 0xcfd0ca, dus: .25, ayak: 0 }); e.sundurma('arka', -6.4, 5.6, 2.95, 2.4, { renk: 0xb9a89d, dus: .3, direkRenk: 0x8b8f90 }); e.istif(-6.3, .5, 0, 'su', { n: 2, kat: 3 }); e.baca(2.6, 1.6, .6); e.baca(-3.4, -.6, .6); e.anten(-.6, 0); } });
}
export function alan({ AVLU, ALAN }) { // soldaki çakıl açıklık ve arkadaki evin beton girişi
  ALAN.push({ P: [[319.4, 106.6], [325.6, 110.2], [328.4, 105.2], [330.8, 99.6], [326.4, 97.6], [322.2, 100.4]], t: 1 }); AVLU.push({ P: [[321, 85], [323.7, 86.4], [320.4, 92.6], [317.9, 91.2]], tur: 'beton' });
}
