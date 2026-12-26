import * as THREE from 'three';
import * as M from '../malzeme.js';
import { V } from '../geo.js';
import { P, KP, BK, SVT, HB } from '../yapi.js';
import { MT } from '../ayrinti.js';
import { catiKur } from './izmit.js';
export const kimler = ['w4', 'w5', 'w8'];
const yonu = (d) => [Math.sin(d * Math.PI / 180), Math.cos(d * Math.PI / 180)];

/** pencere demirine asılı bayrak: gönder kenarı üstte, aşağı sarkar */
let bzM = null; const bezBayrakM = () => bzM ??= (() => { const c = document.createElement('canvas'); c.width = 600; c.height = 400; const g = c.getContext('2d'), kr = '#c8301f', by = '#ece6df'; g.fillStyle = kr; g.fillRect(0, 0, 600, 400); g.fillStyle = by; g.beginPath(); g.arc(200, 200, 100, 0, 7); g.fill(); g.fillStyle = kr; g.beginPath(); g.arc(225, 200, 80, 0, 7); g.fill(); g.fillStyle = by; g.beginPath(); for (let i = 0; i < 5; i++) { const t = Math.PI + i * 4 * Math.PI / 5, p = [328.3 + 50 * Math.cos(t), 200 + 50 * Math.sin(t)]; i ? g.lineTo(...p) : g.moveTo(...p); } g.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = M.yama(new THREE.MeshStandardMaterial({ map: t, roughness: .85, side: THREE.DoubleSide, vertexColors: true }), { gvKay: .1 }); m.name = 'bayrakW4'; return m; })();
const asiliBayrak = (Y, x, y, en, boy) => { const g = new THREE.PlaneGeometry(en, boy, 12, 22), Q = g.attributes.position, T = g.attributes.uv; for (let i = 0; i < Q.count; i++) { const u = Q.getX(i) / en + .5, v = Math.max(0, .5 - Q.getY(i) / boy); Q.setXYZ(i, x + (u - .5) * en * (.86 + .14 * v) - .30 * Math.pow(v, 1.3), y - boy * v * (1 - .05 * u) - .10 * (1 - u), .15 + .09 * Math.sin(v * 2.8) + .022 * Math.sin(u * 11 + v * 3) * (.35 + .65 * v)); T.setXY(i, v, u); } g.computeVertexNormals(); Y.geo(bezBayrakM(), g, { uv: 'koru', renk: 0xffffff }); };

