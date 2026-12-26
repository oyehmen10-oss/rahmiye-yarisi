// i5: yoldan geride, mavi-gri iki katlı ev. Öne taşan üst kat, U biçimli kiremit çatı, feneri, solda sundurmalı teras ve merdiven.
// Ev yerel ekseni: +z ön yüz, +x sokaktan bakınca sağ; başlangıç noktası (X0, Z0).
import * as THREE from 'three';
import * as M from '../malzeme.js';
import { V } from '../geo.js';
import { YOL } from '../yol.js';
import { olukluSac, yon, duvar, kiremitDiz, mahyaDiz, cerceve, KRM } from '../evler.js';
import { P, KP, SVT, HB } from '../yapi.js';
import { yerel } from './izmit.js';
KRM.i5 = { ad: 'i5', renk: [0x7c4c3c, 0x744637, 0x865645, 0x6b4032], dag: .1, yosun: .45, bozuk: 1.7 }; // koyulaşmış kahve kiremit
export const kimler = ['i5'];
const X0 = 200.29, Z0 = 76.62, BAK = [.695, -.719];
const ZD = 3.0, MAVI = 0xb3b8ba, TEAL = 0x92a3a8, KAHVE = 0x5f3426, SAC = 0x6e3b30, BEYAZ = 0xe9e8e2;
const YR = 9.6, XM = 2.55, ZM = 2.2, ZA = -4.2, YA = 9.5; // mahya yüksekliği, ana mahya x, ön ve arka kanat mahyası z
const celik = () => M.metalM(0xc2c6c8, { puruz: .32, metal: .55 }), kSac = (r = SAC) => M.metalM(r, { puruz: .5, asinma: { oran: .03, alt: 0x7a4a2e } }), ahsap = () => M.ahsapBoya(KAHVE, { asinma: { oran: .1, alt: 0x8a6a55 } });

