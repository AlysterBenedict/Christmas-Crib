import * as THREE from 'three';
import { P, STOCK } from '../units.js';
import { getBaseMaterial } from '../../scene/materials.js';

const icsGeomCache = new Map();

/**
 * Generates a real rounded-end ice-cream stick BufferGeometry centered at origin.
 * Dimensions: length along X (default 4.5), width along Z (default 0.4), thickness along Y (default 0.08).
 */
export function getIceCreamStickGeometry(len = STOCK.ics.len, w = STOCK.ics.w, t = STOCK.ics.h) {
  const key = `${len}_${w}_${t}`;
  if (icsGeomCache.has(key)) return icsGeomCache.get(key);

  const r = w * 0.5;
  const straight = Math.max(0.05, len - w);
  const hx = straight * 0.5;

  const shape = new THREE.Shape();
  shape.moveTo(-hx, -r);
  shape.lineTo(hx, -r);
  shape.absarc(hx, 0, r, -Math.PI / 2, Math.PI / 2, false);
  shape.lineTo(-hx, r);
  shape.absarc(-hx, 0, r, Math.PI / 2, (Math.PI * 3) / 2, false);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: t,
    bevelEnabled: false,
    curveSegments: 8
  });
  // Extrude is along +Z, shape in XY. Rotate X by -PI/2 so shape lies in XZ and thickness is along Y.
  geo.rotateX(-Math.PI / 2);
  geo.center();
  geo.computeVertexNormals();
  icsGeomCache.set(key, geo);
  return geo;
}

/**
 * Creates a Mesh with shadow casting/receiving enabled and standard userData.
 */
export function makeMesh(geo, matKey, castShadow = true, receiveShadow = true) {
  const mesh = new THREE.Mesh(geo, getBaseMaterial(matKey));
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  mesh.userData.defaultMatKey = matKey;
  return mesh;
}

/**
 * Creates a stick/beam mesh spanning between two design-space points p1=[x,h,z] and p2=[x,h,z].
 */
export function createSpanStick(p1, p2, w, h, matKey, roundedIcs = false) {
  const v1 = P(p1[0], p1[1], p1[2]);
  const v2 = P(p2[0], p2[1], p2[2]);
  const delta = new THREE.Vector3().subVectors(v2, v1);
  const len = delta.length();
  const mid = new THREE.Vector3().addVectors(v1, v2).multiplyScalar(0.5);

  const geo = roundedIcs
    ? getIceCreamStickGeometry(len, w, h)
    : new THREE.BoxGeometry(len, h, w);

  const mesh = makeMesh(geo, matKey);
  mesh.position.copy(mid);

  // Align local +X with delta vector
  const dir = delta.clone().normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir);
  mesh.quaternion.copy(q);
  return mesh;
}

/**
 * Builds a standardized part record for the stepper and BOM validator.
 */
export function makePart({
  id,
  group,
  step,
  removeStep = null,
  object3D,
  stages = null,
  cut = null,
  label,
  dimsText = '',
  explode = [0, 0, 0],
  isEnvelopeExempt = false,
  isReference = false,
  isIdol = false,
  staggerOrder = 0
}) {
  object3D.userData.partId = id;
  object3D.userData.partGroup = group;
  object3D.userData.partLabel = label;
  object3D.userData.step = step;
  object3D.traverse((child) => {
    if (child.isMesh) {
      child.userData.partId = id;
      child.userData.partLabel = label;
      child.userData.dimsText = dimsText;
      child.userData.step = step;
      if (!child.userData.defaultMatKey && child.material?.userData?.matKey) {
        child.userData.defaultMatKey = child.material.userData.matKey;
      }
    }
  });

  return {
    id,
    group,
    step,
    removeStep,
    object3D,
    stages,
    cut,
    label,
    dimsText,
    explode,
    isEnvelopeExempt,
    isReference,
    isIdol,
    staggerOrder
  };
}
