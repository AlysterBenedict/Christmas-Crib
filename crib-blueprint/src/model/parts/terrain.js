import * as THREE from 'three';
import { P, noise3D } from '../units.js';
import { makeMesh, makePart } from './partHelper.js';

/**
 * Creates a displaced organic thermocol/rock slab within exact [x0..x1] x [h0..h1] x [z0..z1] bounds.
 */
function createCarvedBlockGeo(x0, x1, h0, h1, z0, z1, segX = 24, segY = 6, segZ = 14, amp = 0.26) {
  const w = x1 - x0;
  const h = h1 - h0;
  const d = z1 - z0;
  const geo = new THREE.BoxGeometry(w, h, d, segX, segY, segZ);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let vx = pos.getX(i);
    let vy = pos.getY(i);
    let vz = pos.getZ(i);

    // Preserve flat bottom and back/right wall edges (so it sits flush against backdrop & right table edge)
    const isBottom = vy < -h * 0.45;
    const isTop = vy > h * 0.45;
    const isBack = vz < -d * 0.45; // world -Z is back (z1)
    const isRight = vx > w * 0.45 && x1 >= 33.9;

    if (!isBottom && !isBack && !isRight) {
      const n = noise3D(vx * 0.9 + x0, vy * 1.4 + h0, vz * 0.9 + z0);
      if (isTop) {
        vy = Math.min(h * 0.5, vy + n * 0.08);
      } else {
        // Front/left rock cliff carving — strictly inward or slight ripple clamped to bounds
        const shift = (n - 0.15) * amp;
        vx = Math.max(-w * 0.5, Math.min(w * 0.5, vx + shift));
        vz = Math.max(-d * 0.5, Math.min(d * 0.5, vz + shift * 1.2));
      }
    }
    pos.setXYZ(i, vx, vy, vz);
  }
  geo.computeVertexNormals();
  return geo;
}

export function buildTerrainParts() {
  const parts = [];

  // Step 8: Raw Terrace L1 (x 21..34, z 9..18, h 0..1) -> replaced at Step 10
  const l1Raw = makeMesh(new THREE.BoxGeometry(13, 1.0, 9), 'thermocol');
  l1Raw.position.copy(P(27.5, 0.5, 13.5));
  parts.push(
    makePart({
      id: 'terrain_l1_raw',
      group: 'terrain_l1',
      step: 8,
      removeStep: 10,
      object3D: l1Raw,
      label: 'Terrace Level 1 Slab (Uncut Block)',
      dimsText: '13 × 9 × 1 in (x 21–34", z 9–18")',
      explode: [1.5, 1.5, 0]
    })
  );

  // Step 9: Raw Terrace L2 (x 26..34, z 13..18, h 1..2) -> replaced at Step 10
  const l2Raw = makeMesh(new THREE.BoxGeometry(8, 1.0, 5), 'thermocol');
  l2Raw.position.copy(P(30, 1.5, 15.5));
  parts.push(
    makePart({
      id: 'terrain_l2_raw',
      group: 'terrain_l2',
      step: 9,
      removeStep: 10,
      object3D: l2Raw,
      label: 'Terrace Level 2 Slab (Uncut Block)',
      dimsText: '8 × 5 × 1 in (x 26–34", z 13–18")',
      explode: [2, 2.5, -1]
    })
  );

  // Step 10: Carved Terrace L1, L2, and 2 rock steps
  const l1Carved = makeMesh(createCarvedBlockGeo(21, 34, 0, 1, 9, 17.2, 22, 4, 14, 0.35), 'thermocol');
  l1Carved.position.copy(P(27.5, 0.5, 13.1));
  parts.push(
    makePart({
      id: 'terrain_l1_carved',
      group: 'terrain_l1_carved',
      step: 10,
      object3D: l1Carved,
      stages: [
        { step: 10, matKey: 'thermocol' },
        { step: 15, matKey: 'putty' },
        { step: 16, matKey: 'limestoneBase' },
        { step: 17, matKey: 'limestoneFinal' }
      ],
      label: 'Carved Terrace Level 1',
      dimsText: '13 × 8.2 × 1 in carved rock ledge',
      explode: [1.5, 1.5, 0]
    })
  );

  const l2Carved = makeMesh(createCarvedBlockGeo(26, 34, 1, 2, 13, 17.2, 18, 4, 10, 0.32), 'thermocol');
  l2Carved.position.copy(P(30, 1.5, 15.1));
  parts.push(
    makePart({
      id: 'terrain_l2_carved',
      group: 'terrain_l2_carved',
      step: 10,
      object3D: l2Carved,
      stages: [
        { step: 10, matKey: 'thermocol' },
        { step: 15, matKey: 'putty' },
        { step: 16, matKey: 'limestoneBase' },
        { step: 17, matKey: 'limestoneFinal' }
      ],
      label: 'Carved Terrace Level 2',
      dimsText: '8 × 4.2 × 1 in palm terrace',
      explode: [2, 2.5, -1]
    })
  );

  // Two carved steps leading up to Terrace L1 near x=22..24, z=8..9.5
  const stepsGrp = new THREE.Group();
  const step1 = makeMesh(createCarvedBlockGeo(21.2, 23.6, 0, 0.45, 7.6, 9.0, 8, 2, 6, 0.12), 'thermocol');
  step1.position.copy(P(22.4, 0.225, 8.3));
  const step2 = makeMesh(createCarvedBlockGeo(21.4, 23.5, 0.45, 0.85, 8.3, 9.2, 8, 2, 5, 0.1), 'thermocol');
  step2.position.copy(P(22.45, 0.65, 8.75));
  stepsGrp.add(step1, step2);

  parts.push(
    makePart({
      id: 'terrain_steps',
      group: 'terrain_steps',
      step: 10,
      object3D: stepsGrp,
      stages: [
        { step: 10, matKey: 'thermocol' },
        { step: 15, matKey: 'putty' },
        { step: 16, matKey: 'limestoneBase' },
        { step: 17, matKey: 'limestoneFinal' }
      ],
      label: 'Carved Limestone Path Steps',
      dimsText: '2 steps rising 0.45" each at x 21.2–23.6"',
      explode: [1, 1.2, 1]
    })
  );

  // Step 11: Meadow Mound (x 0.5..5, z 7..11, h 0..0.75, gentle rounded dome)
  const moundGeo = new THREE.SphereGeometry(2.15, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.5);
  moundGeo.scale(1.0, 0.34, 0.85);
  const moundMesh = makeMesh(moundGeo, 'thermocol');
  moundMesh.position.copy(P(2.75, 0, 9.0));
  parts.push(
    makePart({
      id: 'terrain_meadow',
      group: 'terrain_meadow',
      step: 11,
      object3D: moundMesh,
      stages: [
        { step: 11, matKey: 'thermocol' },
        { step: 15, matKey: 'putty' },
        { step: 17, matKey: 'earthBase' }
      ],
      label: 'Shepherd Meadow Mound',
      dimsText: '4.5 × 4 × 0.75 in rounded rise (x 0.5–5", z 7–11")',
      explode: [-1.5, 1.5, 0]
    })
  );

  return parts;
}