// ---------- çatı düzlemi: ry yönüne bakan, w0 saçağından yükselen parça; K = [x, z] köşeleri ----------
const icinde = (S, u, v) => { let c = false; for (let i = 0, j = S.length - 1; i < S.length; j = i++) { const [a, b] = S[i], [d, e] = S[j]; if ((b > v) !== (e > v) && u < (d - a) * (v - b) / (e - b) + a) c = !c; } return c; };
function duzlem(ry, w0, ye, eg, K) { const s = Math.sin(ry), c = Math.cos(ry), a = Math.atan(eg), ca = Math.cos(a), sa = Math.sin(a); const U = K.map(([x, z]) => x * c - z * s), u0 = Math.min(...U), en = Math.max(...U) - u0; let S = K.map(([x, z], i) => [U[i] - u0, (w0 - (x * s + z * c)) / ca]); const al = S.reduce((t, p, i) => { const q = S[(i + 1) % S.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0); if (al < 0) S = S.reverse(); const boy = Math.max(...S.map((p) => p[1])); const m = new THREE.Matrix4().makeRotationY(ry).multiply(new THREE.Matrix4().makeBasis(V(1, 0, 0), V(0, sa, -ca), V(0, ca, sa)).setPosition(u0, ye, w0)); return { m, S, en, boy }; }
function kiremit(Y, tur, tohum, ...d) { const { m, S, en, boy } = duzlem(...d); kiremitDiz(Y, tur, m, en, boy, { tohum, sekil: S, sec: (u, v) => icinde(S, u, Math.max(.03, Math.min(boy - .03, v))) }); Y.matris(m, () => Y.it(0, 0, -.075, 0, () => Y.levha(ahsap(), S, .07, []))); }
/** shingle örtü: üst üste binen ince sıralar */
function singil(Y, renk, ...d) { const { m, S, boy } = duzlem(...d), T = M.sivaM(0xffffff, { kaba: .6, kir: { yer: -9, guc: 0, akis: .1, makro: .14 } }); Y.matris(m, () => { Y.it(0, 0, -.05, 0, () => Y.levha(ahsap(), S, .045, [])); for (let v = 0; v < boy - .02; v += .15) { const t = v + .075, X = []; S.forEach(([a, b], i) => { const [c, e] = S[(i + 1) % S.length]; if ((b > t) !== (e > t)) X.push(a + (c - a) * (t - b) / (e - b)); }); if (X.length < 2) continue; Y.it(0, v, .012, 0, () => Y.kutu(T, Math.min(...X), -.012, -.012, Math.max(...X), .15, .006, { pah: .003, renk }), .035); } }); }
/** paslanmaz korkuluk: L = üst küpeşte noktaları [x, zemin y, z] */
function rayli(Y, L, h = .92, ara = 1.1) { const C = celik(); Y.boru(C, L.map(([x, y, z]) => V(x, y + h, z)), .024, { seg: 9, don: .05 }); for (let i = 0; i + 1 < L.length; i++) { const A = V(...L[i]), B = V(...L[i + 1]), n = Math.max(1, Math.round(A.distanceTo(B) / ara)); for (const t of [.3, .52, .74]) Y.cubuk(C, A.clone().add(V(0, h * t, 0)), B.clone().add(V(0, h * t, 0)), .016, .016, { pah: 0 }); for (let k = i ? 1 : 0; k <= n; k++) { const p = A.clone().lerp(B, k / n); Y.silindir(C, p.x, p.y - .02, p.z, .02, .02, h + .02, 8); Y.silindir(C, p.x, p.y, p.z, .045, .045, .012, 10); } } }
let bayrakMt; const bayrakM = () => bayrakMt ??= (() => { const c = document.createElement('canvas'); c.width = 384; c.height = 256; const g = c.getContext('2d'), G = 256; g.fillStyle = '#d0202c'; g.fillRect(0, 0, 384, 256); const d = (x, r, f) => { g.fillStyle = f; g.beginPath(); g.arc(x * G, G / 2, r * G, 0, 7); g.fill(); }; d(.5, .25, '#f6f4ef'); d(.5625, .2, '#d0202c'); g.fillStyle = '#f6f4ef'; g.beginPath(); for (let i = 0; i < 5; i++) { const t = Math.PI + i * 4 * Math.PI / 5; g[i ? 'lineTo' : 'moveTo'](.82 * G + .125 * G * Math.cos(t), G / 2 + .125 * G * Math.sin(t)); } g.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = M.yama(new THREE.MeshStandardMaterial({ map: t, roughness: .55, vertexColors: true }), { gvKay: .2 }); m.name = 'i5bayrak'; return m; })();
const bayrak = (Y, x, y, w) => { const h = w / 1.5; Y.kutu(M.plastik(0xb01c26, .5), x - w / 2, y, .005, x + w / 2, y + h, .03, { pah: .004 }); const g = new THREE.PlaneGeometry(w - .01, h - .01); g.translate(x, y + h / 2, .032); Y.geo(bayrakM(), g, { uv: 'koru' }); };

export function evler(ev, R) { const KE = KRM.i5, q = yerel(X0, Z0, BAK), S = SVT(), sv = { sv: 0 };
  // arka kanat: sola uzanan, kalkanı güneydoğuya bakan bölüm
  { const [x, z] = q(-2.2, -4.2); ev('i5k', x, z, 3.4, 8, BAK, { kat: 2, h: 3.675, sub: .1, siva: S, renk: MAVI, dog: KAHVE, avluI: 0, oto: 0, gorHep: [], cati: { t: 'yok' }, on: [[], [P(-.8, 1.1, 1.1, .55, sv)]], sag: [[], []], sol: [[P(-2, 1.2, 1.2, 1, sv)], [P(-1.6, 1.2, 1.2, .8, sv)]], arka: [[P(0)], [P(0)]] }); }
  const [cx, cz] = [2.425, (ZD - 8.2) / 2], [x, z] = q(cx, cz);
  ev('i5', x, z, 5.85, ZD + 8.2, BAK, { kat: 2, h: 3.72, sub: .1, siva: S, renk: [TEAL, MAVI], yuzRenk: { sag: 0xd4d6d2 }, dog: KAHVE, sove: BEYAZ, avluI: 0, oto: 0, gorHep: ['on'], cati: { t: 'yok' }, on: [[{ t: 'bos', x: -.095, w: 3.56, h: 3.53, y: .02 }], []], sag: [[], []], sol: [[], []], arka: [[P(-1.4), P(1.5)], [P(-1.4), P(1.5)]], ek: (e) => e.yer(-cx, 0, -cz, 0, () => {
    const Y = e.Y; onKat(e, Y, S); garaj(Y); catilar(e, Y, KE); fener(e, Y, KE); yanFener(e, Y, KE); teras(e, Y, S); }) }); }

// ---------- öne taşan üst kat ----------
function onKat(e, Y, S) { const a = -.5, b = 5.35, y0 = 4.4;
  e.yer(0, 0, 4.6, 0, () => { const W = [P(1.43, 1.2, 1.32, 0, { soveG: .12, pr: [[0, .3], [.72, 1]] }), P(3.31, 1.2, 1.32, 0, { soveG: .12, pr: [[0, .3], [.72, 1]] })]; duvar(Y, S, a, b, y0, 7.86, .22, W.map((p) => [p.x - p.w / 2, 5.46, p.x + p.w / 2, 5.46 + p.h]), { renk: MAVI }); for (const p of W) e.oge(p, 5.46, true, 1); bayrak(Y, 2.38, 6.98, .7);
    // pencere altı aplik, sağda iniş borusu ve kablo borusu
    Y.silindir(M.plastik(0xe6e6e0, .4), 3.18, 4.98, .1, .05, .2, .16, 18); Y.kutu(M.plastik(0xd8d8d2, .5), 3.12, 5.1, 0, 3.24, 5.2, .12, { pah: .01 });
    Y.boru(M.plastik(0xc9cfd2, .5), [V(4.86, 4.5, .04), V(4.86, 6.75, .04)], .022, { seg: 8 }); const B = M.plastik(0xd9dcda, .5); Y.boru(B, [V(5.22, 7.6, .4), V(5.22, 7.42, .2), V(5.22, 7.2, .07), V(5.22, 4.35, .07), V(5.22, 4.14, -.4), V(5.22, 4.08, -1.5)], .04, { seg: 9, don: .08 }); for (const y of [5.2, 6.6]) Y.silindir(B, 5.22, y, .07, .05, .05, .03, 10); });
  e.yer(a, 0, 0, -Math.PI / 2, () => duvar(Y, S, 0, 0, 0, 0, .22, [], { sekil: [[ZD, y0], [4.6, y0], [4.6, 7.86], [2.2, 9.5], [-.5, 7.6], [-.5, 7.54], [ZD, 7.54]], renk: MAVI }));
  e.yer(b, 0, 0, Math.PI / 2, () => duvar(Y, S, 0, 0, 0, 0, .22, [], { sekil: [[-4.6, y0], [-ZD, y0], [-ZD, 7.66], [-4.6, 7.66]], renk: 0xd4d6d2 }));
  e.yer(0, 0, -8.2, Math.PI, () => duvar(Y, S, 0, 0, 0, 0, .22, [], { sekil: [[-5.35, 7.54], [.5, 7.54], [-2.55, 9.5]], renk: MAVI }));
  e.yer(-3.9, 0, 0, -Math.PI / 2, () => { const p = P(-4, 1.15, .72, 0, { sv: 0, dog: KAHVE }); duvar(Y, S, 0, 0, 0, 0, .22, [[-4.575, 7.62, -3.425, 8.34]], { sekil: [[-8.2, 7.45], [-.2, 7.45], [-4.2, 9.32]], renk: MAVI }); e.oge(p, 7.62, false, 1); });
  Y.kutu(S, a, 4.26, ZD - .1, b, 4.41, 4.63, { pah: .02, renk: 0xd9dad5 }); Y.kutu(S, a - .015, 4.38, ZD + .02, b + .015, 4.46, 4.625, { pah: .01, renk: 0x93a5b1 });
  for (const s of [a]) for (let i = 0; i < 4; i++) Y.kutu(S, s, 3.86 + i * .1, ZD - .1, s + .3, 3.97 + i * .1, ZD + .15 + i * .3, { pah: .02, renk: TEAL }); }

// ---------- garaj kapısı: altta dikey nervürlü sac, üstte parmaklıklı açıklık ----------
function garaj(Y) { const K = kSac(0x70473a), x0 = .55, x1 = 4.11, z = ZD, y0 = .1, yo = 2.62, y1 = 3.65, o = { pah: .004 }; Y.dort(M.karanlik(), V(x0 - .1, y0, z - .9), V(x1 + .1, y0, z - .9), V(x1 + .1, y1 + .1, z - .9), V(x0 - .1, y1 + .1, z - .9)); cerceve(Y, K, x0, y0 - .02, x1, y1, .07, z - .16, z - .02, o);
  const xo = (x0 + x1) / 2; for (const [a, b] of [[x0 + .08, xo - .01], [xo + .01, x1 - .08]]) { cerceve(Y, K, a, y0 + .04, b, y1 - .08, .06, z - .13, z - .05, o); Y.kutu(K, a, yo - .05, z - .13, b, yo + .03, z - .045, o); Y.kutu(K, a + .05, y0 + .08, z - .11, b - .05, yo - .03, z - .09, { pah: 0 }); const n = Math.round((b - a) / .16); for (let i = 1; i < n; i++) { const x = a + (b - a) * i / n; Y.kutu(K, x - .03, y0 + .1, z - .09, x + .03, yo - .05, z - .075, { pah: .004 }); } const m = Math.round((b - a) / .11); for (let i = 1; i < m; i++) { const x = a + (b - a) * i / m; Y.kutu(K, x - .008, yo, z - .095, x + .008, y1 - .12, z - .079, { pah: 0 }); } Y.kutu(K, a + .05, 3.12, z - .1, b - .05, 3.15, z - .078, { pah: 0 }); }
  Y.kutu(celik(), xo + .1, 1.25, z - .05, xo + .14, 1.5, z - .01, { pah: .006 }); Y.kutu(M.betonM(0xb5b2a8), x0 - .1, -.08, z - .2, x1 + .1, .06, z + .5, { pah: .02 });
  Y.it(0, 0, z, 0, () => { bayrak(Y, 2.42, 3.72, .72); Y.boru(M.plastik(SAC, .5), [V(-.4, 4.1, .4), V(-.4, 3.8, .08), V(-.4, .1, .08)], .042, { seg: 9, don: .06 }); }); }

// ---------- çatı ----------
function catilar(e, Y, T) { const a = -.85, o = Math.PI / 2;
  kiremit(Y, T, 11, 0, 5.0, YR - .7 * 2.8, .7, [[a, 5.0], [5.55, 5.0], [XM, ZM], [a, ZM]]);                                        // öne bakan
  kiremit(Y, T, 12, Math.PI, .63, YR - .7 * 2.83, .7, [[a, ZM], [XM, ZM], [-.5, -.63], [a, -.63]]);                               // ön kanadın arkası
  kiremit(Y, T, 13, o, 5.55, YR - 1.95, .65, [[XM, ZM], [5.55, 5.0], [5.55, -8.5], [XM, -8.5]]);                                   // sağ
  kiremit(Y, T, 14, -o, .9, YR - .65 * 3.45, .65, [[XM, ZM], [-.5, -.63], [-.5, -.35], [XM - .15, ZA], [-.6, -8.5], [XM, -8.5]]); // sol
  kiremit(Y, T, 15, 0, .1, YA - .43 * 4.3, .43, [[XM - .15, ZA], [-4.25, ZA], [-4.25, .1], [-.5, .1], [-.5, -.35]]);                 // arka kanat, öne
  kiremit(Y, T, 16, Math.PI, 8.5, YA - .43 * 4.3, .43, [[XM - .15, ZA], [-4.25, ZA], [-4.25, -8.5], [-.6, -8.5]]);                  // arka kanat, arkaya
  const d = .07, n = V(0, 1, 0), mh = (p, r, t) => mahyaDiz(Y, T, V(...p), V(...r), n, { tohum: t }); mh([a, YR + d, ZM], [XM, YR + d, ZM], 21); mh([XM, YR + d, -8.5], [XM, YR + d, ZM], 22); mh([-4.25, YA + d, ZA], [XM - .15, YA + d, ZA], 23); mh([5.55, YR - 1.96 + d, 5.0], [XM, YR + d, ZM], 24);
  mh([a + .06, YR - 1.96 + d, 5.0], [a + .06, YR + d, ZM], 25); mh([a + .06, YR - 1.98 + d, -.63], [a + .06, YR + d, ZM], 26); mh([-4.19, YA - 1.85 + d, .1], [-4.19, YA + d, ZA], 27); mh([-4.19, YA - 1.85 + d, -8.5], [-4.19, YA + d, ZA], 28); mh([5.55, YR - 1.95 + d, -8.44], [XM, YR + d, -8.44], 29); mh([-.6, YA - 1.85 + d, -8.44], [XM, YR + d, -8.44], 30);
  // alın tahtaları ve kahverengi oluklar
  const A = ahsap(), al = (p, r) => Y.cubuk(A, V(...p), V(...r), .16, .03, { yan: V(0, 1, 0) }); al([a, YR - 2.04, 5.0], [5.55, YR - 2.04, 5.0]); al([5.55, YR - 2.03, 5.0], [5.55, YR - 2.03, -8.5]); al([-4.25, YA - 1.94, .1], [-.86, YA - 1.94, .1]);
  e.oluklar([[a, 5.07, 5.6, 5.07]], YR - 2.0, SAC, [], 0); e.oluklar([[-4.25, .17, -.9, .17]], YA - 1.9, SAC, [], 0);
  for (const [z0, y0, z1, y1] of [[5.0, YR - 1.96, ZM, YR], [-.63, YR - 1.98, ZM, YR]]) Y.cubuk(A, V(a, y0 - .1, z0), V(a, y1 - .1, z1), .17, .03, { yan: V(0, 1, 0) }); for (const z of [.1, -8.5]) Y.cubuk(A, V(-4.25, YA - 1.95, z), V(-4.25, YA - .1, ZA), .17, .03, { yan: V(0, 1, 0) });
  // baca
  Y.kutu(SVT(), 3.75, 7.9, -4.4, 4.25, 10.0, -3.9, { pah: .012, renk: 0xc9c4b8 }); Y.kutu(HB(), 3.68, 10.0, -4.47, 4.32, 10.08, -3.83, { pah: .01 }); for (const [x, z] of [[3.8, -4.35], [4.2, -4.35], [3.8, -3.95], [4.2, -3.95]]) Y.kutu(HB(), x - .03, 10.08, z - .03, x + .03, 10.26, z + .03, { pah: 0 }); Y.kutu(HB(), 3.7, 10.26, -4.45, 4.3, 10.32, -3.85, { pah: .01 }); }

/** öndeki çatı feneri: üçlü pencere, kırma küçük çatı */
function fener(e, Y, T) { const A = ahsap(), x0 = 1.3, x1 = 3.56, xo = 2.43; Y.kutu(A, x0, 8.4, .95, x1, 9.4, 3.22, { pah: .01 }); e.yer(xo, 0, 3.45, 0, () => { duvar(Y, A, -1.13, 1.13, 8.5, 9.4, .12, [[-1.0, 8.82, 1.0, 9.32]], {}); e.oge(P(0, 2.0, .5, 0, { sv: 0, kn: 3, dog: 0x6e3f2d }), 8.82, false, 1); Y.kutu(M.sivaM(BEYAZ), -1.12, 8.74, -.02, 1.12, 8.81, .07, { pah: .01 }); });
  for (const x of [x0, x1 - .06]) Y.kutu(A, x, 8.5, 3.2, x + .06, 9.4, 3.46, { pah: 0 });
  const a = .85, b = 4.01, c = .5, d = 3.9, ye = 9.42, eg = .42, h = (b - a) / 2, zo = d - h, za = c + h; Y.kutu(A, a + .04, 9.32, c + .04, b - .04, 9.41, d - .04, { pah: .01 });
  kiremit(Y, T, 31, 0, d, ye, eg, [[a, d], [b, d], [xo, zo]]); kiremit(Y, T, 32, Math.PI, -c, ye, eg, [[a, c], [b, c], [xo, za]]); kiremit(Y, T, 33, Math.PI / 2, b, ye, eg, [[b, d], [b, c], [xo, za], [xo, zo]]); kiremit(Y, T, 34, -Math.PI / 2, -a, ye, eg, [[a, d], [a, c], [xo, za], [xo, zo]]);
  const yt = ye + h * eg + .06; for (const [x, z, s] of [[a, d, zo], [b, d, zo], [a, c, za], [b, c, za]]) mahyaDiz(Y, T, V(x, ye + .06, z), V(xo, yt, s), V(0, 1, 0), { tohum: 35 + Math.round(x + z) }); mahyaDiz(Y, T, V(xo, yt, za), V(xo, yt, zo), V(0, 1, 0), { tohum: 39 });
  e.oluklar([[a, d + .06, b, d + .06]], ye - .04, SAC, [], 0); }
/** arka kanattaki beşik çatılı küçük pencere */
function yanFener(e, Y, T) { const A = ahsap(), xo = -2.6; Y.kutu(A, xo - .85, 7.7, -2.6, xo + .85, 8.62, -1.12, { pah: .01 }); e.yer(xo, 0, -.9, 0, () => { duvar(Y, A, 0, 0, 0, 0, .12, [[-.72, 8.16, .72, 8.68]], { sekil: [[-.85, 7.95], [.85, 7.95], [.85, 8.62], [0, 9.2], [-.85, 8.62]] }); e.oge(P(0, 1.44, .52, 0, { sv: 0, kn: 3, dog: 0x6e3f2d }), 8.16, false, 1); });
  for (const s of [-1, 1]) { kiremit(Y, T, 41 + s, s * Math.PI / 2, s * xo + 1.05, 8.64, .65, [[xo, -.6], [xo + s * 1.05, -.6], [xo + s * 1.05, -2.2], [xo, -3.75]]); Y.cubuk(A, V(xo + s * 1.05, 8.55, -.6), V(xo, 9.24, -.6), .15, .03, { yan: V(0, 1, 0) }); mahyaDiz(Y, T, V(xo + s * 1.05, 8.7, -.64), V(xo, 9.38, -.64), V(0, 1, 0), { tohum: 45 + s }); } mahyaDiz(Y, T, V(xo, 9.38, -3.75), V(xo, 9.38, -.6), V(0, 1, 0), { tohum: 48 }); }

// ---------- soldaki ek: teras, sundurma, merdiven ----------
function teras(e, Y, S) { const D = kSac(0x33302e), B = M.betonM(0xc9c6bd), T0 = 3.1, SAH = 3.8;
  // evin yanındaki dar bölüm: üstte ve altta küçük pencere, sahanlığa açılan kapı
  e.yer(0, 0, ZD, 0, () => { duvar(Y, S, -2.4, -.5, 0, 3.65, .2, [[-1.72, 2.1, -1.02, 2.52]], { renk: TEAL }); e.oge(P(-1.37, .7, .42, 0, { sv: 0, kn: 1, dog: KAHVE }), 2.1, false, 1); }); e.yer(0, 0, ZD + .06, 0, () => { duvar(Y, S, -2.42, -.5, 3.65, 5.74, .2, [[-1.9, 4.98, -1.12, 5.55]], { renk: 0x8fa5b1 }); e.oge(P(-1.51, .78, .57, 0, { sv: 0, kn: 1, dog: KAHVE }), 4.98, false, 1); Y.kutu(S, -1.98, 4.9, -.02, -1.04, 4.97, .05, { pah: .008, renk: BEYAZ }); });
  e.yer(-2.4, 0, 0, -Math.PI / 2, () => { duvar(Y, S, 0, 0, 0, 0, .2, [[1.85, SAH + .02, 2.75, SAH + 1.95]], { sekil: [[-.2, 0], [ZD, 0], [ZD + .06, 5.82], [1, 6.4], [-.2, 6.4]], renk: 0x9aadb8 }); e.oge(KP(2.3, .9, 1.93, { bas: 0, sun: 0, sv: 0, renk: 0x4b3a32 }), SAH, true, 1); });
  // teras döşemesi, ayakları
  Y.kutu(B, -6.95, T0 - .18, -.15, -4.1, T0, 4.08, { pah: .015 }); for (const x of [-6.8, -4.28]) for (const z of [.05, 3.85]) Y.kutu(B, x - .13, -.1, z - .13, x + .13, T0 - .17, z + .13, { pah: .012 }); Y.kutu(B, -4.1, T0 - .18, -.15, -2.4, T0, 1.9, { pah: .012 });
  // sahanlık ve terastan ona çıkan dört basamak; altı dolu, küçük havalandırma penceresi
  for (let i = 0; i < 4; i++) Y.kutu(B, -4.1 + i * .27, 2.9, 1.9, -3.0, T0 + (i + 1) * .175, ZD - .04, { pah: .01 }); Y.kutu(B, -3.03, SAH - .16, 1.9, -2.38, SAH, ZD - .02, { pah: .01 }); Y.kutu(S, -4.1, -.1, 1.95, -2.38, 3.0, ZD - .08, { pah: .01, renk: 0xcfd0ca }); Y.kutu(M.karanlik(), -3.35, 2.2, ZD - .1, -2.9, 2.62, ZD - .072, { pah: 0 }); cerceve(Y, B, -3.4, 2.15, -2.85, 2.67, .05, ZD - .1, ZD - .055, { pah: .004 });
  // terastan avluya inen merdiven, ek duvarın önünde
  const n = 17, tr = .25, rh = T0 / n; for (let i = 0; i < n; i++) { const x = -4.1 + i * tr, y = T0 - (i + 1) * rh; if (y > .02) Y.kutu(B, x, Math.max(-.08, y - .32), ZD + .12, x + tr + .02, y, ZD + 1, { pah: .012 }); } Y.cubuk(B, V(-4.05, T0 - .34, ZD + .56), V(-.1, .02, ZD + .56), .8, .16, { yan: V(0, 0, 1) });
  const xs = -4.1 + n * tr; rayli(Y, [[-6.88, T0, .0], [-6.88, T0, 4.0], [-4.12, T0, 4.0], [-4.05, T0 - .04, ZD + .94], [xs - .3, .16, ZD + .94]]); rayli(Y, [[-4.08, T0 + .1, ZD - .1], [-3.05, SAH, ZD - .1], [-2.46, SAH, ZD - .1]], .9, .6);
  // sundurma: kahverengi shingle, eve yakın parçası koyu yeşil-gri; arkasında açık renk sac
  const ye = 5.6, eg = .3; singil(Y, 0x744a3e, 0, 4.0, ye, eg, [[-7.0, 4.0], [-2.3, 4.0], [-2.75, 1.0], [-5.6, 1.0]]); singil(Y, 0x4c554f, 0, 4.0, ye, eg, [[-2.3, 4.0], [-.52, 4.0], [-.52, 1.0], [-2.75, 1.0]]); singil(Y, 0x6d453a, -Math.PI / 2, 7.0, ye, .9 / 1.4, [[-7.0, 4.0], [-5.6, 1.0], [-5.6, -.15], [-7.0, -.15]]);
  olukluSac(Y, M.metalM(0xd9d8d0, { puruz: .5 }), -5.7, -.53, 1.12, 6.53, -.18, 6.74); const F = kSac(0x8a4734); Y.cubuk(F, V(-7.02, ye - .05, 4.02), V(-.52, ye - .05, 4.02), .13, .03, { yan: V(0, 1, 0) }); Y.cubuk(F, V(-7.02, ye - .05, 4.02), V(-7.02, ye - .05, -.15), .13, .03, { yan: V(0, 1, 0) }); Y.cubuk(F, V(-7.0, ye + .03, 4.0), V(-5.6, 6.53, 1.0), .12, .03, { yan: V(1, 0, 0) });
  e.oluklar([[-7.0, 4.1, -.55, 4.1]], ye - .05, SAC, [], 0); Y.boru(M.plastik(0xb9a48e, .5), [V(-.7, ye - .1, 4.1), V(-.7, ye - .24, 3.8), V(-.62, ye - .4, ZD + .12)], .035, { seg: 8, don: .06 });
  for (const x of [-6.8, -5.45, -4.2]) { Y.kutu(D, x - .045, T0, 3.8, x + .045, ye + .02, 3.89, { pah: .006 }); Y.kutu(D, x - .045, T0, .2, x + .045, x < -6 ? ye + .05 : 6.45, .29, { pah: .006 }); } for (const z of [3.845, .245]) for (const y of [4.75, ye - .06]) Y.kutu(D, -6.8, y - .03, z - .025, -4.2, y + .03, z + .025, { pah: .004 }); for (const y of [4.75, ye - .06]) Y.kutu(D, -6.825, y - .03, .245, -6.775, y + .03, 3.845, { pah: .004 }); Y.kutu(D, -4.2, ye - .09, 3.82, -.52, ye - .03, 3.87, { pah: .004 });
  Y.engel(-6.95, -.15, -2.4, ZD); Y.engel(-4.1, ZD, -.1, ZD + 1); }

// ---------- avlu betonu ----------
export function alan({ AVLU }) { const q = yerel(X0, Z0, BAK), I = YOL.izmit, n = (s, d = -9.0) => I.nokta(s, d).slice(0, 2); AVLU.push({ P: [n(778.2), n(774), n(770), n(766), q(8.4, 8), q(6.6, 1), q(5.4, -.5), q(-7.2, -.3), q(-7.2, 4.0), q(-5.4, 4.3), q(-5.6, 11.8)], tur: 'beton' }); }

// ---------- caddedeki duvar, kahve kapı ve kahve sürgülü kapı (yerleri eskisi gibi, yola paralel) ----------
/** kabartma kare desenli sac: her kare alçak bir piramit */
function kabartma(Y, m, x0, x1, y0, y1, z, k = .125) { const nx = Math.round((x1 - x0) / k), ny = Math.round((y1 - y0) / k), a = (x1 - x0) / nx, b = (y1 - y0) / ny, p = []; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const X = x0 + i * a, U = y0 + j * b, A = [X, U, z], B = [X + a, U, z], C = [X + a, U + b, z], D = [X, U + b, z], T = [X + a / 2, U + b / 2, z + .02]; for (const [q, r] of [[A, B], [B, C], [C, D], [D, A]]) p.push(...q, ...r, ...T); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); Y.geo(m, g); }
export function cevre(bl) { const I = YOL.izmit, n = (s, d) => I.nokta(s, d).slice(0, 2), W = SVT(), RW = 0xb0b8bd, TS = M.tasM('moloz'), RT = 0xd8c6ae, hr = () => HB();
  { const A = n(777.85, -9.14), B = n(770.4, -9.14), L = Math.hypot(B[0] - A[0], B[1] - A[1]), Y = bl(207, 65); Y.it(A[0], 0, A[1], yon(B[0] - A[0], B[1] - A[1]), () => { const k0 = L - 1.24, k1 = L - .34, h = 2.2, tas = (a, b, u = .95) => Y.kutu(TS, a, -.12, .1, b, u, .165, { pah: .012, renk: RT });
      Y.kutu(W, 0, -.15, -.1, k0, h, .1, { pah: .01, renk: RW }); Y.kutu(W, k0, 2.0, -.1, k1, h, .1, { pah: .01, renk: RW }); Y.kutu(W, k1, -.15, -.1, L + .16, h, .1, { pah: .01, renk: RW }); Y.kutu(hr(), -.04, h, -.17, L + .22, h + .1, .17, { pah: .015, renk: 0xd0cfc8 }); tas(0, k0); tas(k1, L + .16);
      for (const [a, b] of [[0, .4], [2.75, 3.15], [k0 - .32, k0 - .02], [k1 + .02, L + .16]]) { Y.kutu(W, a, .95, .09, b, h, .15, { pah: .01, renk: 0xb7bec2 }); Y.kutu(TS, a, -.12, .1, b, .95, .195, { pah: .012, renk: RT }); }
      const K = kSac(0x693a30); cerceve(Y, K, k0, .02, k1, 2.0, .06, -.08, .09, { pah: .006 }); Y.kutu(K, k0 + .05, .06, .0, k1 - .05, 1.95, .04, { pah: .004 }); Y.kutu(K, k0 + .06, 1.36, .04, k1 - .06, 1.41, .062, { pah: .004 }); for (let i = 1; i < 5; i++) { const x = k0 + .06 + (k1 - k0 - .12) * i / 5; Y.kutu(K, x - .012, .1, .04, x + .012, 1.36, .056, { pah: .003 }); } Y.kutu(celik(), k0 + .1, .98, .04, k0 + .15, 1.12, .1, { pah: .008 }); Y.boru(celik(), [V(k0 + .125, 1.07, .08), V(k0 + .125, 1.07, .13), V(k0 + .24, 1.07, .13)], .01, { seg: 7, don: .02 });
      Y.engel(0, -.12, L + .16, .18); }); }
  { const s0 = I.sYak(198.4, 77), A = n(s0 - .1, -9.4), B = n(s0 - 4.6, -9.4), L = Math.hypot(B[0] - A[0], B[1] - A[1]), Y = bl(...A); Y.it(A[0], 0, A[1], yon(B[0] - A[0], B[1] - A[1]), () => { const K = kSac(0x74392f), h = 1.9; Y.kutu(W, -.42, -.15, -.12, -.06, 1.58, .16, { pah: .012, renk: RW }); Y.kutu(TS, -.44, -.12, .16, -.05, .95, .22, { pah: .012, renk: RT }); Y.kutu(hr(), -.46, 1.58, -.16, -.03, 1.65, .2, { pah: .012 });
      const pn = (a, b, z) => { cerceve(Y, K, a, .1, b, h, .055, z - .03, z + .03, { pah: .005 }); Y.kutu(K, a + .04, .13, z - .012, b - .04, h - .04, z, { pah: 0 }); kabartma(Y, K, a + .055, b - .055, .155, h - .055, z); }; pn(0, 1.12, 0); pn(1.14, 3.0, .05); pn(3.04, L, 0); Y.kutu(K, -.02, .02, -.06, L, .07, .1, { pah: .006 }); for (const x of [3.02, L + .04]) Y.kutu(K, x - .04, -.1, -.12, x + .04, h + .06, -.04, { pah: .006 }); for (const x of [1.35, 2.8]) Y.it(x, .08, .05, 0, () => { const g = new THREE.CylinderGeometry(.045, .045, .03, 14); g.rotateX(Math.PI / 2); Y.geo(celik(), g); }); Y.kutu(celik(), 1.2, 1.0, .08, 1.24, 1.2, .12, { pah: .008 });
      // park yasağı levhası
      Y.kutu(M.plastik(0xf1f0ec, .5), 1.72, 1.12, .07, 2.02, 1.55, .078, { pah: .003 }); const g = new THREE.TorusGeometry(.105, .017, 6, 24); g.translate(1.87, 1.38, .08); Y.geo(M.plastik(0xc3222c, .5), g); Y.cubuk(M.plastik(0xc3222c, .5), V(1.8, 1.45, .082), V(1.94, 1.31, .082), .022, .008, { pah: 0 }); Y.kutu(M.plastik(0xc3222c, .5), 1.75, 1.16, .078, 1.99, 1.21, .081, { pah: 0 });
      Y.engel(-.44, -.12, L + .05, .2); }); } }
