"""Puts the Hunter Blue watermark into a picture for the Art page.

    pip install pillow
    python3 tools/watermark.py "/path/to/original.jpg" red-hat
    python3 tools/watermark.py "/path/to/original.jpg" red-hat --keep 50 20

It saves a square, web-sized, watermarked copy as assets/img/art/red-hat.jpg.
--keep picks the part of the picture to keep when it is cut square: across, then
down, from 0 to 100 (50 50 is the middle; 50 0 keeps the top).
The original is never changed. Keep it in Google Drive and never add it to this
repository, because everything in here is public, including old versions.
"""
import argparse
import re
from pathlib import Path

from PIL import Image, ImageOps

HERE = Path(__file__).resolve().parent
SIZE = 1200
STAMP = b"HB-WATERMARKED"  # the automatic check on GitHub looks for this


def watermark(source, name, keep=(50, 50)):
    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", name):
        raise SystemExit("Use a short name in small letters with dashes, such as red-hat")
    picture = Image.open(source)
    if picture.info.get("comment") == STAMP:
        raise SystemExit("This picture already has the watermark. Start from the original in Google Drive.")
    picture = ImageOps.exif_transpose(picture).convert("RGB")
    picture = ImageOps.fit(picture, (SIZE, SIZE), Image.LANCZOS, centering=(keep[0] / 100, keep[1] / 100))
    mark = Image.open(HERE / "watermark.png").convert("RGBA")
    picture = Image.alpha_composite(picture.convert("RGBA"), mark).convert("RGB")
    out = HERE.parent / "assets" / "img" / "art" / f"{name}.jpg"
    picture.save(out, quality=86, optimize=True, comment=STAMP)
    return out


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("picture")
    p.add_argument("name")
    p.add_argument("--keep", nargs=2, type=float, default=(50, 50), metavar=("ACROSS", "DOWN"))
    a = p.parse_args()
    print("Saved", watermark(a.picture, a.name, a.keep))
