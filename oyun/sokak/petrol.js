// Akaryakıt istasyonu: iki parçalı sundurma, pompalar, fiyat tabelası, açık yıkama yeri, taş avlu ve soldaki iki parçalı bina.
// Ölçüler uydudan ve sokak görünümünden. Üstünde firma adı ve amblem yok, yalnız genel yazılar.
import * as THREE from 'three';
import * as M from '../malzeme.js';
import * as K from '../sokak.js';
import { V, rastgele } from '../geo.js';
import { YOL } from '../yol.js';
import { yon } from '../evler.js';
import { P, KP, SVT, HB, yaziM } from '../yapi.js';
import { MT, PL } from '../ayrinti.js';
import { koni } from './okul.js';
export const kimler = ['n1', 'yika'];
const I = YOL.izmit, LAC = 0x1c4585, ALTIN = 0xd8a62c, KRMZ = 0xc4242b, BYZ = 0xecebe6, KREM = 0xe9dcb8;
const mv = () => M.metalM(LAC, { puruz: .38 }), al = () => M.metalM(ALTIN, { puruz: .42 }), by = () => M.metalM(BYZ, { puruz: .4 }), kr = () => M.metalM(KRMZ, { puruz: .35 }), KO = () => M.plastik(0x15191c, .25), LS = () => M.plastik(0x17181a, .55);
const S0 = 937.6, D0 = 17.6, S1 = 927.4, D1 = 20.6; // iki sundurmanın yol boyundaki yeri ve yoldan uzaklığı
const YB = [-.36, .933], YK = [-.545, .838]; // soldaki binanın ve yıkama yerinin baktığı yön
const AV = () => [...Array.from({ length: 11 }, (_, i) => I.nokta(908 + 5.7 * i, 8.75).slice(0, 2)), [391.8, 131.2], [387.5, 126], [382, 118.5], [379, 112], [362, 106.5], [356.5, 108.5], [352.6, 104.2], [354.6, 99.2], [341.4, 90.5], [338.0, 95.6], [338, 100], [337, 108], [334.5, 114.5]];
export const KAPALI = [AV(), [[338, 92], [341, 86.4], [358, 97], [354.4, 102]]];
export const agaclar = { u1: [[358.2, 102.4]] };

export function alan({ AVLU }) { AVLU.push({ P: AV(), tur: 'parke', duz: 1 }); }

export function evler(ev, R) { const { KH, KZ } = R; const kap = (e, y1) => e.kaplama(['on', 'sag', 'sol', 'arka'], .3, y1, { renk: KREM, adim: .2 });
  ev('n1', 333.2, 111.1, 7.2, 6.6, YB, { h: 3, sub: .25, renk: KREM, siva: SVT(), cati: { t: 'kirma', tur: KH, s: .75, eg: .46 }, gorHep: ['on', 'sag'], on: [[]], sag: [[P(-.55, 1.75, 1.95, .5, { kn: 2, dog: 0x2456a6, sv: 0 }), P(1.45, 1.75, 1.95, .5, { kn: 2, dog: 0x2456a6, sv: 0 })]],
    ek: (e) => { kap(e, 3.24); e.baca(-2, 1); e.tabela('sag', -.6, 1.5, 2.72, 3.02, 'EMLAK', 0xeeeae0, 0x3a3d40, .02); e.yuz('on', () => { const Y = e.Y; Y.kutu(MT(), -3.4, .25, .02, 3.4, 3.1, .09, { pah: .01, renk: 0xefeeea }); for (const y of [.22, 3.08]) Y.kutu(M.galvaniz(), -3.45, y, .01, 3.45, y + .05, .11, { pah: 0 }); }); } });
  ev('n1c', 336.2, 103.5, 6.8, 9.6, YB, { kat: 2, h: 2.95, sub: .25, renk: KREM, siva: SVT(), cati: { t: 'kirma', tur: KZ, s: .8, eg: .4 }, gorHep: ['sag'], on: [[], [P(1.4, 1.4, 1.2)]], arka: [[P(-1.6), P(1.6)], [P(-1.6), P(1.6)]],
    sag: [[P(-2.9, 2.1, 1.75, .7, { kn: 2, dog: 0x3a3f43 }), KP(-.3, 1, 2.15, { cam: true, renk: 0x3a3f43 }), P(2.4, 2.4, 1.75, .7, { kn: 3, dog: 0x3a3f43 })], [P(-3, 1.5, 1.35, .9, { kn: 2, dog: 0x3a3f43 }), P(0, 1.9, 1.35, .9, { kn: 2, dog: 0x3a3f43 }), P(3, 1.5, 1.35, .9, { kn: 2, dog: 0x3a3f43 })]],
    ek: (e) => { kap(e, 6.1); e.sundurma('sol', -4.4, 3.8, 2.95, 2.4, { renk: 0xb4b7b4, dus: .35, direkRenk: 0xefede6 }); e.canak(-2.2, 6.9, 2.4, .6); e.klima('sag', 1.45, 3.5); } });
}

