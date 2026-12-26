// i1: sarı iki katlı ev — kahve kiremitli beşik çatı, eskimiş tahta kalkan caddeye bakar
import * as M from '../malzeme.js';
import * as K from '../sokak.js';
import { V, rastgele } from '../geo.js';
import { duvar } from '../evler.js';
import { P, KP, BK, LO, SV, HB, konteyner } from '../yapi.js';
import { PL } from '../ayrinti.js';
import { yerel } from './izmit.js';
export const kimler = ['i1'];
const X0 = 285.1, Z0 = 118.0, BAK = [.609, -.793], SARI = 0xe3cc74, SARI2 = 0xc6ab4a, BEYAZ = 0xefece3, KAHVE = 0x6b3a26, CIK = .42;

/** herhangi bir yüzde duvardan taşan, içine açıklık konabilen hacim */
const cikma = (e, ad, x0, x1, y0, y1, der, o = {}) => e.yuz(ad, () => { const Y = e.Y, m = e.o.siva, renk = o.renk ?? BEYAZ, X = (x1 - x0) / 2, A = o.ac || [];
  e.yer((x0 + x1) / 2, 0, der, 0, () => { duvar(Y, m, -X, X, y0, y1, .16, A.map((q) => [q.x - q.w / 2, y0 + q.y, q.x + q.w / 2, y0 + q.y + q.h]), { renk }); for (const q of A) e.oge(q, y0, true, 1); });
  Y.kutu(m, x0, y0, -.02, x0 + .15, y1, der - .16, { pah: 0, renk: o.solR ?? renk }); Y.kutu(m, x1 - .15, y0, -.02, x1, y1, der - .16, { pah: 0, renk });
  if (o.alt) Y.kutu(m, x0, y0 - .16, -.02, x1, y0, der, { pah: .008, renk: o.alt }); });

