// Okul, Tabiat'a bakan duvarı ve iki kapısı, bahçesi, arkadaki bitmemiş tuğla apartman. Yerler uydudan ve sokak görünümünden ölçüldü.
import { acilir } from '../acilir.js';
import * as M from '../malzeme.js';
import * as K from '../sokak.js';
import { V, rastgele } from '../geo.js';
import { YOL } from '../yol.js';
import { yon } from '../evler.js';
import { P, KP, SVT, HB, bahceDuvar, konteyner } from '../yapi.js';
import { DZ, MT, PL } from '../ayrinti.js';
export const kimler = ['okul', 'okulg'];
const T = YOL.tabiat, DV = -6.6; // duvarın yoldan uzaklığı
const TG = () => M.tuglaM({ ton: [1.75, 2.35, 2.3] }); // açık pembe tuğla
const BJ = 0xc9c3c0, KR = 0xe6dfd0, MAVI = 0x3a6ea5, LAV = 0xc4c4d2;
const DEL = (x, w = 1.35, h = 1.35, y = .95) => P(x, w, h, y, { sv: 0, dz: 0, dog: 0x4a4640, kn: 1, pr: 0 });
/** yol boyunca noktalar: s0'dan s1'e, d uzaklıkta */
const dizi = (yol, s0, s1, d, adim = 4) => { const n = Math.max(1, Math.round(Math.abs(s1 - s0) / adim)); return Array.from({ length: n + 1 }, (_, i) => yol.nokta(s0 + (s1 - s0) * i / n, d).slice(0, 2)); };

