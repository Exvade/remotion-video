"""Sound design sinematik untuk "AI: Jarvis atau Ultron?" — disintesis penuh (numpy), tanpa sample luar.

Jalankan:
    C:/laragon/bin/python/python-3.10/python.exe scripts/danova-digital/ai-ultron-sfx.py

Output: public/brands/danova-digital/audio/ai-ultron/sfx/*.wav (44.1 kHz stereo 16-bit)
Efek: impact/sub-drop, riser, whoosh, glitch, heartbeat, boot/hologram, servo, sting Ultron (disonan),
metal hit, shimmer/chime, ketik, serta bed ambient (reactor hum, angin kota, drone gelap, fajar).
"""
from pathlib import Path
import wave
import numpy as np

SR = 44100
OUT = Path(__file__).resolve().parents[2] / "public/brands/danova-digital/audio/ai-ultron/sfx"
OUT.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(7)


def t(d):
    return np.arange(int(round(SR * d))) / SR


def env(n, a=0.005, r=0.3, curve=3.0):
    x = np.arange(n) / SR
    e = np.minimum(1, x / max(a, 1e-4)) * np.exp(-curve * x / max(r, 1e-4))
    return e


def lowpass(x, fc):
    a = np.exp(-2 * np.pi * fc / SR)
    y = np.zeros_like(x)
    s = 0.0
    for i, v in enumerate(x):
        s = (1 - a) * v + a * s
        y[i] = s
    return y


def fft_filter(x, lo, hi):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    m = ((f >= lo) & (f <= hi)).astype(float)
    k = max(1, int(len(m) * 0.002))
    m = np.convolve(m, np.ones(k) / k, mode="same")
    return np.fft.irfft(X * m, len(x))


def noise(d):
    return rng.standard_normal(int(round(SR * d)))


def sweep_noise(d, f0, f1, width=0.5):
    """Noise yang band-pass-nya menyapu f0 -> f1 (whoosh/riser)."""
    n = int(round(SR * d))
    x = noise(d)
    out = np.zeros(n)
    steps = 24
    seg = n // steps
    for i in range(steps):
        fc = f0 * (f1 / f0) ** (i / (steps - 1))
        a, b = i * seg, (i + 1) * seg if i < steps - 1 else n
        out[a:b] = fft_filter(x[a:b], fc * (1 - width), fc * (1 + width))
    return out


def sine_sweep(d, f0, f1, curve=1.0):
    x = (np.arange(int(round(SR * d))) / SR) / d
    f = f0 + (f1 - f0) * x ** curve
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


def norm(x, peak=0.9):
    m = np.max(np.abs(x)) or 1
    return x / m * peak


def stereo(x, width=0.0):
    if width <= 0:
        return np.stack([x, x], 1)
    d = int(SR * 0.012 * width)
    return np.stack([x, np.roll(x, d)], 1)


