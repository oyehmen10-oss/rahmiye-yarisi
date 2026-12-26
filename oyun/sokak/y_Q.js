// İdeal Sokak'ın üst yarısından üç ev: i7x burada baştan kurulur; i3x ve i5x'in gövdesi ideal2.js'te, eskime ve tahta ayrıntısı buradan gelir.
// Sokağın içinde sokak görünümü yok: yer, yön, çatı biçimi ve rengi uydudan; cephe ayrıntıları tahmindir.
import * as THREE from 'three';
import * as M from '../malzeme.js';
import { V, rastgele } from '../geo.js';
import { P, KP, HB } from '../yapi.js';
import { MT, PL, AH, saksi } from '../ayrinti.js';
import { leke, akinti, inis, ot } from './y_I.js';
export const kimler = ['i7x'];
const PAN = () => M.metalM(0xffffff, { puruz: .6 }), BOZ = [0x6b5f4f, 0x5d5345, 0x776a57, 0x544a3e, 0x655a4c], INCE = { lod: 'ince' };

/** kapı ve pencereleri atlayarak dikey tahta kaplama; ust(x): tahtanın bittiği yükseklik */
export function tahtaKapla(e, ad, y0, ust, toh, renk = BOZ) { const r = rastgele(toh); e.yuz(ad, (L) => { const D = (e.dl[ad] || []).map((q) => [q[0] - .1, q[1] - .1, q[2] + .1, q[3] + .1]); let x = -L / 2 + .012; while (x < L / 2 - .05) { let w = r.ar(.12, .19); if (x + w > L / 2 - .07) w = L / 2 - .012 - x; const a = x + .004, b = x + w - .004, t = Math.min(ust(a), ust(b)) - r.ar(0, .03), rk = r.sec(renk), z = r.ar(.018, .028), S = [[y0 + r.ar(0, .04), t]]; for (const q of D) if (q[0] < b && q[2] > a) for (let i = S.length - 1; i >= 0; i--) { const [u, v] = S[i]; if (q[1] < v && q[3] > u) S.splice(i, 1, ...[[u, q[1]], [q[3], v]].filter((k) => k[1] - k[0] > .06)); } for (const [u, v] of S) e.Y.kutu(AH(), a, u, 0, b, v, z, { pah: .003, renk: rk, kay: [r() * 3, r() * 3] }); x += w; } }); }

/** i3x: su basmanında nem, pencere altlarında akıntı, iniş boruları, kapı önü */
export function i3Ek(e) { const r = rastgele(611), H = e.H;
  for (const [ad, x, y, a, b, k, t] of [['on', -2.6, .78, .9, .26, 0x84848a, 1], ['on', 3.1, .8, .8, .3, 0x87878d, 2], ['sag', -1.4, .85, 1.1, .34, 0x828288, 3], ['sag', 2.6, .75, .7, .22, 0x87878d, 4], ['arka', 1.9, .85, .9, .32, 0x828288, 5], ['arka', -3.6, .78, .8, .26, 0x86868c, 6], ['sol', -2.2, .8, .8, .28, 0x85858b, 7]]) leke(e, ad, x, y, a, b, k, 620 + t, { alt: .47, k: .004 });
  for (const [ad, x, w, yu, yd, t] of [['on', 1.9, 1.2, 1.36, .85, 1], ['on', -3.5, 1.3, 1.36, .9, 2], ['sag', .4, 1.2, 1.36, .85, 3], ['sag', -3.2, 1.2, 4.12, 3.5, 4], ['arka', 3.2, 1.2, 4.12, 3.5, 5], ['arka', -3, 1.2, 4.12, 3.45, 6], ['sol', -3.4, 1.0, 4.12, 3.5, 7]]) akinti(e, ad, x - w / 2, x + w / 2, yu, yd, 0x8b8b92, 630 + t);
  inis(e, 'arka', 4.95, H, 0x5f5a55); inis(e, 'sag', 4.72, H, 0x5f5a55);
  for (const [ad, L] of [['on', 5], ['sag', 4.8], ['arka', 5]]) e.yuz(ad, () => ot(e.D, 0, 0, .13, L, .06, .24, 34, r));
  e.yuz('arka', () => { saksi(e.D, 1.3, 0, .42, r, { r: .17, h: .26 }); saksi(e.D, 1.72, 0, .36, r, { r: .13, h: .2, renk: 0x3a3c3e }); }); }