/** sundurma: +x yol boyunca, +z yola doğru; alın yazısı öne ve sola bakar */
function sundurma(Y, W, D, o = {}) { const X = W / 2, Z = D / 2, y0 = 4.92, y1 = 6.12;
  // tavan, çatı sacı
  Y.kutu(by(), -X + .06, y0 + .1, -Z + .06, X - .06, y0 + .16, Z - .06, { pah: 0 }); for (let u = -X + 1; u < X - .5; u += 1) Y.kutu(M.plastik(0xb9bab6, .6), u - .006, y0 + .094, -Z + .1, u + .006, y0 + .1, Z - .1, { pah: 0 });
  { const n = Math.round(W / .3), c = M.metalM(o.cati ?? 0x9aa6b0, { puruz: .5 }); Y.kutu(c, -X + .08, y1 - .3, -Z + .08, X - .08, y1 - .24, Z - .08, { pah: 0 }); for (let i = 1; i < n; i++) { const u = -X + W * i / n; Y.kutu(c, u - .025, y1 - .24, -Z + .1, u + .025, y1 - .2, Z - .1, { pah: 0 }); } for (const u of o.isikli || []) Y.kutu(M.plastik(0xd5dde2, .35), u - .45, y1 - .239, -Z + .3, u + .45, y1 - .195, Z - .3, { pah: 0 }); }
  // alın: lacivert bant, altında altın şerit ve sarkan fisto
  for (const [L, q, ry] of [[X, Z, 0], [X, Z, Math.PI], [Z, X, Math.PI / 2], [Z, X, -Math.PI / 2]]) Y.it(0, 0, 0, ry, () => { Y.kutu(mv(), -L - .06, y0 + .12, q - .06, L + .06, y1, q + .06, { pah: .012 }); Y.kutu(al(), -L - .075, y0, q - .06, L + .075, y0 + .125, q + .075, { pah: .008 }); Y.kutu(by(), -L - .07, y1 - .035, q - .07, L + .07, y1 + .02, q + .07, { pah: .006 });
    const n = Math.round(2 * L / .26), a = 2 * L / n, S = [[-L, y0 + .02]]; for (let i = 0; i < n; i++) { const x = -L + a * i; S.push([x, y0 - .05], [x + a * .22, y0 - .13], [x + a * .5, y0 - .17], [x + a * .78, y0 - .13]); } S.push([L, y0 - .05], [L, y0 + .02]); Y.it(0, 0, q + .03, 0, () => Y.levha(M.plastik(0xe9d9a8, .6), S, .02)); });
  // sarı ve beyaz yay çizgileri
  const yay = (x0, x1, h, c, z) => Y.boru(M.plastik(c, .5), Array.from({ length: 9 }, (_, i) => { const t = i / 8; return V(x0 + (x1 - x0) * t, y0 + .2 + h * Math.sin(Math.PI * (.12 + .8 * t)), z); }), .022, { egri: 1, seg: 6, n: 28 });
  yay(-X * .5, X * .28, .55, 0xe6c23a, Z + .062); yay(-X * .42, X * .4, .4, 0xe9e9e4, Z + .062); Y.it(0, 0, 0, -Math.PI / 2, () => { yay(-Z * .3, Z * .5, .55, 0xe6c23a, X + .062); yay(-Z * .2, Z * .6, .4, 0xe9e9e4, X + .062); }); Y.it(0, 0, 0, Math.PI / 2, () => yay(-Z * .5, Z * .3, .5, 0xe6c23a, X + .062));
  const yaz = (x, z, w = 2.7, h = .7) => { const g = new THREE.PlaneGeometry(w, h); g.translate(x, y0 + .66, z + .066); Y.geo(yaziM('PETROL', LAC, 0xd8343a, w / h), g, { uv: 'koru' }); };
  yaz(-X + 1.9, Z); if (o.sol) Y.it(0, 0, 0, -Math.PI / 2, () => yaz(-Z + 1.9, X));
  // köşede kırmızı halka ve damla
  if (o.halka) for (const [x, q, ry] of [[X - 1.1, Z, 0], [-Z + 1.2, X, Math.PI / 2]]) Y.it(0, 0, 0, ry, () => amblem(Y, x, y0 + .82, q + .1, .56)); }
