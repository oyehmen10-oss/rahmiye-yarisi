// Köyün merkezi: İzmit Caddesi ile Yavuz Sultan Selim'in birleştiği geniş kavşak. Lale anıtı, RAHMİYE yazısı ve kırmızı-beyaz bordürlü ada, meydan ve pembe evin önü.
// Yerler sokak görünümünden iki noktadan ölçüldü. Asfaltın kendisi yol.js'te (KAVSAK), çizgiler cizgiler.js'te.
import * as THREE from 'three';
import * as M from '../malzeme.js';
import * as K from '../sokak.js';
import { V, rastgele } from '../geo.js';
import { YOL, ADA, KAVSAK, KAV_KUZEY, KAV_DOGU, KAV_S } from '../yol.js';
import { HB, SVT } from '../yapi.js';
import { DZ, MT, PL } from '../ayrinti.js';
import { yerel, lamba, dolap, levha } from './izmit.js';

export const kimler = [];
const KZ = () => M.metalM(0xc8211c, { puruz: .34, metal: .12, asinma: { oran: .03, alt: 0x7c2a20 } }), GR = () => M.metalM(0xb4b8b7, { puruz: .45, metal: .3 });
const AN = [21.56, -89.27], AA = -1.946, YA = -2.126; // anıtın yeri; hem halka hem yazı batı-kuzeybatıya, köye gelen yola bakar
const MUH = yerel(15.1, -116.9, [-.423, .906]);

/** petek dolgu: ic(x,y) içeride kalan altıgen kenarları. İnce açık gri çubuklar */
const petek = (Y, m, ic, x0, y0, x1, y1, r = .07) => { const dx = r * Math.sqrt(3), dy = r * 1.5; for (let j = 0, y = y0; y < y1; y += dy, j++) for (let x = x0 + (j % 2) * dx / 2; x < x1; x += dx) { const K6 = [90, 30, -30, -90].map((d) => [x + r * Math.cos(d * Math.PI / 180), y + r * Math.sin(d * Math.PI / 180)]); for (let k = 0; k < 3; k++) { const a = K6[k], b = K6[k + 1]; const A = ic(...a), B = ic(...b); if (!A && !B) continue; let p = a, q = b; if (!A || !B) { let u = 0, w = 1; const [s, t] = A ? [a, b] : [b, a]; for (let i = 0; i < 8; i++) { const n = (u + w) / 2; if (ic(s[0] + (t[0] - s[0]) * n, s[1] + (t[1] - s[1]) * n)) u = n; else w = n; } p = s; q = [s[0] + (t[0] - s[0]) * u, s[1] + (t[1] - s[1]) * u]; } if (Math.hypot(p[0] - q[0], p[1] - q[1]) > .012) Y.cubuk(m, V(p[0], p[1], 0), V(q[0], q[1], 0), .014, .018, { pah: 0 }); } } };
const icinde = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };

