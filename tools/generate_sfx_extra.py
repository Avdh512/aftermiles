#!/usr/bin/env python3
"""Generate a small set of original one-shot / loop SFX for AFTERMILES.

Everything is synthesised from noise, oscillators and simple filters, so the
files are original and CC0.  Output is 44.1 kHz, mono, 16-bit PCM, peak
normalised.  One-shots get short click-free fades; the cricket loop is built
with an equal-power circular crossfade so it repeats seamlessly.

Run from the repo root:

    python tools/generate_sfx_extra.py
"""

from __future__ import annotations

import math
import os

import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 44100
OUT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "audio", "sfx")

rng = np.random.default_rng(0xA17E4)


# ----------------------------------------------------------------- helpers
def timeline(duration: float) -> np.ndarray:
    return np.arange(int(round(duration * SR)), dtype=np.float64) / SR


def noise(duration: float) -> np.ndarray:
    return rng.standard_normal(int(round(duration * SR)))


def lowpass(x: np.ndarray, cutoff: float, order: int = 2) -> np.ndarray:
    cutoff = max(10.0, min(cutoff, SR * 0.49))
    sos = signal.butter(order, cutoff / (SR / 2), btype="low", output="sos")
    return signal.sosfilt(sos, x)


def highpass(x: np.ndarray, cutoff: float, order: int = 2) -> np.ndarray:
    cutoff = max(10.0, min(cutoff, SR * 0.49))
    sos = signal.butter(order, cutoff / (SR / 2), btype="high", output="sos")
    return signal.sosfilt(sos, x)


def bandpass(x: np.ndarray, lo: float, hi: float, order: int = 2) -> np.ndarray:
    lo = max(10.0, min(lo, SR * 0.48))
    hi = max(lo + 20.0, min(hi, SR * 0.49))
    sos = signal.butter(order, [lo / (SR / 2), hi / (SR / 2)], btype="band", output="sos")
    return signal.sosfilt(sos, x)


def env_ad(n: int, attack: float, decay: float, curve: float = 2.0) -> np.ndarray:
    """Simple attack / decay envelope, times in seconds."""
    env = np.ones(n, dtype=np.float64)
    a = min(n, int(attack * SR))
    d = min(n - a, int(decay * SR))
    if a > 0:
        env[:a] = np.linspace(0.0, 1.0, a, endpoint=False)
    if d > 0:
        end = n - d
        env[end:] *= np.linspace(1.0, 0.0, d) ** curve
    if a + d < n:
        env[a:a + d] = np.maximum(env[a:a + d], np.linspace(1.0, 0.0, d) ** (curve * 0.5))
    return env


def smooth_env(n: int, attack: float, release: float, sustain: float = 1.0) -> np.ndarray:
    """Attack / sustain / release envelope with raised-cosine edges."""
    env = np.full(n, sustain, dtype=np.float64)
    a = min(n, max(0, int(attack * SR)))
    r = min(n - a, max(0, int(release * SR)))
    if a > 0:
        env[:a] = np.sin(np.linspace(0, math.pi / 2, a)) ** 2 * sustain
    if r > 0:
        env[n - r:] = np.sin(np.linspace(math.pi / 2, 0, r)) ** 2 * sustain
    return env


def click_fade(x: np.ndarray, fade_in_ms: float = 4.0, fade_out_ms: float = 12.0) -> np.ndarray:
    x = np.asarray(x, dtype=np.float64).copy()
    a = min(len(x), int(SR * fade_in_ms / 1000))
    r = min(len(x), int(SR * fade_out_ms / 1000))
    if a > 1:
        x[:a] *= np.sin(np.linspace(0, math.pi / 2, a)) ** 2
    if r > 1:
        x[-r:] *= np.sin(np.linspace(math.pi / 2, 0, r)) ** 2
    return x


