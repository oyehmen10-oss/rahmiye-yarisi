# Parke taşı, sıva, beton, tahta, tuğla ve aşınma dokuları
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
is_ = sys.argv[1]
if is_ == 'parke':
    n = 2048; S = 1.8; mpp = S / n; L, W = .225, .1125
    x = (np.arange(n) + .5) * mpp; X, Y = np.meshgrid(x, x)
    def dalga(u): # yamuk dalga, -1..1
        t = np.abs((u % 1) * 2 - 1) * 2 - 1; return np.clip(t * 1.9, -1, 1)
    yy = Y - .0105 * dalga(X / L); r = np.floor(yy / W); fy = yy - r * W
    ofs = (r % 2) * L / 2; xx = X - ofs - .006 * dalga(fy / W); c = np.floor(xx / L); fx = xx - c * L
    d = np.minimum(np.minimum(fy, W - fy) * .93, np.minimum(fx, L - fx))
    kir = gurultu(n, 1.1, 20, 500, 3) * .0006 + gurultu(n, 1.6, 6, 200, 4) * .0006; d2 = d + kir
    tas = yumusak(.0018, .0034, d2); pah = np.clip((d2 - .002) / .0065, 0, 1); pah = 1 - (1 - pah) ** 2
    R = int(round(S / W)); C = int(round(S / L)); rng = np.random.default_rng(5); ri = r.astype(int) % R; ci = c.astype(int) % C
    ex, ey, ez = [rng.normal(0, s, (R, C)).astype(np.float32)[ri, ci] for s in (.010, .014, .0007)]
    ince = gurultu(n, .55, 60, 900, 7); agrega = gurultu(n, .2, 160, 520, 8); cukur = np.clip(gurultu(n, .5, 120, 420, 9) - 1.75, 0, 1.5)
    h = tas * (pah * .0045 + ex * (fx - L / 2) + ey * (fy - W / 2) + ez + ince * .00012 + agrega * .00010 - cukur * .0007) + (1 - tas) * (-.0015 + gurultu(n, 1.0, 40, 700, 10) * .0005)
    N = normal(h, mpp); ao = oyuk(h, mpp, .006)
    ton = 1 + .035 * ince + .075 * np.clip(agrega, -1.5, 2.2) - .22 * cukur + .05 * gurultu(n, 1.5, 2, 40, 11)
    ton *= kar(.80, 1, yumusak(0, .012, d2)); a = np.repeat((.62 * ton)[..., None], 3, 2) * np.array([1.01, 1, .965])
    toz = gurultu(n, 1.2, 10, 600, 12)[..., None]; j = renk(104, 94, 78) * (1 + .22 * toz) * .75
    a = kar(j, a, tas[..., None]) * (.55 + .45 * ao[..., None])
    yaz('parke_renk.jpg', a); yaz('parke_normal.jpg', N, 95)
    puruz = tas * (.80 + .05 * ince) + (1 - tas) * .97; yaz('parke_veri.jpg', np.stack([ao, puruz, 1 - tas], -1), 95)
if is_ == 'siva':
    n = 1024; S = 1.6; mpp = S / n
    h = gurultu(n, .9, 60, 420, 1) * .00030 + gurultu(n, 1.6, 6, 80, 2) * .0007 + np.clip(gurultu(n, .3, 90, 260, 3) - 1.5, 0, 2) * .0008 - np.clip(gurultu(n, .6, 50, 220, 4) - 2.2, 0, 1) * .0010
    t = .93 + .022 * gurultu(n, 1.3, 3, 300, 5) + .02 * gurultu(n, .7, 100, 500, 6); t = t * (.8 + .2 * oyuk(h, mpp, .006))
    yaz('siva_renk.jpg', np.repeat(t[..., None], 3, 2)); yaz('siva_normal.jpg', normal(h, mpp), 95)
if is_ == 'beton':
    n = 1024; S = 2.0; mpp = S / n
    g = gurultu(n, 1.5, 2, 300, 21); k = np.clip(gurultu(n, .5, 60, 260, 22) - 1.9, 0, 2)
    h = gurultu(n, .8, 60, 480, 23) * .00035 + g * .0006 - k * .0022
    leke = esit(gurultu(n, 1.9, 2, 120, 24)); akis = esit(gurultu(n, 1.3, 2, 200, 25, ey=9))
    t = .60 + .035 * g + .03 * gurultu(n, .4, 120, 500, 26) - .16 * k; a = np.repeat(t[..., None], 3, 2) * np.array([1.02, 1, .95])
    a = a * (1 - .13 * yumusak(.5, 1, leke)[..., None]) * (1 - .12 * yumusak(.6, 1, akis)[..., None]); a *= (.7 + .3 * oyuk(h, mpp, .01))[..., None]
    yaz('beton_renk.jpg', a); yaz('beton_normal.jpg', normal(h, mpp), 95)
