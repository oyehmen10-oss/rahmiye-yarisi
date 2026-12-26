import * as THREE from 'three';
import * as M from '../malzeme.js';
import * as B from '../bitki.js';
import { V } from '../geo.js';
import { olukluSac, besikCati, KRM } from '../evler.js';
import { P, KP, SVT } from '../yapi.js';
import { YP, PL, blokM } from '../ayrinti.js';
export const kimler = ['n6'];
const W = 12.2, D = 11.4, S = .6, SZ = .5, EG = .43, C = [187.6, 20.6], F = [-.515, .857];
/** ev ekseninden dünyaya */
const dun = (x, z) => [C[0] + F[1] * x + F[0] * z, C[1] - F[0] * x + F[1] * z];
const BEYAZ = 0xe9e7e0, BOYA = 0xdedcd5, SIVA = 0x9a917e;
const KI = KRM.n6kizil = { ad: 'n6kizil', renk: [0x8c3d35, 0x85382f, 0x94433a, 0x7e3731], dag: .05, yosun: .14, bozuk: .3 };
export function evler(ev, R) { const { KABA } = R; const Hh = .4 + 2 * 2.9, tp = Hh + .04 + (D / 2 + S) * EG, cy = (x, z) => tp + .05 - Math.abs(z) * EG;
  // boyasız gri-bej sıva; mahya cepheye paralel, önde ortaya bakan dik üçgen kalkan, iki yanda beyaz boyalı büyük kalkan
  ev('n6', C[0], C[1], W, D, F, { on2: 1, avluI: 0, kat: 2, h: 2.9, sub: .4, siva: KABA(), renk: [0x928671, SIVA], subRenk: 0x827b6c, oto: 0, yuzRenk: { on: 0x887f6c, sol: 0xaca28d, sag: 0xa0967f }, gorHep: ['on', 'sol'], cati: { t: 'yok', fy: cy },
    on: [[P(-4.3, 1.6, 1.3, .5, { sv: 0 }), P(-.75, 1.6, 1.3, .5, { sv: 0 }), P(3.3, 1.6, 1.3, .5, { sv: 0 })], [P(-4.3, 1.6, 1.48, .7, { sv: 0 }), P(-.75, 1.55, 1.48, .7, { sv: 0 }), P(3.3, 1.6, 1.48, .7, { sv: 0 }), P(5.5, .32, .5, 1.45, { sv: 0, kn: 1, pr: false })]],
    sol: [[P(-.44, .56, .54, 1.95, { sv: 0, kn: 1, pr: false }), P(1.43, .56, .54, 1.95, { sv: 0, kn: 1, pr: false })], [P(-.44, .56, .54, 1.9, { sv: 0, kn: 1, pr: false }), P(1.43, .56, .54, 1.9, { sv: 0, kn: 1, pr: false })]],
    sag: [[P(-4, 1.3), KP(-1.6, 1.05, 2.15, { renk: 0x5a4636 }), P(2.6, 1.3)], [P(-4, 1.4, 1.4, .8, { sv: 0 }), P(-.8, 1.2, 1.4, .8, { sv: 0 }), P(2.8, 1.4, 1.4, .8, { sv: 0 })]],
    ek: (e, Y) => { const H = e.H, tm = SVT(), by = M.ahsapBoya(BEYAZ, { asinma: { oran: .12, alt: 0x9b9184 } }), kr = tm, siyah = M.metalM(0x17140f, { puruz: .95, metal: 0 }), tahta = M.tahtaM(0x5b4c3c), n = Math.atan(EG);
      /** açık çatı boşluğu: içi karanlık, altında eğik tahta kepenk */
      const bosluk = (x, y0, y1, w, zi, es) => { Y.kutu(siyah, x - w / 2 - .06, y0 - .06, zi - .75, x + w / 2 + .06, y1 + .06, zi - .7, { pah: 0 }); for (const q of [-1, 1]) Y.kutu(siyah, x + q * (w / 2 + .03) - .03, y0 - .06, zi - .72, x + q * (w / 2 + .03) + .03, y1 + .06, zi - .2, { pah: 0 }); Y.kutu(siyah, x - w / 2, y1, zi - .72, x + w / 2, y1 + .05, zi - .2, { pah: 0 }); Y.kutu(siyah, x - w / 2, y0 - .06, zi - .72, x + w / 2, y0 - .005, zi - .2, { pah: 0 });
        const m = 4; for (let i = 0; i < m; i++) Y.it(x, y0 + .06 + i * .115, zi - .24, 0, () => Y.kutu(tahta, -w / 2 + .01, -.045, -.01, w / 2 - .01, .06, .01, { pah: .003 }), -.35); if (es) Y.kutu(tahta, x - w / 2 - .1, y0 - .045, zi - .06, x + w / 2 + .1, y0, zi + .07, { pah: .006 }); };
      // --- ana çatı: kiremit + beyaz alınlar + kapalı saçak altı
      const yr = D / 2 + S, ey = H + .04, zz = W / 2 + SZ; e.yer(0, 0, 0, Math.PI / 2, () => { besikCati(Y, KI, { mx: 0, yari: yr, ey, tepe: tp, z0: zz, z1: -zz, ah: by, tohum: 61, kal: .1 }); for (const z of [zz + .012, -zz - .012]) for (const s of [1, -1]) Y.cubuk(by, V(s * yr, ey - .06, z), V(0, tp - .06, z), .17, .03, { yan: V(s * Math.sin(n), Math.cos(n), 0) }); });
      const ku = (x) => tp - .11 - Math.abs(x) * EG; for (const ad of ['sol', 'sag']) e.yuz(ad, () => { const p = [-.66, H + .98, .66, H + 2]; Y.it(0, 0, -.2, 0, () => Y.levha(kr, [[-D / 2, H - .02], [D / 2, H - .02], [D / 2, ku(D / 2)], [0, ku(0)], [-D / 2, ku(D / 2)]], .212, [p], { renk: BOYA })); bosluk(0, p[1], p[3], 1.32, 0); for (const x of [-4.6, -2.4, 2.4, 4.6]) Y.kutu(by, x - .045, ku(x) - .1, 0, x + .045, ku(x) + .0, SZ - .02, { pah: .006 }); });
      for (const s of [1, -1]) { const a = s > 0 ? D / 2 - .04 : -yr + .03, b = s > 0 ? yr - .03 : -D / 2 + .04; Y.kutu(tm, -zz + .04, H - .13, a, zz - .04, H - .07, b, { pah: .006, renk: 0xd6d3c9 }); const zf = s > 0 ? yr - .03 : -yr; Y.kutu(by, -zz + .02, H - .14, zf, zz - .02, H - .0, zf + .03, { pah: .004 }); }
      e.oluklar([[-zz, yr + .05, zz, yr + .05], [zz, -yr - .05, -zz, -yr - .05]], ey - .02, 0xe2e0d9, [], S); for (let x = -zz + .9; x < zz; x += .92) Y.kutu(PL(), x - .012, H - .08, yr + .0, x + .012, H + .05, yr + .125, { pah: 0, renk: 0x8f8d86 });
      for (const x of [-2.95, 5.08]) Y.boru(M.plastik(0xcfcdc4, .55), [V(x, H - .02, yr + .05), V(x, H - .16, yr + .03), V(x, H - .42, D / 2 + .08), V(x, .1, D / 2 + .08)], .046, { seg: 9, don: .07 }); 
      // --- önde dik üçgen kalkanlı çatı odası; arkada eşi, koyu sac örtülü
      const kalkan = (mx, zd, zu, ry, sac) => e.yer(mx * (ry ? -1 : 1), 0, 0, ry, () => { const eg = .9, yg = 2.65, t = tp - .07, a = Math.atan(eg), kk = (x) => t - .11 - Math.abs(x) * eg, y0 = tp - zd * EG + .25, X = 2.3; 
        if (sac) { for (const q of [1, -1]) Y.it(0, 0, 0, q * Math.PI / 2, () => olukluSac(Y, sac, q > 0 ? -zu : 0, q > 0 ? 0 : zu, yg, t - yg * eg, 0, t)); Y.cubuk(sac, V(0, t + .03, 0), V(0, t + .03, zu), .26, .02, { yan: V(1, 0, 0) }); } else besikCati(Y, KI, { mx: 0, yari: yg, ey: t - yg * eg, tepe: t, z0: zu, z1: .02, ah: by, tohum: 67, kal: .08 });
        for (const s of [1, -1]) Y.cubuk(by, V(s * yg, t - yg * eg - .05, zu + .012), V(0, t - .05, zu + .012), .15, .03, { yan: V(s * Math.sin(a), Math.cos(a), 0) });
        const p = [-.62, y0, .62, y0 + .9]; Y.it(0, 0, zd - .2, 0, () => Y.levha(kr, [[-X, H + .1], [X, H + .1], [X, kk(X)], [0, kk(0)], [-X, kk(X)]], .2, [p], { renk: BOYA })); bosluk(0, p[1], p[3], 1.24, zd, !sac); if (!sac) Y.kutu(M.metalM(0x3b3331, { puruz: .7 }), -.12, t + .02, zu - .22, .12, t + .15, zu + .06, { pah: .03 }); });
      kalkan(.15, 4.6, 5.1, 0, null); kalkan(-.4, 4.9, 5.4, Math.PI, M.metalM(0x65595b, { puruz: .7, metal: .1, asinma: { oran: .1, alt: 0x7a4a3e } }));
      // --- bacalar, havalık
      e.baca(-2.75, 1.85, 1.35, { r: .23, renk: 0x8a8072, sapka: 0 }); e.baca(4.3, 1.55, 1, { r: .23, renk: 0x8a8072, sapka: 0 }); { const y = cy(2, 3.2); Y.silindir(M.galvaniz(), 2, y - .1, 3.2, .06, .06, .5, 10); Y.silindir(M.galvaniz(), 2, y + .42, 3.2, .1, .03, .09, 10); }
      // --- ön yüz: sağ uçta açık renk sıva, çanaklar, sarkan kablo, dayalı merdiven
      e.yama('on', 5.2, W / 2 + .012, .42, H - .14, 0xbdb9af, { k: .012 });
      const canak = (x, y, r, renk, don) => e.yuz('on', () => { const g = M.galvaniz(); Y.boru(g, [V(x, y - .5, 0), V(x, y - .48, .2), V(x, y + .02, .3)], .021, { seg: 7 }); Y.it(x, y + .05, .4, don, () => { const pr = []; for (let i = 0; i <= 8; i++) { const q = i / 8 * r; pr.push(new THREE.Vector2(q, q * q * .5)); } for (const k of [0, 1]) { const L = new THREE.LatheGeometry(k ? pr.map((v) => new THREE.Vector2(v.x, v.y - .012)).reverse() : pr, 26); L.rotateX(Math.PI / 2); Y.geo(YP(), L, { renk }); } Y.boru(g, [V(0, -r * .92, .07), V(0, -.22, r * .95), V(0, -.03, r + .03)], .009, { seg: 5 }); Y.silindir(PL(), 0, -.05, r + .04, .032, .032, .1, 8, { renk: 0xe6e3d8 }); }, -.4); });
      canak(-2.72, 4.78, .43, 0x4c5052, -.35); canak(1.2, 4.35, .42, 0xd6d6d0, .45);
      { const k = M.plastik(0x2b2a28, .7), z = D / 2 + .012; Y.boru(k, [V(-2.7, 4.3, z), V(-1.9, 4.02, z), V(-.6, 3.82, z), V(.6, 3.84, z), V(1.2, 3.98, z)], .008, { egri: 1, seg: 5, n: 18 }); Y.boru(k, [V(1.2, 3.98, z), V(1.7, 4.1, z), V(2.1, 4.0, z), V(2.4, 4.12, z)], .008, { egri: 1, seg: 5, n: 14 }); }
      e.elMerdiven('on', 1.5, 2.95);
      // --- sol yüz: gazbetonla örülmüş eski pencere
      e.yuz('sol', () => Y.kutu(tm, 2.97, 4.5, -.02, 4.48, 5.9, .006, { pah: 0, renk: 0x6f675a })); e.yama('sol', 3.0, 4.45, 4.53, 5.87, 0xffffff, { m: blokM(), k: .014 });
      // --- sağda giriş üstü açık renk örtü (uydudan)
      e.sundurma('sag', -2.9, -.3, 2.85, 1.25, { renk: 0xdcdcd8, dus: .25 }); } });
}
/** sol köşede gövdesi çıplak iki uzun mazı */
export function cevre(bl, { sahne }) { const a = B.mazi({ tohum: 93, boy: 6.1, r: 1.02, say: 430, us: 1.0, oz: .26, kart: .95, kabuk: M.duz(0x22301a, 1), yaprak: M.yaprakM('mazi', { renk: 0x7f9a86, gecir: .3, puruz: .85 }) }); a.gr = .2; const L = [[...dun(-7.4, 6.5), 1, .4, 2.3], [...dun(-8.3, 5.5), .88, 2.3, 2.0]]; B.dik(sahne, a, L, { esik: 30 });
  const k = M.kabuk(0x8a6a50, 1.2); for (const [x, z, s, d, y] of L) { const Y = bl(x, z); Y.boru(k, [V(x + .03, -.1, z), V(x - .05 * s, 1.3, z + .04), V(x + .04, y + .3, z - .03), V(x, y + 3 * s, z)], .13 * s, { seg: 10, egri: 1, n: 14 }); for (let i = 0; i < 6; i++) { const t = d + i * 2.4, h = 1.0 + i * .28; Y.cubuk(k, V(x + Math.cos(t) * .08, h, z + Math.sin(t) * .08), V(x + Math.cos(t) * (.42 + .1 * (i % 3)), h + .16, z + Math.sin(t) * (.42 + .1 * (i % 3))), .03, .03, { pah: 0 }); } } }
/** ön bahçede çalılar ve küçük mazı, sağ köşede yapraklılar */
export const agaclar = { selvi: [[...dun(3.1, 6.95), .62]], cali: [[...dun(-1.9, 6.75), .42], [...dun(-3.4, 6.7), .38], [...dun(10.6, 6.7), .9]], meyve: [[...dun(8.6, 6.4), .88]] };
