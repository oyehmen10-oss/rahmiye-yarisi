# Yaprak dalı (sürgün) atlasları: her tür için 2x2 farklı dal, renk+saydamlık ve normal
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
from PIL import ImageDraw, ImageFilter, ImageChops
import math, colorsys
K = os.path.join(os.environ.get('KAYNAK', os.path.join(KOK, 'kaynak')), '')  # ambientCG klasörlerinin durduğu yer
B = 1024  # tek dalın çizim boyu (sonra yarıya iner)
tur = sys.argv[1]; rng = np.random.default_rng({'disbudak': 1, 'meyve': 2, 'incir': 3, 'cit': 4, 'mazi': 5, 'cicek': 6, 'ceviz': 7}[tur])
def yapraklar(ad):
    c = Image.open(f'{K}acg_{ad}/{ad}_2K-JPG_Color.jpg').convert('RGB'); o = Image.open(f'{K}acg_{ad}/{ad}_2K-JPG_Opacity.jpg').convert('L')
    w, h = c.size; L = []
    for j in range(2):
        for i in range(3):
            k = (i * w // 3, j * h // 2, (i + 1) * w // 3, (j + 1) * h // 2); ci, oi = c.crop(k), o.crop(k); b = oi.point(lambda v: 255 if v > 40 else 0).getbbox()
            r = ci.crop(b); r.putalpha(oi.crop(b)); L.append(r)
    return L
def incir_yaprak():
    n = 900; im = Image.new('L', (n, n)); d = ImageDraw.Draw(im); cx, cy = n / 2, n * .70; P = []
    loblar = [(90, .66, 21), (47, .55, 16), (133, .55, 16), (6, .40, 17), (174, .40, 17)]
    for t in np.linspace(-90, 270, 400):
        r = .17
        for a, l, g in loblar:
            df = abs((t - a + 180) % 360 - 180); r = max(r, l * math.exp(-(df / g) ** 4 * .55) * (1 - .10 * abs(math.sin(math.radians(df * 7)))))
        if t < -60 or t > 240: r *= .8
        P.append((cx + r * n * math.cos(math.radians(t)), cy - r * n * math.sin(math.radians(t))))
    d.polygon(P, fill=255); im = im.filter(ImageFilter.GaussianBlur(9)).point(lambda v: 255 if v > 128 else 0).filter(ImageFilter.GaussianBlur(1.2))
    g = gurultu(n, 1.4, 6, 300, 77); a = renk(92, 128, 52)[None, None] * (1 + .07 * g)[..., None]; Y, X = np.mgrid[0:n, 0:n]
    for ang, l, _ in loblar:  # damarlar
        ux, uy = math.cos(math.radians(ang)), -math.sin(math.radians(ang)); s = (X - cx) * ux + (Y - cy) * uy; q = abs((X - cx) * -uy + (Y - cy) * ux)
        m = np.exp(-(q / (5.5 - 4 * np.clip(s / (l * n), 0, 1))) ** 2) * (s > 0) * (s < l * n * .95); a = kar(a, renk(168, 184, 112), (m * .75)[..., None]); a *= (1 - .16 * np.exp(-((q - 14) / 14) ** 2) * (s > 0) * (s < l * n))[..., None]
        for k in np.linspace(.16, .85, 7):
            for y in (1, -1):
                b = math.radians(ang) + y * .95; vx, vy = math.cos(b), -math.sin(b); ox, oy = cx + ux * k * l * n, cy + uy * k * l * n; s2 = (X - ox) * vx + (Y - oy) * vy; q2 = abs((X - ox) * -vy + (Y - oy) * vx)
                a = kar(a, renk(140, 162, 92), (np.exp(-(q2 / 2.2) ** 2) * (s2 > 0) * (s2 < .2 * n) * .5)[..., None])
    r = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)); r.putalpha(im); return [r.crop(im.getbbox())]
def boya(im, k, doy=1.0):
    a = np.asarray(im).astype(np.float32) / 255; g = a[..., :3].mean(-1, keepdims=True); c = g + (a[..., :3] - g) * doy; a = np.concatenate([np.clip(c * np.array(k), 0, 1), a[..., 3:]], -1); return Image.fromarray((a * 255).astype(np.uint8))
