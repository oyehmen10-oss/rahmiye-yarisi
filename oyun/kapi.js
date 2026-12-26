// Kendiliğinden açılan sürgülü bahçe kapısı: önüne gelince rayında kayar, uzaklaşınca kapanır. Çarpışması kapıyla birlikte yürür.
import * as THREE from 'three';
import * as M from './malzeme.js';
import { Yapi, V } from './geo.js';
import { enYakin } from './yol.js';
export const KAPILAR = [];
const YK = (yazi, w, h) => { const c = document.createElement('canvas'); c.width = 256; c.height = Math.round(256 * h / w); const g = c.getContext('2d'); g.fillStyle = '#f2c81c'; g.fillRect(0, 0, 256, c.height); g.strokeStyle = '#15161a'; g.lineWidth = 7; g.strokeRect(9, 9, 238, c.height - 18); g.lineJoin = 'round'; g.lineWidth = 11; g.beginPath(); g.moveTo(128, 34); g.lineTo(188, 136); g.lineTo(68, 136); g.closePath(); g.stroke(); g.fillStyle = '#15161a'; g.fillRect(122, 66, 12, 38); g.fillRect(122, 112, 12, 12); g.font = 'bold 34px Arial'; g.textAlign = 'center'; yazi.forEach((t, i) => g.fillText(t, 128, 178 + i * 40)); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return M.yama(new THREE.MeshStandardMaterial({ map: t, vertexColors: true, roughness: .5, metalness: .05 })); };
/** A→B arası n kanatlı panjurlu sürgülü kapı; açılınca B yönüne kayar */
export function surguluKapi(sahne, A, B, o = {}) {
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]), h = o.h ?? 1.72, n = o.n ?? 6, Y = new Yapi(), m = M.metalM(o.renk ?? 0x2d353d, { puruz: .5 }), q = { pah: .004 }, p = L / n;
  Y.kutu(m, 0, .09, -.035, L, .17, .035, q); Y.kutu(m, 0, h - .05, -.04, L, h, .04, q); for (let i = 0; i <= n; i++) { const x = Math.max(.03, Math.min(L - .03, i * p)); Y.kutu(m, x - .03, .17, -.032, x + .03, h - .05, .032, q); }
  for (let t = .22; t < h - .09; t += .082) for (let i = 0; i < n; i++) Y.it(0, t, 0, 0, () => Y.kutu(m, i * p + .03, -.043, -.005, (i + 1) * p - .03, .043, .005, { pah: 0 }), .5);
  const TK = M.metalM(0x55585a, { puruz: .5, metal: .4 }); for (const x of [.5, L / 2, L - .5]) Y.it(x, .075, 0, 0, () => Y.silindir(TK, 0, -.015, 0, .055, .055, .03, 16), Math.PI / 2);
  // uyarı levhaları (yola bakan yüz)
  const s = o.levha ?? L * .5, g = new THREE.PlaneGeometry(.34, .36), z = o.yuz ?? -1; const G = M.metalM(0xe9eaea, { puruz: .45 }); Y.it(s, 0, .047 * z, z < 0 ? Math.PI : 0, () => { g.translate(0, h - .3, .004); Y.geo(YK(['DİKKAT', 'OTOMATİK KAPI'].map((t, i) => (i ? 'OTOMATİK' : t)), .34, .36), g, { uv: 'koru' }); Y.kutu(G, -.175, h - .485, -.012, .175, h - .115, .003, { pah: 0 }); Y.kutu(G, -.15, h - .95, -.012, .15, h - .53, .003, { pah: 0 }); const D = M.plastik(0x26282b, .6); Y.kutu(D, -.075, h - .78, .003, .075, h - .64, .005, { pah: 0 }); for (let i = 0; i < 3; i++) Y.kutu(D, -.1, h - .85 - i * .03, .003, .1, h - .838 - i * .03, .005, { pah: 0 }); });
  const gr = new THREE.Group(); Y.bitir(gr); gr.traverse((e) => { e.frustumCulled = true; }); const ux = (B[0] - A[0]) / L, uz = (B[1] - A[1]) / L; gr.position.set(A[0], 0, A[1]); gr.rotation.y = -Math.atan2(uz, ux); sahne.add(gr);
  KAPILAR.push({ A, L, ux, uz, gr, k: 0, bekle: 0, yol: o.yol ?? L * .84 });
}
/** her karede; kisi: [x, z] listesi. Kapı kıpırdadıysa true */
export function kapiAdim(dt, kisi) { let oyn = false; for (const K of KAPILAR) { let yakin = false; for (const [x, z] of kisi) { const u = (x - K.A[0]) * K.ux + (z - K.A[1]) * K.uz, v = -(x - K.A[0]) * K.uz + (z - K.A[1]) * K.ux; if (u > -2.5 && u < K.L + 2.5 && Math.abs(v) < 10 && enYakin(x, z).e > -.35) yakin = true; } K.bekle = yakin ? 2.2 : Math.max(0, K.bekle - dt); const h = K.bekle > 0 ? 1 : 0; if (K.k !== h) { K.k = h > K.k ? Math.min(1, K.k + dt * 4.6 / K.yol) : Math.max(0, K.k - dt * 2.2 / K.yol); const t = K.k * K.yol; K.gr.position.set(K.A[0] + K.ux * t, 0, K.A[1] + K.uz * t); oyn = true; } } return oyn; }
/** Engeller.temas ile aynı biçim: [nx, nz, derinlik] ya da null */
export function kapiTemas(x, z, r) { let en = null; for (const K of KAPILAR) { const t = K.k * K.yol, u = (x - K.A[0]) * K.ux + (z - K.A[1]) * K.uz, v = -(x - K.A[0]) * K.uz + (z - K.A[1]) * K.ux; if (Math.abs(v) > r + .06 || u < t - r || u > t + K.L + r) continue; const c = Math.max(t, Math.min(t + K.L, u)), du = u - c, d = Math.hypot(du, v) || 1e-4, g = r + .05 - d; if (g > 0 && (!en || g > en[2])) en = [(du * K.ux - v * K.uz) / d, (du * K.uz + v * K.ux) / d, g]; } return en; }
