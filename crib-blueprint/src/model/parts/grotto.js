import * as THREE from 'three';
import { P, noise3D } from '../units.js';
import { makeMesh, makePart } from './partHelper.js';

function makeULayerShape(outerX0, outerX1, outerZ0, outerZ1, innerX0, innerX1, innerZ1) {
  // Shape in 2D (x, y) where x = design x - 13 (centered), y = design z - 13 (so after rotateX(-PI/2): local Z = -y)
  // Easier: work in world relative coords directly: u = x - 13, v = z - 13.
  // If we rotateX(+PI/2), shape (u, v) maps to world (u, -extrudeZ, v).
  // Wait: if we rotateX(-PI/2), shape (u, v) maps to world (u, +extrudeZ, -v).
  // So let shapeY = -(z - 13) -> after rotateX(-PI/2), worldZ = -shapeY = z - 13! Wait: in world space, design z goes toward -Z!
  // Design P(x, h, z) = (x - 17, h, 9 - z). Relative to (13, 0, 13): dx = x - 13, dz_world = -(z - 13).
  // With rotateX(-PI/2), shape (u, v) -> (u, extrudeZ, -v). So v = (z - 13) gives dz_world = -(z - 13)! Let's double check:
  // Point (u, v) rotated by -90 deg around X: y' = y*cos(-90) - z*sin(-90) = z, z' = y*sin(-90) + z*cos(-90) = -y.
  // Yes! v = z - 13 -> world dz = -(z - 13)!
  const s = new THREE.Shape();
  const ox0 = outerX0 - 13;
  const ox1 = outerX1 - 13;
  const oz0 = outerZ0 - 13;
  const oz1 = outerZ1 - 13;
  const ix0 = innerX0 - 13;
  const ix1 = innerX1 - 13;
  const iz1 = innerZ1 - 13;

  s.moveTo(ox0, oz0);
  s.lineTo(ix0, oz0);
  s.lineTo(ix0, iz1);
  s.lineTo(ix1, iz1);
  s.lineTo(ix1, oz0);
  s.lineTo(ox1, oz0);
  s.lineTo(ox1, oz1);
  s.lineTo(ox0, oz1);
  s.closePath();
  return s;
}