export function evler(ev, R) { const { KH, KP2, KABA } = R;
  // w4: gri oluklu sac baraka. Kalkan ucu caddeye bakar; sağ yarısı kapalı oda, sol yarısı aynı çatının altında açık veranda
  { const GR = 0x787d78, KR = 0x7c2415, BZ = 0xbdbbb0, W = 3, D = 7, SUB = .2, UST = 2.46, CX = -1.245, YR = 3.005, EG = .2, X0 = -4.2;
    ev('w4', -49.09, -158.9, W, D, yonu(-26.6), { h: UST - SUB, sub: SUB, subRenk: 0xb9b2a4, siva: M.metalM(0xffffff, { puruz: .55, metal: .08, asinma: { oran: .02, alt: 0x7a4a2e } }), renk: GR, dog: 0xd4d2c8, avluI: 0, kor: 1, gorHep: ['on', 'sol'], cati: { t: 'yok' }, on: [[]], sag: [[]], arka: [[]],
      sol: [[P(-2.72, .95, 1.2, .62, { sv: 0, dz: 0, pr: false, pm: 0x1d1f21 }), KP(-1.35, .85, 1.95, { renk: 0xc6bd9c, sun: 0, sv: 0, bas: 0 }), P(1.87, 1.05, 1.24, .62, { sv: 0, dz: 0, pr: false, pm: 0x1d1f21 })]],
      ek: (e, Y) => { const G = MT(), q = { pah: 0, renk: KR }, cy = (x) => UST + .04 + EG * (YR - Math.abs(x - CX));
        // duvar: trapez sac dikişleri, kalın kırmızı köşe ve üst profiller, beyaz pencere pervazı
        for (const ad of ['on', 'sag', 'sol', 'arka']) e.yuz(ad, (L) => { const dl = e.dl[ad] || [], bas = SUB + (ad === 'sol' ? .10 : .01); const dik = (x, g, k, pah, renk) => { const d = dl.find((o) => x + g > o[0] - .05 && x - g < o[2] + .05); for (const [a, b] of d ? [[bas, d[1] - .05], [d[3] + .05, UST - .12]] : [[bas, UST - .12]]) if (b - a > .08) Y.kutu(G, x - g, a, -.004, x + g, b, k, { pah, renk }); };
          const n = Math.round((L - .26) / .235); for (let i = 0; i <= n; i++) { const x = -L / 2 + .13 + (L - .26) * i / n; dik(x, .062, .026, .010, 0x7f847f); if (i < n) dik(x + (L - .26) / n / 2, .012, .007, 0, 0x70756f); }
          for (const s of [-1, 1]) Y.kutu(G, s > 0 ? L / 2 - .11 : -L / 2 - .038, .06, -.01, s > 0 ? L / 2 + .038 : -L / 2 + .11, UST + .02, .038, { pah: .004, renk: KR });
          Y.kutu(G, -L / 2 - .036, UST - .13, -.01, L / 2 + .036, UST + .015, .036, { pah: .004, renk: KR }); if (ad === 'sol') Y.kutu(G, -L / 2, SUB, -.01, L / 2, SUB + .09, .034, { pah: .004, renk: KR });
          for (const [x0, y0, x1, y1] of dl) { const kp = y0 < SUB + .1; for (const [a, b, c, d] of [[x0 - .055, y0 - (kp ? 0 : .055), x0, y1 + .055], [x1, y0 - (kp ? 0 : .055), x1 + .055, y1 + .055], [x0, y1, x1, y1 + .055], ...(kp ? [] : [[x0 - .055, y0 - .055, x1 + .055, y0]])]) Y.kutu(G, a, b, -.03, c, d, .04, { pah: .003, renk: kp ? 0xc2ba9c : 0xc9c7bd }); } });
        // demir kancalı askı çubuğu, bayrak; kapı önünde taş
        e.yuz('sol', () => { const S = MT(), kr = { pah: 0, renk: 0x1d1f21 }; Y.kutu(S, 1.22, 2.0, .10, 2.50, 2.018, .118, kr); for (const x of [1.3, 2.42]) Y.kutu(S, x - .009, 1.99, .02, x + .009, 2.02, .118, kr); asiliBayrak(Y, 1.80, 1.99, .62, 1.12); Y.kutu(HB(), -.62, SUB - .005, .10, -.38, SUB + .085, .24, { pah: .012, renk: 0xb7a592 }); });
        // tek çatı ikisini birden örter; mahya caddeye dik
        catiKur(e, { x: CX, z: 0, w: 5.8, d: D, H: UST, t: 'sac', ek: 'z', eg: EG, s: .105, sz: .16, renk: KR, kalkan: 0xa9a99f, sacak: 0x8f9089, oluk: 0, pas: .02 });
        for (const s of [-1, 1]) { const z = s * (D / 2 + .16); for (const t of [-1, 1]) Y.cubuk(G, V(CX + t * (YR + .01), cy(CX + t * YR) - .03, z), V(CX, cy(CX) - .03, z), .17, .03, { ...q, yan: V(t * Math.sin(Math.atan(EG)), Math.cos(Math.atan(EG)), 0) });
          for (let x = CX - 2.75; x < CX + 2.8; x += .195) if (cy(x) - .14 > UST + .02) Y.kutu(G, x - .006, UST, s > 0 ? D / 2 - .01 : -D / 2 - .006, x + .006, cy(x) - .10, s > 0 ? D / 2 + .006 : -D / 2 + .01, { pah: 0, renk: 0x8b8c84 }); Y.kutu(G, X0 + .05, UST - .025, s > 0 ? D / 2 - .03 : -D / 2 - .012, -W / 2 - .04, UST + .02, s > 0 ? D / 2 + .012 : -D / 2 + .03, { pah: .003, renk: BZ }); }
        Y.kutu(G, CX + YR - .02, UST - .03, -D / 2 - .15, CX + YR + .02, UST + .09, D / 2 + .15, { pah: .004, renk: KR });
        // sol saçakta beyaz kutu oluk, önde ve arkada direğe kelepçeli iniş borusu
        const xo = CX - YR, PB = M.plastik(0xe2e1da, .5), zf = D / 2 - .07; Y.kutu(G, xo - .10, UST - .05, -D / 2 - .15, xo - .085, UST + .08, D / 2 + .15, { pah: .003, renk: BZ }); Y.kutu(G, xo - .10, UST - .05, -D / 2 - .15, xo + .03, UST - .035, D / 2 + .15, { pah: 0, renk: BZ }); for (const s of [-1, 1]) Y.kutu(G, xo - .10, UST - .05, s * (D / 2 + .145) - .008, xo + .02, UST + .08, s * (D / 2 + .145) + .008, { pah: 0, renk: BZ });
        for (const z of [-zf, zf]) { Y.boru(PB, [V(xo - .04, UST - .04, z), V(xo - .04, UST - .16, z), V(X0 - .055, UST - .26, z), V(X0 - .055, SUB + .02, z)], .036, { seg: 12, don: .05 }); for (const y of [.62, 1.62]) { Y.silindir(M.galvaniz(), X0 - .055, y, z, .041, .041, .025, 12); Y.kutu(M.galvaniz(), X0 - .03, y + .004, z - .01, X0 + .01, y + .02, z + .01, { pah: 0 }); } }
        // direkler: köşelerde kutu profil, ortada ince; altlarında flanş
        const direk = (x, z, k) => { Y.kutu(G, x - k, SUB - .01, z - k, x + k, UST, z + k, { pah: .004, renk: KR }); Y.kutu(G, x - k - .035, SUB - .01, z - k - .035, x + k + .035, SUB + .01, z + k + .035, { pah: .003, renk: 0x5a4a44 }); }; direk(X0 + .045, zf, .045); direk(X0 + .045, -zf, .045); direk(X0 + .045, -.05, .028);
        Y.kutu(G, X0 + .005, UST - .09, -zf, X0 + .085, UST, zf, { pah: .003, renk: KR }); for (const z of [-zf, -.05]) Y.kutu(G, X0 + .02, UST - .075, z - .03, -W / 2 - .03, UST - .004, z + .03, { pah: .003, renk: KR }); for (const x of [-3.4, -2.4]) Y.kutu(G, x - .02, UST - .05, -zf, x + .02, UST - .01, zf, { pah: 0, renk: 0x6d7173 });
        // beton döşeme; solunda iki basamak taşı
        const B = M.betonM(0xffffff, { acik: 1, kir: { boy: .4, guc: .35, akis: .2, makro: .12 } }), dz = { pah: .012, renk: 0xb9ae9c }; Y.kutu(B, X0 - .22, -.12, -D / 2 - .25, -W / 2 + .02, SUB, D / 2 + .3, dz); Y.kutu(B, -W / 2 - .02, -.12, D / 2 - .02, W / 2 + .22, SUB - .09, D / 2 + .3, dz); Y.kutu(B, W / 2, -.12, -D / 2 - .25, W / 2 + .22, SUB - .09, D / 2, dz); Y.kutu(B, X0 - .62, -.12, -.35, X0 - .235, SUB - .08, .55, { pah: .02, renk: 0xa39c8e }); Y.kutu(B, X0 - .58, -.12, -1.35, X0 - .235, SUB - .05, -.5, { pah: .02, renk: 0xaaa394 });
        Y.engel(X0 - .24, -D / 2 - .2, -W / 2, D / 2 + .28); } }); }
  // w5: çatı uydudaki yerine ve ölçüsüne çekildi (12.4 x 15.7)
  { const dg = { dog: 0x5b3a28 }, B = [P(-4.1, 1.4, 1.35, .95, dg), BK(-1.1, 2, 2.2, dg), P(1.7, 1.4, 1.35, .95, dg), P(4.2, 1.4, 1.35, .95, dg)]; ev('w5', -86.3, -137.7, 11, 14.3, yonu(162.5), { kat: 4, h: 3.0, sub: .5, siva: SVT(), renk: [0xd9cbb4, 0xf0ece2, 0xf0ece2, 0xf0ece2], dog: 0x5b3a28, avluI: 0, silme: 0xd9cbb4, cati: { t: 'kirma', tur: KH, eg: .3, s: .7 }, on: [[P(-4.1), KP(-1.1, 1.2, 2.2, { cam: true, renk: 0x5b3a28 }), P(1.7), P(4.2)], B, B, B], balkon: [1, 2, 3].map((k) => ({ kat: k, x0: -2.8, x1: 2.8, der: 1.4, kork: k === 3 ? 'camli' : 'duvar', renk: 0xe6dcc8 })), gorHep: ['on'], ek: (e) => { e.baca(-2.7, 1, 1.2); e.baca(2.8, -2.6, 1.2); e.canakD('on', 5, 9.6); e.gunesIsi(0, -3.4); } }); }
  // w8: uyduda çatı 10.4 x 13.4, mahya caddeye dik
  ev('w8', 1.6, -143.2, 9.2, 12.2, yonu(-23), { kat: 2, h: 2.8, sub: .3, siva: KABA(), renk: 0xc9c7c1, yakin: 0, avluI: 0, cati: { t: 'besik', ek: 'z', tur: KP2, s: .6, eg: .38 }, on: [[P(-2.6), KP(0), P(2.8)], [P(-2.6), P(.2, 1.1), P(2.8)]], ek: (e) => { e.baca(2, -1); } });
}
/** arkasındaki ve sağındaki ağaçlık (uydu: arka yol boyunca sık ağaç) */
export const agaclar = { incir: [[-56.8, -168.2, .85], [-45.2, -164.9, .95]], meyve: [[-53.0, -167.2, 1.05], [-43.6, -158.8, .95]], dis3: [[-49.2, -166.3, .75]], u2: [[-41.2, -161.0, .7]], cali: [[-60.2, -169.0, .9], [-42.4, -163.8, 1]] };
