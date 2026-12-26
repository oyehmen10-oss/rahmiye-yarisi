// Süleymaniye Caddesi evleri. Yerel eksen: +z sokağa, +x sokaktan bakınca sağa, y yukarı.
import * as THREE from 'three';
import * as M from './malzeme.js';
import { V, Yapi, rastgele, pahli, beyaz } from './geo.js';
const TAH = await (await fetch('/doku/tahta.json')).json();
export const yon = (dx, dz) => Math.atan2(-dz, dx); // yerel x eksenini dünya (dx,dz) yönüne çeviren dönüş

// ---------- ortak parçalar ----------
export const kiremitler = new Map(); // tür → {M:[], R:[], S:[] (mahya)}
export const evAd = { ad: '' }; const kt = (ad) => { const k = evAd.ad + '|' + ad; if (!kiremitler.has(k)) kiremitler.set(k, { tur: ad, M: [], R: [], MM: [], MR: [], Yu: new Yapi() }); return kiremitler.get(k); }; // evAd: her evin çatısı ayrı küme, uzaktaysa düz desenli hali çizilir
/** kiremit gövdesi: enine dalgalı, alt ucu et kalınlıklı. x: 0..en, y: 0..boy, z: yükseklik */
export function kiremitGeo(en = .235, boy = .43, n = 12) {
  const pr = []; for (let i = 0; i <= n; i++) { const t = i / n; const x = t * (en + .018); let z; if (t < .56) z = .008 + .044 * Math.sin(Math.PI * (t / .56)) ** .8; else { const q = (t - .56) / .44; z = .008 + .006 * Math.cos(q * Math.PI * 2) + (q > .85 ? (q - .85) * .11 : 0); } pr.push([x, z]); }
  const p = [], N = []; const quad = (a, b, c, d) => { for (const t of [a, b, c, a, c, d]) p.push(...t); }; const e = .016;
  const ust = (i, y, k) => [pr[i][0], y, pr[i][1] + k];
  for (let i = 0; i < n; i++) { quad(ust(i, 0, .020), ust(i + 1, 0, .020), ust(i + 1, boy, 0), ust(i, boy, 0)); quad(ust(i, 0, .020 - e), ust(i + 1, 0, .020 - e), ust(i + 1, 0, .020), ust(i, 0, .020)); }
  quad(ust(0, boy, 0), ust(0, boy, -e), ust(0, 0, .02 - e), ust(0, 0, .02)); quad(ust(n, 0, .02), ust(n, 0, .02 - e), ust(n, boy, -e), ust(n, boy, 0));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals();
  // üst yüzeyde yumuşak normal
  const P = g.attributes.position, No = g.attributes.normal; for (let i = 0; i < n; i++) { const b = i * 12; const nr = (k) => { const a = pr[Math.max(0, k - 1)], c = pr[Math.min(n, k + 1)]; const v = new THREE.Vector3(-(c[1] - a[1]), .02 / boy, c[0] - a[0]).normalize(); return v; }; const A = nr(i), B = nr(i + 1); [A, B, B, A, B, A].forEach((v, j) => No.setXYZ(b + j, v.x, v.y, v.z)); }
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(P.count * 2).map((_, i) => (i % 2 ? P.getY(i >> 1) : P.getX(i >> 1))), 2)); return beyaz(g);
}
/** mahya: uca doğru genişleyen yarım boru, y boyunca */
export function mahyaGeo(r = .105, boy = .42) { const p = [], nn = []; const n = 10; const nk = (i, y, k) => { const a = Math.PI * (i / n), R = (y ? r * .86 : r) + k; return [Math.cos(a) * R, y * boy, Math.sin(a) * R * .82 + (y ? 0 : .012)]; }; const q = (a, b, c, d, N) => { [a, b, c, a, c, d].forEach((t) => p.push(...t)); [N[0], N[1], N[2], N[0], N[2], N[3]].forEach((t) => nn.push(...t)); };
  for (let i = 0; i < n; i++) { const w = (k) => { const a = Math.PI * k / n; return [Math.cos(a), 0, Math.sin(a)]; }; q(nk(i, 0, 0), nk(i, 1, 0), nk(i + 1, 1, 0), nk(i + 1, 0, 0), [w(i), w(i), w(i + 1), w(i + 1)].map((t) => t)); q(nk(i, 0, -.014), nk(i, 0, 0), nk(i + 1, 0, 0), nk(i + 1, 0, -.014), Array(4).fill([0, -1, 0])); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2));
  // yüzey yönü dışa bakmıyorsa çevir
  const P = g.attributes.position, N = g.attributes.normal; for (let i = 0; i < P.count; i += 3) { const a = V().fromBufferAttribute(P, i), b = V().fromBufferAttribute(P, i + 1), c = V().fromBufferAttribute(P, i + 2); const f = b.clone().sub(a).cross(c.clone().sub(a)); if (f.dot(V().fromBufferAttribute(N, i)) < 0) { P.setXYZ(i + 1, c.x, c.y, c.z); P.setXYZ(i + 2, b.x, b.y, b.z); const nb = V().fromBufferAttribute(N, i + 1), nc = V().fromBufferAttribute(N, i + 2); N.setXYZ(i + 1, nc.x, nc.y, nc.z); N.setXYZ(i + 2, nb.x, nb.y, nb.z); } } return beyaz(g);
}
const rnk = new THREE.Color(), hs = {};
function ton(r, renkler, dag) { const a = new THREE.Color(r.sec(renkler)); a.getHSL(hs); return a.setHSL(hs.h + r.n(.008), Math.min(1, hs.s * (1 + r.n(.12))), Math.min(1, hs.l * (1 + r.n(dag)))).clone(); }
/** eğik düzleme kiremit diz. m: düzlemin yerel matrisi (x: saçak boyunca, y: yukarı, z: dışa) */
export function kiremitDiz(Y, tur, m, en, boy, o = {}) {
  const k = kt(tur.ad), r = rastgele(o.tohum || 1); const gu = .235, ad = .355; const B = Y.M.clone().multiply(m); const ns = Math.ceil((boy + (o.sac ?? .06)) / ad), nu = Math.round(en / gu); const ol = en / (nu * gu); const T = new THREE.Matrix4(), E = new THREE.Euler();
  for (let s = 0; s < ns; s++) { const kay = r.n(.012); for (let u = 0; u < nu; u++) { const x = u * gu * ol, y = s * ad - (o.sac ?? .06); if (o.sec && !o.sec(x + gu / 2, y + ad / 2)) continue; const boyK = Math.min(1, (boy - y + .02) / .43);
    T.makeRotationFromEuler(E.set(-.028 + r.n(.008), r.n(.012), r.n(.012 * (tur.bozuk || 1)))); T.scale(V(ol, boyK, 1)); T.setPosition(x + r.n(.002), y + kay * .3 + r.n(.006 * (tur.bozuk || 1)), .032 + r.n(.003 * (tur.bozuk || 1))); k.M.push(B.clone().multiply(T)); k.R.push(ton(r, tur.renk, tur.dag)); } }
  k.Yu.M = B; const UM = M.kiremitUzakM(tur); const yuz = (P) => { const g = new THREE.ShapeGeometry(new THREE.Shape(P.map((p) => new THREE.Vector2(p[0], p[1])))); g.translate(0, 0, .05); k.Yu.geo(UM, g, { uv: 'koru' }); }; if (o.sekil) yuz(o.sekil); else if (!o.sec) yuz([[0, -.06], [en, -.06], [en, boy], [0, boy]]); else for (let s = 0; s * .71 < boy; s++) for (let u = 0; u < nu; u += 2) { const x = u * gu * ol, y = s * .71; if (o.sec(x + gu, y + .35)) yuz([[x, y], [Math.min(en, x + 2 * gu * ol), y], [Math.min(en, x + 2 * gu * ol), Math.min(boy, y + .71)], [x, Math.min(boy, y + .71)]]); }
}
export function mahyaDiz(Y, tur, a, b, yukari, o = {}) { const k = kt(tur.ad), r = rastgele(o.tohum || 9); const d = V().subVectors(b, a), L = d.length(); d.normalize(); const z = yukari.clone().addScaledVector(d, -yukari.dot(d)).normalize(), x = V().crossVectors(d, z); const n = Math.ceil(L / .355); const B = new THREE.Matrix4().makeBasis(x, d, z); const T = new THREE.Matrix4(), S = new THREE.Matrix4();
  for (let i = 0; i < n; i++) { const p = a.clone().addScaledVector(d, i * L / n); T.copy(B).setPosition(p); S.makeRotationFromEuler(new THREE.Euler(-.03, r.n(.03), r.n(.02) * (tur.bozuk || 1))); const q = o.olcek || 1; k.MM.push(Y.M.clone().multiply(T).multiply(S).scale(V(q, 1, q))); k.MR.push(ton(r, tur.renk, tur.dag)); } }
export const KRM = { yeni: { ad: 'yeni', renk: [0x9c6148, 0x935a43, 0xa36a50, 0x8a523d], dag: .06, yosun: .30, bozuk: 1 }, eski: { ad: 'eski', renk: [0x7d4a38, 0x8b5440, 0x6e4336, 0x96604a, 0x845040], dag: .16, yosun: .62, bozuk: 2.2 }, kizil: { ad: 'kizil', renk: [0x9c4631, 0x93402d, 0xa5503a], dag: .08, yosun: .22, bozuk: .8 } };

