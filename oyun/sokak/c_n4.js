// n4: tek katlı açık gri bungalov — kırma kiremit çatı, solda koyu gri köşe, önde taş duvar üstü yeşil çim çit, sağda çim kaplı bahçe kapısı
import * as M from '../malzeme.js';
import * as K from '../sokak.js';
import { V } from '../geo.js';
import { yon, KRM } from '../evler.js';
import { P, SVT, HB, bahceDuvar } from '../yapi.js';
import { MT, PL } from '../ayrinti.js';
import { yerel } from './izmit.js';

export const kimler = ['n4'];
const X = 260.1, Z = 62.9, W = 14.3, D = 9.9, BAK = [-.5505, .8348], q = yerel(X, Z, BAK);
const DUVAR = 0xc6cacb, KOYU = 0x6f7a82, BORU = 0x8b9499, SIYAH = 0x1f2224;

export function evler(ev, R) { const { ANT } = R;
  const pen = [[-1.35, 1.27], [2.17, 1.2], [5.05, 1.32]], ya = 1.43, yh = 1.36;
  ev('n4', X, Z, W, D, BAK, { on2: 1, avluI: 0, kat: 1, h: 3.22, sub: 1.2, renk: DUVAR, siva: SVT(), subM: SVT(), subRenk: DUVAR, dog: ANT, oto: 0, gorHep: ['on', 'sol', 'sag'],
    cati: { t: 'kirma', tur: KRM.toprak, s: .6, eg: .45, sacak: 0x7a858b, oluk: 0x6b2a24, inis: 0 },
    on: [pen.map(([x, w]) => P(x, w, yh, ya, { kn: 2, sv: 0 }))],
    sol: [[P(-2.95, 3.2, yh, ya, { kn: 3, sv: 0, pr: false }), P(1.42, .55, yh, ya, { kn: 1, sv: 0 })]],
    sag: [[]],
    ek: (e, Y) => { const y0 = e.o.sub, H = e.H, S = SVT(), B = M.plastik(BORU, .5), SM = MT();
      // pencerelerin iki yanı ve üstü gri söve (altta yalnız denizlik)
      const sove = (x, w) => { const a = x - w / 2, b = x + w / 2, u = y0 + ya, t = u + yh, g = .15; for (const [c, d] of [[a - g, a], [b, b + g]]) Y.kutu(S, c, u - .02, -.02, d, t + g, .028, { pah: .006, renk: KOYU }); Y.kutu(S, a, t, -.02, b, t + g, .028, { pah: .006, renk: KOYU }); };
      // köşeyi saran koyu gri bölüm
      e.yuz('on', () => { Y.kutu(S, -W / 2 - .045, -.12, -.03, -3.72, H - .01, .05, { pah: .008, renk: KOYU }); for (const [x, w] of pen) sove(x, w); });
      e.yuz('sol', () => { Y.kutu(S, 1.86, -.12, -.03, D / 2 + .03, H - .01, .05, { pah: .008, renk: KOYU }); sove(1.42, .55); sove(-2.95, 3.2); });
      // yağmur boruları: oluktan duvara kıvrılıp iner
      const inis = (ad, x) => e.yuz(ad, () => { Y.boru(B, [V(x, H + .07, .60), V(x, H - .10, .56), V(x, H - .42, .115), V(x, .10, .115), V(x, .02, .22)], .05, { seg: 10, don: .09 }); for (const y of [.9, 2.3, 3.6]) Y.kutu(M.galvaniz(), x - .065, y, .0, x + .065, y + .03, .172, { pah: .003 }); });
      inis('on', -W / 2 + .22); inis('on', W / 2 - .32); inis('sag', D / 2 - 2.1); inis('sol', -D / 2 + .2);
      e.yuz('on', () => {
        // ince siyah baca borusu, ucu sağa dönük
        Y.boru(SM, [V(-3.25, .1, .06), V(-3.25, H - .4, .06), V(-2.93, H - .4, .06)], .028, { seg: 8, don: .05, renk: SIYAH }); Y.kutu(SM, -2.95, H - .445, .015, -2.86, H - .355, .105, { pah: .01, renk: SIYAH }); for (const y of [1.6, 2.8, 3.8]) Y.kutu(SM, -3.29, y, 0, -3.21, y + .025, .07, { pah: .002, renk: SIYAH });
        // projektör
        Y.kutu(SM, -6.72, 2.28, .05, -6.60, 2.44, .09, { pah: .004, renk: SIYAH }); Y.cubuk(SM, V(-6.66, 2.36, .08), V(-6.52, 2.40, .30), .03, .03, { pah: 0, renk: SIYAH }); Y.it(-6.50, 2.42, .33, -.25, () => { Y.kutu(SM, -.20, -.14, -.035, .20, .14, .035, { pah: .012, renk: SIYAH }); Y.kutu(M.plastik(0xdfe3e4, .3), -.17, -.11, .034, .17, .11, .041, { pah: .002 }); for (let i = -4; i <= 4; i++) Y.kutu(SM, i * .04 - .005, -.12, -.06, i * .04 + .005, .12, -.03, { pah: 0, renk: SIYAH }); }, .45);
        // duvarda küçük yuvarlak dış lamba, kapı zili yüksekliğinde kablo kutusu
        Y.silindir(SM, -.30, 3.98, .05, .055, .055, .09, 14, { renk: SIYAH }); Y.kutu(PL(), -2.75, 1.42, 0, -2.63, 1.58, .05, { pah: .008, renk: 0xeceae4 });
      });
      e.yuz('sol', () => {
        // bodrum/yan giriş: çelik kapı, kavisli koyu sundurma
        const G = M.metalM(0x474d52, { puruz: .5 }); Y.kutu(HB(), -.05, -.10, .02, 1.45, .06, 1.2, { pah: .012 }); for (const [a, b] of [[.12, .19], [1.21, 1.28]]) Y.kutu(G, a, .06, .0, b, 2.18, .075, { pah: .004 }); Y.kutu(G, .12, 2.11, 0, 1.28, 2.18, .075, { pah: .004 }); const KM = M.ahsapBoya(0x5b3f30); Y.kutu(KM, .19, .06, 0, 1.21, 2.11, .055, { pah: .004 }); for (const y of [.25, .87, 1.49]) Y.kutu(KM, .30, y, .05, 1.10, y + .48, .068, { pah: .008 }); Y.kutu(M.galvaniz(), 1.10, 1.04, .05, 1.16, 1.20, .065, { pah: .003 }); Y.cubuk(M.galvaniz(), V(1.13, 1.13, .10), V(1.01, 1.13, .10), .022, .022, { pah: .004 });
        const N = 7, y = (t) => 2.72 - .42 * t * t, z = (t) => .02 + 1.15 * t, Sd = M.plastik(0x3c4347, .25); for (let i = 0; i < N; i++) { const a = i / N, b = (i + 1) / N; Y.cubuk(Sd, V(.70, y(a) + .03, z(a)), V(.70, y(b) + .03, z(b)), 2.1, .012, { pah: 0, yan: V(1, 0, 0) }); }
        for (const x of [-.33, .70, 1.73]) { const L = []; for (let i = 0; i <= N; i++) L.push(V(x, y(i / N), z(i / N))); Y.boru(G, L, .02, { egri: 1, seg: 6, n: 14 }); Y.boru(G, [V(x, 2.18, .03), V(x, 2.28, .55), V(x, y(.95), z(.95))], .016, { egri: 1, seg: 6, n: 10 }); Y.kutu(G, x - .03, 2.12, 0, x + .03, 2.78, .025, { pah: .003 }); } Y.cubuk(G, V(-.36, y(1) + .01, z(1)), V(1.76, y(1) + .01, z(1)), .045, .03, { pah: .004 });
        // pencere üstünde iki beyaz çamaşır kolu
        for (const x of [-1.0, -4.72]) { Y.cubuk(MT(), V(x, H - .16, 0), V(x, H - .20, .95), .05, .05, { pah: .004, renk: 0xe6e8e6 }); Y.kutu(MT(), x - .05, H - .24, 0, x + .05, H - .08, .02, { pah: .003, renk: 0xe6e8e6 }); }
      });
      // çatı: iki baca, çanak ve anten demiri, küçük çatı kapağı
      e.baca(-4.0, -.7, .75, { renk: 0xcac7be, r: .19 }); e.baca(.55, -.75, .22, { renk: 0xb9b6ad, r: .3, sapka: 0 }); e.baca(2.6, -2.7, .3, { renk: 0xb9b6ad, r: .17, sapka: 0 });
      const yt = e.catiY(1.25, 0); e.canak(1.25, yt + .12, 0, .32, .46); const DR = M.galvaniz(); Y.silindir(DR, .72, yt - .05, 0, .02, .02, .62, 8); Y.cubuk(DR, V(.12, yt + .42, 0), V(1.27, yt + .42, 0), .03, .03, { pah: 0 }); Y.cubuk(DR, V(.12, yt + .34, 0), V(.12, yt + .56, 0), .025, .025, { pah: 0 }); Y.cubuk(DR, V(.72, yt + .52, 0), V(1.25, yt + .14, 0), .02, .02, { pah: 0 });
      const KP = M.metalM(0x6f3d33, { puruz: .6 }); Y.it(-1.3, e.catiY(-1.3, 3.1) + .07, 3.1, 0, () => { Y.kutu(KP, -.48, -.06, -.30, .48, .07, .30, { pah: .01 }); Y.kutu(KP, -.52, .06, -.33, .52, .085, .34, { pah: .008 }); }, Math.atan(.45));
    } });
  // bahçenin arka solunda gri mavi küçük kulübe
  ev('n4b', 249.5, 56.2, 3.3, 2.7, BAK, { on2: 1, avluI: 0, oto: 0, h: 1.95, sub: .1, renk: 0x8996a0, siva: SVT(), kor: 1, cati: { t: 'tek', renk: 0xa08a78, s: .3, yuk: .45, oluk: 0, pas: .2 }, on: [[P(.65, .6, .5, 1.1, { kn: 1, sove: 0xe4e6e4 })]], sol: [[]], sag: [[]], arka: [[]] });
}

