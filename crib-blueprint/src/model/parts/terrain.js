import * as THREE from 'three';
import { P, STOCK } from '../units.js';
import { makeMesh, makePart, createSpanStick, getIceCreamStickGeometry } from './partHelper.js';
import { getBaseMaterial } from '../../scene/materials.js';

/**
 * 100% Zero-Foam All-Wood Terrain, Miniature Bethlehem Inn, Side Hay-Awning & Shepherd Overlook Deck
 * Built purely from 6mm square wooden sticks (sq6) and 4.5" ice-cream sticks (ics).
 */
export function buildTerrainParts() {
  const parts = [];
  const woodStages = (startStep) => [
    { step: startStep, matKey: 'woodRaw' },
    { step: 11, matKey: 'woodWalnut' },
    { step: 42, matKey: 'woodWeathered' }
  ];
  const icsStages = (startStep) => [
    { step: startStep, matKey: 'icsRaw' },
    { step: 11, matKey: 'icsWalnut' },
    { step: 42, matKey: 'icsWeathered' }
  ];
  const dummy = new THREE.Object3D();

  // ==================== STEP 8: Lower Courtyard Timber Cribbing & Plank Deck (x 22.4..33.6, z 9.0..16.4, h 0..1.0) ====================
  const l1CribbingGrp = new THREE.Group();
  const l1X0 = 22.4;
  const l1X1 = 33.6;
  const l1Z0 = 9.0;
  const l1Z1 = 16.4;

  // 3 stacked perimeter cribbing tiers (h = 0.125, 0.375, 0.625)
  for (let tier = 0; tier < 3; tier++) {
    const ch = 0.125 + tier * 0.25;
    // Front & back spliced 6.2 + 5.0
    l1CribbingGrp.add(createSpanStick([l1X0, ch, l1Z0], [28.6, ch, l1Z0], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
    l1CribbingGrp.add(createSpanStick([28.6, ch, l1Z0], [l1X1, ch, l1Z0], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
    l1CribbingGrp.add(createSpanStick([l1X0, ch, l1Z1], [28.6, ch, l1Z1], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
    l1CribbingGrp.add(createSpanStick([28.6, ch, l1Z1], [l1X1, ch, l1Z1], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
    // Left & right sides (7.4")
    l1CribbingGrp.add(createSpanStick([l1X0, ch, l1Z0], [l1X0, ch, l1Z1], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
    l1CribbingGrp.add(createSpanStick([l1X1, ch, l1Z0], [l1X1, ch, l1Z1], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  }
  // 5 internal transverse deck joists at h = 0.80"
  for (const jx of [22.4, 25.2, 28.0, 30.8, 33.6]) {
    l1CribbingGrp.add(createSpanStick([jx, 0.80, l1Z0], [jx, 0.80, l1Z1], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  }

  parts.push(
    makePart({
      id: 'terrain_l1_crib_62',
      group: 'terrain_l1',
      step: 8,
      object3D: l1CribbingGrp,
      stages: woodStages(8),
      cut: { stock: 'sq6', length: 6.2, qty: 6, use: 'Courtyard L1 front/rear cribbing (6.2" splice)' },
      label: 'Courtyard L1 Timber Cribbing Frame',
      dimsText: '11.2 × 7.4 × 0.92 in spliced square-stick deck sub-frame',
      explode: [1.5, 1.2, 0],
      staggerOrder: 0
    })
  );
  parts.push(
    makePart({
      id: 'terrain_l1_crib_50',
      group: 'terrain_l1',
      step: 8,
      object3D: new THREE.Group(),
      cut: { stock: 'sq6', length: 5.0, qty: 6, use: 'Courtyard L1 front/rear cribbing (5.0" splice)' },
      label: 'Courtyard L1 Cribbing 5.0 in Splices',
      dimsText: '6 × 5.0 in (12.7 cm)',
      explode: [1.5, 1.2, 0]
    })
  );
  parts.push(
    makePart({
      id: 'terrain_l1_crib_74',
      group: 'terrain_l1',
      step: 8,
      object3D: new THREE.Group(),
      cut: { stock: 'sq6', length: 7.4, qty: 11, use: 'Courtyard L1 side cribs & 5 deck joists' },
      label: 'Courtyard L1 Side Cribs & Joists (7.4 in)',
      dimsText: '11 × 7.4 in (18.8 cm)',
      explode: [1.5, 1.2, 0]
    })
  );

  // Top ICS plank deck (h = 0.96", top at 1.00") + front/left retaining skirt
  const l1DeckGrp = new THREE.Group();
  const l1PlankGeo = getIceCreamStickGeometry(3.7, 0.4, 0.08);
  const l1Inst = new THREE.InstancedMesh(l1PlankGeo, getBaseMaterial('icsRaw'), 48);
  l1Inst.castShadow = true;
  l1Inst.receiveShadow = true;
  l1Inst.userData.defaultMatKey = 'icsRaw';

  let l1i = 0;
  for (let r = 0; r < 16; r++) {
    const pz = 9.25 + r * (6.9 / 15);
    for (const px of [24.28, 28.0, 31.72]) {
      dummy.position.copy(P(px, 0.96, pz));
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      l1Inst.setMatrixAt(l1i++, dummy.matrix);
    }
  }
  l1Inst.instanceMatrix.needsUpdate = true;
  l1DeckGrp.add(l1Inst);

  // Retaining trim planks on front (z=8.95) & left (x=22.35)
  for (const fx of [24.3, 28.0, 31.7]) {
    l1DeckGrp.add(createSpanStick([fx - 1.8, 0.5, 8.95], [fx + 1.8, 0.5, 8.95], 0.08, 0.38, 'icsRaw', false));
  }
  for (const fz of [10.8, 14.5]) {
    l1DeckGrp.add(createSpanStick([22.35, 0.5, fz - 1.7], [22.35, 0.5, fz + 1.7], 0.08, 0.38, 'icsRaw', false));
  }

  parts.push(
    makePart({
      id: 'terrain_l1_deck',
      group: 'terrain_l1',
      step: 8,
      object3D: l1DeckGrp,
      stages: icsStages(8),
      cut: { stock: 'ics', length: 3.7, qty: 53, use: 'Courtyard L1 deck planks (48) & edge skirt (5)' },
      label: 'Courtyard L1 Ice-Cream Stick Plank Deck',
      dimsText: '11.2 × 7.4 in flush planked wooden courtyard at h = 1.0 in',
      explode: [1.5, 1.8, 0],
      staggerOrder: 1
    })
  );

  // ==================== STEP 9: Upper Palm/Inn Deck (x 25.6..33.6, z 12.2..16.4, h 1.0..2.0) + 2 Wooden Box-Steps ====================
  const l2CribbingGrp = new THREE.Group();
  const l2X0 = 25.6;
  const l2X1 = 33.6;
  const l2Z0 = 12.2;
  const l2Z1 = 16.4;

  for (let tier = 0; tier < 3; tier++) {
    const ch = 1.125 + tier * 0.25;
    l2CribbingGrp.add(createSpanStick([l2X0, ch, l2Z0], [l2X1, ch, l2Z0], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
    l2CribbingGrp.add(createSpanStick([l2X0, ch, l2Z1], [l2X1, ch, l2Z1], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
    l2CribbingGrp.add(createSpanStick([l2X0, ch, l2Z0], [l2X0, ch, l2Z1], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
    l2CribbingGrp.add(createSpanStick([l2X1, ch, l2Z0], [l2X1, ch, l2Z1], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  }
  for (const jx of [25.6, 27.6, 29.6, 31.6, 33.6]) {
    l2CribbingGrp.add(createSpanStick([jx, 1.80, l2Z0], [jx, 1.80, l2Z1], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  }

  parts.push(
    makePart({
      id: 'terrain_l2_crib_80',
      group: 'terrain_l2',
      step: 9,
      object3D: l2CribbingGrp,
      stages: woodStages(9),
      cut: { stock: 'sq6', length: 8.0, qty: 6, use: 'Upper Deck L2 front/rear cribbing (8.0")' },
      label: 'Upper Palm & Inn Deck Cribbing (h = 1–2 in)',
      dimsText: '8.0 × 4.2 × 1.0 in stacked square-stick platform',
      explode: [2.0, 2.5, -1.0],
      staggerOrder: 0
    })
  );
  parts.push(
    makePart({
      id: 'terrain_l2_crib_42',
      group: 'terrain_l2',
      step: 9,
      object3D: new THREE.Group(),
      cut: { stock: 'sq6', length: 4.2, qty: 11, use: 'Upper Deck L2 side cribs & 5 joists' },
      label: 'Upper Deck L2 Side Cribs & Joists (4.2 in)',
      dimsText: '11 × 4.2 in (10.7 cm)',
      explode: [2.0, 2.5, -1.0]
    })
  );

  const l2DeckGrp = new THREE.Group();
  const l2PlankGeo = getIceCreamStickGeometry(4.0, 0.4, 0.08);
  const l2Inst = new THREE.InstancedMesh(l2PlankGeo, getBaseMaterial('icsRaw'), 20);
  l2Inst.castShadow = true;
  l2Inst.receiveShadow = true;
  l2Inst.userData.defaultMatKey = 'icsRaw';
  let l2i = 0;
  for (let r = 0; r < 10; r++) {
    const pz = 12.4 + r * (3.8 / 9);
    for (const px of [27.6, 31.6]) {
      dummy.position.copy(P(px, 1.96, pz));
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      l2Inst.setMatrixAt(l2i++, dummy.matrix);
    }
  }
  l2Inst.instanceMatrix.needsUpdate = true;
  l2DeckGrp.add(l2Inst);

  // Trim rails along front (z=12.15) & left (x=25.55)
  for (const fx of [27.6, 31.6]) {
    l2DeckGrp.add(createSpanStick([fx - 1.9, 1.5, 12.15], [fx + 1.9, 1.5, 12.15], 0.08, 0.38, 'icsRaw', false));
  }
  l2DeckGrp.add(createSpanStick([25.55, 1.5, 12.3], [25.55, 1.5, 16.3], 0.08, 0.38, 'icsRaw', false));

  parts.push(
    makePart({
      id: 'terrain_l2_deck',
      group: 'terrain_l2',
      step: 9,
      object3D: l2DeckGrp,
      stages: icsStages(9),
      cut: { stock: 'ics', length: 4.0, qty: 23, use: 'Upper Deck L2 plank top (20) & skirt (3)' },
      label: 'Upper Palm & Inn Plank Deck (h = 2.0 in)',
      dimsText: '8.0 × 4.2 in planked deck atop Courtyard L1',
      explode: [2.0, 3.0, -1.0],
      staggerOrder: 1
    })
  );

  // 2 Wooden Box-Steps leading up to Courtyard L1 (x 22.6..25.0, z 7.6..9.1)
  const stepsGrp = new THREE.Group();
  // Step 1 stringers (h=0.25") + 2 ICS treads
  stepsGrp.add(createSpanStick([22.7, 0.25, 7.7], [22.7, 0.25, 8.4], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  stepsGrp.add(createSpanStick([24.9, 0.25, 7.7], [24.9, 0.25, 8.4], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  stepsGrp.add(createSpanStick([22.6, 0.44, 7.85], [25.0, 0.44, 7.85], 0.38, 0.08, 'icsRaw', true));
  stepsGrp.add(createSpanStick([22.6, 0.44, 8.22], [25.0, 0.44, 8.22], 0.38, 0.08, 'icsRaw', true));
  // Step 2 stringers (h=0.50 & 0.75) + 2 ICS treads
  stepsGrp.add(createSpanStick([22.7, 0.70, 8.35], [22.7, 0.70, 9.05], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  stepsGrp.add(createSpanStick([24.9, 0.70, 8.35], [24.9, 0.70, 9.05], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  stepsGrp.add(createSpanStick([22.6, 0.89, 8.5], [25.0, 0.89, 8.5], 0.38, 0.08, 'icsRaw', true));
  stepsGrp.add(createSpanStick([22.6, 0.89, 8.88], [25.0, 0.89, 8.88], 0.38, 0.08, 'icsRaw', true));

  parts.push(
    makePart({
      id: 'terrain_steps_wood',
      group: 'terrain_steps',
      step: 9,
      object3D: stepsGrp,
      stages: icsStages(9),
      cut: { stock: 'ics', length: 2.4, qty: 6, use: 'Courtyard wooden step treads & risers' },
      label: '2 Wooden Courtyard Box-Steps',
      dimsText: '2.4 in wide × 2 steps rising 0.45 in each at (23.8", 8.3")',
      explode: [1.0, 1.4, 1.0],
      staggerOrder: 2
    })
  );
  parts.push(
    makePart({
      id: 'terrain_steps_sq6',
      group: 'terrain_steps',
      step: 9,
      object3D: new THREE.Group(),
      cut: { stock: 'sq6', length: 1.5, qty: 4, use: 'Wooden step side stringer cleats' },
      label: 'Step Stringer Cleats (1.5 in)',
      dimsText: '4 × 1.5 in (3.8 cm)',
      explode: [1.0, 1.4, 1.0]
    })
  );

  // ==================== STEP 10: Miniature Bethlehem Inn (x 29.4..33.4, z 12.8..16.0, h 2.0..8.8) + Side Hay-Awning ====================
  const innWoodGrp = new THREE.Group();
  const ix0 = 29.4;
  const ix1 = 33.4;
  const iz0 = 12.8;
  const iz1 = 16.0;
  const ih0 = 2.0;
  const ihTop = 8.4;

  // 4 corner posts (6.4" tall)
  for (const [cx, cz] of [[ix0 + 0.12, iz0 + 0.12], [ix1 - 0.12, iz0 + 0.12], [ix0 + 0.12, iz1 - 0.12], [ix1 - 0.12, iz1 - 0.12]]) {
    innWoodGrp.add(createSpanStick([cx, ih0, cz], [cx, ihTop, cz], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  }
  // Bottom & top wall plates + parapet rim
  for (const py of [ih0 + 0.125, ihTop + 0.125, ihTop + 0.42]) {
    innWoodGrp.add(createSpanStick([ix0, py, iz0], [ix1, py, iz0], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
    innWoodGrp.add(createSpanStick([ix0, py, iz1], [ix1, py, iz1], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
    innWoodGrp.add(createSpanStick([ix0, py, iz0], [ix0, py, iz1], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
    innWoodGrp.add(createSpanStick([ix1, py, iz0], [ix1, py, iz1], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  }
  // Cantilevered front pergola (z=11.4..12.8, h=6.2) with 2 slender support posts down to Terrace L2 front edge
  innWoodGrp.add(createSpanStick([29.6, ih0, 12.3], [29.6, 6.2, 12.3], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  innWoodGrp.add(createSpanStick([33.2, ih0, 12.3], [33.2, 6.2, 12.3], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  innWoodGrp.add(createSpanStick([29.5, 6.2, 12.3], [33.3, 6.2, 12.3], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  for (const px of [29.7, 30.8, 32.0, 33.1]) {
    innWoodGrp.add(createSpanStick([px, 6.45, 11.4], [px, 6.45, 12.9], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  }

  parts.push(
    makePart({
      id: 'terrain_inn_frame',
      group: 'terrain_inn',
      step: 10,
      object3D: innWoodGrp,
      stages: woodStages(10),
      cut: { stock: 'sq6', length: 6.4, qty: 4, use: 'Bethlehem Inn corner posts' },
      label: 'Miniature Bethlehem Inn Timber Frame & Pergola',
      dimsText: '4.0 × 3.2 × 6.8 in Inn with front pergola on Terrace L2',
      explode: [2.5, 4.0, -1.5],
      staggerOrder: 0
    })
  );
  parts.push(
    makePart({
      id: 'terrain_inn_plates_40',
      group: 'terrain_inn',
      step: 10,
      object3D: new THREE.Group(),
      cut: { stock: 'sq6', length: 4.0, qty: 11, use: 'Inn plates, pergola beam & 4 pergola rafters (1.8")' },
      label: 'Inn Wall Plates & Pergola Sticks (4.0 in)',
      dimsText: '11 × 4.0 in (10.2 cm)',
      explode: [2.5, 4.0, -1.5]
    })
  );
  parts.push(
    makePart({
      id: 'terrain_inn_posts_42',
      group: 'terrain_inn',
      step: 10,
      object3D: new THREE.Group(),
      cut: { stock: 'sq6', length: 4.2, qty: 2, use: 'Inn front pergola support posts' },
      label: 'Inn Pergola Posts (4.2 in)',
      dimsText: '2 × 4.2 in (10.7 cm)',
      explode: [2.5, 4.0, -1.5]
    })
  );

  // Inn ICS Shiplap Walls + Flat Roof + Closed Plank Door
  const innCladGrp = new THREE.Group();
  for (let r = 0; r < 14; r++) {
    const wy = ih0 + 0.35 + r * 0.42;
    // Back wall (z = 16.02)
    innCladGrp.add(createSpanStick([ix0 + 0.05, wy, iz1 + 0.04], [ix1 - 0.05, wy, iz1 + 0.04], 0.08, 0.38, 'icsRaw', false));
    // Left & Right walls
    innCladGrp.add(createSpanStick([ix0 - 0.04, wy, iz0 + 0.05], [ix0 - 0.04, wy, iz1 - 0.05], 0.08, 0.38, 'icsRaw', false));
    innCladGrp.add(createSpanStick([ix1 + 0.04, wy, iz0 + 0.05], [ix1 + 0.04, wy, iz1 - 0.05], 0.08, 0.38, 'icsRaw', false));

    // Front wall (z = 12.76) with door opening (x 30.2..31.2, h 2.0..4.6) & upper window (x 31.4..32.6, h 5.2..6.6)
    const inDoor = wy >= 2.0 && wy <= 4.6;
    const inWin = wy >= 5.2 && wy <= 6.6;
    if (!inDoor && !inWin) {
      innCladGrp.add(createSpanStick([ix0 + 0.05, wy, iz0 - 0.04], [ix1 - 0.05, wy, iz0 - 0.04], 0.08, 0.38, 'icsRaw', false));
    } else if (inDoor) {
      innCladGrp.add(createSpanStick([ix0 + 0.05, wy, iz0 - 0.04], [30.15, wy, iz0 - 0.04], 0.08, 0.38, 'icsRaw', false));
      innCladGrp.add(createSpanStick([31.25, wy, iz0 - 0.04], [ix1 - 0.05, wy, iz0 - 0.04], 0.08, 0.38, 'icsRaw', false));
    } else {
      innCladGrp.add(createSpanStick([ix0 + 0.05, wy, iz0 - 0.04], [31.35, wy, iz0 - 0.04], 0.08, 0.38, 'icsRaw', false));
      innCladGrp.add(createSpanStick([32.65, wy, iz0 - 0.04], [ix1 - 0.05, wy, iz0 - 0.04], 0.08, 0.38, 'icsRaw', false));
    }
  }
  // Closed plank door ("No Room at the Inn") + window frame
  for (let d = 0; d < 3; d++) {
    const dx = 30.35 + d * 0.35;
    innCladGrp.add(createSpanStick([dx, 2.05, iz0 - 0.02], [dx, 4.55, iz0 - 0.02], 0.08, 0.32, 'icsRaw', false));
  }
  // Flat plank roof at h = 8.48"
  for (let k = 0; k < 8; k++) {
    const rz = iz0 + 0.2 + k * 0.4;
    innCladGrp.add(createSpanStick([ix0 + 0.05, ihTop + 0.08, rz], [ix1 - 0.05, ihTop + 0.08, rz], 0.38, 0.08, 'icsRaw', true));
  }

  parts.push(
    makePart({
      id: 'terrain_inn_walls',
      group: 'terrain_inn',
      step: 10,
      object3D: innCladGrp,
      stages: icsStages(10),
      cut: { stock: 'ics', length: 3.9, qty: 65, use: 'Bethlehem Inn shiplap walls, closed door & flat roof' },
      label: 'Bethlehem Inn Shiplap Walls, Door & Flat Roof',
      dimsText: '65 ice-cream sticks with recessed plank door & upper window frame',
      explode: [2.5, 4.6, -1.5],
      staggerOrder: 0
    })
  );

  // Translucent butter-paper Inn window (lights warmly at Step 39!)
  const innWinMesh = makeMesh(new THREE.BoxGeometry(1.2, 1.4, 0.06), 'lanternPaperOff', false, false);
  innWinMesh.position.copy(P(32.0, 5.9, iz0 - 0.01));
  parts.push(
    makePart({
      id: 'terrain_inn_window',
      group: 'terrain_inn',
      step: 10,
      object3D: innWinMesh,
      stages: [
        { step: 10, matKey: 'lanternPaperOff' },
        { step: 39, matKey: 'lanternPaperOn' }
      ],
      label: 'Bethlehem Inn Butter-Paper Window',
      dimsText: '1.2 × 1.4 in warm backlit window pane',
      explode: [2.5, 4.6, -1.5],
      staggerOrder: 0
    })
  );

  // Side Hay-Awning beside Sanctuary right wall (x 19.7..22.3, z 9.2..13.2, h 0..5.8 — strictly below Sanctuary lattice window h 6.2..9.3)
  const awnWoodGrp = new THREE.Group();
  awnWoodGrp.add(createSpanStick([22.2, 0, 9.3], [22.2, 4.9, 9.3], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  awnWoodGrp.add(createSpanStick([22.2, 0, 13.1], [22.2, 4.9, 13.1], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  awnWoodGrp.add(createSpanStick([22.2, 4.9, 9.2], [22.2, 4.9, 13.2], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  awnWoodGrp.add(createSpanStick([19.75, 5.7, 9.2], [19.75, 5.7, 13.2], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  for (const rz of [9.3, 11.2, 13.1]) {
    awnWoodGrp.add(createSpanStick([19.75, 5.75, rz], [22.4, 4.92, rz], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  }

  parts.push(
    makePart({
      id: 'terrain_hay_awning_frame',
      group: 'terrain_hay_awning',
      step: 10,
      object3D: awnWoodGrp,
      stages: woodStages(10),
      cut: { stock: 'sq6', length: 4.9, qty: 7, use: 'Side Hay-Awning posts (4.9"), beams (4.0") & rafters (2.8")' },
      label: 'Side Hay-Awning Timber Frame',
      dimsText: '2.6 × 4.0 × 5.8 in lean-to shelter beneath Sanctuary window',
      explode: [1.5, 2.2, 0],
      staggerOrder: 1
    })
  );

  const awnRoofGrp = new THREE.Group();
  const awnRoofAngle = Math.atan2(5.75 - 4.92, 22.4 - 19.75); // downward toward +X
  for (let i = 0; i < 9; i++) {
    const pz = 9.4 + i * (3.6 / 8);
    const p1 = makeMesh(getIceCreamStickGeometry(2.85, 0.4, 0.08), 'icsRaw');
    p1.position.copy(P(21.1, 5.42, pz));
    p1.rotation.z = -awnRoofAngle;
    awnRoofGrp.add(p1);
  }

  parts.push(
    makePart({
      id: 'terrain_hay_awning_roof',
      group: 'terrain_hay_awning',
      step: 10,
      object3D: awnRoofGrp,
      stages: icsStages(10),
      cut: { stock: 'ics', length: 2.85, qty: 9, use: 'Side Hay-Awning plank roof' },
      label: 'Side Hay-Awning Plank Roof (9 Sticks)',
      dimsText: '9 ice-cream stick planks spanning x 19.7–22.3"',
      explode: [1.5, 2.8, 0],
      staggerOrder: 1
    })
  );

  // Tucked golden hay bale inside awning (no stain stage so it stays golden hay)
  const hayBale = makeMesh(new THREE.BoxGeometry(1.5, 0.9, 1.9), 'hay');
  hayBale.position.copy(P(20.9, 0.45, 11.2));
  parts.push(
    makePart({
      id: 'terrain_hay_awning_bale',
      group: 'terrain_hay_awning',
      step: 10,
      object3D: hayBale,
      label: 'Tucked Golden Hay Bale Under Awning',
      dimsText: '1.5 × 1.9 × 0.9 in dry straw bale at (20.9", 11.2")',
      explode: [1.5, 1.5, 0],
      staggerOrder: 1
    })
  );

  // ==================== STEP 11: Left Shepherd Overlook Timber Deck (x 0.6..5.0, z 7.2..11.0, h 0..0.75) ====================
  const mdwCribbingGrp = new THREE.Group();
  const mx0 = 0.6;
  const mx1 = 5.0;
  const mz0 = 7.2;
  const mz1 = 11.0;

  for (let tier = 0; tier < 3; tier++) {
    const ch = 0.125 + tier * 0.25;
    mdwCribbingGrp.add(createSpanStick([mx0, ch, mz0], [mx1, ch, mz0], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
    mdwCribbingGrp.add(createSpanStick([mx0, ch, mz1], [mx1, ch, mz1], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
    mdwCribbingGrp.add(createSpanStick([mx0, ch, mz0], [mx0, ch, mz1], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
    mdwCribbingGrp.add(createSpanStick([mx1, ch, mz0], [mx1, ch, mz1], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  }
  for (const jx of [2.0, 3.6]) {
    mdwCribbingGrp.add(createSpanStick([jx, 0.56, mz0], [jx, 0.56, mz1], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  }

  parts.push(
    makePart({
      id: 'terrain_meadow_crib',
      group: 'terrain_meadow',
      step: 11,
      object3D: mdwCribbingGrp,
      stages: woodStages(11),
      cut: { stock: 'sq6', length: 4.4, qty: 14, use: 'Shepherd Overlook curb frame (4.4" & 3.8")' },
      label: 'Shepherd Overlook Timber Curb Frame',
      dimsText: '4.4 × 3.8 × 0.75 in flat-top timber platform (x 0.6–5.0", z 7.2–11.0")',
      explode: [-1.5, 1.5, 0],
      staggerOrder: 0
    })
  );

  const mdwDeckGrp = new THREE.Group();
  const mdwPlankGeo = getIceCreamStickGeometry(2.2, 0.4, 0.08);
  const mdwInst = new THREE.InstancedMesh(mdwPlankGeo, getBaseMaterial('icsRaw'), 18);
  mdwInst.castShadow = true;
  mdwInst.receiveShadow = true;
  mdwInst.userData.defaultMatKey = 'icsRaw';
  let mi = 0;
  for (let r = 0; r < 9; r++) {
    const pz = 7.42 + r * (3.36 / 8);
    for (const px of [1.72, 3.88]) {
      dummy.position.copy(P(px, 0.71, pz));
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      mdwInst.setMatrixAt(mi++, dummy.matrix);
    }
  }
  mdwInst.instanceMatrix.needsUpdate = true;
  mdwDeckGrp.add(mdwInst);

  // 1 front wooden box-step toward sheep pen (x 1.8..3.8, z 6.4..7.2, h 0..0.38)
  mdwDeckGrp.add(createSpanStick([1.8, 0.34, 6.65], [3.8, 0.34, 6.65], 0.38, 0.08, 'icsRaw', true));
  mdwDeckGrp.add(createSpanStick([1.8, 0.34, 7.0], [3.8, 0.34, 7.0], 0.38, 0.08, 'icsRaw', true));

  parts.push(
    makePart({
      id: 'terrain_meadow_deck',
      group: 'terrain_meadow',
      step: 11,
      object3D: mdwDeckGrp,
      stages: icsStages(11),
      cut: { stock: 'ics', length: 2.2, qty: 20, use: 'Shepherd Overlook plank top (18) & front step (2)' },
      label: 'Shepherd Overlook Plank Top & Step',
      dimsText: 'Flat plank deck at h = 0.75 in + front step toward sheep pen',
      explode: [-1.5, 2.0, 0],
      staggerOrder: 1
    })
  );

  return parts;
}
