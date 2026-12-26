// i3: üç katlı beyaz apartman. Cadde yüzünde boydan boya iki gri-mor balkon, Yazgan yanında dışa taşan orta bölüm ve loca açıklıklı kalkan.
import * as M from '../malzeme.js';
import { V } from '../geo.js';
import { yon, duvar } from '../evler.js';
import { P, KP, BK, GR, LO, SVT, HB } from '../yapi.js';
import { AH, MT, blokM } from '../ayrinti.js';
import { catiKur } from './izmit.js';
export const kimler = ['i3'];
const F = [.5644, -.8255], W = 11.3, D = 13.4, O = [242.04, 86.45]; // O: ön duvarın ortası
/** ev ekseninden dünyaya: s sağa, t ön duvardan öne */
const dun = (s, t) => [O[0] + F[1] * s + F[0] * t, O[1] - F[0] * s + F[1] * t];
const BEYAZ = 0xf0eeea, BANT = 0xa89d9b, BORDO = 0x5c2429, TAS = 0x858488, KAHVE = 0x5a3524, SAC = 0x7e343a;
const SUB = .5, KH = 2.85, K1 = SUB + KH, K2 = K1 + KH, H = K2 + KH, YAN = 1.06, ON = 1.09, EG = .39, SC = 1.45;
/** gri taş şerit, aralarında beyaz derz */
const serit = (Y, x0, x1, y0, y1, z = 0) => { Y.kutu(SVT(), x0, y0, z - .01, x1, y1, z + .022, { pah: 0, renk: 0xf4f2ee }); const n = Math.max(1, Math.round((y1 - y0) / .31)), a = (y1 - y0) / n; for (let i = 0; i < n; i++) Y.kutu(SVT(), x0 + .004, y0 + i * a + .018, z, x1 - .004, y0 + (i + 1) * a - .018, z + .042, { pah: .008, renk: TAS }); };
/** taş söve: iki yan şerit, altı kavisli üst taş, krem kemer, kilit taşı */
const sove = (Y, x, w, y0, yt, z = 0) => { const a = w / 2 + .03, A = a + .19, T = yt + .36; serit(Y, x - A, x - a, y0, T - .16, z); serit(Y, x + a, x + A, y0, T - .16, z);
  const yay = (d) => { const S = []; for (let i = 0; i <= 10; i++) { const u = i / 10 * 2 - 1; S.push([x + u * a, yt + .05 + d + .11 * (1 - u * u)]); } return S; };
  Y.it(0, 0, z - .01, 0, () => { Y.levha(SVT(), [...yay(.03), [x + a, T - .15], [x + A, T - .15], [x + A, T], [x - A, T], [x - A, T - .15], [x - a, T - .15]], .055, [], { renk: TAS }); Y.levha(SVT(), [[x - a, yt - .02], [x + a, yt - .02], ...yay(.035).reverse()], .085, [], { renk: 0xeae4d6 }); });
  Y.kutu(SVT(), x - .045, T - .17, z, x + .045, T + .09, z + .075, { pah: .01, renk: 0xf6f4f0 }); for (const s of [-1, 1]) Y.kutu(SVT(), x + s * (a + .095) - .06, T - .13, z, x + s * (a + .095) + .06, T - .02, z + .06, { pah: .01, renk: 0xf6f4f0 }); };
/** duvardan saçağa/balkona incelen beyaz konsol kiriş (yüz ekseninde) */
const konsol = (Y, x, y, der, dip = .32, w = .2) => Y.it(x + w / 2, 0, 0, -Math.PI / 2, () => Y.levha(SVT(), [[0, y - dip], [der, y - .05], [der, y + .02], [0, y + .02]], w, [], { renk: BEYAZ }));
const lamba = (Y, x, y, z) => { Y.silindir(MT(), x, y - .05, z, .05, .05, .05, 10, { renk: 0x8a6a48 }); Y.silindir(M.plastik(0xf2efe6, .3), x, y - .15, z, .045, .075, .10, 12); };

