import * as THREE from 'three';
import { CSS2DObject } from 'three/examples/jsm/renderers/CSS2DRenderer.js';
import { P } from '../model/units.js';

export function createDimensionsController(scene) {
  const group = new THREE.Group();
  group.name = 'DimensionOverlays';
  scene.add(group);

  const lineMat = new THREE.LineBasicMaterial({
    color: 0xf7d582,
    depthTest: false,
    transparent: true,
    opacity: 0.92
  });

  const activeLabelObjects = [];

  function clear() {
    for (const obj of activeLabelObjects) {
      if (obj.element && obj.element.parentNode) {
        obj.element.parentNode.removeChild(obj.element);
      }
      group.remove(obj);
    }
    activeLabelObjects.length = 0;

    while (group.children.length > 0) {
      const c = group.children[0];
      group.remove(c);
      if (c.geometry) c.geometry.dispose();
    }
  }

  function update(step, enabled) {
    clear();
    if (!enabled || !step || !step.overlay || step.overlay.length === 0) return;

    for (const ov of step.overlay) {
      const vFrom = P(ov.from[0], ov.from[1], ov.from[2]);
      const vTo = P(ov.to[0], ov.to[1], ov.to[2]);
      const dist = vFrom.distanceTo(vTo);

      if (dist > 0.05) {
        const lineGeo = new THREE.BufferGeometry().setFromPoints([vFrom, vTo]);
        const line = new THREE.Line(lineGeo, lineMat);
        line.renderOrder = 999;
        group.add(line);

        // End tick spheres for crisp endpoints
        const dotGeo = new THREE.SphereGeometry(0.12, 6, 6);
        const d1 = new THREE.Mesh(dotGeo, lineMat);
        d1.position.copy(vFrom);
        const d2 = new THREE.Mesh(dotGeo, lineMat);
        d2.position.copy(vTo);
        group.add(d1, d2);
      }

      const mid = new THREE.Vector3().addVectors(vFrom, vTo).multiplyScalar(0.5);
      mid.y += 0.45;

      const div = document.createElement('div');
      div.className = 'dim-label';
      div.textContent = ov.label;
      const labelObj = new CSS2DObject(div);
      labelObj.position.copy(mid);
      group.add(labelObj);
      activeLabelObjects.push(labelObj);
    }
  }

  return { update, clear };
}
