#!/usr/bin/env python3
"""
AFTERMILES original soundtrack generator.
All audio is synthesized from scratch (no samples, no Spotify content).
Outputs 10 ambient tracks + 10 SFX + a cover + a downloadable zip.
Licence: CC0 / original works generated for this project.
"""
from __future__ import annotations
import json, math, os, random, shutil, subprocess, zipfile
from pathlib import Path
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 44100
ROOT = Path(__file__).resolve().parents[1]
MUSIC = ROOT / "public" / "audio" / "music"
SFX = ROOT / "public" / "audio" / "sfx"
DOWNLOAD = ROOT / "public" / "downloads"
TMP = ROOT / "assets-src" / "soundtrack-wav"
for p in (MUSIC, SFX, DOWNLOAD, TMP):
    p.mkdir(parents=True, exist_ok=True)

rng = np.random.default_rng(2027)


def midi(n: float) -> float:
    return 440.0 * 2 ** ((n - 69) / 12.0)


def env_ad(n: int, attack: float, decay: float, curve: float = 1.0) -> np.ndarray:
    t = np.arange(n) / SR
    a = np.clip(t / max(attack, 1e-4), 0, 1)
    d = np.exp(-np.maximum(0, t - attack) * decay) * curve
    return a * d


def lowpass(x: np.ndarray, cutoff: float, order=2) -> np.ndarray:
    sos = signal.butter(order, min(cutoff, SR * 0.45) / (SR / 2), btype="low", output="sos")
    return signal.sosfilt(sos, x)


def highpass(x: np.ndarray, cutoff: float, order=2) -> np.ndarray:
    sos = signal.butter(order, max(20, min(cutoff, SR * 0.45)) / (SR / 2), btype="high", output="sos")
    return signal.sosfilt(sos, x)


def bandpass(x: np.ndarray, lo: float, hi: float) -> np.ndarray:
    sos = signal.butter(2, [max(20, lo) / (SR / 2), min(hi, SR * 0.45) / (SR / 2)], btype="band", output="sos")
    return signal.sosfilt(sos, x)


def pad_note(freq: float, dur: float, amp: float, detune: float = 0.004, attack=2.2, release=2.2) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n) / SR
    out = np.zeros(n)
    for k in range(1, 5):
        if freq * k > 9000:
            break
        for d in (-detune, 0.0, detune):
            phase = rng.random() * math.tau
            out += np.sin(math.tau * freq * k * (1 + d) * t + phase) * (1.0 / (k ** 1.6))
    a = np.clip(t / attack, 0, 1)
    r = np.clip((dur - t) / release, 0, 1)
    out *= a * r
    return out * amp / 2.6


def piano_note(freq: float, dur: float, amp: float = 0.2) -> np.ndarray:
    n = int(min(dur, 8.0) * SR)
    t = np.arange(n) / SR
    out = (
        np.sin(math.tau * freq * t) * 1.0 +
        np.sin(math.tau * freq * 2.003 * t) * 0.32 +
        np.sin(math.tau * freq * 3.007 * t) * 0.13 +
        np.sin(math.tau * freq * 4.01 * t) * 0.06
    )
    envelope = np.exp(-t * 1.4) * (1 - np.exp(-t * 120)) * amp
    return out * envelope


def bell_note(freq: float, dur: float, amp: float = 0.15) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n) / SR
    out = np.sin(math.tau * freq * t) * 0.8 + np.sin(math.tau * freq * 2.76 * t) * 0.18 + np.sin(math.tau * freq * 5.4 * t) * 0.06
    return out * np.exp(-t * 1.9) * amp


def add(buf: np.ndarray, x: np.ndarray, at: float, pan: float = 0.0) -> None:
    i = int(at * SR)
    if i >= len(buf):
        return
    j = min(len(buf), i + len(x))
    l = math.sqrt(max(0, 0.5 - pan * 0.5))
    r = math.sqrt(max(0, 0.5 + pan * 0.5))
    if buf.ndim == 1:
        buf[i:j] += x[: j - i]
    else:
        buf[i:j, 0] += x[: j - i] * l
        buf[i:j, 1] += x[: j - i] * r


