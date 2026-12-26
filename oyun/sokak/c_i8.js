// i8: iki katlı pembe-krem ev; öne taşan üst kat bloğu, girintili süslü balkon, yüksek teras, asma çardağı, sac araba sundurması
import * as THREE from 'three';
import * as M from '../malzeme.js';
import { V, rastgele } from '../geo.js';
import { YOL } from '../yol.js';
import { duvar, olukluSac } from '../evler.js';
import { P, KP, BK, LO, HB, bahceDuvar, ustCit } from '../yapi.js';
import { YP, MT, yaprakci } from '../ayrinti.js';
import { catiKur, yerel } from './izmit.js';

export const kimler = ['i8'];
const X = 111.81, Z = 13.35, W = 10.5, D = 8.6, BAK = [.242, -.970], SUB = 1.25, H1 = 2.82, ON = .8; // ON: üst kat bloğunun öne taşması
const KREM = 0xf4d9bf, PEMBE = 0xe2aa9c, KOYU = 0xbb796d, BANT = 0xcf958b, KAHVE = 0x8d6455, OLUK = 0xc3c8b4, SACAK = 0xb0a08c;
const yr = yerel(X, Z, BAK);
/** temiz boyalı sıva; çardak ve saçak altında aşırı kararmasın */
let tsM; const TS = () => { if (!tsM) { tsM = M.yama(M.S({ map: M.doku('siva_renk.jpg', 1.6, true), normalMap: M.doku('siva_normal.jpg', 1.6), normalScale: new THREE.Vector2(.32, .32), roughness: .9 }), { kir: { boy: .3, guc: .12, akis: .06, makro: .035 }, gvTab: .5 }); tsM.name = 'sivaI8'; tsM.userData.orta = () => tsM; } return tsM; };

/** süslü kahve balkon korkuluğu: iki kavisli çubuktan oluşan dilimler */
const susluKork = (Y, a, b, y, h) => { const m = MT(), L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = (t, e, k = 0) => V(a[0] + (b[0] - a[0]) * t / L - (b[1] - a[1]) / L * k, y + e, a[1] + (b[1] - a[1]) * t / L + (b[0] - a[0]) / L * k), rk = { pah: 0, renk: KAHVE };
  Y.cubuk(m, u(0, h), u(L, h), .05, .035, rk); Y.cubuk(m, u(0, h - .12), u(L, h - .12), .022, .016, rk); Y.cubuk(m, u(0, .05), u(L, .05), .025, .018, rk); for (const t of [.015, L - .015]) Y.cubuk(m, u(t, 0), u(t, h), .035, .035, rk);
  const n = Math.max(2, Math.round(L / .2)); for (let i = 0; i < n; i++) { const c = L * (i + .5) / n; for (const s of [-1, 1]) Y.boru(m, [[0, .05], [.03, .13], [.075, .25], [.03, .37], [0, h - .12]].map(([k, e]) => u(c + s * k, e)), .008, { egri: 1, seg: 5, n: 8, renk: KAHVE }); Y.cubuk(m, u(c, h - .12), u(c, h), .014, .014, rk); } };