function makeCarvedGrottoGroup() {
  const grp = new THREE.Group();

  // Outer arch cross-section (in x relative to 13, y=height 0..14) with inner cave arch (width 11 -> -5.5..+5.5, h=10)
  const archShape = new THREE.Shape();
  // Outer silhouette: base -8..+8, tapering up to flat angel ledge -2.8..+2.8 at h=14
  archShape.moveTo(-8.0, 0);
  archShape.lineTo(-5.5, 0);
  // Inner arch curve from (-5.5, 0) up over (0, 10) down to (+5.5, 0)
  const archSegs = 28;
  for (let i = 0; i <= archSegs; i++) {
    const t = Math.PI * (1 - i / archSegs);
    const ax = Math.cos(t) * 5.5;
    const ay = Math.sin(t) * 10.0;
    archShape.lineTo(ax, ay);
  }
  archShape.lineTo(8.0, 0);
  archShape.lineTo(7.8, 4.5);
  archShape.lineTo(7.2, 8.8);
  archShape.lineTo(6.2, 12.2);
  archShape.lineTo(3.6, 14.0);
  archShape.lineTo(-3.6, 14.0);
  archShape.lineTo(-6.2, 12.2);
  archShape.lineTo(-7.2, 8.8);
  archShape.lineTo(-7.8, 4.5);
  archShape.closePath();

  // Front tunnel wall (z = 9..15 -> length 6)
  // Extrude along +Z (0..6), centered at world z for design 9..15
  const frontGeo = new THREE.ExtrudeGeometry(archShape, {
    depth: 6.0,
    bevelEnabled: false,
    curveSegments: 16,
    steps: 12
  });
  // Extrude goes 0..6 in +Z. In world coords, design z=9 is world z=0, design z=15 is world z=-6.
  // So translate Z by -6 so z spans -6..0 (design z 15..9)!
  frontGeo.translate(0, 0, -6.0);

  // Displace organic rock faces while keeping bottom, angel ledge, and ledger zone intact
  const posF = frontGeo.attributes.position;
  for (let i = 0; i < posF.count; i++) {
    let vx = posF.getX(i);
    let vy = posF.getY(i);
    let vz = posF.getZ(i); // -6..0 -> design z = 9 - vz

    const isBottom = vy < 0.08;
    const isAngelLedge = vy > 13.7 && Math.abs(vx) < 2.8 && vz > -4.8 && vz < -1.2;
    if (!isBottom && !isAngelLedge) {
      const n = noise3D(vx * 0.75, vy * 0.85, vz * 0.8);
      const bump = n * 0.32;
      // Radial-ish perturbation clamped strictly inside x[-8,8], y[0,14], z[-6,0]
      vx = Math.max(-8.0, Math.min(8.0, vx + bump * (vx >= 0 ? 0.5 : -0.5) + n * 0.15));
      vy = Math.max(0.0, Math.min(14.0, vy + n * 0.18));
      vz = Math.max(-6.0, Math.min(0.0, vz + n * 0.12));
    }
    posF.setXYZ(i, vx, vy, vz);
  }
  frontGeo.computeVertexNormals();

  const frontMesh = makeMesh(frontGeo, 'thermocol');
  frontMesh.position.copy(P(13, 0, 9));
  grp.add(frontMesh);

  // Rear solid cave back wall (z = 15..17 -> depth 2), with vertical wire groove on the rear face
  const backShape = new THREE.Shape();
  backShape.moveTo(-8.0, 0);
  backShape.lineTo(8.0, 0);
  backShape.lineTo(7.8, 4.5);
  backShape.lineTo(7.1, 8.8);
  backShape.lineTo(6.0, 12.2);
  backShape.lineTo(3.6, 14.0);
  backShape.lineTo(-3.6, 14.0);
  backShape.lineTo(-6.0, 12.2);
  backShape.lineTo(-7.1, 8.8);
  backShape.lineTo(-7.8, 4.5);
  backShape.closePath();

  const backGeo = new THREE.ExtrudeGeometry(backShape, {
    depth: 2.0,
    bevelEnabled: false,
    steps: 6
  });
  backGeo.translate(0, 0, -2.0); // spans -2..0 relative to z=15 -> design z=17..15

  const posB = backGeo.attributes.position;
  for (let i = 0; i < posB.count; i++) {
    let vx = posB.getX(i);
    let vy = posB.getY(i);
    let vz = posB.getZ(i);

    const isBottom = vy < 0.08;
    // Wire channel notch on rear face (vz near -2, |vx| < 0.35, vy < 12.5)
    if (vz < -1.85 && Math.abs(vx) < 0.35 && vy > 0.2 && vy < 12.5) {
      vz = -1.68;
    } else if (!isBottom) {
      const n = noise3D(vx * 0.8 + 3, vy * 0.9, vz * 0.8);
      vx = Math.max(-8.0, Math.min(8.0, vx + n * 0.22));
      vy = Math.max(0.0, Math.min(14.0, vy + n * 0.16));
    }
    posB.setXYZ(i, vx, vy, vz);
  }
  backGeo.computeVertexNormals();

  const backMesh = makeMesh(backGeo, 'thermocol');
  backMesh.position.copy(P(13, 0, 15));
  grp.add(backMesh);

  // Subtle floor rock skirt inside grotto (z=9..15, h=0..0.15)
  const caveFloor = makeMesh(new THREE.BoxGeometry(11.0, 0.14, 5.9), 'thermocol');
  caveFloor.position.copy(P(13, 0.07, 12));
  grp.add(caveFloor);

  // Organic shoulder boulders flanking the arch mouth (strictly within x 5..21, z 9..13, h 0..11)
  const boulders = [
    { x: 6.4, h: 1.4, z: 9.8, rx: 1.3, ry: 1.4, rz: 0.8 },
    { x: 19.6, h: 1.5, z: 9.8, rx: 1.3, ry: 1.5, rz: 0.8 },
    { x: 6.6, h: 4.5, z: 9.9, rx: 1.1, ry: 1.8, rz: 0.7 },
    { x: 19.4, h: 4.8, z: 9.9, rx: 1.1, ry: 1.7, rz: 0.7 },
    { x: 8.6, h: 11.4, z: 9.9, rx: 1.6, ry: 1.1, rz: 0.75 },
    { x: 17.4, h: 11.3, z: 9.9, rx: 1.6, ry: 1.1, rz: 0.75 }
  ];
  boulders.forEach((b, idx) => {
    const bg = new THREE.DodecahedronGeometry(1, 1);
    bg.scale(b.rx, b.ry, b.rz);
    const bp = bg.attributes.position;
    for (let i = 0; i < bp.count; i++) {
      const n = noise3D(bp.getX(i) + idx, bp.getY(i), bp.getZ(i));
      bp.setXYZ(i, bp.getX(i) * (1 + n * 0.12), bp.getY(i) * (1 + n * 0.1), bp.getZ(i) * (1 + n * 0.1));
    }
    bg.computeVertexNormals();
    const bm = makeMesh(bg, 'thermocol');
    bm.position.copy(P(b.x, b.h, b.z));
    grp.add(bm);
  });

  return grp;
}