export function evler(ev, R) { const { KH, ANT } = R;
  const YP3 = (x, k) => P(x, 1.6, 1.45, .9, { dog: MAVI, kn: 2 });
  ev('okul', 355.7, 216.3, 35, 15, [.7, -.72], { kat: 3, h: 3.3, sub: .6, renk: [BJ, BJ, KR], siva: SVT(), silme: 0xb3a49d, gorHep: ['on', 'sag'], cati: { t: 'kirma', tur: KH, s: .8, eg: .3, sacak: 0x6a4636, oluk: 0x5b3a2e },
    on: [0, 1, 2].map((k) => { const L = []; for (let i = -5; i <= 5; i++) L.push(i === 0 && !k ? KP(0, 2.2, 2.5, { cam: true, renk: ANT }) : P(i * 2.95, 2.1, 1.7, .9, { kn: 3, dog: MAVI })); return L; }),
    sag: [[P(0, 1.9, 1.1, 1, { pm: 0x2f3336, dog: MAVI })], [YP3(0)], [YP3(0)]],
    ek: (e) => { e.baca(-6, 1); e.atik('sag', 2.0, 10.3, 0x6a4636); e.atik('on', 15.9, 10.3, 0x6a4636); for (const [x, y] of [[13.3, 3.3], [13.3, 4.3], [10.4, 3.4]]) e.klima('on', x, y); e.tabela('on', -3.4, 3.4, 7.4, 8.1, 'İLKOKUL', 0xe6dcc4, 0x5a2a26); K.bayrak(e.Y, 13.4, 10.6, 0, 7);
      // giriş: üç basamak, düz saçak, iki kolon
      e.yuz('on', () => { const Y = e.Y; for (let i = 0; i < 3; i++) Y.kutu(HB(), -2.2 + i * .001, -.1, 0, 2.2, .2 * (i + 1), 1.0 - i * .3, { pah: .012, renk: 0xcfcac0 }); Y.kutu(SVT(), -2.4, 3.3, 0, 2.4, 3.5, 1.05, { pah: .015, renk: KR });
        // cepheye asılı bayrak
        { const g = bezLevha(2.5, 5.0); g.translate(11.8, 6.7, .1); Y.geo(bayrakM(), g, { uv: 'koru' }); Y.kutu(M.metalM(0xe5e4de), 10.5, 9.18, .02, 13.1, 9.22, .1, { pah: .008 }); } }); } });
  ev('okulg', 338.5, 204.75, 7.6, 5.6, [-.72, -.7], { h: 3, sub: .4, renk: 0xeceae6, siva: SVT(), dog: MAVI, cati: { t: 'tek', s: .4, yuk: .5, renk: 0x6a4636, oluk: 0 }, on: [[P(-2.2, 1.6, 1.3), KP(1.4, 1.5, 2.2, { cam: true, renk: MAVI })]], ek: (e) => { e.kaplama(['on', 'sag', 'sol'], .42, 1.5, { renk: 0x8a5a40, adim: .18 }); e.kaplama(['on', 'sag', 'sol'], 1.5, 3.36, { renk: 0xeceae6, adim: .18 }); e.sundurma('on', -.2, 3.4, 3.0, 2, { renk: 0x6a4636, dus: .3, direkRenk: 0xe6e3da }); } });
  // bitmemiş apartman: beton karkas, tuğla dolgu, penceresiz açıklıklar
  { const W = 24, D = 15, h = 3, n = 5, sub = .4, H = sub + n * h, C = M.betonM(0xffffff, { acik: 1, kir: { boy: .5, guc: .3, akis: .4, makro: .15 } }), BR = 0xf4e9d4, ka = (L) => Array.from({ length: n }, (_, k) => L.map((x, i) => DEL(x, i % 3 === 1 ? 1.9 : 1.35, i % 3 === 1 ? 2.1 : 1.35, i % 3 === 1 ? .1 : .95)));
    ev('oinsaat', 395.4, 239.2, W, D, [-.707, -.707], { kat: n, h, sub, siva: TG(), renk: 0xffffff, subM: HB(), subRenk: BR, kor: 1, gorHep: ['on', 'sag', 'sol'], cati: { t: 'teras', s: .9, par: .12, parRenk: BR, sacak: BR }, on: ka([-9.6, -6, -2.2, 2.2, 6, 9.6]), sol: ka([-5, 0, 5]), sag: ka([-5, 0, 5]),
      ek: (e) => { const Y = e.Y; for (const [f, L] of [['on', W], ['arka', W], ['sag', D], ['sol', D]]) e.yuz(f, () => { for (let k = 0; k <= n; k++) Y.kutu(C, -L / 2 - .03, sub + k * h - .32, -.02, L / 2 + .03, sub + k * h, .035, { pah: .008, renk: BR }); const m = Math.round(L / 4); for (let i = 0; i <= m; i++) { const x = -L / 2 + .22 + (L - .44) * i / m; Y.kutu(C, x - .2, 0, -.02, x + .2, H, .045, { pah: .008, renk: BR }); } });
        // üst katlarda balkon çıkmaları
        e.yuz('on', () => { for (let k = 1; k < n; k++) for (const x of [-6, 6]) { Y.kutu(C, x - 1.7, sub + k * h - .16, 0, x + 1.7, sub + k * h, 1.3, { pah: .012, renk: BR }); Y.kutu(TG(), x - 1.7, sub + k * h, 1.18, x + 1.7, sub + k * h + .85, 1.3, { pah: .004, renk: 0xffffff }); } });
        // çatı döşemesi: taşan açık beton
        Y.kutu(C, -W / 2 - .95, H - .03, -D / 2 - .95, W / 2 + .95, H + .2, D / 2 + .95, { pah: .02, renk: BR });
        // geri çekik çatı katı
        for (const [x0, x1, z0, z1, y1] of [[-8, 8, -4.6, 4.4, 2.5], [-2.2, 2.2, -3.4, 2.4, 3.9]]) { Y.kutu(TG(), x0, H, z0, x1, H + y1, z1, { pah: .006, renk: 0xffffff }); Y.kutu(C, x0 - .5, H + y1, z0 - .5, x1 + .5, H + y1 + .16, z1 + .5, { pah: .012, renk: BR }); } for (const x of [-5.6, 5.6]) { Y.kutu(M.karanlik(), x - .7, H + .5, 4.41, x + .7, H + 1.9, 4.43, { pah: 0 }); } for (const z of [-2, 2]) for (const s of [-1, 1]) Y.kutu(M.karanlik(), s * 8.02 - .012, H + .5, z - .6, s * 8.02 + .012, H + 1.9, z + .6, { pah: 0 });
        // filiz demirleri
        const r = rastgele(8); for (const x of [-11.4, -7.6, 7.6, 11.4]) for (const z of [-6.9, 6.9]) for (const a of [-.1, .1]) for (const b of [-.1, .1]) Y.cubuk(DZ(), V(x + a, H, z + b), V(x + a + r.n(.03), H + r.ar(.7, 1.0), z + b + r.n(.03)), .016, .016, { pah: 0 }); } }); }
}