/** evin çevresinde beton yürüme yolu; kapıdan sağ yana araba yolu */
export function alan({ AVLU, YOL, nk }) { const I = YOL.izmit, w = W / 2, d = D / 2;
  AVLU.push({ P: [q(-w - 2.4, -d - .9), q(w + 1.5, -d - .9), q(w + 1.5, d + 1), q(-w - 2.4, d + 1)], tur: 'beton' });
}

/** koyu yeşil yapay çim pano: arkada ince dikmeler */
const cim = (Y, x0, x1, y0, y1, renk = 0x86a688) => { const L = x1 - x0, n = Math.max(1, Math.round(L / 2)); for (let i = 0; i <= n; i++) Y.kutu(MT(), x0 + L * i / n - .02, y0, -.05, x0 + L * i / n + .02, y1, -.012, { pah: 0, renk: SIYAH }); Y.kutu(M.cimCitM(), x0, y0, -.012, x1, y1, .03, { pah: .01, renk }); };
const KAPI = [264.05, 76.0], SON = [271.4, 71.8];
export function cevre(bl, { boyunca, nk, YOL }) { const I = YOL.izmit, d0 = 9.4, bas = I.nokta(804.35, d0).slice(0, 2);
  const TAS = { h: .82, kal: .32, m: M.tasM('moloz'), renk: 0xb4a899, harp: 0xa79d8b }, yol = boyunca(I, bas, KAPI, d0, 5), Yb = bl(255, 70);
  bahceDuvar(Yb, yol, TAS);
  // iki sıra yeşil çim çit, arada ek yeri
  for (let i = 0; i < yol.length - 1; i++) { const A = yol[i], B = yol[i + 1], L = Math.hypot(B[0] - A[0], B[1] - A[1]); Yb.it(A[0], 0, A[1], yon(B[0] - A[0], B[1] - A[1]), () => { cim(Yb, 0, L, .86, 1.40); Yb.it(0, 0, .022, 0, () => cim(Yb, 0, L, 1.38, 1.94, 0x789a7c)); }); }
  // sağ uçta: çim kaplı sabit pano + sürgülü araba kapısı + yaya kapısı
  const s1 = I.sYak(...SON), nok = (s) => I.nokta(s, d0).slice(0, 2), H = 1.86, D2 = M.metalM(0x2b2f32, { puruz: .5 });
  const ara = (u) => { const a = yol[yol.length - 1], b = nok(s1), t = u / Math.hypot(b[0] - a[0], b[1] - a[1]); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }; // düz çizgide: yol ekseninin kırığında aralık kalmasın
  const pano = (a, b, kol) => { const A = ara(a), B = ara(b), L = Math.hypot(B[0] - A[0], B[1] - A[1]); Yb.it(A[0], 0, A[1], yon(B[0] - A[0], B[1] - A[1]), () => { for (const x of [0, L - .05]) Yb.kutu(D2, x, -.05, -.03, x + .05, H, .03, { pah: .004 }); for (const y of [.07, H - .05]) Yb.kutu(D2, .05, y, -.025, L - .05, y + .05, .025, { pah: .004 }); cim(Yb, .05, L - .05, .10, H - .04); if (kol) for (const z of [-1, 1]) { Yb.kutu(M.galvaniz(), L - .20, .98, z > 0 ? .02 : -.05, L - .15, 1.16, z > 0 ? .05 : -.02, { pah: .003 }); Yb.cubuk(M.galvaniz(), V(L - .175, 1.09, z * .07), V(L - .30, 1.09, z * .07), .02, .02, { pah: .003 }); } Yb.engel(0, -.06, L, .06); }); };
  const uc = yol[yol.length - 1], son = nok(s1), uz = Math.hypot(son[0] - uc[0], son[1] - uc[1]); pano(.18, .70); pano(.74, uz - 1.16); pano(uz - 1.12, uz, 1);
  // duvarın önünde elektrik dağıtım panosu
  { const [px, pz] = nk(I, [255.75, 71.03], 8.98), Y = bl(px, pz), n = I.nokta(I.sYak(px, pz), 0), PB = M.plastik(0xc9c5b8, .6); Y.it(px, 0, pz, Math.atan2(n[0] - px, n[1] - pz), () => { Y.kutu(HB(), -.36, -.10, -.19, .36, .10, .19, { pah: .01 }); Y.kutu(PB, -.33, .10, -.17, .33, 1.38, .16, { pah: .012 }); Y.kutu(PB, -.36, 1.38, -.20, .36, 1.44, .20, { pah: .016 }); Y.kutu(PB, -.30, .50, .155, .30, 1.35, .175, { pah: .006 }); Y.kutu(PB, -.30, .13, .155, .30, .48, .175, { pah: .006 }); Y.kutu(PL(), -.275, 1.02, .172, -.215, 1.18, .20, { pah: .006, renk: SIYAH }); Y.kutu(M.galvaniz(), -.275, .72, .172, -.225, .90, .19, { pah: .004 }); Y.it(0, 0, .176, 0, () => { Y.levha(PL(), [[-.07, 1.14], [.07, 1.14], [0, 1.27]], .003, [], { renk: 0x1c1c1c }); Y.it(0, 0, .003, 0, () => Y.levha(PL(), [[-.055, 1.149], [.055, 1.149], [0, 1.253]], .003, [], { renk: 0xf0c020 })); }); Y.engel(-.36, -.2, .36, .2); }); }
}
export const agaclar = { meyve: [[255.7, 68.2, .56]], meyve1: [[263.8, 73.2, .52]], cali: [[251.6, 66.6, .5]] };
