// Pembe tek katlı ev: önü asma kalkanlı veranda, sağı geri çekik; arkada kiremitli küçük ek; solda araç yolu ve sac sundurma
import * as THREE from 'three';
import * as M from '../malzeme.js';
import { V } from '../geo.js';
import { YOL } from '../yol.js';
import { olukluSac, kiremitDiz, mahyaDiz } from '../evler.js';
import { P, KP, SV, HB, bahceDuvar, korkuluk } from '../yapi.js';
import { blokM } from '../ayrinti.js';
import { yerel } from './izmit.js';
export const kimler = ['n2', 'n2k'];
const BAK = [-.5, .866], C = [309.38, 90.5], W = 10.8, D = 10.2, SUB = 1.1, HK = 2.6, H = SUB + HK;
const EG = .53, YR = 5.95, EY = H + .04, TP = EY + YR * EG, ZK = D / 2 + 1.7, ZO = ZK + .35, ZA = -D / 2 - .28, XK = 1.2, XS = 1.8, ZS = D / 2 + .2;
const KOYU = 0xc9786e, ACIK = 0xcc9d95, DEMIR = 0x5a2e2c, ku = (x) => TP - .07 - Math.abs(x) * EG;
/** tek kiremit eğimi: o = ön/alt köşe, U genişlik yönü; sekil verilirse o biçimde */
function egim(Y, tur, o, S, N, en, boy, sekil, sec, AH, tohum) {
  const m = new THREE.Matrix4().makeBasis(V().crossVectors(S, N), S, N).setPosition(o);
  kiremitDiz(Y, tur, m, en, boy, { tohum, ...(sekil ? { sekil, sec } : {}) });
  Y.matris(m, () => { const q = sekil || [[0, 0], [en, 0], [en, boy], [0, boy]]; Y.it(0, 0, -.1, 0, () => Y.levha(AH, q.map(([a, b]) => [a, Math.max(b, 0)]), .1, [])); });
}
/** kıvrımlı demir korkuluk; a, b = [x, y, z] (eğimli olabilir) */
function demirKork(Y, a, b, h = .92) {
  const m = M.metalM(DEMIR, { puruz: .6 }), A = V(...a), B = V(...b), L = Math.hypot(B.x - A.x, B.z - A.z), n = Math.max(2, Math.round(L / .16)); const p = (t, y) => V().lerpVectors(A, B, t).add(V(0, y, 0)), q = { pah: 0 };
  Y.cubuk(m, p(0, h), p(1, h), .045, .03, q); Y.cubuk(m, p(0, .1), p(1, .1), .025, .02, q); Y.cubuk(m, p(0, h - .13), p(1, h - .13), .018, .015, q);
  for (let i = 0; i <= n; i++) { const t = i / n, k = i === 0 || i === n; Y.cubuk(m, p(t, k ? 0 : .1), p(t, k ? h : h - .13), k ? .035 : .014, k ? .035 : .014, q);
    if (i < n && i % 2 === 0) { const S = []; for (let u = 0; u <= 6; u++) S.push(p(t + (.5 + .34 * Math.sin(u / 6 * 6.28)) / n, .14 + (h - .3) * u / 6)); Y.boru(m, S, .008, { egri: 1, seg: 4, n: 8 }); } }
}
export function evler(ev, { KH }) {
  const TR = { ...KH };
  ev('n2', ...C, W, D, BAK, { on2: 1, avluI: 0, kat: 1, h: HK, sub: SUB, renk: KOYU, subM: SV(), subRenk: KOYU, dog: 0xf0efea, cati: { t: 'yok', fy: (x) => TP - Math.abs(x) * EG }, gorHep: ['on', 'sag'],
    on: [[P(-3.5, 1.5, 1.4, 1.0, { kn: 3 }), KP(.6, 1.0, 2.05, { renk: 0x1f1d1e, sun: 0, bas: 0 }), P(3.2, 1.4, 1.4, 1.05, { kn: 3 })]], sag: [[P(-1.2, 1.3, 1.3, 1.05), P(2.6, 1.1, 1.2, 1.1)]], sol: [[P(-2.4, 1.3), P(2, 1.3)]], arka: [[P(-3.8, 1.2, 1.2), P(3.8, 1.2, 1.2)]],
    ek: (e, Y) => {
      const S = e.o.siva || SV(), AH = M.ahsapBoya(0x5e4638, { asinma: { oran: .25, alt: 0x8b7a68 } }), BY = M.dograma(0xf0efea), a = Math.atan(EG), ca = Math.cos(a), sa = Math.sin(a), L = YR / ca, Lz = ZO - ZA, q0 = { pah: 0 };
      // --- çatı: solda tam eğim, sağda önü geri çekik eğim, mahya caddeye dik
      egim(Y, TR, V(-YR, EY, ZA), V(ca, sa, 0), V(-sa, ca, 0), Lz, L - .01, null, null, AH, 21);
      const nu = ZO - ZS, vn = (YR - XS) / ca; egim(Y, TR, V(YR, EY, ZO), V(-ca, sa, 0), V(sa, ca, 0), Lz, L - .01, [[nu, -.05], [Lz, -.05], [Lz, L], [0, L], [0, vn], [nu, vn]], (u, v) => u > nu || v > vn, AH, 22);
      mahyaDiz(Y, TR, V(0, TP + .035, ZO + .02), V(0, TP + .035, ZA), V(0, 1, 0), { tohum: 23 });
      // saçak tahtaları ve mertek uçları
      const kenar = (x0, x1, z, m, h = .15) => { const s = Math.sign(x0 + x1), y = (x) => TP - Math.abs(x) * EG - .06; Y.cubuk(m, V(x0, y(x0), z), V(x1, y(x1), z), h, .025, { yan: V(s * sa, ca, 0), pah: 0 }); };
      kenar(-YR, 0, ZO + .005, AH); kenar(0, XS, ZO + .005, AH); kenar(XS, YR, ZS + .01, BY, .13); kenar(-YR, 0, ZA - .005, AH); kenar(0, YR, ZA - .005, AH);
      for (const x of [-5.3, -4.4, -3.5, -2.6, -1.7, -.8, .75, 1.6]) Y.kutu(AH, x - .045, TP - Math.abs(x) * EG - .27, ZK - .02, x + .045, TP - Math.abs(x) * EG - .13, ZO - .04, q0);
      for (const x of [2.6, 3.6, 4.6, 5.3]) Y.kutu(AH, x - .045, TP - x * EG - .25, D / 2 - .02, x + .045, TP - x * EG - .13, ZS - .02, q0);
      for (let z = ZA + .3; z < ZO; z += .75) for (const s of z < ZS ? [-1, 1] : [-1]) Y.cubuk(AH, V(s * (W / 2 - .1), EY + (YR - W / 2 + .1) * EG - .17, z), V(s * (YR - .03), EY - .13, z), .06, .09, q0);
      // --- kalkan duvarları
      const tepeS = [[-W / 2, H - .02], [W / 2, H - .02], [W / 2, ku(W / 2)], [0, ku(0)], [-W / 2, ku(W / 2)]];
      Y.it(0, 0, D / 2 - .2, 0, () => Y.levha(S, tepeS, .2, [], { renk: KOYU })); Y.it(0, 0, -D / 2, 0, () => Y.levha(S, tepeS, .2, [], { renk: KOYU }));
      // öne asılı uçuk pembe kalkan: alt döşeme, ön yüz, yanaklar; sağ yanı açık
      const YA = 3.6, ZD = D / 2; Y.kutu(S, -W / 2, YA + .005, ZD - .01, XK, YA + .15, ZK - .15, { pah: 0, renk: 0xb98a80 });
      Y.it(0, 0, ZK - .15, 0, () => Y.levha(S, [[-W / 2, YA], [XK, YA], [XK, ku(XK)], [0, ku(0)], [-W / 2, ku(W / 2)]], .15, [], { renk: ACIK }));
      Y.kutu(S, -W / 2, YA, ZD, -W / 2 + .14, ku(W / 2), ZK - .15, { pah: 0, renk: ACIK });
      Y.kutu(S, XK - .14, YA, ZD, XK, YA + .42, ZK - .15, { pah: 0, renk: ACIK }); Y.kutu(S, XK - .14, YA + .42, ZK - .32, XK, ku(XK) - .02, ZK - .15, { pah: 0, renk: ACIK }); Y.kutu(AH, XK - .13, ku(XK) - .2, ZD, XK - .01, ku(XK) - .02, ZK - .3, q0);
      { const K = M.dograma(0x2a2321); Y.it(0, 0, ZD + .005, 0, () => Y.levha(K, [[-5.2, YA + .15], [XK - .15, YA + .15], [XK - .15, ku(XK)], [0, ku(0)], [-5.2, ku(5.2)]], .02, [])); Y.kutu(K, -5.2, YA + .15, ZD + .02, XK - .15, YA + .17, ZK - .16, q0); }
      for (const x of [-4.9, -1.9, 1.05]) Y.kutu(S, x - .12, YA - .16, ZD, x + .12, YA + .005, ZK - .2, { pah: .008, renk: 0xc08a80 });
      // --- veranda: beton döşeme, altı boş, ayaklar, demir korkuluk, ince boru direkler
      const YV = SUB, x0 = -W / 2, x1 = XK; Y.kutu(HB(), x0 - .08, YV - .15, ZD, x1, YV, ZK + .06, { pah: .012, renk: 0xcfc4b6 });
      for (const x of [x0 + .1, -2, x1 - .16]) { Y.kutu(S, x - .16, -.1, ZK - .32, x + .16, YV - .2, ZK, { pah: .01, renk: KOYU }); Y.kutu(HB(), x - .2, YV - .2, ZK - .36, x + .2, YV - .15, ZK + .04, { pah: .008 }); }
      Y.kutu(S, x0, -.1, ZD, x0 + .16, YV - .15, ZK - .32, { pah: .008, renk: KOYU });
      { const DB = M.metalM(0x9c4f48, { puruz: .6 }); for (const x of [x0 + .06, -1.95]) Y.silindir(DB, x, YV, ZK - .03, .03, .03, YA - YV - (x < -3 ? 0 : 0), 10); }
      demirKork(Y, [x0, YV, ZK], [-3.1, YV, ZK]); demirKork(Y, [-3.1, YV, ZK], [-.85, YV, ZK]); demirKork(Y, [-.85, YV, ZK], [x1, YV, ZK]); demirKork(Y, [x0, YV, ZD + .04], [x0, YV, ZK]); demirKork(Y, [x1 - .03, YV, ZD + .04], [x1 - .03, YV, ZD + .62]);
      // yana inen basamaklar
      const n = 6, rh = YV / n, tr = .28, zb = ZD + .66; for (let i = 0; i < n - 1; i++) { const y = YV - (i + 1) * rh, x = x1 + i * tr; Y.kutu(HB(), x, y - rh - .03, zb, x + tr + .02, y, ZK, { pah: .012, renk: 0xcfc4b6 }); }
      Y.cubuk(HB(), V(x1, YV - .3, (zb + ZK) / 2), V(x1 + (n - 1) * tr, -.05, (zb + ZK) / 2), ZK - zb - .06, .14, { yan: V(0, 0, 1), renk: 0xb9ada0 });
      demirKork(Y, [x1, YV, ZK - .03], [x1 + (n - 1) * tr, rh, ZK - .03]);
      // pencere üst kayıtları, kapının ahşap göbeği
      for (const [x, y, w] of [[-3.5, 1.0, 1.5], [3.2, 1.05, 1.4]]) { Y.kutu(BY, x - w / 2 + .05, SUB + y + 1.0, ZD - .115, x + w / 2 - .05, SUB + y + 1.055, ZD - .055, q0); }
      Y.kutu(M.ahsapBoya(0xa8703c, { asinma: { oran: .1, alt: 0x7a4c28 } }), .35, SUB + .22, ZD - .1, .85, SUB + 1.62, ZD - .035, { pah: .01 }); { const m = M.metalM(0x17161a, { puruz: .45 }); for (const x of [.42, .6, .78]) { const S2 = []; for (let u = 0; u <= 8; u++) S2.push(V(x + .045 * Math.sin(u / 8 * 9.4), SUB + .28 + 1.28 * u / 8, ZD - .025)); Y.boru(m, S2, .008, { egri: 1, seg: 4, n: 10 }); } Y.kutu(m, .94, SUB + .98, ZD - .06, .98, SUB + 1.18, ZD + .03, q0); }
      Y.kutu(HB(), .05, SUB, ZD, 1.15, SUB + .035, ZD + .34, { pah: .006, renk: 0xeae6de });
      // verandadaki eşyalar: ayakkabılık, dayalı beyaz levha, küçük masa ve sandalye; altta odun ve kasa
      { const K = M.metalM(0x26242a, { puruz: .6 }); for (const x of [-1.05, -.22]) for (const z of [ZD + .06, ZD + .38]) Y.kutu(K, x - .015, SUB, z - .015, x + .015, SUB + 1.45, z + .015, q0); for (let i = 0; i < 5; i++) { const y = SUB + .12 + i * .32; Y.kutu(K, -1.06, y, ZD + .045, -.205, y + .02, ZD + .395, q0); const R = [0x3a2c26, 0x8a8f98, 0x20242c, 0x7a3a34, 0xd8d4cc]; for (let k = 0; k < 3; k++) Y.kutu(M.dograma(R[(i * 2 + k) % 5]), -1.0 + k * .27, y + .02, ZD + .1, -.82 + k * .27, y + .12, ZD + .36, { pah: .03 }); }
        Y.kutu(M.dograma(0xe6e2da), -1.42, SUB, ZD + .02, -1.18, SUB + 1.85, ZD + .07, { pah: .006 });
        const T = M.dograma(0xe9e4d6); Y.kutu(T, -5.05, SUB + .7, ZD + .25, -4.15, SUB + .74, ZD + .85, { pah: .01 }); for (const x of [-4.98, -4.22]) for (const z of [ZD + .32, ZD + .78]) Y.kutu(T, x - .025, SUB, z - .025, x + .025, SUB + .7, z + .025, q0);
        const s = M.dograma(0x9c5a3c); Y.kutu(s, -2.35, SUB + .42, ZD + .5, -1.93, SUB + .46, ZD + .92, { pah: .01 }); Y.kutu(s, -2.35, SUB + .46, ZD + .5, -1.93, SUB + .88, ZD + .54, { pah: .01 }); for (const x of [-2.32, -1.96]) for (const z of [ZD + .53, ZD + .89]) Y.kutu(s, x - .02, SUB, z - .02, x + .02, SUB + .42, z + .02, q0);
        const O = M.tahtaM(0x8a6a4a); for (let i = 0; i < 14; i++) { const k = i % 7, r = i < 7 ? 0 : 1; Y.it(-1.5 + k * .17, .07 + r * .13, ZD + .75, 0, () => Y.cubuk(O, V(0, 0, -.4), V(.02 * (k % 3), 0, .42), .12, .11, { pah: .02 })); } }
      e.saksilar('on', 3.05, 4.1, 0, .35, 4); e.baca(-.5, .95, .75, { r: .26, renk: 0x9a6a58 });
      // --- soldaki araç yolunun üstü: ahşap dikmeli eski sac sundurma
      { const A2 = M.ahsapBoya(0xb39c68, { asinma: { oran: .2, alt: 0x7d6a48 } }), xs = -8.3, xi = -6.05, zz = [-4.3, -1.6, 1.3, 4.1]; for (const z of zz) { Y.kutu(A2, xs - .055, -.1, z - .055, xs + .055, 2.2, z + .055, { pah: .006 }); Y.kutu(A2, xi - .05, -.1, z - .05, xi + .05, 2.4, z + .05, { pah: .006 }); Y.cubuk(A2, V(xs - .35, 2.2, z), V(xi + .3, 2.45, z), .06, .1, q0); } for (const [x, y] of [[xs, 2.28], [xi, 2.48]]) Y.kutu(A2, x - .04, y - .02, zz[0] - .3, x + .04, y + .06, zz[3] + .3, q0);
        const dam = (z0, z1, renk, pas) => Y.it((xs + xi) / 2, 0, (z0 + z1) / 2, Math.PI / 2, () => olukluSac(Y, M.metalM(renk, { puruz: .5, metal: .2, asinma: { oran: pas, alt: 0x7a5a44 } }), -(z1 - z0) / 2, (z1 - z0) / 2, 1.5, 2.6, -1.55, 2.31)); dam(-4.7, 2.3, 0xd9dcdf, .08); dam(2.25, 4.5, 0x7f8d9a, .16); }
    } });
  const rn = (s, t) => yerel(...C, BAK)(s, t); ev('n2k', ...rn(0, -D / 2 - .9), 4.3, 1.74, [.5, -.866], { on2: 1, avluI: 0, kat: 1, h: 2.05, sub: .15, renk: KOYU, cati: { t: 'yok' }, on: [[KP(-1.2, .9, 1.9, { renk: 0x7a5a46, sun: 0 }), P(.8, 1, .8, 1.05)]], kor: 1,
    ek: (e, Y) => { const AH = M.ahsapBoya(0x5e4638, { asinma: { oran: .25, alt: 0x8b7a68 } }), z0 = 1.12, z1 = -.85, y0 = 2.2, y1 = 2.85, a = Math.atan2(y1 - y0, z0 - z1), L = Math.hypot(y1 - y0, z0 - z1); egim(Y, TR, V(-2.35, y0, z0), V(0, Math.sin(a), -Math.cos(a)), V(0, Math.cos(a), Math.sin(a)), 4.7, L, null, null, AH, 31);
      for (const x of [-2.15, 1.95]) Y.it(x, 0, 0, Math.PI / 2, () => Y.levha(e.o.siva || SV(), [[-.87, 2.18], [.87, 2.18], [.87, 2.72]], .2, [], { renk: KOYU })); } });
}
export function alan({ ALAN }) { const L = yerel(...C, BAK); ALAN.push({ P: [L(-8.7, 9.6), L(-5.6, 9.2), L(-5.6, -5.2), L(-8.7, -5.2)], t: 0 }); }
export function cevre(bl) {
  const L = yerel(...C, BAK); bahceDuvar(bl(...L(-8.95, 2)), [L(-8.95, 9.5), L(-8.95, 4.5), L(-8.95, -.5), L(-8.95, -5.4)], { h: .95, kal: .19, m: blokM(), renk: 0xe2cda6, harp: 0x9a8f7c });
  // kaldırımdaki elektrik dağıtım dolabı
  const [x, z] = [307.35, 101.15], Y = bl(x, z); Y.it(x, 0, z, Math.atan2(-.5, .866), () => { const B = M.dograma(0xd2d0c6), k = M.dograma(0xb4b4ae), q = { pah: 0 }; Y.kutu(HB(), -.62, -.1, -.24, .62, .1, .24, { pah: .01, renk: 0xd6d4cc }); Y.kutu(B, -.58, .1, -.22, .58, .42, .22, { pah: .01 }); Y.kutu(B, -.6, .42, -.24, .6, 1.3, .24, { pah: .012 }); Y.kutu(B, -.64, 1.3, -.28, .64, 1.36, .28, { pah: .02 }); Y.kutu(k, -.005, .46, .235, .005, 1.27, .245, q); Y.kutu(k, .1, .86, .24, .15, 1.02, .275, { pah: .006 }); for (const s of [-.4, .36]) for (let i = 0; i < 4; i++) Y.kutu(k, s - .1, 1.1 + i * .03, .238, s + .1, 1.112 + i * .03, .247, q); const U = [[-.36, .72], [-.24, .72], [-.3, .83]].map(([a, b]) => new THREE.Vector2(a, b)); const g = new THREE.ShapeGeometry(new THREE.Shape(U)); g.translate(0, 0, .243); Y.geo(M.dograma(0xe8c02a), g); Y.engel(-.6, -.25, .6, .25); });
}
export const agaclar = { incir: [[314.4, 102.0, .62], [318.2, 93.9, .7]], meyve: [[309.2, 99.2, .7]], meyve1: [[304.0, 96.6, .5]], cali: [[302.6, 95.9, .55], [301.3, 95.3, .5]] };