def make_seamless(x: np.ndarray, fade_s: float = 0.18) -> np.ndarray:
    """Equal-power circular crossfade.  Returns a click-free loop."""
    f = min(int(SR * fade_s), len(x) // 3)
    if f < 8:
        return x
    n = len(x) - f
    out = x[:n].copy()
    p = np.linspace(0.0, math.pi / 2, f)
    head = x[:f] * np.sin(p)            # natural start
    tail = x[n:n + f] * np.cos(p)       # material from just past the loop end
    out[:f] = head + tail
    return out


def normalise(x: np.ndarray, peak: float = 0.9, dc: bool = True) -> np.ndarray:
    x = np.asarray(x, dtype=np.float64)
    if dc:
        x = x - np.mean(x)
    m = float(np.max(np.abs(x))) or 1.0
    return x / m * peak


def write_wav(name: str, x: np.ndarray, peak: float = 0.9, fade: tuple[float, float] | None = (4.0, 14.0)) -> None:
    x = normalise(x, peak=peak)
    if fade is not None:
        x = click_fade(x, fade[0], fade[1])
        # Re-scale after the fade so the final file still reaches the target peak.
        x = normalise(x, peak=peak, dc=False)
    os.makedirs(OUT_DIR, exist_ok=True)
    path = os.path.join(OUT_DIR, f"{name}.wav")
    wavfile.write(path, SR, np.clip(x * 32767.0, -32767, 32767).astype(np.int16))
    print(f"  {name:20s} {len(x) / SR:5.2f}s  {os.path.getsize(path) / 1024:7.1f} KiB")


def glide_sine(duration: float, f0: float, f1: float, harmonics=((1.0, 1.0),), vibrato=(0.0, 0.0)) -> np.ndarray:
    """Sine/additive tone with exponential pitch glide and optional vibrato."""
    t = timeline(duration)
    vib_rate, vib_depth = vibrato
    f = f0 * (f1 / f0) ** (t / max(duration, 1e-6))
    if vib_rate > 0:
        f = f * (1.0 + vib_depth * np.sin(2 * math.pi * vib_rate * t))
    phase = 2 * math.pi * np.cumsum(f) / SR
    out = np.zeros_like(t)
    for mult, amp in harmonics:
        out += amp * np.sin(phase * mult + rng.uniform(0, 2 * math.pi))
    return out


def clipped(x: np.ndarray, drive: float = 1.2) -> np.ndarray:
    return np.tanh(x * drive) / np.tanh(drive)


# ----------------------------------------------------------------- sounds
def car_horn() -> np.ndarray:
    duration = 0.72
    t = timeline(duration)
    # Two slightly detuned fundamentals, classic older-truck interval.
    f1 = 370.0 * (1.0 + 0.004 * np.sin(2 * math.pi * 5.1 * t))
    f2 = 466.0 * (1.0 + 0.003 * np.sin(2 * math.pi * 4.7 * t + 0.7))
    p1 = 2 * math.pi * np.cumsum(f1) / SR
    p2 = 2 * math.pi * np.cumsum(f2) / SR
    x = np.zeros_like(t)
    for h in range(1, 10):
        amp = 1.0 / (h ** 1.35)
        x += amp * np.sin(p1 * h + 0.3 * h)
    for h in range(1, 7):
        amp = 0.62 / (h ** 1.5)
        x += amp * np.sin(p2 * h + 0.1 * h)
    x = clipped(x * 0.33, 1.5)
    x = lowpass(x, 2800)
    # Air / reed noise.
    x += 0.035 * bandpass(noise(duration), 900, 2400) * smooth_env(len(t), 0.02, 0.12)
    x *= smooth_env(len(t), 0.012, 0.16)
    x *= 1.0 + 0.06 * np.sin(2 * math.pi * 7.3 * t)
    return x


def gear_shift() -> np.ndarray:
    duration = 0.42
    t = timeline(duration)
    out = np.zeros_like(t)

    def add(at: float, sig: np.ndarray, gain: float = 1.0):
        i = int(at * SR)
        j = min(len(out), i + len(sig))
        if i < len(out):
            out[i:j] += gain * sig[: j - i]

    # Clutch / lever click.
    n = int(0.045 * SR)
    click = highpass(rng.standard_normal(n), 2500) * np.exp(-np.linspace(0, 7, n))
    add(0.0, click, 0.5)

    # Low mechanical clunk.
    clunk = glide_sine(0.16, 120, 54, harmonics=((1, 1.0), (2, 0.32), (3, 0.12)))
    clunk *= np.exp(-np.linspace(0, 8, len(clunk)))
    add(0.035, clunk, 0.55)

    # Gear-tooth tick.
    n2 = int(0.09 * SR)
    tick = bandpass(rng.standard_normal(n2), 1300, 3400) * np.exp(-np.linspace(0, 9, n2))
    add(0.075, tick, 0.25)

    # Second, softer detent.
    n3 = int(0.07 * SR)
    detent = bandpass(rng.standard_normal(n3), 700, 1800) * np.exp(-np.linspace(0, 10, n3))
    add(0.17, detent, 0.2)
    add(0.17, glide_sine(0.09, 190, 110) * np.exp(-np.linspace(0, 9, int(0.09 * SR))), 0.16)
    return out


def brake_squeal() -> np.ndarray:
    duration = 0.95
    t = timeline(duration)
    # Wobbling high resonance plus a little noise.
    f = (2320.0 + 260.0 * np.sin(2 * math.pi * 6.2 * t)
         + 95.0 * np.sin(2 * math.pi * 17.3 * t + 1.1))
    f *= np.linspace(1.06, 0.93, len(t))
    phase = 2 * math.pi * np.cumsum(f) / SR
    x = np.sin(phase) + 0.42 * np.sin(phase * 1.51 + 0.4) + 0.18 * np.sin(phase * 2.03)
    x += 0.22 * bandpass(noise(duration), 1800, 4200, order=2)
    env = smooth_env(len(t), 0.05, 0.3)
    env *= 0.72 + 0.28 * np.sin(2 * math.pi * 8.7 * t) ** 2
    x *= env
    x = highpass(x, 900)
    return x


def thunder_far() -> np.ndarray:
    duration = 4.6
    t = timeline(duration)
    brown = np.cumsum(rng.standard_normal(len(t)))
    brown = highpass(brown, 18)
    brown = lowpass(brown, 105, order=3)
    brown /= max(1e-9, np.max(np.abs(brown)))

    # Slow, distant swell with a second, later rumble.
    env = np.exp(-np.linspace(0, 2.3, len(t))) * smooth_env(len(t), 0.7, 1.6)
    env += 0.6 * np.exp(-np.linspace(0, 4.0, len(t))) * smooth_env(len(t), 1.9, 1.8)
    x = brown * env

    # Sub-bass pressure and a little upper-band grit.
    sub = glide_sine(duration, 36, 29, harmonics=((1, 1.0), (2, 0.18)))
    sub *= np.exp(-np.linspace(0, 2.0, len(t))) * smooth_env(len(t), 0.9, 1.5)
    x += 0.5 * sub
    x += 0.14 * bandpass(noise(duration), 120, 520) * np.exp(-np.linspace(0, 2.6, len(t))) * smooth_env(len(t), 0.4, 2.0)
    x = lowpass(x, 700)
    return x


def owl_night() -> np.ndarray:
    duration = 1.75
    t = timeline(duration)
    out = np.zeros_like(t)

    def hoot(at: float, dur: float, f0: float, f1: float, gain: float):
        i = int(at * SR)
        n = int(dur * SR)
        tt = np.arange(n) / SR
        f = f0 * (f1 / f0) ** (tt / dur)
        f *= 1.0 + 0.018 * np.sin(2 * math.pi * 5.0 * tt)
        ph = 2 * math.pi * np.cumsum(f) / SR
        tone = np.sin(ph) + 0.22 * np.sin(2 * ph) + 0.08 * np.sin(3 * ph)
        breath = bandpass(rng.standard_normal(n), 380, 1100) * 0.05
        e = smooth_env(n, 0.11, dur * 0.55)
        j = min(len(out), i + n)
        out[i:j] += gain * (tone * e + breath * e)[: j - i]

    hoot(0.06, 0.46, 405, 352, 1.0)
    hoot(0.76, 0.62, 388, 322, 0.82)
    # Very quiet night air.
    out += 0.012 * lowpass(noise(duration), 600)
    return out


def cricket_voice(duration: float, freq: float, period: float, phase: float, gain: float) -> np.ndarray:
    n = int(duration * SR)
    out = np.zeros(n)
    t0 = phase
    while t0 < duration - 0.16:
        for k in range(3):
            at = t0 + k * 0.023
            length = 0.011 + 0.002 * rng.random()
            i = int(at * SR)
            m = int(length * SR)
            if i + m >= n:
                break
            tt = np.arange(m) / SR
            pulse = np.sin(2 * math.pi * freq * tt)
            pulse += 0.22 * np.sin(2 * math.pi * freq * 2.01 * tt)
            e = np.sin(np.linspace(0, math.pi, m)) ** 2
            out[i:i + m] += gain * pulse * e
        t0 += period * (0.88 + 0.24 * rng.random())
    return out


def crickets_loop() -> np.ndarray:
    duration = 6.4
    t = timeline(duration)
    x = np.zeros(len(t))
    # A handful of individuals at slightly different pitches and rates.
    voices = [
        (4380, 0.52, 0.10, 0.55),
        (4760, 0.63, 1.17, 0.42),
        (5150, 0.41, 2.41, 0.33),
        (4020, 0.71, 3.53, 0.25),
        (5520, 0.58, 4.62, 0.18),
    ]
    for freq, period, phase, gain in voices:
        x += cricket_voice(duration, freq, period, phase, gain)
    # A faint warm hiss between chirps.
    x += 0.012 * bandpass(noise(duration), 2500, 7000)
    x = make_seamless(x, fade_s=0.3)
    return x


def crow_call() -> np.ndarray:
    duration = 1.35
    t = timeline(duration)
    out = np.zeros_like(t)

    def caw(at: float, dur: float, f0: float, f1: float, gain: float):
        n = int(dur * SR)
        tt = np.arange(n) / SR
        f = f0 * (f1 / f0) ** (tt / dur)
        f *= 1.0 + 0.08 * np.sin(2 * math.pi * 21 * tt)
        ph = 2 * math.pi * np.cumsum(f) / SR
        # Harsh glottal source with a formant-ish bandpass.
        src = np.zeros(n)
        for h in range(1, 12):
            src += (1.0 / h) * np.sin(ph * h + 0.17 * h)
        src += 0.55 * rng.standard_normal(n)
        src = bandpass(src, 480, 2600, order=2)
        src += 0.35 * bandpass(src, 900, 1800, order=2)
        e = smooth_env(n, 0.025, dur * 0.45)
        e *= 0.7 + 0.3 * np.sin(2 * math.pi * 34 * tt) ** 2
        i = int(at * SR)
        j = min(len(out), i + n)
        out[i:j] += gain * (src * e)[: j - i]

    caw(0.05, 0.3, 560, 350, 1.0)
    caw(0.48, 0.22, 590, 380, 0.72)
    caw(0.84, 0.36, 540, 320, 0.9)
    out += 0.02 * bandpass(noise(duration), 300, 2000) * smooth_env(len(t), 0.05, 0.3)
    return out


def wind_gust() -> np.ndarray:
    duration = 3.1
    t = timeline(duration)
    base = noise(duration)
    # Two bands give the gust a body and a whistle.
    low = lowpass(base, 520, order=2)
    body = lowpass(base, 180, order=3)
    whistle = bandpass(base, 750, 1600, order=2)
    f = 520 + 420 * np.sin(math.pi * np.clip(t / duration, 0, 1)) ** 1.4
    # Slowly sweeping resonant whistle via amplitude weighting is enough here.
    x = 0.7 * low + 0.45 * body + 0.28 * whistle * (0.4 + 0.6 * np.sin(math.pi * t / duration))
    env = smooth_env(len(t), 0.65, 1.05)
    env *= 0.55 + 0.45 * np.sin(math.pi * np.clip(t / duration, 0, 1)) ** 2
    x *= env
    x += 0.08 * lowpass(noise(duration), 90) * env
    x = lowpass(x, 2400)
    return x


def door_creak() -> np.ndarray:
    duration = 1.55
    t = timeline(duration)
    # Stick-slip hinge: irregular amplitude and a wandering resonance.
    rate = 7.5 + 2.5 * np.sin(2 * math.pi * 0.7 * t)
    stick = 0.55 + 0.45 * np.sign(np.sin(2 * math.pi * np.cumsum(rate) / SR))
    stick = lowpass(stick, 22)
    f0 = 210 * (1.0 + 0.18 * np.sin(2 * math.pi * 1.1 * t) + 0.06 * np.sin(2 * math.pi * 7.3 * t))
    ph = 2 * math.pi * np.cumsum(f0) / SR
    saw = np.zeros_like(t)
    for h in range(1, 14):
        saw += np.sin(ph * h) / h
    saw = bandpass(saw, 220, 2200, order=2)
    grain = bandpass(noise(duration), 900, 3200) * (0.25 + 0.75 * np.maximum(0, stick))
    x = 0.6 * saw * (0.35 + 0.65 * np.maximum(0, stick)) + 0.15 * grain
    x *= smooth_env(len(t), 0.09, 0.5)
    x *= 0.8 + 0.2 * np.sin(2 * math.pi * 3.7 * t) ** 2
    return x


def metal_creak() -> np.ndarray:
    duration = 1.2
    t = timeline(duration)
    out = np.zeros_like(t)
    # A handful of inharmonic resonances excited by a short noise burst.
    modes = [(287, 0.9, 2.3), (731, 0.6, 2.9), (1247, 0.4, 3.4), (2183, 0.22, 4.1)]
    for freq, amp, decay in modes:
        f = freq * (1.0 + 0.01 * np.sin(2 * math.pi * 1.7 * t + freq))
        ph = 2 * math.pi * np.cumsum(f) / SR
        out += amp * np.sin(ph) * np.exp(-np.linspace(0, decay, len(t)))
    # The initial scrape.
    n = int(0.18 * SR)
    scrape = bandpass(rng.standard_normal(n), 1200, 5200) * np.exp(-np.linspace(0, 6, n))
    out[:n] += 0.7 * scrape
    # A little low groan.
    out += 0.35 * glide_sine(duration, 96, 71, harmonics=((1, 1.0), (2, 0.25))) * np.exp(-np.linspace(0, 2.4, len(t)))
    out *= smooth_env(len(t), 0.01, 0.25)
    return out


def radio_tune_short() -> np.ndarray:
    duration = 0.72
    t = timeline(duration)
    static = rng.standard_normal(len(t))
    # Sweep the bandpass centre: 700 -> 3200 -> 1100 Hz.
    centre = np.where(t < 0.28,
                      700 + (3200 - 700) * (t / 0.28),
                      3200 + (1100 - 3200) * ((t - 0.28) / (duration - 0.28)))
    # Time-varying filter implemented in short overlapped blocks.
    out = np.zeros_like(t)
    block = 1024
    for i in range(0, len(t), block):
        j = min(len(t), i + block)
        c = float(centre[min(i + block // 2, len(t) - 1)])
        lo = max(120.0, c * 0.55)
        hi = min(8000.0, c * 1.7)
        piece = bandpass(static[i:j], lo, hi, order=1)
        out[i:j] = piece
    # Heterodyne whistle and a couple of station blips.
    whistle = glide_sine(duration, 1650, 980, vibrato=(9.0, 0.012))
    out += 0.13 * whistle
    for at, f in ((0.18, 520), (0.43, 810)):
        n = int(0.05 * SR)
        i = int(at * SR)
        blip = np.sin(2 * math.pi * f * np.arange(n) / SR) * np.exp(-np.linspace(0, 9, n))
        out[i:i + n] += 0.12 * blip
    out *= smooth_env(len(t), 0.008, 0.09)
    return out


def gravel_scuff() -> np.ndarray:
    duration = 0.42
    t = timeline(duration)
    n = len(t)
    # Several tiny grit impacts.
    out = np.zeros(n)
    for _ in range(16):
        at = rng.uniform(0, duration - 0.045)
        length = int(rng.uniform(0.008, 0.035) * SR)
        i = int(at * SR)
        grain = rng.standard_normal(length) * np.exp(-np.linspace(0, 7, length))
        grain = bandpass(grain, 900, 4600, order=2)
        out[i:i + length] += grain * rng.uniform(0.3, 1.0)
    # A soft scrape underneath.
    scrape = bandpass(rng.standard_normal(n), 700, 3200, order=2)
    scrape *= 0.55 + 0.45 * np.sin(2 * math.pi * 6.5 * t) ** 2
    out += 0.5 * scrape
    out *= smooth_env(n, 0.008, 0.12)
    return out


SOUNDS = {
    "car_horn": car_horn,
    "gear_shift": gear_shift,
    "brake_squeal": brake_squeal,
    "thunder_far": thunder_far,
    "owl_night": owl_night,
    "crickets_loop": crickets_loop,
    "crow_call": crow_call,
    "wind_gust": wind_gust,
    "door_creak": door_creak,
    "metal_creak": metal_creak,
    "radio_tune_short": radio_tune_short,
    "gravel_scuff": gravel_scuff,
}


def main() -> None:
    print(f"Writing SFX to {OUT_DIR}")
    for name, fn in SOUNDS.items():
        x = fn()
        # Long/ambient pieces sit a touch lower so they layer under the mix.
        peak = 0.82 if name in {"thunder_far", "wind_gust", "crickets_loop"} else 0.9
        if name in {"crickets_loop"}:
            write_wav(name, x, peak=peak, fade=None)
        else:
            write_wav(name, x, peak=peak)
    print("Done.")


if __name__ == "__main__":
    main()
