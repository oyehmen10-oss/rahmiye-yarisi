// n7: beyaz iki katlı ev; kahve ahşap söve/kuşak, kutu saçak, önde düz çatılı geniş camlı çatı penceresi, kırmızı örtülü camlı giriş, palmiyeler
import * as THREE from 'three';
import * as M from '../malzeme.js';
import { V } from '../geo.js';
import { P, HB, bahceDuvar, bahceKapi, parcala } from '../yapi.js';
import { PL, palmiye } from '../ayrinti.js';
import { catiKur, yerel } from './izmit.js';
export const kimler = ['n7'];
const X0 = 172.6, Z0 = 7.6, BAKIS = [-.559, .829], w = 10, d = 11.9, SUB = 1.15, KAT = 3, H = SUB + 2 * KAT;
const BEYAZ = 0xe2dcd1, SOVE = 0x7b5f3c, DIREK = 0x63402a, KIRIS = 0x4a382a, SAC = 0x8a3e3a, BORU = 0x6a2c27, DOG = 0x2f3538;
/** temiz, yeni boyanmış sıva */
const SVT = () => M.sivaM(0xffffff, { kaba: .28, kir: { boy: .3, guc: .1, akis: .06, makro: .03 } });
const yr = yerel(X0, Z0, BAKIS);