/** kırmızı lale: dört yöne açılan boru demeti, içinde birbirine dik iki halka (petek dolgulu hilal) ve ucu aşağıda yıldız */
function anit(Y) { const R = KZ(), G = GR(), C = 6.56, R1 = 1.29, R2 = 1.025, UST = .238;
  Y.kutu(HB(), -.42, ADA.h - .05, -.42, .42, ADA.h + .06, .42, { pah: .015 }); Y.kutu(R, -.27, ADA.h + .06, -.27, .27, ADA.h + .085, .27, { pah: .004 }); for (const s of [-1, 1]) for (const t of [-1, 1]) Y.silindir(M.galvaniz(), s * .235, ADA.h + .085, t * .235, .016, .016, .035, 6);
  Y.kutu(R, -.21, ADA.h + .08, -.21, .21, 1.62, .21, { pah: .012 }); for (let k = 0; k < 4; k++) Y.it(0, 0, 0, k * Math.PI / 2, () => { Y.kutu(R, -.165, ADA.h + .2, .208, .165, 1.52, .218, { pah: .004, renk: 0xe8e0dc }); for (const x of [-.15, .15]) for (const y of [ADA.h + .23, 1.49]) Y.silindir(M.galvaniz(), x, y, .212, .009, .009, .012, 6); });
  Y.silindir(R, 0, 1.55, 0, .062, .055, C - R1 - 1.56, 14);
  for (let k = 0; k < 4; k++) Y.it(0, 0, 0, k * Math.PI / 2, () => {
    Y.boru(R, [[.108, 1.6], [.108, 2.6], [.112, 3.6], [.15, 4.25], [.31, 4.85], [.64, 5.38], [1.12, 5.86]].map(([x, y]) => V(x, y, 0)), .068, { egri: 1, seg: 12, n: 34 });
    Y.boru(R, [[.205, 1.78], [.205, 2.6], [.212, 3.3], [.27, 3.98], [.43, 4.56], [.78, 5.1]].map(([x, y]) => V(x, y, 0)), .064, { egri: 1, seg: 12, n: 28 });
    for (const [x, y, b, a] of [[1.12, 5.86, .068, -.77], [.78, 5.1, .064, -.99]]) Y.it(x, y, 0, 0, () => { const g = new THREE.CylinderGeometry(b, b, .008, 12); g.rotateZ(a); Y.geo(R, g); });
  });
  const hilal = (x, y) => Math.hypot(x, y - C) < R1 - .02 && Math.hypot(x, y - C - UST) > R2 + .02;
  const YC = 7.8, YL = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? .27 : i === 0 ? .9 : i === 2 || i === 8 ? .61 : .73; YL.push([r * Math.cos(a), YC + r * Math.sin(a)]); }
  for (const k of [0, 1]) Y.it(0, k * .004, 0, k * Math.PI / 2, () => { for (const [r, y, t] of [[R1, C, .045], [R2, C + UST, .036]]) { const g = new THREE.TorusGeometry(r, t, 10, 72); g.translate(0, y, 0); Y.geo(R, g); }
    petek(Y, G, hilal, -R1, C - R1, R1, C + .82, .074);
    for (const [q, w] of [[1, .036], [.80, .014]]) { const P = YL.map(([x, y]) => [x * q, YC + (y - YC) * q]); for (let i = 0; i < 10; i++) { const a = P[i], b = P[(i + 1) % 10]; Y.cubuk(q === 1 ? R : G, V(a[0], a[1], 0), V(b[0], b[1], 0), w, q === 1 ? .06 : .02, { pah: q === 1 ? .004 : 0 }); if (q === 1) Y.kutu(R, a[0] - .017, a[1] - .017, -.029, a[0] + .017, a[1] + .017, .029, { pah: 0 }); } }
    const IC = YL.map(([x, y]) => [x * .78, YC + (y - YC) * .78]); petek(Y, G, (x, y) => icinde(IC, x, y), -.65, YC - .88, .65, YC + .66, .066); });
  Y.engel(-.42, -.42, .42, .42); }

/** kalın, dar, düz kesim harfler; yükseklik 1 birim */
const HARF = { R: { w: .66, d: [[0, 0], [.21, 0], [.21, .36], [.29, .36], [.44, 0], [.66, 0], [.48, .41], [.60, .53], [.63, .66], [.62, .80], [.54, .93], [.40, 1], [0, 1]], k: [[[.21, .54], [.21, .82], [.35, .82], [.415, .76], [.415, .60], [.35, .54]]] },
  A: { w: .72, d: [[0, 0], [.215, 0], [.26, .19], [.46, .19], [.505, 0], [.72, 0], [.48, 1], [.24, 1]], k: [[[.30, .37], [.36, .70], [.42, .37]]] }, H: { w: .68, d: [[0, 0], [.21, 0], [.21, .40], [.47, .40], [.47, 0], [.68, 0], [.68, 1], [.47, 1], [.47, .60], [.21, .60], [.21, 1], [0, 1]] },
  M: { w: .84, d: [[0, 0], [.20, 0], [.20, .60], [.345, .12], [.495, .12], [.64, .60], [.64, 0], [.84, 0], [.84, 1], [.58, 1], [.42, .46], [.26, 1], [0, 1]] }, 'İ': { w: .21, d: [[0, 0], [.21, 0], [.21, .76], [0, .76]], e: [[0, .84], [.21, .84], [.21, 1], [0, 1]] },
  Y: { w: .68, d: [[.235, 0], [.445, 0], [.445, .38], [.68, 1], [.46, 1], [.34, .62], [.22, 1], [0, 1], [.235, .38]] }, E: { w: .56, d: [[0, 0], [.56, 0], [.56, .19], [.21, .19], [.21, .41], [.50, .41], [.50, .59], [.21, .59], [.21, .81], [.56, .81], [.56, 1], [0, 1]] } };
