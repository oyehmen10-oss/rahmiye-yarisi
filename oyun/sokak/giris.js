// Süleymaniye'deki turuncu apartman, bahçesi, otomatik demir kapısı ve garajı (sokak görünümü + uydudan ölçüldü).
import * as THREE from 'three';
import * as M from '../malzeme.js';
import * as K from '../sokak.js';
import { V, rastgele } from '../geo.js';
import { olukluSac } from '../evler.js';
import { P, KP, BK, GR, SV, HB, kafesCit, ustCit, bank } from '../yapi.js';
import { YP, MT, blokM } from '../ayrinti.js';
import { surguluKapi } from '../kapi.js';

export const kimler = ['apartman', 's1', 's1b', 's2'];
const AN = 0x2d353d;
// apartman: ön yüz (23.7,119.7)–(49.7,115.6); batı yanında taş yol (kavsak.js), doğu yanında garaj
const AP = { x: 37.63, z: 123.53, w: 26.3, d: 11.9, bak: [-.156, -.988] };
// garaj: apartmanın doğu duvarına bitişik, kapısı avluya bakar
const GA = { x: 53.05, z: 116.35, w: 4.1, d: 5.5, bak: [.342, .94] };

/** apartmanın taş yola bakan yan kapısı: demir parmaklık, iki yuvarlak köşeli beton basamak */
function yanKapi(e) { const Y = e.Y, D = M.metalM(0x1f3328, { puruz: .5 }), B = M.betonM(0xe2ddd0, { kir: { boy: .25, guc: .5, akis: .2 } }); e.yuz('sag', () => { const x = -.95, b = .57;
  for (let i = 0; i < 7; i++) { const u = x - .42 + i * .14; Y.kutu(D, u - .008, b + .95, .02, u + .008, b + 2.05, .045, { pah: 0 }); } for (const y of [.95, 1.5, 2.03]) Y.kutu(D, x - .46, b + y, .015, x + .46, b + y + .03, .05, { pah: 0 });
  const bas = (w, der, y0, y1) => { const s = new THREE.Shape(), r = .22; s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, der - r); s.quadraticCurveTo(w / 2, der, w / 2 - r, der); s.lineTo(-w / 2 + r, der); s.quadraticCurveTo(-w / 2, der, -w / 2, der - r); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: y1 - y0 - .02, bevelEnabled: true, bevelSize: .012, bevelThickness: .01, bevelSegments: 2, curveSegments: 8 }); g.rotateX(Math.PI / 2); g.translate(x, y1 - .01, .01); Y.geo(B, g); };
  bas(2.1, 1.0, -.1, .27); bas(1.65, .58, .2, .52); Y.engel(x - 1.05, 0, x + 1.05, 1.0); }); }
