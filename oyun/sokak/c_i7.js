import * as M from '../malzeme.js';
import { V } from '../geo.js';
import { KRM } from '../evler.js';
import { P, KP, SVT, bahceDuvar, bahceKapi } from '../yapi.js';
import { AH, blokM } from '../ayrinti.js';
export const kimler = ['i7'];
const BORDO = 0x5c2422, AHS = 0x6b3426, BET = 0xb3ab9f, KREM = 0xd9caa0;
const C = [166.5, 48.84], F = [.6428, -.766];
/** ev ekseninden dünyaya */
const dun = (x, z) => [C[0] + F[1] * x + F[0] * z, C[1] - F[0] * x + F[1] * z];
export function evler(ev, R) { const { KH, ANT } = R, KIR = KRM.i7kahve = { ...KH, ad: 'i7kahve', renk: [0x573833, 0x5f3e38, 0x4d312e, 0x68453e] };
  // sıvasız bims, beton karkası görünen, kalkanı caddeye bakan dar ve derin ev
  ev('i7', C[0], C[1], 9.6, 13.4, F, { on2: 1, avluI: 0, kat: 2, h: 3.2, sub: .6, siva: blokM(), renk: 0xf0e2da, dog: ANT, subRenk: 0xb9b4a8, gorHep: ['on', 'sag'],
    cati: { t: 'besik', ek: 'z', tur: KIR, s: .6, sz: .5, eg: .48, kalkan: 0xf0e2da, kalkanPen: [[0, 1.02, 1.45, 1.12]], ahsap: 0x6e4034, oluk: 0 },
    on: [[P(-2.5, 1.3, 1.25, .95, { pr: false }), KP(-.1, 1, 2.1, { renk: 0x4a2c22, sun: 0 }), P(1.95, 1.5, 1.25, .95, { pr: false })], [P(-2.98, 1.45, 1.4, 1.25, { sv: 0, kn: 2, pr: false }), P(2.24, 1.5, 1.4, 1.25, { sv: 0, kn: 2, pr: false })]],
    sag: [[P(-1.5, 1, 1), P(3.2, 1.1, 1.1)], [P(-3.4, .7, 1.1, 1.4, { sv: 0 }), P(.2, 1.3, 1.35, 1.2, { sv: 0 }), P(4.2, 1.2, 1.35, 1.2, { sv: 0 })]],
    sol: [[KP(-2.6, 1, 2.1, { renk: 0x4a2c22 }), P(1.6, 1.3)], [P(-4, 1.3, 1.35, 1.2, { sv: 0 }), P(.2, 1.3, 1.35, 1.2, { sv: 0 }), P(4, .8, 1, 1.5, { sv: 0 })]],
    ek: (e) => { const Y = e.Y, H = e.H, B = M.sivaM(0xffffff, { kaba: .7, kir: { boy: .7, guc: .5, akis: .4, makro: .16 } }), q = { pah: .008, renk: BET };
      // --- beton karkas
      const kol = (ad, L) => e.yuz(ad, () => { for (const [x, en, y0, y1] of L) Y.kutu(B, x - en / 2, y0, -.05, x + en / 2, y1, .034, q); });
      const hat = (ad) => e.yuz(ad, (L) => { Y.kutu(B, -L / 2 - .03, H - .47, -.05, L / 2 + .03, H + .02, .03, q); Y.kutu(B, -L / 2 - .03, 3.42, -.05, L / 2 + .03, 3.86, .03, q); });
      for (const a of ['on', 'sag', 'sol', 'arka']) hat(a);
      kol('on', [[-4.65, .36, 3.8, H - .4], [.1, .62, 3.8, H - .4], [4.5, .66, 3.8, H - .4]]); kol('sag', [[-6.4, .6, .6, H - .4], [-2.2, .5, .6, H - .4], [2, .5, .6, H - .4], [6.4, .6, .6, H - .4]]); kol('sol', [[-6.4, .6, .6, H - .4], [-1.2, .5, .6, H - .4], [2.6, .5, .6, H - .4], [6.4, .6, .6, H - .4]]); kol('arka', [[-4.5, .6, .6, H - .4], [0, .5, .6, H - .4], [4.5, .6, .6, H - .4]]);
      // kalkanda ince beton dikmeler, uçları bordo mertek
      const eg = .48, tp = H + .04 + 5.4 * eg, ust = (x) => tp - Math.abs(x) * eg - .1; e.yuz('on', () => { for (const x of [-3.2, -1.75, 1.75, 3.2]) { Y.kutu(B, x - .06, H, -.05, x + .06, ust(x) - .02, .02, { pah: 0, renk: 0xa79f94 }); Y.kutu(AH(), x - .055, ust(x) - .5, 0, x + .055, ust(x) - .04, .06, { pah: .006, renk: 0x7a3a2a }); Y.kutu(AH(), x - .055, ust(x) - .17, 0, x + .055, ust(x) - .04, .46, { pah: .006, renk: 0x7a3a2a }); } Y.kutu(AH(), -.07, tp - .42, 0, .07, tp - .14, .46, { pah: .006, renk: 0x7a3a2a }); });
      // saçak altı kaplama tahtası
      for (const s of [1, -1]) { const g = (x) => tp - .124 - x * eg; for (const z of [6.96, -6.96]) Y.cubuk(AH(), V(s * 5.4, g(5.4), z), V(0, g(0), z), .52, .02, { pah: 0, yan: V(0, 0, 1), renk: 0x6a382c }); Y.cubuk(AH(), V(s * 5.12, g(5.12), 6.72), V(s * 5.12, g(5.12), -6.72), .6, .02, { pah: 0, yan: V(s * .9015, -.4327, 0), renk: 0x6a382c }); }
      // geniş bordo alınlar: eğik kenarlar + yan saçak + beyaz oluk dirsekleri
      const S = M.metalM(BORDO, { puruz: .5, metal: .1 }), n = Math.atan(eg); for (const s of [1, -1]) { for (const z of [7.24, -7.24]) Y.cubuk(S, V(s * 5.46, H - .03, z), V(0, tp - .01, z), .25, .035, { yan: V(s * Math.sin(n), Math.cos(n), 0) }); Y.cubuk(S, V(s * 5.44, H - .02, 7.24), V(s * 5.44, H - .02, -7.24), .17, .03, { yan: V(0, 1, 0) });
        Y.boru(M.plastik(0xe6e3da, .5), [V(s * 5.4, H - .12, 6.9), V(s * 5.36, H - .3, 6.86), V(s * 4.92, H - .42, 6.45), V(s * 4.9, H - .6, 6.4), V(s * 4.9, .1, 6.4)], .045, { seg: 8, don: .08 }); }
      // --- çatı odaları (iki yanda, düz sac örtülü)
      const D = { tip: 'duz', m: blokM(), renk: 0xf0e2da, dog: ANT, catiRenk: 0x4e2b28, s: .38 }, oda = (x, z, w, h, pw) => { const ry = Math.sign(x) * Math.PI / 2, y1 = e.catiY(x, z) + h, X = w / 2 + D.s, L = (h + .1) / eg + .1, dy = .06 * (L + D.s); e.catiPen(x, z, { ...D, ry, w, h, pw, ph: .75 }); e.yer(x, 0, z, ry, () => { Y.kutu(S, -X - .03, y1 - .12, D.s - .01, X + .03, y1 + .11, D.s + .025, { pah: .006 }); Y.it(0, y1, D.s, 0, () => Y.kutu(AH(), -X + .01, -.075, -L - .2, X - .01, -.052, -.02, { pah: 0, renk: 0x6a382c }), -.06); for (const k of [-1, 1]) { Y.cubuk(S, V(k * (X + .015), y1 - .005, D.s), V(k * (X + .015), y1 - .005 - dy, -L), .23, .03, { yan: V(0, 1, 0) }); Y.kutu(B, k * (w / 2 - .12) - .12, y1 - h - .3, -.05, k * (w / 2 - .12) + .12, y1 - .02, .022, q); } }); };
      oda(4.4, 1.9, 3.6, 1.45, .8); oda(4.4, -3.1, 3.2, 1.15, .8); oda(-4.4, 1.2, 4.3, 1.35, 1.2);
      // --- zemin: krem sıva, yanda pembemsi sıva
      e.yama('on', -4.8, 4.8, .6, 3.44, KREM, { m: SVT() }); e.yama('sag', -6.7, 6.7, .6, 3.44, 0xb99c98); e.klima('on', -1.25, 2.55);
      // --- ahşap veranda, bordo eğik sac örtü
      e.sundurma('on', -5.5, 2.95, 3.92, 1.38, { renk: 0x6e342c, dus: .34, direkRenk: AHS, ayak: 0 }); const T = AH(), z0 = 6.7, zz = z0 + 1.22; Y.kutu(B, -4.8, -.1, z0 - .02, 2.95, .45, z0 + 1.32, { pah: .012, renk: 0xcfc8b8 });
      for (const x of [-5.2, -3.1, -1.1, .8, 2.45]) { const y0 = x < -4.8 ? -.05 : .45; Y.kutu(T, x - .065, y0, zz - .065, x + .065, 3.56, zz + .065, { pah: .008, renk: AHS }); for (const s of [-1, 1]) if (x + s * .45 > -5.45 && x + s * .45 < 2.9) Y.cubuk(T, V(x, 3.05, zz), V(x + s * .42, 3.47, zz), .07, .07, { pah: .006, renk: AHS }); } Y.kutu(T, -5.45, 3.46, zz - .05, 2.9, 3.58, zz + .05, { pah: .008, renk: AHS }); for (let x = -5.3; x < 2.8; x += .82) Y.cubuk(T, V(x, 3.80, z0 + .02), V(x, 3.51, z0 + 1.3), .06, .08, { pah: 0, renk: AHS });
      Y.kutu(S, -5.52, 3.5, z0 + 1.38, 2.97, 3.66, z0 + 1.41, { pah: .006 }); for (const x of [-4.2, -2.2]) { Y.kutu(T, x - .95, 1.25, zz - .03, x + .95, 1.32, zz + .03, { pah: .006, renk: AHS }); for (let i = -4; i <= 4; i++) Y.kutu(T, x + i * .2 - .02, .45 - (x < -4 && x + i * .2 < -4.8 ? .4 : 0), zz - .02, x + i * .2 + .02, 1.26, zz + .02, { pah: 0, renk: AHS }); }
      // --- sağdaki krem ek: dar yanı beyaz, üstü koyu düz örtü
      e.oda({ x0: 2.98, x1: 4.76, z0: 6.55, z1: 7.68, m: SVT(), renk: KREM, sag: [P(0, .45, .9, 1.9, { sv: 0, kn: 1 })] }, 0, 3.86); e.yer(4.76, 0, 7.13, Math.PI / 2, () => { for (const [a, b, c, d] of [[-.55, -.24, 0, 3.8], [.24, .42, 0, 3.8], [-.24, .24, 0, 1.88], [-.24, .24, 2.82, 3.8]]) Y.kutu(SVT(), a, c, -.01, b, d, .012, { pah: 0, renk: 0xe9e8e4 }); });
      Y.it(0, 0, 0, 0, () => { const K = M.metalM(0x3a302c, { puruz: .7, metal: .05 }); Y.kutu(K, 2.72, 3.86, 6.68, 5.35, 3.97, 7.9, { pah: .012 }); Y.kutu(K, 2.72, 3.8, 7.86, 5.35, 3.99, 7.92, { pah: .008 }); });
      e.saksilar?.('on', -4.4, -1.6, .45, 1.05, 3);
      // arkadaki alçak açık gri örtü (uydudan)
      e.sundurma('arka', -4.4, 3.2, 3.1, 1.5, { renk: 0xb4b8b6, dus: .3 }); } });
}
/** önde parke, evle market arasında taşlı araç yolu, arkada beton avlu */
export function alan({ AVLU, ALAN, YOL, boyunca }) { const I = YOL.izmit, q = (a) => [179.4 + .83 * a, 36 + .557 * a], [sx, sz] = dun(-5, 6.6), [ax, az] = dun(-5, -6.8);
  AVLU.push({ P: [...boyunca(I, q(2.4), q(11), -8.7, 4), [181.2, 52.6], [sx + 2.2, sz + 1.6], [sx + .1, sz]], tur: 'parke' });
  ALAN.push({ P: [[sx + .1, sz], [sx + 2.2, sz + 1.6], [180, 52.6], [174.6, 60.6], [166.2, 59.4], [ax, az]], t: 1 }); }
/** taş duvarın sol ucu: üstünde tel örgü, evin sol köşesine dönen tel ve kapı */
export function cevre(bl, { boyunca, nk, YOL }) { const I = YOL.izmit, q = (a) => [179.4 + .83 * a, 36 + .557 * a], TS = { h: .85, kal: .3, m: M.tasM('moloz') }, D = 0x3b4a48, Y = bl(178, 44);
  bahceDuvar(Y, boyunca(I, q(-.12), q(2.2), -9.4, 6), { ...TS, ust: 'tel', uh: 1.6, demir: D }); bahceDuvar(Y, boyunca(I, q(2.2), q(3.9), -9.4, 6), TS);
  const a = nk(I, q(2.12), -9.62), b = dun(-5.0, 7.0); bahceKapi(Y, a, b, { h: 1.75, tur: 'demir', renk: D, tek: 1, direkRenk: KREM });
}
