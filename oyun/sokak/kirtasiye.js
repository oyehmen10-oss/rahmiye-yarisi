// İzmit–Yazgan köşesindeki gri binanın altı: saçağın altında kırtasiye, züccaciye, oyuncak. Ölçüler iki sokak görünümünün kesişiminden.
import * as THREE from 'three';
import * as M from '../malzeme.js';
import { V, rastgele } from '../geo.js';
import { olukluSac } from '../evler.js';
import { HB, SVT } from '../yapi.js';
import { MT, PL, sandalye } from '../ayrinti.js';
import { bayrakM, bezLevha } from './okul.js';
const RK = [0xd8392f, 0xf0b92c, 0x2f78c4, 0x3fa04c, 0xe8702a, 0xd84f8e, 0xf2f0ea, 0x6fb8d8, 0x7a4fa8];
let nM; const naylon = () => (nM ??= new THREE.MeshStandardMaterial({ color: 0xdfe5e3, roughness: .22, transparent: true, opacity: .3, side: THREE.DoubleSide, depthWrite: false }));
const kure = (D, x, y, z, r, renk) => { const g = new THREE.SphereGeometry(r, 14, 10); g.translate(x, y, z); D.geo(PL(), g, { renk }); };
const halka = (D, x, y, z, R, k, a, renk) => { const g = new THREE.TorusGeometry(R, k, 7, 30); g.rotateY(a); g.translate(x, y, z); D.geo(PL(), g, { renk }); };

/** loca korkuluğu: kalın dikmeli, koyu mavi gri */
export function locaKorkuluk(e, x0, x1, y) { const K = M.metalM(0x4c5b68, { puruz: .55 }); e.yuz('on', () => { const Y = e.Y; Y.kutu(K, x0, y + .1, -.12, x1, y + .17, -.03, { pah: .006 }); Y.kutu(K, x0, y + .88, -.14, x1, y + .96, -.01, { pah: .01 }); const n = Math.round((x1 - x0) / .16); for (let i = 0; i <= n; i++) { const x = x0 + .05 + (x1 - x0 - .1) * i / n; Y.kutu(K, x - .035, y + .17, -.1, x + .035, y + .88, -.05, { pah: .004 }); } }); }