/** i3k ve i5s: tek tek tahtalı damlar */
export function i3kEk(e) { const H = e.H; for (const [i, ad] of ['on', 'sag', 'sol', 'arka'].entries()) tahtaKapla(e, ad, .06, () => H - .02, 641 + i); e.yuz('on', () => ot(e.D, .9, 0, .12, .5, .06, .22, 14, rastgele(645))); }
export function i5sEk(e) { const H = e.H, Y = e.Y, eg = .2, yr = 4.3 / 2 + .35; for (const [i, ad] of ['on', 'arka'].entries()) tahtaKapla(e, ad, .06, () => H - .02, 651 + i); for (const [i, ad] of ['sag', 'sol'].entries()) tahtaKapla(e, ad, .06, (x) => H + eg * (yr - Math.abs(x)) - .08, 653 + i);
  const r = rastgele(656); e.yuz('on', () => { ot(e.D, 0, 0, .14, 3.5, .08, .3, 40, r); Y.it(.55, 0, .22, 0, () => { for (const x of [-.2, .2]) Y.cubuk(AH(), V(x, 0, .3), V(x, 2.05, 0), .05, .035, { renk: 0x7d6a4e }); for (let k = 1; k < 7; k++) Y.cubuk(AH(), V(-.2, k * .3, .3 - k * .044), V(.2, k * .3, .3 - k * .044), .035, .025, { renk: 0x715f45 }); }); }); }
/** i5x: etekte nem, akıntı, dökülen sıva, iniş, kapı önü eşyası */
export function i5Ek(e) { const r = rastgele(661);
  for (const [ad, x, y, a, b, k, t] of [['on', -3.4, .7, .8, .28, 0xb9b09a, 1], ['on', .4, .62, .9, .22, 0xb5ac96, 2], ['sag', -4.2, .7, .9, .3, 0xb9b09a, 3], ['arka', 2.6, .75, 1.0, .34, 0xb3aa94, 4], ['arka', -1.6, .66, .8, .24, 0xb8af99, 5], ['sol', -2.4, .7, 1.4, .3, 0xb5ac96, 6], ['sol', 3.2, .75, 1.2, .34, 0xb2a993, 7], ['sol', 1.6, 3.5, .5, .28, 0xc6bda6, 8]]) leke(e, ad, x, y, a, b, k, 670 + t, { alt: .37, k: .004 });
  for (const [ad, x, w, yu, yd, t] of [['on', -2.6, 1.2, 1.2, .78, 1], ['on', -3.05, 1.2, 3.92, 3.4, 2], ['sag', -5.1, 1.1, 1.2, .8, 3], ['sag', 4.6, 1.1, 3.92, 3.4, 4], ['sol', -4, 1.1, 3.92, 3.35, 5], ['sol', 4, 1.0, 1.2, .75, 6], ['sol', 0, 1.0, 1.2, .8, 7], ['arka', 2.2, 1.0, 3.92, 3.4, 8]]) akinti(e, ad, x - w / 2, x + w / 2, yu, yd, 0xbdb49e, 680 + t);
  for (const [ad, L, n] of [['sol', 6.3, 52], ['arka', 4.1, 28]]) e.yuz(ad, () => ot(e.D, 0, 0, .13, L, .07, .28, n, r));
  e.yuz('on', () => { e.D.kutu(M.bezM(0x5c4a40), 2.2, .352, .34, 3.0, .364, .74, { pah: .003 }); }); }

