import * as THREE from 'three';
import { P, STOCK, BASE_THICK } from '../units.js';
import { makeMesh, makePart, getIceCreamStickGeometry } from './partHelper.js';

/**
 * Virtual workbench shown ONLY in Steps 1-3 (removed at Step 4) and reference table below h=-BASE_THICK.
 */
export function buildWorkbenchAndTable() {
  const parts = [];

  // Reference Table (below base mat: top at h = -BASE_THICK, 34 x 18 x 1.2 top + 4 legs + cloth)
  const tableGrp = new THREE.Group();
  const topMesh = makeMesh(new THREE.BoxGeometry(35.2, 1.2, 19.2), 'tableTop', true, true);
  topMesh.position.copy(P(17, -BASE_THICK - 0.6, 9));
  tableGrp.add(topMesh);

  // Drape cloth skirt on front and sides
  const skirtFront = makeMesh(new THREE.BoxGeometry(35.5, 4.5, 0.25), 'tableCloth', true, true);
  skirtFront.position.copy(P(17, -BASE_THICK - 2.25, -0.55));
  tableGrp.add(skirtFront);

  const legPositions = [
    [1.8, 1.8],
    [32.2, 1.8],
    [1.8, 16.2],
    [32.2, 16.2]
  ];
  for (const [lx, lz] of legPositions) {
    const leg = makeMesh(new THREE.BoxGeometry(1.8, 28.8, 1.8), 'tableTop', true, true);
    leg.position.copy(P(lx, -BASE_THICK - 15.6, lz));
    tableGrp.add(leg);
  }

  parts.push(
    makePart({
      id: 'ref_table',
      group: 'ref_table',
      step: 1,
      object3D: tableGrp,
      label: 'Reference Table (34 × 18 in)',
      dimsText: '34 × 18 in tabletop, 30 in high',
      isEnvelopeExempt: true,
      isReference: true
    })
  );

  // Step 1: Virtual Workbench + Tools + Raw Material Kits (world x=20..42 beside table, removed at step 4)
  const kitGrp = new THREE.Group();
  const wbPos = new THREE.Vector3(28, -0.4, 2); // right beside the table in world space

  const benchTop = makeMesh(new THREE.BoxGeometry(20, 0.8, 14), 'benchMat', true, true);
  benchTop.position.copy(wbPos);
  kitGrp.add(benchTop);

  // Extra raw square stick bundle (100% zero-foam all-wood craft build)
  for (let i = 0; i < 12; i++) {
    const extraSt = makeMesh(new THREE.BoxGeometry(10, STOCK.sq6.h, STOCK.sq6.w), 'woodRaw');
    extraSt.position.set(wbPos.x + 4.8, wbPos.y + 0.55 + Math.floor(i / 4) * 0.28, wbPos.z - 3.6 + (i % 4) * 0.3);
    kitGrp.add(extraSt);
  }

  // Glue gun silhouette
  const gunGroup = new THREE.Group();
  const gunBarrel = makeMesh(new THREE.BoxGeometry(2.6, 0.7, 0.5), 'toolBlue');
  const gunGrip = makeMesh(new THREE.BoxGeometry(0.6, 1.7, 0.45), 'toolBlue');
  gunGrip.position.set(-0.7, -1.0, 0);
  gunGrip.rotation.z = 0.25;
  const gunNozzle = makeMesh(new THREE.CylinderGeometry(0.12, 0.2, 0.7, 8), 'toolSteel');
  gunNozzle.rotation.z = -Math.PI / 2;
  gunNozzle.position.set(1.6, 0, 0);
  gunGroup.add(gunBarrel, gunGrip, gunNozzle);
  gunGroup.position.set(wbPos.x - 6.2, wbPos.y + 1.8, wbPos.z + 3.5);
  kitGrp.add(gunGroup);

  // Junior hacksaw + cutter
  const sawBlade = makeMesh(new THREE.BoxGeometry(6.5, 0.08, 0.5), 'toolSteel');
  sawBlade.position.set(wbPos.x - 3.0, wbPos.y + 0.55, wbPos.z + 4.8);
  sawBlade.rotation.y = 0.2;
  const sawHandle = makeMesh(new THREE.BoxGeometry(2.0, 0.45, 0.6), 'toolOrange');
  sawHandle.position.set(wbPos.x - 6.6, wbPos.y + 0.65, wbPos.z + 5.5);
  sawHandle.rotation.y = 0.2;
  kitGrp.add(sawBlade, sawHandle);

  // Paint & Fevicol bottles
  const bottleColors = ['paintBottle', 'robeCrimson', 'robeEmerald', 'robeGold', 'sunboardRaw'];
  bottleColors.forEach((mat, i) => {
    const b = makeMesh(new THREE.CylinderGeometry(0.45, 0.45, 1.5, 10), mat);
    b.position.set(wbPos.x + 1.5 + i * 1.15, wbPos.y + 1.15, wbPos.z + 4.5);
    kitGrp.add(b);
  });

  // Ice-cream stick packs (4 taller bundles for 100% zero-foam wood build)
  for (let p = 0; p < 4; p++) {
    for (let s = 0; s < 22; s++) {
      const stick = makeMesh(getIceCreamStickGeometry(), 'icsRaw');
      stick.position.set(wbPos.x - 6.8 + p * 4.5, wbPos.y + 0.5 + s * 0.085, wbPos.z - 2.6);
      stick.rotation.y = (s % 2) * 0.04;
      kitGrp.add(stick);
    }
  }

  parts.push(
    makePart({
      id: 'wb_kit',
      group: 'wb_kit',
      step: 1,
      removeStep: 4,
      object3D: kitGrp,
      label: 'Workbench Materials & Tools Kit',
      dimsText: '100% zero-foam 6 mm sticks, 750+ ICS bundles, paints, glue gun & saw',
      explode: [0, 2, 0],
      isEnvelopeExempt: true
    })
  );

  // Step 1 raw 12" square sticks (removed at Step 2 when cut)
  const rawSticksGrp = new THREE.Group();
  for (let i = 0; i < 24; i++) {
    const row = Math.floor(i / 8);
    const col = i % 8;
    const st = makeMesh(new THREE.BoxGeometry(12, STOCK.sq6.h, STOCK.sq6.w), 'woodRaw');
    st.position.set(wbPos.x - 2.0, wbPos.y + 0.55 + row * 0.3, wbPos.z + 0.2 + col * 0.32);
    rawSticksGrp.add(st);
  }
  parts.push(
    makePart({
      id: 'wb_raw_sticks',
      group: 'wb_raw_sticks',
      step: 1,
      removeStep: 2,
      object3D: rawSticksGrp,
      label: 'Uncut 12-inch Square Craft Sticks',
      dimsText: '6 mm × 12 in raw pine stock',
      explode: [0, 2, 0],
      isEnvelopeExempt: true
    })
  );

  // Step 2 cut square stick bundles (staged raw -> walnut at Step 3, removed at Step 4)
  const cutBundlesGrp = new THREE.Group();
  const bundleSpecs = [
    { len: 10.5, count: 8, ox: -5.5, oz: -0.2 },
    { len: 8.0, count: 6, ox: 4.5, oz: -0.2 },
    { len: 6.5, count: 6, ox: -5.5, oz: 1.4 },
    { len: 6.0, count: 4, ox: 2.5, oz: 1.4 },
    { len: 4.5, count: 6, ox: -5.5, oz: 2.6 },
    { len: 3.0, count: 6, ox: 0.5, oz: 2.6 }
  ];
  for (const b of bundleSpecs) {
    for (let i = 0; i < b.count; i++) {
      const layer = Math.floor(i / 3);
      const col = i % 3;
      const piece = makeMesh(new THREE.BoxGeometry(b.len, STOCK.sq6.h, STOCK.sq6.w), 'woodRaw');
      piece.position.set(wbPos.x + b.ox, wbPos.y + 0.55 + layer * 0.28, wbPos.z + b.oz + col * 0.28);
      cutBundlesGrp.add(piece);
    }
  }

  parts.push(
    makePart({
      id: 'wb_cut_bundles',
      group: 'wb_cut_bundles',
      step: 2,
      removeStep: 4,
      object3D: cutBundlesGrp,
      stages: [
        { step: 2, matKey: 'woodRaw' },
        { step: 3, matKey: 'woodWalnut' }
      ],
      label: 'Cut Square Stick Bundles (Labelled)',
      dimsText: '10.5", 8", 6.5", 6", 4.5", 3" lengths',
      explode: [0, 2, 0],
      isEnvelopeExempt: true
    })
  );

  // Step 3 stained ice-cream sticks pile on workbench (removed at Step 4)
  const stainedIcsGrp = new THREE.Group();
  for (let i = 0; i < 18; i++) {
    const st = makeMesh(getIceCreamStickGeometry(), 'icsWalnut');
    st.position.set(wbPos.x + 5.8 + (i % 2) * 0.45, wbPos.y + 0.5 + Math.floor(i / 2) * 0.1, wbPos.z + 1.8);
    stainedIcsGrp.add(st);
  }
  parts.push(
    makePart({
      id: 'wb_stained_ics',
      group: 'wb_stained_ics',
      step: 3,
      removeStep: 4,
      object3D: stainedIcsGrp,
      label: 'Walnut-Stained Ice-Cream Sticks',
      dimsText: '4.5 × 0.4 in (deck & fence batch)',
      explode: [0, 2, 0],
      isEnvelopeExempt: true
    })
  );

  return parts;
}
