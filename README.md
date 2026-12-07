# Wooden Bethlehem Sanctuary Crib — 3D Blueprint & Build Studio

An interactive, single-file offline Three.js blueprint and step-by-step assembly guide for building a period-realistic Nativity crib sized for a **34 x 18 in** display table (maximum height **24 in**). The entire crib—including stepped wooden courtyard terraces, a Miniature Bethlehem Inn with pergola and backlit window, Side Hay-Awning, arched Sanctuary, Angel Loft, lean-to stable, and props—is constructed **100% zero-foam** purely from **6 mm x 12 in** wooden sticks and **4.5 x 0.4 in** ice-cream sticks.

## Quick Start

Double-click **`crib-blueprint.html`** in the repository root to open the 3D Blueprint & Build Studio directly in any modern browser (Chrome, Edge, or Firefox). No server or internet connection is required.

## Features

- **3D Step-by-Step Assembly (`#/assembly`)**
  - **48 visual build steps** across 10 phases (Prep, Base Mat, Timber Terraces, Wood Sanctuary, Twilight Backdrop, Timber & Thatch Stable, Props & Foliage, 5V LED Lighting, Ground & Weathering, and Nativity Idols).
  - **Controls:** **Next step**, **Prev**, **Play** (auto-advance), range slider, and clickable phase ticks (`Left`/`Right`, `Home`/`End`, `Space` keyboard shortcuts).
  - **3D Viewport:** Left-drag to orbit, right-drag to pan, scroll to zoom, and hover or click any part to inspect its dimensions and build step.
  - **Toolbar Toggles:** Fade Previous Steps, Dimension Overlays, Exploded View (modular storage separation), Day / Night Lighting (5V USB warm LEDs and bloom), Show Idols, Show Table, Auto-Camera, and Reset View.

- **Materials & Cut-List Dashboard (`#/materials`)**
  - Model-derived Bill of Materials (**32 items**) with Indian craft/hardware-shop sourcing notes, INR price estimates, and a persistent acquisition checklist (`localStorage`).
  - Exact stick cut list computed via 1D bin packing for `6 mm x 12 in` square craft sticks and `4.5 x 0.4 in` standard ice-cream sticks (with 15% spare allowance).
  - Printable cut sheet (`Print Cut Sheet`) and clickable `Step X` links that jump directly to that step in the 3D view.

## Project Structure

- `crib-blueprint.html` — Bundled single-file offline application.
- `crib-blueprint/` — Vite + Three.js source project (`src/model/`, `src/scene/`, `src/ui/`, `scripts/validate.mjs`).

## Development

```bash
cd crib-blueprint
npm install
npm run validate   # Verifies 48 visual steps, 34x18x24 in envelope, and BOM packing
npm run dev        # Local Vite dev server
npm run build      # Bundles single-file ../crib-blueprint.html
```