export function evler(ev) {
  const [cx, cz] = dun(0, -D / 2), pen = (x, w, o) => BK(x, w, 2.3, { dog: KAHVE, ...o }), DK = { dog: KAHVE, sv: 0 };
  const fy = (x, z) => H + .06 + EG * (D / 2 + SC - Math.abs(z));
  ev('i3', cx, cz, W, D, F, { on2: 1, avluI: 1, gorHep: ['on', 'sag'], kat: 3, h: KH, sub: SUB, renk: BEYAZ, siva: SVT(), dog: KAHVE, subRenk: 0xb9aea6, cati: { t: 'yok', eg: EG, s: SC, fy },
    on: [[LO(-4.3, 1.95, 2.5, { der: 1.2, kork: 0, renk: 0xd8d5cf, ic: [KP(.2, 1, 2.1, { renk: KAHVE })] }), GR(-1.5, 1.4, 2.6, { renk: 0x6c6868 }), LO(1.3, 1.55, 2.52, { der: 1.1, kork: 0, renk: 0xd8d5cf, ic: [KP(-.2, .95, 2.05, { renk: 0x55595c, cam: true })] }), GR(3.9, 1.4, 2.6, { renk: 0x6c6868 })],
      [pen(-1.08, 2.35, { kn: 3 }), pen(3.36, 1.6, { kn: 3 })], [pen(-1.6, 1.42, { kn: 2 }), pen(-.28, .66, { kn: 1 }), pen(3.22, 1.38, { kn: 2 })]],
    sag: [[P(-3.15, 1.25, 1.3, .85, DK), P(0, 1.3, 1.3, .85, DK), P(3.2, 1.5, 1.3, .85, DK), KP(5.75, .95, 2.1, { renk: 0x54352a, sun: 0 })], [pen(-4.5, 2.4, { kn: 3 }), pen(4.3, 1.9)], [pen(-4.5, 2.4, { kn: 3 }), pen(4.3, 1.9)]],
    sol: [[P(-2, .8, .8, 1.4, DK)], [P(-2.4, 1.1, 1.2, 1, DK), P(3, 1.1, 1.2, 1, DK)], [P(-2.4, 1.1, 1.2, 1, DK), P(3, 1.1, 1.2, 1, DK)]],
    balkon: [1, 2].flatMap((kat) => [{ x0: -W / 2, x1: W / 2 + YAN, der: ON, kat, kork: 'duvar', kh: .9, renk: BANT, doseme: 0 }, { yuz: 'sag', x0: -D / 2, x1: -2.5, der: YAN, kat, kork: 'duvar', kh: .9, renk: BANT, doseme: 0, yanAcik: ['sol', 'sag'] }, { yuz: 'sag', x0: 2.2, x1: D / 2, der: YAN, kat, kork: 'duvar', kh: .9, renk: BANT, doseme: 0, yanAcik: ['sol'] }]),
    ek: (e) => { const Y = e.Y, X = W / 2, Z = D / 2, S = SVT();
      // --- çatı: caddeye paralel mahya, geniş beyaz saçak altı, bordo alın
      catiKur(e, { x: .5, w: 10, d: D, H, t: 'sac', ek: 'x', renk: SAC, s: SC, sz: 1.85, eg: EG, oluk: 0, kalkan: 0x8f8b86, pas: .01 });
      const x0 = -X - .7, x1 = X + YAN + .65, zs = Z + SC, tp = H + .04 + zs * EG, ku = (x) => tp - .07 - Math.abs(x) * EG; Y.kutu(S, x0 + .05, H - .07, -zs + .05, x1 - .05, H + .02, zs - .05, { pah: 0, renk: 0xf4f2ee });
      const B = M.metalM(BORDO, { puruz: .45, metal: .12 }), n = Math.atan(EG); for (const s of [1, -1]) { Y.kutu(B, x0, H - .09, s * zs - .02, x1, H + .13, s * zs + .02, { pah: .005 }); for (const x of [x0, x1]) Y.cubuk(B, V(x, H + .02, s * zs), V(x, tp + .02, 0), .24, .035, { yan: V(0, Math.cos(n), s * Math.sin(n)) }); }
      e.oluklar([[x0, zs + .09, x1, zs + .09]], H + .1, BORDO, [], 0);
      for (const s of [1, -1]) { const a = s > 0 ? x1 - .16 : x0 + .16, b = s * (X - .3); Y.boru(M.plastik(0xf0eee9, .5), [V(a, H + .04, zs + .08), V(a, H - .12, zs - .02), V(b, H - .5, Z + .1), V(b, H - .7, Z + .07), V(b, .1, Z + .07)], .042, { seg: 9, don: .08 }); }
      // --- kalkanlar: sağdaki öne taşar, iki loca açıklığı
      const KS = [[-zs + .1, H], [zs - .1, H], [zs - .1, ku(zs - .1)], [0, ku(0)], [-zs + .1, ku(zs - .1)]], LK = [[[-3.35, H + 1], [-.06, H + 1], [-.06, H + 1.96], [-2.9, H + 1.96], [-3.35, H + 1.78]], [[.25, H + 1], [3.9, H + 1], [3.9, H + 1.56], [2.9, H + 1.96], [.25, H + 1.96]]];
      e.yuz('sag', () => { Y.it(0, 0, YAN - .2, 0, () => Y.levha(S, KS, .2, LK, { renk: BEYAZ })); for (const [a, c] of LK) Y.kutu(S, a[0] - .05, H + .95, YAN - .24, c[0] + .05, H + 1, YAN + .04, { pah: .008, renk: 0xf6f4f0 }); Y.kutu(S, 2.9, H + 1, YAN - .16, 2.98, H + 1.9, YAN - .08, { pah: 0, renk: BEYAZ });
        for (const s of [1, -1]) Y.cubuk(M.tahtaM(0x8a6a50), V(s * (zs - .2), ku(zs - .2) - .02, .3), V(0, ku(0) - .02, .3), 1.5, .03, { yan: V(0, 0, 1), pah: 0 });
        Y.it(0, ku(0) - .62, YAN, 0, () => { const C = []; for (let i = 0; i < 24; i++) C.push([.26 * Math.cos(i / 24 * 6.283), .19 * Math.sin(i / 24 * 6.283)]); Y.levha(S, C, .03, [], { renk: 0x8a8785 }); for (let i = -2; i <= 2; i++) Y.kutu(S, -.2, i * .06 - .012, .03, .2, i * .06 + .012, .045, { pah: 0, renk: 0xe9e6e0 }); }); });
      e.yuz('sol', () => Y.it(0, 0, -.2, 0, () => Y.levha(S, KS, .2, [], { renk: BEYAZ })));
      const AK = { cam: 1, dog: KAHVE, m: AH(), renk: 0x5f2e27, catiRenk: SAC }; e.catiPen(.55, Z - .9, { ...AK, w: 4.9, h: 1.25, eg: .24, s: .45, pw: 3.8, ph: .72 }); e.catiPen(.5, -Z + .1, { ...AK, ry: Math.PI, w: 4.6, h: 1.6, eg: .3, s: .4, kn: 3 });
      { const [ax, az] = [.55, Z - .45], y = fy(0, Z - .9) + 1.25; for (const s of [1, -1]) { Y.cubuk(B, V(ax + s * 2.9, y - .06, az + .02), V(ax, y + .62, az + .02), .2, .03, { yan: V(s * .23, .97, 0) }); for (let i = 1; i < 6; i++) { const x = ax + s * i * .5, yy = y + .59 - i * .5 * .24; Y.kutu(AH(), x - .035, yy - .16, az - .5, x + .035, yy - .06, az, { pah: 0, renk: 0x6b3a2c }); } } }
      e.baca(3.7, -4.6, .9);
      // --- balkon ve saçak konsolları, tavan lambaları, köşe taşları
      const dos = (ad, a, b, der) => e.yuz(ad, () => { for (const k of [K1, K2]) Y.kutu(S, a, k - .176, -.02, b, k, der - .014, { pah: 0, renk: BEYAZ }); }); dos('on', -X + .014, X + YAN - .014, ON); dos('sag', -Z, -2.5, YAN); dos('sag', 2.2, Z - .014, YAN);
      e.yuz('on', () => { for (const y of [K1 - .17, K2 - .17]) for (const x of [-5.5, -3.3, 1.15, 5.5]) konsol(Y, x, y, ON - .1); for (const x of [-5.5, -3.3, 1.15, 5.5]) konsol(Y, x, H - .07, SC - .12, .3); for (const y of [K2 - .17, H - .07]) for (const x of [-1.1, 3.3]) lamba(Y, x, y, .62); lamba(Y, -4.4, K2 - .17, .62);
        for (const s of [-1, 1]) serit(Y, s > 0 ? X - .17 : -X, s > 0 ? X : -X + .17, K1, H - .08);
        sove(Y, -1.08, 2.35, K1, K1 + 2.34); sove(Y, 3.36, 1.6, K1, K1 + 2.34); sove(Y, -.96, 2.7 - .02, K2, K2 + 2.34); sove(Y, 3.22, 1.38, K2, K2 + 2.34);
        for (const k of [K1, K2]) for (const s of [-1, 1]) { const xk = s > 0 ? X + YAN : -X; for (let i = 0; i < 5; i++) { const w = i % 2 ? .2 : .26, y = k - .15 + i * .208; Y.kutu(S, s > 0 ? xk - w : xk - .022, y, ON - .1, s > 0 ? xk + .022 : xk + w, y + .19, ON + .022, { pah: .01, renk: 0xf4f2ee }); Y.kutu(S, s > 0 ? xk - .1 : xk - .022, y, ON - (i % 2 ? .26 : .2), s > 0 ? xk + .022 : xk + .1, y + .19, ON - .1, { pah: .01, renk: 0xf4f2ee }); } }
        Y.kutu(M.plastik(0x26282a, .5), -3.02, 5.5, 0, -2.82, 5.66, .09, { pah: .008 }); Y.boru(M.plastik(0x33363a, .6), [V(-5.4, 5.72, .03), V(-4.3, 5.42, .03), V(-3.02, 5.6, .05)], .011, { egri: 1, seg: 5, n: 12 }); Y.boru(M.plastik(0x33363a, .6), [V(-2.92, 5.66, .05), V(-2.95, 5.95, .05), V(-3.05, 6.03, .5)], .011, { seg: 5 });
        for (let x = -X; x < X - .1; x += .42) Y.kutu(M.plastik(0xffffff, .35), x, .02, .02, Math.min(X, x + .41), .44, .05, { pah: .003, renk: Math.round(x * 2.4) % 2 ? 0x7d3f30 : 0x87483a }); }); Y.it(0, 0, -1.1, 0, () => e.klima('on', 1.62, 2.28));
      // --- Yazgan yüzü
      e.yuz('sag', () => { const G = M.plastik(0xffffff, .35), T1 = 0x7d3f30, T2 = 0x9c6249, KM = M.metalM(KAHVE, { puruz: .5 }), CM = M.plastik(0x26343c, .08);
        for (const y of [K1 - .17, K2 - .17, H - .07]) { konsol(Y, -Z + .12, y, YAN - .1); konsol(Y, Z - .12, y, YAN - .1); } for (const y of [K2 - .17, H - .07]) { lamba(Y, -4.5, y, .55); lamba(Y, 4.2, y, .55); } for (const [a, b] of [[-Z, -Z + .17], [Z - .17, Z]]) serit(Y, a, b, K1, H - .08);
        sove(Y, -4.5, 2.4, K1, K1 + 2.34); sove(Y, -4.5, 2.4, K2, K2 + 2.34);
        // dışa taşan orta bölüm
        const a0 = -2.5, a1 = 2.2, y0 = K1 - .17, xc = (a0 + a1) / 2, U = (a1 - a0) / 2, wx = .2 - xc, pw = 1.6, L = [K1 + .98, K2 + .98]; Y.kutu(S, a0, y0, -.02, a0 + .18, H, YAN - .2, { pah: 0, renk: BEYAZ }); Y.kutu(S, a1 - .18, y0, -.02, a1, H, YAN - .2, { pah: 0, renk: BEYAZ }); Y.kutu(S, a0, y0 - .02, -.02, a1, y0 + .1, YAN, { pah: .008, renk: BEYAZ });
        e.yer(xc, 0, YAN, 0, () => { duvar(Y, S, -U, U, y0, H, .2, L.map((y) => [wx - pw / 2, y, wx + pw / 2, y + 1.36]), { renk: BEYAZ }); for (const y of [K1, K2]) e.oge(P(wx, pw, 1.36, .98, { kn: 3, ...DK }), y, true, 1); for (const y of L) sove(Y, wx, pw, y - .04, y + 1.36);
          for (const s of [-1, 1]) { serit(Y, s < 0 ? -U : U - .17, s < 0 ? -U + .17 : U, y0 + .02, H - .02); serit(Y, wx + s * (pw / 2 + .125) - .095, wx + s * (pw / 2 + .125) + .095, K1 + 2.76, K2 + .92); } for (let i = 0; i < 5; i++) Y.kutu(S, wx - pw / 2, K1 + 2.86 + i * .2, 0, wx + pw / 2, K1 + 2.89 + i * .2, .02, { pah: 0, renk: 0x9a9a9c }); Y.kutu(HB(), wx - pw / 2 - .05, L[1] - .06, 0, wx + pw / 2 + .05, L[1], .09, { pah: .008 }); });
        // arkada camlı balkon
        { const yb = K2 + .95, yt = H - .1, z = YAN - .08, b0 = 2.26, b1 = 5.4; Y.kutu(CM, b0, yb, z - .01, b1, yt, z + .01, { pah: 0 }); for (const y of [yb, yb + 1.1, yt - .06]) Y.kutu(KM, b0, y, z - .035, b1, y + .06, z + .035, { pah: .005 }); for (let i = 0; i <= 4; i++) { const x = b0 + i * (b1 - b0 - .06) / 4; Y.kutu(KM, x, yb, z - .035, x + .06, yt, z + .035, { pah: .005 }); } Y.kutu(CM, b1 - .04, K2, .02, b1 - .02, yt, z, { pah: 0 }); for (const u of [.02, .5]) Y.kutu(KM, b1 - .06, K2, u, b1, yt, u + .06, { pah: 0 }); }
        // çini etek
        const kapi = [5.2, 6.3]; for (let j = 0; j < 3; j++) for (let x = -Z; x < Z - .05; x += .4467) { const x2 = Math.min(Z, x + .437); if (x2 > kapi[0] && x < kapi[1]) continue; const y = .02 + j * .4; Y.kutu(G, x, y, 0, x2, y + .39, .05, { pah: .003, renk: (j + Math.round(x / .4467)) % 2 ? T1 : 0x87483a }); if (x2 - x > .4) Y.it((x + x2) / 2, y + .195, .05, 0, () => { Y.kutu(G, -.13, -.13, 0, .13, .13, .005, { pah: 0, renk: T2 }); Y.kutu(G, -.095, -.095, .005, .095, .095, .008, { pah: 0, renk: T1 }); }, 0, Math.PI / 4); }
        for (const [x, w] of [[-3.15, 1.25], [0, 1.3], [3.2, 1.5]]) { Y.kutu(M.metalM(0x3a3533, { puruz: .6 }), x - w / 2 - .03, SUB + 2.17, 0, x + w / 2 + .03, 3.14, .05, { pah: .008 }); Y.kutu(HB(), x - w / 2 - .06, SUB + .78, 0, x + w / 2 + .06, SUB + .84, .1, { pah: .008 }); }
        Y.kutu(M.metalM(0x24418c, { puruz: .4 }), -5.85, 2.2, 0, -5.35, 2.45, .015, { pah: .003 }); Y.kutu(M.metalM(0xd8d6d0, { puruz: .4 }), -5.78, 2.31, .015, -5.42, 2.34, .017, { pah: 0 }); Y.boru(M.plastik(0x33363a, .6), [V(-6.2, 3.1, .03), V(-6.2, 1.3, .03)], .012, { seg: 5 }); Y.kutu(M.plastik(0x6a4a3a, .5), -6.34, 2.7, 0, -6.06, 3.0, .12, { pah: .01 }); });
      e.saksilar('sag', -3, -3, K1, .5, 1, { r: .17, boy: 1.3 }); } });
}