def make_noise(dur: float, kind: str) -> np.ndarray:
    n = int(dur * SR)
    white = rng.normal(0, 1, n)
    if kind == "rain":
        x = bandpass(white, 900, 7000) * 0.22
    elif kind == "wind":
        x = lowpass(white, 320, 2) * 0.35
    elif kind == "crackle":
        x = lowpass(white, 1600, 2) * 0.18
        mask = rng.random(n) < 0.00045
        impulses = (rng.random(n) * 2 - 1) * mask.astype(float)
        x += impulses * 0.7
    elif kind == "metal":
        x = bandpass(white, 200, 1800) * 0.10
    else:
        x = white * 0.05
    return x


def reverb(sig: np.ndarray, seconds: float = 2.4, mix: float = 0.24) -> np.ndarray:
    n = int(seconds * SR)
    t = np.arange(n) / SR
    impulse = rng.normal(0, 1, (n, 2)) * np.exp(-t[:, None] * 2.2)
    impulse[: int(0.02 * SR)] *= np.linspace(0, 1, int(0.02 * SR))[:, None]
    dry = sig
    wet = np.stack([signal.fftconvolve(sig[:, c], impulse[:, c])[: len(sig)] for c in range(2)], axis=1)
    return dry * (1 - mix) + wet * mix


def stereo_width(x: np.ndarray, amount: float = 0.16) -> np.ndarray:
    delay = int(0.008 * SR)
    out = x.copy()
    out[delay:, 0] += x[:-delay, 1] * amount
    out[delay:, 1] += x[:-delay, 0] * amount
    return out


def normalize(x: np.ndarray, peak: float = 0.84) -> np.ndarray:
    m = np.max(np.abs(x)) or 1
    return x / m * peak


def build_track(spec: dict) -> np.ndarray:
    duration = spec["duration"]
    n = int(duration * SR)
    buf = np.zeros((n, 2))
    bpm = spec["bpm"]
    beat = 60.0 / bpm
    bar = beat * 4
    root = spec["root"]
    progressions = spec["progression"]
    scale = spec["scale"]
    seed = spec.get("seed", 1)
    local = random.Random(seed)

    # slow pad bed
    for bar_index in range(int(duration / bar) + 2):
        chord = progressions[bar_index % len(progressions)]
        at = bar_index * bar
        ca = spec.get("pad", 0.16)
        for iv in chord["notes"]:
            f = midi(root + iv)
            add(buf, pad_note(f, bar * 1.65, ca, detune=0.0032), at, pan=-0.22)
            add(buf, pad_note(f * 2, bar * 1.45, ca * 0.35, detune=0.002), at + 0.05, pan=0.24)
        add(buf, pad_note(midi(root - 12 + chord["bass"]), bar * 1.9, ca * 0.9, detune=0.002, attack=1.2, release=2.4), at, pan=0)

    # sparse melody
    melody = spec.get("melody", [])
    for (bar_i, beat_i, offset, length, amp) in melody:
        if bar_i * bar + beat_i * beat >= duration:
            continue
        f = midi(root + 12 + offset)
        note = piano_note(f, length, amp) if spec.get("voice", "piano") == "piano" else bell_note(f, length, amp)
        add(buf, note, bar_i * bar + beat_i * beat, pan=local.uniform(-0.35, 0.35))
        if spec.get("double", False):
            add(buf, note * 0.5, bar_i * bar + beat_i * beat + beat * 1.5, pan=local.uniform(-0.5, 0.5))

    # ambient texture
    texture = spec.get("texture")
    if texture:
        noise = make_noise(duration, texture)
        if texture == "rain":
            noise = np.repeat(noise[:, None], 2, axis=1) * np.array([0.9, 1.0])
        else:
            noise = np.repeat(noise[:, None], 2, axis=1)
            noise[:, 1] *= 0.92
        if texture == "crackle":
            noise = lowpass(noise, 2000)
        buf += noise

    # optional slow swell
    if spec.get("swell", 0):
        t = np.arange(n) / SR
        buf *= (1 + spec["swell"] * np.sin(t * 0.15))[:, None]

    # fade edges
    fade = int(4 * SR)
    buf[:fade] *= np.linspace(0, 1, fade)[:, None]
    buf[-fade:] *= np.linspace(1, 0, fade)[:, None]

    buf = stereo_width(buf, 0.22)
    if spec.get("reverb", 0.24) > 0:
        buf = reverb(buf, 2.6, spec["reverb"])
    buf = normalize(buf, 0.82)
    return buf


