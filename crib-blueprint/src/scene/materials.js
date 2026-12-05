import * as THREE from 'three';
import { getTexture } from './textures.js';

const baseCache = new Map();

function makeSpec(key) {
  switch (key) {
    case 'woodRaw':
      return { map: getTexture('woodRaw'), color: 0xe8cc9e, roughness: 0.78, metalness: 0.02 };
    case 'woodWalnut':
      return { map: getTexture('woodWalnut'), color: 0x8a5b3b, roughness: 0.72, metalness: 0.04 };
    case 'woodWeathered':
      return { map: getTexture('woodWeathered'), color: 0x6f4e37, roughness: 0.88, metalness: 0.02 };
    case 'icsRaw':
      return { map: getTexture('woodRaw'), color: 0xf0d9b1, roughness: 0.75, metalness: 0.01 };
    case 'icsWalnut':
      return { map: getTexture('woodWalnut'), color: 0x7c5033, roughness: 0.76, metalness: 0.02 };
    case 'icsWeathered':
      return { map: getTexture('woodWeathered'), color: 0x694a34, roughness: 0.86, metalness: 0.02 };
    case 'mdf':
      return { map: getTexture('mdf'), color: 0xd6ba8e, roughness: 0.85, metalness: 0.0 };
    case 'earthBase':
      return { map: getTexture('earthBase'), color: 0x78563b, roughness: 0.94, metalness: 0.0 };
    case 'earthWeathered':
      return { map: getTexture('earthBase'), color: 0x5c422c, roughness: 0.96, metalness: 0.0 };
    case 'gridOverlay':
      return {
        map: getTexture('gridOverlay'),
        transparent: true,
        opacity: 0.96,
        roughness: 0.9,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2
      };
    case 'thermocol':
      return { map: getTexture('thermocol'), color: 0xf8f9fc, roughness: 0.82, metalness: 0.0 };
    case 'putty':
      return { map: getTexture('putty'), color: 0xebe6db, roughness: 0.9, metalness: 0.0 };
    case 'limestoneBase':
      return { map: getTexture('limestoneBase'), color: 0x998c78, roughness: 0.92, metalness: 0.0 };
    case 'limestoneFinal':
      return { map: getTexture('limestoneFinal'), color: 0xb7a88e, roughness: 0.93, metalness: 0.0 };
    case 'sunboardRaw':
      return { color: 0xf4f6fa, roughness: 0.7, metalness: 0.02 };
    case 'skyTwilight':
      return { map: getTexture('skyTwilight'), color: 0xffffff, roughness: 0.85, metalness: 0.0 };
    case 'hillsBoard':
      return { color: 0x3b2c40, roughness: 0.9, metalness: 0.02 };
    case 'townBoard':
      return { color: 0x523b3b, roughness: 0.88, metalness: 0.02 };
    case 'townWindow':
      return { color: 0xffc966, emissive: 0xffaa33, emissiveIntensity: 0.35, roughness: 0.4 };
    case 'starGold':
      return { color: 0xf0c24b, metalness: 0.65, roughness: 0.25, emissive: 0x5c3c08, emissiveIntensity: 0.15 };
    case 'starGoldLit':
      return { color: 0xffe48f, metalness: 0.4, roughness: 0.2, emissive: 0xffc845, emissiveIntensity: 1.8 };
    case 'thatch':
      return { map: getTexture('thatch'), color: 0xd8b46d, roughness: 0.95, metalness: 0.0 };
    case 'twig':
      return { map: getTexture('woodWalnut'), color: 0x523826, roughness: 0.95, metalness: 0.0 };
    case 'cardboard':
      return { map: getTexture('cardboard'), color: 0xb49061, roughness: 0.88, metalness: 0.0 };
    case 'jute':
      return { map: getTexture('jute'), color: 0xb69460, roughness: 0.94, metalness: 0.0 };
    case 'palmFrond':
      return { color: 0x456b2e, roughness: 0.78, metalness: 0.02, side: THREE.DoubleSide };
    case 'sand':
      return { map: getTexture('sand'), color: 0xdcc08c, roughness: 0.95, metalness: 0.0 };
    case 'moss':
      return { map: getTexture('moss'), color: 0x627c38, roughness: 0.96, metalness: 0.0 };
    case 'pebble':
      return { color: 0x8b8378, roughness: 0.9, metalness: 0.02 };
    case 'hay':
      return { map: getTexture('thatch'), color: 0xe0bd6d, roughness: 0.95, metalness: 0.0 };
    case 'copperWire':
      return { color: 0xb87333, metalness: 0.75, roughness: 0.35 };
    case 'blackWire':
      return { color: 0x222633, roughness: 0.7, metalness: 0.1 };
    case 'ledBulbOff':
      return { color: 0xfff0c8, roughness: 0.25, metalness: 0.1, emissive: 0x3a2a10, emissiveIntensity: 0.1 };
    case 'ledBulbOn':
      return { color: 0xfff4d4, roughness: 0.15, metalness: 0.0, emissive: 0xffc45e, emissiveIntensity: 2.6 };
    case 'lanternPaperOff':
      return { color: 0xf7ebd2, roughness: 0.7, emissive: 0x503212, emissiveIntensity: 0.15 };
    case 'lanternPaperOn':
      return { color: 0xffe4a8, roughness: 0.5, emissive: 0xffa638, emissiveIntensity: 1.9 };
    case 'usbHub':
      return { color: 0x232a3b, roughness: 0.5, metalness: 0.2 };
    case 'water':
      return { color: 0x2a5669, roughness: 0.18, metalness: 0.2 };
    // Reference environment
    case 'tableTop':
      return { map: getTexture('woodWalnut'), color: 0x63412b, roughness: 0.68, metalness: 0.05 };
    case 'tableCloth':
      return { color: 0x4b2f21, roughness: 0.92, metalness: 0.0 };
    case 'benchMat':
      return { map: getTexture('mdf'), color: 0x8f7a62, roughness: 0.85 };
    case 'toolSteel':
      return { color: 0xb8c0cc, metalness: 0.82, roughness: 0.28 };
    case 'toolBlue':
      return { color: 0x2563eb, roughness: 0.45, metalness: 0.1 };
    case 'toolOrange':
      return { color: 0xd97706, roughness: 0.5, metalness: 0.05 };
    case 'paintBottle':
      return { color: 0x24304d, roughness: 0.35, metalness: 0.1 };
    // Idols (placeholder figures)
    case 'idolSkin':
      return { color: 0xd9a984, roughness: 0.65, metalness: 0.02 };
    case 'robeMary':
      return { color: 0x2c5697, roughness: 0.72 };
    case 'veilWhite':
      return { color: 0xf0ece1, roughness: 0.75 };
    case 'robeJoseph':
      return { color: 0x7b4c2d, roughness: 0.76 };
    case 'robePurple':
      return { color: 0x5c376b, roughness: 0.72 };
    case 'robeCrimson':
      return { color: 0x8f2930, roughness: 0.72 };
    case 'robeEmerald':
      return { color: 0x23634a, roughness: 0.72 };
    case 'robeGold':
      return { color: 0xc9962c, roughness: 0.45, metalness: 0.35 };
    case 'robeShepherd':
      return { color: 0x826c53, roughness: 0.82 };
    case 'robeAngel':
      return { color: 0xf2eee6, roughness: 0.6, emissive: 0x3b3220, emissiveIntensity: 0.08 };
    case 'oxBrown':
      return { color: 0x7c4529, roughness: 0.75 };
    case 'donkeyGrey':
      return { color: 0x767370, roughness: 0.82 };
    case 'camelTan':
      return { color: 0xb78b54, roughness: 0.82 };
    case 'sheepWool':
      return { color: 0xeae5d9, roughness: 0.92 };
    default:
      return { color: 0xcccccc, roughness: 0.8 };
  }
}

export function getBaseMaterial(key) {
  if (baseCache.has(key)) return baseCache.get(key);
  const spec = makeSpec(key);
  const mat = new THREE.MeshStandardMaterial(spec);
  mat.userData.matKey = key;
  baseCache.set(key, mat);
  return mat;
}

export function clonePartMaterial(key) {
  const base = getBaseMaterial(key);
  const clone = base.clone();
  clone.userData.matKey = key;
  clone.userData.origOpacity = base.opacity;
  clone.userData.origTransparent = base.transparent;
  clone.userData.origDepthWrite = base.depthWrite;
  clone.userData.origEmissive = base.emissive.clone();
  clone.userData.origEmissiveIntensity = base.emissiveIntensity;
  return clone;
}