import * as THREE from 'three';
let bM; export const bayrakM = () => { if (bM) return bM; const c = document.createElement('canvas'); c.width = 400; c.height = 800; const g = c.getContext('2d'); g.fillStyle = '#c81a27'; g.fillRect(0, 0, 400, 800); g.translate(200, 300); g.rotate(Math.PI / 2); g.fillStyle = '#f3f1ee'; g.beginPath(); g.arc(-20, 0, 105, 0, 7); g.fill(); g.fillStyle = '#c81a27'; g.beginPath(); g.arc(6, 0, 84, 0, 7); g.fill(); g.fillStyle = '#f3f1ee'; g.beginPath(); for (let i = 0; i < 5; i++) { const t = Math.PI + i * 4 * Math.PI / 5, p = [70 + 52 * Math.cos(t), 52 * Math.sin(t)]; i ? g.lineTo(...p) : g.moveTo(...p); } g.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; bM = M.yama(new THREE.MeshStandardMaterial({ map: t, roughness: .85, side: THREE.DoubleSide, vertexColors: true }), { gvKay: .1 }); bM.name = 'asilibayrak'; return bM; };
/** hafif dalgalı asılı kumaş; üst kenarı y'de */
export const bezLevha = (w, h) => { const g = new THREE.PlaneGeometry(w, h, 14, 18), Q = g.attributes.position; for (let i = 0; i < Q.count; i++) { const x = Q.getX(i), t = .5 - Q.getY(i) / h; Q.setZ(i, .05 + .07 * t * Math.sin(x * 4.1 + t * 2) + .03 * Math.sin(x * 9 + 1) * t); } g.computeVertexNormals(); return g; };

/** gri-mor sıvalı, beyaz karo kakmalı duvar dikmesi */
function dikme(Y, x, z, a, h = 2.42) { Y.it(x, 0, z, a, () => { Y.kutu(SVT(), -.24, -.15, -.24, .24, h, .24, { pah: .015, renk: 0x8f92a8 }); for (const s of [-1, 1]) { for (let y = .22; y < h - .26; y += .102) Y.kutu(PL(), -.125, y, s > 0 ? .235 : -.25, .125, y + .096, s > 0 ? .25 : -.235, { pah: .003, renk: 0xeceef0 }); } Y.kutu(HB(), -.31, h, -.31, .31, h + .09, .31, { pah: .015, renk: 0x9a9db0 }); Y.kutu(HB(), -.2, h + .09, -.2, .2, h + .17, .2, { pah: .03, renk: 0x9a9db0 }); Y.engel(-.24, -.24, .24, .24); }); }
/** siyah çerçeveli, yeşil yapraklı kapı kanatları; +z sokak */
function yesilKapi(Y, A, B, n, h = 1.95) { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); Y.it(A[0], 0, A[1], yon(B[0] - A[0], B[1] - A[1]), () => { const D = M.metalM(0x1f2224, { puruz: .5 }), G = M.metalM(0x3f8a3a, { puruz: .7 }); Y.kutu(HB(), 0, -.1, -.16, L, .13, .2, { pah: .012, renk: 0xb9b4a8 });
  for (let i = 0; i < n; i++) { const a = L * i / n + .04, b = L * (i + 1) / n - .04, w = b - a, y0 = .2; const ust = (x) => h - .02 + .14 * Math.sin(Math.PI * (x - a) / w); acilir(Y, a, b, i % 2, () => { Y.cubuk(D, V(a + .025, y0, 0), V(a + .025, h + .02, 0), .05, .05, { pah: .004 }); Y.cubuk(D, V(b - .025, y0, 0), V(b - .025, h + .02, 0), .05, .05, { pah: .004 }); Y.kutu(D, a, y0, -.025, b, y0 + .05, .025, { pah: .004 }); Y.boru(D, Array.from({ length: 13 }, (_, k) => V(a + .025 + (w - .05) * k / 12, ust(a + w * k / 12), 0)), .024, { egri: 1, seg: 7, n: 24 });
    Y.kutu(M.cimCitM(), a + .05, y0 + .05, -.02, b - .05, h - .02, .01, { pah: 0 });
    for (let u = -h; u < w; u += .15) for (const s of [1, -1]) { const p0 = [Math.max(0, u), Math.max(0, -u)], uz = Math.min(w - .1 - p0[0], h - y0 - .08 - p0[1]); if (uz < .05) continue; const X = (t) => s > 0 ? a + .05 + t : b - .05 - t; Y.cubuk(G, V(X(p0[0]), y0 + .05 + p0[1], .018), V(X(p0[0] + uz), y0 + .05 + p0[1] + uz, .018), .014, .01, { pah: 0 }); }
    if (i) { Y.kutu(M.galvaniz(), a - .14, 1.0, .03, a + .12, 1.05, .06, { pah: .006 }); } }); } Y.engel(0, -.1, L, .1); }); }