if is_ == 'tahta':
    n = 2048; S = 2.0; mpp = S / n; rng = np.random.default_rng(31)
    w = rng.uniform(.095, .15, 16); w *= S / w.sum(); kenar = np.concatenate([[0], np.cumsum(w)]); x = (np.arange(n) + .5) * mpp
    p = np.clip(np.searchsorted(kenar, x) - 1, 0, 15); fx = np.minimum(x - kenar[p], kenar[p + 1] - x)
    kay = rng.integers(0, n, 16); Yp = (np.arange(n)[:, None] + kay[p][None]) % n
    def al(g): return g[Yp, (np.arange(n)[None] + (kay[p] * 7)[None]) % n]
    damar = al(gurultu(n, .75, 30, 700, 32, ey=26)); iri = al(gurultu(n, 1.3, 5, 90, 33, ey=14)); catlak = al(gurultu(n, .9, 24, 600, 34, ey=40))
    yar = yumusak(2.05, 2.6, catlak); bosluk = yumusak(.0045, .0022, fx[None] + gurultu(n, 1.3, 4, 200, 35)[:, :1] * .0007 + .0009 * iri)
    ton = rng.normal(0, .11, 16)[p][None]; sicak = rng.uniform(0, 1, 16)[p][None]
    t = .47 + ton * .55 + .045 * damar + .055 * iri + .03 * gurultu(n, 1.6, 2, 60, 36)
    a = np.clip(t, .1, 1)[..., None] * kar(np.array([1.0, .965, .92]), np.array([1.05, .93, .80]), sicak[..., None])
    kara = yumusak(.55, 1, esit(gurultu(n, 1.7, 2, 90, 37, ey=5)))[..., None]; a = a * (1 - .48 * kara); a *= (1 - .75 * yar)[..., None]
    h = -yar * .0016 + damar * .00028 + iri * .0005 - .0022 * np.clip(1 - fx[None] / .006, 0, 1) ** 2 + rng.normal(0, .0012, 16)[p][None] - bosluk * .012
    for i in range(16):  # çivi başları ve pas izi
        for yk in (.06, 1.02):
            cx = (kenar[i] + kenar[i + 1]) / 2 + rng.uniform(-.02, .02); cy = yk + rng.uniform(-.012, .012); X = x[None] - cx; Y = (x[:, None] - cy)
            m = X * X + Y * Y; a[m < .0026 ** 2] = renk(62, 46, 38); iz = np.exp(-(X / .0035) ** 2) * np.exp(-np.clip(Y, 0, 9) / .05) * (Y > 0) * .5; a = a * (1 - iz[..., None] * np.array([.35, .5, .6]))
    a = kar(a, renk(20, 17, 15), bosluk[..., None]); import json; json.dump([float(k) for k in kenar], open(os.path.join(CIK, 'tahta.json'), 'w')); yaz('tahta_renk.jpg', a); yaz('tahta_normal.jpg', normal(h, mpp), 95)
if is_ == 'tugla':
    n = 1024; SX, SY = 1.1, 1.12; L, H = .22, .07; x = (np.arange(n) + .5) * SX / n; y = (np.arange(n) + .5) * SY / n; X, Y = np.meshgrid(x, y)
    r = np.floor(Y / H); fy = Y - r * H; xx = X - (r % 2) * L / 2; c = np.floor(xx / L); fx = xx - c * L
    d = np.minimum(np.minimum(fy, H - fy), np.minimum(fx, L - fx)) + gurultu(n, 1.1, 10, 200, 41) * .0006; T = yumusak(.0042, .0060, d)
    rng = np.random.default_rng(42); ri = r.astype(int) % 16; ci = c.astype(int) % 5; ton = rng.normal(0, 1, (16, 5))[ri, ci]
    g = gurultu(n, .9, 20, 400, 43); a = renk(134, 58, 44) * (1 + .13 * ton + .06 * g)[..., None]; a[..., 1:] *= (1 + .1 * rng.normal(0, 1, (16, 5))[ri, ci])[..., None]
    a = kar(renk(172, 162, 148) * (1 + .06 * g)[..., None], a, T[..., None]); h = T * (.0045 + rng.normal(0, .0005, (16, 5))[ri, ci] + .0002 * g); a *= (.7 + .3 * oyuk(h, SX / n, .008))[..., None]
    yaz('tugla_renk.jpg', a); yaz('tugla_normal.jpg', normal(h, SX / n), 95)
if is_ == 'asinma':
    n = 1024; a = esit(gurultu(n, 1.35, 2, 400, 51)); b = esit(gurultu(n, .9, 14, 500, 52)); c = esit(gurultu(n, 1.25, 2, 400, 53, ey=10))
    yaz('asinma.png', np.stack([a, b, c], -1))
    m = 512; yaz('genis.png', np.stack([esit(gurultu(m, 2.0, 1, 60, 54)), esit(gurultu(m, 1.6, 2, 150, 55)), esit(gurultu(m, 1.2, 6, 250, 56))], -1))
print(is_, 'tamam')
