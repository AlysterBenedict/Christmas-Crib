import * as THREE from 'three';

export function createPartTooltip(canvasContainer, tooltipEl, camera, parts) {
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let lastClickTime = 0;

  function inspectPointer(clientX, clientY) {
    const rect = canvasContainer.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    const visibleRoots = parts.filter((p) => p.object3D.visible).map((p) => p.object3D);
    const hits = raycaster.intersectObjects(visibleRoots, true);
    if (hits.length === 0) return null;

    for (const hit of hits) {
      let obj = hit.object;
      while (obj && !obj.userData?.partLabel) {
        obj = obj.parent;
      }
      if (obj?.userData?.partLabel) {
        return {
          x: clientX - rect.left,
          y: clientY - rect.top,
          label: obj.userData.partLabel,
          dims: obj.userData.dimsText || '',
          step: obj.userData.step,
          matKey: hit.object.userData?.currentMatKey || hit.object.material?.userData?.matKey || ''
        };
      }
    }
    return null;
  }

  function showInfo(info) {
    if (!info) {
      tooltipEl.classList.add('hidden');
      return;
    }
    tooltipEl.innerHTML = `
      <div class="tt-title">${info.label}</div>
      <div class="tt-meta">
        ${info.dims ? `<div>${info.dims}</div>` : ''}
        <div>Added at <b>Step ${info.step}</b>${info.matKey ? ` · Finish: ${info.matKey}` : ''}</div>
      </div>
    `;
    const left = Math.min(info.x + 14, canvasContainer.clientWidth - 270);
    const top = Math.max(56, Math.min(info.y + 14, canvasContainer.clientHeight - 90));
    tooltipEl.style.left = `${Math.max(10, left)}px`;
    tooltipEl.style.top = `${top}px`;
    tooltipEl.classList.remove('hidden');
  }

  canvasContainer.addEventListener('pointermove', (e) => {
    if (performance.now() - lastClickTime < 1500) return;
    const info = inspectPointer(e.clientX, e.clientY);
    showInfo(info);
  });

  canvasContainer.addEventListener('pointerleave', () => {
    tooltipEl.classList.add('hidden');
  });

  canvasContainer.addEventListener('click', (e) => {
    const info = inspectPointer(e.clientX, e.clientY);
    if (info) {
      lastClickTime = performance.now();
      showInfo(info);
    } else {
      tooltipEl.classList.add('hidden');
    }
  });
}