export function evler(ev, R) { const { KY, KE, KH, ANT } = R; const TU = 0xb97c5a, PE = 0xd8c1b0;
  const kt = (c) => [P(-9.5, 1.9, 1.45), BK(-5.6, 2.3), P(-1.95, 2.1, 1.45), P(1.35, 1.9, 1.45), BK(4.55, 2.4), P(8.45, 2.1, 1.45)];
  const dogu = [P(1.4, 1.2, 1.4), P(-1.1, .5, .75, 1.35), P(-2.3, .5, .75, 1.35), P(-3.7, .5, .75, 1.35)], minik = [1.35, 2.35, 3.65].map((x) => P(x, .55, .68, 1.52, { kn: 1 })), bati = [P(-1.05, 1.15, 1.5, .85), ...minik];
  ev('apartman', AP.x, AP.z, AP.w, AP.d, AP.bak, { kat: 3, h: 2.95, sub: .55, renk: [TU, PE, TU], silme: 0xefe8dc, koseTas: 0xf0ece2, koseDuz: 1, sove: 0xf2eee4, soveG: .15, soveK: .04, cati: { t: 'kirma', tur: KH, s: .95, eg: .17, sacak: 0xd9cdb8, oluk: 0xb5a890 },
    on: [[P(-8.6, 2.1, 1.45), KP(-5.6, 1.5, 2.25, { cam: true, renk: ANT }), P(-3.4, 1.3, 1.45), P(-.3, 1.7, 1.45)], kt(), kt()], sag: [[KP(-.95, 1.12, 2.2, { cam: true, renk: 0x24402f, sun: 0, bas: 0 }), ...minik], bati, bati], sol: [[KP(-1.2, 1.15, 2.2, { cam: true, renk: 0x4a2e22 })], dogu, dogu],
    balkon: [-5.6, 4.55].flatMap((x) => [1, 2].map((k) => ({ x0: x - 1.75, x1: x + 1.75, kat: k, der: 1.35, kork: k === 2 && x < 0 ? 'camli' : 'duvar', renk: k === 1 ? PE : TU }))),
    ek: (e) => { e.sundurma('on', -8.4, -2.6, 3.3, 2.3, { renk: 0x4a342c, dus: .5, direkRenk: 0xf0ede4 });
      // zemin katta kapalı cam veranda
      e.yuz('on', () => { const Y = e.Y, D = M.plastik(0x4a4036, .4), C = M.cam(), x0 = 1.9, x1 = 9.7, de = 1.9; Y.kutu(SV(), x0, -.1, 0, x1, .5, de, { pah: .01, renk: TU }); const N = 8; for (let i = 0; i <= N; i++) { const x = x0 + .03 + (x1 - x0 - .06) * i / N; Y.kutu(D, x - .03, .5, de - .08, x + .03, 2.62, de - .02, { pah: .004 }); } for (const y of [.5, 1.35, 2.56]) Y.kutu(D, x0, y, de - .08, x1, y + .06, de - .02, { pah: .004 }); Y.kutu(C, x0 + .05, .55, de - .055, x1 - .05, 2.58, de - .045, { pah: 0 }); for (const x of [x0 + .03, x1 - .03]) { Y.kutu(D, x - .03, .5, .02, x + .03, .56, de, { pah: 0 }); Y.kutu(D, x - .03, 2.56, .02, x + .03, 2.62, de, { pah: 0 }); Y.kutu(C, x - .005, .55, .02, x + .005, 2.58, de - .08, { pah: 0 }); } olukluSac(Y, M.metalM(0x6e2a26, { puruz: .45, metal: .15 }), x0 - .25, x1 + .25, de + .35, 2.66, .02, 3.02); Y.engel(x0, 0, x1, de); });
      for (const x of [-9, -3, 4, 10]) e.baca(x, x % 2 ? 1.5 : -2, 1.1); e.klima('sag', .1, 3.3); e.lamba('sag', -2.35, 6.0); e.atik('sag', .72, 9.1, 0x7c332c); yanKapi(e); e.camasir('on', -12.7, -11.0, 5.5, 1.2); e.saksilar('on', 3.2, 5.9, 3.55 + .96 + 2.95, 1.28, 6, { r: .1, h: .16, boy: .3, oyna: 0 }); e.sayac('on', -7.0, 1.35, 2); e.atik('sol', 0, 9.1, 0x8c2f28); e.lamba('sol', -2.25, 2.5); e.sayac('sol', -2.9, 1.3, 2); e.atik('on', -7.75, 9.1, 0x8c2f28); e.atik('on', 6.65, 9.1, 0x7c332c); e.atik('on', 10.9, 3.4, 0xf0efea); } });
  ev('garaj', GA.x, GA.z, GA.w, GA.d, GA.bak, { kat: 1, h: 2.72, sub: .02, renk: 0x6f7a82, cati: { t: 'teras', s: .22, par: 0, renk: 0x3a4249 }, on: [[GR(0, 3.1, 2.35, { renk: 0xdfe2e3 })]], sag: [[]], sol: [[]], arka: [[]], yakin: 0,
    ek: (e) => { const Y = e.Y, S = M.metalM(0x5d6972, { puruz: .5 }); const W = GA.w / 2 + .24, D = GA.d / 2 + .24; { const C = M.metalM(0xc9c2b2, { puruz: .6 }); Y.kutu(C, -W + .04, 2.88, -D + .04, W - .04, 2.912, D - .04, { pah: 0 }); for (let i = 1; i < 6; i++) { const x = -W + 2 * W * i / 6; Y.kutu(C, x - .02, 2.912, -D + .05, x + .02, 2.93, D - .05, { pah: 0 }); } for (const y of [2.76, 2.85]) for (const [a, b, c, d] of [[-W - .012, D + .02, W + .012, D + .032], [-W - .012, -D - .032, W + .012, -D - .02], [-W - .032, -D, -W - .02, D], [W + .02, -D, W + .032, D]]) Y.kutu(S, a, y, b, c, y + .03, d, { pah: 0 }); } for (const [a, b, c, d] of [[-W, D - .03, W, D + .02], [-W, -D - .02, W, -D + .03], [-W - .02, -D, -W + .03, D], [W - .03, -D, W + .02, D]]) Y.kutu(S, a, 2.70, b, c, 2.94, d, { pah: .006 });
      // çatıda büyük beyaz çanak ve anten direği
      const y0 = 2.9, B = M.metalM(0xe8e9e6, { puruz: .5, metal: .1 }), DK = M.metalM(0x5a5e62, { metal: .4 }); Y.it(.7, y0, -1.0, -.035, () => { Y.silindir(DK, 0, 0, 0, .035, .035, .75, 10); Y.it(0, .85, .1, 0, () => { const g = new THREE.SphereGeometry(1.0, 28, 8, 0, Math.PI * 2, 0, .56); g.rotateX(-Math.PI / 2); g.translate(0, 0, 1.0); Y.geo(B, g, { uv: 'koru' }); const g2 = new THREE.SphereGeometry(1.006, 28, 8, 0, Math.PI * 2, 0, .56); g2.rotateX(-Math.PI / 2); g2.translate(0, 0, 1.0); g2.index.array.reverse(); const N = g2.attributes.normal; for (let i = 0; i < N.count; i++) N.setXYZ(i, -N.getX(i), -N.getY(i), -N.getZ(i)); Y.geo(B, g2, { uv: 'koru' }); Y.cubuk(DK, V(0, -.45, .12), V(0, -.05, .62), .025, .025); Y.kutu(M.plastik(0xe9eaea, .5), -.05, -.1, .56, .05, 0, .72, { pah: .01 }); }, -.55); });
      Y.silindir(DK, -.6, y0, -1.9, .024, .02, 1.45, 8); Y.kutu(M.plastik(0xeceeee, .45), -.72, y0 + 1.05, -1.86, -.48, y0 + 1.42, -1.74, { pah: .02 });
      // yola ve avluya bakan yanı sarmaşık kaplı; kapıya yakın köşe açık kalır
      e.lamba?.('on', 1.85, 2.45); } });
  
  ev('s1b', 55.9, 145.9, 7.6, 5.2, [.316, .949], { kat: 1, h: 2.7, sub: .15, siva: blokM(), renk: 0xffffff, cati: { t: 'besik', ek: 'x', tur: KE, s: .5, eg: .32 }, on: [[P(-2.2, 1.1, 1), KP(.4, .95, 2.05, { renk: 0x6b4a36 }), P(2.4, 1.1, 1)]], arka: [[P(1.6, .8, .6, 1.5)]] });
  ev('s1', 65.9, 149.4, 12, 5.6, [.835, -.55], { kat: 1, h: 2.8, sub: .15, renk: 0xc9c2b4, cati: { t: 'besik', ek: 'x', tur: KE, s: .5, eg: .32 }, on: [[P(-4.4, 1.2, 1.1), KP(-2, 1, 2.05, { renk: 0x5e4030 }), P(.6, 1.2, 1.1), P(3.9, 1.2, 1.1)]] });
  ev('s2', 69.0, 140.4, 6.4, 3.2, [.475, .88], { arkaEv: 1, kat: 1, h: 2.3, sub: .1, renk: 0xb9a890, cati: { t: 'tek', renk: 0xb9bfc2, s: .35, yuk: .5, pas: .12 }, on: [[KP(-2.2, .95, 1.95, { renk: 0x7b8583, sun: 0 }), P(1.2, 1.1, .8, 1.1)]], arka: [[]], sag: [[]], sol: [[]], kor: 1, yakin: 0 });
}
const YE = [0x5c7a34, 0x6d8a3c, 0x4c6a2c, 0x7f9a48, 0x587236];

