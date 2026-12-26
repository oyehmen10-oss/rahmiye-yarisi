// Yazgan ile Süleymaniye'nin köşesi: iki katlı beyaz ev (Yazgan'a bakan, bir yanı alçak beşik çatı) ve yanındaki teraslı dükkân.
// Ölçüler uydudan ve dört sokak görünümünden.
import * as THREE from 'three';
import * as M from '../malzeme.js';
import * as K from '../sokak.js';
import { V, rastgele } from '../geo.js';
import { YOL } from '../yol.js';
import { olukluSac } from '../evler.js';
import { P, KP, VT, SVT, HB, uzakPen } from '../yapi.js';
import { MT, PL, yaprakci } from '../ayrinti.js';
import { bayrakM, bezLevha } from './okul.js';
export const kimler = ['b19', 'b19t'];
const RG = 0xe6e7e8, SG = 0x8c9095, S = YOL.suleymaniye, YG = YOL.yazganG;
export const agaclar = { meyve1: [[143.7, 155.9, .62], [148.2, 143.9, .85]], cali: [[145.5, 154.6, .7], [146.0, 155.0, .55]] };
export const KAPALI = [[[139, 143], [148, 143.5], [154.5, 152], [146, 161], [136, 163], [130, 152]]];

export function alan({ AVLU }) { AVLU.push({ P: [[138.6, 160.6], [146.0, 153.6], [147.3, 155.0], [151.6, 151.4], [153.0, 152.6], [152.2, 154], [150.2, 157.5], [147.5, 161.4], [144.7, 164.6], [142.9, 166.2], [140.9, 162.9]], tur: 'parke' }); }

