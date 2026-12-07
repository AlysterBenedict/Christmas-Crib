import * as THREE from 'three';
import { P } from '../units.js';
import { makeMesh, makePart } from './partHelper.js';

function makeWireAndLeds(designPoints, ledCount, wireRadius = 0.035) {
  const grp = new THREE.Group();
  const worldPts = designPoints.map(([x, h, z]) => P(x, h, z));
  const curve = new THREE.CatmullRomCurve3(worldPts);
  const wireMesh = makeMesh(new THREE.TubeGeometry(curve, 36, wireRadius, 6, false), 'copperWire', false, false);
  grp.add(wireMesh);

  const bulbGeo = new THREE.SphereGeometry(0.11, 8, 8);
  for (let i = 0; i < ledCount; i++) {
    const t = ledCount === 1 ? 0.5 : i / (ledCount - 1);
    const pt = curve.getPointAt(t);
    const bulb = makeMesh(bulbGeo, 'ledBulbOn', false, false);
    bulb.position.copy(pt);
    bulb.userData.isLed = true;
    grp.add(bulb);
  }
  return grp;
}

function makeWarmPointLight(x, h, z, intensity, distance = 14) {
  const light = new THREE.PointLight(0xffb65c, intensity, distance, 1.5);
  light.position.copy(P(x, h, z));
  light.castShadow = false;
  light.userData.baseIntensity = intensity;
  return light;
}

export function buildLightingParts() {
  const parts = [];

  // Step 37: Wire Channel Routing + String A (Grotto ceiling arch, 10 LEDs + 2 PointLights)
  const stringAGrp = new THREE.Group();
  // Routing cable from back of wooden sanctuary rear wall (z=16.95) across base slot to right hub
  const channelPts = [
    [13.0, 9.0, 16.95],
    [13.0, 1.0, 16.95],
    [13.5, 0.3, 17.25],
    [22.0, 0.3, 17.25],
    [32.8, 0.6, 17.3]
  ];
  const chanCurve = new THREE.CatmullRomCurve3(channelPts.map(([x, h, z]) => P(x, h, z)));
  stringAGrp.add(makeMesh(new THREE.TubeGeometry(chanCurve, 28, 0.045, 6, false), 'blackWire', false, false));

  // String A copper wire tucked along inner grotto roof lip
  const arcPts = [
    [8.2, 3.5, 9.7],
    [9.0, 7.2, 10.2],
    [11.0, 9.2, 10.6],
    [13.0, 9.7, 10.8],
    [15.0, 9.2, 10.6],
    [17.0, 7.2, 10.2],
    [17.8, 3.5, 9.7]
  ];
  stringAGrp.add(makeWireAndLeds(arcPts, 10));
  stringAGrp.add(makeWarmPointLight(11.0, 7.5, 11.4, 18, 15));
  stringAGrp.add(makeWarmPointLight(15.0, 7.5, 11.4, 18, 15));

  parts.push(
    makePart({
      id: 'light_string_a',
      group: 'light_channels_a',
      step: 37,
      object3D: stringAGrp,
      label: 'Wire Channel + String A (Sanctuary Warm Glow)',
      dimsText: '10 copper-wire warm-white LEDs tucked behind front arch + rear wall slot',
      explode: [0, 1.5, 1.0]
    })
  );

  // Step 38: String B (Behind stable header / under eaves) + Lantern LED tealight
  const stringBGrp = new THREE.Group();
  const eavesPts = [
    [6.6, 10.45, 4.75],
    [9.8, 10.45, 4.75],
    [13.0, 10.45, 4.75],
    [16.2, 10.45, 4.75],
    [19.4, 10.45, 4.75],
    [19.4, 10.45, 8.8]
  ];
  stringBGrp.add(makeWireAndLeds(eavesPts, 10));

  // Lantern LED tealight core
  const tealight = makeMesh(new THREE.SphereGeometry(0.14, 8, 8), 'ledBulbOn', false, false);
  tealight.position.copy(P(16.0, 9.05, 4.15));
  tealight.userData.isLed = true;
  stringBGrp.add(tealight);

  stringBGrp.add(makeWarmPointLight(10.0, 9.7, 5.2, 14, 13));
  stringBGrp.add(makeWarmPointLight(16.0, 9.7, 5.2, 12, 13));
  stringBGrp.add(makeWarmPointLight(16.0, 9.0, 4.15, 10, 8));

  parts.push(
    makePart({
      id: 'light_string_b',
      group: 'light_b_lantern',
      step: 38,
      object3D: stringBGrp,
      label: 'String B (Under-Eave Strip) + Lantern Tealight',
      dimsText: '10 LEDs tucked behind front header + butter-paper lantern glow',
      explode: [0, 2.0, 1.5]
    })
  );

  // Step 39: String C (Skyline horizon + 3 Star LEDs) + USB Hub at back-right
  const stringCGrp = new THREE.Group();
  const skyPts = [
    [32.6, 2.0, 17.15],
    [31.0, 6.0, 17.05],
    [27.5, 6.8, 17.05],
    [23.5, 6.2, 17.05],
    [20.0, 12.0, 17.25],
    [14.2, 18.8, 17.25],
    [13.0, 19.6, 17.12],
    [12.3, 19.2, 17.12]
  ];
  stringCGrp.add(makeWireAndLeds(skyPts, 11));

  // 3 bright Star LEDs poking through the Star of Bethlehem
  const starLedCoords = [
    [13.0, 19.6, 17.08],
    [13.0, 20.1, 17.08],
    [13.0, 18.9, 17.08]
  ];
  for (const [sx, sh, sz] of starLedCoords) {
    const sl = makeMesh(new THREE.SphereGeometry(0.13, 8, 8), 'ledBulbOn', false, false);
    sl.position.copy(P(sx, sh, sz));
    sl.userData.isLed = true;
    stringCGrp.add(sl);
  }

  // Miniature Inn warm window LED bead inside (32.0, 5.9, 13.1)
  const innLed = makeMesh(new THREE.SphereGeometry(0.14, 8, 8), 'ledBulbOn', false, false);
  innLed.position.copy(P(32.0, 5.9, 13.1));
  innLed.userData.isLed = true;
  stringCGrp.add(innLed);

  // USB Hub / 4-port splitter + exit cable behind right backdrop
  const hubBox = makeMesh(new THREE.BoxGeometry(1.4, 0.55, 0.5), 'usbHub');
  hubBox.position.copy(P(33.1, 0.7, 17.65));
  const exitCableCurve = new THREE.CatmullRomCurve3([
    P(33.1, 0.7, 17.65),
    P(33.6, 0.35, 17.65),
    P(33.95, 0.15, 17.4)
  ]);
  const exitCable = makeMesh(new THREE.TubeGeometry(exitCableCurve, 10, 0.06, 6, false), 'blackWire', false, false);
  stringCGrp.add(hubBox, exitCable);

  stringCGrp.add(makeWarmPointLight(27.5, 7.2, 16.2, 12, 13));
  stringCGrp.add(makeWarmPointLight(13.0, 19.6, 16.5, 14, 14));

  parts.push(
    makePart({
      id: 'light_string_c_hub',
      group: 'light_c_hub',
      step: 39,
      object3D: stringCGrp,
      label: 'String C (Skyline + Star LEDs) & 5V USB Hub',
      dimsText: 'Horizon glow + 3 Star LEDs + 5 V USB splitter tucked at right rear',
      explode: [0, 1.5, -1.5]
    })
  );

  return parts;
}
