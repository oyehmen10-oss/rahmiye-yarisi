# Gökyüzü: eldeki CC0 HDR'nin yalnız gök kısmı; yer kısmı ovadaki yeşil-gri ile değişir, güneş diski kırpılır, ince bulut eklenir
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
def oku(f):
    b = open(f, 'rb').read(); i = b.index(b'\n\n') + 2; j = b.index(b'\n', i); h, w = [int(t) for t in b[i:j].split()[1::2]]; d = np.frombuffer(b, np.uint8, offset=j + 1); o = np.empty((h, w, 4), np.uint8); p = 0
    for y in range(h):
        p += 4
        for k in range(4):
            x = 0
            while x < w:
                c = int(d[p]); p += 1
                if c > 128: o[y, x:x + c - 128, k] = d[p]; p += 1; x += c - 128
                else: o[y, x:x + c, k] = d[p:p + c]; p += c; x += c
    return o[..., :3].astype(np.float32) * np.exp2(o[..., 3:].astype(np.float32) - 136)
def yazhdr(f, a):
    m = a.max(-1); m2, e = np.frexp(np.maximum(m, 1e-32)); s = m2 * 256 / np.maximum(m, 1e-32); o = np.empty(a.shape[:2] + (4,), np.uint8); o[..., :3] = np.clip(a * s[..., None], 0, 255); o[..., 3] = np.clip(e + 128, 0, 255)
    open(os.path.join(CIK, f), 'wb').write(b'#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y %d +X %d\n' % a.shape[:2] + o.tobytes())
a = oku(os.path.join(os.environ.get('KAYNAK', os.path.join(KOK, 'kaynak')), 'rosendal_mountain_midmorning_4k.hdr')); print(a.shape)
a = a.reshape(1024, 2, 2048, 2, 3).mean((1, 3)); H, W = 1024, 2048
v = (np.arange(H) + .5) / H; el = (0.5 - v) * np.pi; az = (np.arange(W) + .5) / W * 2 * np.pi
s0 = int(.425 * H); ufuk = a[s0 - 6:s0].mean(0); k = 121; uf = np.stack([np.convolve(np.concatenate([ufuk[-k:, c], ufuk[:, c], ufuk[:k, c]]), np.ones(k) / k, 'same')[k:-k] for c in range(3)], -1)
for y in range(s0, H): t = np.clip((y - s0) / (H / 2 - s0), 0, 1); a[y] = kar(a[s0 - 1] * .5 + uf * .5, uf * np.array([1.06, 1.03, .99]), t)
top = a[:H // 2].reshape(-1, 3); print('gök ort', top.mean(0), 'medyan', np.median(top, 0), 'maks', top.max(0))
# ince yüksek bulut
E, Z = np.meshgrid(el, az, indexing='ij'); c = np.cos(E) / np.maximum(np.sin(E), .05); px, py = c * np.cos(Z), c * np.sin(Z)
g = esit(gurultu(1024, 1.55, 3, 330, 91, ey=1.7)); gi = gurultu(1024, 1.0, 30, 500, 92); g2 = esit(gurultu(512, 2.2, 1, 12, 93))
def orn(G, x, y, s): n = G.shape[0]; X = (x * s * n) % n; Y = (y * s * n) % n; i = X.astype(int) % n; j = Y.astype(int) % n; f = X - np.floor(X); q = Y - np.floor(Y); return (G[j, i] * (1 - f) + G[j, (i + 1) % n] * f) * (1 - q) + (G[(j + 1) % n, i] * (1 - f) + G[(j + 1) % n, (i + 1) % n] * f) * q
d = orn(g, px, py, .16) * .72 + orn(g, px + 3.1, py, .41) * .28 + .02 * orn(gi, px, py, .6); ort = orn(g2, px, py, .07); yog = yumusak(.55, .97, d) * yumusak(.15, .75, ort) * yumusak(.03, .22, E)
iz = np.array([np.median(a[int(.3 * H)], 0).mean()]); ak = np.array([1.0, .985, .965]) * iz * 2.0; gun = a.mean(-1, keepdims=True); bulut = ak * (1 + .5 * np.clip(gun / iz - 1, 0, 1.5)); a = kar(a, np.maximum(bulut, a * .9), (yog * .72)[..., None])
lum = a.mean(-1, keepdims=True); kirp = float(np.median(a[:H // 2].mean(-1)) * 9); a = a * np.minimum(1, kirp / np.maximum(lum, 1e-6)); m = np.median(a[:H // 2].mean(-1)); a = a / m; print('kırpma', kirp / m)
yer = np.array([.60, .60, .45]); alt = E < 0; a[alt] = kar(a[alt], yer, yumusak(0, .10, -E)[alt][:, None]); a = np.roll(a, int(round(W * 109 / 360)), 1); yazhdr('gok.hdr', a.astype(np.float32)); k = a.reshape(256, 4, 512, 4, 3).mean((1, 3)); l = k.mean(-1, keepdims=True); yazhdr('gok_isik.hdr', (l + (k - l) * .42).astype(np.float32) * np.array([1.03, 1.0, .97], np.float32))  # güneş güneybatıya (pusula 235)
Image.fromarray((np.clip(1 - np.exp(-a[:, ::1] * .8), 0, 1) ** (1 / 2.2) * 255).astype(np.uint8)).resize((1400, 700)).save(sys.argv[1] + '/gok2.jpg')