export function evler(ev) {
  const H = 3.2, yL = 3.42, yT = 6.75, yR = 5.62, X = 5.4, Z = 4.7, xT = .1, fy = (x) => x < xT ? yT - (xT - x) * (yT - yL) / (xT + X) : yT - (x - xT) * (yT - yR) / (X - xT);
  const sv = { sove: SG, soveG: .12 };
  ev('b19', 138.55, 152.6, 2 * X, 2 * Z, [.64, .77], { h: 2.95, sub: .25, renk: RG, siva: SVT(), ...sv, cati: { t: 'yok', fy: (x) => fy(x) + .1 }, gorHep: ['on', 'sag'],
    on: [[P(-3.72, 2.0, 1.25, 1.05, { kn: 3 }), P(-.92, .65, .5, 1.75, { kn: 1 }), P(3.4, 1.3, 1.15, 1.05, { kn: 2 })]], sol: [[P(-1.5, 1.4), P(1.8, 1.4)]], arka: [[P(-2.6, 1.4), KP(.4), P(3, 1.4)]],
    ek: (e) => { const Y = e.Y, PN = [[-1.26, 1.6, 1.3, 3.92], [.72, .55, .55, 4.6], [3.7, 1.3, 1.3, 3.98]];
      for (const [z, sg] of [[Z, 1], [-Z, -1]]) Y.it(0, 0, z, sg > 0 ? 0 : Math.PI, () => { const Q = [[-X, H - .02], [X, H - .02], [X, yR], [xT, yT], [-X, yL]].map(([x, y]) => [x * sg, y]); if (sg < 0) Q.reverse(); const L = sg > 0 ? PN : [[-3.2, 1.4, 1.3, 3.95], [.2, 1.4, 1.3, 3.95]]; Y.it(0, 0, -.2, 0, () => Y.levha(SVT(), Q, .2, L.map(([x, w, h, y]) => [x - w / 2, y, x + w / 2, y + h]), { renk: RG }));
        for (const [x, w, h, y] of L) { uzakPen(Y, { x, y, w, h, dog: M.dograma(0xf3f3f0), kanat: w > .9 ? 2 : 1, perde: 1 }); const g = .11; for (const [a, b, c, d] of [[x - w / 2 - g, y - g, x + w / 2 + g, y], [x - w / 2 - g, y + h, x + w / 2 + g, y + h + g], [x - w / 2 - g, y, x - w / 2, y + h], [x + w / 2, y, x + w / 2 + g, y + h]]) Y.kutu(SVT(), a, b, -.01, c, d, .035, { pah: .006, renk: SG }); } });
      Y.kutu(SVT(), X - .2, H - .02, -Z + .19, X, yR + .02, Z - .19, { pah: 0, renk: RG }); Y.kutu(SVT(), -X, H - .02, -Z + .19, -X + .2, yL + .02, Z - .19, { pah: 0, renk: RG });
      // çatı: açık renkli oluklu sac, kenarları koyu kırmızı
      const C = M.metalM(0xdedfdc, { puruz: .45, asinma: { oran: .05, alt: 0x8a6a50 } }), R = M.metalM(0x7c2a30, { puruz: .45 }), sc = .5, zz = Z + .5, xr = X + sc, xl = -X - sc, yr = fy(xr) + .1, yl = fy(xl) + .1, yt = yT + .1;
      Y.it(0, 0, 0, Math.PI / 2, () => olukluSac(Y, C, -zz, zz, xr, yr, xT, yt)); Y.it(0, 0, 0, -Math.PI / 2, () => olukluSac(Y, C, -zz, zz, -xl, yl, -xT, yt));
      for (const z of [-zz, zz]) { Y.cubuk(R, V(xl, yl - .06, z), V(xT, yt - .06, z), .05, .2, { pah: .006 }); Y.cubuk(R, V(xT, yt - .06, z), V(xr, yr - .06, z), .05, .2, { pah: .006 }); } Y.cubuk(R, V(xT, yt + .03, -zz - .02), V(xT, yt + .03, zz + .02), .34, .05, { pah: .012 });
      for (const [x, y, s] of [[xr, yr, 1], [xl, yl, -1]]) { Y.kutu(R, x - .03, y - .17, -zz, x + .03, y + .02, zz, { pah: .006 }); Y.boru(PL(), [V(x + s * .1, y - .12, -zz), V(x + s * .1, y - .12, zz)], .06, { seg: 10, renk: 0xe8e8e4 }); }
      for (const z of [-3.6, 0, 3.6]) for (const [a, b] of [[V(xl + .1, yl - .08, z), V(xT, yt - .08, z)], [V(xT, yt - .08, z), V(xr - .1, yr - .08, z)]]) Y.cubuk(M.ahsapBoya(0xcfcabd), a, b, .08, .1, { pah: 0 });
      Y.boru(PL(), [V(X + .06, yR - .1, Z - .3), V(X + .06, 3.3, Z - .3)], .045, { seg: 9, renk: 0xe8e8e4 }); Y.boru(PL(), [V(1.6, yT - .5, Z + .06), V(1.6, .15, Z + .06)], .035, { seg: 9, renk: 0xe0e0dc });
      e.baca(-2.6, -1.2, 1); e.anten?.(-1.6, -1.6); } });

  // teraslı dükkân: altta kafesli camlar ve kapı, üstte çıkmalı parapet, boru korkuluk, saç gölgelik
  ev('b19t', 146.9, 149.82, 6.2, 5.6, [.769, -.639], { h: 2.85, sub: .2, renk: RG, siva: SVT(), kor: 1, cati: { t: 'yok', fy: () => 3.1 }, gorHep: ['on', 'sol'], on: [[P(-.95, 1.35, .7, .95, { kn: 2 })]], sol: [[VT(-1.15, 2.5, 2.2, { dog: 0xa3a69e }), KP(1.5, .95, 2.1, { renk: 0xe6e6e2, cam: true })]],
    ek: (e) => { const Y = e.Y, W = SVT(), r = rastgele(91), DM = M.metalM(0x6d7376, { puruz: .5 }), BY = M.metalM(0xe4e4e0, { puruz: .5 }), y0 = 3.2, y1 = 4.36;
      Y.kutu(W, -3.38, 2.98, -2.78, 3.24, y0 + .02, 3.08, { pah: .015, renk: RG }); Y.kutu(W, -3.38, y0, 2.94, 3.24, y1, 3.08, { pah: .012, renk: RG }); Y.kutu(W, -3.38, y0, -2.78, -3.24, y1, 2.96, { pah: .012, renk: RG }); Y.kutu(W, 3.1, y0, -2.78, 3.24, y1, 2.96, { pah: .012, renk: RG }); for (const [a, b, c, d] of [[-3.41, 2.91, 3.27, 3.11], [-3.41, -2.78, -3.21, 2.91], [3.07, -2.78, 3.27, 2.91]]) Y.kutu(HB(), a, y1, b, c, y1 + .05, d, { pah: .01, renk: 0xcac6bc });
      // boru korkuluk Yazgan yanında
      for (const y of [4.58, 4.76]) Y.boru(BY, [V(-3.31, y, -2.72), V(-3.31, y, 3.0)], .022, { seg: 8 }); for (let z = -2.6; z <= 3; z += 1.1) Y.cubuk(BY, V(-3.31, y1 + .04, z), V(-3.31, 4.76, z), .035, .035, { pah: .004 });
      // gölgelik: direkler, kirişler, oluklu sac
      const ys = (x) => 6.42 + (x + 3.9) * .036; for (const [x, z] of [[-3.05, 2.8], [0, 2.8], [2.95, 2.8], [-3.05, 0], [-3.05, -2.6], [2.95, -2.6]]) Y.cubuk(DM, V(x, y0, z), V(x, ys(x) - .06, z), .07, .07, { pah: .006 }); for (const z of [-2.6, 0, 2.8, 3.45]) Y.cubuk(DM, V(-3.8, ys(-3.8) - .05, z), V(3.6, ys(3.6) - .05, z), .05, .09, { pah: .006 }); for (let x = -3.6; x < 3.7; x += 1.2) Y.cubuk(DM, V(x, ys(x) - .005, -2.7), V(x, ys(x) - .005, 3.5), .04, .04, { pah: 0 });
      Y.it(0, 0, 0, -Math.PI / 2, () => olukluSac(Y, M.metalM(0x8b9295, { puruz: .5, asinma: { oran: .12, alt: 0x7a4a2e } }), -2.7, 3.65, 3.9, ys(-3.9) + .03, -3.7, ys(3.7) + .03));
      // gölgelik filesi
      Y.kutu(M.bezM(0x2c3338), -3.1, 4.42, -2.6, -3.08, 6.34, 0, { pah: 0 }); Y.kutu(M.bezM(0x2c3338), -3.05, 4.42, -2.63, -1.2, 6.36, -2.61, { pah: 0 });
      // asılı bayrak
      Y.it(-3.46, 0, 1.35, -Math.PI / 2, () => { const g = bezLevha(.85, 1.35); g.translate(0, 5.62, 0); Y.geo(bayrakM(), g, { uv: 'koru' }); Y.boru(BY, [V(-.5, 6.31, .05), V(.5, 6.31, .05)], .014, { seg: 7 }); Y.cubuk(DM, V(0, 6.31, .05), V(0, 6.4, .05), .012, .012, { pah: 0 }); });
      // parapet üstünde kasalar ve sarkan çiçekler, tavandan asılı saksılar
      for (let i = 0; i < 6; i++) { const x = -2.6 + i * 1.02, c = r.sec([0x8a5a3c, 0x9a6848, 0xb0aa9c]); Y.kutu(PL(), x - .36, y1 + .05, 2.92, x + .36, y1 + .24, 3.1, { pah: .012, renk: c }); for (let k = 0; k < 3; k++) yaprakci(Y, x - .24 + k * .24, y1 + .22, 3.0, .14, r.ar(.24, .42), 22, r, { cicek: r() < .4 }); if (i > 1) yaprakci(Y, x, y1 + .2, 3.12, .3, r.ar(.4, .75), 34, r, { sark: 1 }); }
      for (const [x, c] of [[-1.9, 0xe8e6e0], [.9, 0x5a7a4a], [2.3, 0xb5472e]]) { const y = 5.62; Y.silindir(PL(), x, y, 3.2, .08, .13, .16, 16, { renk: c }); yaprakci(Y, x, y + .14, 3.2, .1, .26, 20, r, { cicek: 1 }); for (const s of [-1, 1]) Y.boru(PL(), [V(x + s * .12, y + .15, 3.2), V(x, ys(x) - .06, 3.2)], .004, { seg: 4, renk: 0xd8d8d4 }); }
      // küçük pencerenin demiri, camların kafesi, kapı demiri
      e.yuz('on', () => { for (let x = -1.58; x <= -.3; x += .16) Y.cubuk(BY, V(x, 1.17, .05), V(x, 1.83, .05), .014, .014, { pah: 0 }); for (const y of [1.17, 1.5, 1.83]) Y.cubuk(BY, V(-1.62, y, .05), V(-.28, y, .05), .02, .014, { pah: 0 }); });
      e.yuz('sol', () => { for (let x = -2.36; x <= .1; x += .17) Y.cubuk(DM, V(x, .26, .06), V(x, 2.42, .06), .012, .012, { pah: 0 }); for (let y = .3; y < 2.45; y += .3) Y.cubuk(DM, V(-2.4, y, .06), V(.1, y, .06), .016, .012, { pah: 0 }); Y.kutu(MT(), -2.38, .24, .0, .08, .72, .045, { pah: .006, renk: 0x8fae9a }); for (let x = 1.06; x <= 1.96; x += .15) Y.cubuk(BY, V(x, .24, .07), V(x, 2.28, .07), .014, .014, { pah: 0 }); for (const y of [.24, 1.0, 1.7, 2.28]) Y.cubuk(BY, V(1.02, y, .07), V(1.98, y, .07), .02, .014, { pah: 0 }); Y.kutu(HB(), .9, -.05, 0, 2.1, .18, .42, { pah: .02 });
        for (let i = 0; i < 30; i++) yaprakci(Y, 2.44 + r.n(.18), .05 + i * .085, .07, .24, .32, 26, r, { sark: r() < .4 }); Y.kutu(PL(), .36, 1.55, 0, .62, 1.9, .012, { pah: 0, renk: 0xe2c23a }); });
      // Süleymaniye yanının ucunda sarmaşık
      e.yuz('on', () => { for (let i = 0; i < 80; i++) { const y = r() * 2.7; yaprakci(Y, 2.95 - r() * (.7 - y * .15), y, .06, .24, .32, 20, r, { sark: r() < .5 }); } });
      e.canak(-3.5, 3.75, -2.0, -1.2, .42); } });
}

export function cevre(bl, { sahne }) {
  K.yanBordur(sahne, S, [[[143.6, 143.6], [152.2, 151.8], -1, .10, 'sb']]); K.yanBordur(sahne, YG, [[[149.6, 157.6], [142.6, 166], -1, .10, 'sb']]);
  // duvar dibinde gül ve ot öbekleri
  { const Y = bl(148, 154), r = rastgele(37); for (const [x, z, w, h, c] of [[147.4, 155.3, .5, .9, 1], [148.3, 154.6, .35, .5, 0], [152.0, 150.6, .4, .45, 0], [150.8, 148.6, .5, .55, 0], [149.7, 147.0, .5, .6, 1], [145.0, 154.9, .6, 1.0, 1], [144.2, 155.2, .5, .7, 1]]) for (let i = 0; i < 7; i++) yaprakci(Y, x + r.n(w), 0, z + r.n(w), .35, h, 26, r, { cicek: c && r() < .6 }); }
}
