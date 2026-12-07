import * as THREE from 'three';
import { P, STOCK } from '../units.js';
import { makeMesh, makePart, createSpanStick, getIceCreamStickGeometry } from './partHelper.js';

export function buildPropsParts() {
  const parts = [];

  // Step 32: V-Trough Manger at (13, 0, 8), 4.5 L x 2 W x 2.2 H (~16 ICS sticks + hay)
  const mangerGrp = new THREE.Group();
  const mx = 13.0;
  const mz = 8.0;
  // 2 X-leg frames at x = 11.2 and x = 14.8 (each uses 2 sticks cut to ~2.8 in)
  for (const lx of [mx - 1.8, mx + 1.8]) {
    mangerGrp.add(createSpanStick([lx, 0.05, mz - 0.9], [lx, 2.05, mz + 0.9], 0.35, 0.08, 'icsWalnut', true));
    mangerGrp.add(createSpanStick([lx, 0.05, mz + 0.9], [lx, 2.05, mz - 0.9], 0.35, 0.08, 'icsWalnut', true));
  }
  // 2 sloped V-trough walls (each built of 4 parallel 4.5" sticks)
  for (let s = 0; s < 4; s++) {
    const t = s / 3;
    const h = 1.15 + t * 0.9;
    const dz = 0.12 + t * 0.85;
    const slatF = makeMesh(getIceCreamStickGeometry(4.5, 0.38, 0.08), 'icsWalnut');
    slatF.position.copy(P(mx, h, mz - dz));
    slatF.rotation.x = 0.72;
    const slatB = makeMesh(getIceCreamStickGeometry(4.5, 0.38, 0.08), 'icsWalnut');
    slatB.position.copy(P(mx, h, mz + dz));
    slatB.rotation.x = -0.72;
    mangerGrp.add(slatF, slatB);
  }
  // Hay cushion inside manger
  const hayBed = makeMesh(new THREE.BoxGeometry(3.8, 0.45, 1.35), 'hay');
  hayBed.position.copy(P(mx, 1.55, mz));
  mangerGrp.add(hayBed);

  parts.push(
    makePart({
      id: 'prop_manger',
      group: 'prop_manger',
      step: 32,
      object3D: mangerGrp,
      stages: [
        { step: 32, matKey: 'icsWalnut' },
        { step: 42, matKey: 'icsWeathered' }
      ],
      cut: { stock: 'ics', length: 4.5, qty: 16, use: 'V-trough manger (X-legs + trough slats)' },
      label: 'Wooden V-Trough Manger + Hay Bed',
      dimsText: '4.5 L × 2.0 W × 2.2 H in at (13", 8")',
      explode: [0, 2.0, 2.0]
    })
  );

  // Step 33: Sheep Pen (x 0.75..6.0, z 1.0..6.0, right side gate gap at z 2.75..4.25)
  // Staggered into 3 parts: posts -> rails -> X-braces
  const penPostsGrp = new THREE.Group();
  const penRailsGrp = new THREE.Group();
  const penBracesGrp = new THREE.Group();

  // Fence bays: [x0, z0, x1, z1]
  const fenceBays = [
    [0.75, 1.0, 3.35, 1.0],
    [3.35, 1.0, 6.0, 1.0], // front
    [0.75, 1.0, 0.75, 3.5],
    [0.75, 3.5, 0.75, 6.0], // left
    [0.75, 6.0, 3.35, 6.0],
    [3.35, 6.0, 6.0, 6.0], // back
    [6.0, 1.0, 6.0, 2.75], // right front (leaves gate gap 2.75..4.25)
    [6.0, 4.25, 6.0, 6.0] // right back
  ];

  const postCoords = [
    [0.75, 1.0],
    [3.35, 1.0],
    [6.0, 1.0],
    [0.75, 3.5],
    [0.75, 6.0],
    [3.35, 6.0],
    [6.0, 6.0],
    [6.0, 2.75],
    [6.0, 4.25]
  ];

  for (const [px, pz] of postCoords) {
    const post = makeMesh(getIceCreamStickGeometry(3.0, 0.4, 0.08), 'icsRaw');
    post.rotation.z = Math.PI / 2;
    post.position.copy(P(px, 1.5, pz));
    penPostsGrp.add(post);
  }

  for (const [x0, z0, x1, z1] of fenceBays) {
    // 2 rails at h=0.75 and h=2.35
    penRailsGrp.add(createSpanStick([x0, 0.75, z0], [x1, 0.75, z1], 0.08, 0.36, 'icsRaw', false));
    penRailsGrp.add(createSpanStick([x0, 2.35, z0], [x1, 2.35, z1], 0.08, 0.36, 'icsRaw', false));
    // X-braces between h=0.75 and h=2.35
    penBracesGrp.add(createSpanStick([x0, 0.75, z0], [x1, 2.35, z1], 0.08, 0.28, 'icsRaw', false));
    penBracesGrp.add(createSpanStick([x0, 2.35, z0], [x1, 0.75, z1], 0.08, 0.28, 'icsRaw', false));
  }

  parts.push(
    makePart({
      id: 'prop_pen_posts',
      group: 'prop_pen',
      step: 33,
      object3D: penPostsGrp,
      stages: [
        { step: 33, matKey: 'icsRaw' },
        { step: 42, matKey: 'icsWeathered' }
      ],
      cut: { stock: 'ics', length: 3.0, qty: 9, use: 'Sheep pen fence posts' },
      label: 'Sheep Pen Fence Posts (9 × 3 in)',
      dimsText: '9 cut ice-cream sticks around x 0.75–6", z 1–6"',
      explode: [-2.0, 1.5, 2.0],
      staggerOrder: 0
    })
  );
  parts.push(
    makePart({
      id: 'prop_pen_rails',
      group: 'prop_pen',
      step: 33,
      object3D: penRailsGrp,
      stages: [
        { step: 33, matKey: 'icsRaw' },
        { step: 42, matKey: 'icsWeathered' }
      ],
      cut: { stock: 'ics', length: 2.6, qty: 16, use: 'Sheep pen top & bottom rails' },
      label: 'Sheep Pen Horizontal Rails (8 Bays)',
      dimsText: '16 rails leaving 1.5 in gate facing stable',
      explode: [-2.0, 2.5, 2.0],
      staggerOrder: 1
    })
  );
  parts.push(
    makePart({
      id: 'prop_pen_braces',
      group: 'prop_pen',
      step: 33,
      object3D: penBracesGrp,
      stages: [
        { step: 33, matKey: 'icsRaw' },
        { step: 42, matKey: 'icsWeathered' }
      ],
      cut: { stock: 'ics', length: 3.1, qty: 16, use: 'Sheep pen X-brace diagonals' },
      label: 'Sheep Pen X-Braces',
      dimsText: '16 diagonal X-braces matching classic fence style',
      explode: [-2.0, 3.2, 2.0],
      staggerOrder: 2
    })
  );

  // Step 34: Stone-Clad Well at (2.5, 0, 12)
  const wellGrp = new THREE.Group();
  const wx = 2.5;
  const wz = 12.0;

  // Cardboard cylinder core + stone ring bricks
  const coreTube = makeMesh(new THREE.CylinderGeometry(1.18, 1.18, 2.4, 18), 'cardboard');
  coreTube.position.copy(P(wx, 1.2, wz));
  wellGrp.add(coreTube);

  const waterDisk = makeMesh(new THREE.CylinderGeometry(1.05, 1.05, 0.1, 16), 'water');
  waterDisk.position.copy(P(wx, 1.65, wz));
  wellGrp.add(waterDisk);

  // Stone cladding blocks around circumference (3 courses of 10 stones)
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2 + row * 0.3;
      const st = makeMesh(new THREE.BoxGeometry(0.65, 0.72, 0.35), 'limestoneFinal');
      st.position.copy(P(wx + Math.cos(ang) * 1.18, 0.4 + row * 0.78, wz + Math.sin(ang) * 1.18));
      st.rotation.y = -ang + Math.PI / 2;
      wellGrp.add(st);
    }
  }

  // Timber A-frame roof uprights (4.5 in) + 3.5 in crossbar
  wellGrp.add(createSpanStick([wx - 1.1, 2.3, wz], [wx - 1.1, 6.4, wz], STOCK.sq6.w, STOCK.sq6.h, 'woodWalnut'));
  wellGrp.add(createSpanStick([wx + 1.1, 2.3, wz], [wx + 1.1, 6.4, wz], STOCK.sq6.w, STOCK.sq6.h, 'woodWalnut'));
  wellGrp.add(createSpanStick([wx - 1.5, 6.2, wz], [wx + 1.5, 6.2, wz], STOCK.sq6.w, STOCK.sq6.h, 'woodWalnut'));
  // Small pitched shingle roof over well
  const wRoofL = makeMesh(new THREE.BoxGeometry(3.2, 0.14, 1.6), 'thatch');
  wRoofL.position.copy(P(wx, 6.85, wz - 0.6));
  wRoofL.rotation.x = 0.45;
  const wRoofR = makeMesh(new THREE.BoxGeometry(3.2, 0.14, 1.6), 'thatch');
  wRoofR.position.copy(P(wx, 6.85, wz + 0.6));
  wRoofR.rotation.x = -0.45;
  wellGrp.add(wRoofL, wRoofR);

  // Rope + bucket
  const rope = makeMesh(new THREE.CylinderGeometry(0.04, 0.04, 2.9, 6), 'jute');
  rope.position.copy(P(wx, 4.75, wz));
  const bucket = makeMesh(new THREE.CylinderGeometry(0.32, 0.25, 0.45, 10), 'woodWalnut');
  bucket.position.copy(P(wx, 3.25, wz));
  wellGrp.add(rope, bucket);

  parts.push(
    makePart({
      id: 'prop_well',
      group: 'prop_well',
      step: 34,
      object3D: wellGrp,
      cut: { stock: 'sq6', length: 4.5, qty: 3, use: 'Well A-frame uprights (2 × 4.5") & crossbar (3.5")' },
      label: 'Bethlehem Stone Well + Timber Windlass',
      dimsText: 'Ø2.5 × 2.5 in stone wall; 6.8 in total height at (2.5", 12")',
      explode: [-2.5, 2.0, -1.0]
    })
  );

  // Step 35: 2 Date Palm Trees (Palm #1 on Terrace L2 left of Inn, Palm #2 on Terrace L1)
  // Staggered: cores -> jute trunk -> fronds
  const palmSpecs = [
    { x: 27.4, z: 14.0, baseH: 2.0, trunkH: 10.8, leanX: -0.4, leanZ: -0.5, frondLen: 2.1 },
    { x: 24.4, z: 14.4, baseH: 1.0, trunkH: 9.8, leanX: 0.2, leanZ: -0.5, frondLen: 2.0 }
  ];

  const palmCoresGrp = new THREE.Group();
  const palmJuteGrp = new THREE.Group();
  const palmFrondsGrp = new THREE.Group();

  palmSpecs.forEach((pt) => {
    const topX = pt.x + pt.leanX;
    const topZ = pt.z + pt.leanZ;
    const topH = pt.baseH + pt.trunkH;
    palmCoresGrp.add(createSpanStick([pt.x, pt.baseH, pt.z], [topX, topH, topZ], STOCK.sq6.w, STOCK.sq6.h, 'woodWalnut'));

    // Jute-wrapped textured trunk rings along curve
    const segs = 14;
    for (let s = 0; s < segs; s++) {
      const t = s / (segs - 1);
      const sx = pt.x + pt.leanX * t * t;
      const sz = pt.z + pt.leanZ * t * t;
      const sh = pt.baseH + pt.trunkH * t;
      const rad = 0.36 - t * 0.14;
      const ring = makeMesh(new THREE.CylinderGeometry(rad * 0.9, rad, pt.trunkH / segs + 0.1, 8), 'jute');
      ring.position.copy(P(sx, sh, sz));
      palmJuteGrp.add(ring);
    }

    // 7 drooping green cardstock fronds (~3.2 in radius, safely clear of backdrop & right edge)
    for (let f = 0; f < 7; f++) {
      const ang = (f / 7) * Math.PI * 2;
      const frondPivot = new THREE.Group();
      frondPivot.position.copy(P(topX, topH, topZ));
      frondPivot.rotation.y = ang;

      const fLen = pt.frondLen;
      const frondGeo = new THREE.BoxGeometry(0.55, 0.04, fLen);
      const fMesh = makeMesh(frondGeo, 'palmFrond');
      fMesh.position.set(0, 0.18, fLen * 0.5);
      fMesh.rotation.x = 0.3;
      const tipMesh = makeMesh(new THREE.BoxGeometry(0.36, 0.04, 1.05), 'palmFrond');
      tipMesh.position.set(0, -0.38, fLen + 0.35);
      tipMesh.rotation.x = 0.85;
      frondPivot.add(fMesh, tipMesh);
      palmFrondsGrp.add(frondPivot);
    }
  });

  parts.push(
    makePart({
      id: 'prop_palm_cores',
      group: 'prop_palms',
      step: 35,
      object3D: palmCoresGrp,
      cut: { stock: 'sq6', length: 11.5, qty: 2, use: 'Palm tree wooden trunk cores' },
      label: 'Date Palm Trunk Cores (2 × 11.5 in)',
      dimsText: 'Terrace L2 at (27.4", 14.0") & Terrace L1 at (24.4", 14.4")',
      explode: [2.5, 2.0, -2.0],
      staggerOrder: 0
    })
  );
  parts.push(
    makePart({
      id: 'prop_palm_jute',
      group: 'prop_palms',
      step: 35,
      object3D: palmJuteGrp,
      label: 'Jute-Wrapped Palm Trunks',
      dimsText: 'Textured twine spiral rings along trunks',
      explode: [2.5, 3.0, -2.0],
      staggerOrder: 1
    })
  );
  parts.push(
    makePart({
      id: 'prop_palm_fronds',
      group: 'prop_palms',
      step: 35,
      object3D: palmFrondsGrp,
      label: '7-Frond Green Cardstock Crowns',
      dimsText: '14 fringed drooping palm fronds (~4.2 in each)',
      explode: [2.5, 4.5, -2.0],
      staggerOrder: 2
    })
  );

  // Step 36: Small Props (ICS ladder, hanging lantern, 2 tiny crates, firewood pile, water trough)
  const smallGrp = new THREE.Group();

  // 1. Ladder leaning on stable right corner (x=20.1..20.9, z=3.0..4.4, h=0..10.4)
  smallGrp.add(createSpanStick([20.2, 0, 2.8], [20.2, 10.6, 4.35], 0.3, 0.08, 'icsWalnut', true));
  smallGrp.add(createSpanStick([21.2, 0, 2.8], [21.2, 10.6, 4.35], 0.3, 0.08, 'icsWalnut', true));
  for (let r = 1; r <= 7; r++) {
    const t = r / 8;
    const rh = t * 10.6;
    const rz = 2.8 + t * 1.55;
    smallGrp.add(createSpanStick([20.2, rh, rz], [21.2, rh, rz], 0.24, 0.07, 'icsWalnut', false));
  }

  // 2. Hanging butter-paper lantern from header at x=16.0, z=4.2, h=8.7..10.5
  const lantCord = makeMesh(new THREE.CylinderGeometry(0.03, 0.03, 0.85, 6), 'jute');
  lantCord.position.copy(P(16.0, 10.1, 4.15));
  const lantTop = makeMesh(new THREE.CylinderGeometry(0.22, 0.48, 0.28, 6), 'icsWalnut');
  lantTop.position.copy(P(16.0, 9.6, 4.15));
  const lantBot = makeMesh(new THREE.CylinderGeometry(0.42, 0.3, 0.14, 6), 'icsWalnut');
  lantBot.position.copy(P(16.0, 8.7, 4.15));
  smallGrp.add(lantCord, lantTop, lantBot);

  // Separate glowing butter-paper cylinder so Step 38 switches it cleanly & reversibly
  const lantBody = makeMesh(new THREE.CylinderGeometry(0.36, 0.36, 0.72, 6), 'lanternPaperOff');
  lantBody.position.copy(P(16.0, 9.1, 4.15));
  parts.push(
    makePart({
      id: 'prop_lantern_core',
      group: 'prop_small',
      step: 36,
      object3D: lantBody,
      stages: [
        { step: 36, matKey: 'lanternPaperOff' },
        { step: 38, matKey: 'lanternPaperOn' }
      ],
      label: 'Hanging Lantern Butter-Paper Shade',
      dimsText: 'Translucent paper cylinder lit by LED tealight at Step 38',
      explode: [1.5, 1.5, 1.5]
    })
  );

  // 3. Two tiny storage crates at (19.0, 0, 5.8)
  const crate1 = makeMesh(new THREE.BoxGeometry(1.1, 0.85, 0.9), 'icsWalnut');
  crate1.position.copy(P(19.0, 0.425, 5.8));
  const crate2 = makeMesh(new THREE.BoxGeometry(0.8, 0.65, 0.75), 'icsRaw');
  crate2.position.copy(P(19.05, 1.175, 5.82));
  crate2.rotation.y = 0.25;
  smallGrp.add(crate1, crate2);

  // 4. Firewood twig bundle at (19.0, 0, 7.1)
  for (let i = 0; i < 6; i++) {
    const log = makeMesh(new THREE.CylinderGeometry(0.11, 0.12, 1.6, 6), 'twig');
    log.rotation.z = Math.PI / 2;
    log.position.copy(P(19.0, 0.14 + Math.floor(i / 3) * 0.2, 6.9 + (i % 3) * 0.22));
    smallGrp.add(log);
  }

  // 5. Small water trough near sheep pen gate at (6.8, 0, 3.6)
  const trough = makeMesh(new THREE.BoxGeometry(0.75, 0.42, 1.6), 'icsWalnut');
  trough.position.copy(P(6.8, 0.21, 3.6));
  const tWater = makeMesh(new THREE.BoxGeometry(0.58, 0.05, 1.4), 'water');
  tWater.position.copy(P(6.8, 0.41, 3.6));
  smallGrp.add(trough, tWater);

  parts.push(
    makePart({
      id: 'prop_small',
      group: 'prop_small',
      step: 36,
      object3D: smallGrp,
      cut: { stock: 'ics', length: 4.5, qty: 14, use: 'Ladder, lantern frame, crates & water trough' },
      label: 'Ladder, Hanging Lantern, Crates, Firewood & Trough',
      dimsText: '10.6 in ladder, 1.8 in lantern, crates, firewood & trough',
      explode: [1.5, 1.5, 1.5]
    })
  );

  return parts;
}