export function alan({ AVLU, ALAN }) {
  AVLU.push({ P: [[45, 105.6], [54, 104.6], [63, 104.2], [63, 107.4], [62.4, 109.7], [52.9, 111.35], [51.6, 110.9], [50, 109.6], [47.4, 108.5], [44.4, 107.6]], tur: 'parke' });
  ALAN.push({ P: [[24.6, 112.6], [47, 110.6], [49.6, 112.4], [49.2, 114.6], [24.2, 116.6]], t: 3 });
}
export const KAPALI = [[[50.5, 106], [64, 106], [68, 116], [75, 126], [82, 132], [86, 143], [72, 151], [64, 141], [52, 128]], [[21, 109], [50, 108], [52, 116], [22, 118]]];
export const agaclar = { ladin: [[84.2, 137.2, 1.05]], cali: [[45.6, 112.6, .9], [40.8, 113, .8], [34.4, 113.4, .7], [27, 114, .8]], cicek: [[30.6, 113.8, .8], [37.8, 113.2, .8], [58.4, 126.6, .8]] };

/** kiremitleri henüz döşenmemiş, kızıl boyalı ahşap kameriye */
function kizilKameriye(Y, x, z, a) { const T = M.ahsapBoya(0x9a4a34, { asinma: { oran: .1, alt: 0x7a5a44 } }), B = M.betonM(0xe6e2d8), W = 3.0, D = 2.4, h = 2.75, t = 4.05; Y.it(x, 0, z, a, () => { Y.kutu(B, -W - .4, -.1, -D - .4, W + .4, .22, D + .4, { pah: .02, renk: 0xd8d4ca });
  for (const sx of [-W, -W / 3, W / 3, W]) for (const sz of [-D, D]) { Y.kutu(T, sx - .07, .22, sz - .07, sx + .07, h, sz + .07, { pah: .008 }); } for (const sz of [-D / 3, D / 3]) for (const sx of [-W, W]) Y.kutu(T, sx - .07, .22, sz - .07, sx + .07, h, sz + .07, { pah: .008 });
  for (const s of [1, -1]) { Y.kutu(T, -W - .35, h, s * D - .06, W + .35, h + .16, s * D + .06, { pah: .008 }); Y.kutu(T, s * W - .06, h + .02, -D - .35, s * W + .06, h + .14, D + .35, { pah: .008 }); }
  const r = W - D * .8; Y.cubuk(T, V(-r, t, 0), V(r, t, 0), .06, .14); const E = W + .4, F = D + .4, y0 = h + .14; for (const s of [1, -1]) for (const q of [1, -1]) Y.cubuk(T, V(s * E, y0, q * F), V(s * r, t, 0), .06, .12);
  for (const q of [1, -1]) for (let i = 0; i <= 10; i++) { const u = -E + 2 * E * i / 10, k = Math.abs(u) <= r ? 1 : 1 - (Math.abs(u) - r) / (E - r); if (k < .12) continue; Y.cubuk(T, V(u, y0, q * F), V(u, y0 + (t - y0) * k, q * F * (1 - k)), .045, .09); } for (const s of [1, -1]) for (let i = 1; i < 6; i++) { const v = -F + 2 * F * i / 6, k = 1 - Math.abs(v) / F; if (k < .12) continue; Y.cubuk(T, V(s * E, y0, v), V(s * (E + (r - E) * k), y0 + (t - y0) * k, v), .045, .09); }
  for (const q of [1, -1]) for (const k of [.28, .55, .8]) { const X = E + (r - E) * k, y = y0 + (t - y0) * k + .06; Y.cubuk(T, V(-X, y, q * F * (1 - k)), V(X, y, q * F * (1 - k)), .04, .03); }
  // korkuluk (girişi açık)
  for (const [ax, az, bx, bz] of [[-W, -D, W, -D], [-W, -D, -W, D], [W, -D, W, D], [-W, D, -W / 3, D], [W / 3, D, W, D]]) for (const y of [.55, 1.02]) Y.cubuk(T, V(ax, y, az), V(bx, y, bz), .05, .06);
  Y.kutu(T, -1.1, .92, -.45, 1.1, .97, .45, { pah: .008 }); for (const s of [-.85, .85]) Y.kutu(T, s - .04, .22, -.35, s + .04, .92, .35, { pah: .006 }); for (const s of [-1, 1]) { Y.kutu(T, -1.1, .62, s * .85 - .16, 1.1, .66, s * .85 + .16, { pah: .006 }); for (const u of [-.8, .8]) Y.kutu(T, u - .03, .22, s * .85 - .12, u + .03, .62, s * .85 + .12, { pah: .004 }); }
  Y.engel(-W - .1, -D - .1, W + .1, D + .1); }); }