export function buildGrottoParts() {
  const parts = [];

  // Step 12: 10 U-shaped layers (h = 0..10), each 1 in thick, staggered animation
  for (let i = 0; i < 10; i++) {
    const h0 = i;
    // Slight step-in on layers 8..9 to suggest arch curve
    const inset = i >= 7 ? (i - 6) * 0.85 : 0;
    const shape = makeULayerShape(5, 21, 9, 17, 7.5 + inset, 18.5 - inset, 15);
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.96, bevelEnabled: false });
    geo.rotateX(-Math.PI / 2);
    const mesh = makeMesh(geo, 'thermocol');
    mesh.position.copy(P(13, h0, 13));

    parts.push(
      makePart({
        id: `grotto_u_${i}`,
        group: 'grotto_u_layers',
        step: 12,
        removeStep: 14,
        object3D: mesh,
        label: `Grotto U-Layer ${i + 1} (h = ${h0}–${h0 + 1} in)`,
        dimsText: '16 × 8 × 1 in thermocol layer (11 × 6 in cave opening)',
        explode: [0, 0.8 * (i + 1), -1],
        staggerOrder: i
      })
    );
  }

  // Step 13: 4 Solid Cap Layers (h = 10..14), shrinking dome + flat angel ledge
  const caps = [
    { w: 15.2, d: 7.8, z: 13.0 },
    { w: 13.6, d: 7.2, z: 12.8 },
    { w: 11.2, d: 6.4, z: 12.6 },
    { w: 7.4, d: 5.0, z: 12.2 }
  ];
  caps.forEach((c, i) => {
    const geo = new THREE.BoxGeometry(c.w, 0.96, c.d);
    const mesh = makeMesh(geo, 'thermocol');
    mesh.position.copy(P(13, 10 + i + 0.5, c.z));

    parts.push(
      makePart({
        id: `grotto_cap_${i}`,
        group: 'grotto_cap_layers',
        step: 13,
        removeStep: 14,
        object3D: mesh,
        label: `Grotto Cap Layer ${11 + i} (h = ${10 + i}–${11 + i} in)`,
        dimsText: `${c.w} × ${c.d} × 1 in solid dome cap`,
        explode: [0, 8 + i * 0.9, -1],
        staggerOrder: i
      })
    );
  });

  // Step 14: Carved Organic Cave + Arched Mouth + Wire Channel (stages: thermocol -> putty -> limestoneBase -> limestoneFinal)
  const carvedGrp = makeCarvedGrottoGroup();
  parts.push(
    makePart({
      id: 'grotto_carved',
      group: 'grotto_carved',
      step: 14,
      object3D: carvedGrp,
      stages: [
        { step: 14, matKey: 'thermocol' },
        { step: 15, matKey: 'putty' },
        { step: 16, matKey: 'limestoneBase' },
        { step: 17, matKey: 'limestoneFinal' }
      ],
      label: 'Sculpted Limestone Grotto (Modular on Pegs)',
      dimsText: '16 w × 8 d × 14 h in; arched mouth 11 w × 10 h in; flat angel ledge h = 14 in',
      explode: [0, 3.5, -2.5]
    })
  );

  return parts;
}
