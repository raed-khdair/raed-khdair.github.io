"""Turn a generated video into a scroll-scrubbable frame sequence.

Usage:  python tools/video-to-frames.py path/to/video.mp4 [frames=120] [width=1600]
Writes assets/seq/f_0001.webp ... and assets/seq/manifest.json (the site picks it up automatically).
"""
import json, os, sys
import cv2
from PIL import Image

src = sys.argv[1]
want = int(sys.argv[2]) if len(sys.argv) > 2 else 120
width = int(sys.argv[3]) if len(sys.argv) > 3 else 1600
out = os.path.join(os.path.dirname(__file__), "..", "assets", "seq")
os.makedirs(out, exist_ok=True)
for f in os.listdir(out):
    if f.startswith("f_"):
        os.remove(os.path.join(out, f))

cap = cv2.VideoCapture(src)
total = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
picks = sorted({round(i * (total - 1) / (want - 1)) for i in range(want)})
n = 0
for idx in picks:
    cap.set(cv2.CAP_PROP_POS_FRAMES, idx)
    ok, frame = cap.read()
    if not ok:
        continue
    img = Image.fromarray(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))
    if img.width > width:
        img = img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)
    n += 1
    img.save(os.path.join(out, f"f_{n:04d}.webp"), "WEBP", quality=78, method=6)

json.dump({"count": n, "pattern": "assets/seq/f_{i}.webp", "pad": 4}, open(os.path.join(out, "manifest.json"), "w"))
print(f"{n} frames from {total} → assets/seq/")