export function kirtasiye(e) {
  const A = -8.5, B = 4.1, DZ_ = 2.7, r = rastgele(23), D = e.D, Y = e.Y;
  e.sundurma('on', A, B, 3.24, DZ_, { renk: 0x9c8b77, dus: .4, direkRenk: 0x6b3a30 });
  e.tabela('on', -5.9, -3.3, 2.22, 2.74, 'TUHAFİYE · OYUNCAK', 0x3a7898, 0xf4f2ea, 2.66); e.tabela('on', -.4, 3.5, 2.22, 2.76, 'KIRTASİYE · ZÜCCACİYE', 0x3a7898, 0xf4f2ea, 2.66); e.tabela('on', 3.52, 4.05, 2.22, 2.76, '%', 0xb8342c, 0xf4f2ea, 2.66);
  e.yuz('on', () => {
    // yan ve ön naylon, altında alçak panel
    const N = naylon(), W = 0xc9ccca, dd = (a, b, y0, y1) => { Y.dort(N, V(a[0], y0, a[1]), V(b[0], y0, b[1]), V(b[0], y1, b[1]), V(a[0], y1, a[1])); };
    Y.kutu(MT(), A + .02, .02, .06, A + .07, .55, DZ_ - .1, { pah: .006, renk: W }); dd([A + .045, .06], [A + .045, DZ_ - .1], .55, 2.8); Y.kutu(MT(), A + .02, .02, DZ_ - .14, -7.1, .55, DZ_ - .09, { pah: .006, renk: W }); dd([A + .04, DZ_ - .11], [-7.1, DZ_ - .11], .55, 2.78); Y.kutu(MT(), -7.12, .02, DZ_ - .15, -7.06, 2.8, DZ_ - .08, { pah: .006, renk: 0x6b3a30 });
    Y.engel(A, .1, 4.1, DZ_ - .15);
    // duvar dibinde raflar
    for (const [a, b] of [[-6.3, -3.9], [-3.7, -2.1], [-.8, 1.4], [1.6, 3.9]]) { for (const x of [a, b]) for (const z of [.24, .62]) Y.kutu(MT(), x - .02, .02, z - .02, x + .02, 1.98, z + .02, { pah: 0, renk: 0xb9bdc0 }); for (const y of [.18, .66, 1.14, 1.62]) { Y.kutu(MT(), a, y, .2, b, y + .025, .66, { pah: 0, renk: 0xd2d4d4 }); let x = a + .06; while (x < b - .2) { const w = r.ar(.12, .3), h = r.ar(.14, .4), t = r(); if (t < .62) D.kutu(PL(), x, y + .025, .3 + r.ar(0, .08), x + w, y + .025 + h, .6, { pah: .008, renk: r.sec(RK) }); else if (t < .85) D.silindir(PL(), x + w / 2, y + .025, .46, w * .42, w * .48, h * .8, 12, { renk: r.sec(RK) }); else kure(D, x + w / 2, y + .025 + w * .45, .46, w * .45, r.sec(RK)); x += w + r.ar(.02, .06); } } }
    // ön sıra: üst üste kovalar, leğenler, oyuncak araba
    for (let x = -6.7, i = 0; x < 3.7; i++) { const t = i % 5, z = r.ar(2.0, 2.24); if (x > -2.0 && x < -.9) { x += .4; continue; }
      if (t === 0 || t === 3) { const n = 2 + Math.floor(r() * 4), R = r.ar(.13, .17); for (let k = 0; k < n; k++) { const rk = r.sec(RK); Y.silindir(PL(), x + R, .02 + k * .075, z, R * .74, R, .27, 16, { renk: rk }); D.silindir(PL(), x + R, .27 + k * .075, z, R * 1.07, R * 1.07, .022, 16, { renk: rk }); } x += R * 2 + .1; }
      else if (t === 1) { const c = r.sec([0xd8392f, 0x3fa04c, 0xf0b92c]); Y.it(x + .3, .02, z, r.ar(-.5, .5), () => { Y.kutu(PL(), -.2, .1, -.13, .2, .24, .13, { pah: .03, renk: c }); Y.kutu(PL(), -.2, .22, -.11, -.02, .4, .11, { pah: .03, renk: c }); Y.kutu(PL(), .0, .24, -.1, .19, .3, .1, { pah: .02, renk: 0xf0b92c }); for (const [u, R] of [[-.13, .1], [.14, .075]]) for (const s of [-1, 1]) { const g = new THREE.CylinderGeometry(R, R, .06, 16); g.rotateX(Math.PI / 2); g.translate(u, R, s * .15); Y.geo(PL(), g, { renk: 0x23262a }); } }); x += .68; }
      else if (t === 2) { const n = 3 + Math.floor(r() * 3); for (let k = 0; k < n; k++) Y.silindir(PL(), x + .24, .02 + k * .06, z, .18, .245, .13, 20, { renk: r.sec(RK) }); x += .58; }
      else { const w = r.ar(.32, .46); Y.kutu(PL(), x, .02, z - .17, x + w, .3, z + .17, { pah: .02, renk: r.sec([0x6fb8d8, 0xe9e7e0, 0xd84f8e]) }); D.kutu(PL(), x - .012, .28, z - .182, x + w + .012, .325, z + .182, { pah: .01, renk: 0xf0efea }); x += w + .1; } }
    // naylonun arkasında çocuk sandalyeleri ve çekmeceler
    for (const [x, c] of [[-8.1, 0xf0efea], [-7.75, 0x2f78c4], [-7.4, 0xd84f8e]]) { for (const [a, b] of [[-.12, -.12], [.12, -.12], [-.12, .12], [.12, .12]]) Y.cubuk(PL(), V(x + a * 1.1, .02, 2.2 + b * 1.1), V(x + a, .28, 2.2 + b), .03, .03, { pah: 0, renk: c }); Y.kutu(PL(), x - .15, .27, 2.05, x + .15, .3, 2.35, { pah: .01, renk: c }); Y.kutu(PL(), x - .15, .3, 2.04, x + .15, .56, 2.07, { pah: .01, renk: c }); }
    for (const x of [-8.2, -7.6]) { for (let k = 0; k < 4; k++) { Y.kutu(PL(), x - .2, .02 + k * .25, .9, x + .2, .25 + k * .25, 1.35, { pah: .012, renk: 0xe6e6e0 }); D.kutu(PL(), x - .08, .16 + k * .25, 1.35, x + .08, .19 + k * .25, 1.37, { pah: .004, renk: 0x8fa3ad }); } }
    // filede toplar ve asılı halkalar
    for (const [x, n] of [[-6.75, 9], [-2.95, 6], [-.6, 8], [3.7, 7]]) { for (let k = 0; k < n; k++) { const a = k * 2.4, y = 1.12 + Math.floor(k / 3) * .22; kure(D, x + Math.cos(a) * .12, y, DZ_ - .3 + Math.sin(a) * .12, .115, r.sec(RK)); } Y.cubuk(PL(), V(x, 1.3, DZ_ - .3), V(x, 2.84, DZ_ - .3), .008, .008, { pah: 0, renk: 0x3a3a3a }); }
    for (const [x, s] of [[-3.45, 1], [3.95, -1]]) for (let k = 0; k < 5; k++) halka(D, x + k * .03 * s, 1.72 - k * .02, DZ_ - .24 - k * .05, .33, .014, .25 * s, RK[k]);
    // asılı bayrak ve pencere önündeki küçük bayrak
    { const g = bezLevha(.95, 1.5); g.translate(-1.55, 2.0, DZ_ - .12); Y.geo(bayrakM(), g, { uv: 'koru' }); Y.boru(MT(), [V(-2.05, 2.75, DZ_ - .08), V(-1.05, 2.75, DZ_ - .08)], .013, { seg: 7 }); } { const g = bezLevha(.55, .85); g.translate(2.76, 3.88, .06); Y.geo(bayrakM(), g, { uv: 'koru' }); }
    // sağda duvarda ilan, önünde leğenler ve sopalar
    Y.kutu(MT(), 4.75, .75, .01, 6.05, 2.5, .05, { pah: .006, renk: 0xf0efe9 }); Y.kutu(MT(), 4.8, 2.05, .05, 6.0, 2.45, .056, { pah: 0, renk: 0x2f6f9c }); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) D.kutu(MT(), 4.84 + j * .39, 1.72 - i * .28, .05, 5.18 + j * .39, 1.94 - i * .28, .055, { pah: 0, renk: r.sec([0xf0b92c, 0x3fa04c, 0xe8702a, 0x6fb8d8, 0xd8d6ce]) });
    for (const [x, c, a] of [[4.6, 0xc82c26, .32], [5.35, 0x1f55b4, .3]]) Y.it(x, .3, .34, 0, () => { const g = new THREE.CylinderGeometry(.33, .25, .16, 26, 1, true); g.rotateX(Math.PI / 2 - a); Y.geo(M.duz(0xffffff, .5, { side: THREE.DoubleSide }), g, { renk: c }); const t = new THREE.CircleGeometry(.25, 24); t.translate(0, 0, -.08); t.rotateX(-a); Y.geo(M.duz(0xffffff, .5, { side: THREE.DoubleSide }), t, { renk: c }); });
    for (const x of [4.18, 4.3, 5.9]) Y.cubuk(PL(), V(x, .02, .42), V(x + .04, 1.45, .05), .026, .026, { pah: 0, renk: r.sec([0x3f6fa8, 0xc9352c, 0xe0dfd8]) }); Y.kutu(HB(), 4.2, -.05, 0, 6.2, .06, .75, { pah: .01, renk: 0xb9b6ad });
  });
}

