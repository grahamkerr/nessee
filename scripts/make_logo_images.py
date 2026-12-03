"""
Regenerate the web images from the master NESSEE logo (images/logo/NESSEE-logo.png).

Run from the nessee folder:   python3 scripts/make_logo_images.py
Needs Pillow (pip install pillow).

Makes:
  images/logo/NESSEE-logo-web.png    trimmed, 1000 px wide (About page banner)
  images/logo/nessee-emblem.png      round emblem, transparent corners (top bar, page headers)
  favicon.ico, images/icons/*        browser-tab and phone home-screen icons
  images/social-card.jpg             1200x630 link-preview image
Assumes the logo layout: round emblem on top, lettering below, on a plain background.
"""
from PIL import Image, ImageDraw, ImageChops
import os

SRC = 'images/logo/NESSEE-logo.png'
src = Image.open(SRC).convert('RGB')
W, H = src.size
bg = src.getpixel((0, 0))                      # background colour = top-left pixel

# where is there anything that isn't background?
diff = ImageChops.difference(src, Image.new('RGB', src.size, bg)).convert('L').point(lambda v: 255 if v > 18 else 0)
full = diff.getbbox()

# the emblem = the content from the top down to the first completely empty row
y = full[1]
while y < H and diff.crop((0, y, W, y + 1)).getbbox() is not None:
    y += 1
eb = diff.crop((0, full[1], W, y)).getbbox()
emb_box = (eb[0], full[1], eb[2], y)

# 1. trimmed web logo
m = 60
x0, y0, x1, y1 = full
web = src.crop((max(0, x0 - m), max(0, y0 - m), min(W, x1 + m), min(H, y1 + m)))
web.thumbnail((1000, 1000), Image.LANCZOS)
web.save('images/logo/NESSEE-logo-web.png', optimize=True)

# 2. round emblem with transparent corners
ex0, ey0, ex1, ey1 = emb_box
cx, cy = (ex0 + ex1) / 2, (ey0 + ey1) / 2
r = max(ex1 - ex0, ey1 - ey0) / 2 + 4
sq = src.crop((int(cx - r), int(cy - r), int(cx + r), int(cy + r)))
S = sq.size[0]
mask = Image.new('L', (S * 4, S * 4), 0)
ImageDraw.Draw(mask).ellipse((0, 0, S * 4 - 1, S * 4 - 1), fill=255)
mask = mask.resize((S, S), Image.LANCZOS)
emb = sq.convert('RGBA'); emb.putalpha(mask)
emb.resize((512, 512), Image.LANCZOS).save('images/logo/nessee-emblem.png', optimize=True)

# 3. icons
os.makedirs('images/icons', exist_ok=True)
emb.resize((32, 32), Image.LANCZOS).save('images/icons/favicon-32x32.png')
emb.resize((16, 16), Image.LANCZOS).save('images/icons/favicon-16x16.png')
emb.resize((256, 256), Image.LANCZOS).save('favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
touch = Image.new('RGB', (180, 180), bg)
t = emb.resize((164, 164), Image.LANCZOS); touch.paste(t, (8, 8), t)
touch.save('images/icons/apple-touch-icon.png')

# 4. link-preview card
card = Image.new('RGB', (1200, 630), bg)
lg = web.copy(); lg.thumbnail((1100, 580), Image.LANCZOS)
card.paste(lg, ((1200 - lg.width) // 2, (630 - lg.height) // 2))
card.save('images/social-card.jpg', quality=90)

print('logo', src.size, '| content', full, '| emblem', emb_box)
print('done: web logo', web.size, ', emblem, favicons, social card')
