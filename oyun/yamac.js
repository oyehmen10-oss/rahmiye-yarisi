// İdeal Sokak'ın yokuşu. Köy düz zeminde kurulur; bitince buradaki yükseklik haritası kadar kaldırılır (evler düz bir sekiye oturur, yol eğimli kalır).
import * as THREE from 'three';
import { YOL, enYakin } from './yol.js';
import { CIM_U } from './malzeme.js';
const X0 = 292, Z0 = 186, AD = .5, NX = 420, NZ = 400; let H = null; // 210 x 200 m
const kir = (K, t) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]); return K[K.length - 1][1]; };
const BOY = [[7, 0], [100, 5.6], [116, 5.3], [127, 4.3], [140, 2.7], [186, 0]], EN = [[-60, 0], [-45, .35], [-20, .96], [-13, 1], [28, 1], [46, .7], [70, 0]];
/** yokuşun ham biçimi: t yol boyunca yukarı, q yana */
const ham = (x, z) => { const a = x - 326, b = z - 203; return kir(BOY, a * .742 + b * .67) * kir(EN, -a * .67 + b * .742); };
const yum = (A, r) => { for (let g = 0; g < 2; g++) for (const [n, m, ds, dt] of [[NZ, NX, 1, NX], [NX, NZ, NX, 1]]) { const T = new Float32Array(m); for (let j = 0; j < n; j++) { const o = j * dt; let s = 0; for (let i = -r; i <= r; i++) s += A[o + Math.max(0, Math.min(m - 1, i)) * ds]; for (let i = 0; i < m; i++) { T[i] = s / (2 * r + 1); s += A[o + Math.min(m - 1, i + r + 1) * ds] - A[o + Math.max(0, i - r) * ds]; } for (let i = 0; i < m; i++) A[o + i * ds] = T[i]; } } };
const pr = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * t * (t * (t * 6 - 15) + 10); };
/** düz kalacak yerler: okulun bahçesi ve çarşının alanı (kapalı çokgen, yükseklik, kenar payı) */
const DUZ = [{ P: [[330, 196], [340, 184], [358, 178], [390, 209], [402, 222], [384, 240], [376, 246], [364.5, 242.5], [345, 222.5], [333.5, 211.5]], h: 0, pay: 6.5 }, { P: [[396, 176], [470, 222], [450, 246], [436, 246], [404, 222], [388, 206]], h: 0, pay: 9 }];
const uzak = (P, x, z) => { let e = 1e9, ic = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [ax, az] = P[j], [bx, bz] = P[i], ux = bx - ax, uz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz))); e = Math.min(e, Math.hypot(x - ax - ux * t, z - az - uz * t)); if ((bz > z) !== (az > z) && x < (ax - bx) * (z - bz) / (az - bz) + bx) ic = !ic; } return ic ? -e : e; };
/** E: ev listesi { x, z, w, d, bak, seki } */
export function yamacKur(E) {
  const A = new Float32Array(NX * NZ); for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) A[j * NX + i] = ham(X0 + i * AD, Z0 + j * AD); yum(A, 7); H = A; const S = [];
  for (const q of DUZ) S.push({ f: (x, z) => uzak(q.P, x, z), h: q.h, pay: q.pay, bx: [Math.min(...q.P.map((p) => p[0])), Math.min(...q.P.map((p) => p[1])), Math.max(...q.P.map((p) => p[0])), Math.max(...q.P.map((p) => p[1]))] });
  for (const e of E) { const h0 = ornek(H, e.x, e.z); if (h0 < .04 || e.ad === 'okul' || e.ad === 'okulg') continue; const l = Math.hypot(...e.bak), f = [e.bak[0] / l, e.bak[1] / l], R = Math.hypot(e.w, e.d) / 2 + 1; const h = e.seki ?? h0;
    let fark = 0; for (const a of [-1, 1]) for (const b of [-1, 1]) fark = Math.max(fark, Math.abs(ornek(H, e.x + f[1] * a * e.w / 2 + f[0] * b * e.d / 2, e.z - f[0] * a * e.w / 2 + f[1] * b * e.d / 2) - h));
    S.push({ f: (x, z) => { const u = Math.abs((x - e.x) * f[1] - (z - e.z) * f[0]) - e.w / 2, v = Math.abs((x - e.x) * f[0] + (z - e.z) * f[1]) - e.d / 2; return Math.hypot(Math.max(u, 0), Math.max(v, 0)) + Math.min(0, Math.max(u, v)); }, h, ic: 1.1, pay: Math.max(2.6, fark * 3.4), bx: [e.x - R, e.z - R, e.x + R, e.z + R] }); }
  // yolun kendisi hep düzgün eğimde kalsın
  const D = H.slice(); for (const s of S) { const p = s.pay + (s.ic || 0) + 1; for (let j = Math.max(0, Math.floor((s.bx[1] - p - Z0) / AD)); j <= Math.min(NZ - 1, (s.bx[3] + p - Z0) / AD); j++) for (let i = Math.max(0, Math.floor((s.bx[0] - p - X0) / AD)); i <= Math.min(NX - 1, (s.bx[2] + p - X0) / AD); i++) { const x = X0 + i * AD, z = Z0 + j * AD, u = s.f(x, z) - (s.ic || 0); if (u >= s.pay) continue; const k = 1 - pr(u / s.pay); if (k <= 0) continue; const o = j * NX + i; D[o] += (s.h - D[o]) * k; } }
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const o = j * NX + i; if (Math.abs(D[o] - H[o]) < .002) continue; const q = enYakin(X0 + i * AD, Z0 + j * AD, yokus); if (q.e < 2.6) D[o] += (H[o] - D[o]) * (1 - pr((q.e - .35) / 2.25)); }
  // kenarda sıfıra bağlan
  H = D; const f = new Float32Array(H); const t = new THREE.DataTexture(f, NX, NZ, THREE.RedFormat, THREE.FloatType); t.needsUpdate = true; CIM_U.uYamT.value = t; CIM_U.uYamA.value.set(X0, Z0, AD, 1); return S.length;
}
const yokus = (y) => /^ideal/.test(y.ad);
const ornek = (A, x, z) => { const u = (x - X0) / AD, v = (z - Z0) / AD, i = Math.floor(u), j = Math.floor(v); if (i < 0 || j < 0 || i >= NX - 1 || j >= NZ - 1) return 0; const a = u - i, b = v - j, o = j * NX + i; return (A[o] * (1 - a) + A[o + 1] * a) * (1 - b) + (A[o + NX] * (1 - a) + A[o + NX + 1] * a) * b; };
/** zeminin düz köye göre yüksekliği */
export const yamac = (x, z) => (H === null ? 0 : ornek(H, x, z));
const egX = (x, z) => (yamac(x + .5, z) - yamac(x - .5, z)), egZ = (x, z) => (yamac(x, z + .5) - yamac(x, z - .5));
const bolgede = (c, r) => c.x + r > X0 && c.x - r < X0 + NX * AD && c.z + r > Z0 && c.z - r < Z0 + NZ * AD;
/** köşeleri kaldır, yüzleri eğime göre döndür */
const kaldir = (P, N) => { let d = 0; for (let o = 0; o < P.length; o += 3) { const x = P[o], z = P[o + 2], h = yamac(x, z); if (h === 0) continue; d = 1; P[o + 1] += h; if (N) { const ny = N[o + 1]; if (ny > .02 || ny < -.02) { const a = N[o] - egX(x, z) * ny, b = N[o + 2] - egZ(x, z) * ny, l = Math.hypot(a, ny, b) || 1; N[o] = a / l; N[o + 1] = ny / l; N[o + 2] = b / l; } } } return d; };
/** uzun üçgenleri arazi kıvrımına uysun diye böl. A: { ad: [dizi, genişlik] }, bay: üçgen başına işaret */
function bol(A, nt, bay) {
  const ad = Object.keys(A), G = {}, B = []; for (const k of ad) G[k] = []; let degisti = false; const P = A.position[0];
  const gerek = (a, b) => { const L = Math.hypot(a[0] - b[0], a[2] - b[2]); if (L < .9) return false; const ha = yamac(a[0], a[2]), hb = yamac(b[0], b[2]); for (const t of L > 4 ? [.25, .5, .75] : [.5]) if (Math.abs(yamac(a[0] + (b[0] - a[0]) * t, a[2] + (b[2] - a[2]) * t) - ha - (hb - ha) * t) > .007) return true; return false; };
  const koy = (T, s) => { for (const v of T) for (const k of ad) G[k].push(...v[k]); B.push(s); };
  const orta = (a, b) => { const o = {}; for (const k of ad) o[k] = a[k].map((v, i) => (v + b[k][i]) / 2); if (o.normal) { const n = o.normal, l = Math.hypot(...n) || 1; o.normal = n.map((v) => v / l); } return o; };
  for (let t = 0; t < nt; t++) { const V = [0, 1, 2].map((j) => { const o = {}; for (const k of ad) { const [D, w] = A[k], s = (t * 3 + j) * w; o[k] = Array.from(D.subarray(s, s + w)); } return o; }); const s = bay ? bay[t] : 0; const Y = [V]; let der = 0; while (Y.length) { const [a, b, c] = Y.pop(); const e = der++ > 4000 ? [0, 0, 0] : [gerek(a.position, b.position), gerek(b.position, c.position), gerek(c.position, a.position)]; const n = e[0] + e[1] + e[2]; if (!n) { koy([a, b, c], s); continue; } degisti = true; const L = [[a, b], [b, c], [c, a]].map(([p, q], i) => (e[i] ? Math.hypot(p.position[0] - q.position[0], p.position[2] - q.position[2]) : -1)); const i = L.indexOf(Math.max(...L)); const m = orta([a, b, c][i], [b, c, a][i]); if (i === 0) Y.push([a, m, c], [m, b, c]); else if (i === 1) Y.push([b, m, a], [m, c, a]); else Y.push([c, m, b], [m, a, b]); } }
  if (!degisti) return null; const S = {}; for (const k of ad) S[k] = new Float32Array(G[k]); return { S, B }; }