export function evler(ev) {
  const PN = (x, en, h = 1.25, y = 1.1) => P(x, en, h, y, { pj: .38, pjr: 0x3a4044 }), KC = (x, y = 1.5) => P(x, .55, .7, y, { kn: 1 });
  ev('n7', X0, Z0, w, d, BAKIS, { kat: 2, h: KAT, sub: SUB, renk: BEYAZ, siva: SVT(), dog: DOG, sove: SOVE, soveG: .17, silme: SOVE, subM: SVT(), subRenk: BEYAZ, oto: 0, cati: { t: 'yok' }, gorHep: ['on', 'sag'],
    on: [[PN(-2.45, .75, 1.25, .82), PN(2.55, 1.25, 1.25, .82)], [PN(-2.4, 1.3), PN(2.4, 1.3)]],
    sag: [[KC(-1.1), PN(1.35, 1.1)], [KC(-1.1), PN(1.35, 1.1)]],
    arka: [[P(-2.6, 1.2), P(2.4, 1.2)], [P(-2.6, 1.2), P(2.4, 1.2)]], sol: [[P(4, 1.1)], [P(4, 1.1)]],
    ek: (e, Y) => {
      const A = M.ahsapBoya(SOVE), AD = M.ahsapBoya(DIREK), S = M.metalM(SAC, { puruz: .5, metal: .1 }), F = M.metalM(BORU, { puruz: .5, metal: .1 }), s = .95, eg = .44, sz = .5, XC = w / 2 + sz, ZC = d / 2 + s;
      // sol arkadaki dar kanat (uyduda çatısı basamaklı)
      e.oda({ x0: -w / 2 - 1.7, x1: -w / 2 + .05, z0: -d / 2 + .02, z1: .9, on: [P(-.05, .8, 1.2, 2.2), P(-.05, .8, 1.2, 5.2)], sol: [P(-1.6, 1.1, 1.2, 2.2), P(1.8, 1.1, 1.2, 2.2), P(-1.6, 1.1, 1.2, 5.2), P(1.8, 1.1, 1.2, 5.2)] }, -.1, H); Y.engel(-w / 2 - 1.7, -d / 2, -w / 2, .9);
      catiKur(e, { x: -w / 2 - .85, z: (-d / 2 + .9) / 2, w: 1.7, d: d / 2 + .88, H, t: 'sac', ek: 'x', renk: SAC, eg, s: .45, sz: .3, oluk: BORU });
      // ana çatı: mahya cepheye paralel, önde düz çatılı geniş camlı bölüm
      catiKur(e, { H, w, d, t: 'sac', ek: 'x', renk: SAC, eg, s, sz, oluk: BORU, kalkanPen: [[-1.1, 1.4, .55, .65], [1.35, .8, 1.05, 1.2]] }, () => {
        // çatı penceresi: önü boydan koyu doğrama, yanları beyaz, düz kızıl örtüsü mahyaya kadar gider
        const X = 1.98, z = 4.95, zr = .25, y0 = e.catiY(0, z), yf = H + 2.67, yb = e.catiY(0, zr) - .02, yu = (q) => yf + (yb - yf) * (z - q) / (z - zr), D = M.dograma(DOG);
        for (const q of [-1, 1]) Y.it(q * (X - .07) - .07, 0, 0, Math.PI / 2, () => Y.levha(SVT(), [[-z + .02, y0 - .2], [-zr, yb - .1], [-zr, yb], [-z + .02, yf]], .14, [], { renk: BEYAZ }));
        Y.kutu(D, -X - .02, y0 - .12, z - .12, X + .02, y0 + .14, z + .05, { pah: .008 }); Y.kutu(D, -X - .02, yf - .14, z - .12, X + .02, yf, z + .05, { pah: .008 }); for (const q of [-1, 1]) Y.kutu(D, q * (X - .06) - .08, y0 + .14, z - .14, q * (X - .06) + .08, yf - .14, z + .05, { pah: .008 });
        e.yer(0, 0, z, 0, () => e.oge({ ...P(0, 2 * X - .28, yf - y0 - .28, .14, { kn: 4, sv: 0, dz: 0, pr: 0, dog: DOG }), bas: 0 }, y0, true, 1));
        Y.kutu(M.dograma(0x23272a), -X + .1, y0 - .1, z - 1.3, X - .1, yf - .02, z - 1.22, { pah: 0 });
        for (const [a, b, t0, t1, m, rk] of [[-X - .42, X + .42, -.0, .09, S, 0xffffff], [-X - .38, X + .38, -.06, -.002, SVT(), 0xcfc7b8]]) { const zf = z + .68, A1 = V(0, yu(zf) + (t0 + t1) / 2, zf), B1 = V(0, yb + (t0 + t1) / 2 + .03, zr - .1); Y.cubuk(m, A1, B1, b - a, t1 - t0, { pah: .004, yan: V(1, 0, 0), renk: rk }); }
        { const zf = z + .68; Y.kutu(F, -X - .44, yu(zf) - .09, zf - .01, X + .44, yu(zf) + .11, zf + .03, { pah: .006 }); for (const q of [-1, 1]) Y.cubuk(F, V(q * (X + .43), yu(zf) + .01, zf), V(q * (X + .43), yb + .06, zr + .1), .02, .18, { pah: .004, yan: V(1, 0, 0) }); }
        e.baca(3.2, -1.6, .9); });
      // kutu saçak: düz sıvalı alt yüz, kızıl alın, uçlarda kapak
      for (const q of [1, -1]) { const z0 = q > 0 ? d / 2 - .02 : -ZC + .03, z1 = q > 0 ? ZC - .03 : -d / 2 + .02; Y.kutu(SVT(), -XC + .04, H - .06, z0, XC - .04, H, z1, { pah: .006, renk: 0xd9d2c4 }); Y.kutu(F, -XC, H - .09, q > 0 ? ZC - .03 : -ZC, XC, H + .12, q > 0 ? ZC : -ZC + .03, { pah: .005 });
        for (const x of [-XC + .02, XC - .05]) Y.it(x, 0, 0, Math.PI / 2, () => Y.levha(SVT(), q > 0 ? [[-ZC + .05, H - .04], [-d / 2 + .02, H - .04], [-d / 2 + .02, H + .02 + s * eg - .06], [-ZC + .05, H + .02]] : [[d / 2 - .02, H - .04], [ZC - .05, H - .04], [ZC - .05, H + .02], [d / 2 - .02, H + .02 + s * eg - .06]], .03, [], { renk: BEYAZ })); }
      // duvar üstü koyu kiriş, köşe dikmeleri
      e.yuz('on', () => { Y.kutu(M.ahsapBoya(KIRIS), -w / 2 - .02, H - .30, -.02, w / 2 + .02, H - .06, .07, { pah: .008 }); });
      for (const q of [-1, 1]) { Y.kutu(AD, q > 0 ? w / 2 - .27 : -w / 2 - .035, SUB - .8, d / 2 - .02, q > 0 ? w / 2 + .035 : -w / 2 + .27, H - .30, d / 2 + .04, { pah: .008 }); Y.kutu(AD, q > 0 ? w / 2 - .02 : -w / 2 - .035, SUB - .8, d / 2 - .16, q > 0 ? w / 2 + .035 : -w / 2 + .02, H - .06, d / 2 - .02, { pah: .008 }); }
      // çatı katı yan pencerelerinin söveleri
      e.yuz('sag', () => { for (const [x, y, a, b] of [[-1.1, H + 1.4, .55, .65], [1.35, H + .8, 1.05, 1.2]]) { const g = .13; Y.kutu(A, x - a / 2 - g, y - g, -.02, x - a / 2, y + b + g, .03, { pah: .005 }); Y.kutu(A, x + a / 2, y - g, -.02, x + a / 2 + g, y + b + g, .03, { pah: .005 }); Y.kutu(A, x - a / 2, y - g, -.02, x + a / 2, y, .03, { pah: .005 }); Y.kutu(A, x - a / 2, y + b, -.02, x + a / 2, y + b + g, .03, { pah: .005 }); } });
      e.yuz('sag', () => Y.boru(F, [V(d / 2 - .12, H - .1, .07), V(d / 2 - .12, .1, .07)], .045, { seg: 9 })); e.sayac('on', -4.2, SUB + .5); e.lamba('on', -1.95, SUB + 2.3);
      e.canakD('sag', -4.7, SUB + KAT + .5, .42);
      // iki pencere arasında yuvarlak süs
      e.yuz('on', () => { const y = SUB + KAT + 1.75, T = (R, r, k) => { const g = new THREE.TorusGeometry(R, r, 8, 40); g.scale(1.12, 1, 1); g.translate(0, y, k); Y.geo(PL(), g, { renk: 0x4a3a2c }); }; Y.silindir(SVT(), 0, 0, 0, .001, .001, .001, 6, { renk: BEYAZ }); T(.36, .022, .02); T(.31, .008, .015);
        const yap = (x, v, a, L, en) => { const g = new THREE.SphereGeometry(1, 12, 8); g.scale(L, en, .018); g.rotateZ(a); g.translate(x, y + v, .015); Y.geo(PL(), g, { renk: 0x5a4632 }); };
        yap(0, .03, 0, .075, .075); for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + .3; yap(Math.cos(a) * .1, .03 + Math.sin(a) * .1, a, .06, .035); } for (const q of [-1, 1]) { Y.boru(PL(), [V(q * .04, y - .06, .02), V(q * .14, y - .14, .02), V(q * .25, y - .08, .02), V(q * .27, y + .06, .02), V(q * .2, y + .12, .02)], .009, { egri: 1, seg: 6, n: 20, renk: 0x4a3a2c }); yap(q * .2, -.16, q * .5, .06, .025); yap(q * .29, -.02, q * 1.5, .055, .022); yap(q * .22, .17, q * 2.4, .05, .022); } yap(0, -.2, 0, .03, .06); });
      // camlı giriş: iki beyaz ayak arasında füme doğrama, kızıl sac örtü
      const z1 = d / 2 + 1.2; e.oda({ x0: -1.75, x1: 1.65, z0: d / 2 - .1, z1, on: [P(0, 2.05, 2.28, .04, { kn: 2, dz: 0, sv: 0, pr: 0, dog: DOG })], sag: [P(.05, .6, 1.1, 1, { sv: 0, dog: DOG })] }, SUB, SUB + 2.5); Y.kutu(HB(), -1.8, -.1, d / 2, 1.7, SUB, z1 + .02, { pah: .01, renk: 0xd8d2c4 }); Y.engel(-1.75, d / 2, 1.65, z1);
      // giriş sahanlığı ve sağa inen basamaklar, ince demir korkuluk
      const B = HB(), zs = z1 + 1.1, n = 7, bx = 1.35, R = M.metalM(0x3a2d26, { puruz: .55 }); Y.kutu(B, -1.4, -.1, z1, bx, SUB, zs, { pah: .012, renk: 0xdcd6c9 }); for (let i = 1; i < n; i++) Y.kutu(B, bx + (i - 1) * .3, -.1, z1, bx + i * .3, SUB * (n - i) / n, zs, { pah: .012, renk: 0xdcd6c9 }); Y.engel(-1.4, z1, bx + 1.8, zs);
      { const zr = zs - .06, P0 = [V(-1.34, SUB, z1 + .1), V(-1.34, SUB, zr), V(bx, SUB, zr), V(bx + 1.75, SUB / n, zr)], u = V(0, .92, 0); for (let i = 0; i < 3; i++) { const p = P0[i], q = P0[i + 1], L = p.distanceTo(q), k = Math.round(L / .14); Y.cubuk(R, p.clone().add(u), q.clone().add(u), .045, .03, { pah: .004 }); Y.cubuk(R, p.clone().add(V(0, .1, 0)), q.clone().add(V(0, .1, 0)), .025, .02, { pah: 0 }); for (let j = 0; j <= k; j++) { const t = p.clone().lerp(q, j / k), uc = j === 0 || j === k; Y.cubuk(R, t.clone().add(V(0, uc ? -.12 : .1, 0)), t.clone().add(u), uc ? .04 : .014, uc ? .04 : .014, { pah: 0 }); } } }
      e.sundurma('on', -2.05, 1.95, SUB + 2.86, 1.7, { renk: 0x6e2b28, dus: .3, ayak: 0, direkRenk: BORU }); Y.kutu(SVT(), -1.75, SUB + 2.49, d / 2 - .02, 1.65, SUB + 2.56, z1, { pah: .005, renk: BEYAZ }); for (const x of [-1.75, 1.51]) Y.it(x + .07, 0, d / 2, Math.PI / 2, () => Y.levha(SVT(), [[-1.18, SUB + 2.5], [0, SUB + 2.5], [0, SUB + 2.84], [-1.18, SUB + 2.63]], .07, [], { renk: BEYAZ }));
      // kapının sağında palmiyeler
      e.yer(0, 0, 0, 0, (Y2) => { palmiye(Y2, 4.0, d / 2 + 3.2, 2.1); palmiye(Y2, 2.5, d / 2 + 3.25, 1.6); });
    } });
}
/** evin sağından yaya kapısına inen açık renk beton yol, giriş önü, yanında çakıl araba yolu */
export function alan({ AVLU, ALAN }) {
  AVLU.push({ P: [yr(5.05, 9.6), yr(5.95, 9.6), yr(5.95, -6.4), yr(5.05, -6.4)], tur: 'beton' });
  ALAN.push({ P: [yr(5.96, 9.5), yr(8.6, 9.5), yr(8.6, -6.4), yr(5.96, -6.4)], t: 1 });
  AVLU.push({ P: [yr(3.1, 8.3), yr(5.04, 8.3), yr(5.04, 7.1), yr(3.1, 7.1)], tur: 'beton' });
}
/** çit panosu: koyu yeşil yapay çim, 2,2 m'de bir koyu dikme */
const yesil = (Y, yol, y0, y1) => { const D = M.metalM(0x1d2422, { puruz: .6 }); parcala(yol, (A, B, L, a) => Y.it(A[0], 0, A[1], a, () => { const n = Math.max(1, Math.round(L / 2.2)); for (let i = 0; i <= n; i++) Y.kutu(D, L * i / n - .03, y0 - .05, -.055, L * i / n + .03, y1 + .03, .045, { pah: .004 }); for (let i = 0; i < n; i++) Y.kutu(M.cimCitM(), L * i / n + .025, y0 + .02, -.03, L * (i + 1) / n - .025, y1 - (i % 3 === 1 ? .025 : 0), .035, { pah: .012, renk: 0x8fa392 }); for (const y of [y0 + .06, y1 - .12]) Y.kutu(D, 0, y, -.05, L, y + .035, -.03, { pah: 0 }); }), Y); };
/** cadde kenarı: taş duvar + yeşil çit, gri-yeşil sac yaya kapısı (n8 ile n6 arası; araba kapısı koy.js'te) */
export function cevre(bl, { boyunca, nk, YOL }) { const I = YOL.izmit, q = (a) => [173.6 + .83 * (a - 159.9), 28.3 + .557 * (a - 159.9)], n = (a) => nk(I, q(a), 9.4);
  for (const [a, b, t, u] of [[138.05, 152.1, 1.2, 2.32], [153.3, 156.4, 1.05, 2.1], [160.3, 171.2, 1.05, 2.1], [171.2, 182, 1.05, 2.1]]) { const Y = bl(...n((a + b) / 2)), w = boyunca(I, q(a), q(b), 9.4, 6); bahceDuvar(Y, w, { h: t, kal: .32, m: M.tasM('moloz'), harp: 0, renk: 0xb9ac9c }); yesil(Y, w, t, u); }
  bahceKapi(bl(...n(152.7)), n(152.15), n(153.25), { h: 2.3, tur: 'sac', renk: 0x5f7268, direk: 0, tek: 1 }); }
