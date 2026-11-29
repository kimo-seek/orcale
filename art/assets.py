from PIL import Image, ImageDraw
import pathlib

# Regenerates the two avatars embedded in client.js, and icon.png.
#   python art/assets.py
# Two states: the head above the surface at rest, the tail out of the water
# while the orca is working (it dives and hunts, only the tail shows).
base = pathlib.Path(__file__).resolve().parent.parent

HEAD = base / "art" / "orca-head.png"     # already square, 160 px
TAIL = base / "art" / "orca-tail.png"     # tail above the surface, splash

# (centre x, centre y, side) as a fraction of the shorter side of the source.
TAIL_CROP = (0.50, 0.45, 0.70)


def crop(src, spec):
    w, h = src.size
    cx, cy, f = spec
    side = int(min(w, h) * f)
    left = max(0, min(int(cx * w - side / 2), w - side))
    top = max(0, min(int(cy * h - side / 2), h - side))
    return src.crop((left, top, left + side, top + side))


head = Image.open(HEAD).convert("RGB")
work = crop(Image.open(TAIL).convert("RGB"), TAIL_CROP)

for name, image in (("head", head), ("work", work)):
    image.resize((160, 160), Image.LANCZOS).save(base / "art" / f"face-{name}.png", optimize=True)

# plugin icon: rounded tile + circular portrait, from the head (most readable
# at 32 px in the plugins list)
size = 256
tile = Image.new("RGBA", (size, size), (0, 0, 0, 0))
d = ImageDraw.Draw(tile)
d.rounded_rectangle([0, 0, size - 1, size - 1], radius=58, fill=(13, 19, 32, 255))

glow = Image.new("RGBA", (size, size), (0, 0, 0, 0))
gd = ImageDraw.Draw(glow)
for i in range(40, 0, -1):
    gd.ellipse([128 - i * 2.4, 132 - i * 2.4, 128 + i * 2.4, 132 + i * 2.4],
               fill=(77, 107, 254, min(int(2.4 * i), 55)))
tile = Image.alpha_composite(tile, glow)

avatar = head.resize((176, 176), Image.LANCZOS)
mask = Image.new("L", (176, 176), 0)
ImageDraw.Draw(mask).ellipse([0, 0, 175, 175], fill=255)
tile.paste(avatar, (40, 40), mask)
ImageDraw.Draw(tile).ellipse([39, 39, 216, 216], outline=(122, 150, 255, 110), width=2)
tile.save(base / "icon.png", optimize=True)

sizes = {name: (base / "art" / f"face-{name}.png").stat().st_size for name in ("head", "work")}
print("faces", sizes, "icon", (base / "icon.png").stat().st_size)