function amblem(Y, x, y, z, r) { const g = new THREE.TorusGeometry(r, r * .15, 14, 44); g.scale(1, 1.12, 1); g.translate(x, y, z); Y.geo(kr(), g); Y.it(x, y, z - r * .1, 0, () => { const d = new THREE.CylinderGeometry(r * .92, r * .92, .03, 36); d.rotateX(Math.PI / 2); d.scale(1, 1.12, 1); Y.geo(mv(), d); const S = [[0, r * .62]]; for (let i = 0; i <= 16; i++) { const t = -.35 + (Math.PI + .7) * i / 16; S.push([Math.cos(-t) * r * .36, -r * .16 + Math.sin(-t) * r * .36]); } Y.it(0, 0, .03, 0, () => Y.levha(M.plastik(0xf0eeea, .35), S, .04)); }); }

/** iki yüzlü pompa; +z ve -z tarafından kullanılır */
function pompa(Y, x) { Y.it(x, .2, 0, 0, () => { Y.kutu(M.metalM(0x3d4246, { puruz: .5 }), -.44, 0, -.25, .44, .1, .25, { pah: .008 }); Y.kutu(by(), -.46, .1, -.27, .46, 1.62, .27, { pah: .03 }); Y.kutu(kr(), -.465, .98, -.275, .465, 1.05, .275, { pah: .006 }); Y.kutu(mv(), -.47, 1.5, -.28, .47, 1.66, .28, { pah: .02 });
  for (const w of [1, -1]) Y.it(0, 0, 0, w > 0 ? 0 : Math.PI, () => { Y.kutu(KO(), -.3, 1.12, .262, .3, 1.44, .276, { pah: 0 }); for (const [y, t] of [[1.34, '0000'], [1.21, '67.3']]) { const g = new THREE.PlaneGeometry(.34, .1); g.translate(-.08, y, .278); Y.geo(yaziM(t, 0x20262a, 0xd7e2d2, 3.4), g, { uv: 'koru' }); } Y.kutu(M.plastik(0xc9ccce, .4), .15, 1.16, .27, .26, 1.4, .282, { pah: .004 }); Y.kutu(M.plastik(0xdfe3e6, .4), -.36, .2, .262, .36, .9, .276, { pah: .01 }); Y.kutu(M.plastik(LAC, .4), -.36, .56, .27, .36, .74, .28, { pah: 0 }); });
  // tabancalar ve hortumlar
  for (const s of [-1, 1]) for (const z of [-.15, .02, .19]) { Y.kutu(M.plastik(0x22272a, .5), s * .47 - .05, .98, z - .05, s * .47 + .05, 1.3, z + .05, { pah: .008 }); Y.boru(M.metalM(0xb9bcbe, { puruz: .3 }), [V(s * .56, 1.04, z), V(s * .57, 1.2, z), V(s * .53, 1.27, z)], .012, { egri: 1, seg: 6, n: 8 }); Y.boru(LS(), [V(s * .55, 1.06, z), V(s * .62, .72, z + .01), V(s * .60, .36, z + .02), V(s * .54, .3, z), V(s * .50, .62, z - .02), V(s * .47, .9, z - .02)], .015, { egri: 1, seg: 7, n: 26 }); }
  // üstteki pano
  for (const s of [-1, 1]) Y.kutu(by(), s * .4 - .025, 1.6, -.025, s * .4 + .025, 2.72, .025, { pah: .004 }); Y.kutu(by(), -.52, 2.2, -.05, .52, 2.72, .05, { pah: .008 }); Y.kutu(mv(), -.525, 2.58, -.055, .525, 2.725, .055, { pah: .006 }); for (const w of [1, -1]) Y.it(0, 0, 0, w > 0 ? 0 : Math.PI, () => { const g = new THREE.PlaneGeometry(.7, .2); g.translate(0, 2.39, .054); Y.geo(yaziM('PETROL', 0xecebe6, KRMZ, 3.5), g, { uv: 'koru' }); }); }); }
