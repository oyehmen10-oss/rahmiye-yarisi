// Pembe sıra: iki katlı pembe ev; altta bakkal, berber, camlı çay ocağı. Güneydoğusunda bordo sac sundurma, arsada çökük tahta samanlık.
import * as THREE from 'three';
import * as M from '../malzeme.js';
import { V, rastgele } from '../geo.js';
import { olukluSac } from '../evler.js';
import { P, KP, BK, VT, LO, SV, SVT, HB, bahceDuvar } from '../yapi.js';
import { MT, PL, blokM } from '../ayrinti.js';
import { catiKur, yerel, lamba } from './izmit.js';

export const kimler = ['pembeSira', 'pembeS', 'samanlikP'];
const YER = [-30.8, -104.85], BAK = [.574, -.819], PEMBE = 0xd08d82, ALT = 0xc7857a, BEYAZ = 0xeceae4, BORDO = 0x935248, SACB = 0x74403c;
const Q = yerel(...YER, BAK);

/** üst kattan yana taşan pembe çıkma: düz duvar + ana çatıyla aynı mahyada kendi çatısı */
const cikma = (e, ad, der, y0, ac, tur) => { const Y = e.Y, X = 2, H2 = e.H + .35 * (6 - X), yn = ad === 'sag' ? 1 : -1;
  e.yuz(ad, () => { Y.it(0, 0, der - .16, 0, () => Y.levha(SV(), [[-X, y0], [X, y0], [X, H2 + .1], [-X, H2 + .1]], .16, ac.map((q) => [q.x - q.w / 2, y0 + q.y, q.x + q.w / 2, y0 + q.y + q.h]), { renk: PEMBE }));
    e.yer(0, 0, der, 0, () => { for (const q of ac) { e.oge(q, y0, true, 1); if (q.ayak) for (const s of [-1, 1]) Y.kutu(SVT(), q.x + s * (q.w / 2 + .09) - .07, y0 + q.y - .34, 0, q.x + s * (q.w / 2 + .09) + .07, y0 + q.y - .15, .07, { pah: .012, renk: 0xf0ece2 }); } });
    for (const s of [-1, 1]) Y.kutu(SV(), s > 0 ? X - .16 : -X, y0, -.02, s > 0 ? X : -X + .16, H2 + .1, der - .16, { pah: 0, renk: PEMBE });
    Y.kutu(SV(), -X, y0 - .16, -.02, X, y0, der, { pah: .01, renk: ALT }); });
  catiKur(e, { x: yn * (9.2 + der - .315), z: 0, w: .63, d: 2 * X, H: H2, t: 'besik', ek: 'x', tur, eg: .35, s: .5, sz: .45, oluk: 0, sacak: 0x5a3a34 }); };
/** köşeyi saran beyaz taş dizisi */
const koseTasi = (Y, s, y0, y1) => { const T = SVT(), n = Math.round((y1 - y0) / .29), h = (y1 - y0) / n; for (let i = 0; i < n; i++) { const a = i % 2 ? .36 : .25, b = i % 2 ? .25 : .36; Y.kutu(T, s > 0 ? 9.2 - a : -9.245, y0 + i * h + .008, 6 - b, s > 0 ? 9.245 : -9.2 + a, y0 + (i + 1) * h - .008, 6.045, { pah: .014, renk: 0xe6e2d8 }); } };
/** buzlu cam panolu alçak korkuluk (z ya da x boyunca) */
const buzlu = (Y, a, b, y) => { const L = a.distanceTo(b), n = Math.max(1, Math.round(L / 1.35)), D = MT(), k = { pah: 0, renk: 0x2c3233 }, C = M.plastik(0x86a097, .25), u = (h) => V(0, y + h, 0); for (let i = 0; i <= n; i++) { const p = a.clone().lerp(b, i / n); Y.cubuk(D, p.clone().add(u(-.06)), p.clone().add(u(1.0)), .06, .06, k); }
  for (const h of [.09, .97]) Y.cubuk(D, a.clone().add(u(h)), b.clone().add(u(h)), .05, .05, k); for (let i = 0; i < n; i++) { const p = a.clone().lerp(b, (i + .05) / n), q = a.clone().lerp(b, (i + .95) / n); Y.dort(C, p.clone().add(u(.14)), q.clone().add(u(.14)), q.clone().add(u(.93)), p.clone().add(u(.93))); Y.dort(C, q.clone().add(u(.14)), p.clone().add(u(.14)), p.clone().add(u(.93)), q.clone().add(u(.93))); } };