export function duvar(Y, mat, x0, x1, y0, y1, kal, delik = [], o = {}) { Y.it(0, 0, -kal, 0, () => Y.levha(mat, o.sekil || [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], kal, delik, o)); }
/** pencere: duvar yüzü z=0, delik önceden açılmış olmalı */
/** kapı ve pencere yerleri: evin içi kurulurken buradan okunur. Konum dünyada, y alt kenar */
export const ACIKLIK = []; const _p = V(), _n = V();
export const acikYaz = (Y, t, p, ek) => { const m = Y.M; _p.set(p.x, p.y, p.z ?? 0).applyMatrix4(m); _n.set(0, 0, 1).transformDirection(m); ACIKLIK.push({ t, x: _p.x, y: _p.y, z: _p.z, nx: _n.x, nz: _n.z, w: p.w, h: p.h, ...ek }); };
export function pencere(Y, p) { acikYaz(Y, 'p', { ...p, z: 0 }, { kanat: p.kanat ?? 2, v: p.perde === null ? 1 : 0 });
  const { x, y, w, h, dog, kanat = 2, z = -.085, pr = .058 } = p; const x0 = x - w / 2, x1 = x + w / 2, y1 = y + h; const d = .062;
  // kasa
  Y.kutu(dog, x0, y, z - d, x0 + pr, y1, z, { pah: .005 }); Y.kutu(dog, x1 - pr, y, z - d, x1, y1, z, { pah: .005 }); Y.kutu(dog, x0 + pr, y1 - pr, z - d, x1 - pr, y1, z, { pah: .005 }); Y.kutu(dog, x0 + pr, y, z - d, x1 - pr, y + pr, z, { pah: .005 });
  const iw = (w - 2 * pr), kw = iw / kanat; const kp = p.kp || .044;
  const DIS_ = dog; for (let i = 0; i < kanat; i++) { const a = x0 + pr + i * kw + .003, b = a + kw - .006, c = y + pr + .003, e = y1 - pr - .003, zz = z - .010 + (i % 2) * .006; const kpi = p.kapiK === i, dog = kpi ? M.kan(DIS_) : DIS_; if (kpi) acikYaz(Y, 's', { x: (a + b) / 2, y: c, w: b - a, h: e - c, z: 0 }, { zz, kp, dog: DIS_ });
    Y.kutu(dog, a, c, zz - .05, a + kp, e, zz, { pah: .008 }); Y.kutu(dog, b - kp, c, zz - .05, b, e, zz, { pah: .008 }); Y.kutu(dog, a + kp, e - kp, zz - .05, b - kp, e, zz, { pah: .008 }); Y.kutu(dog, a + kp, c, zz - .05, b - kp, c + kp, zz, { pah: .008 });
    Y.dort(kpi ? M.kan(M.cam()) : M.cam(), V(a + kp - .004, c + kp - .004, zz - .022), V(b - kp + .004, c + kp - .004, zz - .022), V(b - kp + .004, e - kp + .004, zz - .022), V(a + kp - .004, e - kp + .004, zz - .022));
    if (p.kol !== false && i === (kanat > 1 ? 0 : 0)) { const kx = b - kp / 2; Y.kutu(M.dograma(0xd9d9d6, .3), kx - .012, (c + e) / 2 - .035, zz, kx + .012, (c + e) / 2 + .035, zz + .012, { pah: .003 }); Y.kutu(M.dograma(0xd9d9d6, .3), kx - .008, (c + e) / 2 - .1, zz + .012, kx + .008, (c + e) / 2 + .012, zz + .028, { pah: .004 }); } }
  // içerisi: karanlık oda ve tül perde
  const K = M.karanlik(), zi = z - .85; Y.dort(K, V(x0 - .2, y - .2, zi), V(x1 + .2, y - .2, zi), V(x1 + .2, y1 + .2, zi), V(x0 - .2, y1 + .2, zi)); Y.dort(K, V(x0 - .2, y - .2, zi), V(x0 - .2, y1 + .2, zi), V(x0 - .2, y1 + .2, z - .1), V(x0 - .2, y - .2, z - .1)); Y.dort(K, V(x1 + .2, y - .2, z - .1), V(x1 + .2, y1 + .2, z - .1), V(x1 + .2, y1 + .2, zi), V(x1 + .2, y - .2, zi));
  if (p.perde) { const r = rastgele(Math.round(x * 100 + y * 31 + w * 7)); const par = p.perde === true ? [[0, .46], [.54, 1]] : p.perde; for (const [a, b] of par) { const n = Math.max(6, Math.round((b - a) * w / .028)); let on = null; for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; const q = [x0 + t * w, z - .17 + .022 * Math.sin(i * 1.25 + r.n(.5)) + r.n(.006)]; if (on) { const A = V(on[0], y + .01, on[1]), B = V(q[0], y + .01, q[1]); Y.dort(M.perdeM(), A, B, V(q[0], y1 - .03, q[1]), V(on[0], y1 - .03, on[1]), { renk: i % 2 ? 0xf6f3ea : 0xdedad0 }); } on = q; } } }
  // söve
  if (p.sove) { const g = p.soveG ?? .12, k = p.soveK ?? .015, s = p.sove; const o = { pah: Math.min(.012, k * .5) }; Y.kutu(s, x0 - g, y - (p.altSove === false ? 0 : g), -.02, x0, y1 + g, k, o); Y.kutu(s, x1, y - (p.altSove === false ? 0 : g), -.02, x1 + g, y1 + g, k, o); Y.kutu(s, x0, y1, -.02, x1, y1 + g, k, o); if (p.altSove !== false) Y.kutu(s, x0, y - g, -.02, x1, y, k, o);
    if (p.dis) { const nb = .055; const yer = (L, f) => { const n = Math.floor(L / (nb * 2)); for (let i = 0; i < n; i++) f((i + .5) * L / n); }; yer(w + g, (t) => { for (const yy of [y1 + g * .30, y - g * .72]) Y.kutu(s, x0 - g / 2 + t - nb / 2, yy, k - .004, x0 - g / 2 + t + nb / 2, yy + g * .42, k + .022, { pah: .006 }); }); yer(h, (t) => { for (const xx of [x0 - g * .72, x1 + g * .30]) Y.kutu(s, xx, y + t - nb / 2, k - .004, xx + g * .42, y + t + nb / 2, k + .022, { pah: .006 }); }); } }
  if (p.denizlik) { const g = (p.sove ? (p.soveG ?? .12) : .04) + .03; Y.kutu(p.denizlik, x0 - g, y - .035, z - .01, x1 + g, y, .055, { pah: .006 }); }
  if (p.parmaklik) { const s = p.parmaklik, zp = .035; const n = Math.round(w / .125); for (let i = 0; i <= n; i++) Y.kutu(s, x0 + i * w / n - .006, y - .03, zp - .006, x0 + i * w / n + .006, y1 + .03, zp + .006, { pah: .001 }); for (const t of [.08, .5, .92]) Y.kutu(s, x0 - .04, y + h * t - .008, zp - .016, x1 + .04, y + h * t + .008, zp - .006, { pah: .001 }); for (const xx of [x0 - .03, x1 + .03]) for (const t of [.08, .92]) Y.kutu(s, xx - .008, y + h * t - .008, -.02, xx + .008, y + h * t + .008, zp - .006, { pah: .001 }); }
}
export function kapi(Y, p) { const { x, y, w, h, mat, z = -.07, pr = .06 } = p; const x0 = x - w / 2, x1 = x + w / 2; Y.kutu(p.kasa || mat, x0, y, z - .07, x0 + pr, y + h, z, { pah: .005 }); Y.kutu(p.kasa || mat, x1 - pr, y, z - .07, x1, y + h, z, { pah: .005 }); Y.kutu(p.kasa || mat, x0 + pr, y + h - pr, z - .07, x1 - pr, y + h, z, { pah: .005 });
  acikYaz(Y, 'k', { ...p, z: 0 }, { p }); kapiKanat(Y, p, M.kan);
  if (p.sove) { const g = p.soveG ?? .12, k = p.soveK ?? .015; Y.kutu(p.sove, x0 - g, y, -.02, x0, y + h + g, k); Y.kutu(p.sove, x1, y, -.02, x1 + g, y + h + g, k); Y.kutu(p.sove, x0, y + h, -.02, x1, y + h + g, k); } }
/** yalnız kanat (kol dahil); f: malzemeyi saklanabilir yapar */
export function kapiKanat(Y, p, f_ = null) { const f = f_ || ((m) => m); const { x, y, w, h, z = -.07, pr = .06 } = p, mat = f(p.mat); const x0 = x - w / 2, x1 = x + w / 2;
  const a = x0 + pr + .004, b = x1 - pr - .004; Y.kutu(mat, a, y + .012, z - .055, b, y + h - pr - .004, z - .015, { pah: .004 }); const pay = .10, W = b - a; const pan = p.camli ? [[.10, .42], [.50, .95]] : [[.07, .30], [.36, .62], [.68, .93]]; pan.forEach(([t0, t1], i) => { const q0 = y + h * t0, q1 = y + h * t1; if (p.camli && i === 1) { if (f_) Y.kutu(M.karanlik(), a + pay, q0, z - .016, b - pay, q1, z - .013, { pah: 0 }); Y.dort(f(M.cam()), V(a + pay, q0, z - .012), V(b - pay, q0, z - .012), V(b - pay, q1, z - .012), V(a + pay, q1, z - .012)); cerceve(Y, mat, a + pay - .02, q0 - .02, b - pay + .02, q1 + .02, .03, z - .016, z - .002); } else { cerceve(Y, mat, a + pay, q0, b - pay, q1, .022, z - .016, z - .006); Y.kutu(mat, a + pay + .055, q0 + .055, z - .016, b - pay - .055, q1 - .055, z - .008, { pah: .006 }); } });
  const kx = b - .055, ky = y + h * .47; Y.kutu(f(M.dograma(0xb9b4a4, .28)), kx - .02, ky - .11, z - .016, kx + .02, ky + .11, z - .006, { pah: .004 }); Y.boru(f(M.dograma(0xb9b4a4, .28)), [V(kx, ky + .04, z - .01), V(kx, ky + .04, z + .045), V(kx - .11, ky + .04, z + .045)], .009, { don: .02 }); }
