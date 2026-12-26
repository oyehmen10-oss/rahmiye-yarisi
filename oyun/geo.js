// Geometri biriktirici: parçaları malzemeye göre toplar, tek örgü yapar. Ölçüler metre.
import * as THREE from 'three';
export function rastgele(s) { let a = s >>> 0; const f = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  f.ar = (x, y) => x + (y - x) * f(); f.n = (s = 1) => (f() + f() + f() + f() - 2) * s; f.sec = (L) => L[Math.floor(f() * L.length)]; return f; }
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
const v0 = V(), v1 = V(), v2 = V(), n0 = V(), nm = new THREE.Matrix3(), rk = new THREE.Color();
/** büyüyen sayı dizisi: milyonlarca sayı sıradan dizide birikirse açılış yavaşlar */
class Dizi { constructor() { this.a = new Float32Array(96); this.length = 0; } yer(n) { const s = this.length + n; if (s > this.a.length) { const b = new Float32Array(Math.max(s, this.a.length * 2)); b.set(this.a.subarray(0, this.length)); this.a = b; } return this.a; } ekle(D) { const n = D.length; this.yer(n).set(D.a.subarray(0, n), this.length); this.length += n; } al() { return this.a.slice(0, this.length); } }
const kovaYeni = () => ({ p: new Dizi(), n: new Dizi(), u: new Dizi(), c: new Dizi() });
/** açılır kapı kanatları (acilir.js): çizilen kanatlar ardından gelen engelle eşleşir */
export const KAPBEK = [], KAPLI = [];
export class Yapi {
  constructor() { this.L = new Map(); this.M = new THREE.Matrix4(); this.Y = []; this.engeller = []; }
  /** yerel eksen değiştir: fn içindeki her şey bu dönüşümle eklenir */
  it(x, y, z, ry, fn, rx = 0, rz = 0) { this.Y.push(this.M); const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')).setPosition(x, y, z); this.M = this.M.clone().multiply(m); fn(this); this.M = this.Y.pop(); return this; }
  matris(m, fn) { this.Y.push(this.M); this.M = this.M.clone().multiply(m); fn(this); this.M = this.Y.pop(); }
  kova(mat) { let k = this.L.get(mat); if (!k) this.L.set(mat, k = kovaYeni()); return k; }
  nokta(x, y, z) { return V(x, y, z).applyMatrix4(this.M); }
  /** BufferGeometry ekle. uv: 'kutu' → yerel eksene göre metre; 'koru' → geometrinin kendi uv'si */
  geo(mat, g, { renk = 0xffffff, uv = 'kutu', kay = [0, 0], cev = 0, lod = 0 } = {}) {
    const k0 = this.kova(mat), k = lod === 'kaba' ? (k0.kaba ??= kovaYeni()) : k0; (k.par ??= []).push(k.p.length / 9); if (lod === 'ince') { const a = k.p.length / 9; (k.ince ??= []).push(a, a + (g.index ? g.index.count : g.attributes.position.count) / 3); } if (g.index) g = g.toNonIndexed(); const P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv; rk.set(renk); nm.getNormalMatrix(this.M);
    const ters = this.M.determinant() < 0; const say = P.count - P.count % 3 + (P.count % 3 ? 3 : 0), Kp = k.p.yer(say * 3), Kn = k.n.yer(say * 3), Ku = k.u.yer(say * 2), Kc = k.c.yer(say * 3); let o = k.p.length, ou = k.u.length;
    for (let i = 0; i < P.count; i += 3) {
      const s = ters ? [i, i + 2, i + 1] : [i, i + 1, i + 2]; let ek = 0;
      if (uv === 'kutu') { v0.fromBufferAttribute(P, i); v1.fromBufferAttribute(P, i + 1).sub(v0); v2.fromBufferAttribute(P, i + 2).sub(v0); n0.crossVectors(v1, v2); const a = Math.abs(n0.x), b = Math.abs(n0.y), c = Math.abs(n0.z); ek = a >= b && a > c ? 0 : b >= c ? 1 : 2; }
      for (const j of s) {
        v0.fromBufferAttribute(P, j); let u, w; if (uv === 'kutu') { u = ek === 0 ? v0.z : v0.x; w = ek === 1 ? v0.z : v0.y; if (cev) [u, w] = [w, u]; u += kay[0]; w += kay[1]; } else { u = U.getX(j); w = U.getY(j); }
        Ku[ou++] = u; Ku[ou++] = w; v0.applyMatrix4(this.M); n0.fromBufferAttribute(N, j).applyMatrix3(nm).normalize(); Kp[o] = v0.x; Kp[o + 1] = v0.y; Kp[o + 2] = v0.z; Kn[o] = n0.x; Kn[o + 1] = n0.y; Kn[o + 2] = n0.z; Kc[o] = rk.r; Kc[o + 1] = rk.g; Kc[o + 2] = rk.b; o += 3;
      }
    }
    k.p.length = k.n.length = k.c.length = o; k.u.length = ou; return this;
  }
  /** pahlı kutu, köşeden köşeye */
  kutu(mat, x0, y0, z0, x1, y1, z1, o = {}) { if (x1 < x0) [x0, x1] = [x1, x0]; if (y1 < y0) [y0, y1] = [y1, y0]; if (z1 < z0) [z0, z1] = [z1, z0]; /* ters verilen kutunun içi dışına dönüyordu */ const g = pahli(x1 - x0, y1 - y0, z1 - z0, o.pah ?? .006); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return this.geo(mat, g, o); }
  /** iki nokta arasında dikdörtgen kesitli çubuk */
  cubuk(mat, a, b, en, kal, o = {}) { const d = V().subVectors(b, a), L = d.length(); const g = pahli(en, L, kal, o.pah ?? .004); const y = d.normalize(); let x = o.yan ? o.yan.clone() : Math.abs(y.y) > .98 ? V(1, 0, 0) : V(0, 1, 0).cross(y).normalize(); const z = V().crossVectors(x, y).normalize(); x = V().crossVectors(y, z);
    this.matris(new THREE.Matrix4().makeBasis(x, y, z).setPosition((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2), () => this.geo(mat, g, o)); return this; }
  silindir(mat, x, y0, z, r0, r1, boy, seg = 20, o = {}) { const g = new THREE.CylinderGeometry(r1, r0, boy, seg, o.kat || 1, !!o.acik); uvBoru(g, (r0 + r1) / 2, boy); g.translate(x, y0 + boy / 2, z); return this.geo(mat, g, { ...o, uv: 'koru' }); }
  /** eğri boyunca boru */
  boru(mat, P, r, o = {}) { const e = o.egri ? new THREE.CatmullRomCurve3(P, false, 'catmullrom', .5) : kirik(P, o.don ?? r * 2.5); const n = o.n || (o.egri ? P.length * 6 : P.length * 7); const g = new THREE.TubeGeometry(e, n, r, o.seg || 10, false); const L = e.getLength(), U = g.attributes.uv; for (let i = 0; i < U.count; i++) U.setXY(i, U.getY(i) * r * 6.28, U.getX(i) * L); return this.geo(mat, g, { ...o, uv: 'koru' }); }
  /** xy düzleminde şekil, +z'ye kalınlık. delik: [[x0,y0,x1,y1] | nokta dizisi] */
  levha(mat, sekil, kal, delik = [], o = {}) { const s = new THREE.Shape(sekil.map((p) => new THREE.Vector2(p[0], p[1]))); for (const d of delik) s.holes.push(new THREE.Path((Array.isArray(d[0]) ? d : [[d[0], d[1]], [d[0], d[3]], [d[2], d[3]], [d[2], d[1]]]).map((p) => new THREE.Vector2(p[0], p[1]))));
    const g = new THREE.ExtrudeGeometry(s, { depth: kal - 2 * (o.pah || 0), bevelEnabled: !!o.pah, bevelThickness: o.pah || 0, bevelSize: o.pah || 0, bevelOffset: -(o.pah || 0), bevelSegments: o.pahSeg || 1, curveSegments: o.egSeg || 10, steps: 1 }); if (o.pah) g.translate(0, 0, o.pah); return this.geo(mat, g, o); }
  /** dörtgen (saat yönünün tersine), uv metre */
  dort(mat, a, b, c, d, o = {}) { const g = new THREE.BufferGeometry(); const N = V().subVectors(b, a).cross(V().subVectors(d, a)).normalize(); const w = a.distanceTo(b), h = a.distanceTo(d); g.setAttribute('position', new THREE.Float32BufferAttribute([a, b, c, a, c, d].flatMap((p) => [p.x, p.y, p.z]), 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Array(6).fill([N.x, N.y, N.z]).flat(), 3)); const k = o.kay || [0, 0]; g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, w, 0, w, h, 0, 0, w, h, 0, h].map((t, i) => t + k[i % 2]), 2)); return this.geo(mat, g, { ...o, uv: 'koru' }); }
  /** yürürken içinden geçilmesin: yerel dikdörtgen */
  engel(x0, z0, x1, z1) { const a = this.nokta(x0, 0, z0), b = this.nokta(x1, 0, z0), c = this.nokta(x1, 0, z1), d = this.nokta(x0, 0, z1); const P = [[a.x, a.z], [b.x, b.z], [c.x, c.z], [d.x, d.z]]; if (KAPBEK.length && Math.abs(x1 - x0) > .5 && Math.abs(z1 - z0) < .7) { P.kap = { k: 0, kanat: KAPBEK.splice(0), P }; KAPLI.push(P.kap); } this.engeller.push(P); return this; }
  /** başka bir yapının parçalarını (dünya konumunda) buna kat */
  kat(o) { for (const [mat, k] of o.L) { const h = this.kova(mat); if (k.ince) { const s = h.p.length / 9; (h.ince ??= []).push(...k.ince.map((v) => v + s)); } const parca = (h, k) => { if (!k.par) return; const s = h.p.length / 9; h.par ??= []; for (const v of k.par) h.par.push(v + s); }; if (k.kaba) { h.kaba ??= kovaYeni(); parca(h.kaba, k.kaba); for (const a of 'pnuc') h.kaba[a].ekle(k.kaba[a]); } parca(h, k); for (const a of 'pnuc') h[a].ekle(k[a]); } return this; }
  bitir(grup) { let uc = 0; for (const [mat, k] of this.L) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(k.p.al(), 3)); g.setAttribute('normal', new THREE.BufferAttribute(k.n.al(), 3)); g.setAttribute('uv', new THREE.BufferAttribute(k.u.al(), 2)); g.setAttribute('color', new THREE.BufferAttribute(k.c.al(), 3)); if (k.ince) g.userData.ince = k.ince; g.userData.par = k.par; if (k.kaba) g.userData.kaba = { par: k.kaba.par, p: k.kaba.p.al(), n: k.kaba.n.al(), u: k.kaba.u.al(), c: k.kaba.c.al() }; const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; m.name = mat.name; grup.add(m); uc += k.p.length / 9; } this.L.clear(); return uc; }
}
function uvBoru(g, r, boy) { const P = g.attributes.position, U = g.attributes.uv, N = g.attributes.normal; for (let i = 0; i < U.count; i++) if (Math.abs(N.getY(i)) < .9) U.setXY(i, U.getX(i) * r * 6.2832, U.getY(i) * boy); else U.setXY(i, P.getX(i), P.getZ(i)); }
function kirik(P, r) { const c = new THREE.CurvePath(); let s = P[0]; for (let i = 1; i < P.length - 1; i++) { const a = V().subVectors(P[i - 1], P[i]), b = V().subVectors(P[i + 1], P[i]); const k = Math.min(r, a.length() * .45, b.length() * .45); const p = P[i].clone().addScaledVector(a.normalize(), k), q = P[i].clone().addScaledVector(b.normalize(), k); c.add(new THREE.LineCurve3(s, p)); c.add(new THREE.QuadraticBezierCurve3(p, P[i].clone(), q)); s = q; } c.add(new THREE.LineCurve3(s, P[P.length - 1])); return c; }
/** kenarları pahlı kutu (düz normaller) */
export function pahli(w, h, d, c) {
  c = Math.min(c, w * .45, h * .45, d * .45); const x = w / 2, y = h / 2, z = d / 2; if (c <= .0004) return new THREE.BoxGeometry(w, h, d).toNonIndexed();
  const p = [], n = []; const X = x - c, Y = y - c, Z = z - c; const q = (a, b, e, f) => { const N = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]).cross(V(f[0] - a[0], f[1] - a[1], f[2] - a[2])).normalize(); for (const t of [a, b, e, a, e, f]) { p.push(...t); n.push(N.x, N.y, N.z); } }; const u = (a, b, e) => { const N = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]).cross(V(e[0] - a[0], e[1] - a[1], e[2] - a[2])).normalize(); for (const t of [a, b, e]) { p.push(...t); n.push(N.x, N.y, N.z); } };
  q([x, -Y, Z], [x, -Y, -Z], [x, Y, -Z], [x, Y, Z]); q([-x, -Y, -Z], [-x, -Y, Z], [-x, Y, Z], [-x, Y, -Z]); q([-X, y, Z], [X, y, Z], [X, y, -Z], [-X, y, -Z]); q([-X, -y, -Z], [X, -y, -Z], [X, -y, Z], [-X, -y, Z]); q([-X, -Y, z], [X, -Y, z], [X, Y, z], [-X, Y, z]); q([X, -Y, -z], [-X, -Y, -z], [-X, Y, -z], [X, Y, -z]);
  q([X, -Y, z], [x, -Y, Z], [x, Y, Z], [X, Y, z]); q([x, -Y, -Z], [X, -Y, -z], [X, Y, -z], [x, Y, -Z]); q([-X, -Y, -z], [-x, -Y, -Z], [-x, Y, -Z], [-X, Y, -z]); q([-x, -Y, Z], [-X, -Y, z], [-X, Y, z], [-x, Y, Z]);
  q([-X, Y, z], [X, Y, z], [X, y, Z], [-X, y, Z]); q([X, Y, -z], [-X, Y, -z], [-X, y, -Z], [X, y, -Z]); q([x, Y, Z], [x, Y, -Z], [X, y, -Z], [X, y, Z]); q([-x, Y, -Z], [-x, Y, Z], [-X, y, Z], [-X, y, -Z]);
  q([-X, -y, Z], [X, -y, Z], [X, -Y, z], [-X, -Y, z]); q([X, -y, -Z], [-X, -y, -Z], [-X, -Y, -z], [X, -Y, -z]); q([X, -y, Z], [X, -y, -Z], [x, -Y, -Z], [x, -Y, Z]); q([-X, -y, -Z], [-X, -y, Z], [-x, -Y, Z], [-x, -Y, -Z]);
  u([x, Y, Z], [X, y, Z], [X, Y, z]); u([X, Y, -z], [X, y, -Z], [x, Y, -Z]); u([-X, Y, z], [-X, y, Z], [-x, Y, Z]); u([-x, Y, -Z], [-X, y, -Z], [-X, Y, -z]);
  u([X, -Y, z], [X, -y, Z], [x, -Y, Z]); u([x, -Y, -Z], [X, -y, -Z], [X, -Y, -z]); u([-x, -Y, Z], [-X, -y, Z], [-X, -Y, z]); u([-X, -Y, -z], [-X, -y, -Z], [-x, -Y, -Z]);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); return g;
}
/** örnekli çizim */
export function ornekle(grup, geo, mat, M, R, golge = true) { const m = new THREE.InstancedMesh(geo, mat, M.length); M.forEach((x, i) => { m.setMatrixAt(i, x); if (R) m.setColorAt(i, R[i]); }); m.castShadow = golge; m.receiveShadow = true; m.computeBoundingSphere(); m.name = mat.name + '*'; grup.add(m); return m; }
export function beyaz(g) { const n = g.attributes.position.count; if (!g.attributes.color) g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(n * 3).fill(1), 3)); return g; }
/** evlerin oturduğu alanlar; çit ve duvar bunların içinden geçemez, evin yüzünde biter */
export const EVKES = [];
export const evKes = (A, B, p = 0) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); let S = [[0, 1]]; for (const e of EVKES) { if (Math.hypot(e.x - (A[0] + B[0]) / 2, e.z - (A[1] + B[1]) / 2) > L / 2 + e.R + 1) continue; const f = (P) => { const X = P[0] - e.x, Z = P[1] - e.z; return [X * e.r[0] + Z * e.r[1], X * e.f[0] + Z * e.f[1]]; }; const a = f(A), b = f(B); let t0 = 0, t1 = 1; for (const [i, h] of [[0, e.w / 2 + p], [1, e.d / 2 + p]]) { const d = b[i] - a[i]; if (Math.abs(d) < 1e-6) { if (Math.abs(a[i]) >= h) t1 = -1; continue; } const u = (-h - a[i]) / d, v = (h - a[i]) / d; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v)); } if ((t1 - t0) * L < .04) continue; S = S.flatMap(([m, n]) => [[m, Math.min(n, t0)], [Math.max(m, t1), n]].filter(([m, n]) => n > m)); } const K = (t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]; return S.length === 1 && S[0][0] === 0 && S[0][1] === 1 ? null : S.filter(([m, n]) => (n - m) * L > .7).map(([m, n]) => [K(m), K(n)]); };
