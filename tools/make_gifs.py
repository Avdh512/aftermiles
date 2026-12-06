#!/usr/bin/env python3
"""Cut short gameplay GIFs from the playthrough video.

Edit release/gif-clips.json, then:
    python tools/make_gifs.py
"""
from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
VIDEO = ROOT / "release" / "AFTERMILES-playthrough.mp4"
CLIPS = ROOT / "release" / "gif-clips.json"
OUT = ROOT / "assets" / "gifs"

DEFAULTS = [
    {"name": "aftermiles-drive", "start": 0, "duration": 7},
]


def main() -> None:
    if not VIDEO.exists():
        sys.exit(f"missing {VIDEO}")
    OUT.mkdir(parents=True, exist_ok=True)
    clips = json.loads(CLIPS.read_text(encoding="utf-8")) if CLIPS.exists() else DEFAULTS
    for clip in clips:
        name = clip["name"]
        start = float(clip["start"])
        dur = float(clip.get("duration", 7))
        width = int(clip.get("width", 760))
        fps = int(clip.get("fps", 12))
        out = OUT / f"{name}.gif"
        vf = (
            f"fps={fps},scale={width}:-1:flags=lanczos,split[s0][s1];"
            "[s0]palettegen=max_colors=160:stats_mode=diff[p];"
            "[s1][p]paletteuse=dither=bayer:bayer_scale=3"
        )
        print(f"{name}: {start}s +{dur}s -> {out.name}")
        subprocess.run([
            "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
            "-ss", str(start), "-t", str(dur), "-i", str(VIDEO),
            "-vf", vf, "-loop", "0", str(out),
        ], check=True)
        print(f"  {out.stat().st_size / 1_048_576:.1f} MB")


if __name__ == "__main__":
    main()
