import * as THREE from 'three';
import { P, STOCK, mulberry32 } from '../units.js';
import { makeMesh, makePart, createSpanStick, getIceCreamStickGeometry } from './partHelper.js';
import { getBaseMaterial } from '../../scene/materials.js';

/**
 * Pure 6mm square wooden stick & 4.5" ice-cream stick Timber-Framed Bethlehem Sanctuary & Angel Loft
 * (Replaces all thermocol/foam in the crib's main structure across Steps 12-17).
 * Footprint: x = 6.5..19.5 (13"), z = 9.0..16.7 (7.7"), h = 0..14.6"
 */
export function buildGrottoParts() {
  const parts = [];
  const woodStages = (startStep) => [
    { step: startStep, matKey: 'woodRaw' },
    { step: 17, matKey: 'woodWalnut' },
    { step: 42, matKey: 'woodWeathered' }
  ];
  const icsStages = (startStep) => [
    { step: startStep, matKey: 'icsRaw' },
    { step: 17, matKey: 'icsWalnut' },
    { step: 42, matKey: 'icsWeathered' }
  ];

  // ==================== STEP 12: Modular Perimeter Sill Frame & 8 Vertical Posts ====================
  const sillGrp = new THREE.Group();
  // Front sill at z=9.0 (8" + 5")
  sillGrp.add(createSpanStick([6.5, 0.125, 9.0], [14.5, 0.125, 9.0], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  sillGrp.add(createSpanStick([14.5, 0.125, 9.0], [19.5, 0.125, 9.0], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  // Rear sill at z=16.7 (8" + 5")
  sillGrp.add(createSpanStick([6.5, 0.125, 16.7], [14.5, 0.125, 16.7], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  sillGrp.add(createSpanStick([14.5, 0.125, 16.7], [19.5, 0.125, 16.7], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  // Left & Right sills (7.7")
  sillGrp.add(createSpanStick([6.5, 0.125, 9.0], [6.5, 0.125, 16.7], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  sillGrp.add(createSpanStick([19.5, 0.125, 9.0], [19.5, 0.125, 16.7], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  // Two locating-peg socket ties at x=9.0 and x=17.0 (from z=12.6 to z=16.7) + peg socket collars around (9,13) & (17,13)
  for (const px of [9.0, 17.0]) {
    sillGrp.add(createSpanStick([px, 0.125, 12.6], [px, 0.125, 16.7], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
    sillGrp.add(createSpanStick([px - 0.35, 0.25, 13.0], [px + 0.35, 0.25, 13.0], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  }

  parts.push(
    makePart({
      id: 'sanctuary_sill_8',
      group: 'sanctuary_base_posts',
      step: 12,
      object3D: sillGrp,
      stages: woodStages(12),
      cut: { stock: 'sq6', length: 8.0, qty: 2, use: 'Sanctuary front & rear sill (8" splice)' },
      label: 'Modular Timber Sill Frame & Peg Sockets',
      dimsText: '13.0 × 7.7 in perimeter sill locking onto locating pegs (9", 13") & (17", 13")',
      explode: [0, 1.5, -2.5],
      staggerOrder: 0
    })
  );
  // Track remaining sill cuts in BOM
  parts.push(
    makePart({
      id: 'sanctuary_sill_5',
      group: 'sanctuary_base_posts',
      step: 12,
      object3D: new THREE.Group(),
      cut: { stock: 'sq6', length: 5.0, qty: 2, use: 'Sanctuary front & rear sill (5" splice)' },
      label: 'Sanctuary Sill 5 in Splices',
      dimsText: '2 × 5.0 in (12.7 cm)',
      explode: [0, 1.5, -2.5],
      staggerOrder: 0
    })
  );
  parts.push(
    makePart({
      id: 'sanctuary_sill_77',
      group: 'sanctuary_base_posts',
      step: 12,
      object3D: new THREE.Group(),
      cut: { stock: 'sq6', length: 7.7, qty: 2, use: 'Sanctuary left & right side sills' },
      label: 'Sanctuary Side Sills (7.7 in)',
      dimsText: '2 × 7.7 in (19.6 cm)',
      explode: [0, 1.5, -2.5],
      staggerOrder: 0
    })
  );
  parts.push(
    makePart({
      id: 'sanctuary_sill_41',
      group: 'sanctuary_base_posts',
      step: 12,
      object3D: new THREE.Group(),
      cut: { stock: 'sq6', length: 4.1, qty: 2, use: 'Locating-peg cross-ties & collars' },
      label: 'Locating-Peg Cross-Ties (4.1 in)',
      dimsText: '2 × 4.1 in (10.4 cm)',
      explode: [0, 1.5, -2.5],
      staggerOrder: 0
    })
  );

  // 8 vertical 12.0 in posts (front corners doubled = 10 total full 12" sticks)
  const postSpecs = [
    { x: 6.5, z: 9.0, doubled: true, name: 'Front-Left Corner Post (Doubled)' },
    { x: 19.5, z: 9.0, doubled: true, name: 'Front-Right Corner Post (Doubled)' },
    { x: 6.5, z: 12.85, doubled: false, name: 'Mid-Left Wall Post' },
    { x: 19.5, z: 12.85, doubled: false, name: 'Mid-Right Wall Post' },
    { x: 6.5, z: 16.7, doubled: false, name: 'Rear-Left Corner Post' },
    { x: 10.8, z: 16.7, doubled: false, name: 'Rear-Center Left Post' },
    { x: 15.2, z: 16.7, doubled: false, name: 'Rear-Center Right Post' },
    { x: 19.5, z: 16.7, doubled: false, name: 'Rear-Right Corner Post' }
  ];

  postSpecs.forEach((ps, idx) => {
    const pGrp = new THREE.Group();
    if (ps.doubled) {
      const s1 = makeMesh(new THREE.BoxGeometry(STOCK.sq6.w, 12.0, STOCK.sq6.w), 'woodRaw');
      s1.position.copy(P(ps.x - 0.13, 6.25, ps.z));
      const s2 = makeMesh(new THREE.BoxGeometry(STOCK.sq6.w, 12.0, STOCK.sq6.w), 'woodRaw');
      s2.position.copy(P(ps.x + 0.13, 6.25, ps.z));
      pGrp.add(s1, s2);
    } else {
      const s = makeMesh(new THREE.BoxGeometry(STOCK.sq6.w, 12.0, STOCK.sq6.w), 'woodRaw');
      s.position.copy(P(ps.x, 6.25, ps.z));
      pGrp.add(s);
    }
    parts.push(
      makePart({
        id: `sanctuary_post_${idx}`,
        group: 'sanctuary_base_posts',
        step: 12,
        object3D: pGrp,
        stages: woodStages(12),
        cut: { stock: 'sq6', length: 12.0, qty: ps.doubled ? 2 : 1, use: ps.name },
        label: ps.name,
        dimsText: `${ps.doubled ? '2 × ' : ''}12.0 in (30.5 cm) full stick`,
        explode: [0, 2.5, -2.5],
        staggerOrder: idx + 1
      })
    );
  });

  // ==================== STEP 13: Top Plates, Mid Rails & 6 Diagonal Wind-Braces ====================
  const railsGrp = new THREE.Group();
  // Top plates at h = 12.375
  railsGrp.add(createSpanStick([6.5, 12.375, 9.0], [14.5, 12.375, 9.0], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  railsGrp.add(createSpanStick([14.5, 12.375, 9.0], [19.5, 12.375, 9.0], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  railsGrp.add(createSpanStick([6.5, 12.375, 16.7], [14.5, 12.375, 16.7], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  railsGrp.add(createSpanStick([14.5, 12.375, 16.7], [19.5, 12.375, 16.7], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  railsGrp.add(createSpanStick([6.5, 12.375, 9.0], [6.5, 12.375, 16.7], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  railsGrp.add(createSpanStick([19.5, 12.375, 9.0], [19.5, 12.375, 16.7], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  // Mid rails at h = 6.0 (rear & sides)
  railsGrp.add(createSpanStick([6.5, 6.0, 16.7], [14.5, 6.0, 16.7], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  railsGrp.add(createSpanStick([14.5, 6.0, 16.7], [19.5, 6.0, 16.7], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  railsGrp.add(createSpanStick([6.5, 6.0, 9.0], [6.5, 6.0, 16.7], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  railsGrp.add(createSpanStick([19.5, 6.0, 9.0], [19.5, 6.0, 16.7], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));

  parts.push(
    makePart({
      id: 'sanctuary_rails_8',
      group: 'sanctuary_rails_braces',
      step: 13,
      object3D: railsGrp,
      stages: woodStages(13),
      cut: { stock: 'sq6', length: 8.0, qty: 3, use: 'Sanctuary top plates & rear mid-rail (8" splice)' },
      label: 'Top Wall Plates & Mid-Height Structural Rails',
      dimsText: 'Top plates at h = 12.4 in, mid rails at h = 6.0 in',
      explode: [0, 3.5, -2.5],
      staggerOrder: 0
    })
  );
  parts.push(
    makePart({
      id: 'sanctuary_rails_5',
      group: 'sanctuary_rails_braces',
      step: 13,
      object3D: new THREE.Group(),
      cut: { stock: 'sq6', length: 5.0, qty: 3, use: 'Sanctuary top plates & rear mid-rail (5" splice)' },
      label: 'Sanctuary Rail 5 in Splices',
      dimsText: '3 × 5.0 in (12.7 cm)',
      explode: [0, 3.5, -2.5],
      staggerOrder: 0
    })
  );
  parts.push(
    makePart({
      id: 'sanctuary_rails_77',
      group: 'sanctuary_rails_braces',
      step: 13,
      object3D: new THREE.Group(),
      cut: { stock: 'sq6', length: 7.7, qty: 4, use: 'Side top plates & side mid-rails' },
      label: 'Sanctuary Side Plates & Rails (7.7 in)',
      dimsText: '4 × 7.7 in (19.6 cm)',
      explode: [0, 3.5, -2.5],
      staggerOrder: 0
    })
  );

  // 6 diagonal 45° wind braces (4.5 in each)
  const bracesGrp = new THREE.Group();
  const diagSpecs = [
    [[6.5, 12.2, 9.1], [6.5, 9.02, 12.28]],
    [[6.5, 12.2, 16.6], [6.5, 9.02, 13.42]],
    [[19.5, 12.2, 9.1], [19.5, 9.02, 12.28]],
    [[19.5, 12.2, 16.6], [19.5, 9.02, 13.42]],
    [[6.6, 12.2, 16.7], [9.78, 9.02, 16.7]],
    [[19.4, 12.2, 16.7], [16.22, 9.02, 16.7]]
  ];
  for (const [b1, b2] of diagSpecs) {
    bracesGrp.add(createSpanStick(b1, b2, STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  }
  parts.push(
    makePart({
      id: 'sanctuary_braces',
      group: 'sanctuary_rails_braces',
      step: 13,
      object3D: bracesGrp,
      stages: woodStages(13),
      cut: { stock: 'sq6', length: 4.5, qty: 6, use: '45° timber corner wind-braces' },
      label: '6 Diagonal Timber Wind-Braces (4.5 in)',
      dimsText: '6 × 4.5 in (11.4 cm) mitered corner braces',
      explode: [0, 3.2, -2.5],
      staggerOrder: 1
    })
  );

  // ==================== STEP 14: Ice-Cream Stick Shiplap Walls & Lattice Side Windows ====================
  // Back wall (z = 16.86): 3 columns × 28 rows = 84 ICS (leaving center vertical slot gap behind z=16.86 for LED wire)
  const backWallGrp = new THREE.Group();
  const backPlankGeo = getIceCreamStickGeometry(4.15, 0.4, 0.08);
  const backCols = [8.62, 13.0, 17.38];
  const backRows = 28;
  const backInst = new THREE.InstancedMesh(backPlankGeo, getBaseMaterial('icsRaw'), backCols.length * backRows);
  backInst.castShadow = true;
  backInst.receiveShadow = true;
  backInst.userData.defaultMatKey = 'icsRaw';

  const dummy = new THREE.Object3D();
  let bi = 0;
  for (let r = 0; r < backRows; r++) {
    const h = 0.46 + r * 0.42;
    for (let c = 0; c < backCols.length; c++) {
      dummy.position.copy(P(backCols[c], h, 16.86));
      dummy.rotation.set(Math.PI / 2, 0, 0); // flat face along Z wall
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      backInst.setMatrixAt(bi++, dummy.matrix);
    }
  }
  backInst.instanceMatrix.needsUpdate = true;
  backWallGrp.add(backInst);

  parts.push(
    makePart({
      id: 'sanctuary_wall_back',
      group: 'sanctuary_plank_walls',
      step: 14,
      object3D: backWallGrp,
      stages: icsStages(14),
      cut: { stock: 'ics', length: 4.15, qty: 84, use: 'Rear shiplap plank wall (3 cols × 28 rows)' },
      label: 'Rear Ice-Cream Stick Shiplap Wall (84 Sticks)',
      dimsText: '13.0 × 11.8 in horizontal plank cladding + hidden wire routing',
      explode: [0, 2.0, -4.5],
      staggerOrder: 0
    })
  );

  // Helper to build Left (x=6.34) and Right (x=19.66) shiplap side walls with X-lattice windows
  function buildSideWall(wallX, sideSign) {
    const wGrp = new THREE.Group();
    const zCols = [10.95, 14.75]; // 2 cols spanning 9.1..16.6 (each stick ~3.7 in)
    const sidePlankGeo = getIceCreamStickGeometry(3.7, 0.4, 0.08);
    // Rows 0..13 below window (h=0.46..5.92), Rows 22..27 above window (h=9.70..11.80)
    const fullRowIndices = [];
    for (let r = 0; r <= 13; r++) fullRowIndices.push(r);
    for (let r = 22; r <= 27; r++) fullRowIndices.push(r);

    const wallInst = new THREE.InstancedMesh(sidePlankGeo, getBaseMaterial('icsRaw'), fullRowIndices.length * 2);
    wallInst.castShadow = true;
    wallInst.receiveShadow = true;
    wallInst.userData.defaultMatKey = 'icsRaw';

    let wi = 0;
    for (const r of fullRowIndices) {
      const h = 0.46 + r * 0.42;
      for (const zc of zCols) {
        dummy.position.copy(P(wallX, h, zc));
        dummy.rotation.set(0, Math.PI / 2, 0);
        dummy.rotateX(Math.PI / 2);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        wallInst.setMatrixAt(wi++, dummy.matrix);
      }
    }
    wallInst.instanceMatrix.needsUpdate = true;
    wGrp.add(wallInst);

    // Flanking short side strips beside window (z=9.1..11.35 and z=14.35..16.6, rows 14..21)
    const shortGeo = getIceCreamStickGeometry(2.2, 0.4, 0.08);
    const shortInst = new THREE.InstancedMesh(shortGeo, getBaseMaterial('icsRaw'), 16);
    shortInst.castShadow = true;
    shortInst.receiveShadow = true;
    shortInst.userData.defaultMatKey = 'icsRaw';
    let si = 0;
    for (let r = 14; r <= 21; r++) {
      const h = 0.46 + r * 0.42;
      for (const sz of [10.22, 15.48]) {
        dummy.position.copy(P(wallX, h, sz));
        dummy.rotation.set(0, Math.PI / 2, 0);
        dummy.rotateX(Math.PI / 2);
        dummy.updateMatrix();
        shortInst.setMatrixAt(si++, dummy.matrix);
      }
    }
    shortInst.instanceMatrix.needsUpdate = true;
    wGrp.add(shortInst);

    // Framed Window Trim + X-Lattice Mullions (z=11.4..14.3, h=6.2..9.3)
    const frameX = wallX + sideSign * 0.08;
    wGrp.add(createSpanStick([frameX, 6.2, 11.4], [frameX, 6.2, 14.3], 0.1, 0.32, 'icsRaw', false));
    wGrp.add(createSpanStick([frameX, 9.3, 11.4], [frameX, 9.3, 14.3], 0.1, 0.32, 'icsRaw', false));
    wGrp.add(createSpanStick([frameX, 6.2, 11.4], [frameX, 9.3, 11.4], 0.1, 0.32, 'icsRaw', false));
    wGrp.add(createSpanStick([frameX, 6.2, 14.3], [frameX, 9.3, 14.3], 0.1, 0.32, 'icsRaw', false));
    // X-lattice crossbars inside window
    wGrp.add(createSpanStick([frameX, 6.25, 11.45], [frameX, 9.25, 14.25], 0.08, 0.22, 'icsRaw', false));
    wGrp.add(createSpanStick([frameX, 6.25, 14.25], [frameX, 9.25, 11.45], 0.08, 0.22, 'icsRaw', false));

    return wGrp;
  }

  parts.push(
    makePart({
      id: 'sanctuary_wall_left',
      group: 'sanctuary_plank_walls',
      step: 14,
      object3D: buildSideWall(6.34, -1),
      stages: icsStages(14),
      cut: { stock: 'ics', length: 3.7, qty: 46, use: 'Left side plank wall & lattice window' },
      label: 'Left Plank Wall + Lattice Window (46 Sticks)',
      dimsText: '7.5 × 11.8 in cladding with 2.9 × 3.1 in X-lattice window',
      explode: [-3.5, 2.0, -2.5],
      staggerOrder: 1
    })
  );
  parts.push(
    makePart({
      id: 'sanctuary_wall_right',
      group: 'sanctuary_plank_walls',
      step: 14,
      object3D: buildSideWall(19.66, 1),
      stages: icsStages(14),
      cut: { stock: 'ics', length: 3.7, qty: 46, use: 'Right side plank wall & lattice window' },
      label: 'Right Plank Wall + Lattice Window (46 Sticks)',
      dimsText: '7.5 × 11.8 in cladding with 2.9 × 3.1 in X-lattice window',
      explode: [3.5, 2.0, -2.5],
      staggerOrder: 2
    })
  );

  // ==================== STEP 15: 3 Faceted Timber Arch Ribs + 24 Ceiling Purlin Slats ====================
  const archZs = [9.05, 12.85, 16.55];
  const archSegs = 7;
  const archPts = [];
  for (let i = 0; i <= archSegs; i++) {
    const t = Math.PI * (1 - i / archSegs);
    archPts.push([13.0 + Math.cos(t) * 6.35, 6.5 + Math.sin(t) * 4.3]);
  }

  archZs.forEach((az, rIdx) => {
    const ribGrp = new THREE.Group();
    for (let i = 0; i < archSegs; i++) {
      const [x0, h0] = archPts[i];
      const [x1, h1] = archPts[i + 1];
      ribGrp.add(createSpanStick([x0, h0, az], [x1, h1, az], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
    }
    // 3 vertical truss struts connecting arch to top tie at h = 12.375
    for (const sx of [9.5, 13.0, 16.5]) {
      const archH = 6.5 + Math.sqrt(Math.max(0, 1 - Math.pow((sx - 13.0) / 6.35, 2))) * 4.3;
      ribGrp.add(createSpanStick([sx, archH, az], [sx, 12.3, az], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
    }

    parts.push(
      makePart({
        id: `sanctuary_arch_${rIdx}`,
        group: 'sanctuary_arch_ribs',
        step: 15,
        object3D: ribGrp,
        stages: woodStages(15),
        cut: { stock: 'sq6', length: 2.5, qty: 7, use: `Faceted arch rib #${rIdx + 1} (7 mitered chords)` },
        label: `Faceted Timber Arch Rib #${rIdx + 1} (z = ${az}")`,
        dimsText: '12.7 in span, crown h = 10.8 in + 3 vertical truss struts',
        explode: [0, 4.0, -2.5],
        staggerOrder: rIdx
      })
    );
  });

  // Track 9 vertical arch-to-tie struts (3 × 3 ribs, ~2.1 in avg)
  parts.push(
    makePart({
      id: 'sanctuary_arch_struts',
      group: 'sanctuary_arch_ribs',
      step: 15,
      object3D: new THREE.Group(),
      cut: { stock: 'sq6', length: 2.2, qty: 9, use: 'Arch-to-top-plate vertical truss struts' },
      label: 'Arch Vertical Truss Struts (2.2 in)',
      dimsText: '9 × 2.2 in (5.6 cm)',
      explode: [0, 4.0, -2.5],
      staggerOrder: 0
    })
  );

  // 28 longitudinal ICS ceiling purlin slats sitting flush on outer face of the 7 faceted arch chords (2 slats per chord × 2 Z-bays)
  const purlinGrp = new THREE.Group();
  const purlinGeo = getIceCreamStickGeometry(3.85, 0.4, 0.08);
  const slatCount = archSegs * 2 * 2;
  const purlinInst = new THREE.InstancedMesh(purlinGeo, getBaseMaterial('icsRaw'), slatCount);
  purlinInst.castShadow = true;
  purlinInst.receiveShadow = true;
  purlinInst.userData.defaultMatKey = 'icsRaw';
  let pi = 0;
  for (let i = 0; i < archSegs; i++) {
    const [x0, h0] = archPts[i];
    const [x1, h1] = archPts[i + 1];
    const dx = x1 - x0;
    const dh = h1 - h0;
    const segLen = Math.hypot(dx, dh);
    const tx = dx / segLen;
    const th = dh / segLen;
    // Outward normal in (x, h) pointing away from arch interior
    const nx = -th;
    const nh = tx;
    const tiltZ = Math.atan2(dh, dx);
    const mx = (x0 + x1) * 0.5;
    const mh = (h0 + h1) * 0.5;

    for (const tangOff of [-0.55, 0.55]) {
      const px = mx + tx * tangOff + nx * 0.165;
      const ph = mh + th * tangOff + nh * 0.165;
      for (const pz of [10.95, 14.70]) {
        dummy.position.copy(P(px, ph, pz));
        dummy.rotation.set(0, Math.PI / 2, 0);
        dummy.rotateX(-tiltZ);
        dummy.updateMatrix();
        purlinInst.setMatrixAt(pi++, dummy.matrix);
      }
    }
  }
  purlinInst.instanceMatrix.needsUpdate = true;
  purlinGrp.add(purlinInst);

  parts.push(
    makePart({
      id: 'sanctuary_arch_slats',
      group: 'sanctuary_arch_ribs',
      step: 15,
      object3D: purlinGrp,
      stages: icsStages(15),
      cut: { stock: 'ics', length: 3.85, qty: 28, use: 'Vaulted ceiling purlin slats (flush on arch chords)' },
      label: '28 Vaulted Ceiling Slats (Ice-Cream Sticks)',
      dimsText: '2 courses × 14 slats seated flush along the 7 arch chord faces',
      explode: [0, 4.8, -2.5],
      staggerOrder: 3
    })
  );

  // ==================== STEP 16: Upper Angel Loft Trusses, Flat Deck & Shingled Roof Cheeks ====================
  const loftTrussGrp = new THREE.Group();
  const trussZs = [9.0, 11.5, 14.1, 16.6];
  for (const tz of trussZs) {
    // Left sloped rafter (6.4, 12.5) -> (9.6, 13.85) = 3.47 in
    loftTrussGrp.add(createSpanStick([6.4, 12.5, tz], [9.6, 13.85, tz], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
    // Right sloped rafter (19.6, 12.5) -> (16.4, 13.85) = 3.47 in
    loftTrussGrp.add(createSpanStick([19.6, 12.5, tz], [16.4, 13.85, tz], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
    // Flat loft ridge joist (9.6, 13.85) -> (16.4, 13.85) = 6.8 in
    loftTrussGrp.add(createSpanStick([9.6, 13.85, tz], [16.4, 13.85, tz], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  }
  // 2 longitudinal loft purlins along x=9.6 and x=16.4 (7.8 in each)
  loftTrussGrp.add(createSpanStick([9.6, 13.85, 8.9], [9.6, 13.85, 16.7], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));
  loftTrussGrp.add(createSpanStick([16.4, 13.85, 8.9], [16.4, 13.85, 16.7], STOCK.sq6.w, STOCK.sq6.h, 'woodRaw'));

  parts.push(
    makePart({
      id: 'sanctuary_loft_trusses',
      group: 'sanctuary_loft_roof',
      step: 16,
      object3D: loftTrussGrp,
      stages: woodStages(16),
      cut: { stock: 'sq6', length: 3.6, qty: 8, use: 'Clerestory loft side rafters' },
      label: '4 Clerestory Angel-Loft Timber Trusses',
      dimsText: '4 trusses rising from h = 12.5" to flat loft deck h = 13.85"',
      explode: [0, 5.5, -2.5],
      staggerOrder: 0
    })
  );
  parts.push(
    makePart({
      id: 'sanctuary_loft_joists',
      group: 'sanctuary_loft_roof',
      step: 16,
      object3D: new THREE.Group(),
      cut: { stock: 'sq6', length: 6.8, qty: 4, use: 'Flat Angel-Loft cross joists' },
      label: 'Angel Loft Joists (6.8 in)',
      dimsText: '4 × 6.8 in (17.3 cm)',
      explode: [0, 5.5, -2.5],
      staggerOrder: 0
    })
  );
  parts.push(
    makePart({
      id: 'sanctuary_loft_purlins',
      group: 'sanctuary_loft_roof',
      step: 16,
      object3D: new THREE.Group(),
      cut: { stock: 'sq6', length: 7.8, qty: 2, use: 'Angel Loft longitudinal edge purlins' },
      label: 'Angel Loft Edge Purlins (7.8 in)',
      dimsText: '2 × 7.8 in (19.8 cm)',
      explode: [0, 5.5, -2.5],
      staggerOrder: 0
    })
  );

  // Flat Angel Loft floor (x = 9.5..16.5, z = 9.3..15.8, top at h = 14.0") + low rear/side balustrade
  const loftDeckGrp = new THREE.Group();
  const deckGeo = getIceCreamStickGeometry(4.0, 0.4, 0.08);
  const deckInst = new THREE.InstancedMesh(deckGeo, getBaseMaterial('icsRaw'), 32);
  deckInst.castShadow = true;
  deckInst.receiveShadow = true;
  deckInst.userData.defaultMatKey = 'icsRaw';
  let di = 0;
  for (let c = 0; c < 16; c++) {
    const dx = 9.65 + c * (6.7 / 15);
    for (const dz of [10.95, 14.25]) {
      dummy.position.copy(P(dx, 13.96, dz));
      dummy.rotation.set(0, Math.PI / 2, 0);
      dummy.updateMatrix();
      deckInst.setMatrixAt(di++, dummy.matrix);
    }
  }
  deckInst.instanceMatrix.needsUpdate = true;
  loftDeckGrp.add(deckInst);

  // Low rustic balustrade along left, right & back of Angel Loft (open at front so Kneeling Angel is unobstructed)
  loftDeckGrp.add(createSpanStick([9.6, 14.52, 9.4], [9.6, 14.52, 15.8], 0.1, 0.3, 'icsRaw', false));
  loftDeckGrp.add(createSpanStick([16.4, 14.52, 9.4], [16.4, 14.52, 15.8], 0.1, 0.3, 'icsRaw', false));
  loftDeckGrp.add(createSpanStick([9.6, 14.52, 15.8], [16.4, 14.52, 15.8], 0.1, 0.3, 'icsRaw', false));
  for (const bx of [9.6, 16.4]) {
    for (const bz of [9.6, 11.7, 13.8, 15.7]) {
      loftDeckGrp.add(createSpanStick([bx, 14.0, bz], [bx, 14.6, bz], 0.1, 0.25, 'icsRaw', false));
    }
  }
  for (const rx of [11.8, 14.2]) {
    loftDeckGrp.add(createSpanStick([rx, 14.0, 15.8], [rx, 14.6, 15.8], 0.1, 0.25, 'icsRaw', false));
  }

  parts.push(
    makePart({
      id: 'sanctuary_loft_deck',
      group: 'sanctuary_loft_roof',
      step: 16,
      object3D: loftDeckGrp,
      stages: icsStages(16),
      cut: { stock: 'ics', length: 4.0, qty: 42, use: 'Flat Angel Loft floorboards & balustrade' },
      label: 'Angel Loft Deck & Rustic Balustrade (h = 14 in)',
      dimsText: '7.0 × 6.5 in flat platform at h = 14.0 in + 0.6 in side rails',
      explode: [0, 6.5, -2.5],
      staggerOrder: 1
    })
  );

  // Shingled wooden roof cheeks (left x=5.7..9.6, right x=16.4..20.3, 3 overlapping shake courses × 12 per side = 72 ICS)
  const roofCheekGrp = new THREE.Group();
  const shakeGeo = getIceCreamStickGeometry(2.1, 0.4, 0.08);
  const shakeInst = new THREE.InstancedMesh(shakeGeo, getBaseMaterial('icsRaw'), 72);
  shakeInst.castShadow = true;
  shakeInst.receiveShadow = true;
  shakeInst.userData.defaultMatKey = 'icsRaw';

  const cheekAngle = Math.atan2(13.95 - 12.35, 9.6 - 5.7); // ~22.3 deg
  let shi = 0;
  for (const side of [-1, 1]) {
    for (let course = 0; course < 3; course++) {
      const t = (course + 0.5) / 3; // 0 = outer eave, 1 = loft edge
      const xCenter = side === -1 ? 6.0 + t * 3.4 : 20.0 - t * 3.4;
      const hCenter = 12.48 + t * 1.48 + course * 0.06;
      for (let k = 0; k < 12; k++) {
        const pz = 9.0 + (k / 11) * 7.6;
        dummy.position.copy(P(xCenter, hCenter, pz));
        dummy.rotation.set(0, 0, side === -1 ? cheekAngle : -cheekAngle);
        dummy.updateMatrix();
        shakeInst.setMatrixAt(shi++, dummy.matrix);
      }
    }
  }
  shakeInst.instanceMatrix.needsUpdate = true;
  roofCheekGrp.add(shakeInst);

  parts.push(
    makePart({
      id: 'sanctuary_roof_cheeks',
      group: 'sanctuary_loft_roof',
      step: 16,
      object3D: roofCheekGrp,
      stages: icsStages(16),
      cut: { stock: 'ics', length: 2.1, qty: 72, use: 'Upper roof cheek shake shingles (2 sides × 36)' },
      label: 'Shingled Wooden Roof Cheeks (72 Shakes)',
      dimsText: '3 overlapping ice-cream-stick shake courses on left & right eaves',
      explode: [0, 7.6, -2.5],
      staggerOrder: 2
    })
  );

  // ==================== STEP 17: Barn Plank Floor & Full Walnut Timber Stain ====================
  const floorGrp = new THREE.Group();
  const floorGeo = getIceCreamStickGeometry(4.1, 0.4, 0.08);
  const floorInst = new THREE.InstancedMesh(floorGeo, getBaseMaterial('icsWalnut'), 45);
  floorInst.castShadow = false;
  floorInst.receiveShadow = true;
  floorInst.userData.defaultMatKey = 'icsWalnut';

  let fi = 0;
  const fCols = [8.75, 13.0, 17.25];
  for (let r = 0; r < 15; r++) {
    const fz = 9.4 + r * (6.9 / 14);
    for (const fx of fCols) {
      dummy.position.copy(P(fx, 0.06, fz));
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      floorInst.setMatrixAt(fi++, dummy.matrix);
    }
  }
  floorInst.instanceMatrix.needsUpdate = true;
  floorGrp.add(floorInst);

  parts.push(
    makePart({
      id: 'sanctuary_floor_planks',
      group: 'sanctuary_floor_finish',
      step: 17,
      object3D: floorGrp,
      stages: [
        { step: 17, matKey: 'icsWalnut' },
        { step: 42, matKey: 'icsWeathered' }
      ],
      cut: { stock: 'ics', length: 4.1, qty: 45, use: 'Interior wooden barn plank floor' },
      label: 'Stained Timber Barn Plank Floor (45 Sticks)',
      dimsText: '12.6 × 7.2 in walnut-stained ice-cream stick floorboards',
      explode: [0, 0.8, -2.5]
    })
  );

  return parts;
}