/** sandık dondurucu */
const dondurucu = (e, x, z, w, y = .175) => e.yer(x, y, z, 0, () => { const Y = e.Y; Y.kutu(PL(), -w / 2, .07, -.31, w / 2, .82, .31, { pah: .03, renk: 0xb92530 }); Y.kutu(PL(), -w / 2 - .015, .80, -.325, w / 2 + .015, .87, .325, { pah: .012, renk: 0xe9e7e2 }); Y.kutu(M.dograma(0xb9c6cb, .15), -w / 2 + .05, .87, -.28, w / 2 - .05, .895, .28, { pah: .006 }); Y.kutu(PL(), w / 2 - .34, .14, .305, w / 2 - .06, .34, .318, { pah: .004, renk: 0x3a3d3f }); for (const u of [-1, 1]) for (const v of [-.22, .22]) Y.silindir(PL(), u * (w / 2 - .1), 0, v, .035, .035, .08, 10, { renk: 0x232526 }); Y.engel(-w / 2, -.31, w / 2, .31); });

export function evler(ev, R) { const { KY, KE, KH } = R; const kah = 0x5b3a2e;
  ev('pembeSira', ...YER, 18.4, 12, BAK, { kat: 2, h: 3.22, sub: .2, siva: SV(), renk: [ALT, PEMBE], sove: 0xf0ece2, soveG: .17, soveK: .05, dog: 0xf0eee8, avluI: 0, gorHep: ['on', 'sol', 'sag'], cati: { t: 'besik', ek: 'x', tur: KH, eg: .35, s: .5, sz: .45, oluk: 0, sacak: 0x5a3a34 },
    on: [[VT(-7.7, 1.9, 2.35, { kn: 2, dog: 0x8d8f8c }), KP(-6.0, 1.1, 2.2, { cam: true, renk: 0x8d8f8c, sun: 0 }), P(-4.5, 1.0, 1.5, .85, { sv: 0, dog: 0xcfc8b8 }), P(-2.55, 2.0, 1.5, .85, { kn: 2, dog: 0x2a2625, pr: false, sv: 0 }), KP(-.85, 1.0, 2.2, { cam: true, renk: 0x2a2625, sun: 0 }), KP(1.85, 1.2, 2.25, { renk: 0x2a2625, cam: true, sun: 0 }), P(4.15, 2.7, 1.65, .85, { kn: 3, dog: 0x2a2625, pr: false, sv: 0 }), P(6.75, 1.7, 1.65, .85, { kn: 2, dog: 0x2a2625, pr: false, sv: 0 })],
      [P(-6.85, 1.9, 1.5, .9, { kn: 3 }), LO(-2.4, 4.6, 2.55, { kork: 0, renk: 0xcb8577, der: 1.3, ic: [BK(-.75, 1.15, 2.25, { dog: kah }), P(.85, 1.9, 1.45, .8, { kn: 3, dog: kah })] }), LO(2.4, 4.6, 2.55, { kork: 0, renk: 0xcb8577, der: 1.3, ic: [BK(1.05, 1.1, 2.25), P(-.5, 1.85, 1.45, .8, { kn: 3 })] }), P(6.85, 1.9, 1.5, .9, { kn: 3 })]],
    sol: [[VT(5.32, .78, 2.4, { kn: 1, dog: 0x8d8f8c })], [P(-3.8, 1.5, 1.35, .95)]], sag: [[P(-4.1, 1.0, .9, 1.3, { sv: 0 })], []], arka: [[P(-5, 1.2), KP(-1, 1, 2.1, { renk: 0x6a4632 }), P(4, 1.2)], [P(-6, 1.4), P(-1.5, 1.4), P(3, 1.4), P(6.6, 1.2)]],
    ek: (e, Y) => { const D = MT(), TH = M.tahtaM(0xa58a6a, { isik: 1.3 }), W = M.dograma(BEYAZ), y2 = 3.42, k0 = { pah: 0, renk: 0x26292b };
      e.baca(-2.2, 1.6, 1.0); e.baca(4.4, 1.2, 1.0);
      cikma(e, 'sol', 1.5, 3.16, [P(.15, 1.35, 1.35, 1.3, { kn: 2, ayak: 1 }), P(.15, .5, .72, 3.95, { sun: 0 })], KH); cikma(e, 'sag', .9, 3.16, [], KH);
      for (const s of [-1, 1]) koseTasi(Y, s, 3.36, e.H - .08);
      // saçak altı kahve alın, beyaz yağmur boruları
      for (const s of [1, -1]) e.oluklar([[-9.65, s * 6.55, 9.65, s * 6.55]], e.H + .02, 0x5a2e2a, [], .5);
      const B = M.plastik(0xe4e3de, .5), bor = (L) => Y.boru(B, L.map((p) => V(...p)), .042, { seg: 9, don: .07 });
      bor([[8.55, e.H + .02, 6.52], [8.55, e.H - .14, 6.48], [8.62, e.H - .42, 6.07], [8.62, 3.46, 6.07]]); bor([[0, e.H + .02, 6.52], [0, e.H - .14, 6.48], [0, e.H - .42, 6.07], [0, 3.46, 6.07]]); bor([[-9.65, e.H + .3, 5.6], [-9.3, e.H - .02, 5.1], [-9.26, e.H - .3, 4.85], [-9.26, .1, 4.85]]);
      e.yuz('on', () => { // girinti balkonlar: gri alçak bant, demir korkuluk, saksılar
        for (const c of [-2.4, 2.4]) { const a = c - 2.3, b = c + 2.3; Y.kutu(SVT(), a, y2 - .02, -.16, b, y2 + .42, .03, { pah: .01, renk: 0xa9b0af }); Y.kutu(SVT(), a, y2 + 2.52, -1.28, b, y2 + 2.575, -.02, { pah: 0, renk: 0xf2f0ea }); for (const x of [c - .9, c + .9]) Y.silindir(PL(), x, y2 + 2.45, -.7, .1, .12, .07, 16, { renk: 0xe8e2d0 }); Y.cubuk(D, V(a, y2 + .92, -.06), V(b, y2 + .92, -.06), .035, .035, k0); Y.cubuk(D, V(a, y2 + .52, -.06), V(b, y2 + .52, -.06), .02, .02, k0); for (let x = a + .1; x < b; x += .13) Y.cubuk(D, V(x, y2 + .42, -.06), V(x, y2 + .92, -.06), .014, .014, k0); }
        for (const [c, w] of [[-6.85, 1.9], [6.85, 1.9]]) for (const s of [-1, 1]) Y.kutu(SVT(), c + s * (w / 2 + .09) - .07, y2 + .9 - .36, 0, c + s * (w / 2 + .09) + .07, y2 + .9 - .16, .08, { pah: .012, renk: 0xf0ece2 });
        Y.kutu(M.bezM(0xb52026), -6.75, y2 + 1.35, .06, -6.5, y2 + 2.2, .075, { pah: 0 });
        // zemin: beyaz taşıyıcılar, koyu etekleri
        for (const [a, b] of [[-9.2, -8.8], [-.2, .2], [5.55, 5.85], [2.5, 2.75]]) { Y.kutu(SVT(), a, .2, -.02, b, 3.2, .07, { pah: .012, renk: 0xd9d3c6 }); Y.kutu(SVT(), a - .01, .02, -.02, b + .01, 1.0, .085, { pah: .01, renk: a < -9 ? 0xc4beb1 : 0x3c3a39 }); } });
      e.saksilar('on', -4.5, -.4, y2 + .93, -.06, 9); e.saksilar('on', .4, 4.5, y2 + .93, -.06, 9); e.saksilar('on', 5.9, 6.7, y2 + .88, .12, 3); e.camasir('on', .8, 3.4, y2 + 2.2, -.45);
      // bakkal saçağı (beyaz oluklu sac) ve çay ocağı saçağı (yeşilimsi)
      e.sundurma('on', -9.5, -.02, 3.36, 2.5, { renk: 0xf0efe9, dus: .38, direkRenk: 0xa98a78 }); e.sundurma('on', .04, 9.4, 3.36, 2.5, { renk: 0x6b8b92, dus: .38, direkRenk: 0xa58a6a });
      e.yuz('on', () => { Y.kutu(D, -9.52, 2.84, 2.5, 9.42, 3.0, 2.55, { pah: .008, renk: 0x6a2f29 }); const N = 38; for (let i = 0; i < N; i++) { const a = .1 + i * 9.2 / N, d = .03 * Math.sin(i * 1.9); Y.kutu(M.bezM(0xc2a673), a, 2.66 + d, 2.44, a + 9.2 / N + .005, 2.9, 2.455 + .02 * (i % 2), { pah: 0 }); }
        // çay ocağı sekisi: bordür taşı kenarlı
        Y.kutu(HB(), .3, -.06, .02, 9.2, .33, 2.42, { pah: .01, renk: 0xa9a69c }); for (let x = .3; x < 9.1; x += .8) { const b = Math.min(9.2, x + .79); Y.kutu(HB(), x, -.06, 2.42, b, .30, 2.6, { pah: .02, renk: 0xb9b6ab }); } Y.engel(.55, 2.2, 8.95, 2.6);
        buzlu(Y, V(.4, 0, 2.3), V(8.7, 0, 2.3), .33); buzlu(Y, V(.4, 0, 1.0), V(.4, 0, 2.3), .33); Y.engel(.3, 0, .5, 2.6);
        // batı ucu: beyaz kapılı köşe, alçak pembe duvar + camekân
        Y.kutu(SV(), 9.06, -.06, .02, 9.2, 1.2, 2.44, { pah: .01, renk: ALT }); for (const z of [.06, .84, 1.62, 2.4]) Y.kutu(W, 9.09, 1.2, z - .035, 9.17, z > 2 ? 2.86 : 2.95, z + .035, { pah: .004 }); for (const y of [1.2, 2.3, 2.84]) Y.kutu(W, 9.09, y, .06, 9.17, y + .06, 2.4, { pah: 0 }); for (const s of [1, -1]) Y.dort(M.cam(), V(9.13 + .004 * s, 1.24, s > 0 ? 2.4 : .06), V(9.13 + .004 * s, 1.24, s > 0 ? .06 : 2.4), V(9.13 + .004 * s, 2.86, s > 0 ? .06 : 2.4), V(9.13 + .004 * s, 2.86, s > 0 ? 2.4 : .06));
        Y.kutu(W, 8.72, .30, 2.36, 9.2, 2.9, 2.42, { pah: .006 }); Y.kutu(PL(), 8.79, .40, 2.415, 9.13, 1.35, 2.428, { pah: .004, renk: 0xb4babb }); Y.kutu(PL(), 8.79, 1.45, 2.415, 9.13, 2.8, 2.428, { pah: .004, renk: 0xb4babb }); Y.engel(9.0, 0, 9.24, 2.44); });
      bor([[9.3, 3.0, 8.52], [9.3, 2.8, 8.5], [9.02, 2.5, 8.52], [9.02, .1, 8.52]]); bor([[.02, 3.0, 8.5], [.02, 2.75, 8.48], [.22, 2.45, 8.42], [.22, .1, 8.42]]);
      e.yer(0, .335, 0, 0, () => { e.masa(3.4, 1.25, { renk: 0x7a4a30 }); e.masa(5.4, 1.2, { renk: 0x7a4a30 }); e.masa(7.4, 1.25, { renk: 0x7a4a30 }); });
      // sekinin önündeki budanmış ağaç gövdesi (saçağa dayanır)
      e.onde(5.0, 2.86, 0, () => { Y.boru(M.tahtaM(0xa8967f, { isik: 2.0 }), [V(0, -.1, 0), V(.03, .5, .02), V(-.05, 1.4, .02), V(.02, 2.2, -.03), V(-.03, 2.8, -.06)], .2, { egri: 1, seg: 12, n: 22 }); Y.silindir(M.tahtaM(0xa8967f, { isik: 2.0 }), 0, -.05, 0, .33, .2, .4, 12); Y.engel(-.25, -.25, .25, .25); });
      // bakkal önü: meşrubat dolabı, dondurucular, çerez rafı, BERBER levhası
      e.yer(-8.75, .15, 6 + 1.95, 0, () => { Y.kutu(PL(), -.38, .04, -.36, .38, 2.12, .36, { pah: .03, renk: 0xb51f2a }); Y.kutu(PL(), -.33, .62, .355, .33, 2.02, .37, { pah: .01, renk: 0xc62a33 }); Y.kutu(PL(), .30, .9, .365, .33, 1.5, .40, { pah: .008, renk: 0xe8e6e0 }); Y.kutu(PL(), -.33, .10, .355, .33, .56, .365, { pah: .006, renk: 0x8e1a22 }); Y.engel(-.38, -.36, .38, .36); });
      dondurucu(e, -6.3, 6 + 1.95, 1.6); dondurucu(e, -4.95, 6 + 1.95, .85); dondurucu(e, -6.95, 6 + .75, 1.3, .055); e.tabela('on', -6.95, -5.9, .5, .86, 'DONDURMA', 0xb92530, 0xffffff, 2.14);
      e.onde(-4.4, .42, 0, () => { const G = MT(), g = { pah: 0, renk: 0x5a5e60 }, r = rastgele(41), R2 = [0xc9382c, 0xd9a326, 0x2f6fae, 0x4b9a4a, 0xd96a28, 0x7a3a8a]; for (const x of [-.6, .6]) for (const z of [-.2, .16]) Y.cubuk(G, V(x, 0, z), V(x, 1.95, z), .03, .03, g); for (let i = 0; i < 5; i++) { const y = .3 + i * .38; Y.kutu(G, -.6, y, -.2, .6, y + .02, .18, g); for (let x = -.56; x < .5; x += .16) Y.kutu(PL(), x, y + .02, -.12, x + .145, y + .22 + r() * .07, .14, { pah: .02, renk: R2[Math.floor(r() * 6)] }); } Y.engel(-.62, -.22, .62, .2); });
      e.tabela('on', -1.5, -.6, 2.42, 2.76, 'BERBER', 0xcfb691, 0x8a3a26, 2.05); e.yuz('on', () => { for (const x of [-1.4, -.7]) Y.cubuk(D, V(x, 2.75, 2.13), V(x, 3.0, 2.13), .012, .012, k0); });
      e.onde(-2.9, 1.5, .1, () => { const A = MT(), g = { pah: 0, renk: 0x9a9f9f }; for (const s of [-.45, .45]) { Y.cubuk(A, V(s, 0, -.35), V(s, .95, 0), .025, .025, g); Y.cubuk(A, V(s, 0, .35), V(s, .95, 0), .025, .025, g); } Y.cubuk(A, V(-.45, .95, 0), V(.45, .95, 0), .025, .025, g); for (const y of [.45, .72]) Y.kutu(PL(), -.4, y, -.2, .4, y + .22, .2, { pah: .02, renk: 0x2a5fa6 }); Y.engel(-.45, -.35, .45, .35); });
      // mavi bidon ve sayaç kutusu (batı yanı)
      e.yer(9.62, 0, 4.7, .2, () => { Y.kutu(PL(), -.26, .08, -.26, .26, .92, .26, { pah: .05, renk: 0x2a5cae }); Y.kutu(PL(), -.29, .92, -.29, .29, 1.0, .29, { pah: .03, renk: 0x234f94 }); Y.engel(-.28, -.28, .28, .28); }); e.yuz('sag', () => Y.kutu(MT(), -3.1, 1.2, 0, -2.6, 1.75, .14, { pah: .012, renk: 0xa45a55 }));
      // güneydoğu yanı: taş desenli pano, çanak, bordo sac sundurma
      e.yuz('sol', () => { Y.kutu(M.tasM('moloz'), 2.5, .75, 0, 4.72, 2.75, .05, { pah: .006, renk: 0xc9c2b4 }); for (const [a, b, c, d] of [[2.44, .7, 4.78, .76], [2.44, 2.74, 4.78, 2.8], [2.44, .7, 2.5, 2.8], [4.72, .7, 4.78, 2.8]]) Y.kutu(D, a, b, 0, c, d, .07, { pah: .004, renk: 0x8f8a80 });
        Y.kutu(HB(), -7.5, -.1, 0, 2.5, .07, 3.1, { pah: .012, renk: 0xb3afa4 });
        const S = M.metalM(BORDO, { puruz: .5, metal: .12, asinma: { oran: .08, alt: 0x6a3d2c } }), yd = 2.38, yi = 3.02; olukluSac(Y, S, -7.6, 2.45, 3.2, yd, .02, yi); Y.kutu(D, -7.6, yd - .1, 3.14, 2.45, yd + .01, 3.19, { pah: 0, renk: 0x6f2624 });
        const dr = { pah: .004, renk: 0xa3524a }; for (const x of [2.3, .3, -1.5]) { Y.kutu(D, x - .035, .05, 2.93, x + .035, yd + .04, 3.0, dr); Y.cubuk(D, V(x, yi - .06, .05), V(x, yd - .03, 3.1), .05, .06, dr); } Y.cubuk(D, V(-1.5, yd - .02, 2.965), V(2.3, yd - .02, 2.965), .05, .06, dr); for (const y of [.55, 1.45]) Y.cubuk(D, V(-1.5, y, 2.965), V(2.3, y, 2.965), .04, .04, dr); Y.engel(-1.5, 2.9, 2.35, 3.02); });
      (e.dl.sol ??= []).push([2.4, .7, 5.0, 2.9]); e.tabela('sol', 2.9, 4.3, 2.12, 2.52, 'BAKKAL', 0xcfc7b6, 0xa8272c, .04); e.canakD('sol', 4.3, 3.45, .6); e.yer(-10.0, .07, .6, Math.PI / 2, () => { for (let i = 0; i < 4; i++) Y.kutu(PL(), -.5, i * .24, -.3, .1, i * .24 + .22, .1, { pah: .03, renk: [0x8a6a42, 0x9a7a52, 0x7a5a3a, 0xa58a62][i] }); });
      e.sundurma('arka', 3.2, 7.2, 2.8, 1.7, { renk: 0xb9bcba, dus: .4 }); } });
  // sundurmanın kapalı, bordo oluklu sac bölümü
  ev('pembeS', ...Q(-9.2 - .06 - 1.45, -4.5), 2.9, 5.9, BAK, { h: 2.25, sub: .08, siva: M.metalM(0xffffff, { puruz: .5, metal: .1 }), renk: SACB, subRenk: 0xa9a59a, cati: { t: 'yok' }, on: [[]], kor: 1, avluI: 0, ek: (e, Y) => { const S = M.metalM(SACB, { puruz: .5, metal: .12, asinma: { oran: .07, alt: 0x6a3d2c } });
    for (const [ad, L] of [['on', 2.9], ['sol', 5.9], ['arka', 2.9]]) e.yuz(ad, () => { olukluSac(Y, S, -L / 2, L / 2, .035, 2.36, .035, .06); for (const x of [-L / 2 + .03, L / 2 - .03]) Y.kutu(MT(), x - .03, .05, 0, x + .03, 2.36, .055, { pah: 0, renk: 0x6a2426 }); });
    for (const z of [2.93, -2.95]) Y.it(0, 0, z, 0, () => Y.levha(S, [[-1.45, 2.3], [1.45, 2.3], [1.45, 2.95], [-1.45, 2.36]], .02, [], {})); } });
  // arsadaki çökük tahta samanlık: briket etek, eğri büğrü dikey tahtalar, çökmüş dam, soluna eklenmiş eğik kanat
  ev('samanlikP', -17.4, -83.6, 5.4, 5, [.54, -.84], { h: 1.15, sub: .05, siva: blokM(), renk: 0xc4bfb3, cati: { t: 'yok' }, on: [[]], kor: 1, avluI: 0, ek: (e, Y) => { const T = [M.tahtaM(0xb5a48e, { isik: 3.6 }), M.tahtaM(0x9f8d78, { isik: 3.4 }), M.tahtaM(0xc4b5a0, { isik: 3.6 })], K2 = M.karanlik(), r = rastgele(77);
    const dizi = (x0, x1, ta, tb, a0 = 1.1) => { for (let x = x0; x < x1 - .05;) { const w = .13 + r() * .09, t = (x - x0) / (x1 - x0), y = ta + (tb - ta) * t - r() * .28, b = a0 - r() * .1; if (r() > .05) { const m = T[Math.floor(r() * 3)], q = (r() - .5) * .05; Y.cubuk(m, V(x + w / 2, b, .02 + r() * .03), V(x + w / 2 + q, y, .02 + r() * .05), w, .024, { pah: .003 }); } x += w + .008 + (r() < .15 ? .03 : 0); } };
    e.yuz('on', () => { Y.kutu(K2, -2.6, 1.1, -.12, 2.6, 4.55, -.08, { pah: 0 }); dizi(-2.7, 2.7, 5.1, 4.85); }); e.yuz('sol', () => { Y.kutu(K2, -2.4, 1.1, -.12, 2.4, 3.9, -.08, { pah: 0 }); dizi(-2.5, 2.5, 4.1, 5.0); }); e.yuz('sag', () => { Y.kutu(K2, -2.4, 1.1, -.12, 2.4, 3.9, -.08, { pah: 0 }); dizi(-2.5, 2.5, 4.8, 4.1); }); e.yuz('arka', () => dizi(-2.7, 2.7, 4.2, 4.1));
    for (const x of [-2.6, 0, 2.6]) for (const z of [-2.4, 2.4]) Y.kutu(T[1], x - .07, .9, z - .07, x + .07, z > 0 ? 4.7 : 4.0, z + .07, { pah: .01 });
    // çökmüş dam: kırık mertekler ve kalan kiremit örtü
    for (let i = 0; i < 8; i++) { const x = -2.5 + i * .72; Y.cubuk(T[i % 3], V(x, 4.85 - (i % 3) * .06, 2.75), V(x + (r() - .5) * .5, i === 4 ? 2.8 : 4.15, -2.8 + (i === 4 ? 1.6 : 0)), .08, .1, { pah: .006 }); } for (const z of [2.3, .2, -2.2]) Y.cubuk(T[1], V(-2.8, 4.65 + z * .1, z), V(2.8, 4.56 + z * .1, z), .1, .08, { pah: .006 });
    catiKur(e, { x: -.35, z: -.2, w: 4.6, d: 4.6, H: 4.42, t: 'besik', ek: 'x', tur: KE, eg: .16, s: .2, oluk: 0, kalkanM: T[1] });
    // eğik kanat (sokaktan bakınca solda)
    e.yer(-4.35, 0, .9, 0, () => { Y.kutu(blokM(), -1.65, -.1, -1.4, 1.65, .5, 1.4, { pah: .01, renk: 0x9c978b }); Y.kutu(K2, -1.5, .5, -1.2, 1.55, 2.4, 1.25, { pah: 0 }); Y.it(0, 0, 1.4, 0, () => dizi(-1.65, 1.65, 2.7, 3.95, .5)); Y.it(-1.65, 0, 0, -Math.PI / 2, () => dizi(-1.4, 1.4, 2.6, 2.7, .5)); for (let z = -1.5; z < 1.5; z += .26) Y.cubuk(T[Math.floor(r() * 3)], V(-1.85, 2.5, z + .12), V(1.6, 3.8, z + .12), .24, .025, { yan: V(0, 0, 1), pah: .003 }); Y.engel(-1.65, -1.4, 1.65, 1.4); }); } });
}
/** arsa önündeki kaldırımda saksılar ve palet */
export function cevre(bl, { YOL }) { const yer = (s, t) => { const [x, z] = Q(s, t); return [bl(x, z), x, z]; };
  for (const [s, t, k] of [[-13.4, 7.2, 1], [-17.2, 8.4, .85]]) { const [Y, x, z] = yer(s, t); Y.it(x, .165, z, s, () => { Y.silindir(PL(), 0, .02, 0, .2 * k, .28 * k, .42 * k, 18, { renk: 0x33383a }); Y.silindir(M.toprakM ? M.toprakM() : PL(), 0, .40 * k, 0, .25 * k, .25 * k, .02, 16, { renk: 0x4a3a2c }); const r = rastgele(Math.round(s * -10)); for (let i = 0; i < 46; i++) { const a = r() * 6.28, q = r() * .2, h = .16 + r() * .24; Y.cubuk(PL(), V(Math.cos(a) * q, .4 * k, Math.sin(a) * q), V(Math.cos(a) * (q + .12), .4 * k + h, Math.sin(a) * (q + .12)), .022, .006, { pah: 0, renk: [0x5f7a3a, 0x7a8f45, 0x4f6a34, 0xb9a43c][i % 4] }); } Y.engel(-.25, -.25, .25, .25); }); }
  { const [x, z] = Q(9.15, 9.2); lamba(bl(x, z), x, z, Math.atan2(...BAK)); }
  // araç girişinin batısı: alçak briket duvar, üstünde ve önünde saksılar
  { const [Y, x, z] = yer(13.9, 0), r = rastgele(63), a = Math.atan2(...BAK), RN = [0xe4e2da, 0x4a7a5a, 0xb0694a, 0x5a5f62, 0xd8d4c8]; bahceDuvar(Y, [Q(13.9, 5.2), Q(13.9, -6)], { h: .55, kal: .2, m: blokM(), renk: 0xb8a898 });
    Y.it(x, 0, z, a, () => { for (let i = 0; i < 9; i++) { const u = i % 3 === 2 ? -.42 : 0, y = u ? 0 : .58, w = 4.6 - i * 1.05 + r() * .3, k = .8 + r() * .35; Y.silindir(PL(), u, y, w, .11 * k, .16 * k, .27 * k, 14, { renk: RN[i % 5] }); for (let j = 0; j < 26; j++) { const b = r() * 6.28, q = r() * .1, h = .14 + r() * .3; Y.cubuk(PL(), V(u + Math.cos(b) * q, y + .25 * k, w + Math.sin(b) * q), V(u + Math.cos(b) * (q + .13), y + .25 * k + h, w + Math.sin(b) * (q + .13)), .035, .006, { pah: 0, renk: [0x4d7034, 0x6b8a3e, 0x3f6030][j % 3] }); } } }); }
  const [Y, x, z] = yer(-19.4, 8.2); Y.it(x, .175, z, .7, () => { const T = M.tahtaM(0xa8957a, { isik: 1.2 }); for (const u of [-.4, 0, .4]) Y.kutu(T, u - .05, .02, -.6, u + .05, .10, .6, { pah: .004 }); for (let i = 0; i < 7; i++) Y.kutu(T, -.5, .10, -.6 + i * .18, .5, .12, -.6 + i * .18 + .1, { pah: .003 }); });
}
/** araç girişinin yanındaki sık ağaçlık ve arsadaki ağaç */
export const agaclar = {incir: [[-42.7, -116.4, 1.0], [-47.0, -111.1, 1.0], [-21.8, -91.0, 1.0]], dis: [[-46.5, -116.4, 1.0]], dis2: [[-51.3, -111.3, 1.0]], cali: [[-40.6, -117.3, 0.9], [-44.0, -112.6, 1.0], [-47.1, -108.4, 1.0], [-42.2, -107.2, 0.8], [-12.2, -87.4, 0.8]]};
