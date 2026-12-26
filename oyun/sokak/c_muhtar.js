// Muhtarlık binası (İzmit Caddesi – meydan köşesi): tek düz teras çatı, üst katlar öne ve sağ yana taşkın, önde yalnız dükkânlar.
// Dairelere önden girilmez: sağdaki sac bahçe kapısı → bahçe → yan duvardaki apartman kapısı → hol ve merdiven. Yan duvarın basamakları üç sokak görünümünden birlikte ölçüldü.
import * as THREE from 'three';
import * as M from '../malzeme.js';
import { V, rastgele } from '../geo.js';
import { YOL } from '../yol.js';
import { olukluSac } from '../evler.js';
import { duvar } from '../evler.js';
import * as K from '../sokak.js';
import { P, KP, BK, LO, VT, SV, SVT, HB, bank, bahceKapi, bahceDuvar, telCit } from '../yapi.js';
import { YP, MT, PL, blokM, saksi } from '../ayrinti.js';
import { cumba, yerel } from './izmit.js';

export const kimler = ['muhtar', 'muhtarS', 'muhtarB'];
const BAK = [-.423, .906], MU = yerel(15.1, -116.9, BAK), YER = MU(-.15, 0); // uydudaki çatı ortası; yerel x = s + .15
const BEJ = 0x9a896a, KOYU = 0x7f7866, BEYAZ = 0xeceae4, K1 = 3.15, K2 = 6.10, US = 9.70, AL = 8.50;

/** köşeleri kırık kalın taş çerçeve + kemerli açıklık + vasistas kaydı (yüz ekseninde) */
const kemer = (e, q, y0, ek = 1) => { const Y = e.Y, x = q.x, w = q.w, y = y0 + q.y, a = w / 2, A = a + .15, yb = y + q.h * .42, t = y + q.h, W = M.dograma(BEYAZ);
  Y.levha(SVT(), [[x - A, yb], [x - a, yb], [x - a, t - .50], [x - a * .80, t - .20], [x - a * .42, t - .03], [x + a * .42, t - .03], [x + a * .80, t - .20], [x + a, t - .50], [x + a, yb], [x + A, yb], [x + A, t - .20], [x + A - .33, t + .24], [x - A + .33, t + .24], [x - A, t - .20]], .12, [], { renk: KOYU, pah: .012 });
  for (const s of [-1, 1]) Y.kutu(SVT(), x + s * (a + .09) - .11, yb - .07, 0, x + s * (a + .09) + .11, yb + .03, .14, { pah: .01, renk: KOYU });
  if (ek) Y.kutu(W, x - a + .05, y + q.h * .64, -.15, x + a - .05, y + q.h * .64 + .07, -.07, { pah: .005 }); };
/** saçak bandı: altı pencerelerin üstünde köşeli yükselir */
const sacak = (Y, x0, x1, z, X) => { const u = 9.0, S = [[x0, AL]]; for (const x of X) S.push([x - 1.08, AL], [x - .70, u], [x + .70, u], [x + 1.08, AL]); S.push([x1, AL]); const T = []; for (const p of S) { const o = T[T.length - 1]; if (o && p[0] < o[0]) { const g = (o[0] + p[0]) / 2; T.pop(); T.push([g, AL + .14]); continue; } T.push(p); }
  Y.it(0, 0, z - .15, 0, () => Y.levha(SV(), [[x0, US], ...T, [x1, US]], .15, [], { renk: KOYU })); };

/** yan duvar parçası: A→B dışarıdan bakınca soldan sağa; q: açıklıklar (x, parçanın başından) */
const parca = (e, A, B, y0, y1, L = [], renk = BEJ, i = 1, fn = null) => { const dx = B[0] - A[0], dz = B[1] - A[1], b = Math.hypot(dx, dz); e.yer(A[0], 0, A[1], Math.atan2(-dz / b, dx / b), () => { if (y1 > y0) duvar(e.Y, SV(), 0, b, y0, y1, .22, L.map((q) => [q.x - q.w / 2, y0 + q.y, q.x + q.w / 2, y0 + q.y + q.h]), { renk }); for (const q of L) e.oge(q, y0, true, i); fn?.(b); }); };
/** yatay çokgen levha: P [x,z], altı y0 */
const yatay = (Y, m, P, y0, kal, o) => Y.it(0, y0, 0, 0, () => Y.levha(m, P.map(([x, z]) => [x, -z]), kal, [], o), -Math.PI / 2);
const Z0 = 8.6, Z1 = 9.6, X1 = 10.15, X2 = 9.65, X3 = 9.0; // zemin köşesi, ön köşe, camlı çıkma, kemerli pencere, dar pencere düzlemleri

