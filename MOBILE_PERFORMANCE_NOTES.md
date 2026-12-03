# Mobile performance changes

This update keeps the existing React/Vite project and visual components. It does not remove sections, shader effects, the 3D hero, or interactions.

## Changes

- `src/App.jsx`: FluxLines DPR now follows reported device memory, CPU cores, and Save-Data preference. Constrained devices render at 0.72x, mid-tier devices at 0.85x, and stronger devices at 1x.
- `src/components/PortfolioHero.jsx`: Three.js uses hardware tiers for DPR, antialiasing, text texture resolution, geometry segmentation, and frame pacing. Low-tier devices use 2048x320 text textures, 0.85 DPR, fewer plane segments, and a 30 FPS render ceiling; mid-tier devices use 3072x480 textures, 1x DPR, and a 45 FPS ceiling. High-tier desktop rendering retains 4096x640 textures, 1.35 DPR, original geometry density, and the browser refresh rate. The animation pauses while the tab is hidden or the hero is outside the viewport.
- `src/components/ShapeGrid.jsx`: Canvas pixel ratio and pixel budget are hardware-aware. The animation loop no longer reads container layout dimensions every frame; resize work is handled by ResizeObserver. Rendering pauses when the tab is hidden or the canvas is outside the viewport.
- `src/components/FlexCarousel.jsx`: OGL render-target DPR is hardware-aware and remains constrained by the existing 4.5-million-pixel render-target budget.
- `src/components/PixelCard.jsx`: Canvas DPR is hardware-aware and capped by a pixel budget. Removed a per-frame `getBoundingClientRect()`/canvas rebuild; rebuilds now occur on initial setup and resize. Added explicit page-visibility pause/resume and cleanup.

## Validation

- TypeScript JSX transpile/syntax pass: 16 JavaScript/JSX source files parsed, 0 syntax errors.
- No dependency additions; `package.json` and `package-lock.json` are unchanged.
- `npm ci` could not complete in this environment because the package registry fetch timed out; offline install also reported a missing cached package. Therefore `vite build`, Lighthouse, Core Web Vitals, browser FPS, GPU memory, and Android-device testing remain unverified.

## Expected workload reductions (static calculations, not device benchmark results)

- Hero text canvas pixels per texture: Original 4096x640 texture: 2.62M pixels; the 2048x320 tier is 0.66M pixels (75% fewer), and the 3072x480 tier is 1.47M pixels (44% fewer).
- Hero mesh grid on constrained hardware: 160x10 segments instead of 260x16; mid-tier: 180x12.
- ShapeGrid and PixelCard avoid repeated layout measurement/rebuild work during animation frames.

These are implementation-level workload estimates, not measured Lighthouse or real-device performance gains.
