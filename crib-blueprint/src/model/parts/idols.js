import * as THREE from 'three';
import { P, faceTowardAngle } from '../units.js';
import { makeMesh, makePart } from './partHelper.js';

function createBaseDisk(radius = 1.0) {
  const b = makeMesh(new THREE.CylinderGeometry(radius, radius * 1.04, 0.16, 14), 'earthWeathered');
  b.position.y = 0.08;
  return b;
}

function createHumanIdol({
  height = 6.5,
  robeMat = 'robeJoseph',
  veilMat = null,
  crownMat = null,
  kneeling = false,
  hasStaff = false,
  hasWings = false,
  hasLamb = false,
  hasGift = false,
  noBaseDisk = false
}) {
  const grp = new THREE.Group();
  if (!noBaseDisk) grp.add(createBaseDisk(kneeling ? 1.15 : 1.0));

  const bodyH = kneeling ? height * 0.72 : height * 0.78;
  const headR = height * 0.115;

  // Sculpted tapered robe
  const robe = makeMesh(new THREE.CylinderGeometry(headR * 1.35, kneeling ? 1.02 : 0.82, bodyH, 12), robeMat);
  robe.position.y = 0.16 + bodyH * 0.5;
  grp.add(robe);

  // Mantle / cloak shoulders
  const cloak = makeMesh(new THREE.CylinderGeometry(headR * 1.45, headR * 1.8, bodyH * 0.38, 12), veilMat || robeMat);
  cloak.position.y = 0.16 + bodyH * 0.8;
  grp.add(cloak);

  // Head
  const headY = 0.16 + bodyH + headR * 0.9;
  const head = makeMesh(new THREE.SphereGeometry(headR, 12, 10), 'idolSkin');
  head.position.y = headY;
  grp.add(head);

  if (veilMat) {
    const veil = makeMesh(new THREE.SphereGeometry(headR * 1.12, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.65), veilMat);
    veil.position.y = headY + headR * 0.08;
    veil.rotation.x = -0.35;
    grp.add(veil);
  }

  if (crownMat) {
    const crown = makeMesh(new THREE.CylinderGeometry(headR * 1.05, headR * 0.92, headR * 0.65, 8), crownMat);
    crown.position.y = headY + headR * 0.9;
    grp.add(crown);
  }

  if (hasStaff) {
    const staff = makeMesh(new THREE.CylinderGeometry(0.055, 0.055, height * 0.95, 6), 'woodWalnut');
    staff.position.set(0.68, 0.16 + height * 0.47, 0.25);
    staff.rotation.z = -0.06;
    grp.add(staff);
  }

  if (hasGift) {
    const gift = makeMesh(new THREE.BoxGeometry(0.55, 0.45, 0.55), 'robeGold');
    gift.position.set(0, 0.16 + bodyH * 0.68, 0.72);
    grp.add(gift);
  }

  if (hasLamb) {
    const lamb = makeMesh(new THREE.SphereGeometry(0.42, 8, 8), 'sheepWool');
    lamb.scale.set(1.3, 0.8, 0.75);
    lamb.position.set(0.1, 0.16 + bodyH * 0.68, 0.65);
    grp.add(lamb);
  }

  if (hasWings) {
    for (const side of [-1, 1]) {
      const wing = makeMesh(new THREE.BoxGeometry(0.14, height * 0.52, height * 0.34), 'veilWhite');
      wing.position.set(side * 0.68, 0.16 + bodyH * 0.75, -0.52);
      wing.rotation.y = side * 0.42;
      wing.rotation.x = -0.25;
      grp.add(wing);
    }
  }

  return grp;
}