/** yeşil tenteli bahçe salıncağı */
function salincak(Y, x, z, a) { const D = M.metalM(0x3d5a48, { puruz: .5, metal: .3 }), B = M.bezM(0x3f6b52); Y.it(x, 0, z, a, () => { for (const s of [-.95, .95]) { Y.boru(D, [V(s, -.03, .62), V(s, 1.9, 0)], .024, { seg: 8 }); Y.boru(D, [V(s, -.03, -.62), V(s, 1.9, 0)], .024, { seg: 8 }); Y.boru(D, [V(s, .03, .7), V(s, .03, -.7)], .024, { seg: 8 }); for (const u of [-.18, .18]) Y.cubuk(D, V(s * .86, .95, u), V(s * .9, 1.88, 0), .012, .012, { pah: 0 }); }
  Y.boru(D, [V(-1, 1.9, 0), V(1, 1.9, 0)], .026, { seg: 8 }); Y.boru(D, [V(-.95, .03, -.7), V(.95, .03, -.7)], .02, { seg: 8 }); Y.it(0, 1.98, 0, 0, () => { Y.kutu(B, -1.12, -.012, -.66, 1.12, .012, .66, { pah: .004 }); for (const s of [-.66, .66]) Y.kutu(B, -1.12, -.15, s - .008, 1.12, 0, s + .008, { pah: .002 }); }, .12);
  Y.kutu(B, -.8, .46, -.24, .8, .56, .26, { pah: .03 }); Y.it(0, .52, -.26, 0, () => Y.kutu(B, -.8, 0, -.05, .8, .52, .05, { pah: .03 }), -.22); for (const s of [-.82, .82]) Y.cubuk(D, V(s, .72, -.28), V(s, .72, .24), .03, .03); Y.engel(-1, -.6, 1, .6); }); }