export function evler(ev, R) { const { KH } = R;
  ev('i8', X, Z, W, D, BAK, { on2: 1, avluI: 0, kat: 2, h: H1, sub: SUB, renk: [PEMBE, KREM], subRenk: KOYU, subM: TS(), siva: TS(), cati: { t: 'yok', fy: (x, z) => SUB + 2 * H1 + .18 + .34 * Math.max(0, Math.min(W / 2 + .7 - Math.abs(x), D / 2 + .7 - Math.abs(z))) },
    on: [[P(-3.3, 1.8, 1.4, .92, { kn: 3 }), KP(.27, .95, 2.1, { renk: 0x6b4c42, sun: 0 }), P(3.02, 1.9, 1.4, .92, { kn: 3 })], [LO(-.4, 2.84, 2.72, { der: .42, kork: 0, renk: KREM, yer: 0xb9b2a4, ic: [P(.62, .95, 1.15, 1.05, { kn: 2 })] }), P(3.02, 1.9, 1.32, .95, { kn: 3 })]],
    sag: [[P(-2.2, 1.7, 1.35, .95, { kn: 3 }), P(2, 1.2, 1.3)], [P(-2.35, 1.7, 1.32, .95, { kn: 3 }), BK(1.9, 1.5, 2.15)]],
    sol: [[P(-1.8, 1.4), P(2, 1.4)], [P(-1.8, 1.4), P(1.7, 1.4)]],
    gorHep: ['on', 'sag'],
    ek: (e, Y) => { const S = TS(), y1 = SUB + H1, H = SUB + 2 * H1, F = D / 2, q0 = { pah: 0 };
      // --- çatı: ana kırma + öne taşan bloğun kırması + sağ arka çıkmanın çatısı
      const C = { t: 'kirma', tur: KH, s: .7, eg: .34, sacak: SACAK, oluk: OLUK, inis: 0 };
      catiKur(e, { ...C, w: W, d: D, H }); catiKur(e, { ...C, x: -2.265, z: F + ON - 3.6, w: 6.57, d: 7.2, H: H + .004 }); catiKur(e, { ...C, x: W / 2 - 1.55, z: -1.75, w: 5.3, d: 4.6, H: H + .008 });
      // --- üst kat bloğu (x -5.55..-1.89), balkon tarafında kapı
      const xa = -5.55, xb = -1.8, k = .16;
      e.yer((xa + xb) / 2, 0, F + ON, 0, () => { const w = (xb - xa) / 2, p = P(-.02, 1.85, 1.32, .95, { kn: 3 }); duvar(Y, S, -w, w, y1, H, k, [[p.x - p.w / 2, y1 + p.y, p.x + p.w / 2, y1 + p.y + p.h]], { renk: KREM }); e.oge(p, y1, true, 1); });
      Y.kutu(S, xa, y1, F - 1.2, xa + .32, H, F + ON - k, { pah: 0, renk: KREM });
      e.yer(xb, 0, F + (ON - .42) / 2, Math.PI / 2, () => { const w = (ON + .42) / 2, p = BK(.1, .8, 2.1, { kn: 1 }); duvar(Y, S, -w + .001, w, y1, H, .12, [[p.x - p.w / 2, y1 + p.y, p.x + p.w / 2, y1 + p.y + p.h]], { renk: KREM }); e.oge(p, y1, true, 1); });
      Y.kutu(S, xa, y1 - .16, F - .02, xb, y1, F + ON, { pah: .008, renk: 0xcbb6a2 });
      // --- balkon: beyaz döşeme alnı, pembe bant, süslü korkuluk, beyaz tavan
      const bx = 1.04; Y.kutu(S, xb, y1 - .17, F - .02, bx + .06, y1 - .02, F + ON + .07, { pah: .012, renk: 0xd9d4c8 }); Y.kutu(HB(), xb, y1 - .02, F - .02, bx, y1 + .02, F + ON, { pah: 0, renk: 0xbdb5a8 });
      Y.kutu(S, xb, y1, F + ON - .09, bx + .02, y1 + .36, F + ON + .02, { pah: .008, renk: BANT }); Y.kutu(S, bx - .09, y1, F, bx + .02, y1 + .36, F + ON - .09, { pah: .006, renk: BANT });
      susluKork(Y, [xb + .02, F + ON - .035], [bx - .035, F + ON - .035], y1 + .36, .56); susluKork(Y, [bx - .035, F + ON - .035], [bx - .035, F + .02], y1 + .36, .56);
      Y.kutu(S, xb - .02, H - .09, F - .2, bx + .06, H + .01, F + ON + .02, { pah: 0, renk: 0xe6e2d8 });
      e.yer(0, 0, 0, 0, () => { Y.silindir(M.plastik(0xf1efe6, .4), -.4, H - .16, F + .3, .05, .035, .07, 10); });
      // --- teras: boydan gri döşeme, alçak parapet, kahve korkuluk, altı boş
      const tx = -W / 2, tb = 1.2, td = 1.3, ty = SUB - .02, B = TS(), GRI = 0xa9aba4, m = MT(), dm = { pah: 0, renk: KAHVE };
      Y.kutu(B, tx, ty - .17, F - .02, tb, ty, F + td, { pah: .012, renk: GRI }); Y.kutu(B, tx, ty - .22, F + td - .02, tb, ty - .13, F + td + .05, { pah: .008, renk: 0xb9aea4 });
      Y.kutu(B, tx, ty, F + td - .1, tb, ty + .36, F + td, { pah: .01, renk: GRI }); Y.kutu(B, tx, ty, F, tx + .1, ty + .36, F + td - .1, { pah: .008, renk: GRI });
      for (const x of [tx + .15, -2.1, tb - .15]) Y.kutu(B, x - .11, -.1, F + td - .3, x + .11, ty - .17, F + td - .08, { pah: .01, renk: 0xc4c0b6 });
      const ray = (A, C2, y, h) => { const L = Math.hypot(C2[0] - A[0], C2[1] - A[1]), n = Math.max(1, Math.round(L / .14)); const u = (i, t) => V(A[0] + (C2[0] - A[0]) * i / n, y + t, A[1] + (C2[1] - A[1]) * i / n); Y.cubuk(m, u(0, h), u(n, h), .045, .03, dm); Y.cubuk(m, u(0, .06), u(n, .06), .025, .018, dm); for (let i = 0; i <= n; i++) Y.cubuk(m, u(i, i % 9 ? .06 : 0), u(i, h), i % 9 ? .013 : .035, i % 9 ? .013 : .035, dm); };
      ray([tx + .05, F + td - .05], [tb - .02, F + td - .05], ty + .36, .46); ray([tx + .05, F + .03], [tx + .05, F + td - .05], ty + .36, .46);
      // terasın altındaki gölgeli depo: birkaç kasa ve kalas
      Y.kutu(M.tahtaM(0x8f7a60), -4.6, 0, F + .15, -3.9, .42, F + .7, { pah: .01 }); Y.kutu(M.tahtaM(0xa08b6c), -1.2, 0, F + .1, -.3, .3, F + .6, { pah: .01 }); for (let i = 0; i < 4; i++) Y.cubuk(M.tahtaM(0x9c8668), V(-3.6, .05 + i * .06, F + .25 + i * .03), V(-1.5, .05 + i * .06, F + .3 + i * .02), .12, .045, q0);
      // --- basamaklar: terastan sağa iner
      const n = 7, rh = ty / n, tr = .27; for (let i = 0; i < n - 1; i++) { const y = ty - (i + 1) * rh, x = tb + i * tr; Y.kutu(B, x - .02, Math.max(-.1, y - rh - .12), F + .02, x + tr, y, F + td - .02, { pah: .012, renk: 0xaeada5 }); }
      const xe = tb + (n - 1) * tr; Y.cubuk(m, V(tb - .02, ty + .82, F + td - .05), V(xe, .92, F + td - .05), .045, .03, dm); Y.cubuk(m, V(tb, ty + .45, F + td - .05), V(xe, .52, F + td - .05), .025, .018, dm); for (let i = 0; i < n; i += 2) { const x = Math.min(xe - .03, tb + i * tr + .05), t = (x - tb) / (xe - tb), y = ty - Math.floor(i + 1) * rh; Y.cubuk(m, V(x, Math.max(0, y), F + td - .05), V(x, ty + .82 + (.92 - ty - .82) * t, F + td - .05), .032, .032, dm); }
      Y.engel(tx, F, tb, F + td); Y.engel(tb, F, xe, F + td);
      // --- iki tonlu boya, kat silmesi
      e.kusak('on', SUB + .02, SUB + .86, KOYU, { kes: 1, m: S }); e.kusak('sag', SUB + .02, SUB + .86, KOYU, { kes: 1, m: S });
      e.yuz('on', () => { Y.kutu(S, xb + .1, y1 - .06, -.02, W / 2 + .02, y1, .025, { pah: .006, renk: 0xb98a80 }); }); e.yuz('sag', () => Y.kutu(S, -D / 2 - .02, y1 - .06, -.02, D / 2, y1, .025, { pah: .006, renk: 0xb98a80 }));
      // --- pencerelerin üst bölmesi (beyaz kayıt)
      const vs = (q, y0) => Y.kutu(M.dograma(0xeceae4), q[0] - q[1] / 2 + .05, y0 + q[2] * .7, -.125, q[0] + q[1] / 2 - .05, y0 + q[2] * .7 + .065, -.045, { pah: .004 });
      e.yuz('on', () => { vs([-3.3, 1.8, 1.4], SUB + .92); vs([3.02, 1.9, 1.4], SUB + .92); vs([3.02, 1.9, 1.32], y1 + .95); }); e.yer((xa + xb) / 2, 0, F + ON, 0, () => vs([-.02, 1.85, 1.32], y1 + .95)); e.yuz('sag', () => { vs([-2.35, 1.7, 1.32], y1 + .95); vs([-2.2, 1.7, 1.35], SUB + .95); }); e.yuz('sol', () => { for (const y of [SUB, y1]) { vs([-1.8, 1.4, 1.35], y + .95); vs([y > 2 ? 1.7 : 2, 1.4, 1.35], y + .95); } });
      // --- yağmur borusu: balkon köşesinden sağ köşeye eğik, sonra aşağı
      const bo = M.plastik(0xdeddd2, .45), xc = W / 2 + .06, xs = xa - .06; Y.boru(bo, [V(xs, H + .1, F + ON + .74), V(xs, H - .07, F + ON + .5), V(xs, H - .4, F + ON - .12), V(xs, y1 - .05, F + ON - .12), V(xs + .2, y1 - .35, F - .1), V(xs + .24, .1, F - .1)], .04, { seg: 8, don: .07 }); Y.boru(bo, [V(.3, H + .1, F + ON + .74), V(.42, H - .07, F + ON + .5), V(.62, H - .14, F + ON + .3), V(1.12, H - .42, F + .09), V(xc - .3, H - .92, F + .09), V(xc, H - 1.0, F + .06)], .038, { seg: 8 }); Y.boru(bo, [V(xc, H + .0, F + .06), V(xc, .1, F + .06), V(xc + .12, .05, F + .12)], .04, { seg: 8 }); for (const y of [1.2, 3, 4.6, 6]) Y.kutu(m, xc - .055, y, F - .02, xc + .055, y + .03, F + .115, { pah: 0, renk: 0xb9b8ae });
      // --- sağ arka çıkma: balkon
      Y.kutu(S, W / 2 - .02, y1 - .17, -3.95, W / 2 + 1.05, y1, .4, { pah: .012, renk: 0xd9d4c8 }); for (const [a, b] of [[[W / 2 + 1, .35], [W / 2 + 1, -3.9]]]) { Y.kutu(S, a[0] - .06, y1, b[1], a[0] + .04, y1 + .36, a[1], { pah: .008, renk: BANT }); susluKork(Y, a, b, y1 + .36, .56); } for (const z of [.35, -3.9]) { Y.kutu(S, W / 2, y1, z - .05, W / 2 + 1.04, y1 + .36, z + .05, { pah: .006, renk: BANT }); susluKork(Y, z > 0 ? [W / 2 + .02, z] : [W / 2 + 1, z], z > 0 ? [W / 2 + 1, z] : [W / 2 + .02, z], y1 + .36, .56); }
      for (const z of [.2, -3.75]) Y.kutu(S, W / 2 + .86, -.1, z - .1, W / 2 + 1.04, y1 - .17, z + .1, { pah: .01, renk: PEMBE });
      // --- bacalar (uydudaki yerlerinde)
      const TB = { renk: 0xa9826c, r: .22 }; e.baca(1.6, 1.8, .75, TB); e.baca(-1.1, 1.75, .8, TB); e.baca(2.7, -1.8, .8, TB); e.baca(-.85, -2.1, .7, { r: .16, renk: 0xc9bfae }); e.canak(3.6, e.catiY(3.6, -1.2), -1.2);
      Y.silindir(M.plastik(0xb0694a, .6), 2.35, SUB + .93, F + .1, .07, .1, .15, 12, {}); } }); }