function createQuadruped({ length, height, width, matKey, neckHeight = 0.8, hasHorns = false, hasHump = false, woolly = false }) {
  const grp = new THREE.Group();
  grp.add(createBaseDisk(Math.max(width * 0.85, length * 0.36)));

  const torsoH = height * 0.42;
  const torsoY = height * 0.46;

  // Torso
  const body = makeMesh(new THREE.BoxGeometry(width, torsoH, length * 0.68), matKey);
  body.position.set(0, torsoY, 0);
  grp.add(body);

  if (woolly) {
    const fleece = makeMesh(new THREE.SphereGeometry(width * 0.65, 10, 8), matKey);
    fleece.scale.set(1.0, 0.9, 1.35);
    fleece.position.set(0, torsoY + 0.08, 0);
    grp.add(fleece);
  }

  if (hasHump) {
    const hump = makeMesh(new THREE.SphereGeometry(width * 0.58, 10, 8), matKey);
    hump.scale.set(0.9, 1.25, 1.15);
    hump.position.set(0, torsoY + torsoH * 0.62, 0.1);
    grp.add(hump);
  }

  // 4 Legs
  const legH = torsoY - 0.12;
  const lx = width * 0.34;
  const lz = length * 0.24;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const leg = makeMesh(new THREE.CylinderGeometry(width * 0.14, width * 0.12, legH, 6), matKey);
      leg.position.set(sx * lx, 0.12 + legH * 0.5, sz * lz);
      grp.add(leg);
    }
  }

  // Neck + Head (+Z is forward)
  const neck = makeMesh(new THREE.CylinderGeometry(width * 0.24, width * 0.32, neckHeight, 8), matKey);
  neck.position.set(0, torsoY + neckHeight * 0.45, length * 0.36);
  neck.rotation.x = 0.42;
  grp.add(neck);

  const head = makeMesh(new THREE.BoxGeometry(width * 0.52, width * 0.48, length * 0.24), matKey);
  head.position.set(0, torsoY + neckHeight * 0.85, length * 0.48);
  grp.add(head);

  if (hasHorns) {
    for (const side of [-1, 1]) {
      const horn = makeMesh(new THREE.ConeGeometry(0.11, 0.75, 6), 'veilWhite');
      horn.position.set(side * width * 0.36, torsoY + neckHeight * 1.05, length * 0.46);
      horn.rotation.z = -side * 0.7;
      grp.add(horn);
    }
  }

  return grp;
}

