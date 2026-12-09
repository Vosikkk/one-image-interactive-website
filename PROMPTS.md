# Exact Nano Banana 3 Prompts (`CHRONO-M4`)

All three visuals were generated live with **Nano Banana 3** inside Google Antigravity (`image-generator`). No third-party upscalers or manual Photoshop cutouts were used.

---

## 1. Assembled Hero Photograph (`hero_assembled.jpg` → `157.8 KB WebP`)

```text
Generate a crisp 16:9 editorial product macro photograph: a minimalist matte-black titanium mechanical chronograph watch with a brushed steel bezel, clean matte-black dial with stark white indices, and one vermilion-red (#FF3B26) seconds hand, resting on dark slate with dramatic directional studio lighting. No brand logo or text, documentary industrial design photography.
```

- **Note:** Generated cleanly on pass 2 (`1344×756` JPEG) after ensuring a sterile dial with zero invented brand text.

---

## 2. Four-Layer Vertical Exploded Transparent PNG (`C_layer_exploded_rgba.png` → split into 4 WebP layers, `135.3 KB` total)

```text
Generate an ultra-crisp isometric technical exploded-view studio photograph: a minimalist matte-black titanium mechanical chronograph watch separated cleanly along a vertical axis into 4 distinct floating aligned layers — sapphire crystal on top, matte-black dial with vermilion-red (#FF3B26) seconds hand below it, intricate brushed-steel and brass mechanical gear movement below that, and brushed titanium caseback at the bottom — isolated on a TRUE TRANSPARENT BACKGROUND (8-bit RGBA PNG with genuine alpha=0 transparency, no background box, no checkerboard). No text or labels.
```

- **Output:** `832×1248` native 8-bit RGBA PNG — including genuine semi-transparency inside the top sapphire crystal dome.
- **Splitting:** Run `python3 split_rgba_layers.py C_layer_exploded_rgba.png site/assets` to automatically detect the horizontal alpha valleys and export 4 tight WebP + PNG layers.

---

## 3. Macro Caliber Study (`macro_caliber.jpg` → `152.1 KB WebP`)

```text
Generate an ultra-sharp 16:9 macro studio photograph: extreme close-up inside an exposed mechanical watch caliber showing interlocking precision brass gears, brushed stainless steel bridges, tiny ruby jewel bearings, and crisp directional studio lighting against a dark obsidian backdrop. Documentary horology photography, no text or watermarks.
```

- **Output:** `1344×756` JPEG, converted to `152.1 KB` WebP (`cwebp -q 84`).
