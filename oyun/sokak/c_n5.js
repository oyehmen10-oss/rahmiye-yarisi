import * as THREE from 'three';
import * as M from '../malzeme.js';
import { V } from '../geo.js';
import { YOL } from '../yol.js';
import { KRM, olukluSac, duvar } from '../evler.js';
import { P, KP, VT, SV, SVT, HB, bahceDuvar } from '../yapi.js';
import { MT, PL } from '../ayrinti.js';
import { catiKur } from './izmit.js';
export const kimler = ['n5', 'n5e', 'n5w'];
const GRI = 0xa8a7a9, SOVE = 0x676a72, DERZ = 0x72747c, LAC = 0x2d2d3a, BEJ = 0xbfa97e, BYZ = 0xeeeeec, ANT = 0x34383b, SIY = 0x1d1f22, KIR = 0xb8232b;
const C = [214.5, 38.32], BAK = [-.4695, .8829];
/** ana evin ekseninden dünyaya: s sağa, t öne */
const W = (s, t) => [C[0] + BAK[1] * s + BAK[0] * t, C[1] - BAK[0] * s + BAK[1] * t];

/** köşeyi dönen bombeli tente: a = yan duvarda geri uzunluk, b = önde uzunluk; köşe (x, z) */
function koseTente(e, x, z, a, b, y) {
  const Y = e.Y, B = M.bezM(0xffffff), RK = 0xd8caa2, PR = [[.02, 0], [.34, -.03], [.68, -.16], [.93, -.44], [1.07, -.9], [1.07, -1.24]];
  const nokta = (o, dy, k) => { // k: 0..1 yan, 1..2 ön
    const L1 = a + o, L2 = b + o; return k <= 1 ? V(x - o, y + dy, z - a + L1 * k) : V(x - o + L2 * (k - 1), y + dy, z + o); };
  const n1 = Math.round(a / .4), n2 = Math.round(b / .4), T = []; for (let i = 0; i <= n1; i++) T.push(i / n1); for (let i = 1; i <= n2; i++) T.push(1 + i / n2);
  const p = [], uc = (A, D, E) => p.push(A.x, A.y, A.z, D.x, D.y, D.z, E.x, E.y, E.z);
  const N = (i, j) => nokta(PR[j][0], PR[j][1] - (j === PR.length - 1 && i % 2 ? .05 : 0), T[i]);
  for (let i = 0; i < T.length - 1; i++) for (let j = 0; j < PR.length - 1; j++) { uc(N(i, j), N(i, j + 1), N(i + 1, j + 1)); uc(N(i, j), N(i + 1, j + 1), N(i + 1, j)); }
  for (const [i, w] of [[0, V(x - .02, y - .5, z - a)], [T.length - 1, V(x + b, y - .5, z + .02)]]) for (let j = 0; j < PR.length - 1; j++) i ? uc(w, N(i, j + 1), N(i, j)) : uc(w, N(i, j), N(i, j + 1));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); Y.geo(B, g, { renk: RK });
  for (let i = 0; i < T.length; i++) { const Q = PR.slice(0, 5).map((q) => { const v = nokta(q[0] + .008, q[1] + .008, T[i]); return v; }); for (let j = 0; j < 4; j++) Y.cubuk(PL(), Q[j], Q[j + 1], .018, .012, { pah: 0, renk: 0xb9a878 }); }
  for (const [u, v] of [[nokta(1.05, -.9, 0), nokta(1.05, -.9, 1)], [nokta(1.05, -.9, 1), nokta(1.05, -.9, 2)]]) Y.cubuk(MT(), u, v, .03, .03, { pah: 0, renk: 0x8f8a7c });
}