export function evler(ev) {
  const pen = (x, w = 1.42) => [P(x, w, 1.65, .85, { kn: 2, sv: 0 }), P(x, w, 1.75, .80, { kn: 2, sv: 0 })]; // [1. kat, 2. kat]
  const X = [-4.0, -2.2, 1.48, 3.26], CU = X.map((x) => pen(x)), SG = pen(6.95, 1.36), SL = pen(-7.55, 1.3), YN = pen(.5, 1.0), ACIK = { t: '-', x: -.36, w: 10.72, y: .004, h: 2.942 };
  const loA = (k) => LO(4.55, 3.6, 2.35, { der: 1.2, kork: 'camli', renk: 0xd9d2c2, korkRenk: BEYAZ, ic: [BK(0, 1.6)] }), loB = () => LO(-3.55, 5.2, 2.35, { der: 1.35, kork: 'duvar', renk: 0xc9bda4, korkRenk: 0x8a6f5e, ic: [BK(1.1, 1.6), P(-1.2, 1.4)] });
  ev('muhtar', YER[0], YER[1], 19.4, 14.1, BAK, { kat: 3, h: 2.95, sub: .2, siva: SV(), renk: [0x8f7f62, BEJ, BEJ], dog: BEYAZ, gorHep: ['on', 'sol', 'sag', 'arka'], oto: 0, kes: { on: [-9.7, Z0], arka: [-Z0, 9.7], sag: 0 }, taban: [[-9.7, -7.05], [Z0, -7.05], [Z0, 7.05], [-9.7, 7.05]], tabanAd: 'muhtar',
    icKutu: [-9.7, -7.05, X1, 8.6], icHalka: { sol: [-7.05, 7.05] }, icKal: [[[-9.7, -7.05, Z0, 7.05]], ...[1, 2].map(() => [[-9.7, -7.05, Z0, 7.05], [8.5, -3.2, X3, 2.9], [8.5, -.79, X2, 2.9], [8.5, 2.83, X1, 6.6], [8.5, 6.5, Z1, 7.05], [-5.92, 7.05, 5.2, 8.6]])], cati: { t: 'yok', fy: () => 9.5 },
    on: [[VT(-7.35, 2.7, 2.35, { kn: 3, kapiK: 1, dog: BEYAZ }), KP(-5.3, .95, 2.25, { cam: true, renk: BEYAZ, sun: 0, bas: 0 }), P(-3.95, 1.45, 1.7, .62, { kn: 2, sv: 0 }), P(-2.3, 1.45, 1.7, .62, { kn: 2, sv: 0 }), KP(1.0, 1.0, 2.15, { cam: true, renk: BEYAZ, sun: 0, bas: 0 }), P(3.2, 1.8, 1.2, 1.1, { sv: 0 }), VT(6.84, 2.86, 2.45, { kn: 3, kapiK: 1, dog: BEYAZ })],
      [SL[0], SG[0], ACIK], [SL[1], SG[1], ACIK]],
    sol: [[P(1.8, 1.15, 1.15, 1.0), P(-3.6, 1.4)], [loA(), YN[0], loB()], [loA(), YN[1], loB()]],
    sag: [[], [], []], arka: [[P(-5.6, 1.5), P(-1.2, 1.4), P(1.4, .6, .6, 1.5, { kn: 1 }), P(4.1, 1.4), P(7.7, .8, .6, 1.5, { kn: 1 })], ...[1, 2].map(() => [P(-6.3, 1.5), P(-3.6, .6, .6, 1.5, { kn: 1 }), P(-1.3, 1.4), P(2.1, 1.4), P(6.7, 1.5)])],
    ek: (e, Y) => { const W = M.dograma(BEYAZ), B = 1.55;
      // üst katların öne taşan orta bölümü ve pencereleri
      cumba(e, -5.92, 5.2, K1 - .1, 9.0, B, { renk: BEJ, alt: KOYU, ac: CU.flatMap((c) => [{ ...c[0], x: c[0].x + .36, y: c[0].y + .1 }, { ...c[1], x: c[1].x + .36, y: c[1].y + K2 - K1 + .1 }]) });
      e.yer(0, 0, B, 0, () => e.yuz('on', () => { for (const c of CU) { kemer(e, c[0], K1); kemer(e, c[1], K2); } })); e.yuz('on', () => { for (const q of [SG, SL]) { kemer(e, q[0], K1); kemer(e, q[1], K2); } }); e.yuz('sol', () => { kemer(e, YN[0], K1); kemer(e, YN[1], K2); });
      // çatı: çepeçevre taşkın kalın saçak bandı, üstü tek düz teras
      const T = SVT(), R = 0xcbbca6, c = { pah: .012, renk: 0xa39a84 }; yatay(Y, T, [[-9.95, -7.3], [10.3, -7.3], [10.3, 6.71], [9.71, 7.3], [5.45, 7.3], [5.45, 8.9], [-6.2, 8.9], [-6.2, 7.3], [-9.95, 7.3]], 8.97, .53, { pah: 0, renk: R });
      sacak(Y, -10.05, -6.17, 7.4, [-7.55]); sacak(Y, -6.31, 5.55, 9.0, X); sacak(Y, 5.41, 9.75, 7.4, [6.95]); Y.it(10.4, 0, 0, Math.PI / 2, () => sacak(Y, -6.75, 7.4, 0, [-.78, 2.45, 4.5])); yatay(Y, SV(), [[9.75, 7.4], [10.4, 6.75], [10.25, 6.75], [9.75, 7.25]], AL, US - AL, { pah: 0, renk: KOYU });
      for (const [a, b, p, q] of [[-10.05, -7.4, -9.9, 7.26], [-9.9, -7.4, 10.25, -7.25], [-6.31, 7.4, -6.16, 8.86], [5.40, 7.4, 5.55, 8.86]]) Y.kutu(SV(), a, AL, b, p, US, q, { pah: 0, renk: KOYU });
      for (const [a, b, p, q] of [[-10.09, -7.44, -9.86, 7.44], [-9.86, -7.44, 10.44, -7.21], [-9.86, 7.21, -6.35, 7.44], [-6.35, 7.21, -6.12, 9.04], [5.36, 7.21, 5.59, 9.04], [-6.12, 8.81, 5.36, 9.04]]) Y.kutu(HB(), a, US, b, p, US + .06, q, c);
      yatay(Y, HB(), [[5.59, 7.44], [9.767, 7.44], [10.44, 6.767], [10.44, -7.21], [10.21, -7.21], [10.21, 6.672], [9.672, 7.21], [5.59, 7.21]], US, .06, { pah: 0, renk: 0xa39a84 });
      sagYan(e, Y);
      // merdiven evi: gri kapaklı, önünde alçak beton çıkma; çanak, bacalar
      Y.kutu(SV(), -1.9, 9.45, -1.95, 1.6, 12.95, 2.75, { pah: .01, renk: BEJ }); Y.kutu(SVT(), -2.15, 12.95, -2.2, 1.85, 13.3, 3.0, { pah: .02, renk: 0x99948a }); Y.kutu(SV(), .85, 9.45, 2.75, 2.4, 10.35, 5.4, { pah: .012, renk: 0xcfc4ad }); Y.it(0, 0, 2.75, 0, () => { Y.kutu(M.ahsapBoya(0x6b5a48), -1.5, 9.52, 0, -.6, 11.5, .04, { pah: .006 }); });
      e.canak(0, 13.35, 1.6, 2.4, .5); for (const [x, z, h] of [[-5.3, -6.2, .8], [-5.8, -2.0, 1.0], [5.2, -1.6, 1.1], [7.8, 2.7, .7], [-8.6, 2.5, .7]]) e.baca(x, z, h, { r: .22, renk: 0xb3a88f });
      e.yer(0, 0, B, 0, () => e.canakD('on', -.75, 7.25, .42));
      // hayvan dükkânının önü: köşeleri kırık camekân, bej saçak, koyu bant, yeşil halı
      e.yuz('on', () => { for (const [c, n] of [[5.41, 1], [8.27, -1]]) Y.it(0, 0, -.2, 0, () => Y.levha(SV(), n > 0 ? [[c, 2.32], [c + .5, 2.72], [c, 2.72]] : [[c, 2.32], [c, 2.72], [c - .5, 2.72]], .2, [], { renk: 0x8f7f62 })); Y.kutu(W, 5.47, 2.14, -.15, 6.36, 2.21, -.07, { pah: .005 }); Y.kutu(W, 7.32, 2.14, -.15, 8.21, 2.21, -.07, { pah: .005 });
        Y.kutu(SVT(), 5.24, 2.94, 0, 8.95, 3.28, .95, { pah: .015, renk: 0xcfc2a6 }); Y.kutu(MT(), 5.24, 3.38, 0, 8.9, 3.48, .07, { pah: .008, renk: 0x3b332c }); Y.kutu(PL(), 5.45, .05, .06, 8.75, .068, 1.05, { pah: 0, renk: 0x3f7a4a });
        // zemin camekânlarının alt beyaz panoları
        for (const [a, b] of [[-8.66, -7.83], [-6.87, -6.04], [-4.68, -3.22], [-3.03, -1.57], [5.47, 6.36], [7.32, 8.21]]) Y.kutu(W, a + .03, .22, -.05, b - .03, .8, -.012, { pah: .008 }); });
      e.atik('sol', -.35, 8.6, 0xb3b6b4); e.canakD('on', 5.6, 3.62, .42); e.sayac('sol', -5.7, 1.25, 2); e.lamba('on', 6.82, 2.78);
      // taşkın bölümün köşe kolonları
      for (const x of [-5.9, -1.02]) Y.kutu(HB(), x, -.05, 7.05 + 1.2, x + .3, 3.0, 7.05 + 1.5, { pah: .012, renk: 0xa89c84 }); Y.engel(-5.9, 8.25, -5.6, 8.55);
      // sol kanadın sac sundurması ve muhtarlık önü
      e.sundurma('on', -8.85, -5.98, 3.0, 2.2, { renk: 0xa9aaa4, dus: .3, ayak: 0, direkRenk: 0x8a8d8a }); e.yer(0, 0, B, 0, () => e.sundurma('on', -5.85, -1.32, 3.02, 2.45, { renk: 0xc9c6bc, dus: .28, direkRenk: 0xeceae4 }));
      e.yer(0, 0, B + 2.42, 0, () => { e.yuz('on', () => { Y.kutu(MT(), -5.9, 2.36, .02, -1.3, 3.2, .08, { pah: .01, renk: 0xf3f1ec }); Y.kutu(MT(), -5.84, 2.42, .07, -1.36, 3.14, .10, { pah: .006, renk: 0xc4303a }); }); e.tabela('on', -5.5, -1.7, 2.53, 3.03, 'MUHTARLIK', 0xf0ece2, 0xb3262e, .0); });
      // oval ahşap levha
      e.yer(0, 0, B + 2.0, 0, () => e.yuz('on', () => { const n = 26, S = []; for (let i = 0; i < n; i++) { const a = i / n * 6.2832; S.push([-1.95 + .52 * Math.cos(a), 2.18 + .26 * Math.sin(a)]); } Y.levha(M.tahtaM(0x7a4a34), S, .035, []); for (const s of [-.3, .3]) Y.cubuk(MT(), V(-1.95 + s, 2.38, .018), V(-1.95 + s, 2.72, .018), .012, .012, { pah: 0, renk: 0x3a3a3a }); }));
      e.yer(0, 0, B + 1.905, 0, () => e.tabela('on', -2.33, -1.57, 2.08, 2.28, 'ÇAY OCAĞI', 0x7a4a34, 0xf0e6d2, 0));
      e.onde(-4.0, .42, 0, (Q) => bank(Q, 0, 0, 0, 0x8a6a48)); e.onde(-2.38, .42, 0, (Q) => bank(Q, 0, 0, 0, 0x8a6a48));
      e.onde(-1.27, .42, 0, () => { Y.kutu(PL(), -.3, 0, -.3, .3, .85, .28, { pah: .02, renk: 0xf0efea }); const g = new THREE.TorusGeometry(.17, .03, 8, 24); g.translate(0, .42, .285); Y.geo(PL(), g, { renk: 0xb9bdbf }); const d = new THREE.CircleGeometry(.16, 24); d.translate(0, .42, .284); Y.geo(PL(), d, { renk: 0x25292c }); Y.kutu(PL(), -.28, .7, .28, .28, .82, .29, { pah: 0, renk: 0xdcdad4 }); Y.engel(-.3, -.3, .3, .3); });
      // camlı çay ocağı: tuğla renkli etek, geniş camlar, beyaz dikmeler, dalgalı sac örtü
      e.yuz('on', () => { const x0 = -.7, x1 = 4.95, z = 3.35, h = 2.5, KR = 0x8a4632, C = M.cam(); const cam = (a, b, s) => { Y.dort(C, V(a[0], s, a[1]), V(b[0], s, b[1]), V(b[0], h, b[1]), V(a[0], h, a[1])); Y.dort(C, V(b[0], s, b[1]), V(a[0], s, a[1]), V(a[0], h, a[1]), V(b[0], h, b[1])); };
        Y.kutu(HB(), x0, -.05, 0, x1, .14, z, { pah: 0, renk: 0xa0806a }); Y.kutu(SVT(), x0, .0, z - .14, 3.86, .34, z + .02, { pah: .01, renk: KR }); Y.kutu(SVT(), x0 - .02, .0, z - .13, .35, .345, z + .03, { pah: .008, renk: 0x4a4c50 }); Y.kutu(SVT(), x0 - .02, 0, .02, x0 + .12, .34, z - .14, { pah: .01, renk: KR }); Y.kutu(SVT(), x1 - .12, 0, .02, x1 + .02, .34, z - .1, { pah: .01, renk: KR });
        for (const [x, k] of [[x0 + .08, .08], [2.17, .10], [3.9, .07], [x1 - .06, .06]]) Y.kutu(W, x - k, .14, z - .14, x + k, h, z, { pah: .008 }); for (const x of [x0 + .06, x1 - .06]) for (const q of [.08, 1.7]) Y.kutu(W, x - .05, .3, q - .05, x + .05, h, q + .05, { pah: .008 });
        Y.kutu(W, x0, h - .02, z - .14, x1, h + .10, z, { pah: .008 }); Y.kutu(W, x0 + .12, .33, z - .13, 3.86, .40, z - .02, { pah: .008 }); for (const x of [x0, x1 - .12]) { Y.kutu(W, x, h - .02, .02, x + .12, h + .10, z - .14, { pah: .008 }); Y.kutu(W, x + .02, .33, .02, x + .10, .39, z - .14, { pah: .006 }); Y.kutu(PL(), x + .04, h + .1, .02, x + .08, 2.96, 1.5, { pah: 0, renk: 0xd9d4c6 }); }
        Y.kutu(W, x0 + .1, 2.12, z - .10, 2.08, 2.17, z - .05, { pah: .004 }); Y.kutu(W, .78, .4, z - .1, .82, 2.12, z - .05, { pah: .004 });
        cam([x0 + .16, z - .07], [2.07, z - .07], .4); cam([2.27, z - .07], [3.83, z - .07], .4); cam([x0 + .06, 0], [x0 + .06, z - .1], .38); cam([x1 - .06, z - .1], [x1 - .06, 0], .38);
        // beyaz kapı
        Y.kutu(W, 3.97, .16, z - .11, 4.05, 2.42, z - .05, { pah: .006 }); Y.kutu(W, 4.75, .16, z - .11, 4.83, 2.42, z - .05, { pah: .006 }); Y.kutu(W, 4.05, .16, z - .11, 4.75, .30, z - .05, { pah: .006 }); Y.kutu(W, 4.05, 2.32, z - .11, 4.75, 2.42, z - .05, { pah: .006 }); cam([4.05, z - .08], [4.75, z - .08], .3); Y.kutu(M.galvaniz(), 4.08, 1.0, z - .05, 4.11, 1.35, z + .0, { pah: .004 });
        Y.kutu(SVT(), .2, -.05, z + .02, 3.75, .13, z + .48, { pah: .015, renk: 0xa85a40 }); Y.kutu(HB(), 3.9, -.05, z + .02, 4.95, .13, z + .42, { pah: .015, renk: 0xcfcabd });
        olukluSac(Y, M.metalM(0x5f6c78, { puruz: .5, metal: .15 }), -1.22, 5.14, z + .72, 2.68, B + .02, 3.02); for (const x of [x0 + .08, 2.17, x1 - .06]) Y.cubuk(MT(), V(x, 2.98, B + .03), V(x, 2.66, z + .66), .05, .05, { pah: 0, renk: 0xd9d6cc });
        // içerisi: koyu ahşap kaplama, tezgâh ve semaver
        for (const [a, b, p, q] of [[-.58, .14, .44, 2.96], [1.56, .14, 2.24, 2.96], [4.16, .14, 4.84, 2.96], [.44, 2.42, 1.56, 2.96], [2.24, 2.55, 4.16, 2.96], [2.24, .14, 4.16, 1.24]]) Y.kutu(M.tahtaM(0x6e4e36), a, b, 0, p, q, .035, { pah: 0 });
        const A = M.tahtaM(0x8a6444); Y.kutu(A, 2.35, .14, .35, 4.45, 1.12, .85, { pah: .012 }); Y.kutu(A, 2.28, 1.12, .28, 4.52, 1.17, .92, { pah: .01 }); Y.silindir(M.metalM(0xc9ccce, { puruz: .3, metal: .6 }), 2.8, 1.17, .6, .15, .15, .42, 18); Y.silindir(M.metalM(0xc9ccce, { puruz: .3, metal: .6 }), 2.8, 1.59, .6, .09, .06, .16, 14); for (let i = 0; i < 6; i++) Y.silindir(PL(), 3.3 + (i % 3) * .14, 1.17, .5 + (i >> 1 & 1) * .15, .03, .04, .09, 9, { renk: 0xe9ddd0 }); Y.engel(x0, 0, x1, z); });
      e.yer(0, .12, 0, 0, () => { for (const [x, z] of [[.35, 2.2], [1.75, 1.7], [3.1, 2.3]]) e.masa(x, z, { renk: 0xc0a070 }); });
      // kuru ağaç gövdesi, mavi varil
      e.onde(-.62, 3.95, 0, () => { const G = M.kabuk(0x9a7d5e); Y.silindir(G, 0, -.05, 0, .36, .21, .5, 13); Y.silindir(G, 0, .45, 0, .21, .22, .45, 12); Y.silindir(G, 0, .9, 0, .22, .33, .36, 12); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.2832; Y.cubuk(G, V(.17 * Math.cos(a), .95, .17 * Math.sin(a)), V(.31 * Math.cos(a + .2), 1.42 - (i % 3) * .06, .31 * Math.sin(a + .2)), .08, .07, { pah: .01 }); Y.cubuk(G, V(.2 * Math.cos(a), .4, .2 * Math.sin(a)), V(.4 * Math.cos(a - .15), -.02, .4 * Math.sin(a - .15)), .09, .08, { pah: .01 }); } Y.engel(-.33, -.33, .33, .33); });
      e.onde(-1.08, 2.95, 0, () => { const m = PL(), r = { renk: 0x2459a8 }; Y.silindir(m, 0, 0, 0, .28, .28, .9, 22, r); for (const y of [.02, .3, .58, .84]) Y.silindir(m, 0, y, 0, .295, .295, .045, 22, { renk: 0x1f4d92 }); Y.silindir(m, 0, .9, 0, .24, .24, .02, 22, { renk: 0x1c4684 }); Y.engel(-.28, -.28, .28, .28); });
      // sağda eğik kırmızı flama
      e.onde(8.15, 2.5, .15, () => { Y.kutu(PL(), -.3, .05, -.24, .3, .17, .24, { pah: .03, renk: 0x23272a }); Y.boru(M.galvaniz(), [V(0, .08, 0), V(-.12, 1.6, 0), V(-.42, 3.1, 0), V(-.75, 3.55, 0)], .018, { egri: 1, seg: 7, n: 16 }); Y.levha(YP(), [[-.06, .75], [.62, .95], [.42, 2.3], [.05, 3.15], [-.38, 3.45], [-.72, 3.5], [-.40, 3.0], [-.12, 1.6]], .012, [], { renk: 0xc4303a }); 'PETSHOP'.split('').forEach((h, i) => { const cx = .21 - Math.max(0, 2 - i) * .07, cy = 2.62 - i * .215; for (const [p, q, u, v] of BLOK[h]) Y.kutu(PL(), cx + p * .055, cy + q * .075, .011, cx + u * .055, cy + v * .075, .0145, { pah: 0, renk: 0xf4eee8 }); }); Y.engel(-.24, -.24, .24, .24); });
      // solda park yerini ayıran beyaz panolu çit
      e.yer(0, 0, 7.05, 0, () => { const N = [[-8.95, .12], [-8.85, 1.65], [-8.74, 2.45]], m = MT(); N.forEach(([x, z], i) => { Y.kutu(m, x - .035, -.05, z - .035, x + .035, 1.95, z + .035, { pah: .005, renk: 0xeceae4 }); if (!i) return; const [a, b] = N[i - 1]; for (const [y, k] of [[.36, .05], [1.55, .05], [1.9, .035]]) Y.cubuk(m, V(a, y, b), V(x, y, z), k, k, { pah: 0, renk: 0xeceae4 }); Y.cubuk(PL(), V(a, .96, b), V(x, .96, z), 1.14, .02, { pah: 0, renk: 0xd9dad4, yan: V(0, 1, 0) }); }); Y.kutu(HB(), -9.02, -.1, .05, -8.68, .3, 2.5, { pah: .02, renk: 0x8d887c }); Y.engel(-9.0, .05, -8.7, 2.5); });
    } }); }