export function cerceve(Y, m, x0, y0, x1, y1, g, z0, z1, o = {}) { Y.kutu(m, x0, y0, z0, x0 + g, y1, z1, o); Y.kutu(m, x1 - g, y0, z0, x1, y1, z1, o); Y.kutu(m, x0 + g, y1 - g, z0, x1 - g, y1, z1, o); Y.kutu(m, x0 + g, y0, z0, x1 - g, y0 + g, z1, o); }
/** yarım yuvarlak oluk + askıları, a→b */
export function oluk(Y, mat, a, b, r = .065) { const d = V().subVectors(b, a), L = d.length(); d.normalize(); const y = V(0, 1, 0), x = V().crossVectors(y, d); const g = new THREE.CylinderGeometry(r, r, L, 14, 1, true, Math.PI, Math.PI); const g2 = new THREE.CylinderGeometry(r * .93, r * .93, L, 14, 1, true, Math.PI, Math.PI); { const i = g2.index.array; for (let k = 0; k < i.length; k += 3) { const t = i[k]; i[k] = i[k + 1]; i[k + 1] = t; } const n = g2.attributes.normal; for (let k = 0; k < n.count; k++) n.setXYZ(k, -n.getX(k), -n.getY(k), -n.getZ(k)); }
  const m = new THREE.Matrix4().makeBasis(y.clone().negate(), d, x.clone()).setPosition((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); // yarım silindirin açık yanı yukarı
  const donus = new THREE.Matrix4().makeRotationY(Math.PI / 2); Y.matris(m.multiply(donus), () => { Y.geo(mat, g); Y.geo(mat, g2); });
  for (const s of [-1, 1]) Y.cubuk(mat, a.clone().addScaledVector(x, s * r * .97), b.clone().addScaledVector(x, s * r * .97), .012, .012, { pah: .003 });
  const n = Math.round(L / .8); for (let i = 0; i <= n; i++) { const p = a.clone().addScaledVector(d, .1 + (L - .2) * i / n); const e = []; for (let k = 0; k <= 8; k++) { const t = Math.PI * k / 8; e.push(p.clone().addScaledVector(x, Math.cos(t) * (r + .004)).addScaledVector(y, -Math.sin(t) * (r + .004))); } Y.boru(mat, e, .005, { egri: 1, seg: 5, n: 10 }); } }
export function boruInis(Y, mat, P, r = .042, kelepce = 1.4) { Y.boru(mat, P, r, { seg: 14 }); const a = P[P.length - 2], b = P[P.length - 1]; const L = a.distanceTo(b); for (let t = .4; t < L - .2; t += kelepce) { const p = a.clone().lerp(b, t / L); Y.silindir(mat, p.x, p.y - .015, p.z, r + .006, r + .006, .03, 14); } }
/** beşik çatı: tepe z boyunca. Y yerel, tepe x = mx */
export function besikCati(Y, tur, { mx, yari, yariSol, ey, tepe, z0, z1, ah, tohum = 3, kal = .10 }) {
  const sl = yariSol ?? yari; const Lz = z0 - z1; const t = tur;
  const yuz = (s, hw) => { const a = Math.atan2(tepe - ey, hw), L = Math.hypot(tepe - ey, hw); const S = V(-s * Math.cos(a), Math.sin(a), 0), N = V(s * Math.sin(a), Math.cos(a), 0), U = V().crossVectors(S, N); const o = V(mx + s * hw, ey, s > 0 ? z0 : z1); const m = new THREE.Matrix4().makeBasis(U, S, N).setPosition(o);
    kiremitDiz(Y, t, m, Lz, L - .02, { tohum: tohum + s }); Y.matris(m, () => { Y.kutu(ah, .01, 0, -kal, Lz - .01, L - .01, 0, { pah: .004, cev: 1 }); }); return m; };
  const A = yuz(1, yari), B = yuz(-1, sl); mahyaDiz(Y, t, V(mx, tepe + .035, z0 + .03), V(mx, tepe + .035, z1), V(0, 1, 0), { tohum: tohum + 5 }); return [A, B];
}

// =============== No 7: bordo-mavi ev ===============
export function ev7(Y) {
  const r = rastgele(77); const BR = M.sivaM(0x8f3047, { kaba: .9, kir: { boy: .5, guc: .5, akis: .2 } }), MV = M.boyaliBeton(0x2b83cc, { asinma: { oran: .05, dipte: .1, alt: 0x8d8478 }, kir: { guc: .2 } }), BY = M.dograma(0xeceae4), TR = M.sivaM(0xb9402f, { kaba: .9 }), SA = M.sivaM(0xe6e3da, { kaba: .4, kir: { yer: -9, guc: 0, akis: .3 } });
  const X = 5.3, zf = -.85, zb = -18.6, H = 3.3, k = .22; const V0 = -2.0, V1 = 2.25, dv = -3.05, ze = .45;
  // ön duvar parçaları
  Y.it(0, 0, zf, 0, () => { acikYaz(Y, 'l', { x: (V0 + V1) / 2, y: ze, w: V1 - V0, h: 2.45 }, { der: zf - dv });
    duvar(Y, BR, -X, V0, 0, H, k, [[-4.45, 1.35, -3.25, 2.65]]); pencere(Y, { x: -3.85, y: 1.35, w: 1.2, h: 1.3, dog: BY, kanat: 2, sove: MV, soveG: .13, denizlik: SA, perde: true });
    duvar(Y, BR, V1, X, 0, H, k, [[2.72, 1.3, 4.22, 2.68]]); pencere(Y, { x: 3.47, y: 1.3, w: 1.5, h: 1.38, dog: BY, kanat: 3, sove: MV, soveG: .14, denizlik: SA, perde: [[.02, .34], [.36, .66], [.7, .98]] });
    // veranda korkuluğu: bordo kaide + tuğla + denizlik; sağda basamak boşluğu
    const TG = M.tuglaM(); Y.kutu(BR, V0, 0, -k, V1, ze, 0, { pah: .004 }); Y.kutu(TG, V0, ze, -.17, 1.15, 1.22, -.01, { pah: .003 }); Y.kutu(SA, V0, 1.22, -.20, 1.19, 1.27, .02, { pah: .008 }); Y.kutu(BR, 1.15, ze, -.19, 1.33, 2.9, -.01, { pah: .01 }); // direk
    Y.kutu(M.betonM(), 1.33, 0, 0, V1, .15, .62, { pah: .012 }); Y.kutu(M.betonM(), 1.33, .15, 0, V1, .30, .32, { pah: .012 });
    Y.kutu(BR, V0, 2.9, -.2, V1, H, 0, { pah: .004 }); // kiriş
  });
  // veranda içi: zemin, yan duvarlar, arka duvar, kapı-pencere
  Y.kutu(M.betonM(0xd8d0c4), V0, ze - .1, dv, V1, ze, zf - .02, { pah: .004 });
  Y.kutu(BR, V0 - k, ze, dv, V0, H, zf - k, { pah: 0 }); Y.kutu(BR, V1, ze, dv, V1 + k, H, zf - k, { pah: 0 });
  Y.it(0, 0, dv, 0, () => { duvar(Y, BR, V0, V1, ze, H, k, [[-1.55, 1.35, -.05, 2.65], [.75, ze, 1.65, 2.6]]); pencere(Y, { x: -.8, y: 1.35, w: 1.5, h: 1.3, dog: BY, kanat: 2, sove: MV, denizlik: SA, perde: true }); kapi(Y, { x: 1.2, y: ze, w: .9, h: 2.15, mat: M.ahsapBoya(0xd9d4c8), sove: MV, camli: true }); });
  // yan ve arka duvarlar
  Y.it(X, 0, zf, Math.PI / 2, () => { const L = zf - zb; const D = [[1.5, .35, 2.4, 2.55], [3.9, 1.3, 5.1, 2.6], [7.2, 1.3, 8.6, 2.6]]; duvar(Y, BR, 0, 10.4, 0, H, k, D); duvar(Y, TR, 10.4, L, 0, H, k, [[12.1, 1.3, 13.5, 2.6]]); kapi(Y, { x: 1.95, y: .35, w: .9, h: 2.2, mat: M.ahsapBoya(0xe2ded2), sove: MV, camli: true }); Y.kutu(M.betonM(), 1.35, 0, 0, 2.55, .17, .6, { pah: .012 }); Y.kutu(M.betonM(), 1.35, .17, 0, 2.55, .34, .3, { pah: .012 });
    pencere(Y, { x: 4.5, y: 1.3, w: 1.2, h: 1.3, dog: BY, sove: MV, denizlik: SA, perde: true, parmaklik: M.metalM(0x2f6ea8) }); pencere(Y, { x: 7.9, y: 1.3, w: 1.4, h: 1.3, dog: BY, sove: MV, denizlik: SA, perde: true }); pencere(Y, { x: 12.8, y: 1.3, w: 1.4, h: 1.3, dog: BY, sove: MV, denizlik: SA });
    boruInis(Y, M.plastik(0x2e7fc4, .4), [V(10.4, 3.28, .95), V(10.4, 3.12, .85), V(10.4, 3.0, .07), V(10.4, .12, .07)]); Y.it(3.2, 2.35, 0, 0, () => { Y.kutu(M.metalM(0x23476d), -.05, -.05, 0, .05, .05, .03); Y.boru(M.metalM(0x23476d), [V(0, 0, .02), V(0, .05, .16), V(0, .0, .2)], .009); Y.silindir(M.metalM(0x23476d), 0, -.10, .2, .075, .03, .08, 14); Y.silindir(M.plastik(0xf1ead6), 0, -.16, .2, .03, .04, .07, 12); }); });
  Y.it(-X, 0, zb, -Math.PI / 2, () => { const L = zf - zb; duvar(Y, BR, 0, L, 0, H, k, [[4, 1.3, 5.3, 2.6], [10, 1.3, 11.3, 2.6]]); pencere(Y, { x: 4.65, y: 1.3, w: 1.3, h: 1.3, dog: BY, sove: MV, denizlik: SA, perde: true }); pencere(Y, { x: 10.65, y: 1.3, w: 1.3, h: 1.3, dog: BY, sove: MV, denizlik: SA, perde: true }); });
  Y.it(0, 0, zb, Math.PI, () => { duvar(Y, TR, -X, X, 0, H, k, [[-3, 1.3, -1.7, 2.6]]); pencere(Y, { x: -2.35, y: 1.3, w: 1.3, h: 1.3, dog: BY, sove: MV, denizlik: SA }); });
  // döşeme saçağı: beyaz alt yüz, ince bordo çizgi
  const hw = 6.3, bz = -19.6; Y.kutu(SA, -hw + .1, H, bz + .1, hw - .1, H + .13, -.08, { pah: .006 }); Y.kutu(M.ahsapBoya(0x9c4a58), -hw + .1, H + .13, -.10, hw - .1, H + .16, -.055, { pah: .004 });
  for (const [xx, s] of [[X, 1], [-X, -1]]) Y.it(xx, 0, zf - .11, 0, () => { Y.levha(BR, [[0, 2.95], [s * .75, 3.3], [0, 3.3]].sort((a, b) => 0), .12, []); });
  // kalkan: tek tek tahtalar
  const ey = 3.5, tp = 6.35, a = Math.atan2(tp - ey, hw); const ust = (x) => tp - .10 - Math.abs(x) * Math.tan(a) - .02; const pw = [-.95, 4.32, .35, 5.08]; let x = -hw + .25, i = 3, sira = 0;
  while (x < hw - .25) { const j = i % 16; const w = TAH[j + 1] - TAH[j]; const x1 = Math.min(x + w, hw - .22); const alt = H + .14 + r.ar(-.02, .035); const T = M.tahtaM(0xffffff); const parca = (y0, f0, f1) => { if (Math.min(f0, f1) - y0 < .03) return; Y.it(0, 0, -.09 + r.n(.004), 0, () => { const s = [[x + .002, y0], [x1 - .002, y0], [x1 - .002, f1], [x + .002, f0]]; Y.levha(T, s, .024, [], { kay: [TAH[j] - x, r() * 7] }); }, 0, r.n(.002)); };
    const u0 = ust(x), u1 = ust(x1); if (x1 > pw[0] && x < pw[2]) { parca(alt, pw[1], pw[1]); parca(pw[3], u0, u1); } else parca(alt, u0, u1); x = x1; i++; sira++; }
  { const D = M.ahsapBoya(0x4b4139, { asinma: { oran: .3, alt: 0x8d857a } }); Y.it(0, 0, -.055, 0, () => { cerceve(Y, D, pw[0] - .05, pw[1] - .05, pw[2] + .05, pw[3] + .05, .075, -.05, .02, { pah: .004 }); pencere(Y, { x: (pw[0] + pw[2]) / 2, y: pw[1], w: pw[2] - pw[0], h: pw[3] - pw[1], dog: D, kanat: 3, z: -.02, kol: false }); }); Y.kutu(M.karanlik(), -hw + .6, H + .15, -.6, hw - .6, H + .2, -.45, { pah: 0 }); }
  Y.it(0, 0, -.16, 0, () => Y.levha(M.karanlik(), [[-hw + .3, H + .14], [hw - .3, H + .14], [0, tp - .14]], .02, [[pw[0], pw[1], pw[2], pw[3]]])); // tahtaların arkası
  Y.it(0, 0, bz + .12, 0, () => Y.levha(M.tahtaM(0xd8d0c4), [[-hw + .3, H + .14], [hw - .3, H + .14], [0, tp - .14]], .03, []));
  // çatı
  const ah = M.ahsapBoya(0x6d5a48, { asinma: { oran: .25, alt: 0x9b9184 } }); besikCati(Y, KRM.yeni, { mx: 0, yari: hw, ey, tepe: tp, z0: .12, z1: bz, ah, tohum: 71 });
  for (const s of [1, -1]) { const p0 = V(s * hw, ey - .02, .09), p1 = V(0, tp - .02, .09); Y.cubuk(ah, p0.clone().add(V(0, -.09, 0)), p1.clone().add(V(0, -.09, 0)), .17, .03, { yan: V(0, 0, 1).cross(V().subVectors(p1, p0).normalize()).normalize() }); mahyaDiz(Y, KRM.yeni, V(s * (hw + .02), ey + .05, .085), V(s * .05, tp + .045, .085), V(0, 1, 0), { tohum: 78 + s, olcek: .92 }); }
  oluk(Y, M.plastik(0xd9d6cc, .5), V(hw + .07, ey - .03, .05), V(hw + .07, ey - .06, bz + .1)); oluk(Y, M.plastik(0xd9d6cc, .5), V(-hw - .07, ey - .03, .05), V(-hw - .07, ey - .06, bz + .1));
  // bacalar
  for (const [bx, bz2, h2] of [[2.3, -8.2, 1.0], [-2.6, -12.5, .9]]) { const yb = tp - Math.abs(bx) * Math.tan(a); Y.kutu(M.sivaM(0xb7a596, { kaba: 1.2 }), bx - .24, yb - .5, bz2 - .24, bx + .24, yb + h2, bz2 + .24, { pah: .012 }); Y.kutu(M.betonM(), bx - .31, yb + h2, bz2 - .31, bx + .31, yb + h2 + .07, bz2 + .31, { pah: .01 }); Y.silindir(M.kiremitM({ yosun: .3 }), bx, yb + h2 + .07, bz2, .10, .09, .28, 18, { renk: 0x9a5a40 }); }
  // çanak anten
  Y.it(3.6, tp - 3.6 * Math.tan(a) + .02, -3.1, 0, () => { const g = M.galvaniz(); Y.silindir(g, 0, -.1, 0, .02, .02, .95, 10); Y.it(0, .8, 0, 2.55, () => { const pr = []; for (let i = 0; i <= 10; i++) { const q = i / 10 * .42; pr.push(new THREE.Vector2(q, q * q * .55)); } const L = new THREE.LatheGeometry(pr, 32); L.rotateX(Math.PI / 2); const L2 = L.clone(); { const ix = L2.index.array; for (let k = 0; k < ix.length; k += 3) { const t = ix[k]; ix[k] = ix[k + 1]; ix[k + 1] = t; } const n = L2.attributes.normal; for (let k = 0; k < n.count; k++) n.setXYZ(k, -n.getX(k), -n.getY(k), -n.getZ(k)); } const m = M.metalM(0xcfd0cc); Y.geo(m, L); Y.geo(m, L2); Y.boru(g, [V(0, -.38, .08), V(0, -.2, .42), V(0, -.02, .46)], .009); Y.silindir(M.plastik(0xe6e3d8), 0, -.04, .47, .03, .03, .09, 12); Y.kutu(g, -.04, -.08, -.10, .04, .08, .0, { pah: .004 }); }, -.5); });
  tente(Y, V0 - .12, V1 + .05, 3.08, -.55, 1.45);
  Y.engel(-X, zb, X, zf + .1);
}
// Dilimli kenarlı tente
function tente(Y, x0, x1, yu, z0, cik) {
  const K = M.bezM(0x1f4e9a), B = M.bezM(0xe9e6da); const n = 10, P = []; for (let i = 0; i <= n; i++) { const t = i / n; P.push([z0 + cik * Math.sin(t * Math.PI / 2 * .96), yu - .72 * (1 - Math.cos(t * Math.PI / 2 * .96))]); }
  const s = [...P.map((p) => [p[0], p[1]]), ...P.slice().reverse().map((p) => [p[0] - .002, p[1] - .006])];
  const W = x1 - x0, m = 5; for (let j = 0; j < m; j++) { const a = x0 + W * j / m, b = x0 + W * (j + 1) / m; for (let i = 0; i < n; i++) { const sark = .018; const q = (x, k, u) => V(x, P[k][1] - u * sark * Math.sin(Math.PI * k / n), P[k][0]); const c = (a + b) / 2; for (const [u0, u1, xa, xb] of [[0, 1, a, c], [1, 0, c, b]]) { Y.dort(K, q(xa, i + 1, u0), q(xb, i + 1, u1), q(xb, i, u1), q(xa, i, u0)); Y.dort(K, q(xa, i, u0).add(V(0, -.004, 0)), q(xb, i, u1).add(V(0, -.004, 0)), q(xb, i + 1, u1).add(V(0, -.004, 0)), q(xa, i + 1, u0).add(V(0, -.004, 0))); } } }
  const e = P[n]; for (const x of [x0, x1]) { Y.boru(M.metalM(0xb9bcbc), P.map((p) => V(x, p[1] - .012, p[0])), .012, { egri: 1, seg: 8 }); Y.boru(B, P.map((p) => V(x, p[1] + .006, p[0])), .007, { egri: 1, seg: 6 }); // yan üçgen
    const g = [[z0, yu], ...P.slice(1).map((p) => [p[0], p[1]]), [z0, e[1]]]; Y.it(x, 0, 0, -Math.PI / 2, () => Y.levha(K, g.map((p) => [p[0], p[1]]), .005, [])); }
  Y.boru(M.metalM(0xb9bcbc), [V(x0, e[1] - .01, e[0]), V(x1, e[1] - .01, e[0])], .014, { seg: 8, n: 4 });
  // sarkan dilimli etek
  const etek = (L) => { const nn = Math.round(L / .24), g = L / nn, A = [[0, 0]]; for (let i = 0; i < nn; i++) for (let k = 0; k <= 8; k++) { const t = k / 8; A.push([i * g + g * t, -.15 - .065 * Math.sin(Math.PI * t)]); } A.push([L, 0]); return A.reverse(); };
  const kenar = (L, f) => { const nn = Math.round(L / .24), g = L / nn; const Q = []; for (let i = 0; i < nn; i++) for (let k = i ? 1 : 0; k <= 8; k++) { const t = k / 8; Q.push(V(i * g + g * t, -.15 - .065 * Math.sin(Math.PI * t), .004)); } Y.boru(B, Q, .005, { egri: 1, seg: 5, n: Q.length }); };
  Y.it(x0, e[1] - .01, e[0] + .012, 0, () => { Y.levha(K, etek(W), .005, []); kenar(W); }); Y.it(x1 + .006, e[1] - .01, e[0], Math.PI / 2, () => { const L = e[0] - z0; Y.levha(K, etek(L), .005, []); kenar(L); }); Y.it(x0 - .006, e[1] - .01, z0, -Math.PI / 2, () => { const L = e[0] - z0; Y.levha(K, etek(L), .005, []); kenar(L); });
}

// =============== No 6: beyaz ev ===============
export function ev6(Y) {
  const r = rastgele(66); const SV = M.sivaM(0xdcdcd6, { kaba: 1, kir: { boy: .4, guc: .2, akis: .42, makro: .09 } }), GR = M.sivaM(0xb4b5b0, { kaba: 1.2, kir: { boy: 1.1, guc: .55, akis: .4, makro: .2 }, asinma: { oran: .03, dipte: .42, dipBoy: .9, alt: 0xa98a72, olcek: .5 } }), KH = M.ahsapBoya(0x7a4526), BY = M.dograma(0xe8e6e0), CE = M.sivaM(0x8f9395, { kaba: .4 });
  const xs = -5.4, xa = 5.2, xu = 6.15, zf = -.6, zb = -15.6, k = .24, H1 = 3.05, H2 = 6.5, mx = .38, tp = 9.0; const ey = 6.56, hw = 6.72, hs = 6.42; const a = Math.atan2(tp - ey, hw); const ustY = (x) => tp - .12 - Math.abs(x - mx) * Math.tan(a);
  // zemin kat
  Y.it(0, 0, zf, 0, () => duvar(Y, GR, xs, xa, 0, H1, k)); Y.it(xa, 0, zf, Math.PI / 2, () => { duvar(Y, GR, 0, zf - zb, 0, H1, k, [[1.9, 1.35, 3.5, 2.45], [5.2, .1, 6.15, 2.25], [8.2, 1.1, 9.8, 2.4]]); pencere(Y, { x: 2.7, y: 1.35, w: 1.6, h: 1.1, dog: KH, kanat: 2, denizlik: M.betonM(), parmaklik: M.metalM(0x35393b), perde: true }); kapi(Y, { x: 5.675, y: .1, w: .95, h: 2.15, mat: M.metalM(0x5c3a28) }); pencere(Y, { x: 9, y: 1.1, w: 1.6, h: 1.3, dog: KH, denizlik: M.betonM(), perde: true });
    // gaz kutusu, borular
    const G2 = M.metalM(0x8f9698); Y.kutu(G2, .85, 1.25, 0, 1.35, 1.85, .2, { pah: .01 }); cerceve(Y, G2, .88, 1.28, 1.32, 1.82, .02, .2, .206); Y.boru(M.metalM(0xc9a227), [V(1.1, 1.25, .1), V(1.1, .85, .1), V(1.1, .85, .05), V(1.1, .05, .05)], .014); Y.boru(M.metalM(0xc9a227), [V(1.2, 1.85, .1), V(1.2, 2.75, .1), V(7.6, 2.75, .1)], .013); Y.boru(M.plastik(0xb9b7ae), [V(.22, 6.46, 1.96), V(.22, 6.26, 1.94), V(.22, 5.95, 1.03), V(.22, 3.3, 1.02), V(.22, 2.9, .06), V(.22, .1, .06)], .045);
    for (let i = 0; i < 9; i++) { const t = i / 8 * Math.PI * 2; } });
  Y.it(xs, 0, zb, -Math.PI / 2, () => duvar(Y, GR, 0, zf - zb, 0, H1, k)); Y.it(0, 0, zb, Math.PI, () => { acikYaz(Y, 'l', { x: -2.425, y: .06, w: 2.95, h: 2.36 }, { der: 1.7 }); duvar(Y, GR, -xa, -xs, 0, H1, k, [[-3.9, .06, -.95, 2.42], [1.6, 1.1, 2.9, 2.3]]); pencere(Y, { x: 2.25, y: 1.1, w: 1.3, h: 1.2, dog: KH, kanat: 2, denizlik: M.betonM(), perde: true });
    // arka yüz (caddeden görünen kalkan): dış merdiven, sahanlık, altında karanlık bölme ve klimalar
    Y.kutu(M.karanlik(), -4, 0, -1.7, -.85, 2.5, -1.66, { pah: 0 }); for (const [p, q] of [[-4.02, -3.9], [-.95, -.83]]) Y.kutu(GR, p, 0, -1.7, q, 2.5, -k, { pah: 0 }); Y.kutu(GR, -4, 2.42, -1.7, -.85, 2.5, -k, { pah: 0 }); Y.kutu(M.betonM(), -4, -.05, -1.7, -.85, .06, 0, { pah: 0 });
    const D = 1.3, x0 = -4.45, x1 = -.7, n = 17, rh = H1 / n, tr = .285, BT = M.betonM(); Y.kutu(BT, x0, H1 - .16, -.02, x1, H1 + .02, D, { pah: .012 }); for (const p of [x0, x1 - .26]) Y.kutu(GR, p, -.05, D - .27, p + .26, H1 - .16, D - .01, { pah: .012 });
    Y.kutu(SV, x0 + .02, H1 + .02, D - .14, x1, H1 + .92, D, { pah: .012 }); Y.kutu(SV, x1 - .14, H1 + .02, 0, x1, H1 + .92, D - .14, { pah: .012 }); Y.kutu(BT, x0 + .02, H1 + .92, D - .17, x1 + .03, H1 + .97, D + .03, { pah: .01 });
    for (let i = 0; i < n - 1; i++) Y.kutu(BT, x0 - (i + 1) * tr - .02, H1 - (i + 1) * rh - .2, .02, x0 - i * tr, H1 - (i + 1) * rh, D - .16, { pah: .008 });
    { const u = x0 - (n - 1) * tr, S = [[u, -.05], [x0 + .02, -.05], [x0 + .02, H1 + .02], [u, rh + .02]]; Y.it(0, 0, D - .16, 0, () => Y.levha(SV, S, .16, [], {})); const DR = M.metalM(0x5f6a62, { puruz: .5, asinma: { oran: .08, alt: 0x7a4a30 } }), g = (x) => H1 + .04 - (x0 - x) * rh / tr; for (let i = 0; i <= 8; i++) { const x = u + (x0 - u) * i / 8; Y.kutu(DR, x - .018, g(x) - .05, D - .1, x + .018, g(x) + .86, D - .064, { pah: 0 }); } for (const h of [.3, .58, .86]) Y.cubuk(DR, V(u, g(u) + h, D - .082), V(x0, g(x0) + h, D - .082), .035, .03, { pah: 0 }); Y.engel(u, 0, x1, D); }
    const KL = M.plastik(0xe4e2da, .5), KA = M.plastik(0x2a2c2d, .6), RF = M.metalM(0x8a3a2c, { puruz: .5, asinma: { oran: .1, alt: 0x7a4a30 } }); for (const [x, y] of [[-3.3, 1.35], [-2.35, 1.35], [-1.5, 1.35], [-3.2, .35]]) { Y.kutu(KL, x - .4, y, -.55, x + .4, y + .56, -.25, { pah: .02 }); const g = new THREE.CylinderGeometry(.21, .21, .012, 24); g.rotateX(Math.PI / 2); g.translate(x - .09, y + .28, -.246); Y.geo(KA, g); for (let i = -4; i <= 4; i++) Y.kutu(KL, x - .3, y + .28 + i * .045 - .004, -.244, x + .12, y + .28 + i * .045 + .004, -.236, { pah: 0 }); }
    for (const y of [.27, 1.27]) Y.kutu(RF, -3.85, y, -.62, -1.0, y + .05, -.2, { pah: 0 }); for (const x of [-3.85, -2.45, -1.05]) Y.kutu(RF, x, .06, -.25, x + .05, 2.2, -.2, { pah: 0 }); });
  // çıkma döşemesi
  Y.kutu(SV, xa - .1, H1 - .02, zb, xu, H1 + .12, zf, { pah: .012 });
  // üst kat ön (kalkan dahil)
  const pn = [-.78, 4.25, .78, 5.5], hv = [-.12, 7.02, .82, 7.42];
  Y.it(0, 0, zf + .004, 0, () => { duvar(Y, SV, 0, 0, 0, 0, k, [pn, [[hv[0], hv[1]], [hv[0] + .03, hv[3] - .02], [hv[2] - .05, hv[3]], [hv[2], hv[1] + .03], [hv[2] - .3, hv[1] - .015]]], { sekil: [[xs, H1], [xu, H1], [xu, ustY(xu)], [mx, ustY(mx)], [xs, ustY(xs)]] });
    pencere(Y, { x: 0, y: pn[1], w: 1.56, h: 1.25, dog: KH, kanat: 2, sove: CE, soveG: .13, soveK: .008, pr: .07, kp: .055, z: -.07, perde: [[.02, .3], [.72, .98]] }); Y.kutu(KH, -.95, pn[1] - .05, -.1, .95, pn[1], .05, { pah: .006 }); });
  Y.kutu(M.karanlik(), hv[0] - .2, hv[1] - .2, zf - .9, hv[2] + .2, hv[3] + .2, zf - .85, { pah: 0 });
  // üst kat güney yüzü: balkon boşluğu
  const b0 = 4.6, b1 = 9.4, L = zf - zb; Y.it(xu, 0, zf, Math.PI / 2, () => { acikYaz(Y, 'l', { x: (b0 + b1) / 2, y: H1 + .12, w: b1 - b0, h: 3 }, { der: 1.6 }); duvar(Y, SV, 0, b0, H1, H2 + .1, k, [[1.5, 4.15, 2.9, 5.45]]); pencere(Y, { x: 2.2, y: 4.15, w: 1.4, h: 1.3, dog: KH, denizlik: M.betonM(), perde: true }); duvar(Y, SV, b1, L, H1, H2 + .1, k, [[11, 4.15, 12.4, 5.45]]); pencere(Y, { x: 11.7, y: 4.15, w: 1.4, h: 1.3, dog: KH, denizlik: M.betonM(), perde: true });
    Y.kutu(SV, b0 - .001, H1, -.18, b1, 4.05, 0, { pah: .008 }); Y.kutu(M.betonM(), b0, 4.05, -.22, b1, 4.1, .03, { pah: .01 }); Y.kutu(SV, b0, 6.2, -k, b1, H2 + .1, 0, { pah: .004 }); for (const t of [b0 + 1.6, b0 + 3.2]) Y.silindir(M.metalM(0xd8d6cf), t, 4.1, -.1, .035, .035, 2.1, 14); for (const t of [4.32, 4.55]) Y.boru(M.metalM(0xd8d6cf), [V(b0, t, -.1), V(b1, t, -.1)], .02, { n: 3 });
    Y.it(0, 0, -1.6, 0, () => { duvar(Y, SV, b0 - .2, b1 + .2, H1, H2, k, [[b0 + .5, H1 + .12, b0 + 1.4, 5.3], [b0 + 2.2, 4.15, b0 + 3.8, 5.45]]); kapi(Y, { x: b0 + .95, y: H1 + .12, w: .9, h: 2.13, mat: KH, camli: true }); pencere(Y, { x: b0 + 3, y: 4.15, w: 1.6, h: 1.3, dog: KH, perde: true }); }); Y.kutu(SV, b0 - .2, H1, -1.6, b0, H2, -k, { pah: 0 }); Y.kutu(SV, b1, H1, -1.6, b1 + .2, H2, -k, { pah: 0 }); Y.kutu(M.betonM(), b0, H1, -1.6, b1, H1 + .12, -.18, { pah: .004 });
    // balkona asılı örtü
    Y.it(b0 + 2.6, 4.12, .035, 0, () => { const Z = M.bezM(0x3f7fc0), W2 = M.bezM(0xe9e7de); for (const [q, w, h, m] of [[0, .7, .75, Z], [-1.5, .55, .5, W2]]) { const n = 12; for (let i = 0; i < n; i++) { const z = (t) => .012 + .012 * Math.sin(t * 2.1 + q); Y.dort(m, V(q + w * i / n, -h, z(i) * 1.6), V(q + w * (i + 1) / n, -h, z(i + 1) * 1.6), V(q + w * (i + 1) / n, 0, .004), V(q + w * i / n, 0, .004)); } } }); });
  Y.it(xs, 0, zb, -Math.PI / 2, () => { duvar(Y, SV, 0, L, H1, H2 + .1, k, [[4, 4.15, 5.4, 5.45], [9.5, 4.15, 10.9, 5.45]]); pencere(Y, { x: 4.7, y: 4.15, w: 1.4, h: 1.3, dog: KH, perde: true }); pencere(Y, { x: 10.2, y: 4.15, w: 1.4, h: 1.3, dog: KH, perde: true }); });
  Y.it(0, 0, zb, Math.PI, () => { kapi(Y, { x: -2.75, y: H1 + .03, w: 1.05, h: 2.2, mat: KH, camli: true }); pencere(Y, { x: -2.78, y: 6.12, w: .56, h: .92, dog: CE, kanat: 1, denizlik: M.betonM(), perde: true }); pencere(Y, { x: -1.55, y: 6.12, w: 1.35, h: .92, dog: BY, kanat: 2, denizlik: M.betonM(), perde: true });
    Y.kutu(M.betonM(), -4.2, 5.74, -.02, -.75, 5.84, .52, { pah: .01 }); Y.kutu(M.sivaM(0x8a4a34, { kaba: .6 }), -4.24, 5.84, -.02, -.71, 5.885, .56, { pah: .012 }); duvar(Y, SV, 0, 0, 0, 0, k, [[-3.275, H1 + .03, -2.225, H1 + 2.23], [-3.06, 6.12, -2.5, 7.04], [-2.225, 6.12, -.875, 7.04]], { sekil: [[-xu, H1], [-xs, H1], [-xs, ustY(xs)], [-mx, ustY(mx)], [-xu, ustY(xu)]] }); });
  Y.kutu(M.karanlik(), xs + .3, H2 - .1, zb + .3, xu - .3, H2 - .02, zf - .3, { pah: 0 });
  // çatı
  const ah = M.ahsapBoya(0x5d4a3b, { asinma: { oran: .35, alt: 0x8b8074 } }); besikCati(Y, KRM.eski, { mx, yari: hw, yariSol: hs, ey, tepe: tp, z0: 0, z1: zb - .5, ah, tohum: 61 });
  for (const [s, w] of [[1, hw], [-1, hs]]) { const p0 = V(mx + s * w, ey - .1, -.02), p1 = V(mx, tp - .1, -.02); Y.cubuk(ah, p0, p1, .15, .035, { yan: V(0, 0, 1).cross(V().subVectors(p1, p0).normalize()).normalize() }); mahyaDiz(Y, KRM.eski, V(mx + s * w, ey + .045, -.03), V(mx + s * .05, tp + .04, -.03), V(0, 1, 0), { tohum: 64 + s, olcek: .95 });
    for (let z = -.35; z > zb - .4; z -= .62) { const q = V(mx + s * w, ey - .16, z), t = Math.atan2(tp - ey, w); Y.cubuk(ah, q, q.clone().add(V(-s * .75 * Math.cos(t), .75 * Math.sin(t), 0)), .06, .09); } }
  oluk(Y, M.plastik(0xdedbd2, .5), V(mx + hw + .06, ey - .05, -.02), V(mx + hw + .06, ey - .09, zb - .4)); oluk(Y, M.plastik(0xdedbd2, .5), V(mx - hs - .06, ey - .05, -.02), V(mx - hs - .06, ey - .09, zb - .4));
  for (const [bx, bz, h] of [[1.9, -5.2, 1.0], [1.4, -10.4, 1.15]]) { const yb = tp - Math.abs(bx - mx) * Math.tan(a); Y.kutu(M.tuglaM({ o: 1.1 }), bx - .23, yb - .4, bz - .23, bx + .23, yb + h, bz + .23, { pah: .006 }); Y.kutu(M.betonM(), bx - .3, yb + h, bz - .3, bx + .3, yb + h + .06, bz + .3, { pah: .01 }); }
  // ---- sac sundurma ----
  const s0 = zf, s1 = 4.35, yA = 3.22, yB = 2.62, sx0 = -2.15, sx1 = 4.75; olukluSac(Y, M.metalM(0x7f2a30, { puruz: .5, asinma: { oran: .05, dipte: 0, alt: 0x6b3f2c, puruz: .95 }, kir: { yer: -9, guc: 0, akis: .5, makro: .22 } }), sx0, sx1, s0 + .02, yA, s1, yB);
  const eg = (yA - yB) / (s1 - s0); const dk = M.metalM(0x3b3634, { asinma: { oran: .16, alt: 0x7a4a30 } }); for (const z of [s0 + .15, s0 + 1.7, s0 + 3.3, s1 - .35]) Y.kutu(dk, sx0, yA - (z - s0) * eg - .105, z - .03, sx1 - .05, yA - (z - s0) * eg - .035, z + .03, { pah: .004 });
  Y.kutu(M.boyaliBeton(0xd9d6cf), sx1 - .03, yB - .1, s1 - .02, sx1 + .02, yB + .02, s1 + .02); { const p0 = V(sx1, yA - .02, s0 + .03), p1 = V(sx1, yB - .02, s1); Y.cubuk(M.metalM(0xd2d0c8, { asinma: { oran: .1, alt: 0x7a4a30 } }), p0, p1, .10, .02, { yan: V(1, 0, 0).cross(V().subVectors(p1, p0).normalize()).normalize() }); }
  const KS = M.boyaliBeton(0x262425, { asinma: { oran: .16, alt: 0x8c8378, dipte: .28, dipBoy: .7, olcek: .6 }, kir: { guc: .3, renk: 0x6a6054 } }), SO = M.boyaliBeton(0xc9604f, { asinma: { oran: .12, dipte: .25, alt: 0x9a9084 } });
  const zd = 3.95; Y.kutu(KS, sx0, 0, zd - .2, sx1 - .42, yB - .06, zd, { pah: .012 }); Y.kutu(SO, sx1 - .42, 0, zd - .24, sx1 - .10, yB - .07, zd + .03, { pah: .015 }); Y.engel(sx0, zd - .25, sx1 - .1, zd + .05);
  Y.kutu(M.metalM(0x24211f), 2.1, 1.75, zd, 2.28, 1.98, zd + .1, { pah: .008 });
  // kuzeydeki basık ek yapı
  const EK = M.sivaM(0xbdb29a, { kaba: 1.2, kir: { boy: .8, guc: .6, akis: .4 }, asinma: { oran: .05, dipte: .35, alt: 0x9b8f80 } }); Y.it(0, 0, 3.9, 0, () => { duvar(Y, EK, -6.6, sx0, 0, 2.45, .2, [[-5.4, 1.0, -3.4, 2.0]]); pencere(Y, { x: -4.4, y: 1, w: 2, h: 1, dog: M.metalM(0x4a4a48), kanat: 3, z: -.06, kol: false, denizlik: M.betonM() }); }); Y.it(-6.6, 0, zf, -Math.PI / 2, () => duvar(Y, EK, 0, 4.5, 0, 2.7, .2)); Y.it(-6.6 - .2, 0, 0, 0, () => Y.kutu(M.karanlik(), .6, 2.0, zf + .2, 4.2, 2.02, 3.4, { pah: 0 }));
  { const p0 = V(-4.45, 2.92, zf), p1 = V(-4.45, 2.52, 4.25); Y.cubuk(M.boyaliBeton(0x3a3836, { asinma: { oran: .2, alt: 0x77726a } }), p0, p1, 4.75, .11, { yan: V(1, 0, 0), pah: .01 }); }
  Y.kutu(EK, sx0 - .2, 0, zf, sx0, 2.6, 3.72, { pah: 0 });
  // sundurma altı eşyalar
  { const B = M.plastik(0x2f5f9e, .45); Y.silindir(B, -1.2, .03, 1.0, .28, .28, .88, 26); for (const q of [.3, .6]) Y.silindir(B, -1.2, .03 + q, 1.0, .292, .292, .03, 26); Y.silindir(M.plastik(0x23262a), -1.2, .91, 1.0, .27, .27, .03, 26); for (let i = 0; i < 7; i++) for (let j = 0; j < 4 - (i > 4 ? 1 : 0); j++) { Y.it(-.2 + i * .23, .13 + j * .2, .1, 0, () => { const g = new THREE.CylinderGeometry(.095 + r.n(.012), .1 + r.n(.012), 1.0 + r.n(.05), 9); g.rotateX(Math.PI / 2); Y.geo(M.kabuk(0xb09a80, .6), g); }, 0, r() * 3); } }
  Y.engel(xs, zb, xa, zf); Y.engel(-6.8, zf, sx0, 3.95);
}
/** oluklu (sinüs) sac: arkadan öne eğimli */
export function olukluSac(Y, mat, x0, x1, z0, y0, z1, y1) { const ad = .076, n = Math.round((x1 - x0) / ad) * 6; const p = [], nn = []; const h = (i) => .011 * Math.sin(i / 6 * Math.PI * 2), eg = V(0, y1 - y0, z1 - z0).normalize(); const up = V(0, eg.z, -eg.y); const N = (i) => { const d = .011 * Math.cos(i / 6 * Math.PI * 2) * Math.PI * 2 / ad; return V(-d, up.y, up.z).normalize(); };
  const nk = (i, t, k) => V(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t).addScaledVector(up, h(i) + k); for (let i = 0; i < n; i++) for (const s of [1, -1]) { const A = nk(i, 0, s > 0 ? .0012 : 0), B = nk(i, 1, s > 0 ? .0012 : 0), C = nk(i + 1, 1, s > 0 ? .0012 : 0), D = nk(i + 1, 0, s > 0 ? .0012 : 0); const a = N(i).multiplyScalar(s), b = N(i + 1).multiplyScalar(s); const L = s > 0 ? [[A, a], [B, a], [C, b], [A, a], [C, b], [D, b]] : [[A, a], [C, b], [B, a], [A, a], [D, b], [C, b]]; for (const [q, m] of L) { p.push(q.x, q.y, q.z); nn.push(m.x, m.y, m.z); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); Y.geo(mat, g, { lod: 'ince' });
  // uzaktan bakınca oluklar bir pikselden ince: yerine düz levha çizilir (toplu.js)
  const f = [], fn = []; for (const s of [1, -1]) { const K = [[x0, 0], [x0, 1], [x1, 1], [x0, 0], [x1, 1], [x1, 0]]; for (const i of s > 0 ? [0, 1, 2, 3, 4, 5] : [0, 2, 1, 3, 5, 4]) { const [x, t] = K[i]; f.push(x, y0 + (y1 - y0) * t + up.y * .004 * s, z0 + (z1 - z0) * t + up.z * .004 * s); fn.push(0, up.y * s, up.z * s); } } const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(f, 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(fn, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(24), 2)); Y.geo(mat, q, { lod: 'kaba' }); }

// =============== No 10: mavi ev ===============
export function ev10(Y) {
  const MA = M.sivaM(0x6f96d6, { kaba: .55, kir: { boy: .5, guc: .3, akis: .16, makro: .04 } }), BZ = M.sivaM(0xe9e8e2, { kaba: .35, kir: { yer: -9, guc: 0, akis: .25, makro: .04 } }), BY = M.dograma(0xf0efea), KZ = M.ahsapBoya(0x6b1a1f), BR = M.plastik(0x4a78c4, .45); const X = 5.9, zb = -12, k = .26, by = .75; const e1 = 9.0, ym = 7.35; const D = .12;
  const pen = (x, y, w, h, o = {}) => pencere(Y, { x, y, w, h, dog: BY, kanat: 2, sove: BZ, soveG: .17, soveK: .035, dis: true, perde: true, z: -.1, ...o });
  Y.it(0, 0, 0, 0, () => { // ön yüz: iki kanat + ortada çatıya çıkan göbek
    const d3 = [[-.5, 1.95, .5, 3.65], [-.5, 5.25, .5, 6.95], [-.5, 8.75, .5, 10.4]]; const gy = 2.75, gt = 11.75, ge = 10.05; duvar(Y, MA, 0, 0, 0, 0, k, d3, { sekil: [[-gy, 0], [gy, 0], [gy, ge], [0, gt - .12], [-gy, ge]] }); for (const d of d3) pen(0, d[1], 1.0, d[3] - d[1], d[1] === 5.25 ? { perde: [[.02, .3]] } : {});
    for (const s of [-1, 1]) { const a = s > 0 ? gy : -X, b = s > 0 ? X : -gy; duvar(Y, MA, a, b, 0, e1 - .1, k); }
    // oval süs
    const el = []; for (let i = 0; i <= 28; i++) { const t = i / 28 * Math.PI * 2; el.push(V(Math.cos(t) * .27, 8.28 + Math.sin(t) * .17, .015)); } Y.boru(BZ, el, .022, { egri: 1, seg: 8, n: 60 }); { const s = []; for (let i = 0; i < 24; i++) { const t = i / 24 * Math.PI * 2; s.push([Math.cos(t) * .16, 8.28 + Math.sin(t) * .09]); } Y.levha(BZ, s, .022, [], { pah: .008 }); }
    for (const y of [4.45]) { Y.kutu(BZ, -X - .02, y, -.02, X + .02, y + .10, .03, { pah: .012 }); } // kat silmesi
    for (const s of [-1, 1]) kose(Y, BZ, s * X, by + .1, e1 - .25, s, 0); for (const s of [-1, 1]) kose(Y, BZ, s * gy, e1 + .25, ge - .05, s, 0, true);
    boruInis(Y, BR, [V(4.35, e1 - .15, .42), V(4.35, e1 - .35, .38), V(4.35, e1 - .6, .07), V(4.35, .2, .07)], .05); boruInis(Y, BR, [V(-4.35, e1 - .15, .42), V(-4.35, e1 - .35, .38), V(-4.35, e1 - .6, .07), V(-4.35, .2, .07)], .05); Y.boru(M.plastik(0x1b1d20), [V(-1.5, 10, .015), V(-1.5, 4.38, .015), V(4.7, 4.38, .015), V(4.7, 1.6, .015)], .009, { don: .05 });
    Y.kutu(M.plastik(0xe6e4dc), 1.15, 10.05, 0, 1.3, 10.2, .12); Y.kutu(M.plastik(0xe6e4dc), -.9, 7.95, 0, -.72, 8.1, .06);
    // göbek kalkanının çatısı
    const a = Math.atan2(gt - ge, gy); const L0 = .55, hw = gy + .5, eyy = gt - hw * Math.tan(a); const ah = KZ; besikCati(Y, KRM.kizil, { mx: 0, yari: hw, ey: eyy, tepe: gt, z0: L0, z1: -6.0, ah, tohum: 101 }); for (const s of [1, -1]) { const p0 = V(s * hw, eyy - .10, L0), p1 = V(0, gt - .10, L0); Y.cubuk(KZ, p0, p1, .22, .04, { yan: V(0, 0, 1).cross(V().subVectors(p1, p0).normalize()).normalize(), pah: .008 }); Y.kutu(KZ, s * hw - .02, eyy - .2, -5, s * hw + .02, eyy + .02, L0, { pah: .006 }); }
    for (const s of [-1, 1]) Y.it(s * gy, 0, 0, s * Math.PI / 2, () => { const uz = 5; if (s > 0) duvar(Y, MA, 0, uz, e1 - .3, ge, k); else duvar(Y, MA, -uz, 0, e1 - .3, ge, k); });
  });
  // yan duvarlar (kalkanlı), arka
  // bahçe tarafındaki giriş: basamaklı sahanlık, korkuluk, küçük saçak
  const yanKapi = () => { kapi(Y, { x: 5.9, y: .95, w: 1, h: 2.25, mat: KZ, sove: BZ }); const BT = M.betonM(), D = 1.35, a = 5.05, b = 6.75, n = 5, rh = .95 / n, tr = .3; Y.kutu(BT, a, -.1, .02, b, .95, D, { pah: .012 }); for (let i = 1; i < n; i++) Y.kutu(BT, b + (i - 1) * tr - .02, -.1, .02, b + i * tr, .95 - i * rh, D, { pah: .012 });
    const DR = M.metalM(0x3a3d40, { puruz: .5, asinma: { oran: .06, alt: 0x7a4a30 } }), z = D - .06, L = [V(a + .05, 1.85, .06), V(a + .05, 1.85, z), V(b, 1.85, z), V(b + (n - 1) * tr - .08, 1.85 - (n - 1) * rh, z)]; Y.boru(DR, L, .021, { n: 6 }); const dik = (x, y, zz) => Y.kutu(DR, x - .009, y, zz - .009, x + .009, y + .9, zz + .009, { pah: .002 }); for (let i = 1; i <= 8; i++) dik(a + .05, .95, z * i / 8); for (let i = 1; i <= 11; i++) dik(a + .05 + (b - a - .05) * i / 11, .95, z); for (let i = 1; i < n; i++) dik(b + i * tr - .12, .95 - i * rh, z);
    Y.kutu(BZ, 5.0, 3.42, -.02, 6.8, 3.52, 1.15, { pah: .012 }); Y.kutu(KZ, 4.96, 3.52, -.02, 6.84, 3.56, 1.19, { pah: .008 }); Y.kutu(M.plastik(0xf3efe2, .4), 5.85, 3.34, .3, 5.95, 3.42, .42, { pah: .02 }); };
  const zm = -6, tm = 11.75, am = Math.atan2(tm - e1, 6.6); const uy = (z) => tm - .12 - Math.abs(z - zm) * Math.tan(am);
  const yanDel = [[2.2, 1.95, 3.2, 3.65], [2.2, 5.25, 3.2, 6.95], [8.6, 1.95, 9.6, 3.65], [8.6, 5.25, 9.6, 6.95], [5.5, 8.7, 6.5, 10.1]];
  for (const s of [1, -1]) Y.it(s * X, 0, s > 0 ? 0 : zb, s * Math.PI / 2, () => { duvar(Y, MA, 0, 0, 0, 0, k, s < 0 ? [...yanDel, [5.4, .95, 6.4, 3.2]] : yanDel, { sekil: [[0, 0], [12, 0], [12, uy(-12)], [6, uy(-6)], [0, uy(0)]] }); for (const d of yanDel) pen((d[0] + d[2]) / 2, d[1], 1, d[3] - d[1]); if (s < 0) yanKapi(); Y.kutu(BZ, -.02, 4.45, -.02, 12.02, 4.55, .03, { pah: .012 }); });
  Y.it(0, 0, zb, Math.PI, () => { duvar(Y, MA, -X, X, 0, e1 - .1, k, [[-3, 1.95, -2, 3.65], [2, 1.95, 3, 3.65], [-3, 5.25, -2, 6.95], [2, 5.25, 3, 6.95]]); for (const x of [-2.5, 2.5]) for (const y of [1.95, 5.25]) pen(x, y, 1, 1.7); for (const s of [-1, 1]) kose(Y, BZ, s * X, by + .1, e1 - .25, s, 0); });
  // kaide
  const KB = M.boyaliBeton(0x8d9096, { asinma: { oran: .1, dipte: .2 } }); Y.kutu(KB, -X - .05, 0, zb - .05, X + .05, by, .05, { pah: .015 });
  // ana çatı (tepe x boyunca)
  const cx = X + .45; for (const s of [1, -1]) { const L = Math.hypot(tm - e1, 6.6), S = V(0, Math.sin(am), -s * Math.cos(am)), N = V(0, Math.cos(am), s * Math.sin(am)), U = V().crossVectors(S, N); const o = V(s > 0 ? -cx : cx, e1, zm + s * 6.6); const m = new THREE.Matrix4().makeBasis(U, S, N).setPosition(o); const gen = 2 * cx; kiremitDiz(Y, KRM.kizil, m, gen, L - .02, { tohum: 110 + s, sec: s > 0 ? (u, v) => { const x = u - cx, z = .6 - v * Math.cos(am), y = e1 + v * Math.sin(am); return !(Math.abs(x) < 3.25 && y < 11.75 - Math.abs(x) * (1.7 / 2.75) + .05 && z > -6); } : null });
    Y.matris(m, () => { if (s > 0) { Y.kutu(KZ, 0, 0, -.1, cx - 2.77, L, 0, { pah: .004, cev: 1 }); Y.kutu(KZ, cx + 2.77, 0, -.1, gen, L, 0, { pah: .004, cev: 1 }); } else Y.kutu(KZ, 0, 0, -.1, gen, L, 0, { pah: .004, cev: 1 }); });
    const zz = zm + s * 6.62; const al = (a, b) => { Y.kutu(KZ, a, e1 - .24, zz - .02, b, e1 + .015, zz + .02, { pah: .006 }); oluk(Y, KZ, V(a, e1 - .03, zz + s * .09), V(b, e1 - .05, zz + s * .09), .06); }; if (s > 0) { al(-cx, -2.77); al(2.77, cx); } else al(-cx, cx); // alın + oluk
    const alt = (a, b) => Y.kutu(BZ, a, e1 - .24, Math.min(zz, s > 0 ? 0 : zb), b, e1 - .2, Math.max(zz, s > 0 ? 0 : zb), { pah: 0 }); if (s > 0) { alt(-cx, -2.75); alt(2.75, cx); } else alt(-cx, cx);
    { const zd = s > 0 ? 0 : zb; for (const t of [1, -1]) { Y.kutu(KZ, t * cx - .021, e1 - .245, Math.min(zz, zd) - .02, t * cx + .021, e1 + .02, Math.max(zz, zd) + .02, { pah: .004 }); Y.kutu(KZ, Math.min(t * (X + .002), t * cx), e1 - .245, zd - .02, Math.max(t * (X + .002), t * cx), e1 + .13, zd + .02, { pah: .004 }); } }
    for (const t of [1, -1]) { const p0 = V(t * cx, e1 - .1, zm + s * 6.6), p1 = V(t * cx, tm - .1, zm); Y.cubuk(KZ, p0, p1, .22, .04, { yan: V(1, 0, 0).cross(V().subVectors(p1, p0).normalize()).normalize(), pah: .008 }); } }
  mahyaDiz(Y, KRM.kizil, V(-cx, tm + .035, zm), V(cx, tm + .035, zm), V(0, 1, 0), { tohum: 115 });
  Y.kutu(M.sivaM(0xe4e0d6, { kaba: .8 }), 3.0, 10.4, -7.6, 3.5, 12.6, -7.1, { pah: .012 }); Y.kutu(M.betonM(), 2.93, 12.6, -7.67, 3.57, 12.67, -7.03, { pah: .01 });
  // giriş sundurması: dört direk üstünde küçük kiremit çatı
  Y.it(1.6, 0, 3.3, 0, () => { const AH = M.ahsapBoya(0x6a4630); for (const x of [-1.15, 1.15]) for (const z of [-.8, .8]) Y.kutu(AH, x - .06, 0, z - .06, x + .06, 2.72, z + .06, { pah: .008 }); for (const z of [-.8, .8]) Y.kutu(AH, -1.35, 2.72, z - .05, 1.35, 2.86, z + .05, { pah: .008 }); Y.it(0, 0, 0, Math.PI / 2, () => besikCati(Y, KRM.eski, { mx: 0, yari: 1.25, ey: 2.84, tepe: 3.5, z0: 1.55, z1: -1.55, ah: AH, tohum: 131, kal: .05 })); });
  Y.kutu(M.betonM(), -1.4, 0, .05, 1.4, .02, 3.0, { pah: 0 }); Y.engel(-X, zb, X, 0);
}
/** köşe taşları */
export function kose(Y, mat, x, y0, y1, s, z, tek, duz) { const h = .235; let i = 0; for (let y = y0; y < y1 - .1; y += h, i++) { const w = duz ? .34 : i % 2 ? .24 : .38, d = duz ? .34 : i % 2 ? .38 : .24, t = Math.min(h - .018, y1 - y); if (s > 0) Y.kutu(mat, x - w, y, z - (tek ? .03 : d), x + .028, y + t, z + .028, { pah: .012 }); else Y.kutu(mat, x - .028, y, z - (tek ? .03 : d), x + w, y + t, z + .028, { pah: .012 }); } }