/** beton ada, iki kolon, iki pompa, yanlarda kova ve yangın tüpü */
function ada(Y, z, kx, px, L) { Y.it(0, 0, z, 0, () => { Y.kutu(HB(), -L, -.1, -.55, L, .2, .55, { pah: .05, renk: 0xc4beb2 });
  for (const x of [-kx, kx]) { Y.kutu(by(), x - .19, .2, -.19, x + .19, 5.02, .19, { pah: .02 }); Y.kutu(M.metalM(0x4a4f54, { puruz: .5 }), x - .21, .2, -.21, x + .21, .34, .21, { pah: .01 }); Y.kutu(mv(), x - .195, 2.3, -.195, x + .195, 2.62, .195, { pah: .006 }); for (const s of [-1, 1]) for (let k = 0; k < 4; k++) Y.kutu(k % 2 ? M.plastik(0x22262a, .5) : M.plastik(0xe0b12c, .5), x - .196, .5 + k * .16, s * .19 - .006, x + .196, .66 + k * .16, s * .19 + .006, { pah: 0 }); }
  for (const x of px) pompa(Y, x);
  { const x = kx + .5; Y.silindir(M.plastik(0x2559a8, .4), x, .2, .1, .19, .22, .68, 22); Y.silindir(M.plastik(0x1a1d20, .5), x, .87, .1, .2, .2, .05, 22); Y.silindir(kr(), -kx - .46, .2, .05, .075, .075, .46, 16); Y.silindir(KO(), -kx - .46, .66, .05, .04, .025, .1, 12); Y.boru(LS(), [V(-kx - .46, .72, .05), V(-kx - .56, .66, .08), V(-kx - .55, .4, .1)], .012, { egri: 1, seg: 6, n: 10 }); }
  Y.engel(-L, -.55, L, .55); }); }

/** sivri uçlu fiyat tabelası; iki yüzü yola dik bakar */
function totem(Y, x, z, a) { Y.it(x, 0, z, a, () => { Y.kutu(HB(), -1.35, -.1, -.5, 1.35, .3, .5, { pah: .04, renk: 0xc9c2b2 }); Y.kutu(al(), -1.12, .3, -.27, 1.12, .52, .27, { pah: .02 });
  const S = (w, y0, y1, y2) => { const L = [[-w * .93, y0], [w * .93, y0], [w, y0 + 1.6], [w, y1]]; for (let i = 1; i <= 10; i++) { const t = i / 10; L.push([w * Math.cos(t * Math.PI / 2), y1 + (y2 - y1) * Math.pow(t, .82)]); } for (let i = 9; i >= 0; i--) { const t = i / 10; L.push([-w * Math.cos(t * Math.PI / 2), y1 + (y2 - y1) * Math.pow(t, .82)]); } L.push([-w, y0 + 1.6]); return L; };
  Y.it(0, 0, -.2, 0, () => Y.levha(M.metalM(0x7f8b9c, { puruz: .4 }), S(1.1, .5, 5.5, 7.0), .4));
  for (const w of [0, Math.PI]) Y.it(0, 0, 0, w, () => { Y.it(0, 0, .2, 0, () => Y.levha(M.metalM(0x2f5fa6, { puruz: .38 }), S(1.03, .54, 5.5, 6.9), .035)); amblem(Y, 0, 5.62, .3, .62); const yz = (t, x, y, w, h, zem, r, d = .238) => { const g = new THREE.PlaneGeometry(w, h); g.translate(x, y, d + .024); Y.geo(yaziM(t, zem, r, w / h), g, { uv: 'koru' }); };
    yz('PETROL', 0, 4.62, 1.7, .42, 0x2f5fa6, 0xd8343a, .216);
    for (const [i, t, ad] of [[0, '67.31', 'BENZİN'], [1, '65.26', 'MOTORİN'], [2, '29.98', 'LPG']]) { const y = 4.02 - i * .56; Y.kutu(KO(), -.02, y - .2, .22, .88, y + .2, .256, { pah: .01 }); yz(t, .43, y, .84, .34, 0x15191c, 0xf0f2f4); yz(ad, -.5, y, .8, .2, 0x2f5fa6, 0xf0f2f4, .216); }
    Y.kutu(M.plastik(0xf0ede4, .4), -.82, 2.02, .22, .82, 2.42, .256, { pah: .01 }); yz('MOTOR YAĞI', 0, 2.22, 1.5, .28, 0xf0ede4, 0xd4622a);
    for (const [c, k] of [[0xe0a02c, 0], [0xe9e9e4, .16], [KRMZ, .32]]) Y.boru(M.plastik(c, .5), Array.from({ length: 8 }, (_, i) => { const t = i / 7; return V(-.9 + 1.7 * t, .75 + k + .95 * Math.sin(t * Math.PI / 2 * (1.1 + k)), .238); }), .024, { egri: 1, seg: 6, n: 26 });
    for (const [i, c] of [0xecebe6, 0xecebe6, 0xecebe6].entries()) { const g = new THREE.CylinderGeometry(.13, .13, .012, 24); g.rotateX(Math.PI / 2); g.translate(-.45 + i * .45, 1.82, .243); Y.geo(M.plastik(c, .4), g); Y.kutu(kr(), -.5 + i * .45, 1.76, .245, -.4 + i * .45, 1.88, .254, { pah: 0 }); } }); Y.engel(-1.3, -.45, 1.3, .45); }); }

