"""Colle les vraies captures dans les écrans blancs des décors Gemini.

Usage, depuis la racine du projet : python scripts/compose-decors.py   (nécessite Pillow)
"""
from PIL import Image, ImageOps

SRC, OUT, SCALE = "sources-gemini/", "public/decors/", 2

# nom : (capture, écran blanc (g, h, d, b), cadrage final (g, h, d, b)), en pixels du décor
DECORS = {
    "sillage": ("sillage-collection", (321, 187, 926, 547), (124, 76, 1124, 701)),
    "swell": ("swell-spots", (343, 167, 906, 520), (124, 100, 1124, 725)),
    "ctf": ("ctf-accueil", (409, 352, 840, 620), (144, 125, 1104, 725)),
    "dominion": ("dominion-jeu", (371, 282, 877, 604), (144, 180, 1104, 780)),
}

for name, (shot, screen, crop) in DECORS.items():
    decor = Image.open(f"{SRC}decor-{name}.webp").convert("RGB")
    decor = decor.resize((decor.width * SCALE, decor.height * SCALE), Image.LANCZOS)
    l, t, r, b = (v * SCALE for v in screen)
    capture = Image.open(f"public/projets/{shot}.webp").convert("RGB")
    decor.paste(ImageOps.fit(capture, (r - l, b - t), Image.LANCZOS, centering=(0, 0)), (l, t))
    decor.crop(tuple(v * SCALE for v in crop)).save(f"{OUT}{name}.webp", quality=82, method=6)

for name in ("accueil", "apropos", "contact"):
    Image.open(f"{SRC}fond-{name}.webp").convert("RGB").save(f"{OUT}fond-{name}.webp", quality=78, method=6)
