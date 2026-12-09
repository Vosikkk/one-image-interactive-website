#!/usr/bin/env python3
"""Split a vertical exploded 8-bit RGBA PNG into 4 tight WebP/PNG component layers.
Usage: python3 split_rgba_layers.py <input_exploded_rgba.png> <output_assets_dir>
Requires: ffmpeg (and optional cwebp for WebP optimization).
"""
import json, os, shutil, subprocess, sys

if len(sys.argv) < 3:
    print("Usage: python3 split_rgba_layers.py <input_rgba.png> <out_dir>")
    sys.exit(1)

src, out_dir = sys.argv[1], sys.argv[2]
os.makedirs(out_dir, exist_ok=True)
has_cwebp = shutil.which("cwebp") is not None

w, h = map(int, subprocess.check_output([
    "ffprobe", "-v", "error", "-select_streams", "v:0",
    "-show_entries", "stream=width,height", "-of", "csv=p=0", src
]).decode().strip().split(","))

raw = subprocess.check_output(["ffmpeg", "-v", "error", "-i", src, "-f", "rawvideo", "-pix_fmt", "rgba", "-"])
row_counts = [sum(1 for a in raw[y*w*4+3 : (y+1)*w*4 : 4] if a > 90) for y in range(h)]

bands, in_band, start = [], False, 0
for y, c in enumerate(row_counts):
    if c > 5 and not in_band:
        start, in_band = y, True
    elif c <= 5 and in_band:
        if y - start > 30:
            bands.append((start, y))
        in_band = False
if in_band and h - start > 30:
    bands.append((start, h))

if len(bands) == 3:
    y0, y1 = bands[2]
    valley = min(range(y0 + (y1 - y0)//3, y0 + 2*(y1 - y0)//3), key=lambda y: row_counts[y])
    bands = [bands[0], bands[1], (y0, valley), (valley + 1, y1)]

names = ["layer_1_crystal", "layer_2_dial", "layer_3_caliber", "layer_4_caseback"]
out_meta = []
for idx, (y0, y1) in enumerate(bands[:4]):
    pad = 8
    cy0, cy1 = max(0, y0 - pad), min(h, y1 + pad)
    ch = cy1 - cy0
    min_x, max_x = w, 0
    for y in range(cy0, cy1):
        rs = y * w * 4
        for x in range(w):
            if raw[rs + x * 4 + 3] > 24:
                min_x = min(min_x, x)
                max_x = max(max_x, x)
    cx0, cx1 = max(0, min_x - pad), min(w, max_x + pad)
    cw = cx1 - cx0
    name = names[idx] if idx < len(names) else f"layer_{idx+1}"
    out_png = os.path.join(out_dir, f"{name}.png")
    subprocess.check_call(["ffmpeg", "-y", "-v", "error", "-i", src, "-vf", f"crop={cw}:{ch}:{cx0}:{cy0}", "-compression_level", "9", out_png])
    info = {"layer": name, "crop": [cx0, cy0, cw, ch], "png_kb": round(os.path.getsize(out_png)/1024, 1)}
    if has_cwebp:
        out_webp = os.path.join(out_dir, f"{name}.webp")
        subprocess.check_call(["cwebp", "-quiet", "-q", "88", out_png, "-o", out_webp])
        info["webp_kb"] = round(os.path.getsize(out_webp)/1024, 1)
    out_meta.append(info)

print(json.dumps(out_meta, indent=2))