/** flamadaki kalın harfler: her çubuk [sol, alt, sağ, üst], -1…1 arası */
const BLOK = { P: [[-1, -1, -.5, 1], [-.5, .64, 1, 1], [-.5, -.18, 1, .18], [.5, .18, 1, .64]], E: [[-1, -1, -.5, 1], [-.5, .64, 1, 1], [-.5, -.18, .8, .18], [-.5, -1, 1, -.64]], T: [[-1, .64, 1, 1], [-.25, -1, .25, .64]], S: [[-1, .64, 1, 1], [-1, .18, -.5, .64], [-1, -.18, 1, .18], [.5, -.64, 1, -.18], [-1, -1, 1, -.64]], H: [[-1, -1, -.5, 1], [.5, -1, 1, 1], [-.5, -.18, .5, .18]], O: [[-1, -1, -.5, 1], [.5, -1, 1, 1], [-.5, .64, .5, 1], [-.5, -1, .5, -.64]] };

/** sağ yan: üst katların basamaklı duvarı, camlı çıkma, balkonlar; altta apartman girişi */
function sagYan(e, Y) { const W = M.dograma(BEYAZ), S = SVT();
  // zemin: hayvan dükkânının yan penceresi, apartmanın camlı demir kapısı, arka dairenin bahçe kapısı
  parca(e, [Z0, 6.83], [Z0, -6.83], .2, K1, [P(6.83 - 1.75, .55, .6, 1.35, { kn: 1, sv: 0 }), VT(6.83 + .2, 2.3, 2.42, { kn: 3, kapiK: 1, hol: 1 }), KP(6.83 + 4.75, .95, 2.15, { cam: true, renk: BEYAZ, sun: 0, sv: 0 }), P(6.83 + 5.85, .8, 1.3, .85, { kn: 1, sv: 0 })], 0x8f7f62, 0, (b) => { Y.kutu(HB(), -.1, -.12, -.2, b + .1, .2, .025, { pah: .008, renk: 0xd8d2c4 }); });
  parca(e, [Z0, 6.83], [Z0, -6.83], 0, 0, [], BEJ, 0, () => { const c = 7.03; Y.kutu(HB(), c - 1.45, -.1, .025, c + 1.45, .13, 1.25, { pah: .015, renk: 0xbdb8ac }); Y.kutu(PL(), c - .42, .13, .25, c + .42, .15, .8, { pah: .004, renk: 0x5b3f2c }); Y.dort(M.karanlik(), V(c - 1.2, .2, -.95), V(c + 1.2, .2, -.95), V(c + 1.2, 2.7, -.95), V(c - 1.2, 2.7, -.95));
    // zil ve sayaç kutusu
    Y.kutu(MT(), c + 1.28, 1.35, 0, c + 1.44, 1.68, .035, { pah: .004, renk: 0xc3c7c8 }); for (let i = 0; i < 5; i++) Y.kutu(PL(), c + 1.32, 1.39 + i * .045, .034, c + 1.37, 1.415 + i * .045, .04, { pah: .002, renk: 0x2b2f31 }); Y.kutu(PL(), c + 1.31, 1.615, .034, c + 1.41, 1.665, .038, { pah: 0, renk: 0x33383a }); });
  e.yer(Z0 - 9.7, 0, 0, 0, () => { e.sayac('sag', 1.75, 1.2, 1); e.lamba('sag', .2, 2.86); });
  // taşan üst katların altı
  yatay(Y, SV(), [[Z0 - .02, 7.05], [Z1, 7.05], [X1, 6.5], [X1, 3.1], [9.88, 2.83], [X2, 2.83], [X2, -.79], [X3, -.79], [X3, -3.2], [Z0 - .02, -3.2]], K1 - .1, .1, { pah: 0, renk: KOYU });
  for (const [y0, y1, k] of [[K1, K2, 1], [K2, 9.05, 2]]) { const c0 = k === 1 ? 4.42 : 7.28, c1 = k === 1 ? 5.58 : 8.28; // camlı çıkmanın cam sırası
    parca(e, [Z0, 7.05], [Z1, 7.05], y0, y1); parca(e, [Z1, 7.05], [X1, 6.5], y0, y1);
    parca(e, [X1, 6.5], [X1, 3.1], y0, y1, [P(1.72, 3.0, c1 - c0, c0 - y0, { kn: 5, sv: 0, dz: 0 })], BEJ, k, () => { // camın altında ve üstünde beyaz panolar
      const a = .16, b = 3.28, A0 = k === 1 ? 3.62 : 6.5, U = k === 1 ? 6.04 : 8.62; for (const [p, q] of [[A0, c0 - .03], [c1 + .03, U]]) { Y.kutu(W, a, p, -.01, b, q, .035, { pah: .006 }); for (let i = 1; i < 5; i++) Y.kutu(W, a + (b - a) * i / 5 - .014, p + .02, .034, a + (b - a) * i / 5 + .014, q - .02, .046, { pah: .003 }); } for (const x of [a, b - .06]) Y.kutu(W, x, c0 - .03, -.01, x + .06, c1 + .03, .035, { pah: .004 }); Y.kutu(HB(), a - .06, A0 - .06, -.01, b + .06, A0 - .004, .09, { pah: .01, renk: KOYU }); });
    // köşeyi dönen beyaz bant: önde küçük cam, iki pahta pano
    const p0 = k === 1 ? 5.02 : 7.86, p1 = k === 1 ? 5.92 : 8.62; const bant = (L, n) => { Y.kutu(W, .0, p0, -.01, L, p1, .032, { pah: .005 }); if (n) Y.kutu(W, L / 2 - .014, p0 + .02, .03, L / 2 + .014, p1 - .02, .042, { pah: .003 }); Y.kutu(HB(), -.02, p0 - .06, -.01, L + .02, p0 - .004, .07, { pah: .008, renk: KOYU }); };
    parca(e, [Z1, 7.05], [X1, 6.5], 0, 0, [], BEJ, k, (L) => bant(L, 1)); parca(e, [X1, 3.1], [9.88, 2.83], y0, y1, [], BEJ, k, (L) => bant(L, 0));
    parca(e, [Z0 + .02, 7.05], [Z1, 7.05], 0, 0, [], BEJ, k, (L) => { bant(L, 0); Y.kutu(k === 1 ? M.dograma(0xb7c6cb, .25) : M.duz(0x2a2f33, .3), .1, p0 + .09, .03, .76, p1 - .09, .036, { pah: 0 }); for (const [a, b, c, d] of [[.05, p0 + .04, .81, p0 + .09], [.05, p1 - .09, .81, p1 - .04], [.05, p0 + .09, .10, p1 - .09], [.76, p0 + .09, .81, p1 - .09]]) Y.kutu(W, a, b, .03, c, d, .055, { pah: .005 }); });
    parca(e, [9.88, 2.83], [X2, 2.83], y0, y1);
    const KP2 = P(2.83 - .78, 1.36, k === 1 ? 1.65 : 1.75, k === 1 ? .85 : .80, { kn: 2, sv: 0 }), DP = P(-.79 + 2.35, .8, k === 1 ? 1.6 : 1.7, .85, { kn: 1, sv: 0 });
    parca(e, [X2, 2.83], [X2, -.79], y0, y1, [KP2], BEJ, k, () => kemer(e, KP2, y0)); parca(e, [X2 - .22, -.79], [X3, -.79], y0, y1); parca(e, [X3, -.79], [X3, -3.2], y0, y1, [DP], BEJ, k, () => kemer(e, DP, y0)); parca(e, [X3 - .22, -3.2], [Z0, -3.2], y0, y1);
    // balkon kapısı: kemerli, üstü camlı
    const BD = KP(1.3, 1.0, 2.1, { cam: true, renk: BEYAZ, sun: 0, bas: 0, sv: 0 }), BU = P(1.3, 1.0, .42, 2.16, { kn: 1, sv: 0, dz: 0 }); parca(e, [Z0, -3.2], [Z0, -6.83], y0, y1, [BD, BU], BEJ, k, () => kemer(e, { x: 1.3, w: 1.0, y: .02, h: 2.56 }, y0, 0));
    // balkon: önü ve başı beton, gerisi demir; üstünde çiçekler
    e.yer(Z0 - 9.7, 0, 0, 0, () => { e.balkon({ yuz: 'sag', x0: 2.95, x1: 4.75, y: y0, der: 1.6, kork: 'duvar', renk: BEJ, altRenk: KOYU, yanAcik: ['sag'], kh: .9 }); e.balkon({ yuz: 'sag', x0: 4.75, x1: 7.05, y: y0, der: 1.6, kork: 'demir', altRenk: KOYU, yanAcik: ['sol'] }); e.saksilar('sag', 3.2, 4.6, y0 + .95, 1.54, 5); if (k === 2) e.saksilar('sag', 5.1, 6.8, y0, 1.32, 4); else e.camasir('sag', 5.0, 6.9, y0 + 1.9, .8); }); }
  // borular: petshop köşesindeki iniş, çıkmanın taşma boruları, dar pencerenin yanındaki iniş; büyük çanak
  const g = { seg: 10, renk: 0xe6e4de }; e.yuz('on', () => { Y.boru(PL(), [V(8.47, 3.52, .06), V(8.47, 6.15, .06), V(8.62, 6.42, .03)], .045, g); Y.boru(PL(), [V(8.42, .1, .06), V(8.42, 2.93, .06)], .045, { seg: 10, renk: 0x6a4a3a }); });
  Y.boru(PL(), [V(9.86, 8.16, 6.72), V(10.45, 8.14, 7.0)], .045, g); Y.boru(PL(), [V(X2 - .1, 5.42, 2.2), V(10.35, 5.40, 2.2)], .045, g); Y.boru(PL(), [V(X3 + .07, 8.95, -1.12), V(X3 + .07, 3.2, -1.12), V(X3 + .02, 3.02, -1.12), V(Z0 + .1, 2.9, -1.68), V(Z0 + .07, 2.75, -1.68), V(Z0 + .07, .15, -1.68)], .045, { seg: 10, don: .06, renk: 0x7a5a48 });
  e.yer(0, 0, -2.95 - 7.05, 0, () => e.canakD('on', 9.6, 3.42, .42)); /* balkonun ön duvarında */ }

