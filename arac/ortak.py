# Doku üretimi için ortak işler: hepsi kenarsız (döşenebilir) görüntü üretir.
import numpy as np, os
from PIL import Image
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CIK = os.path.join(KOK, 'doku')
def gurultu(n, us=1.8, lo=1, hi=None, tohum=0, ex=1.0, ey=1.0, m=None):
    """spektral gürültü (kendini tekrarlar). us: eğim, lo/hi: döngü sayısı aralığı, ex/ey: yön uzatması"""
    m = m or n; r = np.random.default_rng(tohum)
    F = np.fft.rfft2(r.standard_normal((n, m)).astype(np.float32))
    fy = np.fft.fftfreq(n)[:, None] * n * ey; fx = np.fft.rfftfreq(m)[None] * m * ex
    f = np.sqrt(fx * fx + fy * fy); f[0, 0] = 1
    H = f ** (-us / 1.0) * (f >= lo)
    if hi: H = H * np.exp(-(f / hi) ** 2)
    H[0, 0] = 0
    a = np.fft.irfft2(F * H, s=(n, m)); a -= a.mean(); return (a / (a.std() + 1e-9)).astype(np.float32)
def esit(a):
    """değerleri 0..1 arasına eşit dağıt: eşik = kaplama oranı"""
    s = np.argsort(a.ravel()); o = np.empty(a.size, np.float32); o[s] = np.linspace(0, 1, a.size); return o.reshape(a.shape)
def yumusak(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def kar(a, b, t): return a + (b - a) * t
def normal(h, mpp):
    """h metre cinsinden yükseklik, mpp metre/piksel → OpenGL normal haritası (0..1)"""
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) / (2 * mpp); dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) / (2 * mpp)
    n = np.stack([-dx, dy, np.ones_like(h)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True); return n * .5 + .5
def oyuk(h, mpp, r):
    """ucuz çukur gölgesi: yüksekliğin bulanığıyla farkı"""
    n, m = h.shape; fy = np.fft.fftfreq(n)[:, None]; fx = np.fft.rfftfreq(m)[None]
    G = np.exp(-2 * (np.pi * r / mpp) ** 2 * (fx * fx + fy * fy)); b = np.fft.irfft2(np.fft.rfft2(h) * G, s=h.shape); return np.clip(1 - np.clip(b - h, 0, None) / (r * .6), 0, 1)
def yaz(ad, a, kalite=93):
    a = np.clip(a, 0, 1); im = Image.fromarray((a * 255 + .5).astype(np.uint8)); f = os.path.join(CIK, ad)
    os.makedirs(os.path.dirname(f), exist_ok=True); im.save(f, quality=kalite, subsampling=0) if ad.endswith('.jpg') else im.save(f)
def renk(*c): return np.array(c, np.float32) / 255
