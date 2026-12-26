import * as THREE from 'three';
import * as M from '../malzeme.js';
import { V } from '../geo.js';
import { P, KP, SVT, SV, HB, bahceDuvar, bahceKapi, parcala } from '../yapi.js';
import { PL } from '../ayrinti.js';
import { yerel } from './izmit.js';
export const kimler = ['n8', 'q4'];
const F = [-.2756, .9613], GRI = 0xc0c1c2, SOV = 0x5a6167, KOY = 0x474d52, KRZ = 0x541619, YES = 0x8fa392;
const EV = [150.46, -5.9], DP = [143.85, -18.35], DW = 4.3, DD = 10.2; // ev merkezi; depo gövdesi merkezi, eni, derinliği
const e8 = yerel(...EV, F), d4 = yerel(...DP, F);
/** dalgalı eternit levha (dalga 17,7 cm), iki yüzü de çizilir */
const eternit = (Y, mat, x0, x1, z0, y0, z1, y1, renk) => { const ad = .177, S = 6, n = Math.round((x1 - x0) / ad) * S, up = V(0, z0 - z1, y1 - y0).normalize(), p = [], nn = []; if (up.y < 0) up.negate();
  const nk = (i, t, k) => V(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t).addScaledVector(up, .024 * Math.sin(i / S * Math.PI * 2) + k), N = (i) => { const q = .024 * Math.cos(i / S * Math.PI * 2) * Math.PI * 2 / ad; return V(-q, up.y, up.z).normalize(); }; const ters = z0 < z1;
  for (let i = 0; i < n; i++) for (const s of [1, -1]) { const k = s > 0 ? .007 : 0, A = nk(i, 0, k), B = nk(i, 1, k), C = nk(i + 1, 1, k), D = nk(i + 1, 0, k), a = N(i).multiplyScalar(s), b = N(i + 1).multiplyScalar(s); const L = (s > 0) !== ters ? [[A, a], [C, b], [B, a], [A, a], [D, b], [C, b]] : [[A, a], [B, a], [C, b], [A, a], [C, b], [D, b]]; for (const [q, m] of L) { p.push(q.x, q.y, q.z); nn.push(m.x, m.y, m.z); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); Y.geo(mat, g, { renk }); };
/** duvar üstü koyu yeşil çim pano: 2 m'lik panolar, aralarında ince koyu dikme */
const yesil = (Y, yol, y0, y1) => { const D = M.metalM(0x1d2422, { puruz: .6 }); parcala(yol, (A, B, L, a) => Y.it(A[0], 0, A[1], a, () => { const n = Math.max(1, Math.round(L / 2.2)); for (let i = 0; i <= n; i++) Y.kutu(D, L * i / n - .03, y0 - .05, -.055, L * i / n + .03, y1 + .03, .045, { pah: .004 }); for (let i = 0; i < n; i++) Y.kutu(M.cimCitM(), L * i / n + .025, y0 + .02, -.03, L * (i + 1) / n - .025, y1 - (i % 3 === 1 ? .025 : 0), .035, { pah: .012, renk: YES }); for (const y of [y0 + .06, y1 - .12]) Y.kutu(D, 0, y, -.05, L, y + .035, -.03, { pah: 0 }); }), Y); };
export function evler(ev) {
  // açık gri iki kat, koyu gri söveler; mahyası cepheye paralel, ince vişne sac çatı
  const pn = (x, w = 1.4, h = 1.32, y = 1.14) => P(x, w, h, y, { dz: 0 });
  ev('n8', ...EV, 10.5, 9.6, F, { on2: 1, avluI: 0, kat: 2, h: 2.7, sub: .15, renk: GRI, siva: SVT(), sove: SOV, soveG: .14, soveK: .035, subRenk: 0x8d9296, gorHep: ['on', 'sol'],
    cati: { t: 'sac', ek: 'x', eg: .23, s: 1, sz: 1.1, renk: 0x863c3e, kalkan: 0xe2e3e3, oluk: 0 },
    on: [[pn(-3.45, 1.4, 1.3, .85), pn(-.38, 1.35, 1.3, .85), pn(2.4, 1.3, 1.2, .95)], [pn(-3.53), pn(-.38, 1.28), pn(2.36, 1.24, 1.1, 1.34)]],
    sol: [[pn(-2.1, 1.4, 1.3, .95), pn(2.35, 1.45, 1.3, .95)], [pn(-2.1), pn(2.35, 1.45)]],
    sag: [[pn(-2.4, 1.3, 1.3, .95), pn(2.2, 1.3, 1.3, .95)], [pn(-2.4), pn(2.2)]],
    arka: [[pn(-3.2, 1.3, 1.3, .95), KP(-.2, 1, 2.1, { renk: 0x3f4448, sun: 0 }), pn(3, 1.3, 1.3, .95)], [pn(-3.2), pn(0, .7, .8, 1.6), pn(3)]],
    ek: (e) => { const Y = e.Y, H = e.H, w = 10.5, d = 9.6, yr = d / 2 + 1, X = w / 2 + 1.1, eg = .23, ey = H + .04, tp = ey + yr * eg, S = M.metalM(KRZ, { puruz: .5, metal: .1 }), KP = M.metalM(KOY, { puruz: .6, metal: .1 }), BZ = SVT();
      // düz saçak altı ve önde/arkada ince vişne alın, altında koyu gri oluk
      Y.kutu(BZ, -X + .03, H - .05, -yr + .03, X - .03, H + .02, yr - .03, { pah: .006, renk: 0x777d82 });
      for (const s of [1, -1]) { Y.kutu(S, -X - .02, ey - .02, s * yr - .02, X + .02, ey + .15, s * yr + .02, { pah: .005 }); Y.kutu(KP, -X + .02, H - .1, s * (yr + .03) - .05, X - .02, ey - .01, s * (yr + .03) + .05, { pah: .012 }); }
      // saçakla aynı hizada kapalı beyaz kalkanlar: gri kenar, yatay lambri çizgileri
      const n = Math.atan(eg); for (const ad of ['sol', 'sag']) e.yuz(ad, () => { const g = (x) => tp - .05 - Math.abs(x) * eg; Y.it(0, 0, 1.0, 0, () => { Y.levha(BZ, [[-yr + .06, H], [yr - .06, H], [yr - .06, g(yr - .06)], [0, g(0)], [-yr + .06, g(yr - .06)]], .05, [], { renk: 0xe3e4e4 }); for (let y = H + .2; y < tp - .2; y += .2) { const u = (tp - .1 - y) / eg - .1; Y.kutu(BZ, -u, y - .005, .05, u, y + .005, .054, { pah: 0, renk: 0xc3c6c7 }); }
          for (const s of [1, -1]) Y.cubuk(M.metalM(0xa3a29f, { puruz: .55, metal: .1 }), V(s * yr, ey - .0, .075), V(0, tp + .0, .075), .17, .04, { yan: V(s * Math.sin(n), Math.cos(n), 0) }); Y.kutu(KP, -yr + .04, H - .08, .03, yr - .04, H + .07, .085, { pah: .006 }); }); });
      // köşelerde koyu gri pervaz ve yağmur boruları
      for (const sx of [1, -1]) for (const sz of [1, -1]) { const x = sx * w / 2, z = sz * d / 2; Y.kutu(KP, Math.min(x - sx * .15, x + sx * .03), .15, Math.min(z - sz * .15, z + sz * .03), Math.max(x - sx * .15, x + sx * .03), H - .05, Math.max(z - sz * .15, z + sz * .03), { pah: .006 }); }
      for (const [sx, sz] of [[-1, 1], [-1, -1], [1, 1]]) { const x = sx * (w / 2 + .09), z = sz * (d / 2 - .06); Y.boru(KP, [V(x, H - .06, sz * (yr - .02)), V(x, H - .2, sz * (yr - .06)), V(x, H - .42, z + sz * .1), V(x, H - .6, z), V(x, .22, z), V(x + sx * .16, .08, z)], .05, { seg: 9, don: .08 }); for (const y of [.9, 2.4, 3.9]) Y.kutu(KP, x - .06, y, z - .06, x + .06, y + .035, z + .06, { pah: 0 }); }
      // çatıda ince sac baca
      { const x = 4.3, z = -.6, y = e.catiY(x, z), g = M.metalM(0x55585a, { puruz: .6 }); Y.silindir(g, x, y - .1, z, .075, .075, .6, 12); Y.silindir(g, x, y + .54, z, .15, .02, .1, 12); }
      e.klima('sol', .25, 3.86); e.yuz('sol', () => { Y.boru(PL(), [V(.6, 3.9, .1), V(.72, 3.8, .04), V(.72, .3, .04)], .02, { seg: 6, renk: 0xd7d8d6 }); });
      e.lamba('on', 1.05, 2.72); e.sundurma('arka', -1.2, .8, 2.75, 1.2, { renk: 0x6a7075, dus: .2, ayak: 0 }); } });

  // arkadaki eternit çatılı krem depo: sağ yanı açık sundurma, önü beton avlu
  ev('q4', ...DP, DW, DD, F, { on2: 1, avluI: 0, arkaEv: 1, kat: 1, h: 3.12, sub: .06, renk: 0xd3b183, siva: SV(), kor: 1, gorHep: [], cati: { t: 'yok' },
    on: [[KP(.9, 1.1, 2.05, { renk: 0x6d625a, sun: 0 })]], sol: [[P(2.6, .9, .6, 2.1, { sv: 0 }), P(-2.2, .9, .6, 2.1, { sv: 0 })]], sag: [[KP(1.6, 1, 2.05, { renk: 0x6d625a, sun: 0 })]], arka: [[]],
    ek: (e) => { const Y = e.Y, H = e.H, zr = 1.75, X0 = -DW / 2 - .3, X1 = DW / 2 + 1.72, zo = DD / 2 + .35, za = -DD / 2 - .3, yo = H + .12, tp = 4.52, ya = H + .1; const g = (z) => z > zr ? tp - (z - zr) * (tp - yo) / (zo - zr) : tp - (zr - z) * (tp - ya) / (zr - za);
      const E = M.betonM(0xffffff, { kir: { boy: .5, guc: .5, akis: .5, makro: .2, renk: 0x4d4a3c } }), T = M.tahtaM(0x8d7a63); eternit(Y, E, X0, X1, zo, yo, zr - .02, tp, 0x9f998c); eternit(Y, E, X0, X1, za, ya, zr + .02, tp + .012, 0x857c78);
      Y.cubuk(E, V(X0, tp + .035, zr), V(X1, tp + .035, zr), .3, .05, { yan: V(0, 0, 1), renk: 0x8f897d });
      // kalkanlar
      for (const [x, s] of [[-DW / 2, -1], [DW / 2, 1]]) Y.it(x, 0, 0, s * Math.PI / 2, () => Y.it(0, 0, -.2, 0, () => Y.levha(SV(), [[-DD / 2, H], [DD / 2, H], [DD / 2, g(s > 0 ? -DD / 2 : DD / 2) - .05], [-s * zr, tp - .06], [-DD / 2, g(s > 0 ? DD / 2 : -DD / 2) - .05]], .2, [], { renk: 0xd3b183 })));
      // ön ve arka duvarın saçağa kadar tamamlanması
      for (const [z0, z1] of [[DD / 2 - .2, DD / 2], [-DD / 2, -DD / 2 + .2]]) Y.kutu(SV(), -DW / 2, H - .01, z0, DW / 2, Math.min(g(z0), g(z1)) - .02, z1, { pah: 0, renk: 0xd3b183 });
      // ahşap aşıklar ve sundurmanın direkleri
      for (const z of [zo - .15, (zo + zr) / 2, zr, -1, -3.2, za + .15]) Y.cubuk(T, V(X0 + .05, g(z) - .08, z), V(X1 - .05, g(z) - .08, z), .09, .07, { pah: 0 });
      for (const z of [DD / 2 - .1, zr, -1.8, -DD / 2 + .1]) { Y.kutu(T, X1 - .26, -.05, z - .06, X1 - .14, g(z) - .1, z + .06, { pah: .008 }); Y.kutu(HB(), X1 - .36, -.05, z - .16, X1 - .04, .1, z + .16, { pah: .01 }); }
      Y.kutu(HB(), DW / 2, -.06, -DD / 2, X1 - .1, .03, DD / 2, { pah: 0, renk: 0xb7b2a6 }); } });
}
/** depo önünde beton avlu, çitle kaldırım arasında toprak, evin çevresinde çakıl */
export function alan({ AVLU, ALAN, YOL, boyunca }) { const I = YOL.izmit;
  AVLU.push({ P: [[137.5, -4.7], [142.96, -2.62], e8(-5.3, 4.9), e8(-5.3, -4.8), d4(3.9, 5.2), d4(-2.3, 5.2)], tur: 'betonY' });
  AVLU.push({ P: [e8(-5.2, 4.8), e8(-5.2, 6.6), e8(5.8, 6.6), e8(5.8, 4.8)], tur: 'beton' });
  ALAN.push({ P: [...boyunca(I, [133.4, 2.0], [138.4, 4.8], 9.45, 3), [142.96, -2.5], [137.3, -4.8]], t: 1 });
  ALAN.push({ P: [e8(-5.2, -4.8), e8(5.3, -4.8), e8(5.3, 4.8), e8(7.4, 4.8), e8(7.4, -6.5), e8(1.5, -13), d4(3.9, -5)], t: 1 }); }
/** taş duvar + koyu yeşil çim çit, geri çekilmiş yeşil pano çit ve gri sac kapı */
export function cevre(bl, { boyunca, nk, YOL }) { const I = YOL.izmit, q = (a) => [173.6 + .83 * (a - 159.9), 28.3 + .557 * (a - 159.9)], D = 0x24282a;
  const TS = { h: 1.3, kal: .32, m: M.tasM('moloz'), harp: 0, renk: 0xb9ac9c }, YP = { h: .1, kal: .12, harp: 0, renk: 0x9a968c };
  const W = nk(I, q(118), 9.4), W1 = [W[0] + .1, W[1] - .16], A = [137.3, -4.85], B = [142.9, -2.64], C = [143.72, -2.32], Y = bl(148, 4), DV = boyunca(I, q(118), q(129), 9.4, 6), DV2 = boyunca(I, q(129), q(138), 9.4, 6), SL = [d4(-2.2, 5.15), A, B];
  bahceDuvar(Y, DV, TS); yesil(Y, DV, 1.3, 2.55); bahceDuvar(Y, DV2, { ...TS, h: 1.25 }); yesil(Y, DV2, 1.25, 2.44); bahceDuvar(Y, [W1, C], YP); yesil(Y, [W1, C], .1, 2.1);
  bahceDuvar(bl(140, -4), SL, YP); yesil(bl(140, -4), SL, .1, 2.12); bahceKapi(bl(143, -2), B, C, { h: 2.0, tur: 'sac', renk: 0x4e5a66, direk: 0, tek: 1 }); }
/** kaldırım kenarında yaprakları çitin üstüne taşan büyük ağaç, evin sağında ve arkasında ağaçlar (uydudan) */
export const agaclar = { ceviz: [[152.5, 5.1, .95, .6], [156.6, 7.0, .72, 2.1]], cali: [[139.2, -3.1, .3], [141.4, -2.4, .25], [147.6, 4.9, .22]] };
