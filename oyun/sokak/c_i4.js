// İzmit–Yazgan köşesindeki üç katlı mavi-gri blok (altı kırtasiye). Ölçüler dört sokak görünümünün kesişiminden, çatı uydudan.
import * as M from '../malzeme.js';
import { V } from '../geo.js';
import { duvar, yon } from '../evler.js';
import { P, KP, BK, VT, LO, SVT, HB } from '../yapi.js';
import { MT, PL } from '../ayrinti.js';
import { YOL } from '../yol.js';
import { catiKur, yerel } from './izmit.js';
import { kirtasiye } from './kirtasiye.js';
export const kimler = ['i4'];
const W = 12.44, D = 9.8, H0 = 3.05, SB = .15, H = SB + 3 * H0, K1 = SB + H0, K2 = SB + 2 * H0, AR = 1.6, EX = -2.4; // AR: arkadaki çıkıntı, EX: çıkıntının sol ucu
const X0 = 216.8, Z0 = 77.65, BAK = [.5948, -.8039];
const GRI = 0xa3a8a9, MAVI = 0x64839c, BEYAZ = 0xf4f2ec, KARA = 0x25282b, KORK = 0x6d808b;
/** girintinin önünden geçen döşeme burnu ve kalın dikmeli korkuluk. sik: dikme aralığı, en: dikme eni */
const balkonOn = (e, ad, x0, x1, y, sik, en) => e.yuz(ad, () => { const Y = e.Y, m = M.dograma(KORK);
  Y.kutu(SVT(), x0, y - .3, -.04, x1, y + .03, .16, { pah: .012, renk: 0xdfe0dc }); Y.kutu(SVT(), x0 + .02, y - .3, -.02, x1 - .02, y - .27, .175, { pah: .004, renk: 0xb9bcb9 }); // burun ve altındaki damlalık
  Y.kutu(m, x0, y + .1, .03, x1, y + .16, .11, { pah: .006 }); Y.kutu(m, x0, y + .82, .03, x1, y + .87, .11, { pah: .006 }); Y.kutu(m, x0 - .03, y + .95, .0, x1 + .03, y + 1.0, .14, { pah: .012 });
  const n = Math.round((x1 - x0) / sik); for (let i = 0; i <= n; i++) { const x = x0 + en / 2 + (x1 - x0 - en) * i / n, k = i % 6 === 0; Y.kutu(m, x - (k ? .04 : en / 2), y + (k ? .02 : .16), k ? .03 : .05, x + (k ? .04 : en / 2), y + (k ? .96 : .82), k ? .11 : .08, { pah: .004 }); } });
/** üst üste beyaz köşe taşları */
const koseTasi = (e, ad, x0, x1, y0, y1) => e.yuz(ad, () => { const n = Math.round((y1 - y0) / .3), h = (y1 - y0) / n, m = SVT(); e.Y.kutu(m, x0 + .01, y0, -.01, x1 - .01, y1, .025, { pah: 0, renk: 0xc9c8c2 }); for (let i = 0; i < n; i++) e.Y.kutu(m, x0, y0 + i * h + .008, 0, x1, y0 + (i + 1) * h - .008, .05, { pah: .014, renk: i % 3 ? BEYAZ : 0xeeece5 }); });
/** pencerenin üst kanat ayrımı (vasistas kaydı) */
const kayit = (e, ad, L) => e.yuz(ad, () => { const d = M.dograma(0xf2f1ec); for (const [x, y, w, h] of L) e.D.kutu(d, x - w / 2 + .04, y + h * .68, -.125, x + w / 2 - .04, y + h * .68 + .055, -.055, { pah: .004 }); });

