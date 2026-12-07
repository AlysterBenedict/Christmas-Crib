import * as THREE from 'three';
import { P, TABLE_W, TABLE_D, BASE_THICK, STOCK } from '../units.js';
import { makeMesh, makePart } from './partHelper.js';

export function buildBaseParts() {
  const parts = [];

  // Step 4: Heavy Mount-Board / 5 mm Sunboard Base Mat (twin 17 x 18 x 0.20 in panels, top at h = 0)
  const baseGrp = new THREE.Group();
  const halfW = TABLE_W * 0.5 - 0.02;
  const leftMat = makeMesh(new THREE.BoxGeometry(halfW, BASE_THICK, TABLE_D), 'sunboardRaw', true, true);
  leftMat.position.copy(P(TABLE_W * 0.25, -BASE_THICK * 0.5, TABLE_D * 0.5));
  const rightMat = makeMesh(new THREE.BoxGeometry(halfW, BASE_THICK, TABLE_D), 'sunboardRaw', true, true);
  rightMat.position.copy(P(TABLE_W * 0.75, -BASE_THICK * 0.5, TABLE_D * 0.5));
  baseGrp.add(leftMat, rightMat);

  parts.push(
    makePart({
      id: 'base_mdf',
      group: 'base_mdf',
      step: 4,
      object3D: baseGrp,
      stages: [
        { step: 4, matKey: 'sunboardRaw' },
        { step: 6, matKey: 'earthBase' },
        { step: 42, matKey: 'earthWeathered' }
      ],
      label: 'Mount-Board / Sunboard Base Mat (Twin 17 × 18 in)',
      dimsText: '34 × 18 × 0.20 in (86.4 × 45.7 × 0.5 cm)',
      explode: [0, -1.5, 0]
    })
  );

  // Step 5: Layout Grid & Zone Markings (drawn at h = 0.015, painted over at Step 6)
  const gridGeo = new THREE.PlaneGeometry(TABLE_W, TABLE_D);
  gridGeo.rotateX(-Math.PI / 2);
  const gridMesh = makeMesh(gridGeo, 'gridOverlay', false, true);
  gridMesh.position.copy(P(TABLE_W * 0.5, 0.015, TABLE_D * 0.5));
  parts.push(
    makePart({
      id: 'base_grid',
      group: 'base_grid',
      step: 5,
      removeStep: 6,
      object3D: gridMesh,
      label: 'Chalk & Pencil Layout Grid',
      dimsText: '2 in grid + zone footprints + peg centers',
      explode: [0, 0.5, 0]
    })
  );

  // Step 7: Backdrop slot rails (2 parallel sq6 lines with 0.25 in gap at z=17.5, 3 pieces each: 12+12+10)
  const railsGrp = new THREE.Group();
  const segments = [
    { x0: 0, len: 12 },
    { x0: 12, len: 12 },
    { x0: 24, len: 10 }
  ];
  const railZ = [17.25, 17.75]; // gap between 17.375 and 17.625 = 0.25 in for 0.2 in sunboard
  for (const rz of railZ) {
    for (const seg of segments) {
      const m = makeMesh(new THREE.BoxGeometry(seg.len - 0.03, STOCK.sq6.h, STOCK.sq6.w), 'woodWalnut');
      m.position.copy(P(seg.x0 + seg.len * 0.5, STOCK.sq6.h * 0.5, rz));
      railsGrp.add(m);
    }
  }
  parts.push(
    makePart({
      id: 'base_slot_rails',
      group: 'base_slot_rails',
      step: 7,
      object3D: railsGrp,
      cut: { stock: 'sq6', length: 12, qty: 4, use: 'Backdrop slot rails (front/back × 2)' },
      label: 'Backdrop Slot Rails (Front & Back)',
      dimsText: '2 rails × (12 + 12 + 10 in) at z = 17.25" & 17.75"',
      explode: [0, 1.5, -1.5]
    })
  );

  // Extra 10" pieces for the slot rails BOM cut list
  parts.push(
    makePart({
      id: 'base_slot_rails_end',
      group: 'base_slot_rails',
      step: 7,
      object3D: new THREE.Group(), // Geometry already inside base_slot_rails; empty container solely tracks distinct 10" cut length
      cut: { stock: 'sq6', length: 10, qty: 2, use: 'Backdrop slot rail end pieces' },
      label: 'Backdrop Slot Rail End Pieces (10 in)',
      dimsText: '2 × 10 in (25.4 cm)',
      explode: [0, 1.5, -1.5]
    })
  );

  // Step 7: Sanctuary locating pegs at (9, 13) and (17, 13), 1.5 in tall
  const pegsGrp = new THREE.Group();
  for (const px of [9, 17]) {
    const peg = makeMesh(new THREE.BoxGeometry(STOCK.sq6.w, 1.5, STOCK.sq6.w), 'woodRaw');
    peg.position.copy(P(px, 0.75, 13));
    pegsGrp.add(peg);
  }
  parts.push(
    makePart({
      id: 'base_grotto_pegs',
      group: 'base_grotto_pegs',
      step: 7,
      object3D: pegsGrp,
      cut: { stock: 'sq6', length: 1.5, qty: 2, use: 'Wooden sanctuary modular locating pegs' },
      label: 'Wooden Sanctuary Modular Locating Pegs',
      dimsText: '2 × 1.5 in tall at (9", 13") & (17", 13")',
      explode: [0, 2.0, 0]
    })
  );

  return parts;
}
