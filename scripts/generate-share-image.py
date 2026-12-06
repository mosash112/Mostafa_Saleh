"""Regenerates public/share-image.png (share card) and app/icon.png (favicon).

Run from the project root:  python scripts/generate-share-image.py
Needs Pillow and the Segoe UI fonts (Windows). Edit the constants below to change text.
"""
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
BG = (11, 18, 32)
GRID = (30, 41, 59)
ACCENT = (56, 189, 248)
TEXT = (248, 250, 252)
MUTED = (148, 163, 184)
SOFT = (203, 213, 225)
GREEN = (34, 197, 94)

NAME = "Mostafa Saleh"
ROLE = "Full-Stack Developer"
TAGLINE = "One engineer, the whole stack: database to deployment."
LOCATION = "ALEXANDRIA, EGYPT"
CHIPS = ["React", "Next.js", "NestJS", ".NET 9", "PostgreSQL"]

FONTS = "C:/Windows/Fonts/"
bold = lambda s: ImageFont.truetype(FONTS + "segoeuib.ttf", s)
reg = lambda s: ImageFont.truetype(FONTS + "segoeui.ttf", s)

SS = 2  # supersample for smooth edges
img = Image.new("RGB", (W * SS, H * SS), BG)
d = ImageDraw.Draw(img, "RGBA")
s = lambda v: int(v * SS)

# grid
for x in range(0, W, 48):
    d.line([(s(x), 0), (s(x), s(H))], fill=GRID, width=SS)
for y in range(0, H, 48):
    d.line([(0, s(y)), (s(W), s(y))], fill=GRID, width=SS)

# status line
d.ellipse([s(64), s(112), s(78), s(126)], fill=GREEN)
d.text((s(96), s(100)), LOCATION, font=reg(s(22)), fill=MUTED)

# headline
d.text((s(64), s(150)), NAME, font=bold(s(92)), fill=TEXT)
d.text((s(64), s(262)), ROLE, font=bold(s(44)), fill=ACCENT)
d.text((s(64), s(330)), TAGLINE, font=reg(s(25)), fill=SOFT)

# chips
x = 64
for c in CHIPS:
    f = reg(s(23))
    w = d.textlength(c, font=f) / SS
    d.rounded_rectangle([s(x), s(400), s(x + w + 40), s(448)], radius=s(24),
                        fill=(56, 189, 248, 28), outline=(56, 189, 248, 130), width=2 * SS)
    d.text((s(x + 20), s(405)), c, font=f, fill=ACCENT)
    x += w + 40 + 12

# photo frame
fx, fy, fw, fh = 744, 150, 400, 330
d.rounded_rectangle([s(fx), s(fy), s(fx + fw), s(fy + fh)], radius=s(28),
                    fill=(15, 23, 42, 200), outline=(56, 189, 248, 150), width=3 * SS)
photo = Image.open("public/imgs/home-3.png").convert("RGBA")
scale = (fw - 12) / photo.width
photo = photo.resize((int((fw - 12) * SS), int(photo.height * scale * SS)), Image.LANCZOS)
py = fy + fh - 6 - photo.height / SS
mask = Image.new("L", img.size, 0)
ImageDraw.Draw(mask).rounded_rectangle([s(fx + 3), s(fy + 3), s(fx + fw - 3), s(fy + fh - 3)], radius=s(25), fill=255)
layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
layer.paste(photo, (s(fx + 6), int(py * SS)), photo)
img.paste(layer, (0, 0), Image.composite(layer.split()[3], Image.new("L", img.size, 0), mask))

# corner brackets
for (cx, cy, sx, sy) in [(fx, fy, 1, 1), (fx + fw, fy + fh, -1, -1)]:
    d.line([(s(cx), s(cy + sy * 34)), (s(cx), s(cy)), (s(cx + sx * 34), s(cy))], fill=ACCENT, width=4 * SS)

img.resize((W, H), Image.LANCZOS).save("public/share-image.png", optimize=True)

# favicon
S = 64 * 4
ic = Image.new("RGBA", (S, S), (0, 0, 0, 0))
di = ImageDraw.Draw(ic)
di.rounded_rectangle([0, 0, S - 1, S - 1], radius=S // 4, fill=BG, outline=ACCENT, width=S // 20)
f = ImageFont.truetype(FONTS + "segoeuib.ttf", int(S * 0.5))
tw = di.textlength("MS", font=f)
di.text(((S - tw) / 2, S * 0.17), "MS", font=f, fill=ACCENT)
ic.resize((64, 64), Image.LANCZOS).save("app/icon.png")
print("ok")