function yazi(Y) { const by = ADA.h, W = 1.64, t = .065, ta = .34, h = .60, L = [...'RAHMİYE'], ar = .045, top = L.reduce((a, c) => a + HARF[c].w, 0) + ar * 6, sx = (2 * W - .5) / (top * h); const m = SVT();
  Y.kutu(KZ(), -W + .04, by - .06, -.115, W - .04, by + .04, .115, { pah: .006, renk: 0xb8a8a4 }); Y.kutu(KZ(), -W, by + .02, -.145, W, by + ta, .145, { pah: .01 });
  let x = -W + .25; for (const c of L) { const q = HARF[c], u = h * sx; for (const P of [q.d, q.e]) if (P) Y.it(x, by + ta - .004, -t, 0, () => Y.levha(m, P.map(([a, b]) => [a * u, b * h]), 2 * t, P === q.d ? (q.k || []).map((D) => D.map(([a, b]) => [a * u, b * h])) : [], { renk: 0xf4f3ef, pah: .006 })); if (q.e) for (const s of [.25, .75]) Y.silindir(M.galvaniz(), x + q.w * u * s, by + ta + .74 * h, 0, .008, .008, .12 * h, 6); x += (q.w + ar) * u; }
  Y.engel(-W, -.16, W, .16); }

/** dökme demir siyah baba: satranç taşı gibi boğumlu */
const baba = (Y, x, z) => Y.it(x, ADA.h, z, 0, () => { const p = [[0, 0], [.135, 0], [.135, .035], [.115, .06], [.115, .12], [.085, .15], [.075, .20], [.062, .30], [.056, .62], [.062, .70], [.085, .73], [.085, .76], [.066, .785], [.060, .84], [.084, .875], [.092, .92], [.080, .965], [.045, .99], [.030, 1.0], [.034, 1.02], [.022, 1.045], [0, 1.05]].map((q) => new THREE.Vector2(...q)); const g = new THREE.LatheGeometry(p, 22); g.computeVertexNormals(); Y.geo(M.metalM(0x1c1d1f, { puruz: .5, metal: .25 }), g); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.2832; Y.cubuk(M.metalM(0x1c1d1f, { puruz: .5, metal: .25 }), V(.063 * Math.cos(a), .3, .063 * Math.sin(a)), V(.058 * Math.cos(a), .62, .058 * Math.sin(a)), .012, .012, { pah: 0 }); } Y.engel(-.12, -.12, .12, .12); });

/** kırmızı-beyaz taş halkalı, üstü kareli döşeli ada */
function ada(Y, sahne) { const { x, z, r, h } = ADA, n = 24, D = SVT(), rn = rastgele(77); Y.it(x, 0, z, 0, () => { for (let i = 0; i < n; i++) { const a0 = i / n * 6.2832 + .006, a1 = (i + 1) / n * 6.2832 - .006, P = []; for (let k = 0; k <= 3; k++) { const a = a0 + (a1 - a0) * k / 3; P.push([r * Math.cos(a), -r * Math.sin(a)]); } for (let k = 3; k >= 0; k--) { const a = a0 + (a1 - a0) * k / 3; P.push([(r - .17) * Math.cos(a), -(r - .17) * Math.sin(a)]); }
      const g = new THREE.ExtrudeGeometry(new THREE.Shape(P.reverse().map((q) => new THREE.Vector2(...q))), { depth: h + .07 + rn.n(.004), bevelEnabled: true, bevelThickness: .014, bevelSize: .014, bevelOffset: -.014, bevelSegments: 2 }); g.rotateX(-Math.PI / 2); g.translate(0, -.086, 0); Y.geo(M.boyaliBeton(0xffffff, { asinma: { oran: .16, alt: 0x9a938a, dipte: .4, dipBoy: .1, olcek: 1.3 }, kir: { boy: .12, guc: .5 } }), g, { renk: i % 2 ? 0x9c4038 : 0xe9e6de }); }
    const s = new THREE.CylinderGeometry(r - .165, r - .165, .2, 48, 1, true); s.translate(0, h - .12, 0); Y.geo(HB(), s); });
  const P = []; for (let i = 0; i < 40; i++) { const a = i / 40 * 6.2832; P.push([x + (r - .16) * Math.cos(a), z + (r - .16) * Math.sin(a)]); } K.cepKur(sahne, P, M.damaM(), h - .012, .58);
  const E = []; for (let i = 0; i < 16; i++) { const a = i / 16 * 6.2832; E.push([x + r * Math.cos(a), z + r * Math.sin(a)]); } E.gec = 1; Y.engeller.push(E); }