/** yıkama yerinin arkasındaki resimli duvar */
let rM; const resimM = () => { if (rM) return rM; const c = document.createElement('canvas'); c.width = 2048; c.height = 432; const g = c.getContext('2d'), r = rastgele(17); g.fillStyle = '#cfcac0'; g.fillRect(0, 0, 2048, 432); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${r() < .5 ? '120,112,100' : '232,229,222'},${r.ar(.02, .08)})`; g.beginPath(); g.ellipse(r() * 2048, r() * 432, r.ar(20, 130), r.ar(8, 50), r() * 3, 0, 7); g.fill(); }
  const araba = (x, y, s, dol, ciz) => { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-150, 0); g.quadraticCurveTo(-158, -42, -112, -50); g.lineTo(-68, -56); g.quadraticCurveTo(-34, -98, 18, -98); g.quadraticCurveTo(66, -96, 88, -58); g.quadraticCurveTo(140, -52, 150, -28); g.lineTo(150, 0); g.closePath(); if (dol) { g.fillStyle = dol; g.fill(); } g.lineWidth = 4; g.strokeStyle = ciz; g.stroke(); g.beginPath(); g.moveTo(-52, -58); g.quadraticCurveTo(-26, -88, 6, -88); g.lineTo(6, -58); g.closePath(); g.moveTo(18, -58); g.lineTo(18, -88); g.quadraticCurveTo(52, -84, 70, -58); g.closePath(); g.stroke(); for (const u of [-92, 92]) { g.beginPath(); g.arc(u, 0, 30, 0, 7); g.fillStyle = '#4a4744'; g.fill(); g.beginPath(); g.arc(u, 0, 16, 0, 7); g.fillStyle = '#b9b5ac'; g.fill(); } g.restore(); };
  g.fillStyle = '#8d4a36'; g.beginPath(); g.moveTo(180, 432); g.quadraticCurveTo(240, 130, 520, 110); g.quadraticCurveTo(700, 120, 700, 432); g.fill(); araba(430, 350, 1.15, '#a8a49b', '#3a3634'); araba(1010, 360, 1.05, null, '#4b4744'); araba(1500, 350, 1.25, '#7e8b94', '#34373a'); g.strokeStyle = 'rgba(80,96,108,.75)'; g.lineWidth = 4; for (let i = 0; i < 46; i++) { const x = 760 + r() * 1200, y = 60 + r() * 190; g.beginPath(); g.arc(x, y, r.ar(6, 26), 0, 7); g.stroke(); } g.strokeStyle = 'rgba(150,66,48,.8)'; g.lineWidth = 9; g.beginPath(); g.moveTo(1240, 90); g.bezierCurveTo(1300, 30, 1360, 150, 1430, 70); g.bezierCurveTo(1480, 20, 1540, 130, 1620, 60); g.stroke();
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(96,86,72,${r.ar(.04, .14)})`; const x = r() * 2048; g.fillRect(x, 432 - r.ar(20, 120), r.ar(10, 60), 130); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; rM = M.yama(new THREE.MeshStandardMaterial({ map: t, roughness: .92, vertexColors: true }), { kir: { yer: 0, guc: .3, akis: .3, makro: .1 } }); rM.name = 'yikamaresim'; return rM; };
function yikama(Y, x, z, a) { Y.it(x, 0, z, a, () => { const W = 14.4, D = 5.6, X = W / 2, Z = D / 2, H = 3.3; Y.kutu(M.galvaniz(), -X + .6, -.02, .2, X - .6, .046, .42, { pah: 0 }); for (let u = -X + .65; u < X - .62; u += .09) Y.kutu(KO(), u, .04, .22, u + .045, .05, .4, { pah: 0 });
  Y.kutu(SVT(), -X - .5, -.1, -Z - .1, X + .5, H, -Z + .1, { pah: .015, renk: 0xd2cdc2 }); Y.kutu(HB(), -X - .56, H, -Z - .15, X + .56, H + .08, -Z + .15, { pah: .012, renk: 0xb9b4a8 }); { const g = new THREE.PlaneGeometry(W + .8, H - .25); g.translate(0, H / 2 + .1, -Z + .106); Y.geo(resimM(), g, { uv: 'koru' }); }
  const D0 = M.metalM(0x5b6b86, { puruz: .5, asinma: { oran: .1, alt: 0x7a4a2e } }); for (let i = 0; i < 5; i++) { const u = -X + .3 + (W - .6) * i / 4; Y.kutu(D0, u - .07, H - .02, -Z - .07, u + .07, 4.8, -Z + .07, { pah: .008 }); if (i % 2 === 0) { Y.kutu(D0, u - .08, .05, Z - .4, u + .08, 4.8, Z - .24, { pah: .008 }); Y.kutu(HB(), u - .2, .04, Z - .52, u + .2, .3, Z - .12, { pah: .02 }); Y.engel(u - .2, Z - .52, u + .2, Z - .12); } Y.cubuk(D0, V(u, 4.72, -Z), V(u, 4.72, Z), .1, .16, { pah: .006 }); }
  Y.kutu(M.metalM(0xd9dcdb, { puruz: .5 }), -X - .1, 4.8, -Z - .2, X + .1, 4.88, Z + .1, { pah: 0 }); for (let u = -X; u < X; u += .3) Y.kutu(M.metalM(0xd9dcdb, { puruz: .5 }), u, 5.5, -Z - .1, u + .05, 5.55, Z, { pah: 0 }); Y.kutu(M.metalM(0xd9dcdb, { puruz: .5 }), -X - .05, 5.44, -Z - .15, X + .05, 5.5, Z + .05, { pah: 0 });
  for (const [L, q, ry] of [[X, Z, 0], [X, Z + .15, Math.PI], [Z + .08, X, Math.PI / 2], [Z + .08, X, -Math.PI / 2]]) Y.it(0, 0, 0, ry, () => { Y.kutu(mv(), -L - .14, 4.84, q + .02, L + .14, 5.72, q + .14, { pah: .012 }); Y.kutu(al(), -L - .15, 4.72, q + .01, L + .15, 4.85, q + .155, { pah: .008 }); });
  { const g = new THREE.PlaneGeometry(4.2, .5); g.translate(2.2, 5.28, Z + .146); Y.geo(yaziM('OTO YIKAMA', LAC, 0xd8343a, 8.4), g, { uv: 'koru' }); }
  // basınçlı yıkama makinesi, hortum, bidonlar, kova
  Y.it(-4.6, .03, -2.0, 0, () => { Y.kutu(kr(), -.4, .12, -.25, .4, .85, .25, { pah: .03 }); Y.kutu(KO(), -.3, .5, .245, .3, .75, .262, { pah: 0 }); for (const s of [-1, 1]) { const g = new THREE.CylinderGeometry(.13, .13, .07, 20); g.rotateX(Math.PI / 2); g.translate(s * .28, .13, .28); Y.geo(LS(), g); } Y.boru(LS(), [V(.4, .5, .1), V(.8, .1, .3), V(1.5, .03, .9), V(2.2, .03, .5), V(2.9, .03, 1.1), V(3.3, .03, .9)], .014, { egri: 1, seg: 7, n: 50 }); Y.engel(-.4, -.25, .4, .3); });
  for (const [x, z2, c] of [[5.4, -2.2, 0x2458a4], [6.1, -2.15, 0x2458a4], [5.75, -1.55, 0xd8d5cc]]) { Y.silindir(M.plastik(c, .45), x, .03, z2, .28, .28, .86, 24); for (const y of [.33, .62]) Y.silindir(M.plastik(c, .45), x, y, z2, .292, .292, .04, 24); Y.engel(x - .28, z2 - .28, x + .28, z2 + .28); }
  Y.engel(-X - .5, -Z - .12, X + .5, -Z + .12); }); }
