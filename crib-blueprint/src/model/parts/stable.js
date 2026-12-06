import * as THREE from 'three';
import { P, STOCK, mulberry32 } from '../units.js';
import { makeMesh, makePart, createSpanStick, getIceCreamStickGeometry } from './partHelper.js';
import { getBaseMaterial } from '../../scene/materials.js';

export function buildStableParts() {
  const parts = [];

  // Stable geometry constants
  // Front posts x = 6.5, 11.2, 15.8, 19.5 at z = 4.5, h = 0..10.5
  // Header beam x = 6.0..20.0 (14"), z = 4.5, h = 10.5..11.0
  // Ledger beam x = 6.0..20.0 (14"), z = 9.0, h = 13.0..13.5
  // Rafter slope: through (z=9.0, h=13.375) and (z=4.5, h=11.125)
  // dz = -4.5, dh = -2.25 -> angle = atan2(2.25, 4.5) = 26.565 deg
  const slopeAngle = Math.atan2(2.25, 4.5); // radians (~0.46365)

  // Step 23: 4 Front Posts (each 2 sticks of 10.5 in glued side-by-side)
  const postXs = [6.5, 11.2, 15.8, 19.5];
  postXs.forEach((px, idx) => {
    const pGrp = new THREE.Group();
    const s1 = makeMesh(new THREE.BoxGeometry(STOCK.sq6.w, 10.5, STOCK.sq6.w), 'woodWalnut');
    s1.position.copy(P(px - 0.13, 5.25, 4.5));
    const s2 = makeMesh(new THREE.BoxGeometry(STOCK.sq6.w, 10.5, STOCK.sq6.w), 'woodWalnut');
    s2.position.copy(P(px + 0.13, 5.25, 4.5));
    pGrp.add(s1, s2);

    parts.push(
      makePart({
        id: `stable_post_${idx}`,
        group: 'stable_posts',
        step: 23,
        object3D: pGrp,
        stages: [
          { step: 23, matKey: 'woodWalnut' },
          { step: 42, matKey: 'woodWeathered' }
        ],
        cut: { stock: 'sq6', length: 10.5, qty: 2, use: `Stable front post #${idx + 1} (doubled)` },
        label: `Stable Front Post #${idx + 1} (x = ${px}")`,
        dimsText: '2 × 10.5 in (26.7 cm) doubled 6 mm stick',
        explode: [0, 1.5, 2.5],
        staggerOrder: idx
      })
    );
  });

  // Step 24: Front Header Beam (14 in, doubled, staggered splices: 8+6 and 6+8)
  const headerGrp = new THREE.Group();
  // Lower layer at h=10.625: 8" (6..14) + 6" (14..20)
  const h1a = makeMesh(new THREE.BoxGeometry(7.96, STOCK.sq6.h, STOCK.sq6.w), 'woodWalnut');
  h1a.position.copy(P(10.0, 10.625, 4.5));
  const h1b = makeMesh(new THREE.BoxGeometry(5.96, STOCK.sq6.h, STOCK.sq6.w), 'woodWalnut');
  h1b.position.copy(P(17.0, 10.625, 4.5));
  // Upper layer at h=10.875: 6" (6..12) + 8" (12..20)
  const h2a = makeMesh(new THREE.BoxGeometry(5.96, STOCK.sq6.h, STOCK.sq6.w), 'woodWalnut');
  h2a.position.copy(P(9.0, 10.875, 4.5));
  const h2b = makeMesh(new THREE.BoxGeometry(7.96, STOCK.sq6.h, STOCK.sq6.w), 'woodWalnut');
  h2b.position.copy(P(16.0, 10.875, 4.5));
  headerGrp.add(h1a, h1b, h2a, h2b);

  parts.push(
    makePart({
      id: 'stable_header_8',
      group: 'stable_header',
      step: 24,
      object3D: headerGrp,
      stages: [
        { step: 24, matKey: 'woodWalnut' },
        { step: 42, matKey: 'woodWeathered' }
      ],
      cut: { stock: 'sq6', length: 8.0, qty: 2, use: 'Front header beam (staggered splice)' },
      label: 'Front Header Beam (14 in Doubled)',
      dimsText: '14 in (35.6 cm) spliced 8+6 & 6+8 at h = 10.5–11"',
      explode: [0, 3.0, 2.5]
    })
  );
  parts.push(
    makePart({
      id: 'stable_header_6',
      group: 'stable_header',
      step: 24,
      object3D: new THREE.Group(),
      cut: { stock: 'sq6', length: 6.0, qty: 2, use: 'Front header beam splice mates' },
      label: 'Front Header Beam 6 in Splices',
      dimsText: '2 × 6 in (15.2 cm)',
      explode: [0, 3.0, 2.5]
    })
  );

  // Step 25: Back Ledger Beam (14 in at h=13, z=9, spliced 8+6 & 6+8) + 2 Side Ties (4.5 in at h=10.5)
  const ledgerGrp = new THREE.Group();
  const l1a = makeMesh(new THREE.BoxGeometry(7.96, STOCK.sq6.h, STOCK.sq6.w), 'woodWalnut');
  l1a.position.copy(P(10.0, 13.0, 9.0));
  const l1b = makeMesh(new THREE.BoxGeometry(5.96, STOCK.sq6.h, STOCK.sq6.w), 'woodWalnut');
  l1b.position.copy(P(17.0, 13.0, 9.0));
  const l2a = makeMesh(new THREE.BoxGeometry(5.96, STOCK.sq6.h, STOCK.sq6.w), 'woodWalnut');
  l2a.position.copy(P(9.0, 13.25, 9.0));
  const l2b = makeMesh(new THREE.BoxGeometry(7.96, STOCK.sq6.h, STOCK.sq6.w), 'woodWalnut');
  l2b.position.copy(P(16.0, 13.25, 9.0));
  ledgerGrp.add(l1a, l1b, l2a, l2b);

  parts.push(
    makePart({
      id: 'stable_ledger_8',
      group: 'stable_ledger',
      step: 25,
      object3D: ledgerGrp,
      stages: [
        { step: 25, matKey: 'woodWalnut' },
        { step: 42, matKey: 'woodWeathered' }
      ],
      cut: { stock: 'sq6', length: 8.0, qty: 2, use: 'Back ledger beam seated at sanctuary portal' },
      label: 'Back Ledger Beam (14 in at Sanctuary Portal)',
      dimsText: '14 in spliced 8+6 & 6+8 at h = 13", z = 9"',
      explode: [0, 3.5, 0.5]
    })
  );
  parts.push(
    makePart({
      id: 'stable_ledger_6',
      group: 'stable_ledger',
      step: 25,
      object3D: new THREE.Group(),
      cut: { stock: 'sq6', length: 6.0, qty: 2, use: 'Back ledger beam splice mates' },
      label: 'Back Ledger Beam 6 in Splices',
      dimsText: '2 × 6 in (15.2 cm)',
      explode: [0, 3.5, 0.5]
    })
  );

  const tiesGrp = new THREE.Group();
  for (const tx of [6.5, 19.5]) {
    const tie = makeMesh(new THREE.BoxGeometry(STOCK.sq6.w, STOCK.sq6.h, 4.5), 'woodWalnut');
    tie.position.copy(P(tx, 10.625, 6.75));
    tiesGrp.add(tie);
  }
  parts.push(
    makePart({
      id: 'stable_side_ties',
      group: 'stable_side_ties',
      step: 25,
      object3D: tiesGrp,
      stages: [
        { step: 25, matKey: 'woodWalnut' },
        { step: 42, matKey: 'woodWeathered' }
      ],
      cut: { stock: 'sq6', length: 4.5, qty: 2, use: 'Side tie beams (post to grotto rock)' },
      label: 'Left & Right Side Tie Beams',
      dimsText: '2 × 4.5 in (11.4 cm) at h = 10.6"',
      explode: [0, 3.0, 1.5]
    })
  );

  // Step 26: 6 Rafters (6.5 in each, at x = 6.5, 9.2, 11.9, 14.6, 17.3, 20.0)
  const rafterXs = [6.5, 9.2, 11.9, 14.6, 17.3, 20.0];
  rafterXs.forEach((rx, idx) => {
    // Runs from (z=9.27, h=13.56) down to (z=3.45, h=10.65) -> exact length 6.50 in
    const rMesh = createSpanStick([rx, 13.56, 9.27], [rx, 10.65, 3.45], STOCK.sq6.w, STOCK.sq6.h, 'woodWalnut');
    parts.push(
      makePart({
        id: `stable_rafter_${idx}`,
        group: 'stable_rafters',
        step: 26,
        object3D: rMesh,
        stages: [
          { step: 26, matKey: 'woodWalnut' },
          { step: 42, matKey: 'woodWeathered' }
        ],
        cut: { stock: 'sq6', length: 6.5, qty: 1, use: `Roof rafter #${idx + 1}` },
        label: `Roof Rafter #${idx + 1} (x = ${rx}")`,
        dimsText: '6.5 in (16.5 cm) at 26.6° pitch, 1.1 in front eave overhang',
        explode: [0, 4.2, 1.5],
        staggerOrder: idx
      })
    );
  });

  // Step 27: 6 Knee Braces (3.0 in each at 45° from posts to header)
  const braceSpecs = [
    [[6.5, 8.4, 4.5], [8.6, 10.5, 4.5]],
    [[11.2, 8.4, 4.5], [9.1, 10.5, 4.5]],
    [[11.2, 8.4, 4.5], [13.3, 10.5, 4.5]],
    [[15.8, 8.4, 4.5], [13.7, 10.5, 4.5]],
    [[15.8, 8.4, 4.5], [17.9, 10.5, 4.5]],
    [[19.5, 8.4, 4.5], [17.4, 10.5, 4.5]]
  ];
  const bracesGrp = new THREE.Group();
  for (const [b1, b2] of braceSpecs) {
    bracesGrp.add(createSpanStick(b1, b2, STOCK.sq6.w, STOCK.sq6.h, 'woodWalnut'));
  }
  parts.push(
    makePart({
      id: 'stable_braces',
      group: 'stable_braces',
      step: 27,
      object3D: bracesGrp,
      stages: [
        { step: 27, matKey: 'woodWalnut' },
        { step: 42, matKey: 'woodWeathered' }
      ],
      cut: { stock: 'sq6', length: 3.0, qty: 6, use: '45° corner knee braces' },
      label: '6 Diagonal Knee Braces',
      dimsText: '6 × 3.0 in (7.6 cm) cut at 45° miter',
      explode: [0, 2.2, 2.2]
    })
  );

  // Roof plane helper: points along slope from eave (z=3.45, h=10.65) up to ridge (z=9.27, h=13.56)
  // Normal upward perpendicular to slope: world (0, cos(slopeAngle), sin(slopeAngle)) -> in design coords: +h*cos, -z*sin
  const deckGeo = getIceCreamStickGeometry(4.5, 0.4, 0.08);
  const deckCount = 36;
  const xStart = 5.9;
  const xStep = 14.2 / (deckCount - 1);

  // Step 28: Lower Roof Deck Course (36 ICS sticks)
  const lowerDeck = new THREE.InstancedMesh(deckGeo, getBaseMaterial('icsWalnut'), deckCount);
  lowerDeck.castShadow = true;
  lowerDeck.receiveShadow = true;
  lowerDeck.userData.defaultMatKey = 'icsWalnut';

  const dummy = new THREE.Object3D();
  for (let i = 0; i < deckCount; i++) {
    const x = xStart + i * xStep;
    // Lower course center along slope around z=5.35, h=11.78
    dummy.position.copy(P(x, 11.78, 5.35));
    // Stick length is along local X. Rotate Y by PI/2 so length aligns along world Z, then tilt X by slopeAngle!
    dummy.rotation.set(0, 0, 0);
    dummy.rotateY(Math.PI / 2);
    dummy.rotateZ(slopeAngle); // pitch down toward +Z (front eave)
    dummy.updateMatrix();
    lowerDeck.setMatrixAt(i, dummy.matrix);
  }
  lowerDeck.instanceMatrix.needsUpdate = true;

  parts.push(
    makePart({
      id: 'stable_deck_lower',
      group: 'stable_deck_lower',
      step: 28,
      object3D: lowerDeck,
      stages: [
        { step: 28, matKey: 'icsWalnut' },
        { step: 42, matKey: 'icsWeathered' }
      ],
      cut: { stock: 'ics', length: 4.5, qty: 36, use: 'Lower roof deck course (eave)' },
      label: 'Lower Roof Deck Course (36 Sticks)',
      dimsText: '36 × 4.5 in ice-cream sticks spanning 14.6 in wide',
      explode: [0, 5.0, 2.0]
    })
  );

  // Step 29: Upper Roof Deck Course (36 ICS sticks overlapping lower course)
  const upperDeck = new THREE.InstancedMesh(deckGeo, getBaseMaterial('icsWalnut'), deckCount);
  upperDeck.castShadow = true;
  upperDeck.receiveShadow = true;
  upperDeck.userData.defaultMatKey = 'icsWalnut';

  for (let i = 0; i < deckCount; i++) {
    const x = xStart + i * xStep;
    // Upper course overlaps slightly higher (+0.085 normal) around z=7.45, h=12.92
    dummy.position.copy(P(x, 12.92, 7.45));
    dummy.rotation.set(0, 0, 0);
    dummy.rotateY(Math.PI / 2);
    dummy.rotateZ(slopeAngle);
    dummy.updateMatrix();
    upperDeck.setMatrixAt(i, dummy.matrix);
  }
  upperDeck.instanceMatrix.needsUpdate = true;

  parts.push(
    makePart({
      id: 'stable_deck_upper',
      group: 'stable_deck_upper',
      step: 29,
      object3D: upperDeck,
      stages: [
        { step: 29, matKey: 'icsWalnut' },
        { step: 42, matKey: 'icsWeathered' }
      ],
      cut: { stock: 'ics', length: 4.5, qty: 36, use: 'Upper roof deck course (ridge overlap)' },
      label: 'Upper Roof Deck Course (36 Sticks)',
      dimsText: '36 × 4.5 in overlapping 1.5 in over lower course',
      explode: [0, 6.2, 0.8]
    })
  );

  // Step 30: 4 Overlapping Rows of Golden Dry-Grass Thatch (eave to ridge, InstancedMesh per row)
  const rng = mulberry32(4242);
  const strawGeo = new THREE.BoxGeometry(0.06, 0.035, 1.95);
  const rowSpecs = [
    { z: 4.1, h: 11.24, count: 240, label: 'Eave Course' },
    { z: 5.5, h: 11.96, count: 240, label: 'Lower-Mid Course' },
    { z: 6.9, h: 12.68, count: 240, label: 'Upper-Mid Course' },
    { z: 8.3, h: 13.4, count: 240, label: 'Top Course' }
  ];

  rowSpecs.forEach((row, rIdx) => {
    const inst = new THREE.InstancedMesh(strawGeo, getBaseMaterial('thatch'), row.count);
    inst.castShadow = true;
    inst.receiveShadow = true;
    inst.userData.defaultMatKey = 'thatch';

    for (let i = 0; i < row.count; i++) {
      const rx = 5.65 + (i / (row.count - 1)) * 14.7 + (rng() - 0.5) * 0.14;
      const rz = row.z + (rng() - 0.5) * 0.35;
      const rh = row.h + (rz - row.z) * 0.5 + (rng() - 0.5) * 0.12 + 0.06;
      dummy.position.copy(P(rx, rh, rz));
      dummy.rotation.set(slopeAngle + (rng() - 0.5) * 0.1, (rng() - 0.5) * 0.2, (rng() - 0.5) * 0.08);
      const lenScale = 0.82 + rng() * 0.36;
      dummy.scale.set(0.8 + rng() * 0.5, 0.8 + rng() * 0.6, lenScale);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    }
    inst.instanceMatrix.needsUpdate = true;

    parts.push(
      makePart({
        id: `stable_thatch_row_${rIdx}`,
        group: 'stable_thatch_rows',
        step: 30,
        object3D: inst,
        label: `Thatch Row ${rIdx + 1}: ${row.label}`,
        dimsText: '15 in wide × 2 in overlapping straw bundles',
        explode: [0, 7.2 + rIdx * 0.7, 1.5 - rIdx * 0.4],
        staggerOrder: rIdx
      })
    );
  });

  // Step 31: Ridge Bundle + Protruding Rustic Twigs
  const ridgeGrp = new THREE.Group();
  const ridgeCyl = makeMesh(new THREE.CylinderGeometry(0.32, 0.32, 15.0, 12), 'thatch');
  ridgeCyl.rotation.z = Math.PI / 2;
  ridgeCyl.position.copy(P(13.0, 13.75, 9.05));
  ridgeGrp.add(ridgeCyl);

  // Jute lashing ties along ridge bundle
  for (let lx = 6.5; lx <= 19.5; lx += 2.6) {
    const band = makeMesh(new THREE.TorusGeometry(0.34, 0.045, 6, 12), 'jute');
    band.rotation.y = Math.PI / 2;
    band.position.copy(P(lx, 13.75, 9.05));
    ridgeGrp.add(band);
  }

  // Rustic protruding twigs at eaves and gable ends
  const twigSpecs = [
    [[6.0, 10.65, 3.8], [5.2, 10.35, 3.1]],
    [[6.8, 10.8, 3.6], [6.4, 10.55, 2.9]],
    [[19.8, 10.7, 3.8], [20.6, 10.4, 3.1]],
    [[12.8, 11.0, 3.5], [13.2, 10.7, 2.8]],
    [[16.1, 11.1, 3.6], [16.5, 10.8, 2.9]],
    [[5.9, 13.5, 9.0], [5.1, 13.8, 8.6]],
    [[20.1, 13.5, 9.0], [20.9, 13.7, 8.7]]
  ];
  for (const [t1, t2] of twigSpecs) {
    ridgeGrp.add(createSpanStick(t1, t2, 0.1, 0.1, 'twig'));
  }

  parts.push(
    makePart({
      id: 'stable_ridge_twigs',
      group: 'stable_ridge_twigs',
      step: 31,
      object3D: ridgeGrp,
      label: 'Thatch Ridge Roll & Rustic Eave Twigs',
      dimsText: '15 in bundled straw ridge lashed with jute + 7 twigs',
      explode: [0, 9.5, -0.5]
    })
  );

  return parts;
}