/** bitmiş sahneyi yokuşa oturt. zemin: ZEMIN listesi, cit: CITLER */
export function yamacOturt(sahne, zemin = [], cit = []) {
  const islendi = new Set(), kur = new THREE.Vector3(); let say = 0;
  const geo = (g, bolme) => { if (!g || islendi.has(g)) return; islendi.add(g); const at = g.attributes; if (!at.position || at.position.isInterleavedBufferAttribute) return; g.computeBoundingSphere(); if (!bolgede(g.boundingSphere.center, g.boundingSphere.radius)) return; let ix = g.index?.array; const P = at.position.array; let dok = false; for (let o = 0; o < P.length; o += 3) if (yamac(P[o], P[o + 2]) !== 0) { dok = true; break; } if (!dok && !bolme) return;
    if (bolme) { const ad = Object.keys(at); if (ad.every((k) => at[k].array instanceof Float32Array && !at[k].isInterleavedBufferAttribute)) { const A = {}; const n = ix ? ix.length : at.position.count; for (const k of ad) { const w = at[k].itemSize; let D = at[k].array; if (ix) { D = new Float32Array(n * w); for (let i = 0; i < n; i++) for (let j = 0; j < w; j++) D[i * w + j] = at[k].array[ix[i] * w + j]; } A[k] = [D, w]; } let bay = null; if (g.userData.ince) { bay = new Uint8Array(n / 3); for (let i = 0; i < g.userData.ince.length; i += 2) bay.fill(1, g.userData.ince[i], g.userData.ince[i + 1]); }
      const r = bol(A, n / 3, bay); if (r) { g.setIndex(null); for (const k of ad) g.setAttribute(k, new THREE.BufferAttribute(r.S[k], at[k].itemSize)); if (bay) { const L = []; let b = -1; for (let i = 0; i <= r.B.length; i++) { if (r.B[i] && b < 0) b = i; else if (!r.B[i] && b >= 0) { L.push(b, i); b = -1; } } g.userData.ince = L; } } } const kb = g.userData.kaba; if (kb) { const r = bol({ position: [kb.p, 3], normal: [kb.n, 3], uv: [kb.u, 2], color: [kb.c, 3] }, kb.p.length / 9, null); if (r) { kb.p = r.S.position; kb.n = r.S.normal; kb.u = r.S.uv; kb.c = r.S.color; } kaldir(kb.p, kb.n); } }
    if (kaldir(g.attributes.position.array, g.attributes.normal?.array)) { say++; g.attributes.position.needsUpdate = true; } g.computeBoundingSphere(); if (g.boundingBox) g.computeBoundingBox(); };
  const M4 = new THREE.Matrix4();
  for (const q of zemin) { const g = q.g[0]; g.computeBoundingSphere(); if (!bolgede(g.boundingSphere.center, g.boundingSphere.radius)) continue; const P = g.attributes.position.array; let v = 0; for (let o = 0; o < P.length; o += 3) v = Math.max(v, yamac(P[o], P[o + 2])); if (v < .004) continue; geo(g, true); q.g = [g, g, g]; }
  for (const c of cit) for (const g of [c.g, c.g2]) geo(g, false);
  for (const m of [...sahne.children]) { if (m.name === 'dag' || m.name === 'cimen' || m.userData.yamacli) continue; if (m.isInstancedMesh) { const A = m.instanceMatrix.array; let d = 0; for (let i = 0; i < m.count; i++) { const h = yamac(A[i * 16 + 12], A[i * 16 + 14]); if (h) { A[i * 16 + 13] += h; d = 1; } } if (d) { m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); say++; } } else if (m.isMesh) geo(m.geometry, true); else if (m.isGroup && !m.isScene) { const h = yamac(m.position.x, m.position.z); if (h) m.position.y += h; } }
  return say;
}
