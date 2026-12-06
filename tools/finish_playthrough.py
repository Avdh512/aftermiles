#!/usr/bin/env python3
"""Mux the recorded playthrough with the original soundtrack bed."""
from __future__ import annotations

import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SILENT = ROOT / "release" / "aftermiles-playthrough-silent.mp4"
BED = ROOT / "release" / "ost-bed.m4a"
FINAL = ROOT / "release" / "AFTERMILES-playthrough.mp4"

if not SILENT.exists():
    sys.exit(f"missing {SILENT}")
if not BED.exists():
    sys.exit(f"missing {BED}")

cmd = [
    "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
    "-i", str(SILENT),
    "-stream_loop", "-1", "-i", str(BED),
    "-filter_complex", "[1:a]volume=0.55,afade=t=in:st=0:d=2[a]",
    "-map", "0:v", "-map", "[a]",
    "-shortest",
    "-c:v", "copy",
    "-c:a", "aac", "-b:a", "192k",
    "-movflags", "+faststart",
    str(FINAL),
]
print("mixing soundtrack…")
subprocess.run(cmd, check=True)
print("wrote", FINAL, f"{FINAL.stat().st_size / 1_048_576:.1f} MB")
