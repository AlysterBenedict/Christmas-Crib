import * as THREE from 'three';
import { mulberry32 } from '../model/units.js';

const textureCache = new Map();

function makeCanvas(w, h) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function finalizeTexture(canvas, repeatX = 1, repeatY = 1, srgb = true) {
  if (!canvas) return null;
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function drawWood(baseHex, streakHex, darkHex, seed) {
  const c = makeCanvas(256, 256);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const rng = mulberry32(seed);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 160; i++) {
    const x = rng() * 256;
    const w = 0.6 + rng() * 2.2;
    ctx.fillStyle = i % 3 === 0 ? darkHex : streakHex;
    ctx.globalAlpha = 0.12 + rng() * 0.22;
    ctx.fillRect(x, 0, w, 256);
  }
  ctx.globalAlpha = 0.18;
  for (let i = 0; i < 6; i++) {
    const kx = rng() * 256;
    const ky = rng() * 256;
    ctx.strokeStyle = darkHex;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(kx, ky, 4 + rng() * 5, 12 + rng() * 14, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return finalizeTexture(c, 1, 1, true);
}

function drawMdf() {
  const c = makeCanvas(256, 256);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const rng = mulberry32(101);
  ctx.fillStyle = '#c2a477';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2200; i++) {
    ctx.fillStyle = rng() > 0.5 ? '#ae8e60' : '#d3b88d';
    ctx.globalAlpha = 0.35;
    ctx.fillRect(rng() * 256, rng() * 256, 2, 2);
  }
  ctx.globalAlpha = 1;
  return finalizeTexture(c, 4, 2, true);
}

function drawEarthBase() {
  const c = makeCanvas(256, 256);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const rng = mulberry32(202);
  ctx.fillStyle = '#4f3726';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 450; i++) {
    ctx.fillStyle = rng() > 0.45 ? '#3c281b' : '#654932';
    ctx.globalAlpha = 0.18 + rng() * 0.2;
    ctx.beginPath();
    ctx.arc(rng() * 256, rng() * 256, 3 + rng() * 14, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  return finalizeTexture(c, 4, 2, true);
}

function drawThermocol() {
  const c = makeCanvas(256, 256);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const rng = mulberry32(303);
  ctx.fillStyle = '#f2f5fa';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 12) {
    for (let x = 0; x < 256; x += 12) {
      const ox = (y / 12) % 2 === 0 ? 0 : 6;
      const r = 5 + rng() * 1.4;
      ctx.strokeStyle = '#d3dbe8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(x + ox, y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = rng() > 0.5 ? '#ffffff' : '#e8edf6';
      ctx.fill();
    }
  }
  return finalizeTexture(c, 3, 3, true);
}

function drawPutty() {
  const c = makeCanvas(256, 256);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const rng = mulberry32(404);
  ctx.fillStyle = '#e5e0d4';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 320; i++) {
    ctx.fillStyle = rng() > 0.5 ? '#d4cec0' : '#f1ede3';
    ctx.globalAlpha = 0.22;
    ctx.beginPath();
    ctx.ellipse(rng() * 256, rng() * 256, 6 + rng() * 18, 3 + rng() * 7, rng() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  return finalizeTexture(c, 2, 2, true);
}

function drawLimestone(mode) {
  const c = makeCanvas(256, 256);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const rng = mulberry32(mode === 'base' ? 505 : 506);
  ctx.fillStyle = mode === 'base' ? '#6d6354' : '#8f816a';
  ctx.fillRect(0, 0, 256, 256);

  // Dark crevices / wash
  for (let i = 0; i < 240; i++) {
    ctx.fillStyle = rng() > 0.35 ? '#484035' : '#5e5447';
    ctx.globalAlpha = 0.22 + rng() * 0.2;
    ctx.beginPath();
    ctx.ellipse(rng() * 256, rng() * 256, 5 + rng() * 22, 2 + rng() * 10, rng() * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Horizontal sedimentary strata cracks
  ctx.strokeStyle = '#332c24';
  for (let i = 0; i < 26; i++) {
    ctx.globalAlpha = 0.25 + rng() * 0.25;
    ctx.lineWidth = 1 + rng() * 1.5;
    ctx.beginPath();
    let x = rng() * 256;
    let y = rng() * 256;
    ctx.moveTo(x, y);
    for (let s = 0; s < 5; s++) {
      x += 18 + rng() * 24;
      y += (rng() - 0.5) * 8;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  if (mode === 'final') {
    // Dry-brush cream / warm ochre highlights
    for (let i = 0; i < 380; i++) {
      ctx.fillStyle = rng() > 0.4 ? '#d9cbb3' : '#b5a384';
      ctx.globalAlpha = 0.16 + rng() * 0.22;
      ctx.fillRect(rng() * 256, rng() * 256, 6 + rng() * 20, 1.5 + rng() * 4);
    }
  }
  ctx.globalAlpha = 1;
  return finalizeTexture(c, 2, 2, true);
}

function drawThatch() {
  const c = makeCanvas(256, 256);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const rng = mulberry32(606);
  ctx.fillStyle = '#9b783e';
  ctx.fillRect(0, 0, 256, 256);
  const cols = ['#c8a35c', '#b38b47', '#7b5b28', '#dfc07c', '#694c1f'];
  for (let i = 0; i < 900; i++) {
    ctx.strokeStyle = cols[Math.floor(rng() * cols.length)];
    ctx.lineWidth = 1 + rng() * 1.8;
    ctx.globalAlpha = 0.5 + rng() * 0.4;
    const x = rng() * 256;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + (rng() - 0.5) * 14, 256);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return finalizeTexture(c, 3, 1, true);
}

function drawSand() {
  const c = makeCanvas(256, 256);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const rng = mulberry32(707);
  ctx.fillStyle = '#c8ac7b';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 3500; i++) {
    ctx.fillStyle = rng() > 0.5 ? '#b39562' : '#dec698';
    ctx.globalAlpha = 0.45;
    ctx.fillRect(rng() * 256, rng() * 256, 1.5, 1.5);
  }
  ctx.globalAlpha = 1;
  return finalizeTexture(c, 3, 2, true);
}

function drawMoss() {
  const c = makeCanvas(256, 256);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const rng = mulberry32(808);
  ctx.fillStyle = '#475e29';
  ctx.fillRect(0, 0, 256, 256);
  const greens = ['#33471c', '#5b7635', '#738e42', '#3f5223', '#80944b'];
  for (let i = 0; i < 1600; i++) {
    ctx.fillStyle = greens[Math.floor(rng() * greens.length)];
    ctx.globalAlpha = 0.35 + rng() * 0.4;
    ctx.beginPath();
    ctx.arc(rng() * 256, rng() * 256, 1.5 + rng() * 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  return finalizeTexture(c, 3, 2, true);
}

function drawSkyTwilight() {
  const c = makeCanvas(512, 512);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const rng = mulberry32(909);

  // Height of panel is 22". Top is y=0 (h=22), bottom is y=512 (h=0).
  // h=5..8 corresponds to 64%..77% down from top.
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, '#14183b');
  grad.addColorStop(0.32, '#1b1f4a');
  grad.addColorStop(0.55, '#3a3f7a');
  grad.addColorStop(0.68, '#b56c54');
  grad.addColorStop(0.76, '#e89a5a');
  grad.addColorStop(0.88, '#8d533d');
  grad.addColorStop(1.0, '#3a241c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Soft horizon radial glow behind Bethlehem skyline
  const rad = ctx.createRadialGradient(340, 385, 10, 340, 385, 220);
  rad.addColorStop(0, 'rgba(255, 200, 120, 0.38)');
  rad.addColorStop(1, 'rgba(255, 200, 120, 0)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 180, 512, 332);

  // Painted stars in upper sky
  for (let i = 0; i < 150; i++) {
    const sx = rng() * 512;
    const sy = rng() * 285;
    const r = 0.6 + rng() * 1.4;
    ctx.fillStyle = rng() > 0.25 ? '#fff8df' : '#ffe09c';
    ctx.globalAlpha = 0.35 + rng() * 0.65;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function drawCardboard() {
  const c = makeCanvas(256, 256);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const rng = mulberry32(1010);
  ctx.fillStyle = '#99774d';
  ctx.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 6) {
    ctx.fillStyle = x % 12 === 0 ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.04)';
    ctx.fillRect(x, 0, 3, 256);
  }
  for (let i = 0; i < 600; i++) {
    ctx.fillStyle = rng() > 0.5 ? '#7e603b' : '#b28f61';
    ctx.globalAlpha = 0.25;
    ctx.fillRect(rng() * 256, rng() * 256, 2, 2);
  }
  ctx.globalAlpha = 1;
  return finalizeTexture(c, 2, 2, true);
}

function drawJute() {
  const c = makeCanvas(128, 128);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const rng = mulberry32(1111);
  ctx.fillStyle = '#9f7f4e';
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = '#6c522d';
  ctx.lineWidth = 3;
  for (let y = -64; y < 192; y += 10) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(128, y + 48);
    ctx.stroke();
  }
  ctx.strokeStyle = '#c2a36e';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 120; i++) {
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    const x = rng() * 128;
    const y = rng() * 128;
    ctx.moveTo(x, y);
    ctx.lineTo(x + 8, y + 3);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return finalizeTexture(c, 2, 6, true);
}

function drawGridOverlay() {
  // 34 x 18 in -> 1020 x 540 px (30 px/in)
  const W = 1020;
  const H = 540;
  const c = makeCanvas(W, H);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const S = 30;
  // Note: PlaneGeometry lying flat in XZ with UV top at z=18 (back) and bottom at z=0 (front):
  // Let's map design (x, z) -> canvas (x * S, (18 - z) * S)
  const px = (x) => x * S;
  const pz = (z) => (18 - z) * S;

  ctx.clearRect(0, 0, W, H);

  // Subtle translucent blueprint wash
  ctx.fillStyle = 'rgba(18, 35, 68, 0.25)';
  ctx.fillRect(0, 0, W, H);

  // 2-inch grid lines
  ctx.strokeStyle = 'rgba(255, 232, 168, 0.28)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 34; x += 2) {
    ctx.beginPath();
    ctx.moveTo(px(x), 0);
    ctx.lineTo(px(x), H);
    ctx.stroke();
  }
  for (let z = 0; z <= 18; z += 2) {
    ctx.beginPath();
    ctx.moveTo(0, pz(z));
    ctx.lineTo(W, pz(z));
    ctx.stroke();
  }

  function zoneBox(x0, z0, x1, z1, label, color) {
    const rx = px(x0);
    const ry = pz(z1);
    const rw = (x1 - x0) * S;
    const rh = (z1 - z0) * S;
    ctx.fillStyle = color.replace('1)', '0.18)');
    ctx.fillRect(rx, ry, rw, rh);
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.strokeRect(rx, ry, rw, rh);

    ctx.fillStyle = '#fff8dc';
    ctx.font = 'bold 16px "Segoe UI", sans-serif';
    ctx.fillText(label, rx + 8, ry + 22);
  }

  zoneBox(0.5, 17.2, 33.5, 17.8, 'BACKDROP SLOT (z=17.5")', 'rgba(147, 197, 253, 1)');
  zoneBox(6.5, 9, 19.5, 16.7, 'WOOD SANCTUARY (x 6.5-19.5)', 'rgba(251, 191, 36, 1)');
  zoneBox(19.7, 9.2, 22.3, 13.2, 'HAY AWNING', 'rgba(251, 146, 60, 1)');
  zoneBox(6, 4.5, 20, 9, 'STABLE (x 6-20, z 4.5-9)', 'rgba(245, 158, 11, 1)');
  zoneBox(22.4, 9, 33.6, 16.4, 'COURTYARD L1 (x 22.4-33.6)', 'rgba(167, 243, 208, 1)');
  zoneBox(25.6, 12.2, 33.6, 16.4, 'INN + PALMS L2 (+2")', 'rgba(110, 231, 183, 1)');
  zoneBox(0.75, 1, 6, 6, 'SHEEP PEN (0.75-6)', 'rgba(253, 186, 116, 1)');
  zoneBox(0.6, 7.2, 5, 11, 'SHEPHERD DECK (+0.75")', 'rgba(134, 239, 172, 1)');

  // Well circle at (2.5, 12)
  ctx.strokeStyle = '#93c5fd';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(px(2.5), pz(12), 1.3 * S, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#fff8dc';
  ctx.font = 'bold 14px "Segoe UI", sans-serif';
  ctx.fillText('WELL', px(1.8), pz(12.2));

  // Grotto pegs at (9,13) and (17,13)
  for (const gx of [9, 17]) {
    ctx.fillStyle = '#f87171';
    ctx.beginPath();
    ctx.arc(px(gx), pz(13), 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`PEG (${gx},13)`, px(gx) + 10, pz(13) + 5);
  }

  // Ruler labels along front edge
  ctx.fillStyle = '#fde68a';
  ctx.font = 'bold 13px Consolas, monospace';
  for (let x = 2; x <= 32; x += 4) {
    ctx.fillText(`${x}"`, px(x) - 8, H - 6);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function getTexture(key) {
  if (typeof document === 'undefined') return null;
  if (textureCache.has(key)) return textureCache.get(key);

  let tex = null;
  switch (key) {
    case 'woodRaw':
      tex = drawWood('#d8b47f', '#c79e65', '#9d7644', 11);
      break;
    case 'woodWalnut':
      tex = drawWood('#4d311f', '#3d2415', '#241309', 22);
      break;
    case 'woodWeathered':
      tex = drawWood('#442f21', '#5a4333', '#271910', 33);
      break;
    case 'mdf':
      tex = drawMdf();
      break;
    case 'earthBase':
      tex = drawEarthBase();
      break;
    case 'thermocol':
      tex = drawThermocol();
      break;
    case 'putty':
      tex = drawPutty();
      break;
    case 'limestoneBase':
      tex = drawLimestone('base');
      break;
    case 'limestoneFinal':
      tex = drawLimestone('final');
      break;
    case 'thatch':
      tex = drawThatch();
      break;
    case 'sand':
      tex = drawSand();
      break;
    case 'moss':
      tex = drawMoss();
      break;
    case 'skyTwilight':
      tex = drawSkyTwilight();
      break;
    case 'cardboard':
      tex = drawCardboard();
      break;
    case 'jute':
      tex = drawJute();
      break;
    case 'gridOverlay':
      tex = drawGridOverlay();
      break;
    default:
      tex = null;
  }
  textureCache.set(key, tex);
  return tex;
}
