# One Image → Interactive Website (`CHRONO-M4` Starter Kit)

> Built by **bit.** (*Technology worth knowing.*) using **Nano Banana 3** and static **HTML / CSS / JavaScript**.  
> **Zero build tools. Zero runtime API keys. 445 KB across all 6 WebP images.**

- **Live Demo:** [vosikkk.github.io/one-image-interactive-website](https://vosikkk.github.io/one-image-interactive-website/)
- **1:47 Walkthrough Video (No Web-Dev Needed):** [Watch on YouTube](https://youtu.be/In9qy8_xQkg)
- **Download Starter Kit (ZIP):** [one-image-interactive-website.zip (v1.0.0)](https://github.com/Vosikkk/one-image-interactive-website/releases/download/v1.0.0/one-image-interactive-website.zip)

## How It Works

Instead of generating four separate transparent assets (which usually drift in camera angle and lighting), we generated **one** vertically exploded 8-bit RGBA PNG (`832×1248`) in Nano Banana 3 and split it into 4 aligned transparent WebP layers with `scripts/split_rgba_layers.py`.

## Repository Structure

```text
one-image-interactive-website/
├── index.html                    # Semantic, accessible static page (live GitHub Pages demo)
├── styles.css                    # Responsive layout (360px–1440px), reduced-motion safe
├── app.js                        # Scroll-driven 4-layer separation, scrubber, keyboard + Alpha Proof toggle
├── assets/
│   ├── hero_assembled.webp       # (+ .jpg fallback)
│   ├── macro_caliber.webp        # (+ .jpg fallback)
│   ├── layer_1_crystal.webp      # (+ .png fallback)
│   ├── layer_2_dial.webp         # (+ .png fallback)
│   ├── layer_3_caliber.webp      # (+ .png fallback)
│   └── layer_4_caseback.webp     # (+ .png fallback)
├── scripts/
│   └── split_rgba_layers.py      # Splits one vertical exploded RGBA PNG into 4 aligned WebP/PNG layers
├── PROMPTS.md                    # Exact verbatim Nano Banana 3 prompts + failed attempts
├── PLAYBOOK.md                   # Step-by-step guide + 5-minute swap guide for your own product
├── PROCESS_LOG.md                # Real generation timings, file sizes, catches, and QA results
├── LICENSE                       # MIT License (code & scripts only)
└── ASSETS_TERMS.md               # Separate usage terms for the Nano Banana 3 demo visuals
```

## Quick Start (10 Seconds)

1. Download and unzip [one-image-interactive-website.zip](https://github.com/Vosikkk/one-image-interactive-website/releases/download/v1.0.0/one-image-interactive-website.zip) (or clone this repo).
2. Open `index.html` directly in your browser, or run a local static server:
   ```bash
   python3 -m http.server 8000
   ```
   Then open `http://localhost:8000`.
3. Scroll down to watch the 4 transparent RGBA watch layers separate along the vertical axis.
4. Interactive controls:
   - Drag the **Separation** slider (`0%–100%`).
   - Click layers **01–04** (or press keys `1`–`4`, `0` for Full Stack).
   - Press **`X`** (or click **Show Alpha Proof**) to reveal the raw checkerboard and inspect the 4 independent transparent layers live.

## Adapt to Your Own Product

See [PLAYBOOK.md](./PLAYBOOK.md) for the complete workflow and 5-minute swap guide, and [PROMPTS.md](./PROMPTS.md) for the exact prompts.

## License & Asset Terms

- **Code & scripts** (`index.html`, `styles.css`, `app.js`, `scripts/split_rgba_layers.py`): [MIT License](./LICENSE).
- **Sample visual assets** (`assets/`): Generated with Google Nano Banana 3 for demo and educational preview — see [ASSETS_TERMS.md](./ASSETS_TERMS.md).
