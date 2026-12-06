#!/usr/bin/env python3
"""Build the web game and package it as a downloadable zip.

Usage:
    python tools/package_game.py

Outputs:
    release/aftermiles-web.zip
    public/downloads/aftermiles-web.zip   (served by the soundtrack/menu links)
    dist/downloads/aftermiles-web.zip     (present in the built site)
"""
from __future__ import annotations

import shutil
import subprocess
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
RELEASE = ROOT / "release"
PUBLIC_DOWNLOADS = ROOT / "public" / "downloads"

SKIP_NAMES = {"aftermiles-web.zip"}
SKIP_DIRS = {"node_modules", ".git"}


def build() -> None:
    vite = ROOT / "node_modules" / "vite" / "bin" / "vite.js"
    if not vite.exists():
        sys.exit("Vite is not installed. Run `npm install` first.")
    print("building…")
    subprocess.run(["node", str(vite), "build"], cwd=ROOT, check=True)


def zip_dir(source: Path, target: Path, extra: list[tuple[Path, str]] | None = None) -> None:
    target.parent.mkdir(parents=True, exist_ok=True)
    if target.exists():
        target.unlink()
    with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for path in source.rglob("*"):
            if not path.is_file():
                continue
            rel = path.relative_to(source)
            if rel.parts and (rel.parts[0] in SKIP_DIRS or path.name in SKIP_NAMES):
                continue
            if rel.as_posix() == "downloads/aftermiles-web.zip":
                continue
            z.write(path, rel.as_posix())
        for path, arcname in extra or []:
            if path.exists():
                z.write(path, arcname)
    print(f"zip {target}  {target.stat().st_size / 1_048_576:.1f} MB")


def main() -> None:
    build()
    release_zip = RELEASE / "aftermiles-web.zip"
    extra = [
        (ROOT / "SOUNDTRACK.md", "SOUNDTRACK.md"),
        (ROOT / "CREDITS.md", "CREDITS.md"),
        (ROOT / "README.md", "README.md"),
    ]
    zip_dir(DIST, release_zip, extra)

    PUBLIC_DOWNLOADS.mkdir(parents=True, exist_ok=True)
    shutil.copy2(release_zip, PUBLIC_DOWNLOADS / "aftermiles-web.zip")
    dist_downloads = DIST / "downloads"
    dist_downloads.mkdir(parents=True, exist_ok=True)
    shutil.copy2(release_zip, dist_downloads / "aftermiles-web.zip")
    print("ready:", release_zip)


if __name__ == "__main__":
    main()