export function buildIdolsParts() {
  const parts = [];

  // Step 43: Holy Family (Baby Jesus in manger, Mary kneeling at (11, 0, 7), Joseph standing at (15.2, 0, 7.5))
  const holyGrp = new THREE.Group();

  // Baby Jesus (~4 in long swaddled figure resting atop manger hay at (13, 1.85, 8.0))
  const babyGrp = new THREE.Group();
  const swaddle = makeMesh(new THREE.CylinderGeometry(0.36, 0.28, 3.0, 10), 'veilWhite');
  swaddle.rotation.z = Math.PI / 2;
  const babyHead = makeMesh(new THREE.SphereGeometry(0.38, 10, 10), 'idolSkin');
  babyHead.position.set(-1.6, 0.12, 0);
  babyGrp.add(swaddle, babyHead);
  babyGrp.position.copy(P(13.0, 1.98, 8.0));
  holyGrp.add(babyGrp);

  // Mary kneeling (4.5 in tall) at (10.9, 0, 7.0) facing manger (13, 8)
  const mary = createHumanIdol({ height: 4.5, robeMat: 'robeMary', veilMat: 'veilWhite', kneeling: true });
  mary.position.copy(P(10.9, 0, 7.0));
  mary.rotation.y = faceTowardAngle(10.9, 7.0, 13.0, 8.0);
  holyGrp.add(mary);

  // Joseph standing (6.5 in tall) at (15.2, 0, 7.5) facing manger (13, 8)
  const joseph = createHumanIdol({ height: 6.5, robeMat: 'robeJoseph', veilMat: 'robeShepherd', hasStaff: true });
  joseph.position.copy(P(15.2, 0, 7.5));
  joseph.rotation.y = faceTowardAngle(15.2, 7.5, 13.0, 8.0);
  holyGrp.add(joseph);

  parts.push(
    makePart({
      id: 'idol_holy_family',
      group: 'idol_holy_family',
      step: 43,
      object3D: holyGrp,
      label: 'Holy Family (Baby Jesus, Mary & Joseph)',
      dimsText: 'Jesus 4" in manger, Mary 4.5" kneeling, Joseph 6.5" standing',
      explode: [0, 3.0, 2.0],
      isIdol: true
    })
  );

  // Step 44: Ox (5.5 L x 3.5 H) & Donkey (5.0 L x 4.5 H) inside grotto
  const animalsGrp = new THREE.Group();
  const ox = createQuadruped({ length: 5.2, height: 3.5, width: 1.75, matKey: 'oxBrown', neckHeight: 1.1, hasHorns: true });
  ox.position.copy(P(9.6, 0.14, 11.4));
  ox.rotation.y = faceTowardAngle(9.6, 11.4, 13.0, 8.0);
  animalsGrp.add(ox);

  const donkey = createQuadruped({ length: 4.8, height: 4.4, width: 1.45, matKey: 'donkeyGrey', neckHeight: 1.5 });
  donkey.position.copy(P(16.4, 0.14, 11.4));
  donkey.rotation.y = faceTowardAngle(16.4, 11.4, 13.0, 8.0);
  animalsGrp.add(donkey);

  parts.push(
    makePart({
      id: 'idol_stable_animals',
      group: 'idol_stable_animals',
      step: 44,
      object3D: animalsGrp,
      label: 'Ox & Donkey Inside Sanctuary',
      dimsText: 'Ox 5.2×3.5 in at (9.6", 11.4"); Donkey 4.8×4.4 in at (16.4", 11.4")',
      explode: [0, 3.0, 1.0],
      isIdol: true
    })
  );

  // Step 45: 3 Shepherds + 4 Sheep
  const shepGrp = new THREE.Group();
  const shepherds = [
    { x: 2.2, h: 0.65, z: 8.8, ht: 6.4, staff: true, lamb: false, robe: 'robeShepherd' },
    { x: 4.4, h: 0.22, z: 8.5, ht: 6.2, staff: false, lamb: true, robe: 'robeJoseph' },
    { x: 5.9, h: 0.0, z: 7.3, ht: 6.5, staff: true, lamb: false, robe: 'robeEmerald' }
  ];
  for (const s of shepherds) {
    const fig = createHumanIdol({ height: s.ht, robeMat: s.robe, veilMat: 'veilWhite', hasStaff: s.staff, hasLamb: s.lamb });
    fig.position.copy(P(s.x, s.h, s.z));
    fig.rotation.y = faceTowardAngle(s.x, s.z, 13.0, 7.5);
    shepGrp.add(fig);
  }

  const sheepSpots = [
    { x: 2.2, z: 3.1, tx: 6.0, tz: 3.5 },
    { x: 4.0, z: 4.3, tx: 13.0, tz: 7.5 },
    { x: 5.9, z: 3.5, tx: 13.0, tz: 7.5 },
    { x: 4.6, z: 6.8, tx: 13.0, tz: 7.5 }
  ];
  for (const sh of sheepSpots) {
    const sheep = createQuadruped({ length: 2.4, height: 2.0, width: 0.95, matKey: 'sheepWool', neckHeight: 0.7, woolly: true });
    sheep.position.copy(P(sh.x, 0.04, sh.z));
    sheep.rotation.y = faceTowardAngle(sh.x, sh.z, sh.tx, sh.tz);
    shepGrp.add(sheep);
  }

  parts.push(
    makePart({
      id: 'idol_shepherds_sheep',
      group: 'idol_shepherds_sheep',
      step: 45,
      object3D: shepGrp,
      label: '3 Shepherds & 4 Sheep Flock',
      dimsText: '6.2–6.5 in shepherds on meadow; 2.4×2 in sheep at pen & gate',
      explode: [-2.5, 2.5, 1.5],
      isIdol: true
    })
  );

  // Step 46: 3 Wise Men + Camel on right path
  const kingsGrp = new THREE.Group();
  const kings = [
    { x: 21.5, z: 2.8, ht: 6.6, robe: 'robeCrimson', crown: 'robeGold' },
    { x: 24.2, z: 3.4, ht: 6.5, robe: 'robeEmerald', crown: 'robeGold' },
    { x: 27.3, z: 2.6, ht: 6.7, robe: 'robePurple', crown: 'robeGold' }
  ];
  for (const k of kings) {
    const fig = createHumanIdol({ height: k.ht, robeMat: k.robe, crownMat: k.crown, hasGift: true });
    fig.position.copy(P(k.x, 0.04, k.z));
    fig.rotation.y = faceTowardAngle(k.x, k.z, 13.0, 7.5);
    kingsGrp.add(fig);
  }

  const camel = createQuadruped({ length: 5.8, height: 5.9, width: 1.75, matKey: 'camelTan', neckHeight: 2.6, hasHump: true });
  camel.position.copy(P(30.5, 0.04, 6.2));
  camel.rotation.y = faceTowardAngle(30.5, 6.2, 22.0, 4.0);
  kingsGrp.add(camel);

  parts.push(
    makePart({
      id: 'idol_kings_camel',
      group: 'idol_kings_camel',
      step: 46,
      object3D: kingsGrp,
      label: '3 Wise Men (Kings) & Baggage Camel',
      dimsText: '6.5–6.7 in Kings on sand path; 5.8×5.9 in Camel at (30.5", 6.2")',
      explode: [2.5, 2.5, 1.5],
      isIdol: true
    })
  );

  // Step 47: Kneeling Angel (on grotto ledge h=14) & Hanging "Gloria" Angel (backdrop)
  const angelsGrp = new THREE.Group();

  const kneelAngel = createHumanIdol({ height: 4.5, robeMat: 'robeAngel', veilMat: 'robeGold', kneeling: true, hasWings: true });
  kneelAngel.position.copy(P(13.0, 14.0, 12.0));
  kneelAngel.rotation.y = faceTowardAngle(13.0, 12.0, 13.0, 0.0);
  angelsGrp.add(kneelAngel);

  // Hanging Gloria Angel suspended from top of left backdrop at (4.5, 14.5..20.5, 16.3)
  const gloriaAngel = createHumanIdol({
    height: 5.8,
    robeMat: 'robeAngel',
    veilMat: 'robeMary',
    hasWings: true,
    noBaseDisk: true
  });
  gloriaAngel.position.copy(P(4.5, 14.5, 16.1));
  gloriaAngel.rotation.y = faceTowardAngle(4.5, 16.1, 12.0, 4.0);
  angelsGrp.add(gloriaAngel);

  // Thin clear fishing-line suspension thread to top edge of backdrop (h=22)
  const fishLine = makeMesh(new THREE.CylinderGeometry(0.018, 0.018, 1.9, 6), 'veilWhite', false, false);
  fishLine.position.copy(P(4.5, 21.0, 16.1));
  angelsGrp.add(fishLine);

  parts.push(
    makePart({
      id: 'idol_angels',
      group: 'idol_angels',
      step: 47,
      object3D: angelsGrp,
      label: 'Kneeling Grotto Angel & Hanging Gloria Angel',
      dimsText: 'Grotto ledge h = 14–18.5"; Gloria angel suspended h = 14.5–20.5"',
      explode: [0, 4.5, -1.0],
      isIdol: true
    })
  );

  // Step 48: Final Modular Storage Guide Brackets / Reveal Highlight (subtle gold corner callouts around base)
  const finalGrp = new THREE.Group();
  const cornerPts = [
    [0.15, 0.05, 0.15],
    [33.85, 0.05, 0.15],
    [0.15, 0.05, 17.85],
    [33.85, 0.05, 17.85]
  ];
  for (const [cx, ch, cz] of cornerPts) {
    const marker = makeMesh(new THREE.SphereGeometry(0.18, 10, 10), 'starGoldLit', false, false);
    marker.position.copy(P(cx, ch, cz));
    finalGrp.add(marker);
  }
  parts.push(
    makePart({
      id: 'final_reveal_markers',
      group: 'final_reveal',
      step: 48,
      object3D: finalGrp,
      label: 'Modular Envelope Reference Markers (34 × 18 × 24 in)',
      dimsText: '4 lift-apart modules ready for seasonal storage',
      explode: [0, 0, 0]
    })
  );

  return parts;
}
