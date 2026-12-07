#!/usr/bin/env python3
"""Create 512px GPU-friendly copies of the PBR texture maps."""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "assets-src" / "textures-1k"
OUT = SRC / "512"
OUT.mkdir(parents=True, exist_ok=True)

count = 0
for path in sorted(SRC.glob("*.jpg")):
    img = Image.open(path).convert("RGB")
    if img.width > 512 or img.height > 512:
        img = img.resize((512, 512), Image.LANCZOS)
    quality = 90 if "nor_gl" in path.name else 84
    dst = OUT / path.name
    img.save(dst, "JPEG", quality=quality, optimize=True, progressive=True)
    count += 1
    print(f"{path.name}: {path.stat().st_size // 1024}K -> {dst.stat().st_size // 1024}K")

print(f"{count} textures -> {OUT}")
