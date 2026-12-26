// Kavşak köşesi: lokantanın oturma yeri (iki yana açılan koyu kırmızı tente, çit, tuğla duvar) ve lokantanın caddeye bakan yüzü.
// Uyduda "kırmızı çatılı kulübe" gibi duran şey tentedir: iki sokak görünümünün kesişimi aynı yere, 3,3–4,2 m yükseğe düşüyor; altında duvar yok.
import * as THREE from 'three';
import * as M from '../malzeme.js';
import { V, rastgele } from '../geo.js';
import { duvar, pencere } from '../evler.js';
import { SVT, HB, bahceDuvar, yaziM } from '../yapi.js';
import { MT, PL, DZ, saksi, sandalye } from '../ayrinti.js';
import { lamba } from './izmit.js';

export const kimler = ['kiosk']; // eski turuncu büfe: gerçekte yok, yerinde tente var

const TN = { x: 17.2, z: -62.2, f: [.342, -.94], en: 2.1, boy: 3.6 };      // tente: merkez, mahyanın yönü, yarım en, yarım boy
const LK = { x: 21.45, z: -42.75, n: [.208, -.978], on: 5.88 };            // beyaz bina: caddeye bakan yüzü n yönünde, merkezden 5,88 m
const aci = (f) => Math.atan2(f[0], f[1]);
const SIYAH = 0x202325, KOMUR = 0x2b2f33, TUGLA = 0xffffff, tugla = () => M.tuglaM({ ton: [.86, 1.3, 1.25] }); // kahveye çalan tuğla

export function alan({ AVLU, ALAN, YOL, nk }) { ALAN.push({ P: [[31.6, -45.4], [40.6, -43.4], [40.0, -37.4], [31.0, -39.4]], t: 0, g: .12 }); const I = YOL.izmit, D = 9.2; // a'dan (komşu parkenin köşesi) b'ye giden kenarın kaldırıma vardığı yer
  const ucu = (a, b) => { let p = a; for (let t = 0; t <= 1; t += .005) { p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; const o = nk(I, p, 0); if (Math.hypot(p[0] - o[0], p[1] - o[1]) <= D) break; } return p; };
  const k1 = [17, -57.2], k2 = [30.4, -48.4];
  AVLU.push({ P: [[16.6, -67.9], nk(I, [20.4, -64], -D), ucu(k1, nk(I, [20.4, -64], 8.75)), k1, [16.6, -53.4], [15.3, -53.6], [15.2, -57.0], [13.9, -58.4]], tur: 'parke' }); // tentenin altı
  AVLU.push({ P: [k2, ucu(k2, nk(I, [34, -49], 8.75)), nk(I, [39.6, -42.6], -D), [33.4, -44.6]], tur: 'parke' }); } // köşe yapının solundaki park yeri

/** yazı levhası: yüzü +z */
const yazi = (Y, t, x0, x1, y0, y1, z, zemin, renk) => { const g = new THREE.PlaneGeometry(x1 - x0, y1 - y0); g.translate((x0 + x1) / 2, (y0 + y1) / 2, z); Y.geo(yaziM(t, zemin, renk, (x1 - x0) / (y1 - y0)), g, { uv: 'koru' }); };
/** taş vazo (duvar dikmesinin üstünde) */
const vazo = (Y, x, y, z) => { const m = M.betonM(0x6e6258); let h = y; for (const [a, b, k] of [[.13, .13, .04], [.05, .05, .07], [.07, .15, .1], [.15, .17, .12], [.19, .19, .03], [.1, .04, .1]]) { Y.silindir(m, x, h, z, a, b, k, 16); h += k; } };

