# python sheet.py out.png img1 img2 ... : a labelled contact sheet to review shots.
import sys
from PIL import Image, ImageDraw
out, files = sys.argv[1], sys.argv[2:]
W = 420
thumbs = []
for f in files:
    im = Image.open(f).convert('RGB'); im.thumbnail((W, 900)); thumbs.append((f.split('/shots/')[-1], im))
cols = 3; rows = (len(thumbs) + cols - 1) // cols
h = max(t.height for _, t in thumbs) + 24
sheet = Image.new('RGB', (cols * (W + 10), rows * h), 'white')
d = ImageDraw.Draw(sheet)
for i, (name, im) in enumerate(thumbs):
    x, y = (i % cols) * (W + 10), (i // cols) * h
    d.text((x + 4, y + 4), name[-60:], fill='black'); sheet.paste(im, (x, y + 20))
sheet.save(out)