/** çardak ve sundurma, taş duvar, yeşil tel, küçük çamlar */
export function cevre(bl, { nk, boyunca, YOL }) { const I = YOL.izmit, r = rastgele(808), F = D / 2, d0 = -9.4; const Y = bl(...yr(0, F + 3)), n1 = (x, t, d) => nk(I, yr(x, t), d);
  // taş duvar + yeşil tel çit
  const A = n1(-7.9, 1, d0), B2 = nk(I, [106.5, -9], d0); const T = { h: .92, kal: .35, m: M.tasM('moloz'), harp: 0xb1a68f }; const yol = boyunca(I, B2, A, d0, 3.2); bahceDuvar(Y, yol, T); telli(Y, yol);
  for (let i = 0; i < yol.length - 1; i++) { const a = yol[i], b = yol[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = boyunca(I, a, b, d0 - .5, 9)[0], s = Math.sign((b[0] - a[0]) * (n[1] - a[1]) - (b[1] - a[1]) * (n[0] - a[0])); Y.it(a[0], 0, a[1], Math.atan2(-(b[1] - a[1]), b[0] - a[0]), () => { Y.kutu(M.betonM(0xffffff), 0, -.1, s > 0 ? .1 : -.95, l, .7 + (i % 2) * .012, s > 0 ? .95 : -.1, { pah: .03, renk: 0x7d7450 }); for (let k = 0; k < 9; k++) yaprakci(Y, r.ar(.1, l - .1), .69, s * r.ar(.3, .85), .12, .2, 9, r, { renk: [0x86a03e, 0x9aae50, 0x708a34] }); }); }
  // asma çardağı: duvar boyunca, ön kenarı çite yakın
  const ara = (p, q) => (u) => [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u], on = ara(n1(-6.1, 2, -9.85), n1(4.75, 2, -9.85)), ar = ara(n1(-6.1, 2, -11.1), n1(4.75, 2, -11.7)), y = 2.72, m = M.metalM(0x9a9488, { puruz: .6, asinma: { oran: .2, alt: 0x7a5238 } });
  const L = 5; for (let i = 0; i <= L; i++) { const a = on(i / L), b = ar(i / L); Y.boru(m, [V(a[0], -.05, a[1]), V(a[0], y, a[1])], .027, { seg: 8 }); Y.engel(a[0] - .04, a[1] - .04, a[0] + .04, a[1] + .04); Y.cubuk(m, V(a[0], y, a[1]), V(b[0], y + .06, b[1]), .04, .04, { pah: 0 }); }
  for (const f of [on, ar, (u) => { const a = on(u), b = ar(u); return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }]) { const a = f(-.02), b = f(1.02); Y.cubuk(m, V(a[0], y + .03, a[1]), V(b[0], y + .03, b[1]), .03, .03, { pah: 0 }); }
  const K = M.kabuk(0x7d6a50); for (const u of [.02, .42, .78]) { const a = on(u), b = ar(u); Y.boru(K, [V(a[0] + .12, -.05, a[1] + .06), V(a[0] + .05, .9, a[1] + .1), V(a[0] + .1, 1.9, a[1] + .02), V((a[0] + b[0]) / 2, y + .1, (a[1] + b[1]) / 2)], .032, { egri: 1, seg: 7, n: 14 }); }
  const yp = YP(), RK = [0x93b844, 0x9fc250, 0x7ea338, 0xaecb5e, 0x6a902f, 0x587d28]; for (let i = 0; i < 2400; i++) { const u = r.ar(-.035, 1.035), v = r.ar(-.16, 1.12), a = on(u), b = ar(u), dal = .5 + .5 * Math.sin(u * 41) * Math.sin(u * 17 + 1); const sark = v < .12 ? r() * (.34 + .4 * dal) : v > .95 ? r() * .35 : r() < .2 ? r() * .25 : 0; const c = V(a[0] + (b[0] - a[0]) * v, y + .02 + r() * (.36 + .2 * dal) - sark, a[1] + (b[1] - a[1]) * v), s = r.ar(.07, .125), t = r() * 6.283, e = r.ar(.35, 1.35), k = r() * 6.283; const n = V(Math.cos(t) * Math.cos(e), Math.sin(e), Math.sin(t) * Math.cos(e)), p0 = V(-Math.sin(t), 0, Math.cos(t)), q0 = V().crossVectors(n, p0), yon2 = (g, m) => p0.clone().multiplyScalar(Math.cos(g) * m).addScaledVector(q0, Math.sin(g) * m), rk = r.sec(RK); for (const j of [-.62, .62]) { const uz = yon2(k + j, s * 1.75), en = yon2(k + j + 1.571, s * .48), or = c.clone().addScaledVector(uz, .48).addScaledVector(n, s * .12); Y.dort(yp, c, or.clone().add(en), c.clone().add(uz), or.clone().sub(en), { renk: rk }); } }
  // gri sac araba sundurması ve altında örtülü araç
  const [sx, sz] = yr(6.05, F + 2.75), aci = Math.atan2(...BAK); Y.it(sx, 0, sz, aci, () => { olukluSac(Y, M.metalM(0xb9bcb8, { puruz: .5, metal: .2, asinma: { oran: .05, alt: 0x8a7a6a } }), -1.75, 1.75, 1.45, 2.62, -1.45, 2.84); const dm = { pah: 0, renk: 0x5d5148 }, g = MT(); for (const x of [-1.6, 1.6]) { for (const z of [-1.3, 1.3]) { const h = z > 0 ? 2.6 : 2.8; Y.cubuk(g, V(x, -.05, z), V(x, h, z), .06, .06, dm); Y.cubuk(g, V(x, h - .5, z), V(x - Math.sign(x) * .45, h - .02, z), .035, .035, dm); Y.engel(x - .05, z - .05, x + .05, z + .05); } Y.cubuk(g, V(x, 2.8, -1.4), V(x, 2.59, 1.4), .05, .05, dm); } for (const z of [-1.3, 0, 1.3]) Y.cubuk(g, V(-1.72, 2.7 - z * .075, z), V(1.72, 2.7 - z * .075, z), .045, .045, dm); });
  // örtülü küçük otomobil: gövde profili, etek kıvrımları, bağ ipi
  { const [ax, az] = yr(6.05, F + 2.75), bz = M.bezM(0x8b9093), PR = [[-1.66, 0.12], [1.66, 0.12], [1.72, 0.4], [1.68, 0.62], [1.56, 0.76], [1.3, 0.86], [0.95, 0.92], [-1.3, 0.95], [-1.55, 0.88], [-1.68, 0.7], [-1.72, 0.4]], KB = [[-1.36, 0.8], [1.12, 0.8], [0.98, 0.95], [0.72, 1.12], [0.45, 1.27], [0.18, 1.36], [-0.2, 1.4], [-0.6, 1.38], [-0.92, 1.3], [-1.16, 1.12], [-1.3, 0.95]]; Y.it(ax, 0, az, aci, () => { Y.it(0, 0, -.74, 0, () => Y.levha(bz, PR, 1.48, [], { pah: .07 })); Y.it(0, 0, -.6, 0, () => Y.levha(bz, KB, 1.2, [], { pah: .09 })); for (let i = 0; i < 13; i++) { const x = -1.5 + i * .25; for (const z of [-.74, .74]) Y.cubuk(bz, V(x, .1, z), V(x + r.n(.05), .55 + r() * .15, z), .07, .03, { pah: .01 }); } Y.boru(M.plastik(0x2a2c2e, .6), [V(.1, .1, .79), V(.1, .93, .77), V(.1, 1.32, .62), V(.1, 1.395, .45), V(.1, 1.395, -.45), V(.1, 1.32, -.62), V(.1, .93, -.77), V(.1, .1, -.79)], .012, { seg: 5 }); for (const x of [-1.05, 1.05]) for (const z of [-.62, .62]) Y.it(x, .26, z, 0, () => Y.silindir(M.plastik(0x1b1c1e, .8), 0, -.09, 0, .26, .26, .18, 18), Math.PI / 2); Y.engel(-1.65, -.78, 1.65, .78); }); }
  // çit dibinde iri otlar
  for (const x of [4.4, 5.1, 5.6]) { const [a, b] = n1(x, 3, -9.95); yaprakci(Y, a, .7, b, .3, 1.0, 46, r, { yap: 1.4, renk: [0x9aa84a, 0x86983c, 0xb0b45c] }); } }
/** koyu yeşil tel örgü ve kalın dikmeleri */
function telli(Y, yol) { for (let i = 0; i < yol.length - 1; i++) { const a = yol[i], b = yol[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); Y.it(a[0], 0, a[1], Math.atan2(-(b[1] - a[1]), b[0] - a[0]), () => { ustCit(Y, 0, L, .975, 1.0, 'tel', { demir: 0x173c2e, demirTel: 0x3f6b58 }); Y.kutu(MT(), -.04, .95, -.04, .04, 2.05, .04, { pah: .006, renk: 0x173c2e }); Y.kutu(M.plastik(0x173c2e, .5), -.045, 2.05, -.045, .045, 2.07, .045, { pah: .004 }); if (i === yol.length - 2) Y.kutu(MT(), L - .04, .95, -.04, L + .04, 2.05, .04, { pah: .006, renk: 0x173c2e }); }); } }
/** çit dibindeki küçük çamlar: taş duvarın arkasındaki toprak yatakta */
const I0 = YOL.izmit, sD = (x) => I0.sYak(...yr(x, D / 2 + 2)), S0 = sD(-7.4), S1 = sD(9.5), rc = rastgele(31);
export const agaclar = { ladin: Array.from({ length: 13 }, (_, i) => { const [a, b] = I0.nokta(S0 + (S1 - S0) * (i + .5) / 13, -9.98); return [a, b, i === 0 ? .15 : i === 9 ? .14 : rc.ar(.105, .125)]; }) };
/** doğu yanındaki parke döşeli araba girişi */
const GIRIS = (() => { const s = I0.sYak(...yr(-7.9, D / 2 + 1)), yn = Math.sign(I0.sYak(...yr(-9, D / 2)) - s), n = (u, d) => I0.nokta(s + yn * u, d).slice(0, 2); return [n(.35, -9.4), n(3.4, -9.4), n(6.4, -9.4), n(6.2, -14), n(5.6, -20), n(1.6, -20), n(.6, -14)]; })();
export const KAPALI = [GIRIS];
export function alan({ AVLU }) { AVLU.push({ P: GIRIS, tur: 'parke' }); }