/** iki yana açılan tente: ortada dikmeler ve kiriş, yanlara inen kumaş, katlanır kollar */
function tente(Y) {
  Y.it(TN.x, 0, TN.z, aci(TN.f), () => { const W = TN.en, L = TN.boy, y0 = 4.2, y1 = 3.28, KM = M.bezM(0x741a22), D = M.metalM(0x24272a, { puruz: .5 }), q = { pah: .008 };
    for (const z of [-L + .75, L - .75]) { Y.kutu(D, -.08, .05, z - .08, .08, 4.0, z + .08, q); Y.kutu(D, -.26, .05, z - .26, .26, .075, z + .26, q); for (const [a, b] of [[-.19, -.19], [.19, -.19], [-.19, .19], [.19, .19]]) Y.silindir(M.galvaniz(), a, .075, z + b, .016, .016, .03, 6);
      for (const s of [-1, 1]) Y.cubuk(D, V(0, 3.35, z), V(s * .8, 3.72, z), .05, .05, q); }
    Y.kutu(D, -.09, 3.98, -L, .09, 4.14, L, q); for (const s of [-1, 1]) Y.kutu(M.metalM(0xe6e0d2, { puruz: .45 }), -.17, 4.0, s * L - .03, .17, 4.27, s * L + .03, { pah: .02 }); Y.kutu(M.metalM(0x3a1a1c, { puruz: .5 }), -.15, 4.2, -L, .15, 4.25, L, { pah: .02 });
    for (const s of [-1, 1]) {
      const n = 10, m = 24, g = new THREE.PlaneGeometry(1, 1, n, m), P = g.attributes.position; // kumaş: kolların arasında hafif sarkık
      for (let i = 0; i < P.count; i++) { const u = P.getX(i) + .5, v = P.getY(i) + .5, t = v * 4 % 1; P.setXYZ(i, s * (.12 + u * (W - .12)), y0 + (y1 - y0) * u - .05 * Math.sin(u * Math.PI) - .025 * Math.sin(t * Math.PI) * u, -s * (v - .5) * 2 * L); } g.computeVertexNormals(); Y.geo(KM, g);
      Y.kutu(M.metalM(0x4a2a2c, { puruz: .5 }), s * W - .045, y1 - .05, -L, s * W + .045, y1 + .04, L, { pah: .012 });
      { const g2 = new THREE.PlaneGeometry(2 * L, .24, 72, 1), Q = g2.attributes.position; g2.rotateY(s * Math.PI / 2); for (let i = 0; i < Q.count; i++) { const k = Q.getZ(i), alt = Q.getY(i) < 0; Q.setXYZ(i, s * (W + .05) + (alt ? .015 * Math.sin(k * 5.2) : 0), alt ? y1 - .27 + .018 * Math.abs(Math.sin(k * 5.2)) : y1 - .02, k); } g2.computeVertexNormals(); Y.geo(KM, g2); }
      for (const z of [-L + .5, -1.1, 1.1, L - .5]) { const b = z > 0 ? -1 : 1, a = V(s * .1, 4.02, z), o = V(s * 1.05, 3.66, z + b * .42), c = V(s * (W - .03), y1 - .02, z + b * .08); Y.cubuk(D, a, o, .055, .035, q); Y.cubuk(D, o, c, .045, .03, q); Y.silindir(D, o.x, o.y - .035, o.z, .035, .035, .07, 10); } }
    Y.engel(-.1, -L + .65, .1, -L + .85); Y.engel(-.1, L - .85, .1, L - .65);
    // altındaki masalar
    const T = M.tahtaM(0x7a5a40); for (const [x, z] of [[-1.05, -1.7], [1.0, -.5], [-1.05, .9], [1.0, 1.9]]) { Y.kutu(T, x - .38, .73, z - .6, x + .38, .77, z + .6, { pah: .008 }); for (const a of [-.32, .32]) for (const b of [-.52, .52]) Y.kutu(D, x + a - .02, .05, z + b - .02, x + a + .02, .73, z + b + .02, { pah: 0 });
      for (const b of [-.3, .3]) { sandalye(Y, x - .62, z + b, Math.PI / 2, 0x3b2c24); sandalye(Y, x + .62, z + b, -Math.PI / 2, 0x3b2c24); } Y.silindir(M.metalM(0xd9d7d0, { puruz: .3 }), x, .77, z, .035, .03, .12, 10); Y.engel(x - .4, z - .62, x + .4, z + .62); }
    // servis dolabı
    Y.kutu(MT(), -.5, .05, 2.05, .4, 2.0, 2.62, { pah: .015, renk: 0x6f7678 }); Y.kutu(MT(), -.45, .2, 2.62, -.07, 1.9, 2.635, { pah: .004, renk: 0x848b8d }); Y.kutu(MT(), -.03, .2, 2.62, .35, 1.9, 2.635, { pah: .004, renk: 0x848b8d }); for (const x of [-.12, .0]) Y.kutu(MT(), x, .95, 2.635, x + .02, 1.2, 2.66, { pah: 0, renk: 0x2a2d2f }); Y.engel(-.5, 2.05, .4, 2.62); });
}