/** köşe penceresi: yandaki yüze taşmasın diye iç odasız; k.pr === false ise füme camlı kapalı balkon */
function kosePen(Y, k, x0, x1) {
  const D = M.dograma(k.dog ?? BYZ), { y0, y1 } = k, n = k.kn, z = -.025, q = { pah: .005 }, fume = k.pr === false, w = x1 - x0; Y.kutu(D, x0, y0, z - .07, x0 + .055, y1, z, q); Y.kutu(D, x1 - .055, y0, z - .07, x1, y1, z, q); Y.kutu(D, x0 + .055, y0, z - .07, x1 - .055, y0 + .055, z, q); Y.kutu(D, x0 + .055, y1 - .055, z - .07, x1 - .055, y1, z, q);
  for (let i = 1; i < n; i++) Y.kutu(D, x0 + w * i / n - .036, y0 + .055, z - .06, x0 + w * i / n + .036, y1 - .055, z + .008, q); if (n === 3) Y.kutu(D, x0 + w / 3 + .036, y1 - .42, z - .06, x0 + w * 2 / 3 - .036, y1 - .36, z + .006, q); if (!fume) Y.kutu(M.dograma(0xd9d9d6, .3), x0 + w / n + .012, (y0 + y1) / 2 - .09, z + .006, x0 + w / n + .03, (y0 + y1) / 2 + .03, z + .03, { pah: .003 });
  if (fume) { Y.kutu(M.plastik(0x14171a, .22), x0 + .03, y0 + .03, z - .05, x1 - .03, y1 - .03, z - .035, { pah: 0 }); return; }
  Y.dort(M.cam(), V(x0 + .04, y0 + .04, z - .035), V(x1 - .04, y0 + .04, z - .035), V(x1 - .04, y1 - .04, z - .035), V(x0 + .04, y1 - .04, z - .035)); Y.kutu(M.karanlik(), x0 + .002, y0, -.225, x1 - .002, y1, -.21, { pah: 0 });
  for (const [a, b] of n > 1 ? [[0, .4], [.6, 1]] : [[0, 1]]) { const m = Math.max(6, Math.round((b - a) * w / .03)); let on = null; for (let i = 0; i <= m; i++) { const c = [x0 + .01 + (a + (b - a) * i / m) * (w - .02), -.15 + .02 * Math.sin(i * 1.3 + x0)]; if (on) Y.dort(M.perdeM(), V(on[0], y0 + .01, on[1]), V(c[0], y0 + .01, c[1]), V(c[0], y1 - .03, c[1]), V(on[0], y1 - .03, on[1]), { renk: i % 2 ? 0xf6f3ea : 0xdedad0 }); on = c; } }
}

