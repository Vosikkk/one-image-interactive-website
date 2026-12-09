# Playbook: One Image → Interactive 4-Layer Website

This playbook lets you reproduce the **CHRONO-M4** interactive scroll website — or swap in **your own product** — in under 20 minutes using Nano Banana 3 (or any RGBA-capable image generator) and static HTML/CSS/JS.

---

## Step 1 — Generate Your 3 Core Visuals

You only need **three** assets to build a high-impact interactive product page:
1. **Hero scene (`16:9`):** Your product assembled on a clean architectural surface (no embedded text).
2. **Exploded or layered transparent PNG (`RGBA`):** Ask for 3–4 cleanly separated vertical components on a **true transparent background (8-bit RGBA PNG, no checkerboard, no floor shadow)**.
3. **Macro detail (`16:9`):** One tight close-up of materials, texture, or internal craftsmanship.

Use the verbatim prompts in `PROMPTS.md` and swap the subject noun (e.g., replace `"mechanical chronograph watch"` with `"pocket field audio recorder"`, `"espresso portafilter"`, or `"mechanical keyboard"`).

> **Tip:** Always verify your transparent PNG with `file your_image.png` — confirm it says `8-bit/color RGBA` and inspect it over a dark background to ensure there is no white fringe.

---

## Step 2 — Split the Exploded PNG into Independent Layers

Why split one vertical exploded PNG instead of generating 4 separate images?
- Generating 4 separate prompts often introduces camera-angle, lighting, and scale drift.
- Generating **one** aligned vertical exploded RGBA PNG locks perspective and lighting across all 4 parts, and splitting it programmatically takes 1 second:

```bash
python3 split_rgba_layers.py your_exploded_rgba.png site/assets
```

This creates:
- `layer_1_crystal.webp` (and `.png` fallback)
- `layer_2_dial.webp`
- `layer_3_caliber.webp`
- `layer_4_caseback.webp`

---

## Step 3 — Optimize for Fast Mobile Loading

Convert your 16:9 hero and macro images to WebP (`cwebp -q 84`):

```bash
cwebp -q 84 hero.jpg -o site/assets/hero_assembled.webp
cwebp -q 84 macro.jpg -o site/assets/macro_caliber.webp
```

Target **under 1 MB total** for all site images combined (our full `CHRONO-M4` build is **445 KB** across all 6 WebP files).

---

## Step 4 — Swap Your Copy & Annotations (5 Minutes)

1. Open `site/index.html`:
   - Update `<title>`, `<h1>`, and the 4 layer tab names (`Sapphire Crystal`, `Tri-Compax Dial`, etc.).
   - Keep all text as real HTML DOM elements — never bake typography into generated images.
2. Open `site/app.js`:
   - Edit `LAYER_COPY` (the 4 layer descriptions) and `PIN_COPY` (the 4 macro hotspot callouts).
   - Adjust `STACKED_Y` and `EXPLODED_Y` arrays if your product layers have different heights.
3. Open `site/styles.css`:
   - Change `--accent: #FF3B26` to your brand's accent HEX color.

---

## Step 5 — Run the 5-Point QA Checklist Before Publishing

1. **Zero API keys:** Open `site/index.html` directly from disk (`file://`) — confirm it works completely offline.
2. **Mobile (`360px` & `390px`):** Confirm zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
3. **Alpha Proof:** Press `X` to toggle the checkerboard and verify every layer has clean transparent edges.
4. **Keyboard Navigation:** Press `Tab`, `1–4`, `0`, and `X` — verify every interactive element is reachable and visible focus rings appear.
5. **Reduced Motion:** Enable OS "Reduce Motion" (or DevTools `prefers-reduced-motion: reduce`) and confirm the page remains fully usable via the manual scrubber and layer tabs.
