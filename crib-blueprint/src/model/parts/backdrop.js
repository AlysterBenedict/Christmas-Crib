import * as THREE from 'three';
import { P } from '../units.js';
import { makeMesh, makePart } from './partHelper.js';

function remapPanelUV(geo, uStart, uEnd) {
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    const u = uv.getX(i);
    uv.setX(i, uStart + u * (uEnd - uStart));
  }
  uv.needsUpdate = true;
}

export function buildBackdropParts() {
  const parts = [];

  // Step 18: 2 Sunboard panels (each 17 w x 22 h x 0.2 thick, sliding into slot at z = 17.5)
  const panelsGrp = new THREE.Group();
  const leftGeo = new THREE.BoxGeometry(16.96, 22, 0.2);
  remapPanelUV(leftGeo, 0.0, 0.5);
  const leftPanel = makeMesh(leftGeo, 'sunboardRaw', true, true);
  leftPanel.position.copy(P(8.5, 11, 17.5));

  const rightGeo = new THREE.BoxGeometry(16.96, 22, 0.2);
  remapPanelUV(rightGeo, 0.5, 1.0);
  const rightPanel = makeMesh(rightGeo, 'sunboardRaw', true, true);
  rightPanel.position.copy(P(25.5, 11, 17.5));

  panelsGrp.add(leftPanel, rightPanel);

  parts.push(
    makePart({
      id: 'backdrop_panels',
      group: 'backdrop_panels',
      step: 18,
      object3D: panelsGrp,
      stages: [
        { step: 18, matKey: 'sunboardRaw' },
        { step: 19, matKey: 'skyTwilight' }
      ],
      label: 'Twin Sunboard Sky Backdrop Panels',
      dimsText: '2 × (17 w × 22 h × 0.2 in) in slot at z = 17.5"',
      explode: [0, 3, -3]
    })
  );

  // Step 20: Mount-board Hills Relief Layer (offset ~0.4 in forward -> z = 17.0..17.15)
  const hillsShape = new THREE.Shape();
  // x spans -16.8..+16.8 relative to center x=17 (so design x = 0.2..33.8)
  hillsShape.moveTo(-16.8, 0);
  const pts = [
    [-16.8, 4.2],
    [-14.0, 6.2],
    [-10.5, 5.4],
    [-7.0, 7.6],
    [-3.5, 6.8],
    [0.0, 7.9],
    [3.8, 6.1],
    [7.5, 7.4],
    [11.2, 5.8],
    [14.5, 6.9],
    [16.8, 5.2]
  ];
  for (const [hx, hy] of pts) {
    hillsShape.lineTo(hx, hy);
  }
  hillsShape.lineTo(16.8, 0);
  hillsShape.closePath();

  const hillsGeo = new THREE.ExtrudeGeometry(hillsShape, { depth: 0.14, bevelEnabled: false });
  const hillsMesh = makeMesh(hillsGeo, 'hillsBoard', true, true);
  hillsMesh.position.copy(P(17, 0, 17.15)); // extends to z=17.01

  parts.push(
    makePart({
      id: 'backdrop_hills',
      group: 'backdrop_hills',
      step: 20,
      object3D: hillsMesh,
      label: 'Judean Hills Sunboard-Offcut Relief',
      dimsText: '33.6 w × up to 7.9 h in, 0.4 in relief spacer',
      explode: [0, 1.5, -2.0]
    })
  );

  // Step 21: Bethlehem Town Skyline (x 22..33.6, h 3.5..9.5, offset 0.8 in -> z = 16.5..16.9)
  const townGrp = new THREE.Group();
  const houses = [
    { x: 22.8, h0: 3.4, w: 1.5, ht: 3.2, d: 0.45 },
    { x: 24.4, h0: 3.8, w: 1.7, ht: 4.1, d: 0.45 },
    { x: 26.2, h0: 4.2, w: 1.4, ht: 3.6, d: 0.45 },
    { x: 27.9, h0: 4.5, w: 1.9, ht: 4.8, d: 0.45 },
    { x: 29.8, h0: 4.0, w: 1.5, ht: 3.4, d: 0.45 },
    { x: 31.4, h0: 3.7, w: 1.8, ht: 4.2, d: 0.45 },
    { x: 33.0, h0: 3.2, w: 1.2, ht: 3.0, d: 0.45 }
  ];

  const windowGroup = new THREE.Group();
  for (const b of houses) {
    const box = makeMesh(new THREE.BoxGeometry(b.w, b.ht, b.d), 'townBoard');
    box.position.copy(P(b.x, b.h0 + b.ht * 0.5, 16.7));
    townGrp.add(box);

    // Roof parapet rim
    const rim = makeMesh(new THREE.BoxGeometry(b.w + 0.14, 0.18, b.d + 0.08), 'townBoard');
    rim.position.copy(P(b.x, b.h0 + b.ht + 0.09, 16.7));
    townGrp.add(rim);

    // Small warm lit windows on front face
    for (let wy = 0; wy < 2; wy++) {
      for (let wx = -1; wx <= 1; wx += 2) {
        const win = makeMesh(new THREE.BoxGeometry(0.18, 0.28, 0.06), 'townWindow', false, false);
        win.position.copy(P(b.x + wx * b.w * 0.24, b.h0 + b.ht * (0.38 + wy * 0.34), 16.46));
        windowGroup.add(win);
      }
    }
  }
  townGrp.add(windowGroup);

  parts.push(
    makePart({
      id: 'backdrop_town',
      group: 'backdrop_town',
      step: 21,
      object3D: townGrp,
      label: 'Bethlehem Town Forced-Perspective Skyline',
      dimsText: '7 cardboard / offcut flat-roof houses (x 22–33.6", h 3.2–9.3")',
      explode: [0, 1.5, -1.2]
    })
  );

  // Step 22: 4-Point Star of Bethlehem with elongated comet tail centered at (13, 19.6, 17.2)
  const starShape = new THREE.Shape();
  starShape.moveTo(0, 2.2); // top point -> h=21.8 < 24
  starShape.lineTo(0.42, 0.42);
  starShape.lineTo(2.0, 0); // right
  starShape.lineTo(0.42, -0.42);
  starShape.lineTo(0, -3.6); // long comet ray pointing straight down to grotto
  starShape.lineTo(-0.42, -0.42);
  starShape.lineTo(-2.0, 0); // left
  starShape.lineTo(-0.42, 0.42);
  starShape.closePath();

  const starGeo = new THREE.ExtrudeGeometry(starShape, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 2 });
  const starMesh = makeMesh(starGeo, 'starGold', true, false);
  starMesh.position.copy(P(13, 19.6, 17.2));

  parts.push(
    makePart({
      id: 'backdrop_star',
      group: 'backdrop_star',
      step: 22,
      object3D: starMesh,
      stages: [
        { step: 22, matKey: 'starGold' },
        { step: 39, matKey: 'starGoldLit' }
      ],
      label: 'Star of Bethlehem (Gold Foil + Comet Ray)',
      dimsText: '4 in span × 5.8 in tail centered at (13", 19.6", 17.2")',
      explode: [0, 2.5, -1.0]
    })
  );

  return parts;
}
