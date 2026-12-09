# Playbook: One Image → Interactive 4-Layer Website

This playbook lets you reproduce the **CHRONO-M4** interactive scroll website — or swap in **your own product** — in under 20 minutes using Nano Banana 3 (or any RGBA-capable image generator) and static HTML/CSS/JS.

> **Prefer video?** [Watch the 1:47 step-by-step walkthrough on YouTube](https://youtu.be/In9qy8_xQkg) showing the exact `Cmd+F` lines to edit (no web-dev background required).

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
python3 scripts/split_rgba_layers.py your_exploded_rgba.png assets
```

This creates:
- `assets/layer_1_crystal.webp` (and `.png` fallback)
- `assets/layer_2_dial.webp`
- `assets/layer_3_caliber.webp`
- `assets/layer_4_caseback.webp`

---

## Step 3 — Optimize for Fast Mobile Loading

Convert your 16:9 hero and macro images to WebP (`cwebp -q 84`):

```bash
cwebp -q 84 hero.jpg -o assets/hero_assembled.webp
cwebp -q 84 macro.jpg -o assets/macro_caliber.webp
```

Target **under 1 MB total** for all site images combined (our full `CHRONO-M4` build is **445 KB** across all 6 WebP files).

---

## Step 4 — Swap Your Copy & Annotations (5 Minutes, No Web-Dev Background Needed)

You only need to touch **three files** in the project root. Use `Cmd+F` (Mac) or `Ctrl+F` (Windows) with these exact strings:

1. **Open `index.html`**
   - **Line 6** (`Cmd+F`: `<title>`) — browser tab title.
   - **Line 42** (`Cmd+F`: `hero-title`) — main hero headline (`<h1 class="hero-title">CHRONO-M4</h1>`).
   - **Lines 82–101** (`Cmd+F`: `data-layer="0"`) — the 4 interactive layer tab buttons (`Sapphire Crystal`, `Tri-Compax Dial`, `Mechanical Caliber`, `Titanium Caseback`).
   - Keep all text as real HTML DOM elements — never bake typography into generated images.

2. **Open `app.js`**
   - **Lines 20–41** (`Cmd+F`: `LAYER_COPY`) — the title and short description shown when each layer tab is selected.
   - **Lines 43–61** (`Cmd+F`: `PIN_COPY`) — the 4 macro hotspot callouts on the detail image.
   - **Lines 63–64** (`Cmd+F`: `STACKED_Y`) — optional vertical spacing arrays (`STACKED_Y` and `EXPLODED_Y`) if your product layers have different heights.

3. **Open `styles.css`**
   - **Line 11** (`Cmd+F`: `--accent:`) — change `--accent: #FF3B26;` to your brand's accent HEX color.

Save all three files and refresh `index.html` in your browser.

---

## Step 5 — Run the 5-Point QA Checklist Before Publishing

1. **Zero API keys:** Open `index.html` directly from disk (`file://`) — confirm it works completely offline.
2. **Mobile (`360px` & `390px`):** Confirm zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
3. **Alpha Proof:** Press `X` to toggle the checkerboard and verify every layer has clean transparent edges.
4. **Keyboard Navigation:** Press `Tab`, `1–4`, `0`, and `X` — verify every interactive element is reachable and visible focus rings appear.
5. **Reduced Motion:** Enable OS "Reduce Motion" (or DevTools `prefers-reduced-motion: reduce`) and confirm the page remains fully usable via the manual scrubber and layer tabs.
