// n9: camekânlı doğrama dükkânı; yarım kat yüksekte cam kat, üstünde sola taşan beyaz kat (köşe balkonlu), solda yüksek sundurmalı teras
import * as THREE from 'three';
import * as M from '../malzeme.js';
import { V } from '../geo.js';
import { duvar, KRM } from '../evler.js';
import { sac3 as olukluSac } from './y_L.js';
import { P, BK, SVT, HB, korkuluk, bahceDuvar } from '../yapi.js';
import { MT, PL, AH, YP } from '../ayrinti.js';
import { catiKur, yerel } from './izmit.js';

export const kimler = ['n9'];
const BAK = [-.407, .914], W = 12.4, D = 13, SUB = 1.95, H1 = 3.35, H2 = 3.05;
const [X, Z] = yerel(111.8, -37.9, BAK)(.5, 0); // cam kat, üst kattan 1 m dar (sağa yaslı)
const BEYAZ = 0xcfccc4, MAVI = 0xb2bbc0, SIYAH = 0x1b1f21, SOVE = 0x7e8587, MOR = 0x9d8b93, KIZIL = 0x6d392d, CELIK = 0xc3c8cb;
const K_CATI = KRM.n9kahve = { ad: 'n9kahve', renk: [0x7f4c3a, 0x884f3d, 0x754535, 0x8f5744], dag: .10, yosun: .30, bozuk: 1.1 };

/** siyah tabela bandı: iki-üç satırlık beyaz yazı öbekleri (genel sözler) */
let bantM = null, ustM = null;
const tuvalM = (W0, H0, ciz) => { const c = document.createElement('canvas'); c.width = W0; c.height = H0; const g = c.getContext('2d'); g.fillStyle = '#1d2124'; g.fillRect(0, 0, W0, H0); g.textAlign = 'center'; g.textBaseline = 'middle'; ciz(g); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = M.yama(new THREE.MeshStandardMaterial({ map: t, roughness: .45, vertexColors: true }), { kir: { yer: -9, guc: 0, akis: .18, makro: .06 } }); m.name = 'yazi'; return m; };
const bant = () => bantM ??= tuvalM(4096, 220, (g) => { const s = 4096 / 12.4, yaz = (x, w, L) => { const h = L.length > 2 ? 58 : 74; L.forEach((t, i) => { let f = h * .92; do { g.font = `700 ${f}px "Segoe UI", Arial`; f -= 2; } while (g.measureText(t).width > w * s && f > 20); g.fillText(t, (x + 6.2) * s, 110 + (i - (L.length - 1) / 2) * h); }); }; g.fillStyle = '#f1f0ea';
  [['ALÜMİNYUM', 'DOĞRAMA'], ['KATLANIR', 'CAM', 'SİSTEMLERİ'], ['PVC', 'PENCERE', 'SİSTEMLERİ'], ['CAM', 'BALKON', 'SİSTEMLERİ'], ['TEMPERLİ', 'CAM', 'SİSTEMLERİ']].forEach((L, i) => yaz(-5.5 + i * 1.24, 1.05, L)); [['SİNEKLİK', 'SİSTEMLERİ'], ['OTOMATİK', 'PANJUR', 'SİSTEMLERİ'], ['KÜPEŞTE', 'SİSTEMLERİ'], ['DUŞAKABİN', 'SİSTEMLERİ']].forEach((L, i) => yaz(2.62 + i * 1.02, .9, L)); });
const ustTabela = () => ustM ??= tuvalM(1024, 360, (g) => { g.strokeStyle = '#3a3f43'; g.lineWidth = 10; g.strokeRect(8, 8, 1008, 344); g.fillStyle = '#d97b3a'; g.font = '700 128px "Segoe UI", Arial'; g.fillText('DOĞRAMA & CAM', 512, 120, 900); g.fillStyle = '#efeee8'; g.font = '600 58px "Segoe UI", Arial'; g.fillText('ALÜMİNYUM · PVC · CAM BALKON', 512, 226, 900); g.font = '600 48px "Segoe UI", Arial'; g.fillText('İMALAT VE MONTAJ', 512, 298); });
const levha = (Y, m, x0, x1, y0, y1, z) => { const g = new THREE.PlaneGeometry(x1 - x0, y1 - y0); g.translate((x0 + x1) / 2, (y0 + y1) / 2, z); Y.geo(m, g, { uv: 'koru' }); };