/** duvara yaslı ahşap camlı oda: beyaz alçak duvar, dikmeler, gri saç çatı */
export function camliOda(e, ad, x0, x1, der) {
  e.yuz(ad, () => { const Y = e.Y, T = M.ahsapBoya(0x855836), C = M.cam(), y0 = .85, y1 = 2.3, W = 0xe9e6de;
    const yuz3 = (A, B, kapi) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); Y.it(A[0], 0, A[1], Math.atan2(-(B[1] - A[1]), B[0] - A[0]), () => { const n = Math.max(2, Math.round(L / 1.05)), k0 = kapi ? Math.floor(n / 2) : -1;
      for (let i = 0; i < n; i++) { const a = L * i / n, b = L * (i + 1) / n; if (i === k0) { Y.kutu(T, a + .05, .16, -.03, b - .05, .95, .03, { pah: .008 }); Y.kutu(M.metalM(0xb8bcbc, { puruz: .35 }), b - .16, 1.02, .02, b - .12, 1.16, .07, { pah: .006 }); } else { Y.kutu(SVT(), a, .2, -.06, b, y0, .06, { pah: 0, renk: W }); Y.kutu(SVT(), a, -.1, -.07, b, .24, .07, { pah: 0, renk: 0xa8483a }); Y.kutu(T, a, y0, -.08, b, y0 + .05, .08, { pah: .008 }); }
        const yb = i === k0 ? .95 : y0 + .05; for (const s of [1, -1]) { const p = V(s > 0 ? a + .04 : b - .04, yb, 0), q = V(s > 0 ? b - .04 : a + .04, yb, 0); Y.dort(C, p, q, V(q.x, y1, 0), V(p.x, y1, 0)); } Y.kutu(T, a + .03, 1.72, -.025, b - .03, 1.77, .025, { pah: .004 }); if (i !== k0) Y.kutu(T, (a + b) / 2 - .022, yb, -.025, (a + b) / 2 + .022, y1, .025, { pah: .004 }); }
      for (let i = 0; i <= n; i++) Y.kutu(T, L * i / n - .055, .02, -.06, L * i / n + .055, y1 + .05, .06, { pah: .008 }); Y.kutu(T, -.06, y1, -.07, L + .06, y1 + .26, .07, { pah: .01 }); }); };
    yuz3([x0, der], [x1, der], 1); yuz3([x0, .05], [x0, der], 0); yuz3([x1, der], [x1, .05], 0); Y.kutu(HB(), x0 - .1, -.1, 0, x1 + .1, .16, der + .1, { pah: .015, renk: 0xb9b6ad });
    for (const [x, s] of [[x0, -1], [x1, 1]]) Y.dort(M.duz(0x855836, .7, { side: THREE.DoubleSide }), V(x, y1 + .24, .02), V(x, y1 + .24, der), V(x, y1 + .27, der), V(x, y1 + .72, .02));
    olukluSac(Y, M.metalM(0x8b949a, { puruz: .5, asinma: { oran: .06, alt: 0x7a5a46 } }), x0 - .3, x1 + .3, der + .4, y1 + .24, 0, y1 + .8); Y.kutu(T, x0 - .28, y1 + .12, der + .3, x1 + .28, y1 + .26, der + .34, { pah: .006 }); Y.engel(x0 - .05, 0, x1 + .05, der + .08);
    // önünde plastik sandalyeler
    for (const [x, z, a, c] of [[x0 + 1.3, der + .85, .2, 0x2f5a48], [x1 - 2.4, der + .8, -.25, 0x9a5a3c], [x1 - 1.4, der + .95, .1, 0x2f5a48]]) Y.it(0, .03, 0, 0, () => sandalye(Y, x, z, a, c)); }); }