/** lokantanın caddeye bakan yüzü: tuğla kemerli camlı ek, siyah tabela bandı, koyu sac köşe, ahşap teras, üst katta kahve pencereler */
function lokanta(Y) {
  const KH = M.ahsapBoya(0x7a4526), TG = tugla(), D = M.dograma(0x1f2224), DK = M.karanlik();
  Y.it(LK.x, 0, LK.z, aci(LK.n), () => {
    // üst kat: yeni sıva kabuğu ve dört kahve pencere (yerleri fotoğraftan)
    const PN = [[-4.6, 1.7], [-1.7, 2.0], [1.9, 2.0], [5.25, 2.1]], y0 = 4.15, h = 1.32;
    Y.it(0, 0, LK.on + .3, 0, () => { duvar(Y, M.sivaM(0xffffff, { kaba: .3, kir: { boy: .35, guc: .12, akis: .1, makro: .04 } }), -7.5, 7.5, 3.0, 6.44, .3, PN.map(([x, w]) => [x - w / 2, y0, x + w / 2, y0 + h]));
      for (const [x, w] of PN) { Y.dort(DK, V(x - w / 2, y0, -.285), V(x + w / 2, y0, -.285), V(x + w / 2, y0 + h, -.285), V(x - w / 2, y0 + h, -.285)); pencere(Y, { x, y: y0, w, h, dog: KH, kanat: w > 1.8 ? 3 : 2, denizlik: M.betonM(), perde: true }); } });
    // camlı ek
    const T0 = LK.on + .02, T1 = 8.9, A = -5.2, B = 7.4;
    const KM = [[-4.85, -2.95], [-2.3, -.25], [.6, 3.0], [4.05, 6.95]], ys = 2.22, r = .42, alt = .32;
    Y.it(0, 0, T1, 0, () => { const kemer = (a, b, e = 0) => { const L = [[a - e, alt - (e ? .02 : 0)]], c = (a + b) / 2, w = (b - a) / 2 + e; for (let i = 0; i <= 14; i++) { const t = Math.PI * (1 - i / 14); L.push([c + w * Math.cos(t), ys + (r + e) * Math.sin(t)]); } L.push([b + e, alt - (e ? .02 : 0)]); return L; };
      duvar(Y, TG, A, B, 0, 3.02, .28, KM.map(([a, b]) => kemer(a, b).reverse()), { renk: TUGLA });
      KM.forEach(([a, b], j) => { const L = kemer(a, b), c = (a + b) / 2, w = (b - a) / 2;
        for (let i = 0; i < 17; i++) { const t = Math.PI * (i + .5) / 17, x = c + (w + .07) * Math.cos(t), y = ys + (r + .07) * Math.sin(t); Y.it(x, y, 0, 0, () => Y.kutu(TG, -(Math.PI * (w + .3) / 17) / 2.4, -.07, -.03, (Math.PI * (w + .3) / 17) / 2.4, .07, .022, { pah: .006, renk: i % 2 ? 0xe2cfc6 : 0xc4aea4 }), 0, Math.atan2((r + .07) * Math.cos(t), -(w + .07) * Math.sin(t))); }
        Y.dort(DK, V(a - .1, alt, -1.6), V(b + .1, alt, -1.6), V(b + .1, 2.75, -1.6), V(a - .1, 2.75, -1.6), { renk: 0xa09488 });
        const n = Math.round((b - a) / .95), yk = (x) => ys + r * Math.sqrt(Math.max(0, 1 - ((x - c) / w) ** 2)); for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, k = i === 0 ? .03 : i === n ? -.03 : 0; Y.kutu(D, x + k - .03, alt, -.2, x + k + .03, yk(x + k * 2) - .005, -.14, { pah: .004 }); }
        Y.kutu(D, a, alt, -.2, b, alt + .07, -.14, { pah: 0 }); Y.kutu(D, a, ys - .05, -.2, b, ys + .01, -.14, { pah: 0 }); if (j !== 2) Y.kutu(D, a, alt + .75, -.2, b, alt + .8, -.14, { pah: 0 });
        for (let i = 1; i < L.length - 2; i++) Y.cubuk(D, V(L[i][0], L[i][1] - .02, -.17), V(L[i + 1][0], L[i + 1][1] - .02, -.17), .05, .06, { pah: 0 });
        { const s = new THREE.Shape(L.map((p) => new THREE.Vector2(...p))), g = new THREE.ShapeGeometry(s); g.translate(0, 0, -.17); Y.geo(M.cam(), g); }
        if (j === 2) for (const s of [-1, 1]) Y.boru(M.metalM(0xcfd2d3, { puruz: .25, metal: .8 }), [V(c + s * .1, 1.0, -.14), V(c + s * .1, 1.0, -.08), V(c + s * .1, 1.7, -.08), V(c + s * .1, 1.7, -.14)], .014, { seg: 8, don: .03 }); });
      // içerideki masalar ve sarkan lambalar
      for (const x of [-3.9, -1.28, 4.75, 6.3]) { Y.kutu(M.tahtaM(0xb08a64), x - .5, 1.0, -1.25, x + .5, 1.04, -.65, { pah: .006 }); Y.kutu(D, x - .04, .32, -.99, x + .04, 1.0, -.91, { pah: 0 }); Y.kutu(D, x - .22, .3, -1.15, x + .22, .33, -.75, { pah: 0 }); Y.it(x, .3, -1.42, 0, () => sandalye(Y, 0, 0, 0, 0x4a3426)); Y.it(x, .3, -.47, 0, () => sandalye(Y, 0, 0, Math.PI, 0x4a3426)); Y.cubuk(D, V(x, 2.2, -.95), V(x, 2.95, -.95), .012, .012, { pah: 0 }); Y.silindir(M.duz(0xffdca6, .6), x, 2.06, -.95, .1, .05, .16, 14); }
      // duvar lambaları
      for (const x of [-2.62, .17, 3.52, 7.18]) { Y.kutu(D, x - .05, 2.3, 0, x + .05, 2.5, .06, { pah: .006 }); Y.kutu(D, x - .06, 2.18, .05, x + .06, 2.42, .17, { pah: .01 }); Y.kutu(M.duz(0xffe2b0, .6), x - .045, 2.2, .165, x + .045, 2.38, .175, { pah: 0 }); } });
    Y.it(B, 0, T1, Math.PI / 2, () => duvar(Y, TG, 0, T1 - T0, 0, 3.4, .28, [[.7, 1.0, 2.3, 2.3]], { renk: TUGLA })); Y.it(B, 0, T1, Math.PI / 2, () => pencere(Y, { x: 1.5, y: 1.0, w: 1.6, h: 1.3, dog: D, kanat: 2, denizlik: M.betonM() }));
    Y.kutu(HB(), A, -.1, T0, B - .01, .3, T1 - .01, { pah: .01, renk: 0xb9b4aa }); // döşeme
    // beyaz panel çatı
    { const C = M.metalM(0xe9e9e5, { puruz: .5, metal: .05 }); Y.it(0, 3.5, T0, 0, () => { const L = T1 + .12 - T0; Y.cubuk(C, V((A + B) / 2, .02, .3), V((A + B) / 2, -.09, L), B - A + .1, .07, { pah: .005 }); for (let x = A + .5; x < B; x += 1) Y.cubuk(C, V(x, .07, .3), V(x, -.04, L), .06, .035, { pah: .004 }); }); }
    // koyu sac köşe
    { const X0 = -8.0, X1 = -5.2, t0 = 6.2, t1 = 9.0, S = MT(), k = { renk: KOMUR, pah: .01 }; Y.kutu(S, X0, 0, t0, X1, 3.05, t1, k); Y.kutu(S, X0 - .06, 0, t0 - .02, X0, .12, t1 + .04, { renk: SIYAH, pah: 0 });
      for (let x = X0 + .1; x < X1; x += .28) Y.kutu(S, x - .012, .1, t1, x + .012, 3.0, t1 + .012, { renk: 0x383d42, pah: 0 }); for (let z = t0 + .1; z < t1; z += .28) Y.kutu(S, X0 - .012, .1, z - .012, X0, 3.0, z + .012, { renk: 0x383d42, pah: 0 });
      Y.it(0, 0, t1 + .014, 0, () => { Y.kutu(S, -6.25, 1.0, 0, -5.45, 2.6, .03, { renk: 0x14171a, pah: 0 }); Y.dort(M.cam(), V(-6.2, 1.05, .035), V(-5.5, 1.05, .035), V(-5.5, 2.55, .035), V(-6.2, 2.55, .035)); [['KÖFTE', 2.25], ['SUCUK', 1.75], ['KEBAP', 1.25]].forEach(([t, y]) => yazi(Y, t, -7.75, -6.5, y, y + .34, .012, KOMUR, 0xe2762c)); });
      Y.it(X0 - .014, 0, (t0 + t1) / 2, -Math.PI / 2, () => { for (const [a, b] of [[-1.2, -.35], [-.2, .65]]) { Y.kutu(S, a, 1.45, 0, b, 2.55, .03, { renk: 0x14171a, pah: 0 }); Y.kutu(PL(), a + .1, 1.55, .03, b - .1, 2.05, .036, { renk: a < -1 ? 0x7a2f22 : 0x5a2a1e, pah: 0 }); Y.dort(M.cam(), V(a, 1.45, .04), V(b, 1.45, .04), V(b, 2.55, .04), V(a, 2.55, .04)); } yazi(Y, 'IZGARA', -1.2, -.2, .75, 1.1, .012, KOMUR, 0xe2762c); yazi(Y, 'DÖNER', -.05, .85, .75, 1.1, .012, KOMUR, 0xe2762c); });
      Y.kutu(S, X0 - .08, 3.03, t0 - .06, X1, 3.13, t1 + .02, { renk: SIYAH, pah: .008 }); Y.engel(X0, t0, X1, t1);
      // galvaniz baca ve merdiveni
      const G = M.galvaniz(), bx = -7.62, bz = 7.05; for (let y = 3.1; y < 9.4; y += 1.05) { Y.kutu(G, bx - .2, y, bz - .2, bx + .2, y + 1.04, bz + .2, { pah: .012 }); Y.kutu(G, bx - .225, y + 1.0, bz - .225, bx + .225, y + 1.05, bz + .225, { pah: .004 }); }
      { const g = new THREE.ConeGeometry(.42, .24, 4); g.rotateY(Math.PI / 4); g.translate(bx, 9.75, bz); Y.geo(M.metalM(0x4a4e50), g); for (const a of [-.17, .17]) Y.cubuk(G, V(bx + a, 9.35, bz), V(bx + a, 9.66, bz), .03, .03, { pah: 0 }); }
      for (const z of [bz - .16, bz + .16]) Y.cubuk(MT(), V(bx - .34, 3.12, z), V(bx - .34, 8.0, z), .03, .03, { pah: 0, renk: 0x55595c }); for (let y = 3.4; y < 8; y += .33) Y.cubuk(MT(), V(bx - .34, y, bz - .16), V(bx - .34, y, bz + .16), .022, .022, { pah: 0, renk: 0x55595c }); for (const y of [4.2, 6, 7.8]) Y.cubuk(MT(), V(bx - .34, y, bz), V(bx - .2, y, bz), .03, .03, { pah: 0, renk: 0x55595c }); }
    // siyah tabela bandı: önde boydan boya, köşeden dönüyor
    { const S = M.metalM(SIYAH, { puruz: .5 }); Y.kutu(S, -8.12, 3.02, 9.0, 7.5, 3.78, 9.16, { pah: .01 }); Y.kutu(S, -8.12, 3.14, 6.7, -7.98, 3.78, 9.0, { pah: .01 }); yazi(Y, 'KASAP', -2.6, 1.2, 3.1, 3.72, 9.165, SIYAH, 0xf4f3ee); yazi(Y, 'IZGARA · LOKANTA', 1.8, 6.6, 3.2, 3.62, 9.165, SIYAH, 0xf4f3ee); yazi(Y, 'KASAP', -7.6, -5.2, 3.1, 3.72, 9.165, SIYAH, 0xf4f3ee); Y.it(-8.125, 0, 7.85, -Math.PI / 2, () => yazi(Y, 'IZGARA', -1.0, 1.0, 3.2, 3.72, .0, SIYAH, 0xf4f3ee));
      for (let x = -7; x < 7.4; x += 2.4) { Y.cubuk(MT(), V(x, 3.76, 9.1), V(x, 3.9, 9.4), .02, .02, { pah: 0, renk: SIYAH }); Y.kutu(MT(), x - .09, 3.84, 9.36, x + .09, 3.92, 9.48, { pah: .01, renk: SIYAH }); } }
    // ahşap teras ve basamaklar
    { const T = M.tahtaM(0xa58c76), a = -2.6, b = 4.7, z0 = 9.0, z1 = 11.1; for (let z = z0; z < z1 - .05; z += .15) Y.kutu(T, a, .26, z, b, .3, z + .142, { pah: .003 }); Y.kutu(T, a, 0, z1 - .04, b, .26, z1, { pah: 0 }); for (const s of [a, b - .04]) Y.kutu(T, s, 0, z0, s + .04, .26, z1, { pah: 0 }); Y.kutu(T, .3, 0, z1, b, .1, z1 + .66, { pah: .004 }); Y.kutu(T, .3, .1, z1, b, .2, z1 + .33, { pah: .004 });
      for (const [x, z] of [[-1.6, 10.2], [.0, 10.25]]) { Y.kutu(T, x - .36, 1.02, z - .36, x + .36, 1.06, z + .36, { pah: .008 }); for (const s of [-.3, .3]) for (const u of [-.3, .3]) Y.kutu(MT(), x + s - .018, .3, z + u - .018, x + s + .018, 1.02, z + u + .018, { pah: 0, renk: SIYAH }); Y.engel(x - .36, z - .36, x + .36, z + .36); }
      const r = rastgele(31); for (const x of [-2.35, 4.45]) { Y.kutu(T, x - .2, .3, 10.2, x + .2, .72, 11.0, { pah: .01 }); for (const z of [10.35, 10.6, 10.85]) saksi(Y, x, .7, z, r, { r: .1 }); }
      // kömür torbaları: sarı ve mavi
      for (let i = 0; i < 6; i++) for (let j = 0; j < 5 - (i % 3 === 2 ? 1 : 0); j++) Y.it(-4.85 + i * .37, .02 + j * .2, 9.5 + r.n(.03), r.n(.06), () => Y.kutu(PL(), -.17, 0, -.28, .17, .19, .28, { pah: .055, renk: i < 3 ? 0xd8b52c : 0x2f62a8 })); Y.engel(-5.05, 9.2, -2.8, 9.8); }
    Y.engel(A, T0, B, T1); Y.engel(-2.6, 9.0, 4.7, 11.1); });
}