export function cevre(bl, { cit, sahne }) { const m = M.metalM(AN, { puruz: .5 }), q = { pah: .004 };
  // ön bahçe: ajurlu beton çit, üstünden taşan kırpılmış çit; köşede kapıya doğru kıvrılır
  const on = [[21.75, 112.0], [26.7, 111.6], [35, 110.5], [46.6, 109.3], [49.4, 109.8], [51.1, 110.75]]; const Y = bl(37, 110); kafesCit(Y, on, { h: 1.12, duvar: .3 });
  cit([[23.9, 112.5], [26.8, 112.3], [35, 111.2], [46.5, 110.05], [48.9, 110.5], [50.6, 111.5]], .95, 1.95, 'mey', { kart: .42, sik: 44 });
  // garajın yola ve avluya bakan yanı sarmaşık kaplı; kapıya yakın köşesi açık
  { const f = [.342, .94], r = [.94, -.342], G = (u, v) => [GA.x + r[0] * u + f[0] * v, GA.z + r[1] * u + f[1] * v]; cit([G(2.28, -2.75), G(2.28, 1.0)], .36, 2.5, 'mey', { kart: .4, sik: 70 }); cit([G(2.0, -3.02), G(-1.7, -3.02)], .36, 2.4, 'mey', { kart: .4, sik: 60 }); }
  // kapı: 5.8 m'lik kanatlar yerine tek parça sürgü; sağında yaya kapısı
  const A = [52.9, 111.2], B = [62.2, 109.6], YK = bl(57, 110); surguluKapi(sahne, A, B, { n: 6, levha: 5.2, yuz: -1, renk: AN, h: 1.72 });
  const Hx = .9855, Hz = -.1696, a = Math.atan2(-Hz, Hx); // ray ve beton eşik
  YK.it(A[0], 0, A[1], a, () => { YK.kutu(M.betonM(0xe8e4da), -.2, -.12, -.22, 9.6, .055, .22, { pah: .01, renk: 0xcfcbc0 }); YK.kutu(M.metalM(0x6b6e70, { puruz: .45, metal: .5 }), 0, .055, -.012, 17.2, .075, .012, { pah: 0 }); for (let i = 0; i < 6; i++) YK.kutu(M.betonM(0xe8e4da), 9.9 + i * 1.3, -.1, -.12, 10.3 + i * 1.3, .055, .12, { pah: .01, renk: 0xcfcbc0 });
    // direkler: beyaz başlıklı, kapıyı tutan makaralı dikme
    for (const [x, z] of [[-.1, 0], [-1.25, .0], [9.44, -.16], [9.44, .16]]) { YK.kutu(m, x - .05, -.1, z - .05, x + .05, 1.86, z + .05, q); YK.kutu(M.plastik(0xeceae4, .4), x - .045, 1.86, z - .045, x + .045, 2.04, z + .045, { pah: .008 }); }
    // yaya kapısı
    YK.it(-1.2, 0, 0, 0, () => { YK.kutu(m, .02, .1, -.03, 1.02, .17, .03, q); YK.kutu(m, .02, 1.66, -.03, 1.02, 1.72, .03, q); for (const x of [.02, .97]) YK.kutu(m, x, .1, -.03, x + .05, 1.72, .03, q); for (let t = .22; t < 1.64; t += .082) YK.it(0, t, 0, 0, () => YK.kutu(m, .07, -.043, -.005, .97, .043, .005, { pah: 0 }), .5); YK.kutu(M.metalM(0xb9bdc0, { metal: .6, puruz: .35 }), .88, .98, -.075, .93, 1.12, -.03, { pah: .006 }); YK.engel(0, -.06, 1.05, .06); });
    YK.kutu(M.plastik(0x1c1e21, .4), -1.33, 1.28, -.09, -1.2, 1.48, -.05, { pah: .01 }); // zil
    // motor kutusu (iç yanda)
    YK.kutu(M.plastik(0xe6e7e6, .45), 8.7, .03, .16, 9.05, .42, .42, { pah: .03 }); YK.engel(8.7, .16, 9.05, .42); });
  // köşede çite bağlanan dar pano
  { const p = [51.15, 110.8], r = [51.62, 111.35]; YK.it(p[0], 0, p[1], Math.atan2(-(r[1] - p[1]), r[0] - p[0]), () => { const L = Math.hypot(r[0] - p[0], r[1] - p[1]); for (let t = .14; t < 1.68; t += .082) YK.it(0, t, 0, 0, () => YK.kutu(m, 0, -.043, -.005, L, .043, .005, { pah: 0 }), .5); YK.kutu(m, 0, 1.66, -.03, L, 1.72, .03, q); YK.engel(0, -.06, L, .06); }); }
  // doğu ucunda yola dönen pano + köşedeki elektrik direği
  { const p = [62.32, 109.3], L = .85; YK.it(p[0], 0, p[1], Math.PI / 2, () => { YK.kutu(m, L - .05, -.1, -.04, L + .05, 1.78, .04, q); for (let t = .14; t < 1.68; t += .082) YK.it(0, t, 0, 0, () => YK.kutu(m, 0, -.043, -.005, L, .043, .005, { pah: 0 }), -.5); YK.kutu(m, 0, 1.66, -.03, L, 1.72, .03, q); YK.engel(0, -.06, L, .06); }); }
  // avlu
  kizilKameriye(bl(60, 131), 60.6, 131.9, -.16);
  { const y = bl(56, 127), T = M.tahtaM(0x8a7a66); y.it(54.6, 0, 128.2, .1, () => { y.kutu(T, -1.05, 0, -1.0, 1.05, 2.0, 1.0, { pah: .01, renk: 0x9a8a74 }); for (let i = 1; i < 14; i++) y.kutu(M.karanlik(), -1.05 + i * .15 - .004, .05, -1.004, -1.05 + i * .15 + .004, 1.98, 1.004, { pah: 0 }); olukluSac(y, M.metalM(0x4a4e52, { puruz: .5, metal: .2 }), -1.2, 1.2, 1.25, 2.02, -1.25, 2.4); y.kutu(M.tahtaM(0x7a6a56), -.4, 0, -1.03, .4, 1.8, -1.0, { pah: .006, renk: 0x7d6d5a }); y.engel(-1.05, -1, 1.05, 1); }); }
}