TRACKS = [
  dict(slug="01_the_road_north", title="The Road North", duration=72, bpm=62, root=57,
       progression=[dict(notes=[0,3,7], bass=0), dict(notes=[-4,0,5], bass=-4), dict(notes=[3,7,10], bass=3), dict(notes=[-2,2,5], bass=-2)],
       scale=[0,2,3,5,7,8,10], seed=1, texture="wind", pad=0.15, reverb=0.3,
       melody=[(1,0,0,4,0.13),(1,2.5,4,2,0.1),(2,1.5,7,3,0.12),(3,0,5,2.4,0.08),(4,2,3,4,0.1),(5,1,7,3,0.11),(6,2.5,10,3,0.08)]),
  dict(slug="02_harlow_empty", title="Harlow, Empty", duration=66, bpm=54, root=50,
       progression=[dict(notes=[0,3,7], bass=0), dict(notes=[-2,2,5], bass=-2), dict(notes=[-4,0,3], bass=-4), dict(notes=[-5,-2,2], bass=-5)],
       scale=[0,2,3,5,7,8,10], seed=2, texture="wind", pad=0.18, reverb=0.36,
       melody=[(1,0,3,5,0.1),(1,3,7,3,0.09),(2,2,0,4,0.1),(3,1,5,4,0.08),(4,2.5,3,4,0.09),(5,0,7,3,0.1)]),
  dict(slug="03_harlow_garage", title="The Garage at Dusk", duration=60, bpm=70, root=52,
       progression=[dict(notes=[0,3,7], bass=0), dict(notes=[-3,0,4], bass=-3), dict(notes=[-5,-1,3], bass=-5), dict(notes=[-2,2,5], bass=-2)],
       scale=[0,2,3,5,7,8,10], seed=3, texture="metal", pad=0.13, reverb=0.18,
       melody=[(0,0,0,3,0.11),(1,2,3,2,0.08),(2,1,7,2,0.09),(3,0,5,3,0.1),(4,2.5,3,2,0.07),(5,1.5,10,2,0.06)]),
  dict(slug="04_milos_face", title="MILO's Little Face", duration=55, bpm=78, root=60,
       progression=[dict(notes=[0,4,7], bass=0), dict(notes=[-3,0,4], bass=-3), dict(notes=[-5,-1,2], bass=-5), dict(notes=[-2,2,5], bass=-2)],
       scale=[0,2,4,5,7,9,11], seed=4, texture=None, pad=0.10, voice="bell", reverb=0.4,
       melody=[(0,0,7,2,0.14),(0,2,4,2,0.11),(1,1,9,2,0.12),(1,3,7,2,0.1),(2,0,4,3,0.12),(2,2,7,1.6,0.1),(3,1,11,2.5,0.11),(4,0,7,3,0.1),(5,2,9,4,0.1)]),
  dict(slug="05_last_good_summer", title="Last Good Summer", duration=70, bpm=66, root=55,
       progression=[dict(notes=[0,4,7], bass=0), dict(notes=[-3,0,4], bass=-3), dict(notes=[-5,-1,2], bass=-5), dict(notes=[-2,2,5], bass=-2)],
       scale=[0,2,4,5,7,9,11], seed=5, texture="wind", pad=0.16, reverb=0.34,
       melody=[(0,0,4,5,0.12),(1,2,7,3,0.1),(2,0,9,4,0.1),(3,1,7,4,0.11),(4,2,4,3,0.09),(5,0,2,5,0.12),(6,2.5,7,4,0.1)]),
  dict(slug="06_rain_on_the_roof", title="Rain on the Roof", duration=82, bpm=48, root=45,
       progression=[dict(notes=[0,3,7], bass=0), dict(notes=[-4,0,3], bass=-4), dict(notes=[-2,2,5], bass=-2), dict(notes=[-5,-1,3], bass=-5)],
       scale=[0,2,3,5,7,8,10], seed=6, texture="rain", pad=0.12, reverb=0.2,
       melody=[(2,0,7,4,0.07),(4,2,3,4,0.06),(6,1,10,4,0.06),(8,2,7,4,0.07)]),
  dict(slug="07_toll_road", title="Toll Road", duration=64, bpm=72, root=50,
       progression=[dict(notes=[0,3,7], bass=0), dict(notes=[1,4,8], bass=1), dict(notes=[-2,2,5], bass=-2), dict(notes=[0,3,6], bass=0)],
       scale=[0,2,3,5,7,8,11], seed=7, texture="metal", pad=0.17, reverb=0.22,
       melody=[(0,0,0,2,0.09),(1,2,3,2,0.08),(2,1,7,2,0.09),(3,0,8,3,0.08),(4,2.5,3,2,0.08),(5,1,6,2,0.07),(6,0,0,4,0.09)]),
  dict(slug="08_something_we_carry", title="Something We Carry", duration=74, bpm=58, root=53,
       progression=[dict(notes=[0,4,7], bass=0), dict(notes=[-4,0,3], bass=-4), dict(notes=[-2,2,5], bass=-2), dict(notes=[-5,-1,4], bass=-5)],
       scale=[0,2,4,5,7,9,11], seed=8, texture=None, pad=0.14, reverb=0.4,
       melody=[(1,0,4,5,0.13),(2,2,7,4,0.11),(3,0,9,4,0.1),(4,1.5,7,4,0.11),(5,2,4,6,0.12),(6,0,2,4,0.1),(7,2.5,9,4,0.1)]),
  dict(slug="09_night_drive", title="Night Drive", duration=70, bpm=60, root=48,
       progression=[dict(notes=[0,3,7], bass=0), dict(notes=[1,5,8], bass=1), dict(notes=[-2,2,5], bass=-2), dict(notes=[-4,-1,3], bass=-4)],
       scale=[0,2,3,5,7,8,10], seed=9, texture="wind", pad=0.19, reverb=0.26, double=True,
       melody=[(1,0,3,4,0.08),(2,2,7,3,0.07),(3,0,5,4,0.08),(4,1,10,3,0.07),(5,2.5,3,3,0.08),(6,0,7,4,0.08)]),
  dict(slug="10_eden_maybe", title="Eden, Maybe", duration=76, bpm=64, root=52,
       progression=[dict(notes=[0,4,7], bass=0), dict(notes=[2,6,9], bass=2), dict(notes=[-3,0,4], bass=-3), dict(notes=[-5,-1,2], bass=-5)],
       scale=[0,2,4,5,7,9,11], seed=10, texture="wind", pad=0.18, reverb=0.38, swell=0.1,
       melody=[(0,0,4,4,0.1),(1,2,7,3,0.09),(2,1,9,4,0.1),(3,0,11,4,0.09),(4,2,7,4,0.1),(5,1,4,5,0.11),(6,2.5,9,4,0.1)]),
]