/** kaldırım kenarı: yere yakın gri taşlar */
const kenar = (Y, P, ust, d = .085) => { const m = M.betonM(0xe2ddd0, { kir: { boy: .14, guc: .6, renk: 0x5a5a4a } }), r = rastgele(31); for (let i = 0; i < P.length - 1; i++) { const [a, b] = [P[i], P[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 1)), yn = Math.atan2(-(b[1] - a[1]), b[0] - a[0]); for (let k = 0; k < n; k++) { const t = (k + .5) / n; Y.it(a[0] + (b[0] - a[0]) * t, 0, a[1] + (b[1] - a[1]) * t, yn + r.n(.004), () => Y.kutu(m, -L / n / 2 + .006, -.12, d - .075, L / n / 2 - .006, ust + r.n(.004), d + .075, { pah: .018, renk: r.ar(.9, 1) > .95 ? 0xffffff : 0xf0ece4 })); } } };

const Iz = YOL.izmit, uc = (s, d) => Iz.nokta(s, d).slice(0, 2);
// meydanın gerçek kenarları: asfalt kenarı, tuğla duvarın önü, bina cephesi, batıdaki ağacın yanı
const MEYDAN = [uc(Iz.sYak(-2, -100), 8.7), uc(KAV_S[0] - 5, 8.7), uc(KAV_S[0] - 1.9, 8.7), uc(KAV_S[0] - 1.5, 6.2), uc(KAV_S[0], 6.04), ...KAV_KUZEY.slice(0, 6), [26.15, -99.9], [24.3, -103.45], [21.25, -106.35], [19.75, -107.05], MUH(8.5, 6.8), MUH(-8.9, 6.8), [.2, -112.0]];
const PEMBE = [uc(KAV_S[1] + 1.5, 8.7), uc(KAV_S[1] + 1.2, 6.2), uc(KAV_S[1], 6.04), ...KAV_DOGU.slice().reverse(), [35.2, -93.05], [35.2, -88.9], [30.5, -81.8], [28.6, -80.2]];
export function alan({ AVLU }) { AVLU.push({ P: MEYDAN, tur: 'beton' }, { P: PEMBE, tur: 'beton' }); }

export function cevre(bl, { sahne }) { const Y = bl(21, -90), kald = M.damaM(); K.cepKur(sahne, MEYDAN, kald, .052, .75); K.cepKur(sahne, PEMBE, kald, .0505, .75);
  kenar(Y, [uc(KAV_S[0] - .6, 6.0), uc(KAV_S[0], 6.04), ...KAV_KUZEY.slice(0, 5), [25.8, -99.14]], .085, -.085); kenar(Y, [...KAV_DOGU, uc(KAV_S[1], 6.04), uc(KAV_S[1] + .6, 6.0)], .085, -.085);
  ada(Y, sahne); Y.it(AN[0], 0, AN[1], AA, () => anit(Y)); Y.it(20.06, 0, -90.45, YA, () => yazi(Y)); baba(Y, 20.52, -89.1); baba(Y, 21.32, -90.42);
  Y.it(0, ADA.h, 0, 0, () => dolap(Y, 22.72, -90.2, .1, .8, 1.2, .42, 0xdfe1df));
  lamba(Y, 26.4, -99.56, -.17); levha(Y, 32.4, -99.62, Math.PI / 2, 'kare', { h: 2.3 }); }

export const agaclar = { ceviz: [[28.55, -85.75, .62]] };
export const KAPALI = [];
