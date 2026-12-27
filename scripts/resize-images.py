"""Generate smaller WebP copies of public/projets/*.webp for responsive srcset.

Static export cannot resize images at request time, so the widths next/image asks for
(see images.deviceSizes / imageSizes in next.config.ts) are produced here once:
public/projets/_w/<name>-<width>.webp. Never upscales: a narrower original is saved as is.
Run after adding or replacing a capture:  npm run images
"""
from pathlib import Path
from PIL import Image

WIDTHS = [96, 384, 640, 960, 1280]  # 1920 serves the original file
SRC = Path(__file__).resolve().parent.parent / "public" / "projets"
OUT = SRC / "_w"
OUT.mkdir(exist_ok=True)

for path in sorted(SRC.glob("*.webp")):
    with Image.open(path) as img:
        for w in WIDTHS:
            target = OUT / f"{path.stem}-{w}.webp"
            if target.exists() and target.stat().st_mtime >= path.stat().st_mtime:
                continue
            copy = img.copy()
            if img.width > w:
                copy = copy.resize((w, round(img.height * w / img.width)), Image.LANCZOS)
            copy.save(target, "WEBP", quality=80, method=6)
    print("ok", path.name)
