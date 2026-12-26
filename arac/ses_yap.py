"""Gokart sesleri: motor katmanları, nitro, lastik, yol. Çalıştırma: python arac/ses_yap.py  -> ses/kart/*.wav
Kayıt değil, hesap: tek silindirli iki zamanlı motorun egzoz darbeleri, borunun ve susturucunun yankısı, emiş ve metal çınlaması ayrı ayrı kurulur.
Bütün döngüler çember üstünde hesaplanır (FFT), o yüzden baş ile son birebir birleşir."""
import numpy as np, wave, os, sys
SR = 44100
KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'ses', 'kart'); os.makedirs(KOK, exist_ok=True)
def yaz(ad, x, rms=None, tepe=.89):
    x = x - x.mean()
    if rms: x = x * (rms / np.sqrt((x ** 2).mean()))
    t = np.abs(x).max()
    if t > tepe: x = np.tanh(x / tepe * .9) / np.tanh(max(t / tepe * .9, .9)) * tepe if rms else x * tepe / t
    with wave.open(os.path.join(KOK, ad + '.wav'), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes())
    return x
def frek(L): return np.fft.rfftfreq(L, 1 / SR)
def suz(x, H): return np.fft.irfft(np.fft.rfft(x) * H, len(x))
def ag(f, fc, n=1): return 1 / (1 + 1j * f / fc) ** n                 # alçak geçiren
def yg(f, fc, n=1): return (1j * f / fc / (1 + 1j * f / fc)) ** n     # yüksek geçiren
def cin(f, f0, Q): r = f / f0; return 1 / (1 - r * r + 1j * r / Q) * (1j * r / Q)  # tepe kazancı 1
def yankı(f, T, r, fc): return 1 / (1 + r * ag(f, fc) * np.exp(-2j * np.pi * f * T))
def yavas(rg, L, hz, n=1):  # çevrimli yavaş dalgalanma, etkin değeri 1
    f = frek(L); S = (rg.standard_normal(len(f)) + 1j * rg.standard_normal(len(f))) * (f > 0) * (f < hz); x = np.fft.irfft(S, L); return x / (x.std() + 1e-9)

