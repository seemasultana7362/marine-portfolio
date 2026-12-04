# Seema Sultana — Marine Portfolio Journey

An interactive 3D underwater portfolio experience inspired by Blue Marine Foundation's *The Sea We Breathe* journey format (`?section=1` through `?section=15`), featuring all of Seema Sultana's projects, live demos, research, skills, experience, leadership, education, achievements, and contact links.

## Highlights

- **3D WebGL Underwater World (Three.js)**: Animated sunlit water surface, volumetric cyan god rays, procedural coral reef canyon walls, instanced tropical reef fish schools, gliding manta rays, and 5,200 marine snow / ocean current particles along a 3D Catmull-Rom camera spline with mouse parallax.
- **Authentic Oceanographic HUD & Navigation**:
  - Live preloader telemetry (`> DETAIL: CONNECTED`, Bengaluru coordinates) and outlined/solid Rajdhani display intro.
  - Bottom-left rotating SVG radar dial with live `Location`, `Discovery Progress %`, `Depth`, and `Temp`.
  - Right-side winding organic SVG spline progress path with 15 clickable waypoints and tangent arrow pointer.
  - Bottom-right 13-bar equalizer toggle powered by a synthesized Web Audio API ambient underwater soundscape.
  - Full `?section=N` URL deep-linking (plus `?skiploader` support).
- **All 4 Projects + Interactive Live Demos**:
  1. **Mulberry Shades Nandi Hills** — Live deployed Vercel preview + direct link.
  2. **Privacy-Preserving Federated Learning for IoT Intrusion Detection** — Interactive Threat/Shield vignette mode + Opacus Differential Privacy & Flower round simulator + GitHub repo.
  3. **Customer Churn Prediction using Explainable ML** — Interactive drag-slider & SHAP feature attribution explorer + GitHub repo.
  4. **DOC-CHAT-AI** — Interactive Citation-First Document Q&A & deterministic pandas verifier + GitHub repo.
- **Classic 2D Overview Modal**: One-click scannable full portfolio view for recruiters, plus direct resume PDF download.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