/** bahçenin sınırı ve içi (dünya ekseninde). lx, lz: binanın kendi ekseni */
const W_ = (lx, lz) => MU(lx - .15, lz);
export const agaclar = { dis3: [[29.2, -108.2, .85]], u2: [[30.7, -116.5, .95]], incir: [[33.4, -112.6, .85]] };
const YOLU = [W_(8.62, 6.92), W_(10.0, 6.92), W_(10.0, 1.7), W_(10.7, 1.3), W_(10.7, -1.7), W_(9.95, -2.1), W_(9.95, -6.2), W_(8.62, -6.2)];
export function alan({ AVLU }) { AVLU.push({ P: YOLU, tur: 'beton' }); }
function bahce(bl, sahne) { const Y = bl(28, -106), r = rastgele(77);
  // sac bahçe kapısı: üstü kısa sivri demirli, binanın köşesine dayalı
  const a = W_(8.66, 7.05), b = W_(9.86, 7.05), RS = 0x8f9594; bahceKapi(Y, a, b, { h: 1.42, tur: 'sac', renk: RS, tek: 1, direk: 0, kanat: (Y, x0, x1) => { for (let x = x0 + .06; x < x1 - .03; x += .085) Y.kutu(MT(), x - .011, 1.40, -.008, x + .011, 1.54, .008, { pah: .003, renk: RS }); Y.kutu(MT(), x1 - .16, .86, .006, x1 - .05, .98, .03, { pah: .004, renk: 0x6d7273 }); Y.kutu(MT(), x1 - .19, .93, .028, x1 - .09, .952, .06, { pah: .004, renk: 0x3a3d3e }); } });
  { const c = W_(9.97, 7.05); Y.it(c[0], 0, c[1], -.436, () => { Y.kutu(MT(), -.05, -.1, -.05, .05, 1.62, .05, { pah: .006, renk: RS }); Y.engel(-.05, -.05, .05, .05); }); const d = W_(10.1, 7.05); bahceDuvar(Y, [d, [21.42, -106.2]], { h: 1.42, kal: .18, m: SV(), renk: 0xb4b1a8, harp: 0 }); }
  // sıvasız tuğla duvar, ardından sıvalı gri duvar ve eski sac kapı
  bahceDuvar(Y, [[21.58, -106.06], [24.3, -103.45], [26.15, -99.9]], { h: 1.24, kal: .19, m: blokM(), renk: 0x9a7364, harp: 0 });
  bahceDuvar(Y, [[26.34, -99.96], [34.9, -99.96]], { h: 1.5, kal: .2, m: SV(), renk: 0xa9aba6, harp: 0xb9bab4 });
  Y.kutu(MT(), 27.0, 1.12, -99.862, 27.75, 1.36, -99.85, { pah: .003, renk: 0xf2f3f2 }); Y.kutu(MT(), 27.02, 1.14, -99.852, 27.73, 1.34, -99.845, { pah: 0, renk: 0x1f3f8f });
  { const A = [34.98, -99.88], B = [35.99, -102.22], L = Math.hypot(B[0] - A[0], B[1] - A[1]), T = (t) => [A[0] + (B[0] - A[0]) * t / L, A[1] + (B[1] - A[1]) * t / L], G = 0x868a89; bahceKapi(Y, T(0), T(1.32), { h: 1.95, tur: 'sac', renk: G, tek: 1, direk: 0, sabit: 1 }); { const p = T(1.32); Y.it(p[0], 0, p[1], 0, () => Y.kutu(MT(), -.03, -.05, -.03, .03, 1.98, .03, { pah: .004, renk: G })); } bahceKapi(Y, T(1.32), T(L), { h: 1.95, tur: 'sac', renk: G, tek: 1, direk: 0 }); }
  // arka sınır
  telCit(Y, [W_(8.75, -6.95), [31, -119.0], [36.0, -118.75]], { h: 1.4, direk: 0x6a6f70 });
  // beton yol: kapıdan apartman girişine, oradan arka dairenin kapısına
  K.cepKur(sahne, YOLU, M.betonZeminM(), .05, 0);
  // asma çardağı: ince direkli, üstü yapraklı, sac kapının arkasında
  const X0 = 30.6, X9 = 34.4, Z9 = -104.2, Z8 = -101.6, D = MT(), T = M.tahtaM(0x8a7a66); for (const x of [X0, (X0 + X9) / 2, X9]) for (const z of [Z9, Z8]) { Y.silindir(D, x, -.1, z, .03, .03, 2.5, 10, { renk: 0x5a4a42 }); Y.engel(x - .04, z - .04, x + .04, z + .04); } for (const z of [Z9, Z8]) Y.cubuk(D, V(X0 - .3, 2.41, z), V(X9 + .3, 2.41, z), .05, .05, { pah: 0, renk: 0x5a4a42 }); for (let x = X0 - .2; x < X9 + .3; x += .5) Y.cubuk(T, V(x, 2.46, Z9 - .3), V(x, 2.46, Z8 + .3), .04, .05, { pah: 0 });
  const YES = [0x3f5a24, 0x4a6a2a, 0x35501f, 0x5c7a34, 0x2f4a1e], m = YP(); for (let i = 0; i < 3000; i++) { const x = r.ar(X0 - .5, X9 + .5), z = r.ar(Z9 - .5, Z8 + .5), kn = x < X0 - .2 || x > X9 + .2 || z < Z9 - .2 || z > Z8 + .2, s = r.ar(.045, .085), A = r() * 6.3, c = V(x, 2.52 + r() * .28 - (kn ? r() * .8 : 0), z), u = V(Math.cos(A) * s, r.n(.05), Math.sin(A) * s), v = V(-Math.sin(A) * s, r.n(.05) - .02, Math.cos(A) * s); Y.dort(m, c.clone().sub(u), c.clone().add(v), c.clone().add(u), c.clone().sub(v), { renk: r.sec(YES) }); }
  for (const [x, z] of [[X0 + .1, Z9 + .1], [X9 - .12, Z8 - .1]]) Y.boru(M.kabuk(0x7a624c), [V(x, -.05, z), V(x + .08, .8, z + .05), V(x - .05, 1.6, z - .04), V(x + .06, 2.46, z + .02)], .035, { egri: 1, seg: 7, n: 14 });
  // duvar dibinde saksılar, köşede kürek ve kova
  for (const [lx, lz, R] of [[10.95, 1.15, .17], [10.98, .55, .13], [11.0, -1.2, .16], [10.3, -4.0, .15]]) { const [x, z] = W_(lx, lz); saksi(Y, x, 0, z, r, { r: R, boy: .5, n: 34 }); Y.engel(x - .15, z - .15, x + .15, z + .15); } }