/** avlu ağzındaki ızgaralı su kanalı */
function izgara(Y, A, B) { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); Y.it(A[0], 0, A[1], yon(B[0] - A[0], B[1] - A[1]), () => { Y.kutu(HB(), 0, -.1, -.3, L, .036, .3, { pah: .006, renk: 0xb3ada1 }); Y.kutu(KO(), .02, .02, -.17, L - .02, .042, .17, { pah: 0 }); const m = M.metalM(0x5a5550, { puruz: .6, asinma: { oran: .3, alt: 0x6b4a34 } }); for (const s of [-1, 1]) Y.kutu(m, 0, .03, s * .18 - .02, L, .058, s * .18 + .02, { pah: 0 }); for (let u = .05; u < L; u += .075) Y.kutu(m, u, .03, -.17, u + .032, .054, .17, { pah: 0 }); }); }
/** ağaçların dibindeki beyaz tır dorsesi */
function dorse(Y, x, z, a, L = 9) { Y.it(x, 0, z, a, () => { Y.kutu(by(), -L / 2, 1.05, -1.22, L / 2, 3.65, 1.22, { pah: .03 }); Y.kutu(M.metalM(0xb7babb, { puruz: .4 }), -L / 2 - .02, .98, -1.24, L / 2 + .02, 1.1, 1.24, { pah: .01 }); for (let u = -L / 2 + 1.1; u < L / 2; u += 1.1) for (const s of [-1, 1]) Y.kutu(by(), u - .012, 1.12, s * 1.222 - .006, u + .012, 3.6, s * 1.222 + .006, { pah: 0 }); Y.kutu(KO(), -L / 2 + .3, 2.2, 1.215, -L / 2 + 1.5, 2.9, 1.235, { pah: 0 }); for (const u of [L / 2 - 1.3, L / 2 - 2.5]) for (const s of [-1, 1]) { const g = new THREE.CylinderGeometry(.5, .5, .32, 28); g.rotateX(Math.PI / 2); g.translate(u, .5, s * 1.0); Y.geo(LS(), g); const h = new THREE.CylinderGeometry(.24, .24, .34, 18); h.rotateX(Math.PI / 2); h.translate(u, .5, s * 1.0); Y.geo(M.galvaniz(), h); } Y.kutu(M.metalM(0x3a3d40), -L / 2 + .2, .72, -.45, L / 2 - .2, .98, .45, { pah: .01 }); for (const s of [-1, 1]) { Y.kutu(M.metalM(0x4a4d50), -L / 2 + 1.8, .1, s * .8 - .05, -L / 2 + 1.9, 1, s * .8 + .05, { pah: .004 }); Y.kutu(M.metalM(0x4a4d50), -L / 2 + 1.7, 0, s * .8 - .15, -L / 2 + 2, .1, s * .8 + .15, { pah: .004 }); } Y.engel(-L / 2, -1.22, L / 2, 1.22); }); }