/** trafik konisi */
export function koni(Y, x, z, a = 0) { Y.it(x, .034, z, a, () => { Y.kutu(PL(), -.19, 0, -.19, .19, .035, .19, { pah: .012, renk: 0xe05a1c }); const f = (y) => .135 - .105 * (y - .035) / .66; for (const [y0, y1, r] of [[.035, .25, 0xe8601e], [.25, .37, 0xf2f0ec], [.37, .47, 0xe8601e], [.47, .56, 0xf2f0ec], [.56, .695, 0xe8601e]]) Y.silindir(PL(), 0, y0, 0, f(y0), f(y1), y1 - y0, 20, { renk: r }); }); }
/** beyaz panelli, yeşil çerçeveli hazır kabin, mavi saç çatı */
function kabin(Y, x, z, a, L = 10.6, W = 2.4, h = 3.1) { Y.it(x, 0, z, a, () => { const B = M.metalM(0xe9ebea, { puruz: .45 }), G = M.metalM(0x4f9a3c, { puruz: .5 }), C = M.metalM(0x2f6ea8, { puruz: .5 }), K2 = M.plastik(0x1b2228, .15); Y.kutu(HB(), -L / 2 - .1, -.1, -W / 2 - .1, L / 2 + .1, .14, W / 2 + .1, { pah: .012, renk: 0xbdb8ac }); Y.kutu(B, -L / 2 + .03, .14, -W / 2 + .03, L / 2 - .03, h, W / 2 - .03, { pah: .006 }); const n = 5; for (let i = 0; i <= n; i++) for (const s of [-1, 1]) { const u = -L / 2 + L * i / n; Y.kutu(G, Math.max(-L / 2, u - .06), .14, s * W / 2 - .05, Math.min(L / 2, u + .06), h, s * W / 2 + .05, { pah: .006 }); } for (const s of [-1, 1]) for (const y of [.14, h - .12]) Y.kutu(G, -L / 2, y, s * W / 2 - .04, L / 2, y + .12, s * W / 2 + .04, { pah: .006 }); for (const s of [-1, 1]) { Y.kutu(G, s * L / 2 - .04, h - .12, -W / 2, s * L / 2 + .04, h, W / 2, { pah: .006 }); }
  Y.kutu(C, -L / 2 - .3, h, -W / 2 - .3, L / 2 + .3, h + .13, W / 2 + .3, { pah: .02 }); for (let u = -L / 2 - .2; u < L / 2 + .2; u += .24) Y.kutu(C, u, h + .13, -W / 2 - .28, u + .07, h + .16, W / 2 + .28, { pah: 0 });
  for (const i of [0, 2, 4]) { const u = -L / 2 + L * (i + .5) / n; Y.kutu(G, u - .62, 1.05, W / 2 - .02, u + .62, 2.0, W / 2 + .012, { pah: .006 }); Y.kutu(K2, u - .56, 1.11, W / 2 - .01, u + .56, 1.94, W / 2 + .02, { pah: 0 }); Y.kutu(G, u - .02, 1.11, W / 2, u + .02, 1.94, W / 2 + .03, { pah: 0 }); } for (const i of [1, 3]) { const u = -L / 2 + L * (i + .5) / n; Y.kutu(G, u - .46, .16, -W / 2 - .012, u + .46, 2.16, -W / 2 + .02, { pah: .006 }); Y.kutu(M.galvaniz(), u + .3, 1.05, -W / 2 - .06, u + .36, 1.2, -W / 2 - .01, { pah: .006 }); } Y.engel(-L / 2 - .1, -W / 2 - .1, L / 2 + .1, W / 2 + .1); }); }

