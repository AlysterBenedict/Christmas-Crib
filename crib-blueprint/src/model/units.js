import * as THREE from 'three';

export const TABLE_W = 34;
export const TABLE_D = 18;
export const MAX_H = 24;
export const BASE_THICK = 0.20; // 5 mm sunboard / heavy mount-board mat
export const MDF_THICK = BASE_THICK;

export const STOCK = {
  sq6: {
    id: 'sq6',
    w: 0.25, // ~6 mm
    h: 0.25,
    len: 12,
    kerf: 0.06,
    label: 'Square pine/balsa craft stick (6 mm × 12 in)'
  },
  ics: {
    id: 'ics',
    w: 0.4,
    h: 0.08,
    len: 4.5,
    kerf: 0.04,
    label: 'Standard ice-cream stick (4.5 × 0.4 in)'
  }
};

/**
 * Converts design coordinates (inches) to Three.js world coordinates (inches).
 * Design space:
 *   x: 0..34 from left edge of table
 *   z: 0..18 from front edge of table toward the wall
 *   h: height above top of MDF base board
 * World space:
 *   centred on table (x-17, h, 9-z), so front is +Z toward the default camera.
 */
export function P(x, h, z) {
  return new THREE.Vector3(x - 17, h, 9 - z);
}

/**
 * Returns the world center of an axis-aligned design box [x0..x1] x [h0..h1] x [z0..z1].
 */
export function boxCenter(x0, x1, h0, h1, z0, z1) {
  return P((x0 + x1) * 0.5, (h0 + h1) * 0.5, (z0 + z1) * 0.5);
}

/**
 * Returns rotation.y (radians) so a local +Z-facing object faces from (px, pz) toward (tx, tz) in design space.
 */
export function faceTowardAngle(px, pz, tx, tz) {
  const dx = tx - px;
  const dz = tz - pz;
  return Math.atan2(dx, -dz);
}

/**
 * Returns rotation.y (radians) for a design direction vector (dx, dz).
 */
export function dirToYaw(dx, dz) {
  return Math.atan2(dx, -dz);
}

export function inToCm(inches) {
  return inches * 2.54;
}

export function fmt(inches, dec = 1) {
  const val = Number(inches.toFixed(dec));
  const cm = (inches * 2.54).toFixed(1);
  return `${val} in (${cm} cm)`;
}

export function fmtShort(inches, dec = 1) {
  return `${Number(inches.toFixed(dec))}"`;
}

/**
 * Deterministic pseudo-random helper for repeatable procedural meshes.
 */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Simple 3D smooth value noise for rock/terrain displacement.
 */
export function noise3D(x, y, z) {
  const s1 = Math.sin(x * 1.37 + y * 0.89 + z * 1.71);
  const s2 = Math.cos(x * 2.41 - y * 1.93 + z * 0.77);
  const s3 = Math.sin(x * 0.63 + y * 2.77 - z * 2.13);
  return (s1 + s2 * 0.6 + s3 * 0.4) / 2.0;
}
