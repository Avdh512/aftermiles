from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
src = ROOT / "assets-src" / "textures-1k"
dst = ROOT / "public" / "assets" / "textures" / "256"
dst.mkdir(parents=True, exist_ok=True)
n = 0
for path in sorted(src.glob("*.jpg")):
    if not ("nor_gl" in path.name or "rough" in path.name):
        continue
    if not (ROOT / "public" / "assets" / "textures" / "512" / path.name).exists():
        continue
    img = Image.open(path).convert("RGB").resize((256, 256), Image.LANCZOS)
    quality = 88 if "nor_gl" in path.name else 82
    img.save(dst / path.name, "JPEG", quality=quality, optimize=True, progressive=True)
    n += 1
print(n, "files ->", dst)
