# Real Process Log — `CHRONO-M4` (`NB3-WEBSITE-001`)

Documented live during Sprint 02 (2026-12-09). Zero reconstructed numbers.

## 1. Concept Generation (Nano Banana 3 in Google Antigravity)
- **Total concept images generated:** 9 images across 3 distinct concepts (A: `KAIRO-01`, B: `SOLSTICE OBSERVATORY`, C: `CHRONO-M4`).
- **Selected Concept C (`CHRONO-M4`) assets:**
  - `C_hero_assembled.jpg`: `1344×756` JPEG (~42s, pass 2 ensured sterile dial without invented brand text).
  - `C_layer_exploded_rgba.png`: `832×1248` native **8-bit RGBA PNG** (~50s, single pass, preserved semi-transparent sapphire crystal).
  - `C_scroll_movement.jpg`: `1344×756` JPEG (~25s, single pass).
- **Direct API cost:** `$0` extra (built-in Antigravity `image-generator` subagent).

## 2. Real Catches & Fixes Encountered
1. **Alpha band split between Layer 3 and Layer 4:** At a low alpha threshold (`alpha > 16`), faint shadow pixels bridged the Caliber and Caseback (`y = 654..1183`). Switching to a higher threshold (`alpha > 90`) plus valley detection cleanly separated all 4 bands at `[(65, 329), (346, 639), (654, 915), (916, 1183)]`.
2. **FFmpeg `libwebp` unavailable:** Local Homebrew FFmpeg lacked `libwebp`, so we used native `cwebp` (`-q 88` for RGBA layers, `-q 84` for 16:9 photos).
3. **Total site image payload:** `445.2 KB` across all 6 WebP files (`layer_1_crystal` 43.4 KB, `layer_2_dial` 25.5 KB, `layer_3_caliber` 40.0 KB, `layer_4_caseback` 26.4 KB, `hero_assembled` 157.8 KB, `macro_caliber` 152.1 KB).
4. **Puppeteer module path:** HyperFrames bundles `puppeteer-core` rather than full `puppeteer`; updated QA capture script to use `puppeteer-core` with cached `chrome-headless-shell`.