export function evler(ev) {
  // i7x: şantiyenin gri panel kulübesi. Uydu: 5,8 × 3,4 m, açık mavi-beyaz sac çatı
  ev('i7x', 410.3, 258.95, 5.8, 3.4, [.4226, .9063], { h: 2.42, sub: .26, renk: 0xb9bdbc, siva: PAN(), subM: M.karanlik(), subRenk: 0x2a2826, gorHep: ['on', 'sag', 'sol'], dog: 0xe4e6e4, cati: { t: 'tek', s: .25, yuk: .3, renk: 0xbfc8d0, pas: .03, oluk: 0, kalkan: 0xb9bdbc }, on: [[P(-1.75, 1.2, .95, 1.05, { sv: 0, pm: 0x55595c }), KP(.4, .9, 2, { renk: 0xa9afb0, sun: 0, bas: 0, cam: true }), P(2, .9, .95, 1.05, { sv: 0, pm: 0x55595c })]], sag: [[]], sol: [[P(0, .8, .7, 1.25, { sv: 0 })]], arka: [[P(1.6, .6, .45, 1.55, { sv: 0, kn: 1 })]], kor: 1, ek: i7Ek });
}
function i7Ek(e) { const Y = e.Y, D = e.D, H = e.H, r = rastgele(601), m = PAN(), MV = 0x365a78, y0 = .26;
  // çelik kasa: köşe dikmeleri, alt ve üst kuşak; panel ek yerleri
  for (const [ad, L] of [['on', 5.8], ['sag', 3.4], ['sol', 3.4], ['arka', 5.8]]) e.yuz(ad, () => { for (const s of [-1, 1]) Y.kutu(m, s * (L / 2 - .05) - .05, .16, -.02, s * (L / 2 - .05) + .05, H + .02, .034, { pah: .006, renk: MV }); Y.kutu(m, -L / 2 + .1, .16, -.02, L / 2 - .1, y0 + .06, .032, { pah: .006, renk: MV }); Y.kutu(m, -L / 2 + .1, H - .1, -.02, L / 2 - .1, H + .02, .032, { pah: .006, renk: MV });
    for (let x = -L / 2 + .1; x < L / 2 - .1; x += .115) { const d = (e.dl[ad] || []).find((q) => q[0] - .05 < x && q[2] + .05 > x), Q = d ? [[y0 + .06, d[1] - .06], [d[3] + .06, H - .1]] : [[y0 + .06, H - .1]]; for (const [a, b] of Q) if (b - a > .05) Y.kutu(m, x - .012, a, -.004, x + .012, b, .006, { pah: 0, renk: 0xa6abab, ...INCE }); } });
  // altında briket ayaklar
  for (const x of [-2.6, 0, 2.6]) for (const z of [-1.45, 1.45]) Y.kutu(HB(), x - .2, -.12, z - .15, x + .2, .17, z + .15, { pah: .01, renk: 0xa39f94 });
  // etekte çamur sıçraması, çatıdan akan pas
  for (const [ad, x, w, t] of [['on', -1.9, 1.5, 1], ['on', 2.1, 1.3, 2], ['sag', 0, 2.2, 3], ['sol', .2, 2.0, 4]]) leke(e, ad, x, .42, w / 2, .15, 0x9c8f7a, 690 + t, { alt: .33, k: .008, pur: .2 }); for (const [ad, x, t] of [['on', -.6, 1], ['sag', .9, 2], ['sol', -1.2, 3]]) akinti(e, ad, x - .06, x + .06, H - .11, 1.7, 0x9b8a78, 696 + t, .008);
  // kapı önü: palet basamak, paspas, lamba, yangın tüpü, uyarı levhası, pano ve kablosu, klima
  e.yuz('on', () => { const T = AH(); for (const x of [-.18, .4, .98]) Y.kutu(T, x - .05, -.02, .06, x + .05, .1, .98, { pah: .003, renk: 0x7d6b50 }); for (let i = 0; i < 7; i++) Y.kutu(T, -.24, .1, .07 + i * .132, 1.04, .124, .17 + i * .132, { pah: .003, renk: r.sec([0x8c7858, 0x7f6c4f, 0x97835f]), cev: 1 }); /* basamağın üstünden yürünür: engel yok */ D.kutu(M.bezM(0x3d3f40), .05, .125, .16, .75, .137, .56, { pah: .003 });
    D.kutu(PL(), .3, H - .22, .03, .5, H - .13, .12, { pah: .01, renk: 0xe8e8e2 }); D.silindir(PL(), 1.12, .95, .09, .055, .055, .38, 12, { renk: 0xa81f1c }); D.silindir(MT(), 1.12, 1.33, .09, .02, .02, .07, 8, { renk: 0x2a2c2e }); D.kutu(MT(), 1.09, 1.05, 0, 1.15, 1.1, .04, { pah: 0, renk: 0x55595c });
    D.kutu(PL(), -.72, 1.45, .006, -.3, 1.9, .014, { pah: .003, renk: 0xe6e6e0 }); { const g = new THREE.CircleGeometry(.13, 3, Math.PI / 2); g.translate(-.51, 1.71, .018); D.geo(PL(), g, { renk: 0xd9a81c }); } for (const [y, w, k] of [[1.56, .3, 0x2b4f8c], [1.5, .22, 0x55585a]]) D.kutu(PL(), -.51 - w / 2, y, .014, -.51 + w / 2, y + .03, .017, { pah: 0, renk: k });
    ot(D, 0, 0, .1, 2.8, .1, .22, 26, r); });
  e.yuz('sol', () => { Y.kutu(MT(), .95, 1.1, .0, 1.35, 1.7, .17, { pah: .01, renk: 0x9ba0a0 }); D.kutu(MT(), 1.0, 1.16, .17, 1.3, 1.64, .178, { pah: .004, renk: 0xa9aeae }); D.boru(PL(), [V(1.15, 1.1, .08), V(1.15, .4, .08), V(1.15, .06, .3)], .018, { seg: 7, don: .1, renk: 0x26282a }); D.boru(PL(), [V(1.15, 1.7, .08), V(1.15, H - .05, .05)], .014, { seg: 6, renk: 0x26282a }); });
  e.klima('sag', .5, 1.9); }