export function cevre(bl) {
  { const [x, z, t] = I.nokta(S0, D0), Y = bl(x, z); Y.it(x, 0, z, t - Math.PI / 2, () => { sundurma(Y, 9.2, 12.4, { halka: 1, cati: 0x93a2ae, isikli: [-1.2, 2.4] }); ada(Y, 2.2, 3.4, [-1.35, 1.35], 4.3); ada(Y, -2.8, 3.4, [-1.35, 1.35], 4.3); }); }
  { const [x, z, t] = I.nokta(S1, D1), Y = bl(x, z); Y.it(x, 0, z, t - Math.PI / 2, () => { sundurma(Y, 10.9, 6.4, { sol: 1, cati: 0x9b9da0 }); ada(Y, 0, 3.5, [-1.4, 1.4], 4.4); }); }
  { const [x, z, t] = I.nokta(960.6, 11.2); totem(bl(x, z), x, z, t); }
  yikama(bl(346.1, 97), 346.1, 97, Math.atan2(...YK)); izgara(bl(344, 122), [340.6, 118.4], [347.4, 126.4]); dorse(bl(394, 117.3), 394, 117.3, yon(.76, .65));
  for (const [s, d] of [[943.8, 21.4], [944.6, 13.2], [920.2, 17.2]]) { const [x, z] = I.nokta(s, d); koni(bl(x, z), x, z, s); }
}