export function cevre(bl, { sahne }) { bahce(bl, sahne); const I = YOL.izmit; const yola = (x, z) => { const n = I.nokta(I.sYak(x, z), 0); return Math.atan2(n[0] - x, n[1] - z); };
  // büyük ağacın dibindeki döküm beton saksı duvarı ve köşe babası
  { const x = 1.6, z = -112, Y = bl(6, -112), B = M.betonM(0xffffff, { kir: { boy: .6, guc: .6, akis: .5, makro: .2, renk: 0x5a6040 } }); Y.it(x, 0, z, yola(x, z), () => { const g = { pah: .015, renk: 0xb9b5a8 }; Y.kutu(B, -.95, -.1, .72, .95, .68, .90, g); Y.kutu(B, .77, -.1, -.9, .95, .67, .72, g); Y.kutu(B, -.95, -.1, -.9, -.77, .67, .72, g); Y.kutu(B, -.77, -.1, -.9, .77, .66, -.74, g); Y.kutu(HB(), -.99, .68, .69, .99, .74, .94, { pah: .012, renk: 0x8f8c84 }); Y.kutu(B, -1.02, -.1, .52, -.62, 1.35, .92, g); Y.kutu(M.betonM(0xffffff), -.77, 0, -.74, .77, .5, .72, { pah: 0, renk: 0x6a5642 }); Y.engel(-1.0, -.92, 1.0, .94); }); } }