export function evler(ev, { KO }) {
  const ic = [P(.3, 1.2, 1.35, 1.12, { sv: 0, dz: 0 }), BK(1.33, .8, 2.25, { y: .22, kn: 1 })], PY = 1.25, ph = 1.3;
  const ON = [LO(-3.84, 3.68, 2.62, { y: .15, der: 1.4, kork: 0, renk: MAVI, yer: 0xa9a59b, ic }), P(-.45, 1.4, ph, PY), P(2.76, 1.4, ph, PY)];
  const SOL = [P(.1, 1.45, ph, PY), P(-2.84, .52, .55, PY + ph - .55, { kn: 1, pr: 0 }), P(-4.12, .52, .55, PY + ph - .55, { kn: 1, pr: 0 })];
  const SAG = [P(-3.1, 1.4, ph, PY), LO(1.85, 5.4, 2.62, { y: .15, der: 1.35, kork: 0, renk: MAVI, yer: 0xa9a59b, ic: [BK(-1.4, 1.5, 2.25, { y: .22 }), P(1.1, 1.4, 1.3, PY, { sv: 0, dz: 0 })] })];
  ev('i4', X0, Z0, W, D, BAK, { on2: 1, avluI: 1, kat: 3, h: H0, sub: SB, renk: [0x9ba0a1, GRI, GRI], siva: SVT(), sove: BEYAZ, soveG: .16, soveK: .045,
    cati: { t: 'kirma', tur: KO, s: .7, eg: .28, oluk: KARA, sacak: 0xeceae5, inis: 0 },
    on: [[VT(-4.4, 3.4, 2.2), KP(-1.55, 1.1, 2.1, { renk: 0xe6e4de, cam: true, bas: 0, sun: 0 }), VT(1.4, 3.8, 2.2)], ON, ON],
    sol: [[], SOL, SOL], sag: [[P(-3.1, 1.3, 1.1, 1.1), KP(1.4, .95, 2.05, { renk: 0x6b452f, sun: 0 }), P(3.3, 1.2, 1.1, 1.1)], SAG, SAG], arka: [[], [P(4.2, 1.2, 1.25, PY)], [P(4.2, 1.2, 1.25, PY)]],
    ek: (e) => { const Y = e.Y, S = SVT();
      // --- arkaya çıkan bölüm: zeminde tam boy, üst katlarda sağ köşesi balkon
      const xi = W / 2 - 1.35, zA = -D / 2 - AR, kat = (x0, x1, y0, y1, L) => { const X = (x1 - x0) / 2; e.yer((x0 + x1) / 2, 0, zA, Math.PI, () => { duvar(Y, S, -X, X, y0, y1, .2, L.map((q) => [q.x - q.w / 2, y0 + q.y, q.x + q.w / 2, y0 + q.y + q.h]), { renk: GRI }); for (const q of L) e.oge(q, y0, false, 1); }); for (const [x, s] of [[x0, 1], [x1, -1]]) Y.kutu(S, Math.min(x, x + s * .2), y0, zA + .2, Math.max(x, x + s * .2), y1, -D / 2 + .05, { pah: 0, renk: GRI }); };
      kat(EX, W / 2, 0, K1, [P(-2, 1.2, 1.1, 1.2), P(2, 1.2, 1.1, 1.2)]); for (const y of [K1, K2]) { kat(EX, xi, y, y + H0, [P(-1.7, 1.3, 1.25, PY), P(1.7, 1.3, 1.25, PY)]); Y.kutu(S, xi - .02, y - .15, zA - .02, W / 2, y + .18, -D / 2 + .02, { pah: .01, renk: 0xdfe0dc }); }
      Y.engel(EX, zA, W / 2, -D / 2);
      // --- iki kademeli kırma çatı: arkadaki parça öndekinin altına girer
      catiKur(e, { x: (EX + W / 2) / 2 - .015, z: zA + 3, w: W / 2 - EX, d: 6, H: H - .025, t: 'kirma', tur: e.o.cati.tur, s: .7, eg: .28, oluk: KARA, sacak: 0xeceae5, inis: 0 });
      for (const [x, z] of [[1.2, 1.7], [-2.1, -.4], [-3.4, -1.9]]) e.baca(x, z, .45, { r: .19, renk: 0xd9d8d2 });
      // --- balkonlar
      balkonOn(e, 'on', -5.8, -1.76, K1 + .15, .15, .085); balkonOn(e, 'on', -5.8, -1.76, K2 + .15, .13, .045);
      for (const y of [K1, K2]) { balkonOn(e, 'sag', -.95, D / 2 + AR, y + .15, .15, .06); // arka köşede korkuluk döner
        const m = M.dograma(KORK), yy = y + .15; for (const [a, b] of [[.1, .16], [.82, .87], [.95, 1]]) Y.kutu(m, xi, yy + a, zA + .02, W / 2 + .1, yy + b, zA + .08, { pah: .006 }); for (let x = xi + .1; x < W / 2; x += .15) Y.kutu(m, x - .03, yy + .16, zA + .035, x + .03, yy + .82, zA + .065, { pah: 0 });
        for (const [ad, a, b, c] of [['on', -5.72, -1.96, -1.4], ['sag', -.88, 4.58, -1.35]]) e.yuz(ad, () => { Y.kutu(S, a, y + 2.735, c, b, y + 2.768, -.01, { pah: 0, renk: 0xe3e4e1 }); const x = (a + b) / 2; e.D.silindir(PL(), x, y + 2.64, c / 2, .1, .07, .1, 14, { renk: 0xf1efe6 }); }); }
      // --- mavi ayak, köşe taşları, yağmur inişleri
      e.yuz('on', () => { Y.kutu(S, -5.87, K1 + .1, 0, -5.68, H - .03, .014, { pah: 0, renk: MAVI }); });
      koseTasi(e, 'on', -W / 2 - .03, -5.87, K1 + .1, H - .03); koseTasi(e, 'sag', -D / 2 - .03, -D / 2 + .33, K1 + .02, H - .03); koseTasi(e, 'sol', -D / 2 - .03, -D / 2 + .33, .15, H - .03);
      e.yuz('on', () => e.inis(KARA, [[W / 2 - .1, 0]], .7)); e.yuz('sol', () => e.inis(KARA, [[D / 2 - .12, 0], [-D / 2 + .46, 0]], .7));
      // --- vasistas kayıtları
      for (const y of [K1, K2]) { kayit(e, 'on', [[-.45, y + PY, 1.4, ph], [2.76, y + PY, 1.4, ph]]); kayit(e, 'sol', [[.1, y + PY, 1.45, ph]]); kayit(e, 'sag', [[-3.1, y + PY, 1.4, ph]]); e.yer(0, 0, -1.4, 0, () => kayit(e, 'on', [[-3.54, y + 1.12, 1.2, 1.35]])); }
      // --- sol yan: atık borusu, çanaklar, kablolar; ön balkonda klima
      e.atik('sol', -3.48, K1 + 2.5, 0x8d979d); e.canakD('sol', -1.55, K1 + 2.35); e.canakD('arka', W / 2 - .35, K1 + .7);
      e.yuz('sol', () => { const k = M.plastik(0x1d1f20, .6), y = K1; for (const [p, q, t] of [[[-1.55, y + 2.3], [-3.3, y + .5], .25], [[-1.45, y + 2.25], [-4.7, y + .1], .35], [[-1.5, y + 2.4], [-1.3, y + 1.3], .02]]) { const L = []; for (let i = 0; i <= 8; i++) { const u = i / 8; L.push(V(p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u - Math.sin(u * Math.PI) * t, .03)); } e.D.boru(k, L, .009, { seg: 5 }); }
        Y.silindir(M.plastik(0xd9dcdb, .4), .55, K1 + .62, .1, .09, .06, .16, 14); Y.boru(M.plastik(0xd9dcdb, .4), [V(.55, K1 + .72, .0), V(.55, K1 + .72, .1)], .035, { seg: 8 }); });
      e.yer(0, 0, -1.4, 0, () => e.klima('on', -5.2, K1 + 1.95));
      // --- sağ yanda birinci kat hizasında beyaz beton saçak
      e.yuz('sag', () => { Y.kutu(HB(), -D / 2 + .1, K1 - .16, -.02, D / 2, K1 - .02, 1.05, { pah: .012, renk: 0xe6e5df }); });
      // --- dükkân (onaylı); mavi tabelaların altında kırmızı şerit
      kirtasiye(e); e.yuz('on', () => { Y.kutu(S, -8.5, -.1, -.16, -W / 2 + .01, 3.18, -.01, { pah: .008, renk: GRI }); Y.engel(-8.5, -.16, -W / 2, 0); // yan bölümün arka duvarı
        for (const [a, b] of [[-5.9, -3.3], [-.4, 3.5]]) Y.kutu(MT(), a, 2.1, 2.68, b, 2.22, 2.8, { pah: .006, renk: 0xb8432c }); }); } });
}
/** sağdaki taş etekli bahçe duvarı evin köşesinden başlar, komşunun kahve kapılı duvarına bağlanır */
export function cevre(bl) { const A = yerel(X0, Z0, BAK)(W / 2 - .02, D / 2 - .24), B = YOL.izmit.nokta(777.85, -9.14), L = Math.hypot(B[0] - A[0], B[1] - A[1]), Y = bl(207, 65), S = SVT(), T = M.tasM('moloz'), h = 2.2, RW = 0xb0b8bd, RT = 0xd8c6ae;
  Y.it(A[0], 0, A[1], yon(B[0] - A[0], B[1] - A[1]), () => { Y.kutu(S, 0, -.15, -.1, L + .02, h, .1, { pah: .01, renk: RW }); Y.kutu(T, .5, -.12, .1, L, .95, .165, { pah: .012, renk: RT }); Y.kutu(HB(), 0, h, -.17, L, h + .1, .17, { pah: .015, renk: 0xd0cfc8 }); Y.kutu(S, 0, -.12, .09, .5, h, .15, { pah: .01, renk: 0xb7bec2 }); Y.engel(0, -.12, L, .18); }); }
