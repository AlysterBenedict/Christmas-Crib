import * as THREE from 'three';
import { P } from '../model/units.js';
import { clonePartMaterial } from '../scene/materials.js';

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

export function createStepper({ ctx, parts, steps, dimensionsCtrl, onStateChange }) {
  const rootGroup = new THREE.Group();
  rootGroup.name = 'CribAssemblyRoot';
  ctx.scene.add(rootGroup);

  // Cache resting positions and attach all parts to rootGroup
  for (const p of parts) {
    p.object3D.userData.restPos = p.object3D.position.clone();
    p.object3D.visible = false;
    // Clone per-mesh materials so fading & pulsing never corrupt shared material templates
    p.object3D.traverse((child) => {
      if (child.isMesh && child.material) {
        const key = child.userData.defaultMatKey || child.material.userData?.matKey || 'woodRaw';
        child.material = clonePartMaterial(key);
        child.userData.currentMatKey = key;
      }
    });
    rootGroup.add(p.object3D);
  }

  const state = {
    currentStep: 1,
    fadePrev: false,
    showDimensions: true,
    exploded: false,
    showIdols: true,
    showTable: true,
    autoCamera: true,
    nightOverride: null // null = follow step.night, true/false = manual override
  };

  const activeDropAnims = [];
  let cameraTween = null;

  // Cancel camera tween if user drags OrbitControls
  ctx.controls.addEventListener('start', () => {
    cameraTween = null;
  });

  function resolvePartMatKey(part, stepNum) {
    if (!part.stages || part.stages.length === 0) return null;
    let chosen = null;
    for (const st of part.stages) {
      if (st.step <= stepNum) chosen = st.matKey;
    }
    return chosen;
  }

  function isPaintedAtStep(part, stepNum) {
    if (!part.stages) return false;
    return part.stages.some((st) => st.step === stepNum);
  }

  function setMeshMaterialKey(mesh, matKey, fadeFactor, glowIntensity, isNightNow) {
    let targetKey = matKey;
    if (mesh.userData.isLed) {
      targetKey = isNightNow ? 'ledBulbOn' : 'ledBulbOff';
    }
    if (targetKey && mesh.userData.currentMatKey !== targetKey) {
      const oldMat = mesh.material;
      mesh.material = clonePartMaterial(targetKey);
      mesh.userData.currentMatKey = targetKey;
      if (oldMat) oldMat.dispose();
    }

    const mat = mesh.material;
    if (!mat) return;

    // Night emissive boost for town windows
    if (mesh.userData.currentMatKey === 'townWindow') {
      mat.emissiveIntensity = isNightNow ? 1.55 : 0.25;
    }

    // Apply fade vs opaque
    if (fadeFactor < 0.99) {
      mat.transparent = true;
      mat.opacity = fadeFactor;
      mat.depthWrite = false;
    } else {
      mat.transparent = Boolean(mat.userData.origTransparent);
      mat.opacity = mat.userData.origOpacity ?? 1;
      mat.depthWrite = mat.userData.origDepthWrite ?? true;
    }

    // Apply highlight pulse if animating
    if (glowIntensity > 0.01) {
      mat.emissive.setHex(0xd99b26);
      mat.emissiveIntensity = Math.max(mat.userData.origEmissiveIntensity || 0, glowIntensity * 0.65);
    } else if (mesh.userData.currentMatKey !== 'townWindow') {
      if (mat.userData.origEmissive) mat.emissive.copy(mat.userData.origEmissive);
      mat.emissiveIntensity = mat.userData.origEmissiveIntensity ?? 0;
    }
  }

  function applyState(stepNum, { animate = false, moveCamera = true } = {}) {
    state.currentStep = Math.max(1, Math.min(steps.length, stepNum));
    const stepObj = steps[state.currentStep - 1];

    // Determine effective night mode
    const effectiveNight =
      state.nightOverride !== null ? state.nightOverride : Boolean(stepObj.night);
    ctx.setNightMode(effectiveNight);

    // Step 48 gentle auto-orbit unless disabled or moved
    ctx.setAutoOrbit(state.currentStep === steps.length);

    // Clear previous drop anims
    activeDropAnims.length = 0;

    const explodeScale = state.exploded ? 1.0 : 0.0;
    const now = performance.now();

    for (const p of parts) {
      const inRange = p.step <= state.currentStep && (p.removeStep == null || p.removeStep > state.currentStep);
      const hiddenByToggle =
        (p.isIdol && !state.showIdols) ||
        (p.isReference && !state.showTable);

      const visible = inRange && !hiddenByToggle;
      p.object3D.visible = visible;
      if (!visible) continue;

      const restPos = p.object3D.userData.restPos;
      const ex = p.explode || [0, 0, 0];
      const targetPos = new THREE.Vector3(
        restPos.x + ex[0] * explodeScale,
        restPos.y + ex[1] * explodeScale,
        restPos.z + ex[2] * explodeScale
      );

      const isNewHere = p.step === state.currentStep && !p.isReference;
      const wasPaintedHere = isPaintedAtStep(p, state.currentStep);
      const shouldFade = state.fadePrev && !p.isReference && !isNewHere && !wasPaintedHere;
      const fadeOpacity = shouldFade ? 0.28 : 1.0;

      const stageKey = resolvePartMatKey(p, state.currentStep);

      // Update PointLights inside part
      p.object3D.traverse((child) => {
        if (child.isPointLight) {
          child.intensity = effectiveNight ? (child.userData.baseIntensity || 10) : 0;
        }
        if (child.isMesh) {
          const matKeyToUse = stageKey || child.userData.defaultMatKey;
          setMeshMaterialKey(child, matKeyToUse, fadeOpacity, 0, effectiveNight);
        }
      });

      if (animate && (isNewHere || wasPaintedHere)) {
        const delayMs = (p.staggerOrder || 0) * 85;
        if (isNewHere) {
          p.object3D.position.set(targetPos.x, targetPos.y + 4.0, targetPos.z);
        } else {
          p.object3D.position.copy(targetPos);
        }
        activeDropAnims.push({
          part: p,
          startTime: now + delayMs,
          duration: 620,
          glowDuration: 1450,
          fromY: isNewHere ? targetPos.y + 4.0 : targetPos.y,
          targetPos,
          fadeOpacity,
          effectiveNight
        });
      } else {
        p.object3D.position.copy(targetPos);
      }
    }

    // Update dimension overlays
    dimensionsCtrl.update(stepObj, state.showDimensions);

    // Camera tween
    if (moveCamera && state.autoCamera && stepObj.camera) {
      const targetCamPos = P(stepObj.camera.pos[0], stepObj.camera.pos[1], stepObj.camera.pos[2]);
      const targetLook = P(stepObj.camera.target[0], stepObj.camera.target[1], stepObj.camera.target[2]);
      if (animate) {
        cameraTween = {
          startTime: now,
          duration: 750,
          fromPos: ctx.camera.position.clone(),
          toPos: targetCamPos,
          fromTarget: ctx.controls.target.clone(),
          toTarget: targetLook
        };
      } else {
        cameraTween = null;
        ctx.camera.position.copy(targetCamPos);
        ctx.controls.target.copy(targetLook);
        ctx.controls.update();
      }
    }

    if (onStateChange) onStateChange(getSnapshot());
  }

  function tick(now) {
    // Drop & glow animations
    for (let i = activeDropAnims.length - 1; i >= 0; i--) {
      const a = activeDropAnims[i];
      const elapsed = now - a.startTime;
      if (elapsed < 0) continue;

      const tPos = Math.min(1, elapsed / a.duration);
      const eased = easeOutCubic(tPos);
      a.part.object3D.position.set(
        a.targetPos.x,
        a.fromY + (a.targetPos.y - a.fromY) * eased,
        a.targetPos.z
      );

      const tGlow = Math.min(1, elapsed / a.glowDuration);
      const glow = 1 - tGlow;
      a.part.object3D.traverse((child) => {
        if (child.isMesh) {
          setMeshMaterialKey(child, null, a.fadeOpacity, glow, a.effectiveNight);
        }
      });

      if (elapsed >= a.glowDuration) {
        a.part.object3D.position.copy(a.targetPos);
        activeDropAnims.splice(i, 1);
      }
    }

    // Smooth camera tween
    if (cameraTween) {
      const t = Math.min(1, (now - cameraTween.startTime) / cameraTween.duration);
      const eased = easeOutCubic(t);
      ctx.camera.position.lerpVectors(cameraTween.fromPos, cameraTween.toPos, eased);
      ctx.controls.target.lerpVectors(cameraTween.fromTarget, cameraTween.toTarget, eased);
      ctx.controls.update();
      if (t >= 1) cameraTween = null;
    }
  }

  function getSnapshot() {
    const stepObj = steps[state.currentStep - 1];
    const effectiveNight =
      state.nightOverride !== null ? state.nightOverride : Boolean(stepObj.night);
    return {
      ...state,
      effectiveNight,
      stepObj,
      totalSteps: steps.length
    };
  }

  return {
    applyState,
    tick,
    getSnapshot,
    next() {
      if (state.currentStep < steps.length) {
        applyState(state.currentStep + 1, { animate: true, moveCamera: true });
      }
    },
    prev() {
      if (state.currentStep > 1) {
        applyState(state.currentStep - 1, { animate: true, moveCamera: true });
      }
    },
    scrubTo(n) {
      applyState(n, { animate: false, moveCamera: true });
    },
    jumpTo(n) {
      applyState(n, { animate: true, moveCamera: true });
    },
    toggleFadePrev() {
      state.fadePrev = !state.fadePrev;
      applyState(state.currentStep, { animate: false, moveCamera: false });
    },
    toggleDimensions() {
      state.showDimensions = !state.showDimensions;
      applyState(state.currentStep, { animate: false, moveCamera: false });
    },
    toggleExploded() {
      state.exploded = !state.exploded;
      applyState(state.currentStep, { animate: false, moveCamera: false });
    },
    toggleNight() {
      const currentNight =
        state.nightOverride !== null
          ? state.nightOverride
          : Boolean(steps[state.currentStep - 1].night);
      state.nightOverride = !currentNight;
      applyState(state.currentStep, { animate: false, moveCamera: false });
    },
    toggleIdols() {
      state.showIdols = !state.showIdols;
      applyState(state.currentStep, { animate: false, moveCamera: false });
    },
    toggleTable() {
      state.showTable = !state.showTable;
      applyState(state.currentStep, { animate: false, moveCamera: false });
    },
    toggleAutoCamera() {
      state.autoCamera = !state.autoCamera;
      if (onStateChange) onStateChange(getSnapshot());
    },
    resetCamera() {
      const st = steps[state.currentStep - 1];
      if (!st?.camera) return;
      cameraTween = {
        startTime: performance.now(),
        duration: 600,
        fromPos: ctx.camera.position.clone(),
        toPos: P(st.camera.pos[0], st.camera.pos[1], st.camera.pos[2]),
        fromTarget: ctx.controls.target.clone(),
        toTarget: P(st.camera.target[0], st.camera.target[1], st.camera.target[2])
      };
    }
  };
}
