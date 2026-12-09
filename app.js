/* CHRONO-M4 Interactive 4-Layer Controller
   Zero external libraries · Static HTML/CSS/JS · Keyboard & Reduced-Motion safe */

(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const heroImg = document.getElementById("hero-img");
  const track = document.getElementById("assembly");
  const stage = document.getElementById("watch-stage");
  const layers = Array.from(document.querySelectorAll(".watch-layer"));
  const scrubber = document.getElementById("explode-range");
  const explodeVal = document.getElementById("explode-val");
  const hudMode = document.getElementById("hud-mode");
  const hudProgress = document.getElementById("hud-progress");
  const alphaToggle = document.getElementById("alpha-toggle");
  const layerTabs = Array.from(document.querySelectorAll(".layer-tab"));
  const readoutKicker = document.getElementById("readout-kicker");
  const readoutText = document.getElementById("readout-text");

  const LAYER_COPY = {
    all: {
      kicker: "4 INDEPENDENT WEBP LAYERS · 135 KB TOTAL",
      text: "Scroll or drag the slider to expand all four transparent planes along the vertical axis. Select any individual component to isolate it.",
    },
    "0": {
      kicker: "LAYER 01 · SAPPHIRE CRYSTAL · 43.4 KB WEBP",
      text: "Top semi-transparent glass dome preserved directly in Nano Banana 3's 8-bit RGBA alpha channel — glass reflections stay visible without an opaque backdrop.",
    },
    "1": {
      kicker: "LAYER 02 · TRI-COMPAX DIAL · 25.5 KB WEBP",
      text: "Matte-black chronograph dial with recessed sub-registers, stark white hour markers, and a single vermilion-red (#FF3B26) seconds hand.",
    },
    "2": {
      kicker: "LAYER 03 · MECHANICAL CALIBER · 40.0 KB WEBP",
      text: "Exposed gear train combining brushed stainless bridges, brass wheels, and ruby jewel bearings as a separate floating mid-plane.",
    },
    "3": {
      kicker: "LAYER 04 · TITANIUM CASEBACK · 26.4 KB WEBP",
      text: "Machined circular base plate anchoring the bottom of the Z-stack and moving downward in opposition to the upper crystal.",
    },
  };

  const PIN_COPY = [
    {
      tag: "01 · BLUED BRIDGE SCREWS",
      desc: "Heat-blued slotted screws anchor the brushed upper bridge plates cleanly against the mainplate.",
    },
    {
      tag: "02 · RUBY JEWEL BEARINGS",
      desc: "Synthetic ruby bearings reduce pivot friction at high-rotation points across the escapement and balance.",
    },
    {
      tag: "03 · BRASS GEAR TRAIN",
      desc: "Interlocking toothed brass wheels transfer torque across the movement plane with crisp metallic contrast.",
    },
    {
      tag: "04 · BRUSHED STEEL BRIDGES",
      desc: "Linear-grained steel bridges frame the exposed gears and give the caliber clear structural hierarchy.",
    },
  ];

  // Vertical offsets (px) at 0% (stacked) vs 100% (exploded)
  const STACKED_Y = [-24, -8, 10, 28];
  const EXPLODED_Y = [-176, -58, 62, 178];

  let progress = prefersReduced ? 0.85 : 0;
  let manualOverride = false;
  let pointerX = 0;
  let pointerY = 0;
  let rafId = null;

  function applyTransforms() {
    rafId = null;
    const isMobile = window.innerWidth <= 920;
    const scaleFactor = isMobile ? 0.68 : 1;

    layers.forEach((el, idx) => {
      const y0 = STACKED_Y[idx] * scaleFactor;
      const y1 = EXPLODED_Y[idx] * scaleFactor;
      const y = y0 + (y1 - y0) * progress;

      const speed = parseFloat(el.dataset.speed || "0");
      const px = prefersReduced ? 0 : pointerX * 14 * speed;
      const py = prefersReduced ? 0 : pointerY * 8 * speed;

      el.style.transform = `translate3d(${px.toFixed(1)}px, ${(y + py).toFixed(1)}px, 0)`;
    });

    const pct = Math.round(progress * 100);
    scrubber.value = String(pct);
    explodeVal.textContent = `${pct}%`;
    hudProgress.textContent = `Z-OFFSET ${pct}%`;
  }

  function scheduleRender() {
    if (!rafId) rafId = window.requestAnimationFrame(applyTransforms);
  }

  function onScroll() {
    if (!prefersReduced && heroImg) {
      const sy = Math.min(window.scrollY, window.innerHeight);
      const heroShift = sy * 0.16;
      heroImg.style.transform = `translate3d(0, ${heroShift.toFixed(1)}px, 0) scale(1.04)`;
    }

    if (manualOverride || prefersReduced || window.innerWidth <= 920) return;

    const rect = track.getBoundingClientRect();
    const scrollable = track.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;

    const raw = -rect.top / scrollable;
    progress = Math.max(0, Math.min(1, raw));
    scheduleRender();
  }

  // Manual scrubber overrides scroll until user scrolls back to top
  scrubber.addEventListener("input", () => {
    manualOverride = true;
    progress = Number(scrubber.value) / 100;
    scheduleRender();
  });

  // Subtle pointer depth on desktop
  stage.addEventListener("pointermove", (e) => {
    if (prefersReduced || e.pointerType !== "mouse") return;
    const rect = stage.getBoundingClientRect();
    pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    scheduleRender();
  });

  stage.addEventListener("pointerleave", () => {
    pointerX = 0;
    pointerY = 0;
    scheduleRender();
  });

  // Layer selection
  function selectLayer(key) {
    layerTabs.forEach((btn) => {
      const active = btn.dataset.layer === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    layers.forEach((el) => {
      const isTarget = el.dataset.index === key;
      el.classList.toggle("is-dimmed", key !== "all" && !isTarget);
      el.classList.toggle("is-focused", key !== "all" && isTarget);
    });

    const copy = LAYER_COPY[key] || LAYER_COPY.all;
    readoutKicker.textContent = copy.kicker;
    readoutText.textContent = copy.text;

    if (key !== "all" && progress < 0.72) {
      manualOverride = true;
      progress = 0.85;
      scheduleRender();
    }
  }

  layerTabs.forEach((btn) => {
    btn.addEventListener("click", () => selectLayer(btn.dataset.layer));
  });

  // Alpha Proof checkerboard toggle
  function toggleAlpha() {
    const next = stage.dataset.alpha !== "true";
    stage.dataset.alpha = String(next);
    alphaToggle.setAttribute("aria-pressed", String(next));
    hudMode.textContent = next ? "RAW RGBA ALPHA PROOF" : "COMPOSITE VIEW";
  }
  alphaToggle.addEventListener("click", toggleAlpha);

  // Macro caliber pins
  const pins = Array.from(document.querySelectorAll(".pin"));
  const pinTag = document.getElementById("pin-tag");
  const pinDesc = document.getElementById("pin-desc");

  pins.forEach((pin) => {
    pin.addEventListener("click", () => {
      const idx = Number(pin.dataset.pin);
      pins.forEach((p) => p.classList.toggle("is-active", p === pin));
      pinTag.textContent = PIN_COPY[idx].tag;
      pinDesc.textContent = PIN_COPY[idx].desc;
    });
  });

  // Keyboard shortcuts (1-4 layers, 0 all, X alpha proof)
  window.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    if (e.key === "x" || e.key === "X") toggleAlpha();
    if (e.key === "0") selectLayer("all");
    if (["1", "2", "3", "4"].includes(e.key)) selectLayer(String(Number(e.key) - 1));
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", scheduleRender);

  // Initial state: on mobile start pleasantly exploded so all 4 layers are immediately clear
  if (window.innerWidth <= 920) progress = 0.82;
  applyTransforms();
})();