TRACKLIST = []


def write_track(spec):
    mp3_path = MUSIC / f"{spec['slug']}.mp3"
    if mp3_path.exists() and mp3_path.stat().st_size > 10000:
        TRACKLIST.append({
            "index": len(TRACKLIST) + 1,
            "title": spec["title"],
            "file": mp3_path.name,
            "duration": spec["duration"],
            "mood": spec.get("mood", ""),
            "bytes": mp3_path.stat().st_size,
        })
        print("reusing", spec["title"])
        return
    print("building", spec["title"], "...")
    audio = build_track(spec)
    wav_path = TMP / f"{spec['slug']}.wav"
    wavfile.write(wav_path, SR, (audio * 32767).astype(np.int16))
    try:
        subprocess.run(
            ["ffmpeg", "-y", "-loglevel", "error", "-i", str(wav_path), "-codec:a", "libmp3lame", "-b:a", "192k",
             "-metadata", f"title={spec['title']}", "-metadata", "artist=AFTERMILES", "-metadata", "album=The Road North",
             str(mp3_path)], check=True, timeout=120)
        final = mp3_path.name
        size = mp3_path.stat().st_size
    except Exception as exc:
        print("mp3 failed, keeping wav", exc)
        wav_out = MUSIC / f"{spec['slug']}.wav"
        shutil.copy2(wav_path, wav_out)
        final = wav_out.name
        size = wav_out.stat().st_size
    TRACKLIST.append({
        "index": len(TRACKLIST) + 1,
        "title": spec["title"],
        "file": final,
        "duration": spec["duration"],
        "mood": spec.get("mood", ""),
        "bytes": size,
    })


