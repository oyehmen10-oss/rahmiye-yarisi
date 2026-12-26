// n10: fırın (zemin + 1. kat, kırmızı sac çatı, camlı çatı penceresi) · n10a: batısındaki mavi çatılı ek · n10b: arkadaki beyaz çatılı baraka
import * as THREE from 'three';
import * as M from '../malzeme.js';
import { V } from '../geo.js';
import { YOL } from '../yol.js';
import { duvar } from '../evler.js';
import { P, KP, BK, VT, HB, SVT, yaziM } from '../yapi.js';
import { DZ, MT, PL } from '../ayrinti.js';
import { yerel } from './izmit.js';
export const kimler = ['n10', 'n10a', 'n10b'];
const F = [-.139, .990], C = [62.6, -56.9], W = 10.3, D = 11.5, ON = D / 2, L = yerel(...C, F);
const BEJ = 0xcfb596, BEJ2 = 0xc0a183, SOVE = 0xbd9068, GRI = 0x979896, SIYAH = 0x17191b, KIRMIZI = 0xa3282b, SAC = 0x7c3b39, ALU = 0xa3a7a8, MAVI = 0x2d4260;

/** çizilmiş yüzeyler: ekmek panosu, buzlu cam baskısı, tabela, tente yazısı (hepsi genel söz) */
const MZ = new Map(); const cizM = (ad, w, h, fn, pur = .5) => { if (MZ.has(ad)) return MZ.get(ad); const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.textAlign = 'center'; g.textBaseline = 'middle'; fn(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = M.yama(new THREE.MeshStandardMaterial({ map: t, roughness: pur, vertexColors: true }), { kir: { yer: -9, guc: 0, akis: .14, makro: .05 } }); m.name = 'n10' + ad; MZ.set(ad, m); return m; };
const yazi = (g, t, x, y, p, renk, k = 800) => { g.font = `${k} ${p}px "Segoe UI", Arial`; g.fillStyle = renk; g.fillText(t, x, y); };
const ekmek = (g, x, y, a, b, don = 0, kes = 3) => { g.save(); g.translate(x, y); g.rotate(don); g.fillStyle = 'rgba(40,18,6,.35)'; g.beginPath(); g.ellipse(a * .05, b * .16, a * 1.02, b * 1.02, 0, 0, 7); g.fill(); const q = g.createRadialGradient(-a * .3, -b * .4, b * .1, 0, 0, a); q.addColorStop(0, '#efbd72'); q.addColorStop(.5, '#cf8436'); q.addColorStop(1, '#8a4a1c'); g.fillStyle = q; g.beginPath(); g.ellipse(0, 0, a, b, 0, 0, 7); g.fill(); g.strokeStyle = '#f2d6a2'; g.lineWidth = b * .13; g.lineCap = 'round'; for (let i = 0; i < kes; i++) { const u = (i - (kes - 1) / 2) * a * .52; g.beginPath(); g.moveTo(u - b * .22, b * .42); g.quadraticCurveTo(u - b * .05, 0, u + b * .28, -b * .45); g.stroke(); } g.restore(); };
const basak = (g, x, y, r, renk) => { g.save(); g.translate(x, y); g.strokeStyle = g.fillStyle = renk; g.lineWidth = r * .07; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); g.beginPath(); g.moveTo(0, r * .72); g.lineTo(0, -r * .5); g.stroke(); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * r * .2, r * (.32 - i * .27), r * .09, r * .2, s * .55, 0, 7); g.fill(); } g.beginPath(); g.ellipse(0, -r * .62, r * .09, r * .2, 0, 0, 7); g.fill(); g.restore(); };
const panoM = () => cizM('pano', 1536, 700, (g, w, h) => { const z = g.createLinearGradient(0, 0, 0, h); z.addColorStop(0, '#8a4d22'); z.addColorStop(.62, '#c98f55'); z.addColorStop(1, '#e4d4bd'); g.fillStyle = z; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(250,244,232,${.1 + (i % 7) * .05})`; g.beginPath(); g.arc(560 + (i * 397) % 976, h - (i * i * 31) % 170, 2 + i % 6, 0, 7); g.fill(); } ekmek(g, 860, 130, 190, 84, -.25, 3); ekmek(g, 1190, 110, 210, 92, .18, 4); ekmek(g, 1440, 230, 170, 88, .5, 3); ekmek(g, 1010, 320, 128, 108, .1, 1); ekmek(g, 1290, 360, 150, 118, -.1, 1); ekmek(g, 830, 470, 210, 104, .55, 4); ekmek(g, 1140, 540, 190, 92, -.2, 3); ekmek(g, 1450, 540, 150, 90, .2, 3); g.fillStyle = '#15171a'; g.beginPath(); g.moveTo(0, 0); g.lineTo(690, 0); g.quadraticCurveTo(520, 350, 660, h); g.lineTo(0, h); g.fill(); g.strokeStyle = '#d9a13c'; g.lineWidth = 16; g.beginPath(); g.moveTo(690, 0); g.quadraticCurveTo(520, 350, 660, h); g.stroke(); basak(g, 290, 200, 130, '#d9a13c'); yazi(g, 'TAZE SICAK', 290, 430, 74, '#f1ece2'); yazi(g, 'EKMEK', 290, 540, 128, '#f1ece2', 900); });
const camBaskiM = () => cizM('cam', 1024, 760, (g, w, h) => { const z = g.createLinearGradient(0, 0, 0, h); z.addColorStop(0, '#b9b6a8'); z.addColorStop(1, '#c9c3b0'); g.fillStyle = z; g.fillRect(0, 0, w, h); g.strokeStyle = '#b3913f'; g.lineWidth = 20; g.beginPath(); g.moveTo(0, 520); g.bezierCurveTo(260, 330, 420, 420, 620, 470); g.bezierCurveTo(800, 510, 920, 400, 1024, 430); g.stroke(); g.fillStyle = 'rgba(214,202,172,.95)'; g.beginPath(); g.moveTo(0, 535); g.bezierCurveTo(260, 345, 420, 435, 620, 485); g.bezierCurveTo(800, 525, 920, 415, 1024, 445); g.lineTo(w, h); g.lineTo(0, h); g.fill(); g.globalAlpha = .72; ekmek(g, 210, 640, 150, 70, -.2, 3); ekmek(g, 480, 650, 130, 74, .1, 3); ekmek(g, 740, 640, 150, 72, .2, 3); ekmek(g, 930, 660, 100, 62, -.3, 2); g.globalAlpha = 1; basak(g, 512, 120, 84, '#4a4334'); yazi(g, 'EKMEK FIRINI', 512, 268, 88, '#4a4334', 900); });
const yanM = () => cizM('yan', 300, 760, (g, w, h) => { g.fillStyle = '#17181a'; g.fillRect(0, 0, w, h); ekmek(g, 90, 80, 120, 60, .2, 3); ekmek(g, 235, 130, 110, 58, -.3, 3); yazi(g, 'TAZE', 150, 270, 72, '#eee7d8', 900); yazi(g, 'EKMEK', 150, 345, 72, '#eee7d8', 900); ekmek(g, 120, 520, 130, 80, -.3, 3); ekmek(g, 220, 650, 120, 76, .2, 3); });
const tabelaM = (ad, or, t, sag) => cizM('tab' + ad, Math.min(2048, Math.round(150 * or)), 150, (g, w, h) => { g.fillStyle = '#17191b'; g.fillRect(0, 0, w, h); const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(255,255,255,.07)'); q.addColorStop(1, 'rgba(0,0,0,.1)'); g.fillStyle = q; g.fillRect(0, 0, w, h); basak(g, 95, h / 2, 56, '#e9ecee'); if (sag) { ekmek(g, w - 95, h / 2, 74, 48, -.3, 3); g.fillStyle = '#b3262a'; g.fillRect(w - 440, 84, 240, 34); yazi(g, 'SİMİT · POĞAÇA', w - 320, 102, 26, '#f4f1ea', 700); } g.save(); const x = sag ? w * .45 : w * .58; let p = 122; do { p -= 4; g.font = `900 ${p}px "Segoe UI", Arial`; } while (g.measureText(t).width > w * (sag ? .62 : .66)); yazi(g, t, x, h / 2 + 4, p, '#f3f4f4', 900); g.restore(); });
const duz = (Y, m, x0, x1, y0, y1, z) => { const g = new THREE.PlaneGeometry(x1 - x0, y1 - y0); g.translate((x0 + x1) / 2, (y0 + y1) / 2, z); Y.geo(m, g, { uv: 'koru' }); };
/** iki kat arası uzaklık koruyarak yatay döşeme: noktalar [x, z] (saat yönü fark etmez), üst yüzü y */
const doseme = (Y, m, S, y, kal, renk) => Y.it(0, y, 0, 0, () => Y.levha(m, S.map(([a, b]) => [a, -b]), kal, [], { renk }), -Math.PI / 2);

export function evler(ev, R) { const { KABA } = R;
  // ---- ana bina
  // dükkân yüzü caddeye doğru çarpık: sol ucu evin duvarına yakın, sağ ucu 2 m önde (uydu ve iki sokak görünümü aynı)
  const EG = .156, A0 = [-5.1, ON + .32], cz = (x) => A0[1] + (x - A0[0]) * EG, DL = 10.3, DR = -Math.atan(EG), ca = Math.cos(DR), DM = [0, cz(0)];
  ev('n10', ...C, W, D, F, { on2: 1, avluI: 0, kat: 2, h: 2.85, sub: .14, renk: [BEJ2, BEJ], dog: 0x46301f, gorHep: ['on', 'sol'],
    cati: { t: 'sac', ek: 'x', eg: .47, s: .65, renk: SAC, oluk: 0, sacak: 0xcfc6b4, kalkan: GRI, kalkanM: KABA(), kalkanPen: [[-.44, .32, 1.36, 1.62]], kalkanPenArka: 1 },
    on: [[], [-3.3, .1, 3.5].flatMap((x) => [-1, 1].map((s) => P(x + s * .47, .76, 1.34, .92, { kn: 1, sv: 0 })))],
    sol: [[], [-.985, -.08].map((x) => P(x, .62, 1.27, .9, { kn: 1, sove: SOVE }))], sag: [[P(1.2, 1, .6, 1.7)], [P(-2.6, 1.2), P(2.2, 1.2)]], arka: [[KP(-2.2, 1, 2.1, { renk: 0x6a4a38 })], [BK(3.3), P(-2.4, 1.2)]],
    balkon: [{ yuz: 'arka', kat: 1, x0: 1.7, x1: 5.1, der: 1.15, kork: 'duvar', renk: 0xb7b1a4 }],
    ek: (e) => { const Y = e.Y, o = e.o, H = e.H;
      // 1. kat: pencere çiftlerinin çevresindeki şeftali çerçeve, kapatılmış pencere izi
      for (const x of [-3.3, .1, 3.5]) e.yama('on', x - 1.0, x + 1.0, 3.78, 5.42, SOVE);
      e.yama('sol', 1.75, 3.4, 3.88, 5.24, 0xa89a80, { m: KABA() }); e.boruH('sol', [[1.55, 5.33], [4.25, 5.33]], 0x6f675a, .02, .05, 1);
      e.yama('sol', -5.7, 5.7, H - .16, H + .02, GRI, { m: KABA() }); e.canakD('on', 4.82, 4.5, .36);
      // duvarın saçak altına kadar uzayan üst şeridi (çatı eğimi dik, arası açık kalmasın)
      for (const s of [-1, 1]) Y.kutu(o.siva, -W / 2 + .2, H - .02, s > 0 ? ON - .22 : -ON, W / 2 - .2, H + .32, s > 0 ? ON : -ON + .22, { pah: 0, renk: BEJ }); for (const s of [-1, 1]) for (const q of [-1, 1]) Y.kutu(o.siva, q > 0 ? W / 2 - .21 : -W / 2 + .003, H - .01, s > 0 ? ON - .2 : -ON - .006, q > 0 ? W / 2 - .003 : -W / 2 + .21, H + .31, s > 0 ? ON + .006 : -ON + .2, { pah: 0, renk: BEJ });
      // oluk ve ön sol köşedeki dirsekli beyaz iniş
      { const y = H + .02, z = ON + .7; e.oluklar([[-W / 2 - .65, z, W / 2 + .65, z], [W / 2 + .65, -z, -W / 2 - .65, -z]], y, 0x6e2f2d, [], .65); e.yuz('sol', () => Y.boru(PL(), [V(ON + .62, y - .08, -.1), V(ON + .5, y - .2, .1), V(4.55, 5.35, .08), V(4.55, 3.1, .08)], .05, { seg: 9, don: .12, renk: 0xd6d3c9 })); }
      // camlı çatı penceresi: önü ve yanları cam, üstü koyu kırmızı sac
      e.catiPen(-.25, 4.15, { w: 4.55, h: 1.52, cam: 1, kn: 4, pw: 4.3, ph: 1.26, dog: 0x23282a, m: MT(), renk: 0x2b3032, catiRenk: SAC, tip: 'duz', s: .42 });
      { const y0 = e.catiY(0, 4.15), y1 = y0 + 1.52; for (const s of [-1, 1]) e.yer(-.25 + s * 2.275, 0, 4.15, s * Math.PI / 2, (Y) => { const z = (t) => s * t, S = [[z(.05), y0 + .16], [z(.05), y1 - .1], [z(2.75), y1 - .1]]; Y.levha(M.cam(), S, .012, [], { renk: 0xffffff }); for (const t of [.05, 1.0, 1.9]) Y.cubuk(MT(), V(z(t), y0 + .12 + t * .47, .02), V(z(t), y1 - .08, .02), .055, .05, { pah: .004, renk: 0x23282a }); Y.cubuk(MT(), V(z(0), y0 + .14, .02), V(z(2.8), y1 - .1, .02), .06, .05, { pah: .004, renk: 0x23282a }); Y.kutu(MT(), Math.min(z(-.02), z(3.0)), y1 - .12, -.01, Math.max(z(-.02), z(3.0)), y1, .05, { pah: .004, renk: 0xcfc9bc }); }); }
      // batı duvarında kalın fırın bacası: gövde, daralan omuz, uzun boru, gergi telleri
      e.yuz('sol', () => { const x = -2.75, m = SVT(), T = 7.0; Y.kutu(m, x - .5, 2.6, -.02, x + .5, T, .46, { pah: .02, renk: 0xc2a27a }); Y.it(x, T, .22, Math.PI / 4, () => Y.silindir(m, 0, 0, 0, .5, .26, .5, 4, { renk: 0xb39a7c })); const b = M.metalM(0x8d6f5a, { puruz: .7, metal: .2, asinma: { oran: .3, alt: 0x5e3a26 } }); Y.silindir(b, x, T + .42, .22, .155, .15, 3.05, 18); for (const y of [T + 1.35, T + 2.3]) Y.silindir(b, x, y, .22, .172, .172, .05, 18); Y.silindir(HB(), x, T + 3.42, .22, .19, .19, .22, 18, { renk: 0xc9c4b8 }); for (const [a, c] of [[-1.7, -.6], [1.5, -.7]]) Y.cubuk(M.galvaniz(), V(x, T + 2.4, .22), V(x + a, e.catiY(-5, -2.75 + a) + .08, c), .012, .012, { pah: 0 }); });
      { const y = e.catiY(-2.6, .7); Y.silindir(M.galvaniz(), -2.6, y - .2, .7, .13, .13, .75, 14); Y.silindir(MT(), -2.6, y + .62, .7, .27, .06, .16, 14, { renk: 0x2c2f31 }); }
      for (const a of ['on', 'sol']) (e.dl[a] ??= []).push([-6, .1, 6, H - .2]); // bu iki yüze kendiliğinden sayaç/boru gelmesin (fotoğrafta yok)
      // ---- çarpık dükkân yüzü
      const q0 = o.w, q1 = o.d; const ustY = 2.98, camY = 2.56; const p = (u, t = 0) => [u * ca + t * Math.sin(DR), DM[1] - u * Math.sin(DR) + t * ca];
      doseme(Y, HB(), [[-5.1, ON - .02], [5.12, ON - .02], p(5.15), p(-5.15)], .02, .16, 0xb9b4aa); // iç döşeme
      doseme(Y, HB(), [[-5.12, ON - .02], [5.12, ON - .02], p(5.55, .5), p(-5.45, .5)], ustY, .28, 0x8f8f8c); // üst döşeme (tabelanın arkası)
      { const a = p(5.12), dz = a[1] - ON; e.yer(a[0] - .1, 0, ON + dz / 2, Math.PI / 2, (Y) => duvar(Y, SVT(), -dz / 2, dz / 2, 0, ustY - .2, .16, [], { renk: BEJ2 })); Y.engel(-5.1, ON, a[0], ON + .4); Y.engel(-1, ON + .3, a[0], ON + 1); Y.engel(2, ON + .9, a[0], a[1] - .4); }
      e.yer(DM[0], 0, DM[1], DR, (Y, DD) => { const G = MT(), k = { pah: .008, renk: ALU };
        // direkler, alt ve üst kasa
        for (const [a, b] of [[-5.15, -4.88], [4.88, 5.15]]) Y.kutu(G, a, -.05, -.2, b, camY + .2, .06, k); Y.kutu(G, -4.9, camY, -.16, 4.9, camY + .22, .02, k);
        Y.kutu(G, -4.9, 0, -.14, -1.98, .3, .02, k); Y.kutu(G, -.42, 0, -.14, .32, .52, .02, { ...k, renk: 0xcfd0cd }); Y.kutu(G, 1.68, 0, -.14, 4.9, .3, .02, k); for (const x of [-1.98, -.52, .3, 1.62]) Y.kutu(G, x - .05, 0, -.14, x + .07, camY, .03, k);
        // solda buzlu baskılı cam
        duz(Y, camBaskiM(), -4.88, -2.03, .3, camY, -.03); Y.kutu(G, -4.88, .3, -.12, -2.03, camY, -.045, { pah: 0, renk: 0x6e6f6c }); Y.kutu(G, -3.49, .3, -.05, -3.44, camY, .0, k);
        // açık kapı: karanlık içerisi, ekmek arabası, dışa açılmış kanat
        Y.kutu(DZ(), -1.93, .02, -.86, -.55, camY, -.82, { pah: 0, renk: 0x1c1a18 }); for (const x of [-1.72, -1.02]) for (const z of [-.72, -.42]) Y.cubuk(M.galvaniz(), V(x, .06, z), V(x, 1.85, z), .025, .025, { pah: 0 }); for (let i = 0; i < 7; i++) { const y = .3 + i * .24; Y.kutu(M.galvaniz(), -1.74, y, -.74, -1.0, y + .02, -.4, { pah: 0 }); for (let j = 0; j < 4; j++) if ((i * 3 + j) % 5) DD.kutu(DZ(), -1.7 + j * .17, y + .02, -.7, -1.56 + j * .17, y + .1, -.44, { pah: .035, renk: j % 2 ? 0xb8742f : 0xc98a42 }); }
        Y.it(-1.9, 0, .02, -1.32, () => { for (const [a, b, c, d] of [[0, .03, .07, 2.36], [1.2, .03, 1.27, 2.36], [0, .03, 1.27, .28], [0, 2.28, 1.27, 2.36]]) Y.kutu(G, a, b, -.025, c, d, .025, { pah: .005, renk: 0x3b4042 }); Y.kutu(M.cam(), .06, .26, -.006, 1.22, 2.3, .006, { pah: 0 }); Y.boru(M.galvaniz(), [V(1.12, .95, .03), V(1.12, .95, .08), V(1.12, 1.35, .08), V(1.12, 1.35, .03)], .012, { seg: 8, don: .02 }); });
        // dar cam, ikinci kapı, tezgâhlı vitrin
        for (const q of [VT(-.05, .62, camY - .54, { y: .52, kn: 1, dog: ALU }), VT(.99, 1.16, camY - .06, { y: .05, kn: 1, dog: 0x3b4042 }), VT(3.28, 3.12, camY - .32, { y: .31, kn: 2, dog: ALU })]) e.oge(q, 0, true, 0);
        Y.boru(M.galvaniz(), [V(.5, .95, -.02), V(.5, .95, .05), V(.5, 1.4, .05), V(.5, 1.4, -.02)], .013, { seg: 8, don: .02 });
        for (let i = 0; i < 9; i++) DD.kutu(DZ(), 1.9 + i * .32, .42, -.62, 2.14 + i * .32, .53, -.3, { pah: .045, renk: i % 3 ? 0xb9762f : 0xd09a52 });
        // tabela: siyah kutu, üstünde kırmızı bant; projektörler
        const z = .52; Y.kutu(G, -5.62, 2.5, z - .1, 5.66, 3.2, z + .06, { pah: .012, renk: SIYAH }); Y.kutu(G, -5.65, 3.2, z - .12, 5.69, 3.29, z + .09, { pah: .012, renk: KIRMIZI }); duz(Y, tabelaM('on', 11.2 / .66, 'EKMEK FIRINI', 1), -5.58, 5.62, 2.52, 3.18, z + .066);
        Y.kutu(G, -5.6, 2.46, .02, 5.6, 2.52, z, { pah: 0, renk: 0x5a5d5e });
        // sağ yan ve sol yan tabela
        Y.kutu(G, 5.54, 2.5, -.9, 5.66, 3.2, z, { pah: .01, renk: SIYAH });
        // iki parça bordo tente
        o.d = 0; e.sundurma('on', -5.2, -1.02, 2.46, 1.75, { branda: 1, renk: 0x72303a, dus: .42, ayak: 0 }); e.sundurma('on', -.98, 5.15, 2.46, 1.75, { branda: 1, renk: 0x72303a, dus: .42, ayak: 0 }); o.d = q1;
        for (const [a, b, t] of [[-5.18, -1.04, 'SICAK EKMEK'], [-.96, 5.13, 'SİMİT · POĞAÇA · PASTA']]) duz(Y, yaziM(t, 0x72303a, 0xf0e4dc, (b - a) / .2), a, b, 1.93, 2.13, 1.79);
        // saha dolabı (elektrik), taş basamak
        Y.it(-5.35, 0, .5, .05, () => { const B = M.boyaliBeton(0xc9c1a8, { asinma: { oran: .05, alt: 0x8d8a80, dipte: .2 }, kir: { boy: .3, guc: .5, akis: .3 } }); Y.kutu(HB(), -.4, -.05, -.2, .4, .14, .2, { pah: .01 }); Y.kutu(B, -.37, .14, -.17, .37, 1.32, .17, { pah: .015 }); Y.kutu(B, -.41, 1.32, -.21, .41, 1.38, .21, { pah: .015 }); Y.kutu(B, -.33, .2, .165, .33, 1.27, .18, { pah: .004 }); DD.kutu(PL(), .2, .72, .18, .24, .86, .2, { pah: .004, renk: 0x26282a }); Y.engel(-.4, -.2, .4, .2); });
        Y.kutu(HB(), 5.3, -.05, -.1, 5.75, .28, .25, { pah: .03, renk: 0xb8b2a2 });
        for (const x of [-4.4, 1.5]) { DD.boru(PL(), [V(x, 3.27, .5), V(x, 3.45, .62), V(x, 3.42, .9)], .013, { egri: 1, seg: 6, n: 8, renk: 0x2a2d2f }); DD.kutu(PL(), x - .09, 3.36, .86, x + .09, 3.42, .98, { pah: .01, renk: 0x2a2d2f }); } });
      // batıya dönen yan tabela (ana tabeladan yüksek) ve altındaki afişli cam
      { const [x, t] = p(-5.62, .55); e.yer(x, 0, t, -Math.PI / 2, (Y) => { Y.kutu(MT(), -3.0, 2.96, -.1, .02, 3.68, .06, { pah: .012, renk: SIYAH }); Y.kutu(MT(), -3.03, 3.68, -.12, .05, 3.77, .09, { pah: .012, renk: KIRMIZI }); duz(Y, tabelaM('yan', 2.96 / .68, 'FIRIN', 0), -2.96, 0, 2.98, 3.66, .066); for (const u of [-2.6, -1.2]) Y.cubuk(M.galvaniz(), V(u, 3.3, -.08), V(u, 3.3, -.5), .04, .04, { pah: 0 }); }); }
      e.yuz('sol', () => { const x1 = p(-5.15)[1]; Y.kutu(MT(), 4.98, .0, -.02, 5.06, 2.62, .1, { pah: .006, renk: ALU }); Y.kutu(MT(), 5.06, .1, -.02, x1, 2.62, .05, { pah: .004, renk: 0x54585a }); duz(Y, yanM(), 5.07, x1 - .06, .35, 2.25, .056); }); } });

  // ---- batıdaki mavi çatılı ek: önü 7,4 m kapalı, arkası açık sundurma
  const ax0 = -8.05, ax1 = -W / 2 - .02, ao = 4.95, ak = -2.45, aw = ax1 - ax0, ad = ao - ak; const AC = L((ax0 + ax1) / 2, (ao + ak) / 2);
  ev('n10a', ...AC, aw, ad, F, { kat: 1, h: 2.3, sub: .16, renk: BEJ2, kor: 1, gorHep: ['on', 'sol'], cati: { t: 'yok' },
    on: [[KP(-.95, .96, 1.9, { renk: 0x74292c, sun: 0, bas: 0, sove: SOVE, soveG: .13 })]], sol: [[P(-.95, .5, .32, 1.72, { kn: 1, sv: 0 }), P(-2.3, .72, 1.85, .1, { kn: 1, sv: 0, dog: 0xe4e4e0, dz: 0 })]], sag: [[]], arka: [[KP(.4, .9, 1.95, { renk: 0x6d6a64 })]],
    ek: (e) => { const Y = e.Y, H = e.H, X = aw / 2, Z = ad / 2, yb = 2.52, yd = 3.06, y = (x) => yb + (x + X) / (2 * X) * (yd - yb), G = MT();
      // çatı altı üçgen duvarlar ve mavi oluklu sac (batıya eğimli)
      for (const z of [Z, -Z + .2]) Y.it(0, 0, z - .2, 0, () => Y.levha(SVT(), [[-X, H - .02], [X, H - .02], [X, y(X) - .05], [-X, y(-X) - .05]], .2, [], { renk: BEJ2 }));
      e.kirikCati([[-X - .32, y(-X - .32)], [X - .02, y(X)]], -Z - 2.75, Z + .28, MAVI, { pas: .03 });
      // demir kapının kuşakları ve kolu, yanında alçak bordo sac kapak, beton eşik
      e.yuz('on', () => { for (const [a, b] of [[.22, .3], [1.05, 1.12], [1.95, 2.02]]) Y.kutu(G, -1.4, a, -.1, -.5, b, -.03, { pah: .006, renk: 0x652427 }); Y.kutu(G, -.965, .22, -.1, -.935, 2.0, -.025, { pah: .004, renk: 0x561d20 }); Y.kutu(PL(), -.88, 1.08, -.04, -.76, 1.12, .02, { pah: .006, renk: 0x2a2c2e });
        Y.kutu(G, .42, .2, -.02, 1.38, 1.56, .045, { pah: .008, renk: 0x572629 }); Y.kutu(G, .47, .25, .03, 1.33, 1.51, .06, { pah: .006, renk: 0x6a2a2e }); for (const [a, b] of [[.62, 'a'], [1.15, 'b']]) Y.kutu(G, .4, a, .05, .52, a + .08, .075, { pah: .004, renk: 0x3a2a2a }); Y.kutu(HB(), -X - .05, -.05, 0, X, .13, .42, { pah: .02, renk: 0xb6afa2 }); });
      // batı yüzünde ekmek panosu
      e.yuz('sol', () => { const a = -.2, b = Z - .28; Y.kutu(G, a - .04, .42, -.02, b + .04, 2.2, .035, { pah: .005, renk: 0xe6e5e0 }); duz(Y, panoM(), a, b, .46, 2.16, .04); Y.kutu(HB(), -2.85, -.05, 0, -1.8, .14, .5, { pah: .02, renk: 0xaaa497 }); for (const u of [.4, 1.9]) { Y.cubuk(G, V(u, 2.32, .02), V(u, 2.42, .3), .02, .02, { pah: 0, renk: 0x8a8d8c }); } Y.silindir(PL(), 0, 0, 0, .001, .001, .001, 3); });
      // arkadaki açık sundurma: direkler, tepsili ekmek arabası, beyaz oluklu sac perde
      { const z0 = -Z, z1 = -Z - 2.6, T = M.metalM(0x6d7274, { puruz: .6, metal: .3 }); for (const [a, c] of [[-X, z1], [-X, z1 + 1.3], [X - .12, z1]]) Y.kutu(T, a, -.05, c, a + .07, y(a) - .04, c + .07, { pah: .004 }); Y.cubuk(T, V(-X + .03, y(-X) - .08, z0), V(-X + .03, y(-X) - .08, z1), .06, .06, { pah: 0 });
        Y.kutu(HB(), -X, -.1, z1, X, .08, z0, { pah: .01, renk: 0x9c978b }); Y.kutu(M.metalM(0xd9dbd6, { puruz: .55, metal: .1, asinma: { oran: .06, alt: 0x8a5a3a } }), -X - .03, .05, z1, -X, 2.05, z1 + 1.3, { pah: .002 }); for (let i = 0; i < 12; i++) Y.kutu(M.metalM(0xd9dbd6, { puruz: .55, metal: .1 }), -X - .05, .05, z1 + .03 + i * .107, -X - .02, 2.05, z1 + .07 + i * .107, { pah: .003 });
        const g = M.galvaniz(), cx = -X + .75, zc = z0 - .7; for (const a of [-.3, .3]) for (const c of [-.4, .4]) Y.cubuk(g, V(cx + a, .1, zc + c), V(cx + a, 1.85, zc + c), .028, .028, { pah: 0 }); for (let i = 0; i < 9; i++) Y.kutu(g, cx - .31, .3 + i * .18, zc - .41, cx + .31, .315 + i * .18, zc + .41, { pah: 0 }); Y.engel(-X, z1, X, z0); } } });

  // ---- arkadaki beyaz çatılı baraka (sokaktan görünmez; yeri ve çatısı uydudan)
  const BC = L(3.1, -9.45), bw = 4.5, bd = 5.9; ev('n10b', ...BC, bw, bd, F, { kat: 1, h: 2.35, sub: .1, renk: 0xb0a998, siva: KABA(), kor: 1, yakin: 0, cati: { t: 'yok' }, on: [[]], sol: [[KP(1.2, 1, 2, { renk: 0x7b7f7e, sun: 0 }), P(-1.4, 1, .7, 1.2)]], sag: [[P(0, 1, .7, 1.2)]], arka: [[]],
    ek: (e) => { const Y = e.Y, H = e.H, X = bw / 2, Z = bd / 2, y = (x) => H + .06 + (x + X) / bw * .5; for (const z of [Z, -Z + .2]) Y.it(0, 0, z - .2, 0, () => Y.levha(KABA(), [[-X, H - .02], [X, H - .02], [X, y(X) - .05], [-X, y(-X) - .05]], .2, [], { renk: 0xb0a998 })); Y.kutu(KABA(), X - .2, H - .02, -Z + .2, X, y(X) - .07, Z - .2, { pah: 0, renk: 0xb0a998 }); e.kirikCati([[-X - .25, y(-X - .25)], [X + .22, y(X + .22)]], -Z - .22, Z + .22, 0xcfd0ca, { pas: .05 }); } });
}
/** dükkânın önü: kaldırıma ve doğudaki parke avluya bitişik parke */
export function alan({ AVLU, nk, boyunca }) { const I = YOL.izmit; AVLU.push({ P: [L(-5.15, 4.6), ...boyunca(I, nk(I, L(-5.15, 6.4), 8.7), nk(I, [62, -36], 8.7), 8.7, 2), [66.9, -49.3], L(5.2, 4.6)], tur: 'parke' }); }