/** camekânın yeşile çalan koyu camı: asıl camın hemen arkasında ince renk katı */
let yesilM = null; const yesilCam = () => yesilM ??= (() => { const m = M.yama(new THREE.MeshStandardMaterial({ color: 0x0f3a33, roughness: .3, transparent: true, opacity: .42, depthWrite: false, vertexColors: true }), { gvKay: .4, kir: { yer: -9, boy: .1, guc: 0, akis: 0, makro: 0 } }); m.name = 'yesilcam'; return m; })();

export function evler(ev) {
  const bos = (x0, x1, h) => ({ t: 'bos', x: (x0 + x1) / 2, w: x1 - x0, h, y: .02 });
  ev('n9', X, Z, W, D, BAK, { on2: 1, avluI: 1, kat: 1, h: H1, sub: SUB, oto: 0, siva: SVT(), subRenk: MOR, renk: MAVI, yuzRenk: { on: SIYAH, sol: 0x8d8f8c }, dog: 0xefeeea, cati: { t: 'yok', fy: (x, z) => SUB + H1 + H2 + .18 + .3 * Math.max(0, Math.min(7.35 - Math.abs(x + .5), 7.15 - Math.abs(z))) },
    on: [[bos(-6, 6, 2.62)]], sol: [[bos(4.0, 6.0, 2.5), P(-3.6, 1.3)]], sag: [[P(3.6, 1.2, .7, 1.7)]], arka: [[P(-3.4, 1.4), P(2.6, 1.4)]], gorHep: ['on', 'sol', 'sag'],
    ek: (e, Y) => { const S = SVT(), F = D / 2, y1 = SUB + H1, H = y1 + H2, q0 = { pah: 0 }, m = MT(), DS = M.dograma(SIYAH), CL = M.metalM(CELIK, { puruz: .3, metal: .55 }), KR = M.karanlik();
      const XL = -7.2, XB = -1.85, XR = 6.2, ZB = 5.0; // üst kat: sol kenar, balkon sağ duvarı, sağ kenar, balkon arka duvarı
      const duv = (x, z, ry, a, b, y, yt, Q, renk) => e.yer(x, 0, z, ry, () => { duvar(Y, S, a, b, y, yt, .16, Q.map((p) => [p.x - p.w / 2, y + p.y, p.x + p.w / 2, y + p.y + p.h]), { renk }); for (const p of Q) e.oge({ bas: 0, sun: 0, sv: 0, ...p }, y, true, 1); });
      /** gri panel içinde yan yana dar pencereler: x0 panel solu, L = [boşluk, kanat, boşluk, kanat, …, boşluk] */
      const grup = (x0, L, h, y = .98) => { const Q = [], B = []; let x = x0; L.forEach((w, i) => { if (i % 2) Q.push(P(x + w / 2, w, h, y, { kn: 1, dz: 0 })); else B.push([x, x + w]); x += w; }); return { Q, ciz: () => { const s = (a, b, c, d) => Y.kutu(S, a, y1 + b, -.02, c, y1 + d, .03, { pah: .005, renk: SOVE }); for (const [a, b] of B) s(a, y, b, y + h); s(x0, y + h, x, y + h + .13); s(x0, y - .1, x, y); Y.kutu(HB(), x0 - .04, y1 + y - .135, -.01, x + .04, y1 + y - .1, .07, { pah: .005 }); } }; };
      // --- üst kat duvarları
      const g2 = grup(-.98 - 2.175, [.13, .68, .3, .7, .3, .68, .13], 1.52), g3 = grup(3.5 - 2.175, [.12, .74, .26, .74, .12], 1.52), g1 = grup(-5.45 + 4.525, [.12, .86, .12, .66, .12, .9, .12], 1.5, .85);
      e.yer(2.175, 0, F, 0, () => { g2.ciz(); g3.ciz(); }); duv(2.175, F, 0, -4.025, 4.025, y1, H, [...g2.Q, ...g3.Q], BEYAZ);
      e.yer(-4.525, 0, ZB, 0, () => g1.ciz()); duv(-4.525, ZB, 0, -2.675, 2.675, y1, H, g1.Q, BEYAZ);
      duv(XB, 5.75, -Math.PI / 2, -.75, .59, y1, H, [BK(-.12, .82, 2.15, { kn: 1 })], BEYAZ); e.yer(XB, 0, 5.75, -Math.PI / 2, () => { for (const [a, b, c, d] of [[-.63, 0, -.53, 2.3], [.29, 0, .39, 2.3], [-.53, 2.2, .29, 2.3]]) Y.kutu(S, a, y1 + b + .04, -.02, c, y1 + d, .02, { pah: .004, renk: SOVE }); });
      duv(XL, 0, -Math.PI / 2, -2.8, 4.84, y1, H, [P(-1.7, .75, 1.25, 1.0, { kn: 1 })], BEYAZ); duv(XL, 0, -Math.PI / 2, -F + .16, -2.8, y1, H, [], MAVI);
      duv(XR, 0, Math.PI / 2, -F + .16, F - .16, y1, H, [P(-1.6, 1.3, 1.3), P(3.8, .7, .7, 1.6, { kn: 1 })], MAVI); duv(-.5, -F, Math.PI, -6.7, 6.7, y1, H, [P(-4, 1.4), P(0, 1.4), P(4, 1.4)], MAVI);
      // balkonun solundaki koyu perde/kapı
      e.yer(-6.62, 0, ZB, 0, () => { const L = M.bezM(0x27303d); Y.kutu(KR, -.45, y1 + .04, .005, .45, y1 + 2.55, .015, q0); for (let i = 0; i < 9; i++) Y.silindir(L, -.4 + i * .1, y1 + .06, .05 + (i % 2) * .025, .052, .045, 2.48, 8); Y.boru(CL, [V(-.52, y1 + 2.57, .06), V(.52, y1 + 2.57, .06)], .014, { seg: 6 }); });
      // --- sola taşan döşeme, balkon tabanı, alın, tavan, korkuluk
      Y.kutu(S, XL, y1 - .16, -F, -W / 2 - .001, y1, F, { pah: .01, renk: BEYAZ }); Y.kutu(HB(), XL + .02, y1, ZB - .02, XB, y1 + .04, F - .06, { pah: 0, renk: 0xb4b0a6 }); Y.kutu(S, XL - .04, y1 + .001, F - .08, XB, y1 + .13, F + .04, { pah: .01, renk: BEYAZ }); Y.kutu(S, XL - .04, y1 + .001, ZB, XL + .08, y1 + .13, F - .08, { pah: .008, renk: BEYAZ });
      Y.kutu(S, XL, H - .1, ZB - .02, XB, H - .005, F, { pah: 0, renk: 0xeae7df }); Y.silindir(PL(), -4.4, H - .19, 5.8, .06, .045, .09, 12, { renk: 0xf1efe6 });
      korkuluk(e, Y, [XL + .03, F - .02], [XB - .01, F - .02], y1 + .13, 'demir', { demir: CELIK, h: .86, renk: CELIK }); korkuluk(e, Y, [XL + .03, ZB + .02], [XL + .03, F - .05], y1 + .13, 'demir', { demir: CELIK, h: .86, renk: CELIK });
      Y.boru(M.galvaniz(), [V(XL + .03, y1 + .5, 5.7), V(XL - .3, y1 + .5, 5.7), V(XL - .3, y1 + .95, 5.7)], .022, { seg: 7 }); e.canak(XL - .3, y1 + .92, 5.7, 2.3, .44);
      // --- çatı
      catiKur(e, { x: -.5, z: 0, w: 13.4, d: D, H, t: 'kirma', tur: K_CATI, s: .65, eg: .3, sacak: 0x74483c, oluk: 0 }); { const X = 13.4 / 2 + .65, Z = D / 2 + .65, y = H + .13; for (const [a, b, c, d] of [[-.5 - X, Z + .055, -.5 + X, Z + .055], [-.5 - X, -Z - .055, -.5 + X, -Z - .055], [-.5 + X + .055, Z, -.5 + X + .055, -Z], [-.5 - X - .055, Z, -.5 - X - .055, -Z]]) Y.cubuk(M.plastik(0x552a22, .5), V(a, y - .045, b), V(c, y - .045, d), .1, .11, { pah: .03 }); }
      e.baca(2.2, 4.7, .95, { r: .21, renk: 0x6a4a3e }); { const y = e.catiY(-5, -.6); Y.silindir(M.galvaniz(), -5, y - .1, -.6, .06, .06, .55, 10); Y.silindir(M.galvaniz(), -5, y + .5, -.6, .11, .01, .09, 10); }
      const bo = M.plastik(0xcfcfc8, .45); Y.boru(bo, [V(XL - .5, H + .06, 4.7), V(XL - .3, H - .1, 4.72), V(XL - .06, H - .3, 4.76), V(XL - .06, y1 - .3, 4.76)], .042, { seg: 9, don: .07 }); Y.boru(bo, [V(XR + .55, H + .06, 6.1), V(XR + .3, H - .12, 6.1), V(XR + .06, H - .32, 6.1), V(XR + .06, .14, 6.1), V(XR + .2, .06, 6.1)], .042, { seg: 9, don: .07 }); for (const y of [1.2, 2.8, 4.4, 6, 7.4]) Y.kutu(m, XR - .01, y, 6.04, XR + .115, y + .03, 6.16, { pah: 0, renk: 0xb9b8ae });
      Y.boru(PL(), [V(3.38, y1 + 1.05, F + .015), V(3.38, y1 + .02, F + .015)], .014, { seg: 6, renk: 0x6d7478 });
      // --- cam kat: siyah doğrama, tek parça camlar
      const cerc = (a, b, c, d, z = 0) => Y.kutu(DS, a, SUB + b, -.13 + z, c, SUB + d, -.03 + z, { pah: .005 }), camKur = (a, b, c, d) => { for (const [mm, z] of [[yesilCam(), -.095], [M.cam(), -.08]]) Y.dort(mm, V(a, SUB + b, z), V(c, SUB + b, z), V(c, SUB + d, z), V(a, SUB + d, z)); };
      const yT = 2.64, kap = [.06, 1.88];
      e.yer(0, 0, F, 0, () => { Y.kutu(DS, -6.02, SUB, -.24, -5.62, SUB + yT, .02, { pah: .008 }); Y.kutu(DS, 5.86, SUB, -.24, 6.02, SUB + yT, .02, { pah: .008 }); cerc(-5.62, .02, 5.86, .12); cerc(-5.62, yT - .08, 5.86, yT + .01);
        for (const x of [-4.35, -2.95, -1.3]) cerc(x - .025, .12, x + .025, yT - .08); for (const x of [3.35, 4.65]) cerc(x - .025, .12, x + .025, yT - .08); for (const x of [kap[0] - .06, kap[1] + .06]) cerc(x - .06, .02, x + .06, yT);
        const G = [-5.62, -4.375, -4.325, -2.975, -2.925, -1.325, -1.275, kap[0] - .12, kap[1] + .12, 3.325, 3.375, 4.625, 4.675, 5.86]; for (let i = 0; i < G.length; i += 2) camKur(G[i], .12, G[i + 1], yT - .08); cerc(-4.325, 1.98, -2.975, 2.02);
        // çift kanat cam kapı, boydan kulplar; sağ kanat aralık
        cerc(kap[0], 2.18, kap[1], 2.25); camKur(kap[0], 2.25, kap[1], yT - .08); const w = (kap[1] - kap[0]) / 2, kanat = (yn) => { const u = (a, b) => yn > 0 ? [a, b] : [-b, -a], k = (a, b, c, d) => { const [p, q] = u(a, c); Y.kutu(DS, p, SUB + b, -.03, q, SUB + d, .03, { pah: .004 }); }; k(0, .02, .07, 2.17); k(w - .08, .02, w - .01, 2.17); k(.07, .02, w - .08, .16); k(.07, 2.09, w - .08, 2.17); const [p, q] = u(.07, w - .08); Y.dort(M.cam(), V(p, SUB + .16, 0), V(q, SUB + .16, 0), V(q, SUB + 2.09, 0), V(p, SUB + 2.09, 0)); const kx = yn * (w - .15); Y.boru(CL, [V(kx, SUB + .55, .07), V(kx, SUB + 1.7, .07)], .017, { seg: 8 }); for (const y of [.7, 1.55]) Y.boru(CL, [V(kx, SUB + y, 0), V(kx, SUB + y, .07)], .011, { seg: 6 }); };
        e.yer(kap[0], 0, -.09, 0, () => kanat(1)); e.yer(kap[1], 0, -.09, -1.2, () => kanat(-1)); });
      e.yer(-W / 2, 0, 0, -Math.PI / 2, () => { cerc(4.0, .02, 6.0, .1); cerc(4.0, 2.44, 6.0, 2.52); for (let i = 0; i <= 6; i++) cerc(4.0 + i * .325, .1, 4.05 + i * .325, 2.44); for (const y of [.55, 1.0, 1.45, 1.9]) cerc(4.0, y, 6.0, y + .035); camKur(4.0, .1, 6.0, 2.44); });
      // içerisi: koyu salon, beyaz uzun tezgâh, profil ve pencere örnekleri
      { const a = -5.97, b = 5.97, zi = 3.2, zo = F - .23, yb = SUB + .015, yt = y1 - .02, dort = (p, q, r, s, renk) => Y.dort(KR, V(...p), V(...q), V(...r), V(...s), { renk }); dort([a, yb, zi], [b, yb, zi], [b, yt, zi], [a, yt, zi], 0x8fa89c); dort([a, yb, zo], [b, yb, zo], [b, yb, zi], [a, yb, zi], 0xc9c6bc); dort([a, yt, zi], [b, yt, zi], [b, yt, zo], [a, yt, zo], 0x8a8f8a); dort([a, yb, 4.0], [a, yb, zi], [a, yt, zi], [a, yt, 4.0], 0x9aa89f); dort([b, yb, zi], [b, yb, zo], [b, yt, zo], [b, yt, zi], 0x9aa89f);
        const T = M.sivaM(0xffffff, { kaba: .1 }), k = (x0, y0, z0, x1, yy, z1, renk) => Y.kutu(T, x0, SUB + y0, z0, x1, SUB + yy, z1, { pah: .012, renk }); k(-5.4, .02, 4.9, -2.5, .92, 5.35, 0xd3dad4); k(-5.45, .92, 4.85, -2.45, .97, 5.42, 0xeceeea); k(-3.05, .97, 4.95, -2.5, 1.22, 5.3, 0xd3dad4); k(-1.25, .02, 5.2, -.25, .8, 5.65, 0xdfe3de); k(-1.15, .8, 5.25, -.75, 1.05, 5.6, 0xc8cfc9);
        for (let i = 0; i < 6; i++) k(-2.25 + i * .15, .02, 5.5 + (i % 2) * .06, -2.18 + i * .15, 1.9 + (i * 7 % 5) * .1, 5.57 + (i % 2) * .06, [0xb9b7aa, 0x7d827c, 0xcfd0c8, 0x8b7258][i % 4]);
        const cv = (x, y, w, h, z, renk = 0xe9e9e4) => { k(x, y, z, x + .06, y + h, z + .05, renk); k(x + w - .06, y, z, x + w, y + h, z + .05, renk); k(x + .06, y, z, x + w - .06, y + .06, z + .05, renk); k(x + .06, y + h - .06, z, x + w - .06, y + h, z + .05, renk); }; cv(2.35, .85, .55, .75, 5.5); cv(3.05, .85, .5, .65, 5.55); cv(3.75, .02, .85, 2.05, 5.3); cv(4.1, .9, .42, .75, 5.5, 0x9a7a52); cv(4.95, .3, .42, 1.15, 5.65); cv(5.3, .02, .5, 1.9, 5.2, 0x3c4245); k(2.25, .02, 5.4, 3.65, .8, 5.75, 0x4a5258); for (const x of [2.6, 3.3, -4.6]) Y.silindir(M.metalM(0x55606a, { puruz: .5 }), x - 6.0 + 6.0, SUB + .02, 4.0, .22, .2, .5, 14); }
      // --- tabela bandı, üst tabela, kapı üstü levhası, ışıldaklar
      const b0 = y1 - .69; Y.kutu(m, -W / 2 - .05, b0, F - .02, W / 2 + .05, y1 - .002, F + .15, { pah: .012, renk: 0x1d2124 }); levha(Y, bant(), -6.2, 6.2, b0 + .012, y1 - .014, F + .153);
      Y.kutu(m, -1.46, y1 + .0, F, 1.26, y1 + .945, F + .17, { pah: .012, renk: 0x24282a }); levha(Y, ustTabela(), -1.43, 1.23, y1 + .012, y1 + .933, F + .173);
      e.tabela('on', .1, 1.9, y1 - .56, y1 - .27, 'HOŞ GELDİNİZ', 0xefeeea, 0xb3342a, .15); for (const [x, y] of [[5.9, -.78], [6.02, -.92]]) { Y.kutu(PL(), x - .07, y1 + y - .05, F + .03, x + .07, y1 + y + .05, F + .17, { pah: .01, renk: 0xe6e6e0 }); Y.kutu(PL(), x - .015, y1 + y, F - .01, x + .015, y1 + y + .02, F + .04, { pah: 0, renk: 0x8b9093 }); }
      // --- bodrum ön yüzü: kızıl alın, beyaz pencere, bej pano, sağda karanlık sundurma altı
      const T0 = F + .026; Y.kutu(HB(), -6.85, SUB - .33, F - .02, -.02, SUB - .001, F + .48, { pah: .015, renk: KIZIL }); Y.kutu(HB(), 1.98, SUB - .22, F, W / 2 + .03, SUB - .001, F + .06, { pah: .008, renk: 0x6b6d6e });
      { const x0 = -4.85, x1 = -1.85, a = .12, b = 1.42, F2 = M.dograma(0xe6e5df), k = (p, q, r, s, d = .085) => Y.kutu(F2, p, q, T0 - .02, r, s, T0 + d, { pah: .006 }); Y.kutu(KR, x0, a, T0 - .02, x1, b, T0 + .012, { pah: 0, renk: 0x6f746f }); Y.dort(M.cam(), V(x0, a, T0 + .035), V(x1, a, T0 + .035), V(x1, b, T0 + .035), V(x0, b, T0 + .035)); k(x0, a, x0 + .07, b); k(x1 - .07, a, x1, b); k(x0, a, x1, a + .07); k(x0, b - .07, x1, b); for (const x of [-3.85, -2.88]) k(x - .035, a, x + .035, b, .08); k(-3.85, b - .4, x1, b - .34, .075); Y.kutu(HB(), x0 - .08, a - .05, F, x1 + .08, a, T0 + .12, { pah: .008 }); }
      Y.kutu(PL(), -5.42, 1.02, F, -5.14, 1.38, F + .14, { pah: .012, renk: 0xe3e2da }); Y.boru(PL(), [V(-5.28, 1.38, F + .06), V(-5.28, SUB - .33, F + .06)], .012, { seg: 6, renk: 0x33383a });
      Y.kutu(S, 3.5, 0, F, 5.25, SUB - .22, F + .07, { pah: .01, renk: 0xc3b7a4 }); Y.kutu(KR, 5.3, 0, F, 6.12, SUB - .22, F + .035, { pah: 0, renk: 0x57534d }); for (const x of [5.25, 6.14]) Y.kutu(m, x, 0, F, x + .09, SUB - .22, F + .1, { pah: .006, renk: SIYAH }); Y.kutu(M.tahtaM(0x9a7f5e), 5.42, .02, F + .05, 5.95, .62, F + .42, { pah: .012 }); Y.kutu(M.tahtaM(0x7d6a52), 5.5, .62, F + .07, 5.9, .95, F + .38, { pah: .012 });
      // --- merdiven: koyu basamaklar, iki yanda dört çubuklu çelik korkuluk
      const n = 10, rh = SUB / n, tr = .275, sx0 = .06, sx1 = 1.9, GS = HB(); for (let i = 0; i < n; i++) { const y = SUB - i * rh - .012, z = F + i * tr; Y.kutu(GS, sx0, -.1, z, sx1, y - .035, z + tr, { pah: 0, renk: 0x55585a }); Y.kutu(GS, sx0 - .02, y - .035, z - .01, sx1 + .02, y, z + tr + .025, { pah: .006, renk: 0x85888a }); }
      const ze = F + n * tr; for (const x of [sx0 - .01, sx1 + .01]) { const u = (z, h) => V(x, SUB * (1 - (z - F) / (ze - F)) + h, z), za = F + .16, zb = ze - .1; Y.boru(CL, [V(x, SUB + .92, F + .03), u(za, .98), u(zb, .92), V(x, .84, ze + .06), V(x, .72, ze + .04)], .025, { seg: 9, don: .05 }); for (const h of [.26, .46, .66]) Y.boru(CL, [u(za, h), u(zb, h)], .011, { seg: 6 }); for (let i = 0; i < 4; i++) { const z = za + (zb - za) * i / 3, a = Math.max(0, SUB - Math.floor((z - F) / tr) * rh - .02), t = u(z, .94); Y.boru(CL, [V(x, a - .03, z), t], .019, { seg: 8 }); Y.silindir(CL, x, a, z, .042, .042, .012, 12); } Y.engel(x - .05, F, x + .05, ze); }
      Y.engel(sx0, F, sx1, ze);
      // --- solda yüksek teras: çelik ayaklar, beton döşeme, beyaz oluklu sac korkuluk
      const tx = -10.4, tz0 = -1.5, tz1 = 6.4, wx = -W / 2 - .02, ty = SUB - .02, DR = 0x9aa0a2, AHS = M.ahsapBoya(0x5b4434);
      Y.kutu(HB(), tx, ty - .1, tz0, wx, ty, tz1, { pah: .008, renk: 0xb7b4aa }); for (const z of [tz1 - .06, 2.5, tz0 + .06]) { Y.kutu(m, tx, ty - .22, z - .05, wx, ty - .1, z + .05, { pah: .004, renk: DR }); for (const x of [tx + .06, -8.35, wx - .12]) { Y.kutu(m, x - .045, -.1, z - .045, x + .045, ty - .22, z + .045, { pah: .004, renk: DR }); Y.kutu(HB(), x - .12, -.1, z - .12, x + .12, .05, z + .12, { pah: .008 }); } }
      const SAC = M.metalM(0xd9dad4, { puruz: .5, asinma: { oran: .05, alt: 0x8c7a66 } }), panel = (a, b, y0, yy, mt = SAC) => { olukluSac(Y, mt, a, b, .012, yy, .012, y0); Y.it((a + b) / 2, 0, -.012, Math.PI, () => olukluSac(Y, mt, -(b - a) / 2, (b - a) / 2, 0, yy, 0, y0)); Y.kutu(m, a, yy - .01, -.035, b, yy + .035, .035, { pah: .004, renk: 0xc3c6c2 }); };
      e.yer(0, 0, tz1 - .05, 0, () => panel(tx, -W / 2 - .06, ty + .02, ty + .96)); e.yer(tx + .05, 0, 0, -Math.PI / 2, () => { panel(1.2, tz1 - .1, ty + .02, ty + .96); Y.kutu(M.tahtaM(0xa98a5e), tz0 + .05, ty + .02, -.02, 1.15, ty + 1.2, .02, { pah: .004 }); });
      // teras çatısı: eve yaslı, sola eğimli; aralıklı beyaz levhalar, altta ahşap kirişler
      const yu = y1 - .27, yl = 4.35, cx = -11.0, cz0 = -1.7, cz1 = 6.8, cw = wx - cx, cy = (x) => yl + (yu - yl) * (x - cx) / cw;
      for (const z of [cz1 - .12, 5.0, 3.3, 1.6, -.1, cz0 + .1]) Y.cubuk(AHS, V(cx + .06, cy(cx + .06) - .12, z), V(wx, cy(wx) - .12, z), .07, .13, { yan: V(0, 0, 1) }); for (const x of [cx + .12, -9.4, -7.9, wx - .1]) Y.cubuk(AHS, V(x, cy(x) - .03, cz0), V(x, cy(x) - .03, cz1), .09, .05, { yan: V(1, 0, 0) });
      e.yer(wx, 0, 0, -Math.PI / 2, () => { const n2 = 9, g = (cz1 - cz0) / n2; for (let i = 0; i < n2; i++) { const a = cz0 + i * g + .03, b = a + g - .13; olukluSac(Y, SAC, a, b, cw, yl + .015, 0, yu + .015); Y.it((a + b) / 2, 0, 0, 0, () => Y.dort(YP(), V(-(b - a) / 2, yl - .004, cw), V((b - a) / 2, yl - .004, cw), V((b - a) / 2, yu - .004, 0), V(-(b - a) / 2, yu - .004, 0), { renk: 0x8f8a7c })); } });
      Y.cubuk(AHS, V(cx, cy(cx) - .07, cz0), V(cx, cy(cx) - .07, cz1), .03, .18, { yan: V(1, 0, 0) }); for (const z of [tz1 - .06, 2.5, tz0 + .06]) { const x = tx + .06; Y.kutu(m, x - .04, ty, z - .04, x + .04, cy(x) - .1, z + .04, { pah: .004, renk: 0xcfd2d0 }); }
      // terasın arkası: koyu sac perde, birkaç profil ve koli
      Y.kutu(m, tx + .1, ty, tz0 + .02, wx, cy(tx) - .16, tz0 + .06, { pah: 0, renk: 0x323b46 }); for (let i = 0; i < 7; i++) Y.cubuk(m, V(-9.9 + i * .09, ty + .02, tz0 + .5), V(-9.95 + i * .1, ty + 1.95, tz0 + .1), .05, .04, { pah: 0, renk: [0xe3e2da, 0x8d9294, 0x5b4a3c][i % 3] }); Y.kutu(M.tahtaM(0xb59468), -8.6, ty, tz0 + .2, -7.7, ty + .6, tz0 + .8, { pah: .01 }); Y.kutu(M.tahtaM(0xa8875c), -8.4, ty + .6, tz0 + .25, -7.8, ty + 1.0, tz0 + .75, { pah: .01 });
      for (const x of [tx + .06, -8.35]) for (const z of [tz1 - .06, 2.5, tz0 + .06]) Y.engel(x - .08, z - .08, x + .08, z + .08);
    } });
}