def save(name, x, width=0.4, peak=0.9):
    x = norm(x, peak)
    s = stereo(x, width)
    pcm = (np.clip(s, -1, 1) * 32767).astype("<i2")
    with wave.open(str(OUT / f"{name}.wav"), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    print("ok", name, f"{len(x) / SR:.1f}s")


def saturate(x, g=3.0):
    return np.tanh(x * g) / np.tanh(g)


# ---------- efek ----------
def impact(d=2.2):
    n = int(round(SR * d))
    sub = np.sin(2 * np.pi * np.cumsum(np.linspace(110, 34, n)) / SR) * env(n, 0.002, 1.2, 3.2)
    thump = np.sin(2 * np.pi * 52 * t(d)) * env(n, 0.001, 0.5, 6)
    crack = fft_filter(noise(d), 1500, 9000) * env(n, 0.0005, 0.12, 9)
    tail = fft_filter(noise(d), 60, 400) * env(n, 0.01, 1.6, 3) * 0.4
    return saturate(sub + thump * 0.7 + crack * 0.5 + tail, 2.2)


def riser(d=3.0):
    n = int(round(SR * d))
    sw = sweep_noise(d, 300, 7500, 0.6) * np.linspace(0.05, 1, n) ** 2
    tone = sine_sweep(d, 110, 880, 2.2) * np.linspace(0, 0.5, n) ** 2
    tone2 = sine_sweep(d, 165, 1320, 2.2) * np.linspace(0, 0.3, n) ** 2
    return (sw * 0.8 + tone + tone2) * np.minimum(1, (d - t(d)) / 0.06 + 0.0001)


def whoosh(d=0.9):
    n = int(round(SR * d))
    x = sweep_noise(d, 400, 5200, 0.7)
    sh = np.sin(np.pi * np.arange(n) / n) ** 2
    return x * sh


def glitch(d=0.7):
    n = int(round(SR * d))
    out = np.zeros(n)
    pos = 0
    while pos < n:
        L = int(SR * rng.uniform(0.01, 0.06))
        f = rng.uniform(200, 3200)
        seg = np.sign(np.sin(2 * np.pi * f * t(L / SR))) * 0.5 + noise(L / SR) * 0.25
        out[pos : pos + L] = seg[: n - pos][: L]
        pos += L + int(SR * rng.uniform(0.005, 0.05))
    out = np.round(out * 6) / 6  # bitcrush
    return out * env(n, 0.001, d * 0.9, 1.5)


def heartbeat(d=1.6):
    n = int(round(SR * d))
    out = np.zeros(n)
    for s, g in [(0.0, 1.0), (0.22, 0.7), (0.8, 1.0), (1.02, 0.7)]:
        a = int(SR * s)
        m = int(SR * 0.3)
        thump = np.sin(2 * np.pi * np.cumsum(np.linspace(80, 42, m)) / SR) * env(m, 0.003, 0.14, 7)
        out[a : a + m] += thump[: n - a] * g
    return saturate(out, 1.8)


def boot(d=1.4):
    n = int(round(SR * d))
    out = np.zeros(n)
    for i, f in enumerate([523, 659, 784, 1047, 1319]):
        s = int(SR * (0.05 + i * 0.1))
        m = n - s
        tt = t(m / SR)
        tone = (np.sin(2 * np.pi * f * tt) + 0.4 * np.sin(2 * np.pi * f * 2 * tt)) * env(m, 0.004, 0.45, 4)
        out[s:] += tone[:m] * 0.5
    shim = fft_filter(noise(d), 4000, 12000) * env(n, 0.02, 0.5, 5) * 0.25
    return out + shim


def servo(d=0.6):
    n = int(round(SR * d))
    f = np.linspace(180, 420, n) * (1 + 0.05 * np.sin(2 * np.pi * 28 * t(d)))
    x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.3 + np.sin(2 * np.pi * np.cumsum(f * 2) / SR) * 0.2
    x = fft_filter(x, 150, 2500)
    return x * np.sin(np.pi * np.arange(n) / n) ** 0.7


def sting_ultron(d=3.2):
    n = int(round(SR * d))
    out = np.zeros(n)
    for f, g in [(55, 1.0), (58.3, 0.9), (82.4, 0.6), (87.3, 0.55), (116.5, 0.4), (123.5, 0.35)]:
        saw = 2 * ((t(d) * f) % 1) - 1
        out += saw * g
    out = lowpass(out, 900)
    out = saturate(out * env(n, 0.04, 2.5, 1.2), 3.5)
    hit = impact(d) * 0.9
    metal = np.zeros(n)
    for f in [233, 351, 553, 811, 1190]:
        metal += np.sin(2 * np.pi * f * t(d)) * env(n, 0.001, 1.0, 5) * 0.2
    return out * 0.8 + hit + metal


def metal_hit(d=1.4):
    n = int(round(SR * d))
    out = np.zeros(n)
    for f, g in [(412, 1), (687, 0.8), (1031, 0.6), (1544, 0.45), (2310, 0.3)]:
        out += np.sin(2 * np.pi * f * t(d)) * env(n, 0.0008, 0.9, 4.5) * g
    out += fft_filter(noise(d), 2000, 9000) * env(n, 0.0005, 0.06, 10) * 0.6
    return out


def shimmer(d=1.8):
    n = int(round(SR * d))
    out = np.zeros(n)
    for i, f in enumerate([1568, 1976, 2349, 2794, 3136]):
        s = int(SR * i * 0.07)
        m = n - s
        out[s:] += np.sin(2 * np.pi * f * t(m / SR)) * env(m, 0.002, 1.0, 4) * 0.4
    return out


def typing(d=1.2):
    n = int(round(SR * d))
    out = np.zeros(n)
    pos = 0.02
    while pos < d - 0.05:
        a = int(SR * pos)
        m = int(SR * 0.03)
        c = fft_filter(noise(0.03), 1800, 6000) * env(m, 0.0003, 0.012, 9)
        out[a : a + m] += c[: n - a] * rng.uniform(0.5, 1)
        pos += rng.uniform(0.05, 0.13)
    return out


def tick(d=0.12):
    n = int(round(SR * d))
    return (np.sin(2 * np.pi * 1850 * t(d)) + fft_filter(noise(d), 3000, 8000) * 0.4) * env(n, 0.0004, 0.03, 8)


def pop(d=0.25):
    n = int(round(SR * d))
    f = np.linspace(520, 220, n)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.001, 0.09, 7)


