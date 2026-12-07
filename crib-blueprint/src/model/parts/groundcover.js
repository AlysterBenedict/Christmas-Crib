import * as THREE from 'three';
import { P, mulberry32 } from '../units.js';
import { makeMesh, makePart } from './partHelper.js';
import { getBaseMaterial } from '../../scene/materials.js';

export function buildGroundCoverParts() {
  const parts = [];
  const rng = mulberry32(9901);

  // Step 40: Winding Sand Path from front-right (32.5, 1.5) to stable front (19, 3.0) + pebble edging
  const pathGrp = new THREE.Group();

  // Create smooth path slabs/ribbon along spline
  const mainPathPts = [
    [32.2, 0.04, 1.8],
    [29.5, 0.04, 3.2],
    [26.2, 0.04, 4.6],
    [22.6, 0.04, 5.2],
    [19.2, 0.04, 3.8],
    [15.8, 0.04, 4.2],
    [13.0, 0.04, 5.4]
  ];
  const pathCurve = new THREE.CatmullRomCurve3(mainPathPts.map(([x, h, z]) => P(x, h, z)));

  // Build flat path ribbon from dense overlapping discs so it hugs ground cleanly without clipping
  const pathSamples = pathCurve.getPoints(40);
  for (let i = 0; i < pathSamples.length; i++) {
    const pt = pathSamples[i];
    const radius = i > 28 ? 1.5 : 1.05 + Math.sin(i * 0.4) * 0.12;
    const disc = makeMesh(new THREE.CylinderGeometry(radius, radius * 1.05, 0.06, 12), 'sand', false, true);
    disc.position.copy(pt);
    pathGrp.add(disc);
  }

  // Secondary sand spur onto Courtyard L1 wooden steps (x=23.8, z=6.2..10.6)
  const spurCoords = [
    [23.8, 0.05, 6.4, 0.9],
    [23.8, 0.48, 8.0, 0.85],
    [23.8, 0.92, 8.8, 0.85],
    [24.4, 1.04, 10.4, 1.1],
    [26.0, 1.04, 11.2, 1.1]
  ];
  for (const [sx, sh, sz, sr] of spurCoords) {
    const pad = makeMesh(new THREE.CylinderGeometry(sr, sr, 0.07, 10), 'sand', false, true);
    pad.position.copy(P(sx, sh, sz));
    pathGrp.add(pad);
  }

  // Pebble edging along path (InstancedMesh)
  const edgePebbleGeo = new THREE.DodecahedronGeometry(0.18, 0);
  const edgeCount = 46;
  const edgeInst = new THREE.InstancedMesh(edgePebbleGeo, getBaseMaterial('pebble'), edgeCount);
  edgeInst.castShadow = true;
  edgeInst.receiveShadow = true;
  const dummy = new THREE.Object3D();

  for (let i = 0; i < edgeCount; i++) {
    const t = (i / (edgeCount - 1)) * 0.82;
    const pt = pathCurve.getPointAt(t);
    const tan = pathCurve.getTangentAt(t);
    const side = i % 2 === 0 ? 1 : -1;
    const perp = new THREE.Vector3(-tan.z, 0, tan.x).normalize();
    dummy.position.copy(pt).addScaledVector(perp, side * (1.12 + rng() * 0.18));
    dummy.position.y += 0.04;
    dummy.rotation.set(rng() * 3, rng() * 3, rng() * 3);
    dummy.scale.set(0.8 + rng() * 0.7, 0.45 + rng() * 0.3, 0.8 + rng() * 0.6);
    dummy.updateMatrix();
    edgeInst.setMatrixAt(i, dummy.matrix);
  }
  edgeInst.instanceMatrix.needsUpdate = true;
  pathGrp.add(edgeInst);

  parts.push(
    makePart({
      id: 'gc_sand_path',
      group: 'gc_sand_path',
      step: 40,
      object3D: pathGrp,
      label: 'Winding Sand Path + River-Pebble Edging',
      dimsText: 'Path from (32.2", 1.8") to stable entrance + Terrace L1 spur',
      explode: [0, 0.8, 0.5]
    })
  );

  // Step 41: Moss Patches, Stable Floor Hay & Scattered Cliff Pebbles
  const floraGrp = new THREE.Group();

  // Moss pads on flat Shepherd Overlook deck, well surround, and courtyard deck edges
  const mossSpots = [
    { x: 2.8, h: 0.75, z: 9.1, rx: 1.85, rz: 1.5, ry: 0.06 },
    { x: 1.8, h: 0.06, z: 14.5, rx: 1.3, rz: 1.2, ry: 0.08 },
    { x: 4.5, h: 0.06, z: 12.2, rx: 1.1, rz: 0.9, ry: 0.08 },
    { x: 3.4, h: 0.05, z: 3.4, rx: 2.2, rz: 2.0, ry: 0.05 }, // inside sheep pen grass
    { x: 25.2, h: 1.03, z: 10.6, rx: 2.1, rz: 1.0, ry: 0.05 },
    { x: 29.8, h: 1.03, z: 10.6, rx: 2.2, rz: 1.1, ry: 0.05 },
    { x: 27.4, h: 2.03, z: 14.0, rx: 1.6, rz: 1.3, ry: 0.05 }
  ];
  for (const ms of mossSpots) {
    const mGeo = new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
    mGeo.scale(ms.rx, ms.ry, ms.rz);
    const mMesh = makeMesh(mGeo, 'moss', false, true);
    mMesh.position.copy(P(ms.x, ms.h, ms.z));
    floraGrp.add(mMesh);
  }

  // Golden hay floor scatter inside stable & around manger (InstancedMesh)
  const hayGeo = new THREE.BoxGeometry(0.05, 0.025, 0.75);
  const hayCount = 200;
  const hayInst = new THREE.InstancedMesh(hayGeo, getBaseMaterial('hay'), hayCount);
  hayInst.receiveShadow = true;
  for (let i = 0; i < hayCount; i++) {
    const hx = 7.4 + rng() * 11.2;
    const hz = 5.0 + rng() * 4.2;
    dummy.position.copy(P(hx, 0.04 + rng() * 0.05, hz));
    dummy.rotation.set((rng() - 0.5) * 0.15, rng() * Math.PI, (rng() - 0.5) * 0.15);
    dummy.scale.set(0.8 + rng() * 0.5, 1, 0.7 + rng() * 0.7);
    dummy.updateMatrix();
    hayInst.setMatrixAt(i, dummy.matrix);
  }
  hayInst.instanceMatrix.needsUpdate = true;
  floraGrp.add(hayInst);

  // Timber deck & well-base pebbles (clear of Hay-Awning posts)
  const cliffPebbleGeo = new THREE.DodecahedronGeometry(0.24, 0);
  const cliffPebbles = new THREE.InstancedMesh(cliffPebbleGeo, getBaseMaterial('limestoneFinal'), 34);
  cliffPebbles.castShadow = true;
  cliffPebbles.receiveShadow = true;
  const cliffZones = [
    [5.3, 9.2], [5.8, 11.2], [5.4, 13.8], [22.6, 8.7], [25.6, 8.6],
    [27.8, 8.7], [30.8, 8.7], [26.0, 11.9], [28.6, 11.9], [3.8, 11.4]
  ];
  for (let i = 0; i < 34; i++) {
    const cz = cliffZones[i % cliffZones.length];
    const hOff = cz[1] > 11.5 && cz[0] > 25 ? 1.06 : 0.08;
    dummy.position.copy(P(cz[0] + (rng() - 0.5) * 0.8, hOff, cz[1] + (rng() - 0.5) * 0.45));
    dummy.rotation.set(rng() * 3, rng() * 3, rng() * 3);
    dummy.scale.set(0.6 + rng() * 0.8, 0.4 + rng() * 0.4, 0.6 + rng() * 0.7);
    dummy.updateMatrix();
    cliffPebbles.setMatrixAt(i, dummy.matrix);
  }
  cliffPebbles.instanceMatrix.needsUpdate = true;
  floraGrp.add(cliffPebbles);

  parts.push(
    makePart({
      id: 'gc_moss_hay_pebbles',
      group: 'gc_moss_hay_pebbles',
      step: 41,
      object3D: floraGrp,
      label: 'Moss Meadows, Stable Floor Hay & Cliff Pebbles',
      dimsText: '200 floor hay straws, 7 moss patches, 38 cliff-base stones',
      explode: [0, 1.0, 0]
    })
  );

  // Step 42: Weathering Dust & Aged Ground Patina
  const dustGrp = new THREE.Group();
  const dustSpots = [
    [6.5, 0.03, 4.5, 0.7],
    [11.2, 0.03, 4.5, 0.65],
    [15.8, 0.03, 4.5, 0.65],
    [19.5, 0.03, 4.5, 0.75],
    [6.0, 0.03, 9.0, 0.9],
    [20.0, 0.03, 9.0, 0.9],
    [2.5, 0.03, 12.0, 1.6]
  ];
  for (const [dx, dh, dz, dr] of dustSpots) {
    const dPatch = makeMesh(new THREE.CylinderGeometry(dr, dr * 1.15, 0.04, 10), 'earthWeathered', false, true);
    dPatch.position.copy(P(dx, dh, dz));
    dustGrp.add(dPatch);
  }
  parts.push(
    makePart({
      id: 'gc_weather_dust',
      group: 'gc_weather_dust',
      step: 42,
      object3D: dustGrp,
      label: 'Aged Wood Dry-Brush & Base Dusting Patina',
      dimsText: 'Weathering applied to stable timbers, fence & post footings',
      explode: [0, 0.3, 0]
    })
  );

  return parts;
}
