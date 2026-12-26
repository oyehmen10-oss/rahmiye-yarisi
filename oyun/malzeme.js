// Malzemeler: fiziksel tabanlı; hepsine dünya konumuna göre kir, aşınma ve gökyüzü görünürlüğü eklenir.
import { KC_GLSL } from './cizgiler.js';
import * as THREE from 'three';
export const G = { zaman: { value: 0 }, gv: { value: null }, gvMin: { value: new THREE.Vector3() }, gvBoy: { value: new THREE.Vector3(1, 1, 1) }, gvAc: { value: 0 }, gv2: { value: null }, gv2Min: { value: new THREE.Vector3() }, gv2Boy: { value: new THREE.Vector3(1, 1, 1) }, gv2Ac: { value: 0 }, golge: { value: null }, golge2: { value: null }, golgeM2: { value: new THREE.Matrix4() }, golge2Ac: { value: 0 } };
const yuk = new THREE.TextureLoader(); const bek = [];
export const hazir = () => Promise.all(bek);
let ANI = 8; export const aniAyar = (v) => { ANI = v; };
const onb = new Map();
function kaynak(ad, renkli) {
  const k = ad + (renkli ? '+' : '-'); if (onb.has(k)) return onb.get(k);
  let bit; bek.push(new Promise((r) => { bit = r; }));
  const t = yuk.load('/doku/' + ad, () => bit(), undefined, () => { console.error('doku yok', ad); bit(); });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = ANI; if (renkli) t.colorSpace = THREE.SRGBColorSpace; onb.set(k, t); return t;
}
const klon = [];
export function doku(ad, metre = 1, renkli = false, metreY = metre) {
  const a = kaynak(ad, renkli); if (metre === 1 && metreY === 1) return a;
  const k = ad + metre + '_' + metreY + renkli; if (onb.has(k)) return onb.get(k);
  const t = a.clone(); t.repeat.set(1 / metre, 1 / metreY); klon.push([t, a]); onb.set(k, t); return t;
}
export const klonlariGuncelle = () => { for (const [t] of klon) t.needsUpdate = true; };
const c = (h) => new THREE.Color(h);

const TEPE_BAS = 'varying vec3 vDunya; varying vec3 vDunyaN;\n';
const TEPE = `#include <project_vertex>
 { vec4 dp_ = vec4(transformed, 1.); vec3 dn_ = objectNormal;
 #ifdef USE_INSTANCING
  dp_ = instanceMatrix * dp_; dn_ = mat3(instanceMatrix) * dn_;
 #endif
  vDunya = (modelMatrix * dp_).xyz; vDunyaN = normalize(mat3(modelMatrix) * dn_); }`;
const PARCA_BAS = `#define YAMALI
varying vec3 vDunya; varying vec3 vDunyaN; uniform sampler2D tAsinma, tGenis; uniform highp sampler3D uGV, uGV2; uniform vec3 uGVmin, uGVboy, uGV2min, uGV2boy; uniform float uGVac, uGV2ac;
float karma_(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float gur_(vec2 p){ vec2 h = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(karma_(h), karma_(h + vec2(1., 0.)), f.x), mix(karma_(h + vec2(0., 1.)), karma_(h + 1.), f.x), f.y); }
float fbm_(vec2 p){ return gur_(p) * .52 + gur_(p * 2.13 + 7.1) * .27 + gur_(p * 4.3 + 3.7) * .14 + gur_(p * 8.9 + 1.3) * .07; }
/* ince çatlak: iki yumuşak alanın eş yükselti çizgisi */
float catlak_(vec2 p, float en){ float n = fbm_(p) - .5; float g = max(length(vec2(dFdx(n), dFdy(n))), 1e-5), fw = max(fwidth(p.x) + fwidth(p.y), 1e-5); float d = abs(n) / g; float px = en / fw * 1.4; return (1. - smoothstep(max(px * .5, .55), max(px * .5, .55) + .9, d)) * min(1., px * 1.6 + .12); }
`;
const GV = `#include <aomap_fragment>
 if (uGVac > .5) { vec3 gn_ = normalize(vDunyaN); vec3 gp_ = (vDunya + gn_ * GVKAY - uGVmin) / uGVboy; vec3 ic_ = step(vec3(0.), gp_) * step(gp_, vec3(1.));
  float gv_ = 1.; if (ic_.x * ic_.y * ic_.z > .5) gv_ = texture(uGV, gp_).r; else if (uGV2ac > .5) { vec3 gq_ = (vDunya + gn_ * (GVKAY + .35) - uGV2min) / uGV2boy; vec3 id_ = step(vec3(0.), gq_) * step(gq_, vec3(1.)); if (id_.x * id_.y * id_.z > .5) gv_ = texture(uGV2, gq_).r; } float pay_ = GVKAY > .2 ? max(.34, .56 + .44 * gn_.y) : .8;
  gv_ = clamp(gv_ / pay_, 0., 1.); gv_ = GVTAB + (1. - GVTAB) * gv_ * mix(gv_, 1., .55);
  reflectedLight.indirectDiffuse *= gv_; reflectedLight.indirectSpecular *= gv_; }`;