def alarm(d=1.8):
    n = int(round(SR * d))
    f = 440 + 220 * (np.sin(2 * np.pi * 2.2 * t(d)) > 0)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * np.sin(2 * np.pi * np.cumsum(f * 3) / SR)
    return saturate(x * env(n, 0.01, d, 0.6), 2.5) * 0.7


# ---------- ambient (loop, fade di ujung) ----------
def loopable(x, fade=0.4):
    n = int(SR * fade)
    w = np.linspace(0, 1, n)
    y = x.copy()
    y[:n] = x[:n] * w + x[-n:] * (1 - w)
    return y[:-n]


def bed_reactor(d=10.0):
    x = np.zeros(int(round(SR * d)) + int(SR * 0.4))
    tt = np.arange(len(x)) / SR
    for f, g in [(55, 1), (110, 0.5), (165, 0.2), (220, 0.15)]:
        x += np.sin(2 * np.pi * f * tt + g) * g * (1 + 0.08 * np.sin(2 * np.pi * 0.3 * tt))
    x += fft_filter(noise(len(x) / SR), 800, 3000) * 0.04
    return loopable(x)


def bed_wind(d=10.0):
    x = fft_filter(noise(d + 0.4), 120, 900) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.17 * t(d + 0.4)))
    x += fft_filter(noise(d + 0.4), 900, 2600) * 0.15 * (0.5 + 0.5 * np.sin(2 * np.pi * 0.09 * t(d + 0.4) + 1))
    return loopable(x)


def bed_dark(d=10.0):
    tt = t(d + 0.4)
    x = np.zeros_like(tt)
    for f, g in [(41, 1), (43.5, 0.9), (61.7, 0.5), (65, 0.4), (98, 0.2)]:
        x += np.sin(2 * np.pi * f * tt) * g * (1 + 0.2 * np.sin(2 * np.pi * 0.11 * tt + f))
    x += fft_filter(noise(d + 0.4), 40, 250) * 0.3
    return loopable(saturate(x * 0.6, 1.8))


def bed_dawn(d=10.0):
    tt = t(d + 0.4)
    x = np.zeros_like(tt)
    for f, g in [(130.8, 1), (196, 0.7), (261.6, 0.5), (329.6, 0.35), (392, 0.25)]:
        x += np.sin(2 * np.pi * f * tt + g) * g * (0.7 + 0.3 * np.sin(2 * np.pi * 0.2 * tt + f))
    return loopable(x)


if __name__ == "__main__":
    save("impact", impact(), 0.8)
    save("riser", riser(), 0.9)
    save("whoosh", whoosh(), 1.0)
    save("glitch", glitch(), 0.6)
    save("heartbeat", heartbeat(), 0.2)
    save("boot", boot(), 0.8)
    save("servo", servo(), 0.5)
    save("sting-ultron", sting_ultron(), 0.9)
    save("metal-hit", metal_hit(), 0.7)
    save("shimmer", shimmer(), 1.0)
    save("typing", typing(), 0.3)
    save("tick", tick(), 0.1)
    save("pop", pop(), 0.2)
    save("alarm", alarm(), 0.4)
    save("bed-reactor", bed_reactor(), 0.8, 0.7)
    save("bed-wind", bed_wind(), 1.0, 0.7)
    save("bed-dark", bed_dark(), 0.8, 0.8)
    save("bed-dawn", bed_dawn(), 0.9, 0.6)
