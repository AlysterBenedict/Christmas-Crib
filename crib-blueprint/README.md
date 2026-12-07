# Wooden Bethlehem Sanctuary Crib — 3D Blueprint & Build Studio

An interactive, single-file offline Three.js blueprint and step-by-step assembly guide tailored for a **34 × 18 in** display table (max height **24 in**) where the entire crib—stepped wooden courtyard decks, Miniature Bethlehem Inn with pergola & backlit window, Side Hay-Awning, arched timber Sanctuary, Angel Loft, lean-to stable, and fence—is built **100% zero-foam** purely from craft-grade **6 mm × 12 in** square wooden sticks and **4.5 × 0.4 in** ice-cream sticks.

## Quick Start (Offline)
Double-click **`crib-blueprint.html`** in the parent folder — it opens directly in Chrome, Edge, or Firefox with zero internet or server required.

## Controls & Features
- **3D Step-by-Step Assembly (`#/assembly`)**:
  - **Next step / Prev / Timeline Slider** (`←` / `→`, `Home` / `End`, `Space` to auto-play): walks through all **48 visual steps** across 10 phases.
  - **Orbit / Pan / Zoom**: Left-drag to orbit, right-drag to pan, scroll to zoom, hover or click any part to inspect its dimensions and step.
  - **Toolbar Toggles**: Fade Previous Steps, Dimension Lines, Exploded View (inspect modular storage lift-apart), Day / Night Lighting (5 V USB warm LEDs + bloom), Show Idols, Show Table, and Auto-Camera.
- **Materials & Cut-List Dashboard (`#/materials`)**:
  - Live-computed Bill of Materials (using 1D bin packing for square sticks and exact ice-cream stick counts + 15% spares).
  - Persistent buy checklist (`localStorage`), Indian craft/hardware shop hints, ₹ price estimates, printable cut sheet (`🖨 Print Cut Sheet`), and clickable **Step X** links that jump straight to that step in 3D.

## Development Commands
```bash
npm install
npm run validate   # Verifies 48 visual steps, 34x18x24 in envelope, and BOM packing
npm run dev        # Local Vite dev server
npm run build      # Bundles single offline ../crib-blueprint.html
```