/** terasın önü de park parkesi (eve bitişik döşemenin sol devamı) */
export function alan({ AVLU, YOL, nk }) { const q = yerel(X, Z, BAK), a = q(-7.0, D / 2 - .1), b = q(-10.9, D / 2 - .1); AVLU.push({ P: [b, a, nk(YOL.izmit, a, 8.8), nk(YOL.izmit, b, 8.8)], tur: 'parke' }); }
/** sağda park yeri ile çimenliği ayıran alçak beton bordür: evin köşesinden kaldırıma, oradan taş duvara */
const YR = yerel(X, Z, BAK);
export function cevre(bl, { nk, boyunca, YOL }) { const I = YOL.izmit, a = YR(7.12, D / 2 + .1), b = nk(I, a, 9.75), c = nk(I, [111, -6.4], 9.75), o = { h: .24, kal: .16, harp: 0, m: SVT(), renk: 0xd2cec2 }; bahceDuvar(bl(...a), [a, b], o); bahceDuvar(bl(...c), boyunca(I, b, c, 9.75, 4), o); }
/** çimenlik fotoğrafta açık: buraya ağaç serpilmesin */
export const KAPALI = [[YR(7.3, 7), YR(7.3, 17), YR(13.5, 18), YR(17, 8), YR(15, -5), YR(7.3, -5)]];