// kulübenin çevresi: uydudaki açık renk kereste ve torbalar
export function cevre(bl) { const r = rastgele(605), w = bl(410, 262), T = AH();
  w.it(409.2, 0, 263.4, .95, () => { for (const x of [-1.3, 0, 1.3]) w.kutu(T, x - .05, 0, -.62, x + .05, .09, .62, { pah: .003, renk: 0x6f5e46 }); for (let k = 0; k < 3; k++) for (let i = 0; i < 6 - k; i++) { const z = -.55 + i * .2 + k * .06 + r.n(.012), u = r.ar(-.12, .12); w.kutu(T, -1.9 + u, .09 + k * .052, z, 1.9 + u, .138 + k * .052, z + .17, { pah: .003, renk: r.sec([0xa08a62, 0x94805a, 0xad976e, 0x8a7650]), cev: 1, kay: [r() * 3, 0] }); } w.engel(-1.9, -.62, 1.9, .66); });
  for (const [x, z, a, n] of [[413.4, 262.4, .4, 4], [414.3, 261.6, -.2, 3]]) w.it(x, 0, z, a, () => { w.kutu(T, -.55, 0, -.42, .55, .1, .42, { pah: .003, renk: 0x7d6b50 }); for (let k = 0; k < n; k++) for (const s of [-1, 1]) w.it(s * .27, .1 + k * .115, r.n(.02), r.n(.05), () => w.kutu(PL(), -.25, 0, -.37, .25, .11, .37, { pah: .035, renk: r.sec([0xc9c6bb, 0xbdbab0, 0xd2cfc5]) })); w.engel(-.55, -.42, .55, .42); }); }