const SG = [247.05, 253.65], SK = [265.95, 269.8, 271.95], SB = 244.4, SS = 289; // garaj kapısı, ana kapı dikmeleri, duvarın iki ucu
const BAHCE = () => [...dizi(T, SB + .6, 275, DV - .1, 6), [356.4, 182.4], [366, 191.6], [352, 200.4], [347.6, 197], [340, 204.4]]; // duvarın içi: yesil.js'teki avluya eklenen beton
export function alan({ AVLU }) {
  AVLU.push({ P: BAHCE(), tur: 'beton' });
  AVLU.push({ P: [...dizi(T, SB - 1, SS + 1.5, -3.1, 5), ...dizi(T, SS + 1.5, SB - 1, DV + .05, 5)], tur: 'parke' });
}
export function cevre(bl, { sahne }) {
  const p = (s, d = DV) => T.nokta(s, d).slice(0, 2), D = { h: 1.3, kal: .2, renk: LAV, m: SVT(), harp: 0x8a4a3c, ust: 'cim', uh: .92, demir: 0x6f7480 }, A = (s) => { const a = p(s - .5), b = p(s + .5); return yon(a[0] - b[0], a[1] - b[1]); }; // +z yola bakar
  // Tabiat duvarı: köşeden kuzeye. Noktalar yolun tersine sıralı ki çim panel sokak yüzünde kalsın
  bahceDuvar(bl(...p(248)), dizi(T, SG[0] - .1, SB, DV), D);
  bahceDuvar(bl(...p(258)), dizi(T, SK[0] - .1, SG[1] + .1, DV), D);
  bahceDuvar(bl(...p(276)), dizi(T, 279.6, SK[2] + .1, DV), D);
  bahceDuvar(bl(...p(284)), dizi(T, SS, 279.6, DV), { ...D, ust: undefined });
  // İdeal köşesi: ideal.js
  for (const s of [...SG, 261.4, ...SK, 279.6, SS]) dikme(bl(...p(s)), ...p(s), A(s));
  yesilKapi(bl(...p(250)), p(SG[1] - .12), p(SG[0] + .12), 1, 2.0);
  yesilKapi(bl(...p(267)), p(SK[1] - .12), p(SK[0] + .12), 2); yesilKapi(bl(...p(271)), p(SK[2] - .12), p(SK[1] + .12), 1);
  K.yanBordur(sahne, T, [[p(SB - .5, 0), p(SG[0] - .3, 0), -1, .10, 'sb'], [p(SG[1] + .3, 0), p(SS + 1, 0), -1, .10, 'sb']]);
  koni(bl(...p(269)), ...p(268.2, -5.9), .3); koni(bl(...p(276)), ...p(275.6, -5.95), 1.1);
  for (const [s, k] of [[277.3, .05], [279.2, -.06]]) { const [x, z] = p(s, -4.25); konteyner(bl(x, z), x, z, A(s) + k, 0x9ba3a6); }
  kabin(bl(364, 175), 364.6, 175.4, A(284));
}
export const agaclar = { // duvarın içindeki sıra, bahçenin kuzeydoğu sınırındaki koyu ağaçlar, tel çitin arkası
  dis: [[...T.nokta(255.4, -9.6).slice(0, 2), .5], [...T.nokta(261.6, -9.4).slice(0, 2), .54]], dis2: [[...T.nokta(258.4, -10.2).slice(0, 2), .5]] };
export const KAPALI = [BAHCE().map((q) => q)];