KR, KN = [], []
TB = int(B * 1.5)  # taşan yaprak kesilmesin diye geniş tuval; sonda sığdırılır
def yeni(): return Image.new('RGBA', (TB, TB), (0, 0, 0, 0)), Image.new('RGBA', (TB, TB), (128, 128, 255, 0))
def koy(T, N, L, x, y, aci, boy, en=1.0, k=(1, 1, 1), doy=1.0, golge=.55):
    """yaprağı sapı (x,y)'de, ucu 'aci' yönünde (derece, 90 yukarı) olacak biçimde yapıştırır"""
    s = boy / L.height; w = max(2, int(L.width * s * en)); h = max(2, int(boy)); im = boya(L.resize((w, h), Image.LANCZOS), k, doy)
    egx, egy = rng.normal(0, .26), rng.normal(0, .26); xx = np.linspace(-1, 1, w)[None].repeat(h, 0); nn = np.stack([egx + .32 * np.sign(xx) * np.abs(xx) ** .5, np.full_like(xx, egy), np.ones_like(xx)], -1)
    r = math.radians(aci - 90); c_, s_ = math.cos(r), math.sin(r); nn = np.stack([nn[..., 0] * c_ - nn[..., 1] * s_, nn[..., 0] * s_ + nn[..., 1] * c_, nn[..., 2]], -1); nn /= np.linalg.norm(nn, axis=-1, keepdims=True)
    ni = Image.fromarray(((nn * .5 + .5) * 255).astype(np.uint8)); ni.putalpha(im.getchannel('A'))
    D = int(math.hypot(w, h) * 2) + 8
    def don(q): t = Image.new('RGBA', (D, D), q.getpixel((w // 2, h // 2))[:3] + (0,)); t.paste(q, (D // 2 - w // 2, D // 2 - h)); return t.rotate(aci - 90, Image.BICUBIC)
    a, b = don(im), don(ni); ox, oy = int(x - D / 2), int(y - D / 2)
    if golge:  # altta kalan yapraklara yumuşak gölge
        m = a.getchannel('A').filter(ImageFilter.GaussianBlur(boy * .045)).point(lambda v: int(v * golge)); al = T.getchannel('A'); g = Image.new('RGBA', (TB, TB), (0, 0, 0, 0)); g.paste(Image.merge('RGBA', [Image.new('L', (D, D), v) for v in (16, 24, 8)] + [m]), (ox, oy + int(boy * .04)))
        T.alpha_composite(g); T.putalpha(al)
    for hed, kay in ((T, a), (N, b)):
        t = Image.new('RGBA', (TB, TB), (0, 0, 0, 0)); t.paste(kay, (ox, oy)); hed.alpha_composite(t)
def sap(T, N, P, k0, k1, c):
    d = ImageDraw.Draw(T); e = ImageDraw.Draw(N)
    for i in range(len(P) - 1):
        w = k0 + (k1 - k0) * i / len(P); f = 1 + .15 * rng.normal(); q = tuple(int(np.clip(v * f, 0, 255)) for v in c); d.line([P[i], P[i + 1]], fill=q + (255,), width=max(1, int(w))); e.line([P[i], P[i + 1]], fill=(128, 128, 255, 255), width=max(1, int(w)))
        d.ellipse([P[i][0] - w / 2, P[i][1] - w / 2, P[i][0] + w / 2, P[i][1] + w / 2], fill=q + (255,))
def egri(x, y, a, L, buk, n=24):
    P = [(x, y)]
    for i in range(n): a += buk / n + rng.normal(0, 1.0); x += L / n * math.cos(math.radians(a)); y -= L / n * math.sin(math.radians(a)); P.append((x, y))
    return P
def yon(P, i): i = min(max(i, 1), len(P) - 1); return math.degrees(math.atan2(P[i - 1][1] - P[i][1], P[i][0] - P[i - 1][0]))
if tur in ('disbudak', 'ceviz', 'meyve', 'cicek', 'cit'): Y14 = yapraklar('LeafSet014')
if tur == 'incir': Y14 = incir_yaprak()
for v in range(4):
    T, N = yeni(); y0 = TB * .985
    if tur in ('disbudak', 'ceviz'):  # tüysü bileşik yaprak
        ana = egri(TB / 2, y0, 90 + rng.normal(0, 5), B * .60, rng.normal(0, 14)); sap(T, N, ana, 13, 6, (88, 78, 58)); ks = []
        buyuk = tur == 'ceviz'
        for i, y in [(8, 1), (10, -1), (15, 1), (17, -1), (22, 1), (24, -1), (24, 0)]:
            a = yon(ana, i) + y * rng.uniform(48, 70) + rng.normal(0, 6); ks.append((ana[min(i, 24)], a, y))
        for (p, a, y) in ks:
            L = B * rng.uniform(.33, .42) * (.92 if y else 1.05); sp = egri(p[0], p[1], a, L, -y * rng.uniform(5, 28)); sap(T, N, sp, 6, 3, (112, 132, 62)); f = rng.uniform(.84, 1.12)
            cift = 3 if buyuk else 5
            for j in range(cift):
                i = int(24 * (.26 + .66 * j / (cift - .4)))
                for q in (1, -1): koy(T, N, Y14[rng.integers(6)], *sp[i], yon(sp, i) + q * rng.uniform(46, 62), B * (.175 if buyuk else .118) * (.8 + .3 * math.sin(math.pi * (j + .8) / cift)) * rng.uniform(.9, 1.1), (.95 if buyuk else .66), tuple(np.array([.60, .80, .50]) * f * rng.uniform(.9, 1.1)), 1.05)
            koy(T, N, Y14[rng.integers(6)], *sp[-1], yon(sp, 24), B * (.2 if buyuk else .125), .95 if buyuk else .66, tuple(np.array([.64, .85, .5]) * f), 1.05)
    if tur in ('meyve', 'cicek'):
        ana = egri(TB / 2, y0, 90 + rng.normal(0, 6), B * .72, rng.normal(0, 25)); sap(T, N, ana, 13, 5, (92, 74, 58)); D = [(ana, 24)]
        for i, y in [(5, 1), (8, -1), (12, 1), (15, -1), (19, 1)]:
            p = egri(*ana[i], yon(ana, i) + y * rng.uniform(38, 60), B * rng.uniform(.26, .36), -y * 20); sap(T, N, p, 7, 3, (96, 84, 56)); D.append((p, 13))
        for p, m in D:
            for j in range(m):
                i = int(24 * (.18 + .82 * (j + .5) / m)); f = rng.uniform(.75, 1.12); koy(T, N, Y14[rng.integers(6)], *p[min(i, 24)], yon(p, i) + rng.choice([-1, 1]) * rng.uniform(25, 75), B * rng.uniform(.13, .175), .98, tuple(np.array([.56, .74, .46]) * f), 1.0)
        if tur == 'cicek':
            for k in range(9):
                p, _ = D[rng.integers(len(D))]; q = p[rng.integers(8, 25)]; cx, cy = q[0] + rng.normal(0, 26), q[1] + rng.normal(0, 26); d = ImageDraw.Draw(T); e = ImageDraw.Draw(N); R = rng.uniform(20, 30)
                for t in range(5): a = t * 72 + rng.uniform(0, 30); u, w = cx + R * .75 * math.cos(math.radians(a)), cy + R * .75 * math.sin(math.radians(a)); g = int(rng.uniform(226, 250)); d.ellipse([u - R * .62, w - R * .62, u + R * .62, w + R * .62], fill=(g, g, g - 8, 255), outline=(204, 206, 188, 255), width=2); e.ellipse([u - R * .62, w - R * .62, u + R * .62, w + R * .62], fill=(128, 150, 250, 255))
                d.ellipse([cx - 7, cy - 7, cx + 7, cy + 7], fill=(206, 176, 62, 255))
    if tur == 'cit':
        ana = egri(TB / 2, y0, 90 + rng.normal(0, 6), B * .78, rng.normal(0, 16)); sap(T, N, ana, 11, 4, (108, 88, 62)); D = [(ana, 13)]
        for i, y in [(3, 1), (6, -1), (10, 1), (13, -1), (17, 1)]:
            p = egri(*ana[i], yon(ana, i) + y * rng.uniform(34, 56), B * rng.uniform(.28, .4), -y * 26); sap(T, N, p, 6, 3, (112, 96, 62)); D.append((p, 8))
        for p, m in D:
            for j in range(m):
                i = int(24 * (.10 + .86 * (j + .5) / m)); uc = max(0, (j / m - .72) / .28)
                for q in (1, -1): f = rng.uniform(.72, 1.05); koy(T, N, Y14[rng.integers(6)], *p[min(i, 24)], yon(p, i) + q * rng.uniform(34, 62), B * rng.uniform(.095, .125) * (1 - .25 * uc), .92, tuple(kar(np.array([.42, .60, .40]), np.array([.92, .66, .48]) if v % 2 else np.array([.66, .84, .5]), uc * .8) * f), .95)
            koy(T, N, Y14[rng.integers(6)], *p[-1], yon(p, 24), B * .085, .8, (.95, .66, .46) if v % 2 else (.72, .9, .5), .95)
    if tur == 'incir':
        ana = egri(TB / 2, y0, 90 + rng.normal(0, 8), B * .5, rng.normal(0, 25)); sap(T, N, ana, 20, 12, (120, 112, 96)); L = [(4, 1), (7, -1), (12, 1), (16, -1), (21, 1), (24, -1), (24, 0)]
        for i, y in L:
            a = yon(ana, i) + y * rng.uniform(38, 78) + rng.normal(0, 8); p = egri(*ana[i], a, B * rng.uniform(.10, .15), -y * 10, 8); sap(T, N, p, 8, 6, (138, 156, 88)); f = rng.uniform(.80, 1.1); koy(T, N, Y14[0], *p[-1], a - y * rng.uniform(0, 14), B * rng.uniform(.32, .40), rng.uniform(.85, 1), tuple(np.array([.84, 1.0, .84]) * f), 1.0, .6)
    if tur == 'mazi':  # pul yapraklı yassı dal
        d = ImageDraw.Draw(T); e = ImageDraw.Draw(N)
        def dal(x, y, a, L, sev, ton):
            n = max(3, int(L / 15)); 
            for i in range(n):
                a += rng.normal(0, 3.2); x2 = x + L / n * math.cos(math.radians(a)); y2 = y - L / n * math.sin(math.radians(a)); u = (i + 1) / n; w = [17, 14, 12][sev] * (1 - .35 * u); uc = u if sev == 2 else u * .5
                c = kar(np.array([52, 82, 30]), np.array([160, 184, 58]), np.clip(uc * .85 + ton + rng.normal(0, .08), 0, 1)); q = tuple(int(np.clip(t, 0, 255)) for t in c); nx = int(128 + 60 * rng.normal(0, .6)); ny = int(128 + 60 * rng.normal(0, .6)); nq = (min(max(nx, 40), 215), min(max(ny, 40), 215), 225)
                d.line([(x, y), (x2, y2)], fill=q + (255,), width=int(w)); e.line([(x, y), (x2, y2)], fill=nq + (255,), width=int(w)); d.ellipse([x2 - w / 2, y2 - w / 2, x2 + w / 2, y2 + w / 2], fill=q + (255,)); e.ellipse([x2 - w / 2, y2 - w / 2, x2 + w / 2, y2 + w / 2], fill=nq + (255,))
                d.line([(x + 2, y + 2), (x2 + 2, y2 + 2)], fill=tuple(int(t * .72) for t in q) + (255,), width=2)
                if sev < 2 and i > 0:
                    for q2 in ((1, -1) if sev == 0 else (1 if i % 2 else -1,)): dal(x2, y2, a + q2 * rng.uniform(34, 50), L * (1.02 - .75 * u) * (.50 if sev == 0 else .42) * rng.uniform(.8, 1.15), sev + 1, ton + rng.normal(0, .06))
                x, y = x2, y2
        for q in (-24, 22, 0): dal(TB / 2 + q * 1.5, y0, 90 + q + rng.normal(0, 4), B * (.86 if q == 0 else .72), 0, rng.uniform(-.05, .15))
    k = T.getchannel('A').point(lambda t: 255 if t > 20 else 0).getbbox(); yari = max(TB / 2 - k[0], k[2] - TB / 2, (y0 - k[1]) / 2) * 1.03; kut = (int(TB / 2 - yari), int(y0 - 2 * yari), int(TB / 2 + yari), int(y0))
    KR.append(T.crop(kut).resize((B // 2, B // 2), Image.LANCZOS)); KN.append(N.crop(kut).resize((B // 2, B // 2), Image.LANCZOS))
A = Image.new('RGBA', (B, B)); M = Image.new('RGBA', (B, B))
for i in range(4): A.paste(KR[i], ((i % 2) * B // 2, (i // 2) * B // 2)); M.paste(KN[i], ((i % 2) * B // 2, (i // 2) * B // 2))
# saydam bölgenin rengini yaprak rengiyle doldur (kenarda siyah saçak kalmasın)
a = np.asarray(A).astype(np.float32) / 255; al = a[..., 3:]; top = a[..., :3] * al; w = al.copy(); n = B
fy = np.fft.fftfreq(n)[:, None]; fx = np.fft.rfftfreq(n)[None]; dolu = a[..., :3].copy(); say = al[..., 0] > .5
for r in (3, 14, 70):
    G = np.exp(-2 * (np.pi * r) ** 2 * (fx * fx + fy * fy)); b = np.stack([np.fft.irfft2(np.fft.rfft2(top[..., k]) * G, s=(n, n)) for k in range(3)], -1); bw = np.fft.irfft2(np.fft.rfft2(w[..., 0]) * G, s=(n, n)); m = (~say) & (bw > .02); dolu[m] = (b / np.maximum(bw, 1e-4)[..., None])[m]; say |= m
yaz(f'yaprak_{tur}.png', np.concatenate([dolu, al], -1))
m = np.asarray(M).astype(np.float32) / 255; nn = m[..., :3] * m[..., 3:] + np.array([.5, .5, 1]) * (1 - m[..., 3:]); yaz(f'yaprak_{tur}_n.jpg', nn)
print(tur, 'doluluk %.2f' % al.mean())