export function evler(ev, R) { const { KH } = R; const ust = { dog: KAHVE, kn: 3 }, bz = { dog: 0xf1f0ec, kn: 2 };
  ev('i1', X0, Z0, 11.7, 12.5, BAK, { on2: 1, avluI: 0, kat: 2, h: 2.85, sub: .45, renk: SARI, yuzRenk: { sag: [BEYAZ, SARI] }, dog: KAHVE, sove: SARI2, soveG: .14, gorHep: ['on', 'sag'], subRenk: 0xb9ad84,
    cati: { t: 'besik', ek: 'z', tur: KH, s: .55, eg: .42, kalkanM: M.tahtaM(0x8d8378, { isik: 3.2 }), ahsap: 0x5a4032, oluk: 0 },
    on: [[P(-3.45, 1.5, 1.28, .95, bz), P(-.46, .5, .5, 1.75, { dog: 0xf1f0ec, kn: 1, sv: 0 }), P(2.5, 1.6, 1.28, .95, bz)], [P(-3.46, 2.1, 1.5, .9, ust), P(-.55, .55, .6, 1.8, { dog: 0x5a3324, kn: 1, sv: 0 }), P(2.76, 2.2, 1.55, .88, ust)]],
    sag: [[P(1.05, 1.5, 1.5, .8, { ...bz, sv: 0 }), KP(3.1, 1, 2.1, { renk: 0x5a3324, sun: 0 })], [P(-4.45, 2.2, 1.45, .9, ust), LO(.52, 5.8, 2.6, { der: 1.35, kork: 0, renk: SARI, ic: [BK(-1.75, 1.9, 2.2, { dog: KAHVE, kn: 3 }), BK(.6, 1.3, 2.2, { dog: KAHVE, kn: 2 }), P(2.2, .8, 1.3, .9, { dog: KAHVE, kn: 1 })] })]],
    sol: [[P(-3.6, 1.4, 1.25, .95, bz), P(1.6, 1.4, 1.25, .95, bz)], [P(-3.6, 1.6, 1.45, .9, { dog: KAHVE, kn: 2 }), P(.2, .6, .6, 1.7, { dog: KAHVE, kn: 1 }), P(3.6, 1.6, 1.45, .9, { dog: KAHVE, kn: 2 })]],
    arka: [[P(-3, 1.4, 1.25, .95, bz), P(2.6, 1.4, 1.25, .95, bz)], [P(-3, 1.6, 1.4, .9, { dog: KAHVE, kn: 2 }), P(2.6, 1.6, 1.4, .9, { dog: KAHVE, kn: 2 })]],
    balkon: [{ yuz: 'sag', kat: 1, x0: -2.4, x1: 3.46, der: CIK, kork: 'boru', demir: 0xb9bdbe, yanAcik: ['sag'], altRenk: 0xe9e5da }],
    ek: (e, Y) => { const H = e.H, r = rastgele(118), tp = H + .04 + (11.7 / 2 + .55) * .42 - .06;
      for (const [x, z] of [[1, 2.9], [-1.6, 2.5], [1.2, -1.3], [-1.3, -1.6]]) e.baca(x, z, .75, { r: .2, renk: 0xa89f90 });
      e.oluklar([[6.45, 6.8, 6.45, -6.8], [-6.45, -6.8, -6.45, 6.8]], H + .02, 0x5b2f28, [], .55);
      { const p = PL(), B = (q) => Y.boru(p, q, .045, { seg: 9, renk: 0xcdb765 }); B([V(6.44, H - .04, 5.35), V(5.94, H - .9, 6.1), V(5.92, H - 1.15, 6.14), V(5.92, .05, 6.14)]); B([V(-6.44, H - .04, 5.6), V(-5.94, H - .8, 6.05), V(-5.92, H - 1.05, 6.08), V(-5.92, .05, 6.08)]);
        for (const q of [1, -1]) for (const yy of [1.2, 3.4, 4.9]) Y.kutu(p, q > 0 ? 5.84 : -5.98, yy, 6.05, q > 0 ? 5.98 : -5.84, yy + .035, 6.2, { pah: .004, renk: 0xb7a358 }); }
      const vas = (x, w, y0, h) => { const m = M.dograma(KAHVE); Y.kutu(m, x - w / 2 + .05, y0 + h * .7, -.13, x + w / 2 - .05, y0 + h * .7 + .06, -.045, { pah: .006 }); }; // pencerelerin üst camı
      e.yuz('on', () => { vas(-3.46, 2.1, 4.2, 1.5); vas(2.76, 2.2, 4.18, 1.55); }); e.yuz('sag', () => { vas(-4.45, 2.2, 4.2, 1.45); Y.kutu(SV(), -2.36, 5.9, -1.33, 3.4, 5.915, -.02, { pah: 0, renk: 0xe9e5da }); });
      // yan yüz: altta beyaz dolgu oda, camlı bölme; üstte beyaz arka oda
      e.yama('sag', -6.25, -5.9, .02, 3.3, SARI);
      cikma(e, 'sag', -5.9, -2.32, 0, 2.98, CIK, { solR: SARI, ac: [P(-1.15, .46, .36, 2.28, { dog: 0x4a4a48, kn: 1, sv: 0 }), P(.75, .46, .36, 2.28, { dog: 0x4a4a48, kn: 1, sv: 0 })] });
      cikma(e, 'sag', -2.32, .02, 0, 3.08, CIK, { ac: [P(0, 2.04, 1.95, .9, { dog: 0x66757c, kn: 4, sv: 0 })] });
      cikma(e, 'sag', 3.46, 6.25, 3.3, H - .2, CIK, { alt: 0xe4e0d6, ac: [P(0, 1.6, 1.45, .85, { dog: KAHVE, kn: 2, sv: 0 })] });
      e.yuz('sag', () => { const C = M.metalM(0x5e3024, { puruz: .6, asinma: { oran: .2, alt: 0x8a6a55 } }), B = SV(), AH = M.ahsapBoya(0x5a3324);
        Y.cubuk(C, V(-4.14, 3.16, -.02), V(-4.14, 3.03, CIK + .16), 3.72, .035, { pah: .006 }); for (let x = -5.95; x <= -2.25; x += .24) Y.cubuk(C, V(x, 3.19, 0), V(x, 3.06, CIK + .17), .035, .03, { pah: .004 });
        Y.kutu(AH, 3.36, 3.32, -1.28, 3.4, 5.4, -.38, { pah: .006 }); // sahanlığın ucundaki kapı
        for (const [a, h] of [[1.95, .95], [2.2, .7]]) Y.kutu(B, a, 0, .02, a + .25, h, CIK + .5, { pah: .01, renk: BEYAZ });
        for (const x of [3.6, 6.1]) Y.kutu(B, x - .11, 0, CIK - .24, x + .11, 3.16, CIK - .02, { pah: .01, renk: BEYAZ }); });
      e.camasir('sag', -1.9, .5, 4.22, CIK + .02, { tohum: 7, renk: [0xb23a4a, 0x86b2d2, 0x8c2440, 0xc9565a] });
      // ön yüz: üst ortadaki yarım kalmış küçük balkon
      e.yuz('on', () => { const S = SV(), BT = HB(), bx0 = -1.6, bx1 = .36, D = 1.4;
        Y.kutu(S, bx0, H - .02, -.02, bx1, H + .09, D, { pah: .012, renk: SARI }); Y.kutu(BT, bx0 - .02, H + .09, 0, bx1 + .02, H + .13, D + .02, { pah: .012, renk: 0x8d8678 });
        for (const [a, b, h] of [[bx0, bx0 + .13, .0], [bx1 - .15, bx1, .1]]) { Y.kutu(S, a, H - .56, -.02, b, H + .1, D - .04, { pah: .012, renk: SARI }); Y.kutu(BT, a - .008, H - .5, D - .05, b + .008, H + .12 + h, D + .015, { pah: .01, renk: 0xc4bca6 }); if (h) Y.kutu(BT, a, H + .1, 0, b, H + .1 + h, D, { pah: .012, renk: 0xa79f8c }); }
        const g = M.galvaniz(); for (const [x, z] of [[-1.53, D - .1], [-1.5, D - .55], [-1.45, D - .95]]) Y.boru(g, [V(x, H - .5, z), V(x, H - .92, z), V(x + .05, H - 1, z), V(x + .1, H - .93, z)], .009, { seg: 6 });
        // kalkanın eskimiş tahtaları
        const T = M.tahtaM(0xffffff, { isik: 4.6 }), RK = [0xa39f9a, 0x95918c, 0xb0aca6, 0x89847e, 0x948878, 0x7d6c5a]; let y = H + .06, i = 0;
        while (y < tp - .3) { const d = r.ar(.16, .23), h = Math.min(5.84, (tp - y - d) / .42 - .05); let x = -h; const n = h > 3 ? 4 : h > 1.4 ? 3 : 1;
          for (let k = 0; k < n; k++) { const b = k === n - 1 ? h : -h + 2 * h * (k + 1) / n + r.ar(-.45, .45), ken = Math.max(Math.abs(x), Math.abs(b)) > h - .1 && h > 1.6; Y.kutu(T, x, y, -.01, b - .008, y + d - .012, r.ar(.014, .032), { pah: .003, cev: 1, renk: ken && r() < .7 ? RK[4 + (i & 1)] : RK[Math.floor(r() * 5)] }); x = b; i++; } y += d; }
        Y.kutu(T, -1.42, H + .16, .02, -1.02, H + 1.05, .06, { pah: .004, cev: 1, renk: 0xc9c4ba }); Y.kutu(T, -1.95, H + .5, .03, -1.44, H + .72, .05, { pah: .004, renk: 0xb9b2a6 }); Y.kutu(T, -1, H + .62, .03, .1, H + .82, .05, { pah: .004, renk: 0xb4ada2 });
        // atık borusu, sıva yaması, kablolar
        const p = PL(); Y.boru(p, [V(.38, .3, .06), V(.38, 3.12, .06), V(.44, 3.18, .03), V(.5, 3.18, -.02)], .035, { seg: 8, renk: 0xd6d4cb });
        const k = 0x24231f; Y.boru(p, [V(5.72, 4.72, .06), V(3.6, 4.25, .045), V(.6, 3.92, .045), V(-2.6, 3.76, .045), V(-5.8, 3.78, .05)], .011, { egri: 1, seg: 5, n: 30, renk: k }); Y.boru(p, [V(-5.8, 3.76, .05), V(-4.2, 3.28, .045), V(-2.2, 3.02, .045), V(-.6, 3.1, .045), V(.34, 3.24, .06)], .009, { egri: 1, seg: 5, n: 24, renk: k }); Y.boru(p, [V(.42, 3.2, .08), V(.55, 2.2, .04), V(.86, .6, .04)], .008, { egri: 1, seg: 5, n: 14, renk: k });
        Y.kutu(M.plastik(0xe8e6df, .5), 1.42, 2.78, -.01, 1.6, 2.98, .06, { pah: .008 }); });
      e.yama('on', 4.72, 4.86, 1.3, 3.08, 0xe9e7df); e.yama('on', 4.86, 5.6, 2.94, 3.08, 0xe9e7df); } }); }

export function alan({ AVLU, nk, YOL }) { const q = yerel(X0, Z0, BAK), I = YOL.izmit; // evin sağı: parke döşeli otopark
  AVLU.push({ P: [nk(I, [285.9, 109.3], -8.8), nk(I, [274, 101], -8.8), q(16.6, -5.6), q(5.8, -6.8)], tur: 'parke' }); }

export function cevre(bl) { const q = yerel(X0, Z0, BAK);
  { const [x, z] = q(6.15, 7.25); konteyner(bl(x, z), x, z, Math.atan2(BAK[0], BAK[1]) - .06, 0x1c5fb4); }
  { const a = q(6.0, -6.4), b = q(7.7, -6.4); K.fileCit(bl(...a), [a, b], 1.9, { duvar: .02 }); } }
