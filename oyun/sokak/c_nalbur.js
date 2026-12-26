// Nalbur binası: basamak basamak öne kayan beş bölüm (A tuğla balkon · B blok kalkan · C alçak saçak · D blok balkon + büyük kalkan · E tabelalı köşe)
// Ölçüler iki sokak görünümü karesi + uydu çatısından birlikte çözüldü: s = cephe boyunca, z = ön duvardan dışarı.
import * as THREE from 'three';
import * as M from '../malzeme.js';
import { V } from '../geo.js';
import { P, KP, BK, VT, SVT, HB, korkuluk, branda } from '../yapi.js';
import { MT, PL, blokM } from '../ayrinti.js';
import { cumba, elArabasi } from './izmit.js';
export const kimler = ['nalbur'];
const F = 1.1, U = (v) => F + v; // dükkân döşemesi
const GRI = 0x7b7466, GR2 = 0x746d60, PK = 0x8b706a, PKK = 0x6f5752, BEJ = 0xe8dabd, BLK = 0xaa9e94, KS = 0x7e3830, OC = 0x7a5c34, BRN = 0x5a3522;
export function evler(ev, R) { const { KABA } = R;
  const X = { t: 'x' }; // yalnız duvar deliği
  ev('nalbur', -12.09, -133.17, 25.6, 10.2, [-.454, .891], { kat: 2, h: 3.45, sub: F, subRenk: BEJ, subM: M.betonM(0xffffff, { kir: { boy: .5, guc: .24, akis: .18, makro: .07 } }), siva: KABA(), renk: GRI, yuzRenk: { on: [PK, 0x9a9488] }, dog: 0xeceae4, avluI: 0, cati: { t: 'yok', fy: () => U(6.95) }, gorHep: ['on', 'sag', 'sol'],
    on: [[VT(-9.65, 4.45, 3.3, { kn: 3, dog: 0xe4e4e0 }), { ...X, x: -4.3, w: 3.12, h: 3.3, y: .03 }], [P(-10.1, 1.1, 1.15, 1.6, { dog: OC, sv: 0 }), BK(-7.9, 1.3, 2.2, { y: .62, dog: OC, sv: 0 })]],
    sag: [[P(-3.9, 1.7, .8, 1.95), P(.6, 1.3, .8, 1.95)], [P(-4.1, 1.35, 1.3, 1.6, { dog: BRN, sv: 0 }), P(-.6, 1.2, 1.3, 1.6, { dog: BRN, sv: 0 }), P(2.9, 1.4, 1.3, 1.6, { dog: BRN, sv: 0 })]],
    sol: [[P(1.2, 1.3, 1.1, 1.3)], [BK(3.2, 1.3, 2.2, { y: .62, dog: OC, sv: 0 }), P(-.2, 1.3, 1.25, 1.6, { dog: OC, sv: 0 }), BK(-3.5, 1.3, 2.2, { y: .62, dog: OC, sv: 0 })]],
    balkon: [{ yuz: 'sol', y: U(4.05), x0: 2.1, x1: 4.35, der: 1.05, kork: 'duvar', renk: 0xa79c90, altRenk: GRI, kh: .85 }, { yuz: 'sol', y: U(4.05), x0: -4.6, x1: -2.4, der: 1.05, kork: 'demir', demir: 0x1f2426, altRenk: GRI }],
    ek: (e, Y) => { const BT = M.betonM(0xffffff, { kir: { boy: .5, guc: .24, akis: .18, makro: .07 } }), B = blokM(), T = M.tuglaM(), H = HB(), S = KABA(), q0 = { pah: 0 }, G = (r) => ({ pah: .01, renk: r }), W = M.dograma(0xe4e4e0), alt = M.metalM(0xb4b2aa, { puruz: .7 });
      // kapalı çıkmalar ve dükkân yüzleri (her bölüm bir öncekinden biraz daha önde)
      const vt = { dog: 0xe4e4e0 };
      cumba(e, -7.42, -.92, F, U(3.62), .55, { m: SVT(), renk: PK, ac: [VT(-.13, 2.7, 3.25, { ...vt, kn: 3, y: .05 }), KP(2.31, 1.15, 2.5, { renk: 0x4a2f22, sun: 0, bas: 0, sv: 0 })] });
      cumba(e, -.92, 6.35, F, U(3.62), .95, { m: SVT(), renk: PK, ac: [VT(-2.265, 1.6, 3.25, { ...vt, kn: 1, y: .05 }), VT(1.235, 4.4, 3.25, { ...vt, kn: 5, y: .05 })] });
      cumba(e, 6.35, 12.8, F, U(3.72), 2.22, { m: SVT(), renk: PK, ac: [VT(0, 4.85, 3.3, { ...vt, kn: 3, y: .2 })] });
      cumba(e, -6.75, -3.05, U(3.87), U(7.13), 1.64, { renk: GRI, ac: [P(.11, 1.65, 1.3, 1.32, { kn: 3, sv: 0, dog: OC })] });
      cumba(e, -3.05, 1.02, U(3.87), U(7.7), 1.94, { renk: GR2, ac: [P(.26, 2.6, 1.28, 1.32, { kn: 3, sv: 0, dog: OC })] });
      cumba(e, 1.02, 6.32, U(3.87), U(6.95), .97, { renk: 0x8b867b, ac: [P(.88, 2.6, 1.6, 1.2, { kn: 4, sv: 0, dog: BRN })] });
      cumba(e, 6.32, 12.32, U(3.87), U(6.96), 3.04, { renk: GRI, ac: [P(0, 2.7, 1.28, 1.32, { kn: 3, sv: 0, dog: BRN })] });
      const uz = (N, a, b, renk = KS, o = {}) => e.yer(0, 0, 0, Math.PI / 2, () => { e.kirikCati(N, a, b, renk, { pas: .1, mertek: 0 }); if (o.alt) alta(N.slice(0, 2), a, b); }); // çatı sacı: [arkaya doğru z, y]
      const alta = (N, z0, z1) => { for (let i = 0; i < N.length - 1; i++) { const [ax, ay] = N[i], [bx, by] = N[i + 1], L = Math.hypot(bx - ax, by - ay), n = V(-(by - ay) / L, (bx - ax) / L, 0), z = (z0 + z1) / 2; Y.cubuk(alt, V(ax - n.x * .06, ay - n.y * .06, z), V(bx - n.x * .06, by - n.y * .06, z), .02, z1 - z0 - .04, { pah: 0, yan: n }); } };
      const alin = (z, K, m, renk, delik = []) => Y.it(0, 0, z - .2, 0, () => { Y.levha(m, K, .2, delik, { renk }); for (const [a, b, c, d] of delik) Y.kutu(M.karanlik(), a - .3, b - .3, -.34, c + .3, d + .28, -.3, { pah: 0, renk: 0x5c5c5c }); });
      e.yuz('on', () => {
        // ---------- A: siyah demir korkuluklu balkon, üstü çıplak tuğla dolgu
        for (const [a, b, z] of [[-12.78, -8.87, 1.02], [-8.87, -6.75, 1.48]]) { Y.kutu(H, a, U(3.73), -.02, b, U(4.05), z, G(0x8f897d)); Y.kutu(H, a, U(6.97), -.02, b, U(7.07), z + .03, G(0x8f897d)); Y.kutu(T, Math.max(a, -12.6), U(7.07), z - .2, b, U(8.32), z, q0); Y.kutu(S, Math.max(a, -12.6), U(8.32), z - .22, b, U(8.86), z + .015, G(0x908a7f)); }
        Y.kutu(T, -8.87, U(7.07), .82, -8.68, U(8.32), 1.28, q0); Y.kutu(S, -8.885, U(8.32), .82, -8.68, U(8.86), 1.28, G(0x908a7f));
        const KR = [[-12.72, 0], [-12.72, .96], [-8.92, .96], [-8.92, 1.42], [-6.8, 1.42]]; for (let i = 0; i < 4; i++) korkuluk(e, Y, KR[i], KR[i + 1], U(4.05), 'demir', { demir: 0x20282a, h: 1.0 });
        for (const [a, b, z] of [[-12.6, -9, .9], [-8.84, -6.85, 1.36]]) { Y.kutu(M.bezM(0x3f7f8c), a, U(4.16), z - .012, b, U(4.86), z, q0); Y.kutu(M.bezM(0x23474a), a, U(4.1), z - .008, b, U(4.27), z + .006, q0); const n = Math.round((b - a) / .3); for (let i = 0; i < n; i++) { const x = a + (b - a) * (i + .5) / n; Y.kutu(M.bezM(0x1f4a4c), x - .05, U(4.3), z - .004, x + .05, U(4.62), z + .008, q0); Y.kutu(M.bezM(0x86b3ba), x - .09, U(4.62), z - .004, x + .06, U(4.72), z + .007, q0); } }
        for (const [a, b] of [[-8.7, -7.95], [-7.75, -6.95]]) Y.kutu(MT(), a, U(3.78), 1.48, b, U(4.02), 1.505, { pah: .004, renk: 0x2c4c42 }); Y.it(0, U(4.05), 0, 0, () => branda(Y, -7.85, .86, .1, 1.8, .8, 1.3, 0x20403a));
        for (const u of [V(-12.7, U(4.05), .98), V(-12.7, U(4.05), .1)]) Y.cubuk(MT(), u, u.clone().add(V(0, 2.0, 0)), .03, .03, { pah: 0, renk: 0x4a4f50 }); Y.cubuk(MT(), V(-12.7, U(6.03), 0), V(-12.7, U(6.03), .98), .03, .03, { pah: 0, renk: 0x4a4f50 });
        // ---------- B: bloktan çatı kalkanı, boş pencere
        const bK = [[-6.75, U(7.25)], [-3.05, U(7.25)], [-3.05, U(9.74)], [-4.85, U(10.68)], [-6.75, U(9.7)]]; alin(1.655, bK, B, BLK, [[-5.62, U(8.13), -3.95, U(9.36)]]); alin(-9.95, bK, B, BLK);
        for (const x of [-6.75, -3.23]) Y.kutu(B, x, U(6.9), -10.1, x + .18, U(9.7), 1.45, { pah: 0, renk: BLK }); e.kirikCati([[-7.25, U(9.55)], [-4.85, U(10.8)], [-2.45, U(9.55)]], -10.6, 2.1, KS, { pas: .1, mertek: 0 }); alta([[-7.25, U(9.55)], [-4.85, U(10.8)], [-2.45, U(9.55)]], 1.66, 2.1);
        // ---------- C: gri sıva, beyaz levha
        Y.kutu(PL(), .1, U(4.62), 1.93, .52, U(4.94), 1.955, { pah: .004, renk: 0xe2e0d8 });
        // ---------- D: iki kademeli blok korkuluk, üstte teras korkuluğu, arkada büyük kalkan
        for (const [a, b, z, y] of [[1.02, 3.8, 2.6, 4.92], [3.8, 6.32, 2.86, 5.02]]) { Y.kutu(S, a, U(3.73), .95, b, U(4.08), z + .02, G(0x8a8478)); Y.kutu(B, a, U(4.08), z - .14, b, U(y), z, { pah: 0, renk: BLK }); Y.kutu(H, a - .02, U(y), z - .18, b, U(y + .05), z + .04, G(0x9a968c)); }
        Y.kutu(B, 1.02, U(4.08), 1.94, 1.16, U(4.92), 2.46, { pah: 0, renk: BLK }); Y.kutu(H, .99, U(4.92), 1.94, 1.18, U(4.97), 2.42, G(0x9a968c)); Y.kutu(B, 3.8, U(4.08), 2.46, 3.94, U(5.02), 2.72, { pah: 0, renk: BLK });
        Y.kutu(S, 1.02, U(6.98), .9, 6.32, U(7.18), 2.72, G(0x8a8478)); Y.kutu(B, 1.02, U(7.18), 2.56, 6.32, U(8.22), 2.7, { pah: 0, renk: BLK }); Y.kutu(B, 1.02, U(7.18), 1.6, 1.16, U(8.22), 2.56, { pah: 0, renk: BLK }); Y.kutu(H, .98, U(8.22), 2.5, 6.32, U(8.28), 2.77, G(0x9a968c)); Y.kutu(H, .98, U(8.22), 1.6, 1.2, U(8.28), 2.5, G(0x9a968c));
        const dK = [[1.45, U(7.1)], [6.55, U(7.1)], [6.55, U(9.55)], [3.87, U(10.64)], [1.45, U(9.65)]]; alin(1.6, dK, B, BLK, [[2.95, U(7.9), 5.2, U(9.4)]]); alin(-9.95, dK, B, BLK); for (const x of [1.45, 6.37]) Y.kutu(B, x, U(6.9), -10.1, x + .18, U(9.6), 1.4, { pah: 0, renk: BLK });
        const dC = [[1.02, U(9.61)], [3.87, U(10.77)], [6.72, U(9.61)]]; e.kirikCati(dC, -10.6, 2.98, KS, { pas: .1, mertek: 0 }); alta(dC, 1.61, 2.97); for (const x of [2.1, 3.0, 3.75, 3.99, 4.75, 5.65]) { const y = U(10.77) - Math.abs(x - 3.87) * .407 - .12; Y.cubuk(MT(), V(x, y, 1.5), V(x, y, 2.96), .05, .05, { pah: 0, renk: 0x4a3a34 }); }
        for (const s of [-1, 1]) Y.cubuk(MT(), V(3.87, U(10.62), 1.66), V(3.87 + s * 2.55, U(9.58), 1.66), .06, .06, { pah: 0, renk: 0x4a3a34 });
        for (const [K, z] of [[[[-7.25, U(9.55)], [-4.85, U(10.8)], [-2.45, U(9.55)]], 2.115], [dC, 2.995]]) for (const k of [0, 1]) { const [ax, ay] = K[k], [bx, by] = K[k + 1], L = Math.hypot(bx - ax, by - ay); Y.cubuk(MT(), V(ax, ay - .02, z), V(bx, by - .02, z), .2, .02, { pah: 0, renk: 0x4a2a26, yan: V(-(by - ay) / L, (bx - ax) / L, 0) }); }
        // ---------- E: blok teras korkuluğu, geride kalan çatı katı
        Y.kutu(B, 6.32, U(7.08), 2.88, 12.32, U(8.02), 3.03, { pah: 0, renk: BLK }); Y.kutu(B, 12.18, U(7.08), .4, 12.32, U(8.02), 2.88, { pah: 0, renk: BLK }); Y.kutu(B, 6.32, U(7.08), 2.7, 6.46, U(8.02), 2.88, { pah: 0, renk: BLK }); Y.kutu(H, 6.28, U(8.02), 2.83, 12.38, U(8.08), 3.09, G(0x9a968c)); Y.kutu(H, 12.14, U(8.02), .4, 12.38, U(8.08), 2.83, G(0x9a968c));
        alin(.4, [[6.55, U(6.95)], [12.8, U(6.95)], [12.8, U(9.12)], [6.55, U(9.12)]], B, BLK, [[7.4, U(7.9), 8.8, U(8.85)], [10.1, U(7.9), 11.9, U(8.85)]]); alin(-6.7, [[6.55, U(6.95)], [12.6, U(6.95)], [12.6, U(9.12)], [6.55, U(9.12)]], B, BLK);
        Y.kutu(H, -12.78, U(6.84), -10.18, 12.78, U(6.95), -.02, G(0x8f897d)); for (const [a, b, c, d] of [[6.55, -10.18, 12.78, -10], [12.6, -10, 12.78, -6.9]]) Y.kutu(B, a, U(6.95), b, c, U(7.75), d, { pah: 0, renk: BLK });
        // yan kalkanlar (z ekseninde çizilir)
        e.yer(-12.8, 0, 0, Math.PI / 2, () => Y.levha(S, [[-1, U(6.9)], [10.18, U(6.9)], [10.18, U(7.95)], [6.7, U(9.25)], [3.25, U(10.6)], [-1, U(9.05)]], .2, [[4.4, U(7.6), 6, U(8.6)]], { renk: GRI })); Y.kutu(M.karanlik(), -12.2, U(7.4), -6.2, -12.15, U(8.8), -4.2, q0);
        e.yer(12.6, 0, 0, Math.PI / 2, () => Y.levha(B, [[-.2, U(6.9)], [6.9, U(6.9)], [6.9, U(9.1)], [3.25, U(10.6)], [-.2, U(9.2)]], .2, [], { renk: BLK }));
        // ---------- çatı sacları: boydan mahya, ona dik iki kalkan
        const t = U(10.7), m = 3.25; uz([[-1.42, t - .368 * 4.67], [m, t], [6.7, t - .368 * 3.45]], -13.2, -8.87, KS, { alt: 1 }); uz([[-1.88, t - .368 * 5.13], [m, t], [6.7, t - .368 * 3.45]], -8.87, -6.74, KS, { alt: 1 }); uz([[6.55, U(9.36)], [10.7, U(8.0)]], -13.05, -6.76, 0x564a4a);
        uz([[.4, t - 1.05], [m, t], [6.1, t - 1.05]], -6.74, -4.85); uz([[1.2, t - 1.1], [m, t], [6.2, t - 1.03]], -4.85, -3.05); uz([[-2.35, t - .536 * 5.6], [m, t], [10.7, t - 2.6]], -3.08, 1.0, KS, { alt: 1 }); uz([[-1.5, t - .536 * 4.75], [m, t], [10.7, t - 2.6]], 1.0, 1.45);
        uz([[1.2, t - 1.1], [m, t], [6, t - .96]], 1.45, 3.87); uz([[.5, t - 1.1], [m, t], [6, t - 1.1]], 3.87, 6.55); uz([[-.75, t - 1.6], [m, t], [7.15, t - 1.56]], 6.55, 13.15); uz([[7, U(8.7)], [10.4, U(7.86)]], 8.3, 12.75, 0xc9cbc8);
        // ---------- pembe fayans derzleri
        const fay = (a, b, z) => { for (let y = .42; y < 3.5; y += .42) Y.kutu(SVT(), a, U(y), z, b, U(y) + .008, z + .003, { pah: 0, renk: PKK }); const n = Math.round((b - a) / .42); for (let i = 1; i < n; i++) { const x = a + (b - a) * i / n; Y.kutu(SVT(), x - .004, F, z, x + .004, U(3.5), z + .003, { pah: 0, renk: PKK }); } };
        fay(-12.78, -11.9, 0); fay(-7.42, -5.68, .55); fay(-2.94, -2.46, .55); fay(-1.26, -.92, .55); fay(-.92, -.38, .95); fay(1.28, 1.72, .95); fay(6.35, 7.14, 2.22); fay(12.02, 12.8, 2.22); Y.kutu(S, 12.8, F, -.26, 12.815, U(3.86), 2.215, { pah: 0, renk: GRI }); Y.kutu(S, 12.8, U(3.86), -.26, 12.812, U(6.9), 0, { pah: 0, renk: GRI }); Y.kutu(S, 12.3, U(3.86), -.01, 12.812, U(6.9), .012, { pah: 0, renk: GRI }); Y.kutu(SVT(), -12.79, U(3.42), -.01, -7.42, U(3.74), .006, { pah: 0, renk: PK });
        // ---------- vitrin kayıtları, camdaki afişler
        const kay = (a, b, z, y) => Y.kutu(W, a, U(y), z - .13, b, U(y) + .06, z - .04, { pah: .004 }); for (const [a, b, z] of [[-11.86, -7.44, 0], [-5.64, -2.96, .55], [-.34, 1.24, .95], [1.76, 6.14, .95]]) { kay(a, b, z, 2.28); kay(a, b, z, 2.88); } kay(7.16, 11.98, 2.22, 2.25); kay(7.16, 11.98, 2.22, 3.1);
        const af = (a, b, y0, y1, z, zem, o = 0) => { Y.kutu(PL(), a, U(y0), z - .058, b, U(y1), z - .05, { pah: 0, renk: zem }); if (o) { Y.kutu(PL(), a + .06, U(y1) - .3, z - .05, b - .06, U(y1) - .1, z - .046, { pah: 0, renk: 0x1c1c1a }); for (let y = y1 - .45; y > y0 + .12; y -= .16) Y.kutu(PL(), a + .1, U(y), z - .05, b - .1 - ((y * 100 | 0) % 3) * .12, U(y) + .05, z - .046, { pah: 0, renk: 0x2a2a26 }); } };
        const SA = 0xc9a826, KI = 0x8f1f22; af(-8.75, -7.75, .85, 2.15, 0, SA, 1); af(-5.55, -4.95, .5, 1.95, .55, SA, 1); af(-.3, 1.2, .6, 2.2, .95, SA, 1); af(1.8, 2.6, .7, 2.2, .95, SA, 1); af(-11.8, -7.5, .1, .8, -.004, KI); af(-10.02, -9.2, .35, 2.2, .002, 0xb9b7b0); af(-11.78, -10.5, .3, 2.75, .004, KI);
        { const z = -.04, d = (x, y, r, c, k) => { const g = new THREE.CircleGeometry(r, 26); g.translate(x, U(y), z + k); Y.geo(PL(), g, { renk: c }); }; d(-11.2, 1.75, .36, 0xdedcd6, 0); d(-11.11, 1.75, .29, KI, .003); const s = []; for (let i = 0; i < 10; i++) { const a = Math.PI + i * Math.PI / 5, r = i % 2 ? .065 : .16; s.push([-10.79 + r * Math.cos(a), U(1.75) + r * Math.sin(a)]); } Y.it(0, 0, z, 0, () => Y.levha(PL(), s, .004, [], { renk: 0xdedcd6 })); }
        // B: çift kanatlı cam kapı; E: turuncu iç pano, beyaz levhalar
        for (const [a, b] of [[-4.76, -3.88], [-3.84, -2.98]]) { for (const [x0, y0, x1, y1] of [[a, .06, a + .09, 2.3], [b - .09, .06, b, 2.3], [a, .06, b, .2], [a, 2.18, b, 2.3]]) Y.kutu(W, x0, U(y0), .42, x1, U(y1), .52, { pah: .004 }); } for (const x of [-3.98, -3.74]) Y.boru(MT(), [V(x, U(.95), .52), V(x, U(.95), .58), V(x, U(1.35), .58), V(x, U(1.35), .52)], .012, { seg: 6, renk: 0xc7cacb });
        for (const [a, b] of [[8.72, 10.3], [10.46, 11.9]]) Y.kutu(PL(), a, U(.3), 1.86, b, U(2.2), 1.88, { pah: 0, renk: 0xa85a26 }); for (const [x, y, w, h] of [[8.8, .3, .9, .75], [9.0, 1.45, .55, .7], [9.65, 1.75, .5, .35], [9.8, .95, .45, .45], [10.6, 1.4, .6, .7], [10.7, .7, .9, .45], [11.35, 1.35, .45, .6]]) Y.kutu(PL(), x, U(y), 1.88, x + w, U(y + h), 1.895, { pah: .003, renk: 0xc4c0b6 }); for (let i = 0; i < 6; i++) Y.silindir(PL(), 9.35 + i * .45, U(.27), 1.98, .17, .17, .3, 14, { renk: 0xcfccc4 });
        // ---------- yağmur boruları
        for (const N of [[V(-6.86, U(8.6), 1.86), V(-6.86, U(8.3), 1.6), V(-6.86, U(3.7), 1.6), V(-7.3, U(3.45), .68), V(-7.3, .1, .68)], [V(-2.96, U(7.6), 2.28), V(-2.96, U(7.3), 2.02), V(-2.96, U(3.7), 2.02), V(-2.72, U(3.45), .64), V(-2.72, F, .64)], [V(6.5, U(7.2), 3.12), V(6.5, U(3.68), 3.12), V(7.05, U(3.4), 2.32), V(7.05, .5, 2.32)]]) Y.boru(PL(), N, .05, { seg: 9, renk: 0xd6d3ca, don: .15 }); Y.kutu(PL(), 6.38, U(7.15), 3.05, 6.62, U(7.42), 3.24, { pah: .02, renk: 0xd6d3ca });
        // ---------- taban, iki kademeli geniş basamaklar, rampa
        Y.kutu(BT, -7.42, -.1, 0, -.92, F, .58, G(BEJ)); Y.kutu(BT, -.92, -.1, 0, 6.35, F - .004, .98, G(BEJ)); Y.kutu(BT, 6.35, -.1, 0, 12.82, F - .002, 2.25, G(BEJ));
        for (const [a, b, z] of [[-6.35, -.75, 1.45], [-.75, 5.65, 2.55]]) for (let i = 0; i < 6; i++) { const y = F * (6 - i) / 6; Y.kutu(BT, a, i === 5 ? -.1 : F * (5 - i) / 6 - .02, .5, b, y, z + i * .33, { pah: .012, renk: i ? 0xdccdb0 : BEJ }); }
        Y.it(0, 0, 2.25, 0, () => Y.levha(BT, [[5.65, -.05], [9.6, -.05], [9.6, .06], [5.65, F - .01]], 1.0, [], { renk: 0xdccdb0 }));
        const ray = (x, z0, z1) => { const c = MT(), o = { pah: 0, renk: 0xb4b8ba }, p = V(x, F, z0), q = V(x, .2, z1), y = (h) => V(0, h, 0); for (const u of [p, q, p.clone().lerp(q, .5)]) Y.cubuk(c, u, u.clone().add(y(.92)), .035, .035, o); for (const h of [.92, .5]) Y.cubuk(c, p.clone().add(y(h)), q.clone().add(y(h)), .038, .038, o); Y.cubuk(c, p.clone().add(y(.92)), V(x, F + .92, z0 - .75), .038, .038, o); }; ray(-6.2, 1.4, 2.95); ray(-.95, 1.4, 2.95); ray(-.55, 2.5, 4.05); ray(5.45, 2.5, 4.05);
        // ---------- alüminyum sürgülü merdivenler
        const mer = (x0, x1, L) => { const g = M.metalM(0xb9bdbf, { puruz: .4, metal: .5 }), a = V(x0, .1, 4.0), b = V(x1, U(L), 2.42), n = 13; for (const s of [-.19, .19]) Y.cubuk(g, a.clone().add(V(s, 0, 0)), b.clone().add(V(s, 0, 0)), .03, .07, { pah: 0 }); for (let i = 1; i < n; i++) { const c = a.clone().lerp(b, i / n); Y.cubuk(g, c.clone().add(V(-.19, 0, 0)), c.clone().add(V(.19, 0, 0)), .03, .03, { pah: 0 }); } }; mer(6.05, 6.3, 2.95); mer(6.5, 6.66, 3.0);
        Y.kutu(PL(), 7.05, .08, 3.6, 7.33, .42, 3.78, { pah: .03, renk: 0xc79a1c }); Y.kutu(PL(), 3.7, F, 1.0, 4.9, F + .012, 2.4, { pah: 0, renk: 0x7a2226 });
        // ---------- düzlükteki el arabaları, küçük merdiven, kutular
        Y.it(0, F, 0, 0, () => { [[-.05, 0x24503c], [.72, 0x24503c], [1.5, 0x1f4a48], [2.28, 0x24503c]].forEach(([x, r]) => elArabasi(Y, x, 1.72, -Math.PI / 2, r)); const g = M.metalM(0xc9ccce, { puruz: .45, metal: .3 }); for (const s of [-.2, .2]) { Y.cubuk(g, V(3.15 + s, 0, 2.2), V(3.15 + s * .8, 1.15, 1.75), .035, .03, { pah: 0 }); Y.cubuk(g, V(3.15 + s, 0, 1.3), V(3.15 + s * .8, 1.15, 1.72), .03, .025, { pah: 0 }); } for (let i = 1; i <= 4; i++) Y.kutu(g, 2.96, i * .27 - .02, 2.2 - i * .105 - .1, 3.34, i * .27 + .02, 2.2 - i * .105 + .06, { pah: .004 }); });
        Y.engel(-7.42, 0, -.75, 3.1); Y.engel(-.75, 0, 5.65, 4.2); Y.engel(5.65, 0, 12.82, 3.25); });
      e.yer(0, F, 0, 0, () => { e.istif(5.0, 1.5, 0, 'koli', { n: 1, kat: 2 }); });
      e.yuz('sol', () => { const a = -4.5, b = -2.5; Y.kutu(M.bezM(0x3f7f8c), a, U(4.12), .93, b, U(4.88), .94, q0); }); e.sundurma('sol', 1.95, 4.5, U(6.75), 1.25, { ayak: 0, renk: 0x5b4a45, dus: .3 });
      // ---------- tabela, çanaklar, kablolar
      e.tabela('on', 6.72, 7.86, U(2.36), U(3.06), 'NALBUR', 0x1b1b19, 0xd9b42a, 2.24); e.tabela('on', 7.86, 11.62, U(2.36), U(3.06), 'YAPI MARKET', 0xd9b01e, 0x17181a, 2.24); e.tabela('on', 11.62, 12.82, U(2.36), U(3.06), 'HIRDAVAT', 0x1b1b19, 0xd9b42a, 2.24);
      e.canak(.55, U(8.35), 5.1 + 1.2, 2.5, .42); e.canak(.12, U(8.0), 5.1 + 1.35, 2.5, .38); e.canakD('sag', -4.9, U(3.5), .5); e.baca(-1.6, 2.2, 1.0, { renk: 0x8f7a70 }); } });
}
