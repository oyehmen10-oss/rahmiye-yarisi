// Köy merkezindeki yol çizgileri. Sokak görünümünden iki noktadan ölçüldü; dünya metresi (x doğu, z güney).
export const KC = {
  uc: [10.2, -95.1], kose: [20.2, -84.1], // yönlendirme çizgisinin ucu ve gidiş şeridinin ayrıldığı köşe
  /** [genişliğin yarısı, noktalar...] */
  cizgi: [
    [.075, [10.2, -95.1], [15.35, -93.75]], [.075, [16.55, -93.2], [18.35, -92.1]], // üst kol: beyaz yuvarlak ortasında, adaya varır
    [.075, [10.2, -95.1], [12.6, -92.45], [15.2, -89.55], [17.7, -86.8], [20.2, -84.1]], [.075, [20.2, -84.1], [23.6, -87.5], [25.75, -89.5]], // alt kol ve adanın güneyinden dönen yol ver çizgisi
    [.17, [25.1, -96.2], [25.1, -93.0]], // Yavuz'dan çıkışta durma çizgisi
    [.06, [5.6, -103.35], [7.6, -101.9], [10.85, -99.65], [14.7, -98.3], [17.9, -97.62]], [.06, [23.1, -98.3], [26.2, -98.78], [30, -98.95], [35, -98.8], [42, -98.55], [50, -98.02], [60, -97.35], [72, -97.45]], // kaldırım boyunca kenar çizgisi
    [.06, [31.3, -93.85], [35, -93.75], [42, -93.45], [50, -92.95], [60, -92.25], [72, -92.35]]],
  daire: [16, -93.5, .52],
  /** yaya geçitleri: ilk çizginin ucu, çizgiler arası adım, çizgi boyunca birim yön, boylar */
  gecit: [{ o: [21.45, -84.72], a: [.592, .572], y: [.706, -.708], b0: 3.05, b1: 1.75, n: 6, w: .25 }, { o: [18.45, -97.3], a: [0, .87], y: [1, 0], b0: 4.1, b1: 4.1, n: 6, w: .24 }],
};
const f = (v) => { const s = String(+v.toFixed(3)); return /\./.test(s) ? s : s + '.'; };
/** gölgelendirici: p dünya xz, sonuç 0..1 boya */
export const KC_GLSL = (() => { let k = ''; for (const [w, ...P] of KC.cizgi) for (let i = 0; i < P.length - 1; i++) k += `c = max(c, kcC_(p, vec2(${P[i].map(f)}), vec2(${P[i + 1].map(f)}), ${f(w)}, fw)); `; const [dx, dz, dr] = KC.daire; k += `c = max(c, 1. - smoothstep(${f(dr)} - fw, ${f(dr)} + fw, length(p - vec2(${f(dx)}, ${f(dz)})))); `;
  for (const g of KC.gecit) { const L = Math.hypot(...g.a), n = [g.a[0] / L, g.a[1] / L]; k += `{ vec2 q = p - vec2(${g.o.map(f)}); float u = dot(q, vec2(${n.map(f)})) / ${f(L)}, v = dot(q, vec2(${g.y.map(f)})), i = clamp(floor(u + .5), 0., ${f(g.n - 1)}), b = mix(${f(g.b0)}, ${f(g.b1)}, i / ${f(g.n - 1)}); c = max(c, (1. - smoothstep(${f(g.w)} - fw * .6, ${f(g.w)} + fw * .6, abs(u - i) * ${f(L)})) * smoothstep(-fw, fw, v) * (1. - smoothstep(b - fw, b + fw, v))); } `; }
  return `float kcC_(vec2 p, vec2 a, vec2 b, float w, float fw){ vec2 d = b - a; float t = clamp(dot(p - a, d) / dot(d, d), 0., 1.), u = length(p - a - d * t); return (1. - smoothstep(w - fw * .6, w + fw * .6, u)) * min(1., w * 2.2 / max(fw, 1e-4)); }\nfloat kavCiz_(vec2 p){ if (p.x < 4. || p.x > 74. || p.y < -106. || p.y > -80.) return 0.; float fw = max(fwidth(p.x), fwidth(p.y)) * .7 + 1e-4, c = 0.; ${k}return c; }\n`; })();