// gölge: donanımlı karşılaştırma ile 9 örnek (yumuşak ve ucuz)
THREE.ShaderChunk.shadowmap_pars_fragment = THREE.ShaderChunk.shadowmap_pars_fragment.replace('float getShadow(', 'float eskiGolge_(') + `
#ifndef GOLGE_DIS
 #define GOLGE_DIS 1.
#endif
#ifdef USE_SHADOWMAP
 uniform highp sampler2DShadow uGolge;
 #ifdef YAMALI
 uniform highp sampler2DShadow uGolge2; uniform mat4 uGolgeM2; uniform float uGolge2Ac;
 float uzakGolge_() { if (uGolge2Ac < .5) return GOLGE_DIS; vec3 q = (uGolgeM2 * vec4(vDunya, 1.)).xyz; if (q.x < .002 || q.x > .998 || q.y < .002 || q.y > .998 || q.z > 1.) return GOLGE_DIS; q.z -= .0011; float e = 1. / 4096.; return .2 * (texture(uGolge2, q) + texture(uGolge2, q + vec3(e, e * .4, 0.)) + texture(uGolge2, q + vec3(-e, -e * .4, 0.)) + texture(uGolge2, q + vec3(-e * .4, e, 0.)) + texture(uGolge2, q + vec3(e * .4, -e, 0.))); }
 #else
 float uzakGolge_() { return GOLGE_DIS; }
 #endif
 float getShadow( sampler2D sm_, vec2 boy_, float guc_, float yan_, float yari_, vec4 sc_ ) { vec3 q = sc_.xyz / sc_.w; q.z += yan_;
 #ifdef GOLGE_KAY
  q.z += GOLGE_KAY;
 #endif
  vec2 kn_ = min(q.xy, 1. - q.xy); float k_ = smoothstep(.004, .07, min(kn_.x, kn_.y)); if (k_ <= 0. || q.z > 1.) return mix(1., uzakGolge_(), guc_); vec2 e = yari_ / boy_; float s = texture(uGolge, q) * 2.;
  s += texture(uGolge, q + vec3(e.x, e.y * .3, 0.)) + texture(uGolge, q + vec3(-e.x, -e.y * .3, 0.)) + texture(uGolge, q + vec3(-e.x * .3, e.y, 0.)) + texture(uGolge, q + vec3(e.x * .3, -e.y, 0.)) + texture(uGolge, q + vec3(e.x * .85, -e.y * .85, 0.) * .62) + texture(uGolge, q + vec3(-e.x * .85, e.y * .85, 0.) * .62); s *= .125; if (k_ < 1.) s = mix(uzakGolge_(), s, k_); return mix(1., s, guc_); }
#endif
`;
export function yama(m, o = {}) {
  const tanim = [];
  const U = { tAsinma: { value: kaynak('asinma.png') }, tGenis: { value: kaynak('genis.png') }, uGV: G.gv, uGVmin: G.gvMin, uGVboy: G.gvBoy, uGVac: G.gvAc, uGV2: G.gv2, uGV2min: G.gv2Min, uGV2boy: G.gv2Boy, uGV2ac: G.gv2Ac, uZaman: G.zaman, uGolge: G.golge, uGolge2: G.golge2, uGolgeM2: G.golgeM2, uGolge2Ac: G.golge2Ac }; m.userData.yama = 1;
  let bas = '', son = '', tepeBas = '', tepeOrt = '';
  if (o.kir) { // yere yakın sıçrama, akma izi, geniş ton farkı
    const k = { yer: 0, boy: .5, guc: .5, renk: 0x5b5142, akis: .18, makro: .12, akisTepe: 99, ...o.kir };
    Object.assign(U, { kYer: { value: k.yer }, kBoy: { value: k.boy }, kGuc: { value: k.guc }, kRenk: { value: c(k.renk) }, kAkis: { value: k.akis }, kMak: { value: k.makro } });
    bas += 'uniform float kYer, kBoy, kGuc, kAkis, kMak; uniform vec3 kRenk;\n';
    son += `{ float du = abs(vDunyaN.y); vec2 dv = mix(vec2(vDunya.x + vDunya.z, vDunya.y), vDunya.xz, step(.7, du));
      vec3 g1 = texture2D(tGenis, dv * .11).rgb; vec3 a1 = texture2D(tAsinma, dv * .55).rgb; float ak = texture2D(tAsinma, vec2(dv.x * .31, dv.y * .12)).b;
      diffuseColor.rgb *= 1. + (g1.r - .5) * 2. * kMak;
      float yk = (vDunya.y - kYer) / kBoy + (a1.r - .5) * .9 + (g1.g - .5) * .6; float t = (1. - smoothstep(0., 1., yk)) * kGuc * (1. - du * .5);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * .35 + kRenk * .55, t);
      float s = smoothstep(.70, .99, ak) * smoothstep(.25, .8, g1.b + .15) * kAkis * (1. - du); diffuseColor.rgb *= mix(vec3(1.), vec3(.45, .42, .36), s);
      roughnessFactor = mix(roughnessFactor, 1., max(t, s) * .7); }\n`;
  }
  if (o.asinma) { // boya dökülmesi: altından başka renk görünür
    const k = { oran: .3, alt: 0x8f8a80, olcek: .8, dipte: .3, dipBoy: .4, yer: 0, puruz: .95, metal: 0, kenar: .06, ...o.asinma };
    Object.assign(U, { aOran: { value: k.oran }, aAlt: { value: c(k.alt) }, aOlc: { value: k.olcek }, aDip: { value: new THREE.Vector4(k.dipte, k.dipBoy, k.yer, k.puruz) }, aMet: { value: k.metal }, aKen: { value: k.kenar } });
    bas += 'uniform float aOran, aOlc, aMet, aKen; uniform vec3 aAlt; uniform vec4 aDip;\n';
    son = `{ float du = abs(vDunyaN.y); vec2 dv = mix(vec2(vDunya.x + vDunya.z, vDunya.y), vDunya.xz, step(.7, du)) * aOlc;
      vec3 q = texture2D(tAsinma, dv + vec2(.37, .11)).rgb; vec3 q2 = texture2D(tAsinma, dv * 3.7).rgb; float n = q.r * .72 + q2.g * .28; float e = aOran + aDip.x * (1. - smoothstep(0., aDip.y, vDunya.y - aDip.z));
      ${k.instans ? 'e *= mix(.35, 1.7, karma_(floor(vDunya.xz * 1.9)));' : ''}
      e = e * .8 + .06; float m = 1. - smoothstep(e - aKen * .35, e + aKen * .35, n); float cizgi = smoothstep(e + aKen, e, n) * (1. - m);
      vec3 alt = aAlt * (.72 + .56 * q2.r); diffuseColor.rgb = mix(diffuseColor.rgb * (1. - .22 * cizgi), alt, m); roughnessFactor = mix(roughnessFactor, aDip.w, m); metalnessFactor = mix(metalnessFactor, aMet, m); }\n` + son;
  }
  if (o.kod) son += o.kod; if (o.kodBas) bas += o.kodBas; if (o.uniform) Object.assign(U, o.uniform);
  if (o.tepeBas) tepeBas = o.tepeBas; if (o.tepe) tepeOrt = o.tepe;
  const gvKay = (o.gvKay ?? .34).toFixed(2), gvTab = (o.gvTab ?? .13).toFixed(2);
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U);
    s.vertexShader = TEPE_BAS + tepeBas + s.vertexShader.replace('#include <project_vertex>', TEPE);
    if (tepeOrt) s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + tepeOrt);
    s.fragmentShader = PARCA_BAS + bas + s.fragmentShader.replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n' + son).replace('#include <aomap_fragment>', GV.replaceAll('GVKAY', gvKay).replaceAll('GVTAB', gvTab));
    if (o.parca) s.fragmentShader = o.parca(s.fragmentShader);
  };
  const an = [gvKay, gvTab, bas, son, tepeOrt, o.parca ? 'p' + (o.ad || '') : ''].join('|'); m.customProgramCacheKey = () => an; return m;
}
const S = (p) => new THREE.MeshStandardMaterial({ vertexColors: true, ...p });
const nv = (v) => new THREE.Vector2(v, v);
// ---- hazır malzemeler ----
/** yalnız rengi farklı malzemeler toplu çizimde beyaz olanla ortak kullanılır, renk köşelere yazılır */
const boyali = (m, f) => { m.userData.orta ??= f; return m; };
const mem = new Map(); const bir = (ad, f) => { if (!mem.has(ad)) { const m = f(); m.name = ad; mem.set(ad, m); } return mem.get(ad); };
export const sivaM = (renk, o = {}) => boyali(bir('siva' + renk + JSON.stringify(o), () => yama(S({ color: renk, map: doku('siva_renk.jpg', 1.6, true), normalMap: doku('siva_normal.jpg', 1.6), normalScale: nv(o.kaba ?? .8), roughness: .9 }), { kir: { boy: .55, guc: .55, akis: .22, ...(o.kir || {}) }, asinma: o.asinma })), () => sivaM(0xffffff, o));
export const betonM = (renk = 0xffffff, o = {}) => boyali(bir('beton' + renk + JSON.stringify(o), () => yama(S({ color: o.acik ? new THREE.Color(1.55, 1.53, 1.46) : renk, map: doku('beton_renk.jpg', 2, true), normalMap: doku('beton_normal.jpg', 2), normalScale: nv(1), roughness: .93 }), { kir: { boy: .3, guc: .4, akis: .3, makro: .16, ...(o.kir || {}) }, asinma: o.asinma })), () => betonM(0xffffff, o));
export const boyaliBeton = (renk, o = {}) => boyali(bir('bb' + renk + JSON.stringify(o), () => yama(S({ color: renk, normalMap: doku('beton_normal.jpg', 2), normalScale: nv(.8), roughness: .82 }), { kir: { boy: .25, guc: .45, akis: .25, makro: .1, ...(o.kir || {}) }, asinma: { alt: 0x97928a, oran: .28, ...(o.asinma || {}) } })), () => boyaliBeton(0xffffff, o));
export const metalM = (renk, o = {}) => boyali(bir('metal' + renk + JSON.stringify(o), () => yama(S({ color: renk, roughness: o.puruz ?? .46, metalness: o.metal ?? .0, normalMap: doku('siva_normal.jpg', 2.6), normalScale: nv(o.kaba ?? .10) }), { kir: { boy: .35, guc: .35, akis: .3, makro: .08, ...(o.kir || {}) }, asinma: o.asinma })), () => metalM(0xffffff, o));
export const galvaniz = () => bir('galvaniz', () => yama(S({ color: 0x9aa1a4, roughness: .52, metalness: .62, normalMap: doku('siva_normal.jpg', 1.1), normalScale: nv(.12) }), { kir: { boy: .5, guc: .3, akis: .35, makro: .16 }, asinma: { alt: 0x7b5a40, oran: .015, dipte: .06, dipBoy: .5, puruz: .95, kenar: .1 } }));
export const plastik = (renk, puruz = .5) => boyali(bir('plastik' + renk + puruz, () => yama(S({ color: renk, roughness: puruz, normalMap: doku('siva_normal.jpg', .5), normalScale: nv(.12) }), { kir: { boy: .4, guc: .25, akis: .2, makro: .06 } })), () => plastik(0xffffff, Math.round(puruz * 5) / 5));
export const dograma = (renk, puruz = .42) => boyali(bir('dog' + renk + puruz, () => yama(S({ color: renk, roughness: puruz }), { kir: { yer: -9, boy: .1, guc: 0, akis: .12, makro: .05 }, gvKay: .3 })), () => dograma(0xffffff, Math.round(puruz * 5) / 5));
export const cam = () => bir('cam', () => yama(new THREE.MeshStandardMaterial({ color: 0x0c1412, roughness: .05, metalness: 0, transparent: true, opacity: .30, premultipliedAlpha: true, depthWrite: false }), { ad: 'cam', gvKay: .5, kod: '{ float t_ = texture2D(tGenis, (vDunya.xz + vDunya.yy) * .37).g; roughnessFactor = .03 + .12 * t_; }\n',
  parca: (f) => f.replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n material.specularColor = vec3(.09); material.specularF90 = 1.;').replace('#include <premultiplied_alpha_fragment>', '') }));
export const perdeM = () => kan(bir('perde', () => yama(S({ color: 0xe9e6dc, roughness: .95, side: THREE.DoubleSide }), { gvKay: .1 })));
/** İçine girilen ev: bu kutuların içinde kalan sahte içler (karanlık oda, perde, vitrin resmi) ve kapı kanatları çizilmez, yerlerine gerçek oda gelir. A: merkez x, z, cos, sin · B: yarı en, yarı boy, üst, solma */
export const IC_U = { uIcA: { value: [0, 1, 2].map(() => new THREE.Vector4()) }, uIcB: { value: [0, 1, 2].map(() => new THREE.Vector4()) } };
const IC_KES = 'uniform vec4 uIcA[3], uIcB[3]; void icKes_(){ for (int i = 0; i < 3; i++) { vec4 b = uIcB[i]; if (b.w <= 0.) continue; vec2 q = vDunya.xz - uIcA[i].xy; q = vec2(q.x * uIcA[i].z - q.y * uIcA[i].w, q.x * uIcA[i].w + q.y * uIcA[i].z); if (abs(q.x) < b.x && abs(q.y) < b.y && vDunya.y < b.z && karma_(gl_FragCoord.xy + 7.) < b.w) discard; } }\n';
export const kan = (m) => m.userData.kan ? m : bir('kan_' + m.uuid, () => { const k = m.clone(); k.userData = { yama: 1, kan: m }; k.onBeforeCompile = (s, r) => { m.onBeforeCompile(s, r); Object.assign(s.uniforms, IC_U); s.fragmentShader = s.fragmentShader.replace('void main() {', IC_KES + 'void main() {\n icKes_();'); }; const a = m.customProgramCacheKey; k.customProgramCacheKey = () => a() + '|kan'; if (m.userData.orta) k.userData.orta = () => kan(m.userData.orta()); return k; });
export const karanlik = () => kan(bir('karanlik', () => yama(S({ color: 0x3a332c, roughness: 1 }), { gvKay: .1 })));
export const tahtaM = (renk = 0xffffff, o = {}) => boyali(bir('tahta' + renk + JSON.stringify(o), () => yama(S({ color: new THREE.Color(renk).multiplyScalar(o.isik ?? 1), map: doku('tahta_renk.jpg', 2, true), normalMap: doku('tahta_normal.jpg', 2), normalScale: nv(1.1), roughness: .9 }), { kir: { yer: o.yer ?? -9, boy: .4, guc: .3, akis: .3, makro: .14 } })), () => tahtaM(0xffffff, o));
export const ahsapBoya = (renk, o = {}) => boyali(bir('ahsap' + renk + JSON.stringify(o), () => yama(S({ color: renk, roughness: .62, normalMap: doku('tahta_normal.jpg', 1.3), normalScale: nv(.35) }), { kir: { yer: -9, boy: .1, guc: 0, akis: .25, makro: .12 }, asinma: o.asinma })), () => ahsapBoya(0xffffff, o));
export const tuglaM = (o = {}) => bir('tugla' + JSON.stringify(o), () => yama(S({ color: o.ton ? new THREE.Color(...o.ton) : 0xffffff, map: doku('tugla_renk.jpg', o.o || 1.1, true, (o.o || 1.1) * 1.018), normalMap: doku('tugla_normal.jpg', o.o || 1.1, false, (o.o || 1.1) * 1.018), normalScale: nv(1.2), roughness: .82 }), { kir: { boy: .3, guc: .35, akis: .2 } }));
export const kiremitM = (o = {}) => bir('kiremit' + JSON.stringify(o), () => yama(S({ roughness: .88, side: THREE.DoubleSide, normalMap: doku('siva_normal.jpg', .7), normalScale: nv(.55) }), { kir: { yer: -9, boy: .1, guc: 0, akis: 0, makro: .22 }, uniform: { yosun: { value: o.yosun ?? .3 } }, kodBas: 'uniform float yosun;\n',
  kod: `{ vec3 a = texture2D(tAsinma, vDunya.xz * .9 + vDunya.y * .3).rgb; vec3 b = texture2D(tAsinma, vDunya.xz * 3.1).rgb; vec3 g = texture2D(tGenis, vDunya.xz * .09).rgb; float l = smoothstep(1. - yosun * .55, 1. - yosun * .55 + .08, b.g * .55 + a.r * .45 + (g.g - .5) * .3);
   diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.20, .17, .13), vec3(.30, .28, .22), b.r), l * .55); diffuseColor.rgb *= 1. - .35 * smoothstep(.45, 1., a.g * .5 + g.b * .5) * (.4 + yosun); }\n` }));
export const file = (renk) => boyali(bir('file' + renk, () => { const m = S({ color: renk, roughness: .95, side: THREE.DoubleSide }); return yama(m, { ad: 'file', kir: { boy: .3, guc: .2, akis: .1, makro: .2 }, kod: '{ vec2 q = vec2(vDunya.x + vDunya.z, vDunya.y) * 230.; float u = .5 + .5 * sin(q.x) * sin(q.y); float yk = clamp(1. - length(fwidth(q)) * .25, 0., 1.); diffuseColor.rgb *= mix(.92, .62 + .6 * u, yk); }\n' }); }), () => file(0xffffff));


// Kilit taşı: her taşın rengi kimliğinden gelir, bu yüzden doku tekrarı görünmez. uv metre cinsinden.
export function parkeM(o = {}) {
  return bir('parke' + JSON.stringify(o), () => { const m = S({ map: doku('parke_renk.jpg', 1.8, true), normalMap: doku('parke_normal.jpg', 1.8), normalScale: nv(1.0), roughness: 1, roughnessMap: doku('parke_veri.jpg', 1.8) });
    return yama(m, { ad: 'parke', gvKay: .3, uniform: { tVeri: { value: doku('parke_veri.jpg', 1.8) }, pAy: { value: new THREE.Vector4(o.kizil ?? .3, o.yosun ?? .5, o.yarim ?? 2.4, o.yol ? 1 : 0) } }, tepeBas: 'varying vec2 vM;\n', tepe: 'vM = uv;',
      kodBas: 'varying vec2 vM; uniform sampler2D tVeri; uniform vec4 pAy;\nfloat dalga_(float u){ return clamp((abs(fract(u) * 2. - 1.) * 2. - 1.) * 1.9, -1., 1.); }\n',
      kod: `{ vec2 P = vec2(vM.x, -vM.y);
        float L = .225, W = .1125; float yy = P.y - .0105 * dalga_(P.x / L); float r = floor(yy / W); float fy = yy - r * W; float xx = P.x - mod(r, 2.) * L * .5 - .006 * dalga_(fy / W); float cc = floor(xx / L);
        float sira = r; vec2 id = vec2(cc, sira); float h1 = karma_(id + 7.3), h2 = karma_(id * 1.7 + 91.), h3 = karma_(id * .73 + 13.7);
        vec3 v = texture2D(tVeri, vMapUv).rgb; float derz = v.b; vec3 g = texture2D(tGenis, vDunya.xz * .07).rgb; vec3 g2 = texture2D(tGenis, vDunya.xz * .31 + .4).rgb; vec3 a = texture2D(tAsinma, vDunya.xz * .8).rgb;
        vec3 tas = diffuseColor.rgb; float ton = .80 + .30 * h1; tas *= ton * mix(vec3(1.02, 1., .95), vec3(.96, .99, 1.02), h2);
        float bolge = smoothstep(.52, .70, g.g * .6 + g2.r * .4); float des = step(.55, fract((cc + sira * .5) / 9. + .1 * floor(sira / 7.))); float kz = step(1. - pAy.x * mix(.10, .95, bolge * mix(.6, 1., des)), h3);
        tas = mix(tas, tas * vec3(1.22, .80, .70), kz * .85);
        float yan = pAy.w > .5 ? smoothstep(pAy.z * .52, pAy.z, abs(vM.x)) : .5; float iz = pAy.w > .5 ? exp(-pow((abs(vM.x) - .78) / .38, 2.)) : 0.;
        tas *= 1. - .10 * iz; tas *= .86 + .28 * g.r; // tekerlek izi, geniş ton
        float leke = smoothstep(.78, .97, a.r * .6 + g2.b * .4); tas *= 1. - .30 * leke; // yağ, nem
        float toz = smoothstep(.35, .95, g2.g * .5 + a.r * .25 + yan * .45); tas = mix(tas, vec3(.30, .265, .205), toz * .42 * (.35 + yan));
        float yes = smoothstep(.62 - .35 * pAy.y, .95 - .3 * pAy.y, g.b * .35 + a.g * .3 + yan * .45); vec3 der = mix(vec3(.105, .092, .070), vec3(.085, .115, .030) * (.7 + .8 * a.g), yes); der = mix(der, vec3(.27, .24, .19), .35 * (1. - yes) * g2.r);
        tas = mix(tas, vec3(.12, .145, .055), smoothstep(.70, 1., yes * .6 + a.r * .5) * yan * .55);
        diffuseColor.rgb = mix(tas, der, smoothstep(.15, .75, derz) * .92); roughnessFactor = clamp(roughnessFactor * (1. - .10 * iz * (1. - derz)) - .16 * leke, .3, 1.); }\n` }); });
}
// Yükseklikten kabartma: kod bloğu yk_ değerini metre olarak doldurur
const KABART_BAS = 'float yk_ = 0.;\n';
const kabart = (guc = 1) => (f) => f.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
 { vec3 sx_ = dFdx(-vViewPosition), sy_ = dFdy(-vViewPosition); vec3 r1_ = cross(sy_, normal), r2_ = cross(normal, sx_); float dt_ = dot(sx_, r1_); vec3 gr_ = sign(dt_) * (dFdx(yk_) * r1_ + dFdy(yk_) * r2_) * ${guc.toFixed(2)}; normal = normalize(abs(dt_) * normal - gr_); }`);
// Çimenli toprak. tip: x sürülmüş toprak, y çakıl-toprak avlu, z köy içi (parsel deseni kapalı), w bakımlı çim
export function zeminM() {
  return bir('zemin', () => { const m = S({ map: doku('zemin/leafy_grass_diff_2k.jpg', 3.1, true), normalMap: doku('zemin/leafy_grass_nor_gl_2k.jpg', 3.1), roughness: .97 });
    return yama(m, { ad: 'zemin', gvKay: .3, tepeBas: 'attribute vec4 tip; varying vec4 vTip;\n', tepe: 'vTip = tip;', uniform: { tCim: { value: doku('zemin/Grass003_2K-JPG_Color.jpg', 1, true) }, tTop: { value: doku('zemin/Ground037_2K-JPG_Color.jpg', 1, true) } }, kodBas: `uniform sampler2D tCim, tTop; varying vec4 vTip;
vec4 parsel_(vec2 p){ p = mat2(.83, .56, -.56, .83) * p; vec2 b = vec2(96., 58.); float sr = floor(p.y / b.y); p.x += 41. * karma_(vec2(sr, 3.)) ; vec2 h = vec2(floor(p.x / b.x), sr), f = p / b - h; vec2 k = min(f, 1. - f) * b; float kn = min(k.x, k.y); return vec4(karma_(h + 5.), karma_(h * 1.7 + 11.), kn, f.y * b.y); }\n`,
      kod: `{ float uz = smoothstep(18., 95., length(vViewPosition)); vec3 g = texture2D(tGenis, vDunya.xz * .045).rgb, g2 = texture2D(tGenis, vDunya.xz * .021 + .3).rgb, g3 = texture2D(tGenis, vDunya.xz * .0043 + .7).rgb; g = mix(g, vec3(.5), uz * .8); g2 = mix(g2, vec3(.5), uz * .55);
        vec3 cim = texture2D(tCim, vDunya.xz * .55).rgb, cim2 = texture2D(tCim, vDunya.zx * .113 + .37).rgb, top = texture2D(tTop, vDunya.xz * .43).rgb, top2 = texture2D(tTop, vDunya.zx * .09).rgb;
        vec3 a = mix(diffuseColor.rgb * vec3(.44, .66, .34), cim * vec3(1.05, 1.35, .9), smoothstep(.15, .55, g.g) * .8 + .1); a *= .72 + .56 * dot(cim2, vec3(.55, 1.6, .6)); a = mix(a, top * vec3(.42, .54, .36), smoothstep(.84, 1., g.r * .7 + g2.b * .3) * .4 * (1. - uz)); a *= .90 + .20 * g2.g; a = mix(a, a * vec3(1.14, 1.04, .82), smoothstep(.55, .95, g2.r) * .4); a *= mix(vec3(1.18, 1.14, 1.05), vec3(1.62, 1.40, 1.30), uz);
        // uzaktaki tarlalar: her parselin kendi rengi, kenarında çalı sırası
        float dis = 1. - vTip.z; if (dis > .01) { vec4 q = parsel_(vDunya.xz); vec3 t = q.x < .30 ? vec3(.72, .95, .62) : q.x < .52 ? vec3(1.12, 1.04, .68) : q.x < .72 ? vec3(.88, 1.10, .70) : q.x < .86 ? vec3(1.42, 1.20, .76) : vec3(1.28, .95, .72); t *= .82 + .36 * q.y; float kn = smoothstep(.6, 3.4, q.z + (g3.r - .5) * 3.); float sira = mix(1., .93 + .14 * smoothstep(.3, .7, abs(fract(q.w * .28) - .5) * 2.), 1. - smoothstep(.15, .6, fwidth(q.w) * .28)); vec3 u = a * t * sira; u *= .80 + .40 * g3.g; u = mix(a * vec3(.50, .58, .45), u, kn); a = mix(a, u, dis); }
        vec3 tarla = top * vec3(.52, .40, .31) * (.70 + .7 * top2.g); { float sr = fract((vDunya.x * .83 + vDunya.z * .56) * 1.35 + (g2.r - .5) * .4); float f = 1. - smoothstep(.12, .45, fwidth(vDunya.x + vDunya.z)); tarla *= mix(1., .74 + .42 * smoothstep(.1, .5, abs(sr - .5) * 2.), f); }
        a = mix(a, tarla, smoothstep(.25, .75, vTip.x + (g.r - .5) * .35)); vec3 cakil = mix(top * vec3(.95, .92, .86), vec3(.34, .32, .28), .45) * (.8 + .4 * top2.r); { float km = clamp((vColor.r - 1.) * 3.6, 0., 1.); vec3 kum = vec3(.50, .278, .118) * (.70 + .34 * g.g + .26 * g2.r) * (.80 + .42 * dot(top, vec3(.5, .5, .5))); kum = mix(kum, kum * vec3(.72, .70, .68), smoothstep(.62, .82, g2.b)); cakil = mix(cakil, kum, km); } a = mix(a, cakil, smoothstep(.3, .8, vTip.y + (g.g - .5) * .55)); a = mix(a, a * vec3(.80, 1.10, .72), vTip.w);
        diffuseColor.rgb = a; }\n` }); });
}
/** avlu betonu: yatay dökülmüş; derzli, çatlaklı, lekeli */
export const betonZeminM = () => bir('betonZemin', () => yama(S({ color: 0xffffff, roughness: .92, normalMap: doku('siva_normal.jpg', .62), normalScale: nv(.55) }), { ad: 'bz', gvKay: .3, kodBas: KABART_BAS, kod: `{ vec2 p = vDunya.xz; vec3 a = texture2D(tAsinma, p * .83).rgb, b = texture2D(tAsinma, p.yx * 3.3 + .2).rgb, c = texture2D(tAsinma, p * 11.).rgb, g = texture2D(tGenis, p * .11).rgb, g2 = texture2D(tGenis, p.yx * .037).rgb;
  vec3 r = vec3(.44, .425, .39) * (.86 + .14 * b.g + .14 * c.r); r *= .86 + .28 * g.r; vec2 q = mat2(.978, -.208, .208, .978) * p; vec2 dq = abs(fract(q / 3.1) - .5) * 3.1; float dz = 1.55 - max(dq.x, dq.y); float fw = max(fwidth(q.x) + fwidth(q.y), .004); float derz = 1. - smoothstep(.006, .010 + fw, dz); r *= 1. - .55 * derz * min(1., .03 / fw); r *= .93 + .14 * karma_(floor(q / 3.1 + .5));
  float cat = 0.; { float fw = length(fwidth(p)) * .6 + 1e-5; for (int k = 0; k < 2; k++) { float kk = float(k); vec2 e = k == 0 ? vec2(.88, .47) : vec2(-.42, .91); float u = dot(p, e) + (gur_(p * .7 + kk * 13.) - .5) * 1.1 + (gur_(p * 3.1 + kk * 7.) - .5) * .26 + (gur_(p * 11. + kk * 5.) - .5) * .06, c1 = floor(u / 4.3), h1 = karma_(vec2(c1, 3. + kk * 11.)); float v = dot(p, vec2(-e.y, e.x)); float w = abs(u - (c1 + .3 + .4 * h1) * 4.3); cat = max(cat, (1. - smoothstep(.0025, .0025 + fw * 1.1, w)) * min(1., .006 / fw + .05) * step(.45, h1) * smoothstep(.45, .55, gur_(vec2(v * .22, c1 * 5.7 + kk)))); } } r *= 1. - .55 * cat; float leke = smoothstep(.50, .78, fbm_(p * .9 + 11.)); r *= 1. - .17 * leke; r *= 1. - .30 * smoothstep(.66, .80, fbm_(p * 1.7 + 31.)); r = mix(r, vec3(.27, .25, .195), smoothstep(.45, .85, fbm_(p * .37 + 3.)) * .32); r = mix(r, vec3(.10, .125, .05), derz * smoothstep(.5, .8, g2.r) * .6);
  diffuseColor.rgb *= r; yk_ = -.004 * derz - .002 * cat; roughnessFactor -= .12 * leke; }\n`, parca: kabart() }));
/** çizgili asfalt. tur: izmit (dört şerit) | tabiat | yan. gecit: yaya geçidi yerleri (yol metresi) */
export const asfaltYolM = (tur, gecit, kes) => bir('asfaltYol' + tur, () => yama(S({ color: tur === 'izmit' || tur === 'kavsak' ? 0x64656a : 0x63625f, roughness: .92, normalMap: doku('siva_normal.jpg', .55), normalScale: nv(.9) }), { ad: 'asf' + tur, gvKay: .3, kir: { yer: -9, guc: 0, akis: 0, makro: .14 }, tepeBas: 'varying vec2 vM;\n', tepe: 'vM = uv;', kodBas: KABART_BAS + (tur === 'tabiat' ? '' : KC_GLSL) + 'varying vec2 vM;\nfloat cz_(float x, float w){ float f = fwidth(x); return (1. - smoothstep(w - f * .6, w + f * .6, abs(x))) * min(1., w * 2.2 / max(f, 1e-4)); }\nfloat cz2_(float u, float en, float fw){ return (1. - smoothstep(en * .5, en * .5 + fw * 1.1, abs(u))) * min(1., en / fw * 1.1 + .05); }\nfloat ks_(float s, float p, float o){ float t = fract(s / p) * p, f = fwidth(s) + .02; return smoothstep(0., f, t) * (1. - smoothstep(o, o + f, t)); }\n',
  kod: `{ vec3 a = texture2D(tAsinma, vDunya.xz * 1.7).rgb, b = texture2D(tAsinma, vDunya.xz * 7.).rgb, g = texture2D(tGenis, vDunya.xz * .06).rgb, g2 = texture2D(tGenis, vDunya.zx * .21).rgb; float d = vM.x, s = vM.y; diffuseColor.rgb *= .80 + .28 * b.g + .16 * a.r;
   ${tur === 'kavsak' ? '' : tur === 'izmit' ? 'float iz = exp(-pow((abs(abs(d) - 4.45) - .85) / .32, 2.)) + exp(-pow((abs(abs(d) - 1.6) - .8) / .32, 2.)); diffuseColor.rgb *= 1. - .10 * min(1., iz);' : 'float iz = exp(-pow((abs(d) - .85) / .35, 2.)); diffuseColor.rgb *= 1. + .10 * iz; float kn = smoothstep(2.1, 3.1, abs(d) + (g2.r - .5) * 1.3);' + (tur === 'yan' ? ' { vec2 kp = vDunya.xz; float kg = (1. - smoothstep(30., 50., kp.x)) * step(20., kp.x) * step(-106., kp.y) * step(kp.y, -86.); diffuseColor.rgb *= mix(vec3(1.), vec3(1.02, 1.06, 1.24), kg); kn *= 1. - .8 * kg; }' : '') + ' diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.27, .245, .20) * (.8 + .4 * a.g), kn * .55);'}
   { vec2 yp = vec2(d * .5, s * .13); float h = karma_(floor(yp + .5)); float ym = step(${tur === 'kavsak' ? '.975' : tur === 'izmit' ? '.90' : '.80'}, h); vec2 q = abs(fract(yp + .5) - .5); ym *= step(max(q.x, q.y), .36 + .1 * karma_(floor(yp + .5) + 7.)); diffuseColor.rgb *= 1. - .22 * ym; }
   float fw = length(vec2(fwidth(d), fwidth(s))) * .8 + 1e-5, YR = ${tur === 'kavsak' ? '12.' : tur === 'izmit' ? '5.9' : '3.1'}, cat = 0.;
   { float c0 = floor(s / 13.); for (int q = -1; q <= 1; q++) { float c1 = c0 + float(q), h1 = karma_(vec2(c1, 3.)), h2 = karma_(vec2(c1, 8.)), h3 = karma_(vec2(c1, 21.)); float yo = h3 > .5 ? 1. : -1.; float u = s - (c1 + .5) * 13. - (h1 - .5) * 9. - d * (h3 - .5) * .5 - (gur_(vec2(d * .8, c1 * 7.3)) - .5) * 1.3 - (gur_(vec2(d * 3.7, c1 * 3.1)) - .5) * .30 - (gur_(vec2(d * 13., c1 * 5.1)) - .5) * .06; float uz = smoothstep(0., .5, (h2 * 2.6 - 1.) * YR - d * yo); cat = max(cat, cz2_(u, .013 * (.5 + h2), fw) * uz * step(.28, h2)); } }
   for (int k = 0; k < 2; k++) { float kk = float(k), u = d - (kk * 2. - 1.) * YR * .47 - (gur_(vec2(s * .21, 5. + kk * 9.)) - .5) * 1.1 - (gur_(vec2(s * 1.1, kk + 2.)) - .5) * .26 - (gur_(vec2(s * 5.3, kk + 31.)) - .5) * .06; cat = max(cat, cz2_(u, .014, fw) * smoothstep(.56, .66, gur_(vec2(s * .055, kk * 9. + 1.)))); }
   { float yer = smoothstep(.70, .80, gur_(vec2(d * .42 + 3., s * .19))); if (yer > .01) { vec2 pp = vec2(d, s * .82) * 8.6 + (vec2(gur_(vec2(d, s) * 3.), gur_(vec2(s, d) * 3. + 5.)) - .5) * 1.5 + (vec2(gur_(vec2(d, s) * 14.), gur_(vec2(s, d) * 14. + 5.)) - .5) * .45; vec2 hh = floor(pp), ff = fract(pp); float A = 9., B = 9.; for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { vec2 gg = vec2(i, j); vec2 oo = vec2(karma_(hh + gg), karma_(hh + gg + 37.7)); float dd = length(gg + oo - ff); if (dd < A) { B = A; A = dd; } else B = min(B, dd); } cat = max(cat, cz2_((B - A) * .058, .0036, fw) * yer * (.18 + .55 * smoothstep(.35, .7, gur_(vec2(d, s) * 1.9 + 9.)))); diffuseColor.rgb *= 1. - .06 * yer; } }
   diffuseColor.rgb *= 1. - .46 * cat; yk_ = -.004 * cat;
   float c = 0.; ${tur === 'izmit' ? 'c = cz_(d, .06); c = max(c, cz_(abs(d) - 3.75, .055) * ks_(s, 4.5, 1.5)' + (kes ? ` * (1. - step(${kes[0].toFixed(2)}, s) * step(s, ${kes[1].toFixed(2)}) * step(0., d))` : '') + ');' : ''}
   ${gecit.map((q) => `if (abs(s - ${q.toFixed(2)}) < 3.4) { float u = s - ${q.toFixed(2)}; c *= step(2.6, abs(u)); float bz = smoothstep(0., .03, fract(d) - .02) * (1. - smoothstep(.5, .53, fract(d))); c = max(c, bz * step(abs(u), 1.7) * step(abs(d), ${tur === 'izmit' ? '5.6' : '2.9'})); ${tur === 'izmit' ? `c = max(c, step(abs(abs(u) - 2.75), .18) * step(abs(d), 5.6) * step(0., d * u));` : ''} }`).join('\n   ')}
   ${tur === 'tabiat' ? '' : 'c = max(c, kavCiz_(vDunya.xz));'} c *= smoothstep(.20, .50, a.r * .5 + b.g * .3 + .22) * (.72 + .28 * g2.g); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.60, .60, .57), c * .88); roughnessFactor = mix(roughnessFactor, .7, c); }\n`, parca: kabart() }));
/** İzmit Caddesi kaldırımı: 20 cm krem ve 10 cm koyu gri karelerin fırıldak dizilişi (fotoğraftan ölçüldü). uv metre */
export const damaM = () => bir('dama', () => yama(S({ color: 0xffffff, roughness: .92 }), { ad: 'dama', gvKay: .3, tepeBas: 'varying vec2 vM;\n', tepe: 'vM = uv;', kodBas: KABART_BAS + 'varying vec2 vM;\n',
  kod: `{ const float A = .20, B = .10; vec2 P = vM; vec2 c = floor(vec2(P.x * A + P.y * B, P.y * A - P.x * B) / (A * A + B * B)); vec2 id = c, l = vec2(0.); float en = A, buyuk = 1.;
   for (int k = 0; k < 4; k++) { vec2 h = c + vec2(k == 1 || k == 3 ? -1. : 0., k > 1 ? 1. : 0.); vec2 q = P - h.x * vec2(A, B) - h.y * vec2(-B, A); if (q.x >= 0. && q.y >= 0. && q.x <= A && q.y <= A) { id = h; l = q; en = A; buyuk = 1.; break; } q.x -= A; if (q.x >= 0. && q.y >= 0. && q.x <= B && q.y <= B) { id = h + 211.; l = q; en = B; buyuk = 0.; break; } }
   float e = min(min(l.x, en - l.x), min(l.y, en - l.y)), fw = length(fwidth(P)) * .6 + 1e-5, uz = smoothstep(.075, .20, fw); float h1 = karma_(id + 7.3), h2 = karma_(id * 1.7 + 91.), h3 = karma_(id * .73 + 13.7);
   vec3 g = texture2D(tGenis, vDunya.xz * .07).rgb, g2 = texture2D(tGenis, vDunya.xz * .31 + .4).rgb, a = texture2D(tAsinma, vDunya.xz * .8).rgb, b = texture2D(tAsinma, vDunya.xz * 4.3 + h2).rgb;
   vec3 kr = vec3(.51, .44, .30) * (.84 + .26 * h1) * mix(vec3(1.03, 1., .93), vec3(.97, 1., 1.05), h2); kr = mix(kr, kr * vec3(.80, .78, .74), step(.93, h3)); vec3 gr = vec3(.150, .145, .128) * (.75 + .5 * h1); vec3 tas = mix(gr, kr, buyuk); tas *= .88 + .24 * b.r; tas = mix(tas, vec3(.435, .377, .262), uz);
   tas *= .86 + .28 * g.r; float leke = smoothstep(.72, .97, a.r * .6 + g2.b * .4); tas *= 1. - .34 * leke; float toz = smoothstep(.45, .95, g2.g * .55 + a.r * .45); tas = mix(tas, vec3(.27, .235, .17), toz * .34);
   float yes = smoothstep(.42, .80, g.b * .45 + a.g * .40 + g2.r * .15); vec3 der = mix(vec3(.105, .092, .070), vec3(.095, .125, .035) * (.7 + .8 * a.g), yes); float dz = (1. - smoothstep(.0026, .0026 + max(.0025, fw), e)) * min(1., .012 / fw); float ot = yes * (1. - smoothstep(.0, .030, e + (b.g - .5) * .03)) * smoothstep(.55, .85, a.r * .6 + g2.b * .5);
   diffuseColor.rgb *= mix(tas, der, clamp(max(dz * .92, ot * .8), 0., 1.) * (1. - uz * .7)); yk_ = (-.0045 * (1. - smoothstep(.001, .008, e)) + (h3 - .5) * .05 * (l.x - en * .5) + (h1 - .5) * .05 * (l.y - en * .5)) * (1. - smoothstep(.02, .06, fw)); roughnessFactor = clamp(roughnessFactor - .14 * leke, .3, 1.); }\n`, parca: kabart() }));
/** ara sokak kaldırımı: yoldaki kilit taşının aynısı (kullanıcı isteği) */
export const kaldirimM = () => parkeM({ kizil: .30, yosun: .55 });
/** örme taş duvar. tur: moloz (kahve-gri) | arduvaz (gri şerit) */
export const tasM = (tur = 'moloz') => bir('tas' + tur, () => yama(S({ color: 0xffffff, roughness: .92, normalMap: doku('siva_normal.jpg', .45), normalScale: nv(1.) }), { ad: 'tas' + tur, gvKay: .34, tepeBas: 'varying vec2 vM;\n', tepe: 'vM = uv;', kir: { boy: .25, guc: .4, akis: .3, makro: .14 }, kodBas: KABART_BAS + 'varying vec2 vM;\nvec4 vor_(vec2 p){ vec2 h = floor(p), f = fract(p); float a = 9., b = 9.; vec2 id = vec2(0.); for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { vec2 g = vec2(i, j); vec2 o = vec2(karma_(h + g), karma_(h + g + 37.7)) * .72 + .14; float d = length(g + o - f); if (d < a) { b = a; a = d; id = h + g; } else b = min(b, d); } return vec4(b - a, a, id); }\n',
  kod: tur === 'moloz' ? '{ vec4 v = vor_(vM / vec2(.34, .25)); float n = karma_(v.zw + 3.), n2 = karma_(v.zw * 1.3 + 17.); vec3 b = texture2D(tAsinma, vDunya.xz * 2.1 + vDunya.y * 1.7).rgb; vec3 r = mix(vec3(.28, .22, .16), vec3(.33, .32, .29), n); r = mix(r, vec3(.40, .33, .24), step(.78, n2)); r *= .72 + .5 * b.g; float dz = 1. - smoothstep(.05, .13, v.x); r = mix(r, vec3(.36, .345, .31) * (.8 + .3 * b.r), dz); yk_ = .035 * smoothstep(.02, .30, v.x) + .006 * b.g; diffuseColor.rgb *= r; }\n'
    : tur === 'patlat' ? '{ vec2 p = vM; float sr = floor(p.y / .10); p.x += .105 * mod(sr, 2.) + .03 * karma_(vec2(sr, 5.)); vec2 id = vec2(floor(p.x / .25), sr), f = vec2(fract(p.x / .25) * .25, fract(p.y / .10) * .10); float n = karma_(id), n2 = karma_(id * 1.7 + 11.); vec3 b = texture2D(tAsinma, vDunya.xz * 2.7 + vDunya.y * 2.3).rgb; vec3 r = mix(vec3(.095, .066, .047), vec3(.225, .172, .128), n); r = mix(r, vec3(.165, .158, .146), step(.6, n2)); r = mix(r, vec3(.055, .047, .042), step(.86, n2)); r *= .72 + .5 * b.g; float dz = min(min(f.x, .25 - f.x), min(f.y, .10 - f.y)); float dr = 1. - smoothstep(.002, .005 + fwidth(vM.y), dz); r = mix(r, vec3(.27, .24, .20) * .8, dr * .7); yk_ = .014 * (.5 + n) * (1. - dr) + .006 * b.r; diffuseColor.rgb *= r; }\n'
    : '{ vec2 p = vec2(vM.x, vM.y); float sr = floor(p.y / .055); float w = .20 + .22 * karma_(vec2(sr, 1.)); p.x += karma_(vec2(sr, 9.)); vec2 id = vec2(floor(p.x / w), sr), f = vec2(fract(p.x / w) * w, fract(p.y / .055) * .055); float n = karma_(id); vec3 b = texture2D(tAsinma, vDunya.xz * 2.7 + vDunya.y * 2.3).rgb; vec3 r = mix(vec3(.15, .155, .165), vec3(.40, .40, .39), n * n) * (.75 + .45 * b.g); float dz = min(min(f.x, w - f.x), min(f.y, .055 - f.y)); float dr = 1. - smoothstep(.002, .006 + fwidth(vM.y), dz); r *= 1. - .6 * dr; yk_ = .016 * n * (1. - dr) + .004 * b.r; diffuseColor.rgb *= r; }\n', parca: kabart(.8) }));
/** yapay çim çit paneli */
export const cimCitM = () => bir('cimcit', () => yama(S({ color: 0xffffff, roughness: .9 }), { ad: 'cimcit', gvKay: .3, gvTab: .22, tepeBas: 'varying vec2 vM;\n', tepe: 'vM = uv;', kir: { yer: -9, guc: 0, akis: 0, makro: .18 }, kodBas: KABART_BAS + 'varying vec2 vM;\n', kod: '{ vec3 a = texture2D(tAsinma, vM * 5.3).rgb, b = texture2D(tAsinma, vM.yx * 13.).rgb, g = texture2D(tGenis, vM * .5).rgb; float h = a.r * .5 + b.g * .5; float yk = clamp(1. - fwidth(vM.x) * 40., 0., 1.); h = mix(.5, h, yk); vec3 r = mix(vec3(.008, .036, .014), vec3(.050, .150, .046), smoothstep(.25, .8, h)); r *= .8 + .4 * g.g; float p = abs(fract(vM.x * .5) - .5); r *= .82 + .18 * smoothstep(.0, .012, p); diffuseColor.rgb *= r; yk_ = .022 * h; }\n', parca: kabart(.9) }));
/** uzaktan kiremit: gerçek kiremitle aynı ölçü ve renkte desen */
export const kiremitUzakM = (tur) => bir('kiremitU' + tur.ad, () => { const R = tur.renk.map((h) => new THREE.Color(h)); return yama(S({ color: 0xffffff, roughness: .88, side: THREE.DoubleSide }), { ad: 'kiru', gvKay: .5, tepeBas: 'varying vec2 vM;\n', tepe: 'vM = uv;', kir: { yer: -9, boy: .1, guc: 0, akis: 0, makro: .22 }, uniform: { kRk: { value: [0, 1, 2, 3, 4].map((i) => R[i % R.length]) }, kYos: { value: tur.yosun } }, kodBas: KABART_BAS + 'varying vec2 vM; uniform vec3 kRk[5]; uniform float kYos;\n', kod: `{ vec2 p = vM / vec2(.235, .355), h = floor(p), f = fract(p); float n = karma_(h + 3.1); vec3 r = kRk[int(n * 4.99)] * (.88 + .24 * karma_(h * 1.3 + 7.)); float fw = fwidth(p.x) + fwidth(p.y), yk = 1. - smoothstep(.25, .9, fw); float dl = f.x < .56 ? sin(3.1416 * f.x / .56) : 0.; float gl = mix(.80, .62 + .42 * dl, yk); gl *= mix(.93, 1. - .5 * (1. - smoothstep(0., .10, f.y)), yk); vec3 a = texture2D(tAsinma, vDunya.xz * .9 + vDunya.y * .3).rgb, b = texture2D(tAsinma, vDunya.xz * 3.1).rgb; float l = smoothstep(1. - kYos * .55, 1.08 - kYos * .55, b.g * .55 + a.r * .45); r = mix(r, mix(vec3(.20, .17, .13), vec3(.30, .28, .22), b.r), l * .55); diffuseColor.rgb *= r * gl; yk_ = (.044 * dl + .018 * (1. - f.y)) * yk; }\n`, parca: kabart(.7) }); });
export const kabuk = (renk = 0xffffff, o = 1.6) => bir('kabuk' + renk + o, () => yama(S({ color: renk, map: doku('zemin/bark_brown_02_diff_2k.jpg', o, true), normalMap: doku('zemin/bark_brown_02_nor_gl_2k.jpg', o), normalScale: nv(1.3), roughness: .95 }), { kir: { boy: .5, guc: .3, akis: 0, makro: .2, renk: 0x46502c } }));
/** Yumuşak geçiş: uzaklaştıkça yaprak kartları tek tek küçülür, kalanlar büyür; hiçbir hâl bir anda değişmez.
 *  a = (sadeleşme başı, sonu, resme dönüş başı, sonu), c = canlı çitin sadeleşme başı ve sonu (metre)
 *  lodk = (kartın ortası, kod): 2+h kalır ve büyür, 4+h küçülüp kaybolur, 6+h sade hâldeki kart; h kartın sırası. Yazılmamışsa (…,1) kart hiç değişmez */
export const LODU = { a: { value: new THREE.Vector4(14, 34, 80, 96) }, c: { value: new THREE.Vector2(20, 50) } };
export const LODBAS = 'uniform vec4 uLodA; uniform vec2 uLodC; attribute vec4 lodk;\n';
export const LODK = `if (lodk.w > 1.5) { float h_ = fract(lodk.w), t_ = floor(lodk.w), s_ = 1.;
 #ifdef USE_INSTANCING
  float ld_ = length(cameraPosition - instanceMatrix[3].xyz - vec3(0., 3. * length(instanceMatrix[1].xyz), 0.)); float f1_ = smoothstep(uLodA.x, uLodA.y, ld_), f2_ = clamp((ld_ - uLodA.z) / (uLodA.w - uLodA.z), 0., 1.);
  if (t_ < 3.) s_ = mix(1., 1.62, f1_); else if (t_ < 5.) s_ = 1. - smoothstep(h_ * .7, h_ * .7 + .3, f1_);
  s_ *= 1. - smoothstep(.40 + h_ * .42, .58 + h_ * .42, f2_);
 #else
  float f1_ = smoothstep(uLodC.x, uLodC.y, length(cameraPosition - lodk.xyz)); if (t_ < 3.) s_ = mix(1., 1.30, f1_); else if (t_ < 5.) s_ = 1. - smoothstep(h_ * .7, h_ * .7 + .3, f1_);
 #endif
 transformed = lodk.xyz + (transformed - lodk.xyz) * s_; }
`;
/** yaprağın ışığı: içinden geçen ve kenarı saran ışık (ağaçta ve uzaktaki resminde aynı) */
export const yaprakIsik = (gecir) => THREE.ShaderChunk.lights_physical_pars_fragment.replace('vec3 irradiance = dotNL * directLight.color;', `vec3 irradiance = dotNL * directLight.color; { float ham_ = dot( geometryNormal, directLight.direction ); float sar_ = saturate(ham_ * .72 + .28);
          float arka_ = pow(saturate(dot(-geometryViewDir, directLight.direction) * .5 + .5), 3.) * ${gecir.toFixed(2)} * (1. - .55 * dotNL); reflectedLight.directDiffuse += ((sar_ - dotNL) * vec3(1.) + arka_ * vec3(1.35, 1.25, .45)) * directLight.color * RECIPROCAL_PI * material.diffuseColor; }`);
// Yaprak kartı: ışık yaprağın içinden de geçer; hafif rüzgâr
export function yaprakM(tur, o = {}) {
  return bir('yap' + tur + JSON.stringify(o), () => { const m = S({ color: o.renk ?? 0xffffff, map: doku(`yaprak_${tur}.png`, 1, true), normalMap: doku(`yaprak_${tur}_n.jpg`), normalScale: nv(o.nor ?? .75), roughness: o.puruz ?? .62, side: THREE.DoubleSide, alphaTest: .42, alphaToCoverage: true, envMapIntensity: .9 }); m.map.wrapS = m.map.wrapT = THREE.ClampToEdgeWrapping; m.defines = { ...m.defines, GOLGE_DIS: '.58' };
    const m2 = yama(m, { ad: 'yaprak' + (o.gecir ?? .75), gvKay: 0.0, gvTab: .42, uniform: { uLodA: LODU.a, uLodC: LODU.c }, tepeBas: LODBAS + 'uniform float uZaman; attribute float esne;\n',
      tepe: LODK + `{ vec3 k_ = transformed;
 #ifdef USE_INSTANCING
  k_ += instanceMatrix[3].xyz;
 #endif
  float f_ = uZaman * 1.5 + k_.x * .7 + k_.z * .6; transformed += vec3(sin(f_) + .5 * sin(f_ * 2.3 + k_.y), .3 * sin(f_ * 1.7), cos(f_ * .8 + k_.y * .5)) * .014 * esne; }`,
      parca: (f) => f.replace('#include <alphatest_fragment>', '{ vec3 yz_ = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))); diffuseColor.a *= smoothstep(.10, .34, abs(dot(yz_, normalize(vViewPosition)))); }\n#include <alphatest_fragment>').replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace(/float faceDirection = [^;]+;/, 'float faceDirection = 1.;')).replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n material.specularColor *= .22; material.specularF90 = .35;')
        .replace('#include <lights_physical_pars_fragment>', yaprakIsik(o.gecir ?? .75)) }); m.userData.gecir = o.gecir ?? .75; return m2; });
}
const ESNE = `{ vec3 k_ = transformed;
 #ifdef USE_INSTANCING
  k_ += instanceMatrix[3].xyz;
 #endif
  float f_ = uZaman * 1.5 + k_.x * .7 + k_.z * .6; transformed += vec3(sin(f_) + .5 * sin(f_ * 2.3 + k_.y), .3 * sin(f_ * 1.7), cos(f_ * .8 + k_.y * .5)) * .014 * esne; }`;
/** yaprak ön derinlik geçişi: üst üste binen kartlar yalnız bir kez boyanır */
export const yaprakOn = (y) => bir('on_' + y.name, () => { const m = new THREE.MeshBasicMaterial({ map: y.map, alphaTest: y.alphaTest, alphaToCoverage: true, side: THREE.DoubleSide, colorWrite: false, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 4, fog: false }); m.onBeforeCompile = (s) => { s.uniforms.uZaman = G.zaman; s.uniforms.uLodA = LODU.a; s.uniforms.uLodC = LODU.c; s.vertexShader = LODBAS + 'uniform float uZaman; attribute float esne; varying vec3 vGor;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + LODK + ESNE).replace('#include <project_vertex>', '#include <project_vertex>\n vGor = -mvPosition.xyz;'); s.fragmentShader = 'varying vec3 vGor;\n' + s.fragmentShader.replace('#include <alphatest_fragment>', '{ vec3 yz_ = normalize(cross(dFdx(vGor), dFdy(vGor))); diffuseColor.a *= smoothstep(.10, .34, abs(dot(yz_, normalize(vGor)))); }\n#include <alphatest_fragment>'); }; m.customProgramCacheKey = () => 'yaprakOn'; return m; });
/** bütün köye yayılan çimen: yer ve boy, yoğunluk haritasından okunur; uzaklaşınca boyu kısalarak kaybolur */
export const CIM_U = { uYamT: { value: null }, uYamA: { value: new THREE.Vector4(0, 0, 1, 0) }, uCimT: { value: null }, uCimA: { value: new THREE.Vector4() }, uCimU: { value: new THREE.Vector2(50, 70) } };
export const cimHM = () => bir('cimH', () => { const m = S({ roughness: .75, side: THREE.DoubleSide }); return yama(m, { ad: 'cimH', gvKay: .1, gvTab: .26, uniform: CIM_U, tepeBas: 'uniform float uZaman; uniform sampler2D uCimT; uniform vec4 uCimA; uniform highp sampler2D uYamT; uniform vec4 uYamA; uniform vec2 uCimU; attribute vec4 yer;\nfloat yamac_(vec2 w){ if (uYamA.w < .5) return 0.; vec2 u = (w - uYamA.xy) / uYamA.z; ivec2 b = textureSize(uYamT, 0), i = ivec2(floor(u)); if (i.x < 0 || i.y < 0 || i.x >= b.x - 1 || i.y >= b.y - 1) return 0.; vec2 f = u - vec2(i); return mix(mix(texelFetch(uYamT, i, 0).r, texelFetch(uYamT, i + ivec2(1, 0), 0).r, f.x), mix(texelFetch(uYamT, i + ivec2(0, 1), 0).r, texelFetch(uYamT, i + 1, 0).r, f.x), f.y); }\n', tepe: `{ vec2 w_ = yer.xy + modelMatrix[3].xz; vec4 h_ = textureLod(uCimT, (w_ - uCimA.xy) * uCimA.zw, 0.); float u_ = distance(w_, cameraPosition.xz), sl_ = 1. - smoothstep(uCimU.x, uCimU.y, u_);
   if (yer.w > h_.r * 1.02 || h_.r < .012 || sl_ <= .01) transformed = vec3(yer.x, -9., yer.y); else { float n_ = sin(w_.x * .7) * sin(w_.y * .53 + 1.), r_ = fract(yer.w * 57.3); float by_ = (.62 + .75 * r_) * (.62 + .62 * smoothstep(.1, 1., h_.r) + .34 * n_); by_ *= mix(.35, 1., sl_); float c_ = cos(yer.z), s_ = sin(yer.z); transformed.xz = mat2(c_, s_, -s_, c_) * transformed.xz * (.85 + .3 * r_); float e_ = transformed.y; transformed.y *= by_; float f_ = uZaman * 1.7 + w_.x * .55 + w_.y * .4; transformed.xz += vec2(sin(f_) + .4 * sin(f_ * 2.7 + yer.z), cos(f_ * .8)) * .10 * e_ * e_ * 3. * by_; transformed += vec3(yer.x, h_.g * .4 - .12 + yamac_(w_) - modelMatrix[3].y, yer.y); } }` }); });
export const cimM = () => bir('cim', () => { const m = S({ roughness: .75, side: THREE.DoubleSide }); return yama(m, { ad: 'cim', gvKay: .1, gvTab: .26, tepeBas: 'uniform float uZaman;\n', tepe: `{ vec3 k_ = vec3(0.);
 #ifdef USE_INSTANCING
  k_ = instanceMatrix[3].xyz;
 #endif
  float e_ = position.y * position.y * 1.4; transformed.xz += vec2(sin(uZaman * 1.9 + k_.x * 1.3 + k_.z * .7), cos(uZaman * 1.5 + k_.z)) * .10 * e_; }`,
  parca: (f) => f.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace(/float faceDirection = [^;]+;/, 'float faceDirection = 1.;')) }); });
export const duz = (renk, puruz = .8, ek = {}) => boyali(bir('duz' + renk + puruz + JSON.stringify(ek), () => yama(S({ color: renk, roughness: puruz, ...ek }))), () => duz(0xffffff, Math.round(puruz * 5) / 5, ek));
export { S, c };
export const bezM = (renk) => boyali(bir('bez' + renk, () => yama(S({ color: renk, roughness: .8, side: THREE.DoubleSide }), { gvKay: .2, kir: { yer: -9, guc: 0, akis: .25, makro: .1 } })), () => bezM(0xffffff));
/** eski asfalt: taneli, yer yer yamalı ve çatlak */
export const asfaltM = () => bir('asfalt', () => yama(S({ color: 0x55565a, roughness: .92, normalMap: doku('siva_normal.jpg', .55), normalScale: nv(.9) }), { ad: 'asfalt', gvKay: .3, kir: { yer: -9, guc: 0, akis: 0, makro: .22 }, kod: '{ vec3 a = texture2D(tAsinma, vDunya.xz * 1.7).rgb, b = texture2D(tAsinma, vDunya.xz * 7.).rgb, g = texture2D(tGenis, vDunya.xz * .06).rgb; diffuseColor.rgb *= .78 + .30 * b.g + .18 * a.r; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * .62, smoothstep(.62, .66, g.r)); }\n' }));

/** dükkân içi: raflar ve üstünde markasız kutu, şişe, çuval */
export const dukkanM = (t = 0) => kan(dukkanM0(t)); const dukkanM0 = (t) => bir('dukkan' + t, () => { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d'); let h = 77 + t * 131; const r = () => (h = (h * 16807) % 2147483647) / 2147483647; const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#e9dfc8'); g.addColorStop(.7, '#b9ab90'); g.addColorStop(1, '#6d6352'); x.fillStyle = g; x.fillRect(0, 0, 1024, 512); x.fillStyle = '#fffbe9'; for (let i = 0; i < 4; i++) x.fillRect(60 + i * 256, 14, 150, 10); const RK = ['#b8483a', '#d9a441', '#4f7f5a', '#3f6a96', '#e8e2d2', '#8a5a3a', '#c97a4a', '#6f8f9a', '#a9a08c', '#d8c79a']; for (let b = 0; b < 4; b++) { const x0 = 16 + b * 254, w = 230; x.fillStyle = 'rgba(40,32,22,.42)'; x.fillRect(x0, 70, w, 400); for (let k = 0; k < 5; k++) { const y = 140 + k * 80; let u = x0 + 6; while (u < x0 + w - 16) { const e = 12 + r() * 26, yk = 26 + r() * 36, n = 1 + Math.floor(r() * 3); const q = RK[Math.floor(r() * RK.length)]; for (let i = 0; i < n && u + e < x0 + w - 4; i++) { x.fillStyle = q; if (e < 19) { x.beginPath(); x.roundRect(u, y - yk, e, yk, 5); x.fill(); x.fillRect(u + e * .3, y - yk - 8, e * .4, 9); } else x.fillRect(u, y - yk, e, yk); x.fillStyle = 'rgba(255,255,255,.20)'; x.fillRect(u + 2, y - yk + 2, 3, yk - 4); x.fillStyle = 'rgba(255,250,235,.55)'; x.fillRect(u + e * .22, y - yk * .62, e * .56, yk * .24); x.fillStyle = 'rgba(0,0,0,.28)'; x.fillRect(u + e - 3, y - yk, 3, yk); u += e + 2; } u += r() * 8; } x.fillStyle = '#efe9da'; x.fillRect(x0, y, w, 6); x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(x0, y + 6, w, 9); } x.fillStyle = '#d8d0bd'; x.fillRect(x0 - 5, 66, 6, 440); x.fillRect(x0 + w, 66, 6, 440); } const T = new THREE.CanvasTexture(c); T.colorSpace = THREE.SRGBColorSpace; T.anisotropy = 8; T.wrapS = THREE.RepeatWrapping; return yama(new THREE.MeshStandardMaterial({ map: T, color: 0x8a857a, emissive: 0xffffff, emissiveMap: T, emissiveIntensity: .16, roughness: 1, vertexColors: true }), { ad: 'dukkan', gvKay: .1 }); });