export function cevre(bl, { cit, nk, boyunca, YOL }) { const I = YOL.izmit, S = YOL.suleymaniye; const yola = (x, z) => { const n = I.nokta(I.sYak(x, z), 0); return Math.atan2(n[0] - x, n[1] - z); };
  tente(bl(TN.x, TN.z)); lokanta(bl(22, -50));
  // --- cadde yanı: alçak tuğla duvar, vazolu dikmeler, içeride budanmış çit
  { const Y = bl(18, -67), k = nk(S, [15.7, -70.2], 3.2), W = [nk(I, [17.4, -68.2], -9.5), nk(I, [18.9, -66.4], -9.5), nk(I, [21.2, -63.7], -9.5)]; bahceDuvar(Y, [k, ...W], { h: 1.05, kal: .22, m: tugla(), renk: TUGLA });
    vazo(Y, k[0], 1.43, k[1]); for (const p of [W[1], W[2]]) Y.it(p[0], 0, p[1], yola(...p), () => { Y.kutu(tugla(), -.22, -.15, -.22, .22, 1.35, .22, { pah: .01, renk: TUGLA }); Y.kutu(HB(), -.28, 1.35, -.28, .28, 1.43, .28, { pah: .015 }); vazo(Y, 0, 1.43, 0); Y.engel(-.22, -.22, .22, .22); });
    cit(boyunca(I, [17.2, -68.4], [20.6, -64.4], -10.15, 3), .85, 2.2, 'ctm', { kart: .42, sik: 48 }); cit([[20.9, -62.7], [20.3, -61.2]], .9, 1.35, 'ctm', { kart: .42, sik: 48 });
    // duvara yaslı pano: çayır resmi
    const p = nk(I, [(W[1][0] + W[2][0]) / 2, (W[1][1] + W[2][1]) / 2], -9.24); Y.it(p[0], 0, p[1], yola(...p), () => { const w = 1.3, z = (y) => .1 - y * .16; const dl = (y0, y1, renk, x0 = -w, x1 = w, k = 0) => Y.dort(DZ(), V(x0, y0, z(y0) + k), V(x1, y0, z(y0) + k), V(x1, y1, z(y1) + k), V(x0, y1, z(y1) + k), { renk });
      Y.cubuk(M.galvaniz(), V(0, .1, z(.1) - .02), V(0, 1.6, z(1.6) - .02), 2 * w + .06, .03, { yan: V(1, 0, 0), pah: .004 }); dl(.98, 1.58, 0x7fb4d8); dl(.62, .98, 0x8fae5a); dl(.12, .62, 0x4f7a34); for (const [x, b, h] of [[-.9, .8, .26], [.1, 1.0, .2], [.95, .7, .3]]) Y.dort(DZ(), V(x - b / 2, .98, z(.98) + .003), V(x + b / 2, .98, z(.98) + .003), V(x + b * .2, .98 + h, z(.98 + h) + .003), V(x - b * .25, .98 + h * .8, z(.98 + h * .8) + .003), { renk: 0x5d8a5a });
      const g = new THREE.PlaneGeometry(2.2, .35); g.rotateX(-Math.atan(.16)); g.translate(0, .38, z(.38) + .012); Y.geo(yaziM('BESİCİLİK', 0x4f7a34, 0xf6e25a, 6.4), g, { uv: 'koru' }); Y.engel(-w, -.15, w, .12); }); }
  // --- mavi çöp kutusu, sokak lambası, sokak adı levhası
  { const p = nk(I, [21.9, -62.3], -9.75), Y = bl(...p); Y.it(p[0], 0, p[1], yola(...p) + .2, () => { const G = M.metalM(0x2c3134, { puruz: .5 }), B = M.plastik(0x1f55a8, .5); for (const s of [-.24, .24]) Y.kutu(G, s - .02, 0, -.02, s + .02, 1.05, .02, { pah: .004 }); Y.boru(G, [V(-.24, 1.05, 0), V(0, 1.2, 0), V(.24, 1.05, 0)], .018, { seg: 8 }); Y.silindir(B, 0, .36, 0, .15, .19, .55, 18); Y.silindir(B, 0, .9, 0, .2, .2, .03, 18); Y.silindir(M.karanlik(), 0, .931, 0, .17, .17, .002, 18); Y.engel(-.26, -.2, .26, .2); }); }
  { const p = nk(I, [17.6, -70.0], -7.9); lamba(bl(...p), p[0], p[1], yola(...p)); }
  { const p = nk(I, [16.5, -70.4], -8.6), Y = bl(...p); Y.it(p[0], 0, p[1], yola(...p), () => { Y.silindir(M.galvaniz(), 0, 0, 0, .03, .03, 2.95, 10); const L = M.metalM(0x1f4fa0, { puruz: .4 }); for (const [y, t, a] of [[2.68, 'SÜLEYMANİYE CD.', .35], [2.4, 'İZMİT CD.', -.35]]) Y.it(0, 0, 0, a, () => { Y.kutu(L, -.4, y, .03, .4, y + .22, .045, { pah: .003 }); yazi(Y, t, -.38, .38, y + .02, y + .2, .047, 0x1f4fa0, 0xffffff); }); Y.it(0, 2.12, 0, .2, () => { const g = new THREE.CylinderGeometry(.21, .21, .012, 28); g.rotateX(Math.PI / 2); g.translate(0, 0, -.04); Y.geo(M.metalM(0xa9adaf, { puruz: .45 }), g); }); Y.engel(-.05, -.05, .05, .05); }); }
  // --- bej kare şemsiye
  { const x = 17.6, z = -56.2, Y = bl(x, z); Y.it(x, 0, z, aci(LK.n), () => { Y.silindir(M.tahtaM(0x8a6a4a), 0, .1, 0, .03, .028, 2.75, 10); Y.kutu(HB(), -.35, 0, -.35, .35, .12, .35, { pah: .02 }); const g = new THREE.ConeGeometry(1.75, .5, 4, 1, true); g.rotateY(Math.PI / 4); g.translate(0, 2.62, 0); Y.geo(M.bezM(0xe2d6b8), g, { uv: 'koru' }); for (let i = 0; i < 4; i++) Y.it(0, 0, 0, i * Math.PI / 2, () => { Y.dort(M.bezM(0xd8cbab), V(-1.237, 2.2, 1.237), V(1.237, 2.2, 1.237), V(1.237, 2.37, 1.237), V(-1.237, 2.37, 1.237)); Y.cubuk(M.tahtaM(0x8a6a4a), V(0, 2.2, 0), V(.8, 2.5, .8), .025, .02, { pah: 0 }); });
      for (const s of [-1, 1]) sandalye(Y, s * .85, 0, -s * Math.PI / 2, 0x3b2c24); Y.engel(-.35, -.35, .35, .35); }); }
}
export const agaclar = { meyve1: [[14.5, -57.8, 1.0], [13.8, -54.7, .9], [37.4, -40.6, 1.1]], incir: [[33.0, -43.4, .95]] };