export function evler(ev) {
  const MOR = KRM.n5mor = { ad: 'n5mor', renk: [0x6b3c3c, 0x744444, 0x603536, 0x7a4b49], dag: .06, yosun: .16, bozuk: .6 }, GK = KRM.n5gri = { ad: 'n5gri', renk: [0x66504b, 0x705a54, 0x5a4642, 0x7a625a], dag: .1, yosun: .45, bozuk: 1.4 }, TUG = KRM.n5tug = { ad: 'n5tug', renk: [0x9b5d43, 0x8c523b, 0xa66a50, 0x7d4a38], dag: .14, yosun: .5, bozuk: 1.9 };
  const p_ = (a, b, y0, y1, o = {}) => ({ a, b, y0, y1, ...o });
  ev('n5', ...C, 12.2, 13.6, BAK, { on2: 1, avluI: 1, kat: 1, h: 3.08, sub: .12, renk: GRI, yuzRenk: { on: LAC }, siva: SVT(), dog: ANT, kor: 1, klimaYok: 1, cati: { t: 'yok' },
    on: [[VT(-4.42, 2.85, 2.4, { kn: 2, dog: 0x8d9195 }), VT(-.86, 3.3, 2.4, { kn: 4, dog: SIY }), VT(2.18, 1.2, 2.4, { kn: 1, dog: SIY }), KP(3.4, 1.02, 2.3, { cam: true, renk: 0xe6e6e4, sun: 0, bas: 0, sv: 0 }), VT(4.5, .98, 2.35, { kn: 1, dog: SIY })]],
    sag: [[]], sol: [[]], arka: [[P(-3.6, 1.2), KP(-.6, 1, 2.1), P(3, 1.4)]],
    ek: (e, Y) => {
      const m = SVT(), T0 = 2.5, K1 = 3.2, TP = 9.1;
      // üst katlar: köşesi kırık, önde ve yanda dükkânın üstüne taşan gövde; duvarlar tek tek
      const seg = (p, q, fn) => { const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz); e.yer((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, Math.atan2(-dz, dx), () => { e.yuz = (ad, f) => f(L); fn(L / 2); delete e.yuz; }); };
      const yuzey = (p, q, o, A, ek) => seg(p, q, (h) => {
        const y0 = o.y0 ?? T0; duvar(Y, m, -h + (o.a || 0), h - (o.b || 0), y0, TP, .12, A.map((k) => [k.a - h, k.y0, k.b - h, k.y1]), { renk: GRI });
        for (const k of A) { const x0 = k.a - h, x1 = k.b - h, S = k.sol === 0 ? 0 : .15, G = k.sag === 0 ? 0 : .15; if (k.sol === 0 || k.sag === 0) kosePen(Y, k, x0, x1); else e.oge(P((x0 + x1) / 2, x1 - x0, k.y1 - k.y0, 0, { sv: 0, dz: 0, kn: k.kn, dog: k.dog ?? BYZ }), k.y0, true, 1);
          const q2 = { pah: .006, renk: SOVE }; if (k.cer !== 0) { Y.kutu(m, x0 - S, k.y1, -.02, x1 + G, k.y1 + .15, .04, q2); if (S) Y.kutu(m, x0 - S, k.y0 - .02, -.02, x0, k.y1, .04, q2); if (G) Y.kutu(m, x1, k.y0 - .02, -.02, x1 + G, k.y1, .04, q2); }
          Y.kutu(PL(), x0 - (S ? .06 : .12), k.y0 - .055, -.08, x1 + (G ? .06 : .12), k.y0, .075, { pah: .008, renk: 0xe2e2df }); }
        for (const y of o.derz ?? [4.62, 6.78]) { const K = A.filter((k) => k.y0 - .06 < y && k.y1 + .15 > y).map((k) => [k.a - h - (k.sol === 0 ? .12 : .15), k.b - h + (k.sag === 0 ? .12 : .15)]).sort((a, b) => a[0] - b[0]); let x = -h; for (const [a, b] of [...K, [h, h]]) { if (a - x > .05) Y.kutu(PL(), x, y - .017, -.01, a, y + .017, .007, { pah: 0, renk: DERZ }); x = b; } }
        if (ek) ek(h); });
      const yan = { y0: K1 - .02 };
      yuzey([-6.1, 7.7], [5.35, 7.7], {}, [p_(.12, 1.9, 4.2, 5.55, { kn: 3, sol: 0 }), p_(5.35, 7.35, 4.2, 5.55, { kn: 3 }), p_(9.95, 11.33, 4.2, 5.55, { kn: 3, sag: 0 }), p_(.1, 4.0, 7.25, 8.62, { kn: 5, dog: SIY, pr: false, sol: 0, cer: 0 }), p_(5.4, 7.35, 7.3, 8.62, { kn: 3, dog: ANT }), p_(10.1, 11.33, 7.3, 8.62, { kn: 2, dog: ANT, sag: 0 })], (h) => {
        const s = (x) => x - h; e.klima('on', s(8.35), 4.95); Y.boru(PL(), [V(s(8.6), 4.95, .2), V(s(8.6), 4.6, .04), V(s(8.6), 4.02, .04)], .016, { seg: 6, renk: 0xd8d6d0 });
        e.tabela('on', s(7.1), s(9.4), 3.0, 4.02, 'KUAFÖR', 0x17181a, 0xe8b83a, .03); for (const x of [7.4, 9.1]) Y.kutu(MT(), s(x) - .03, 3.2, 0, s(x) + .03, 3.8, .06, { pah: 0, renk: 0x2b2e30 });
        // toplanmış mafsallı tente: kaset, kısa kumaş, ön çubuk, kollar
        const G2 = 0x9a9da0, a = s(5.15), b = s(9.85); Y.kutu(MT(), a, 2.62, .02, b, 2.86, .22, { pah: .03, renk: G2 }); for (const x of [a, b]) Y.kutu(MT(), x - .05, 2.5, 0, x + .05, 3.05, .1, { pah: .01, renk: 0x26282b });
        Y.it(0, 2.74, .2, 0, () => { Y.kutu(M.bezM(0xffffff), a + .08, -.006, 0, b - .08, .006, .66, { pah: 0, renk: 0x8b8e90 }); Y.kutu(MT(), a + .05, -.06, .64, b - .05, .04, .72, { pah: .015, renk: 0xc9cbcc }); Y.kutu(M.bezM(0xffffff), a + .08, -.2, .69, b - .08, -.05, .7, { pah: 0, renk: 0x8b8e90 }); }, .28);
        for (const x of [a + .8, b - .8]) { Y.cubuk(MT(), V(x, 2.64, .18), V(x + .3, 2.52, .5), .04, .04, { pah: 0, renk: 0x3a3d40 }); Y.cubuk(MT(), V(x + .3, 2.52, .5), V(x, 2.5, .84), .04, .04, { pah: 0, renk: 0x3a3d40 }); }
        // yağmur inişi
        Y.boru(PL(), [V(s(4.8), 9.12, .7), V(s(4.8), 9.0, .62), V(s(4.8), 8.72, .07), V(s(4.8), 2.62, .07), V(s(4.88), 2.3, .07)], .045, { seg: 9, don: .08, renk: 0x8f9298 }); for (const y of [3.4, 5.9, 7.9]) Y.kutu(MT(), s(4.8) - .06, y, 0, s(4.8) + .06, y + .03, .12, { pah: 0, renk: 0x7d8086 }); });
      yuzey([5.35, 7.7], [6.1, 6.95], {}, [p_(.1, .93, 4.2, 5.55, { kn: 2, sol: 0 }), p_(.1, .93, 7.3, 8.62, { kn: 2, dog: ANT, sol: 0 })], () => { e.klima('on', .02, 2.58); e.canakD('on', .3, 3.62, .42); });
      yuzey([6.1, 6.95], [6.1, -3.4], { ...yan, b: .12 }, [p_(4.4, 5.15, 4.3, 5.4, { kn: 1 }), p_(6.15, 6.65, 4.45, 5.2, { kn: 1 }), p_(4.4, 5.15, 7.4, 8.55, { kn: 1, dog: ANT }), p_(6.15, 6.6, 7.7, 8.4, { kn: 1, dog: ANT }), p_(9.1, 9.95, 7.4, 8.55, { kn: 1, dog: ANT })], (h) => { const x = -h + .16; Y.boru(PL(), [V(x, 9.12, .7), V(x, 9.0, .62), V(x, 8.72, .07), V(x, .1, .07)], .045, { seg: 9, don: .08, renk: 0x9a9da2 }); });
      yuzey([6.1, -3.4], [-.4, -3.4], yan, [p_(1.2, 2.2, 6.5, 8.6, { kn: 1, dog: ANT }), p_(3.6, 5, 7.3, 8.6, { dog: ANT })]);
      yuzey([-.4, -3.4], [-.4, -6.8], { ...yan, b: .12 }, []);
      yuzey([-.4, -6.8], [-5.5, -6.8], yan, [p_(.7, 2, 4.2, 5.5), p_(3.1, 4.4, 4.2, 5.5), p_(.7, 2, 7.3, 8.6, { dog: ANT }), p_(3.1, 4.4, 7.3, 8.6, { dog: ANT })]);
      yuzey([-5.5, -6.8], [-5.5, -3.4], { ...yan, a: .12 }, [p_(1.2, 1.8, 7.6, 8.5, { kn: 1, dog: ANT })]);
      yuzey([-5.5, -3.4], [-6.1, -3.4], yan, []);
      yuzey([-6.1, -3.4], [-6.1, 7.7], { ...yan, a: .12, b: .004 }, [p_(4, 5.3, 4.25, 5.55, { kn: 2 }), p_(9.7, 10.98, 4.2, 5.55, { kn: 2, sag: 0 }), p_(4, 5.3, 7.45, 8.6, { kn: 2, dog: ANT }), p_(1.2, 1.95, 7.6, 8.55, { kn: 1, dog: ANT }), p_(6.9, 11, 7.25, 8.62, { kn: 5, dog: SIY, pr: false, sag: 0, cer: 0 })], (h) => { const x = 3.1 - h; Y.boru(PL(), [V(x, 9.12, .7), V(x, 9.0, .62), V(x, 8.72, .07), V(x, 4.1, .07)], .045, { seg: 9, don: .08, renk: 0x9a9da2 }); });
      // köşe pencerelerinin dikmeleri
      for (const [y0, y1, r] of [[4.2, 5.55, BYZ], [7.25, 8.62, SIY]]) Y.kutu(M.dograma(r), -6.112, y0, 7.57, -5.968, y1, 7.712, { pah: .008 });
      for (const [y0, y1, r] of [[4.2, 5.55, BYZ], [7.3, 8.62, SOVE]]) Y.silindir(M.dograma(r), 5.32, y0, 7.625, .112, .112, y1 - y0, 12);
      for (const y of [5.55, 8.62]) Y.silindir(m, 5.32, y, 7.63, .135, .135, .148, 12, { renk: SOVE }); Y.kutu(m, -6.138, 5.55, 7.5, -6, 5.698, 7.738, { pah: .004, renk: SOVE });
      // çıkmanın yan etekleri ve altı
      Y.kutu(m, -6.098, T0, 6.6, -5.88, K1 + .02, 7.49, { pah: 0, renk: GRI }); Y.kutu(m, 5.88, T0, 6.6, 6.098, K1 + .02, 6.92, { pah: 0, renk: GRI });
      Y.kutu(m, -5.9, 2.98, 6.79, 5.4, 3.08, 7.5, { pah: 0, renk: 0xc6c7cc }); Y.kutu(m, 5.38, 2.98, 6.79, 5.86, 3.08, 7.02, { pah: 0, renk: 0xc6c7cc }); Y.kutu(HB(), -6.09, 3.1, -6.79, -5.45, 3.21, -3.35, { pah: 0 });
      // arkadaki iki katlı bölüm, üstü beyaz sac
      Y.kutu(m, -.38, K1, -6.78, 6.09, 6.0, -3.42, { pah: .01, renk: GRI }); olukluSac(Y, M.plastik(0xf6f6f2, .6), -.36, 6.55, -7.15, 6.02, -3.42, 6.3); Y.it(2.86, 0, -6.79, Math.PI, () => { for (const x of [-1.8, 1.6]) { Y.kutu(M.dograma(BYZ), x - .7, 4.2, -.02, x + .7, 5.5, .03, { pah: .01 }); Y.kutu(M.karanlik(), x - .62, 4.28, 0, x + .62, 5.42, .04, { pah: 0 }); } });
      // çatı: ana kırma + arkada içeri çekilmiş dar bölüm
      const CT = { t: 'kirma', tur: MOR, eg: .34, s: .75, sacak: 0x4a352f, oluk: 0x5b3a2e, inis: 0 };
      catiKur(e, { x: -2.95, z: -3.4, w: 5.1, d: 6.8, H: TP + .02, ...CT });
      catiKur(e, { x: 0, z: 2.15, w: 12.2, d: 11.1, H: TP, ...CT }, () => { e.catiPen(-5.75, -.15, { w: 4, h: .95, ry: -Math.PI / 2, eg: .36, pw: 2.1, ph: .78, kn: 3, dog: 0x6d6a66, renk: 0x553330, m, catiRenk: 0x6d3a3a }); e.catiPen(-.1, 4.6, { w: 5.2, h: .5, tip: 'duz', pw: 4.2, ph: .3, kn: 4, dog: 0x4a3a36, renk: 0x553330, m, catiRenk: 0x6d3a3a }); e.baca(-3.35, 2.6, .75, { r: .2, renk: 0xd6d3cb }); e.anten(3.2, -1.5); });
      koseTente(e, -6.1, 7.7, 4.35, 4.15, 8.98);
      // dükkân önü: lacivert kolonlar, giriş, halı, masa
      e.yuz('on', () => { const k = { pah: .012, renk: LAC }; for (const [a, b] of [[-2.96, -2.56], [.83, 1.52], [5.05, 5.5]]) Y.kutu(m, a, 0, -.02, b, 3, .07, k); Y.kutu(m, -6.1, .02, -.02, -5.86, 3, .035, { pah: .006, renk: BEJ }); Y.kutu(m, 5.5, .12, -.01, 6.1, 3, .02, { pah: 0, renk: GRI }); Y.kutu(HB(), -5.86, -.05, 0, -2.96, .13, .14, { pah: .015 });
        const F = PL(); Y.kutu(F, 4.16, .95, -.045, 4.84, 1.95, -.03, { pah: 0, renk: 0xc01f2a }); // bayrak
        const H = [], cx = 4.47, cy = 1.5; for (let i = 0; i <= 22; i++) { const a = .7 + i / 22 * 4.88; H.push([cx + .17 * Math.cos(a), cy + .17 * Math.sin(a)]); } for (let i = 0; i <= 22; i++) { const a = 5.28 - i / 22 * 4.28; H.push([cx + .045 + .135 * Math.cos(a), cy + .135 * Math.sin(a)]); } const S = []; for (let i = 0; i < 10; i++) { const a = Math.PI + i * Math.PI / 5, q = i % 2 ? .03 : .075; S.push([cx + .175 + q * Math.cos(a), cy + q * Math.sin(a)]); } Y.it(0, 0, -.032, 0, () => { Y.levha(F, H, .008, [], { renk: 0xf2f0ec }); Y.levha(F, S, .008, [], { renk: 0xf2f0ec }); });
        Y.kutu(M.bezM(0xffffff), 2.95, .02, .08, 3.9, .038, 1.35, { pah: .004, renk: 0xa81f2b }); });
      e.masa(5.05, 1.0, { renk: 0x9a6a3c, sandalye: 0x2b2b2e, n: 2 });
      // yandaki alçak duvarlı, kiremit örtülü sundurma
      const D = SV(), DR = 0xc3c4cb, B0 = 6.13, B1 = 13.1, bm = (B0 + B1) / 2, bh = (B1 - B0) / 2; e.yer(bm, 0, 6.3, 0, () => { duvar(Y, D, -bh, bh, -.1, 1.97, .18, [[-bh + .6, .03, -bh + 1.42, 1.82]], { renk: DR }); Y.kutu(M.karanlik(), -bh + .5, 0, -.5, -bh + 1.52, 1.9, -.46, { pah: 0 }); Y.kutu(HB(), -bh + .58, -.05, -.18, -bh + 1.44, .04, .06, { pah: .01 }); });
      Y.kutu(D, B1 - .18, -.1, 3.8, B1 - .003, 1.97, 6.13, { pah: 0, renk: DR }); Y.kutu(D, B0, -.1, 3.8, B1 - .18, 1.97, 3.98, { pah: 0, renk: DR }); Y.engel(6.1, 3.8, B1, 6.3);
      catiKur(e, { x: bm + .04, z: 5.05, w: B1 - B0 - .04, d: 2.5, H: 1.95, t: 'besik', ek: 'x', tur: TUG, s: .32, sz: .02, eg: .34, kalkan: DR, ahsap: 0x5d4536, sacak: 0x8a7a68, oluk: 0 });
      // arkasındaki avluya gerilmiş mavi branda
      const g = new THREE.PlaneGeometry(4, 6.4, 12, 14); g.rotateX(-Math.PI / 2); const Q = g.attributes.position; for (let i = 0; i < Q.count; i++) { const u = Q.getX(i) / 2, v = Q.getZ(i) / 3.2; Q.setY(i, 2.42 - .2 * (1 - u * u) * (1 - v * v) + .02 * Math.sin(u * 9 + v * 7)); } g.translate(8.2, 0, .45); g.computeVertexNormals(); Y.geo(M.bezM(0xffffff), g, { renk: 0x2c4f9e }); for (const x of [6.3, 10.1]) for (const z of [-2.7, .45, 3.55]) Y.kutu(MT(), x - .03, -.05, z - .03, x + .03, 2.42, z + .03, { pah: 0, renk: 0x6d7376 });
    } });

  // eczane eki: bej taş ayaklar, önde alın, soldan sağa yükselen tek eğimli dalgalı çatı
  ev('n5e', ...W(-8.115, 2.1), 4, 9.4, BAK, { on2: 1, avluI: 1, h: 2.95, sub: .15, renk: BEJ, yuzRenk: { sol: 0xbfae94, arka: 0xb9b2a6 }, siva: SVT(), kor: 1, klimaYok: 1, cati: { t: 'yok' },
    on: [[VT(-.62, 1.92, 2.1, { kn: 1, dog: 0x9a9da0 }), KP(.86, .92, 2.08, { cam: true, renk: 0xa6a9ac, sun: 0, bas: 0, sv: 0 })]], sol: [[P(-2.6, 1.1, 1.0, 1.05, { dog: 0x6b4a34 }), P(1.2, 1.9, 1.0, 1.05, { kn: 3, dog: 0x6b4a34, pj: .5, pjr: 0x7a573c })]],
    ek: (e, Y) => { const m = SVT(), on = 4.7, AL = .9, cy = (x) => 3.97 - .165 * (2 - x);
      e.serit('on', -1.66, 1.42, 2.24, 2.86, KIR); e.tabela('on', -1.18, .92, 2.16, 2.95, 'ECZANE', 0xf2f0ea, 0xc8282a, .09); e.tabela('sol', 3, 4.55, 2.3, 2.85, 'ECZANE', KIR, 0xf5f3ee, 0); e.klima('sol', 2.55, 2.42);
      const g = { pah: 0, renk: GRI }; Y.it(0, 0, on + AL - .16, 0, () => Y.levha(m, [[-2, 2.42], [-1.68, 2.42], [-1.68, 3.0], [2, 3.0], [2, cy(2) - .05], [-2, cy(-2) - .05]], .16, [], { renk: GRI }));
      Y.kutu(m, -1.998, 2.42, on - .02, -1.84, 3.15, on + AL - .16, g); Y.kutu(PL(), -1.842, 2.44, on + .03, -1.828, 2.98, on + AL - .17, { pah: 0, renk: KIR }); Y.kutu(m, -1.85, 3.0, on - .1, 2, 3.06, on + AL - .15, { pah: 0, renk: 0xc6c7cc });
      Y.kutu(m, -1.998, 3.08, -4.69, -1.8, cy(-1.8) - .06, 4.72, { pah: 0, renk: 0xbfae94 }); Y.it(0, 0, -4.69, 0, () => Y.levha(m, [[-1.99, 3.08], [2, 3.08], [2, 3.9], [-1.99, 3.22]], .18, [], { renk: 0xb9b2a6 }));
      e.yer(0, 0, 0, -Math.PI / 2, () => olukluSac(Y, M.metalM(0x8f918d, { puruz: .8, metal: 0, asinma: { oran: .08, alt: 0x6d6a60 } }), -4.95, 5.95, 2.55, cy(-2.55) + .03, -1.99, cy(1.99) + .03));
      const A = M.tahtaM(0x8a7560); Y.cubuk(A, V(-2.55, cy(-2.55) - .05, 5.9), V(1.98, cy(1.98) - .05, 5.9), .05, .13, { pah: 0 }); Y.cubuk(A, V(-2.51, cy(-2.51) - .06, -4.9), V(-2.51, cy(-2.51) - .06, 5.86), .05, .12, { pah: 0 }); for (let z = -4.6; z < 5.8; z += 1.02) Y.cubuk(A, V(-2.49, cy(-2.49) - .06, z), V(-2, cy(-2) - .06, z), .06, .1, { pah: 0 });
      for (const [z, d] of [[5.55, 0], [-.7, 0], [-4.5, 0]]) { Y.cubuk(MT(), V(-2.42 - d, -.05, z), V(-2.42, cy(-2.42) - .1, z), .07, .07, { pah: .004, renk: 0x9c3028 }); Y.engel(-2.48, z - .06, -2.36, z + .06); }
      e.yuz('on', () => { Y.kutu(M.bezM(0xffffff), .3, .02, .2, 1.42, .038, 1.2, { pah: .004, renk: 0xb3232d }); Y.kutu(HB(), .35, -.05, 0, 1.37, .15, .2, { pah: .012 }); for (const [a, b] of [[-2, -1.6], [1.36, 2]]) Y.kutu(m, a - .004, .1, -.02, b, 3, .05, { pah: .012, renk: BEJ }); }); } });

  // arkadaki tek katlı kırma çatılı küçük ev
  ev('n5w', 228, 43.7, 7.4, 8.6, [-.24, .971], { on2: 1, avluI: 0, h: 2.35, sub: .2, renk: 0xd3cfc5, cati: { t: 'kirma', tur: GK, s: .45, eg: .3, oluk: 0x5b3a2e, sacak: 0x7a6a5a }, on: [[P(-2.3, 1.2, 1.1), KP(0, .95, 2.05, { renk: 0x6b4a34 }), P(2.3, 1.2, 1.1)]], ek: (e) => { e.baca(1.4, -1, .7); e.baca(-1.2, 1.6, .6, { r: .18 }); e.anten(-.6, -1.4); } });
}
export function alan({ AVLU, nk, boyunca }) { const I = YOL.izmit;
  AVLU.push({ P: [...boyunca(I, W(6.95, 8), [220.6, 62.2], 8.7, 3), nk(I, [220.6, 62.2], 12.9), W(13.1, 6.32), W(6.95, 6.32)], tur: 'parke' }); }
export function cevre(bl, { nk }) { const I = YOL.izmit, [a, b] = [W(13.14, 6.24), nk(I, [221.7, 62.8], 13)];
  bahceDuvar(bl(225, 51), [a, b], { h: .1, kal: .12, harp: 0, renk: 0xb9b8b2, ust: 'cim', uh: 1.55, demir: 0x24282a }); }
export const agaclar = { incir: [[226.6, 49.1, .75]] };