def write_sfx():
    sfx_specs = {
        "footstep_grass.wav": ("grass", 0.24),
        "footstep_asphalt.wav": ("asphalt", 0.22),
        "pickup_metal.wav": ("metal", 0.45),
        "paper.wav": ("paper", 0.32),
        "radio_static_loop.wav": ("radio", 3.0),
        "campfire_loop.wav": ("fire", 4.0),
        "wind_loop.wav": ("windloop", 4.0),
        "rain_loop.wav": ("rainloop", 3.5),
        "engine_idle_loop.wav": ("engine", 2.2),
        "milo_beep.wav": ("beep", 0.35),
    }
    for name, (kind, dur) in sfx_specs.items():
        n = int(dur * SR)
        t = np.arange(n) / SR
        if kind == "grass":
            x = lowpass(rng.normal(0, 1, n), 700) * np.exp(-t * 22) * 0.35
        elif kind == "asphalt":
            x = bandpass(rng.normal(0, 1, n), 900, 2600) * np.exp(-t * 24) * 0.4
        elif kind == "metal":
            x = (np.sin(math.tau * 330 * t) * 0.35 + rng.normal(0, 1, n) * 0.2) * np.exp(-t * 8)
        elif kind == "paper":
            x = highpass(rng.normal(0, 1, n), 1400) * (np.sin(t * 55) ** 2) * 0.2
        elif kind == "radio":
            x = bandpass(rng.normal(0, 1, n), 600, 4600) * 0.12
            x *= 0.7 + 0.3 * np.sin(t * 3.2)
        elif kind == "fire":
            x = lowpass(rng.normal(0, 1, n), 1400) * 0.10
            mask = rng.random(n) < 0.00045
            x += (rng.random(n) * 2 - 1) * mask * 0.45
        elif kind == "windloop":
            x = lowpass(rng.normal(0, 1, n), 280) * (0.2 + 0.1 * np.sin(t * 1.2)) * 0.8
        elif kind == "rainloop":
            x = bandpass(rng.normal(0, 1, n), 900, 7500) * 0.18
        elif kind == "engine":
            x = (np.sin(math.tau * 42 * t) * 0.22 + np.sin(math.tau * 21 * t) * 0.18 + rng.normal(0, 1, n) * 0.03)
            x *= 0.6 + 0.4 * np.sin(t * 4)
        else:
            x = np.sin(math.tau * 880 * t) * np.exp(-t * 7) * 0.3
        # loops get a short crossfade so they don't click
        fade = min(int(0.01 * SR), n // 4)
        if fade:
            x[:fade] *= np.linspace(0, 1, fade)
            x[-fade:] *= np.linspace(1, 0, fade)
        x = x / (np.max(np.abs(x)) or 1) * 0.7
        wavfile.write(SFX / name, SR, (x * 32767).astype(np.int16))
    return list(sfx_specs.keys())


def make_cover():
    try:
        from PIL import Image, ImageDraw, ImageFont, ImageFilter
    except Exception as exc:
        print("Pillow unavailable, skipping cover", exc)
        return None
    W = 1400
    img = Image.new("RGB", (W, W), "#0a0c09")
    d = ImageDraw.Draw(img)
    for i in range(500):
        a = rng.integers(0, 255)
        x = rng.integers(0, W); y = rng.integers(0, W)
        d.point((int(x), int(y)), fill=(int(a * .12), int(a * .14), int(a * .10)))
    # sun
    for r in range(440, 0, -2):
        alpha = int(18 * (1 - r / 440))
        d.ellipse((W / 2 - r, W * 0.46 - r, W / 2 + r, W * 0.46 + r), fill=(20 + alpha, 17 + alpha, 8 + alpha))
    try:
        title_font = ImageFont.truetype("georgia.ttf", 150)
        sub_font = ImageFont.truetype("consola.ttf", 27)
    except Exception:
        title_font = ImageFont.load_default()
        sub_font = ImageFont.load_default()
    text = "AFTERMILES"
    bb = d.textbbox((0, 0), text, font=title_font)
    d.text(((W - (bb[2] - bb[0])) / 2, W * 0.35), text, fill="#ded6c3", font=title_font)
    sub = "THE ROAD NORTH  ·  ORIGINAL SOUNDTRACK"
    bb2 = d.textbbox((0, 0), sub, font=sub_font)
    d.text(((W - (bb2[2] - bb2[0])) / 2, W * 0.53), sub, fill="#c9a227", font=sub_font)
    sub2 = "10 pieces for a long way home"
    bb3 = d.textbbox((0, 0), sub2, font=sub_font)
    d.text(((W - (bb3[2] - bb3[0])) / 2, W * 0.58), sub2, fill="#817b6e", font=sub_font)
    img = img.filter(ImageFilter.GaussianBlur(0.4))
    path = ROOT / "public" / "assets" / "soundtrack-cover.png"
    img.save(path)
    return path


def write_meta():
    (MUSIC / "tracklist.json").write_text(json.dumps(TRACKLIST, indent=2), encoding="utf-8")
    readme = f"""AFTERMILES — THE ROAD NORTH
Original soundtrack & SFX pack

10 original ambient / score pieces, synthesised for this project.
Everything here is original, generated from oscillators and noise. No samples,
no Spotify rips, no third-party recordings. Released CC0 with the project.

TRACKLIST
""" + "\n".join(f"{t['index']:02d}. {t['title']}  ({t['duration']}s, {t['file']})" for t in TRACKLIST) + """

SFX
- footstep_grass.wav
- footstep_asphalt.wav
- pickup_metal.wav
- paper.wav
- radio_static_loop.wav
- campfire_loop.wav
- wind_loop.wav
- rain_loop.wav
- engine_idle_loop.wav
- milo_beep.wav

Reference mood: the user linked a Spotify track as a reference. It is NOT
included here and must not be bundled without an appropriate licence from the
rights holder. These pieces are an original alternative.

Licence: CC0 1.0 (original generated works).
"""
    (ROOT / "assets-src" / "soundtrack-readme.txt").write_text(readme, encoding="utf-8")
    (ROOT / "public" / "downloads" / "README.txt").write_text(readme, encoding="utf-8")


def package():
    zip_path = DOWNLOAD / "aftermiles-soundtrack.zip"
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as z:
        z.write(ROOT / "assets-src" / "soundtrack-readme.txt", "README.txt")
        cover = ROOT / "public" / "assets" / "soundtrack-cover.png"
        if cover.exists():
            z.write(cover, "cover.png")
        z.write(MUSIC / "tracklist.json", "tracklist.json")
        for f in sorted(MUSIC.glob("*.mp3")) + sorted(MUSIC.glob("*.wav")):
            z.write(f, f"music/{f.name}")
        for f in sorted(SFX.glob("*.wav")):
            z.write(f, f"sfx/{f.name}")
    print("zip", zip_path, zip_path.stat().st_size)
    return zip_path


if __name__ == "__main__":
    for spec in TRACKS:
        write_track(spec)
    write_sfx()
    write_meta()
    make_cover()
    package()
    print("done")