def darbe(L, t, a):
    """zamanları t (örnek, kesirli), boyları a olan darbe dizisinin tayfı"""
    K = 8; b = np.zeros(L * K); i = np.round(t * K).astype(int) % (L * K); np.add.at(b, i, a); return np.fft.rfft(b)[:L // 2 + 1]
def motor(rpm, yuk, tohum):
    rg = np.random.default_rng(tohum); f0 = rpm / 60; N = int(round(2.5 * f0)); L = int(round(N / f0 * SR)) // 2 * 2; P = L / N; f = frek(L); s = 1j * 2 * np.pi * f
    d = (rpm - 2000) / 10500; d = min(1, max(0, d))
    # vuruştan vuruşa fark: rölantide ve gaz kesikken düzensiz, yükte düzgün
    sap = (.10 if yuk else .30) * (1 - .55 * d) + .03; a = 1 + sap * rg.standard_normal(N)
    if not yuk or rpm < 2600:  # seyrek ateşleme: zengin karışımda kimi vuruş zayıf kalır
        z = rg.random(N) < (.42 if not yuk else .22) * (1 - .3 * d); a[z] *= .38
    a = np.clip(a, .12, 1.9); t = np.arange(N) * P + P * (.012 if yuk else .022) * rg.standard_normal(N)
    X = darbe(L, t, a)
    t1, t2 = (.00030, .0013) if yuk else (.00060, .0018); s1 = 1 / (1 + s * t1) ** 2; s2 = 1 / (1 + s * t2) ** 2
    vur = X * (s1 - .62 * s2)
    boru = yankı(f, .0031, .58, 2600) * (1 + .45 * np.exp(-2j * np.pi * f * .0011)); sus = yankı(f, .00072, .34, 5200) * ag(f, 6200 if yuk else 2600) * ag(f, 10000)
    egz = vur * boru * sus
    # gaz gürültüsü: her darbenin ardından kısa üfleme
    zarf = np.fft.irfft(X * (1 / (1 + s * .0011) - 1 / (1 + s * .0003)), L); zarf = np.abs(zarf) / np.abs(zarf).max(); gur = np.fft.rfft(rg.standard_normal(L) * zarf) * cin(f, 1500 + 900 * d, .55) * sus
    # emiş: yarım tur sonra, hava kutusunun tınısı
    E = darbe(L, t + P * .47, .6 + .4 * a) / (1 + s * .0009) ** 2; em = E * (cin(f, 330 + 60 * d, 3.2) + .55 * cin(f, 760, 4)); emg = np.fft.rfft(rg.standard_normal(L) * np.roll(zarf, int(P * .47))) * cin(f, 950, 1.1)
    # silindir kanatları ve gövde: ince metal çınlaması
    C = darbe(L, t + P * .03, a * (1 + .5 * rg.standard_normal(N))) * (cin(f, 2650, 16) + .7 * cin(f, 3920, 20) + .45 * cin(f, 5480, 22) + .5 * cin(f, 1480, 12))
    # zincir ve dişli
    dis = 11 * f0; ph = 2 * np.pi * np.arange(L) * (round(dis * L / SR)) / L; zn = np.sin(ph + .5 * yavas(rg, L, 9)) * (1 + .4 * yavas(rg, L, 14)) + .35 * np.sin(2 * ph + 1)
    def n(S): x = np.fft.irfft(S, L); return x / x.std()
    x = n(egz) + (.24 if yuk else .13) * n(gur) + (.42 if yuk else .16) * n(em) + (.10 if yuk else .04) * n(emg) + (.10 if yuk else .17) * (1 - .4 * d) * n(C) + .025 * (.3 + d) * zn
    x /= x.std(); g = 1.15 if yuk else .7; x = np.tanh(x * g * (.62 + .30 * yuk) + .14) # susturucunun ezmesi
    x *= 1 + .035 * yavas(rg, L, 5); X2 = np.fft.rfft(x - x.mean()); X2 *= yg(f, 45, 2) * (1 + .32 * np.exp(-2j * np.pi * f * .0024) * ag(f, 3000)) * ag(f, 8500 if yuk else 5000) * (1 + (.55 if yuk else .25) * cin(f, 1900, .6))
    return np.fft.irfft(X2, L)
DEVIR = [2000, 3300, 5000, 7200, 9800, 12600]
def motorlar():
    for i, r in enumerate(DEVIR):
        for y in (1, 0): yaz(f'motor{i}{"g" if y else "k"}', motor(r, y, 100 + i * 7 + y), rms=.17)

def nitro():
    rg = np.random.default_rng(5); L = SR * 3; f = frek(L); w = lambda: np.fft.rfft(rg.standard_normal(L)); o = lambda S: (lambda x: x / x.std())(np.fft.irfft(S, L))
    gurle = o(w() * cin(f, 95, .7) * ag(f, 260, 2)) * (1 + .25 * yavas(rg, L, 11)); govde = o(w() * cin(f, 520, .6) * ag(f, 1800)) * (1 + .22 * yavas(rg, L, 17)); yirt = o(w() * cin(f, 1700, .8)); tis = o(w() * yg(f, 3800, 2) * ag(f, 9000, 2)) * (1 + .12 * yavas(rg, L, 6))
    yirt *= np.clip(1 + .8 * yavas(rg, L, 60), 0, 3); x = .9 * gurle + .8 * govde + .34 * yirt + .22 * tis; yaz('nitro', np.tanh(x / x.std() * .8), rms=.17)
    # açılış: vana tıkı, basınç dolması
    n = int(SR * .75); t = np.arange(n) / SR; M = 1 << 16; F = np.fft.rfftfreq(M, 1 / SR); r = lambda H: np.fft.irfft(np.fft.rfft(rg.standard_normal(M)) * H, M)[:n]
    norm = lambda x: x / x.std(); tik = np.zeros(n)
    for fq, q, g in ((1850, 420, 1), (3100, 600, .7), (640, 160, .9)): tik += g * np.sin(2 * np.pi * fq * t) * np.exp(-t * q)
    parca = [norm(r(cin(F, fc, 1.1))) for fc in (350, 700, 1400, 2800, 5200)]; ac = np.zeros(n)
    for i, p in enumerate(parca): tm = .05 + .055 * i; ac += p * np.exp(-((t - tm) / (.10 + .03 * i)) ** 2) * (1, .9, .7, .5, .35)[i]
    pof = np.sin(2 * np.pi * (70 * t + 45 * np.exp(-t * 18) / -18)) * np.exp(-t * 11) * (1 - np.exp(-t * 200)); x = .5 * tik + .42 * ac + .9 * pof; x *= np.minimum(1, (n - np.arange(n)) / (SR * .12)); yaz('nitro_ac', x * .8)
    # kapanış: basınç boşalması ve egzozda iki küçük patlama
    n = int(SR * .95); t = np.arange(n) / SR; his = norm(r(yg(F, 2600, 2) * ag(F, 8000))) * np.exp(-t * 6.5) * .30 + norm(r(cin(F, 900, .8))) * np.exp(-t * 12) * .35; x = his.copy()
    for k, (t0, g) in enumerate(((.11, 1.), (.235, .62), (.30, .3))): u = np.clip(t - t0, 0, None); on = t >= t0; x += on * g * (np.sin(2 * np.pi * (88 + 9 * k) * u) * np.exp(-u * 34) * .9 + norm(r(cin(F, 1100 + 300 * k, .7))) * np.exp(-u * 75) * .55)
    x *= np.minimum(1, np.arange(n) / 90) * np.minimum(1, (n - np.arange(n)) / (SR * .1)); yaz('nitro_kapan', x * .7)

def lastik():
    rg = np.random.default_rng(9); L = int(SR * 3.2); f = frek(L); o = lambda S: (lambda x: x / x.std())(np.fft.irfft(S, L)); w = lambda: np.fft.rfft(rg.standard_normal(L)); x = np.zeros(L)
    # sırt bloklarının tut-bırak titreşimi: perdesi gezinen üç dar ses, her biri ayrı ayrı girip çıkar
    for f0, g, yy in ((585, 1., .040), (742, .8, .045), (1010, .42, .05)):
        fr = f0 * (1 + yy * yavas(rg, L, 3.2) + .012 * yavas(rg, L, 38)); ph = np.cumsum(fr) / SR; ph += (np.round(ph[-1]) - ph[-1]) * np.arange(1, L + 1) / L; p = ph % 1; dal = np.tanh(3.2 * np.sin(2 * np.pi * p) + 1.1 * np.sin(4 * np.pi * p + .8)); zr = np.clip(.62 + .5 * yavas(rg, L, 4.5), .04, 1.6) * (1 + .28 * yavas(rg, L, 70)); x += g * dal * zr
    x = o(np.fft.rfft(x) * (cin(f, 820, .8) + .35 * cin(f, 1900, 1.6)) * ag(f, 3800)); sur = o(w() * cin(f, 1250, .7) * ag(f, 5200)) * (1 + .3 * yavas(rg, L, 25)); alt = o(w() * cin(f, 260, .8)); yaz('lastik', x + .55 * sur + .28 * alt, rms=.15)
def yol():
    rg = np.random.default_rng(12); L = SR * 4; f = frek(L); o = lambda S: (lambda x: x / x.std())(np.fft.irfft(S, L)); w = lambda: np.fft.rfft(rg.standard_normal(L))
    ruz = o(w() * cin(f, 420, .5) * ag(f, 1500)) * (1 + .22 * yavas(rg, L, 2.5)); teker = o(w() * cin(f, 150, .7) * ag(f, 500)) * (1 + .12 * yavas(rg, L, 12)); ince = o(w() * cin(f, 2600, .7)); yaz('yol', .8 * ruz + .9 * teker + .10 * ince, rms=.15)
    # çim ve toprak: ot hışırtısı, küçük taşlar
    n = 2600; T = darbe(L, rg.random(n) * L, rg.lognormal(0, .9, n) * rg.choice([-1, 1], n)); tas = o(T * (cin(f, 2300, 2) + .7 * cin(f, 4100, 2.4) + .5 * cin(f, 1300, 2))); ot = o(w() * cin(f, 3300, .6) * ag(f, 8000)) * np.clip(1 + .45 * yavas(rg, L, 13), .1, 3); alt = o(w() * cin(f, 120, .8) * ag(f, 380)) * (1 + .3 * yavas(rg, L, 16)); yaz('cim', .40 * tas + .42 * ot + .8 * alt, rms=.15)
if __name__ == '__main__': motorlar(); nitro(); lastik(); yol()