/** yan geçit: ev ile Yazgan Sokak arası parke */
export function alan({ AVLU }) { AVLU.push({ P: [dun(5.6, 1), dun(8.5, 1), dun(8.3, -4.3), dun(6, -4.3), dun(7.4, -14), dun(5.6, -14)], tur: 'parke' }); }

export const agaclar = { dis2: [[...dun(9.3, -1.5), .5]], meyve: [[...dun(9.3, -3.6), .8]] };

/** kaldırım kenarında yeşil yapay çim panolar, demir ayaklar, beton kutu */
export function cevre(bl) { const Y = bl(...dun(0, 1.3)), DM = M.metalM(0x23322a, { puruz: .55 }), PS = M.metalM(0x6a4231, { puruz: .7 });
  const pano = (a, b, y0, y1, n, m) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); Y.it(a[0], 0, a[1], yon(b[0] - a[0], b[1] - a[1]), () => { for (let i = 0; i <= n; i++) { const x = .03 + (L - .06) * i / n; Y.kutu(m, x - .025, -.1, -.075, x + .025, y1 + .03, -.025, { pah: .003 }); } for (const y of [y0 + .1, (y0 + y1) / 2, y1 - .1]) Y.kutu(m, 0, y - .018, -.05, L, y + .018, -.014, { pah: 0 }); Y.kutu(M.cimCitM(), 0, y0, -.012, L, y1, .035, { pah: .012 }); Y.engel(0, -.1, L, .1); }); };
  const A = dun(-5.65, 1.42), O2 = dun(1.2, 1.3), B = dun(5.68, 1.22); pano(A, O2, .12, 1.95, 3, DM); pano(O2, B, .15, 1.93, 2, DM); pano(dun(5.8, 1.2), dun(7.15, 1.0), .05, 1.42, 1, DM);
  { const q = dun(5.74, 1.16); Y.silindir(PS, q[0], -.1, q[1], .03, .03, 3.26, 8); }
  // geçitle sokak arasında alçak briket duvar ve beton dikmeler
  { const a = dun(9.95, .5), b = dun(10.05, -3.1), L = Math.hypot(b[0] - a[0], b[1] - a[1]); Y.it(a[0], 0, a[1], yon(b[0] - a[0], b[1] - a[1]), () => { Y.kutu(blokM(), 0, -.1, -.09, L, .42, .09, { pah: .01, renk: 0xb3ab9c }); for (const [x, h] of [[.1, 1.12], [L / 2, 1.05], [L - .1, 1.15]]) { Y.kutu(HB(), x - .06, -.1, -.1, x + .06, h, .1, { pah: .015, renk: 0xc9c4b6 }); Y.kutu(HB(), x - .035, h, -.06, x + .035, h + .07, .06, { pah: .02, renk: 0xc9c4b6 }); } Y.engel(0, -.1, L, .1); }); }
  const k = dun(-.5, 1.72); Y.it(k[0], 0, k[1], yon(F[1], -F[0]) + .05, () => { Y.kutu(HB(), -.19, -.05, -.16, .19, .4, .16, { pah: .025, renk: 0xd6cfbf }); Y.kutu(HB(), -.21, .4, -.18, .21, .46, .18, { pah: .015, renk: 0xe2dccd }); });
}
