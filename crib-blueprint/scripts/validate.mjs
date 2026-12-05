import * as THREE from 'three';
import { buildAllParts } from '../src/model/parts/index.js';
import { STEPS, PHASES } from '../src/model/steps.js';
import { computeBOM } from '../src/model/bom.js';

const parts = buildAllParts();
const bom = computeBOM(parts, STEPS);

const errors = [];

// 1. Assert 48 steps with ascending IDs 1..48
if (STEPS.length !== 48) {
  errors.push(`Expected 48 steps, found ${STEPS.length}`);
}
for (let i = 0; i < STEPS.length; i++) {
  if (STEPS[i].id !== i + 1) {
    errors.push(`Step at index ${i} has id ${STEPS[i].id}, expected ${i + 1}`);
  }
}

// 2. Assert every step has at least one visual change
for (const st of STEPS) {
  const hasChange =
    (st.add && st.add.length > 0) ||
    (st.remove && st.remove.length > 0) ||
    (st.paint && st.paint.length > 0) ||
    (st.overlay && st.overlay.length > 0);
  if (!hasChange) {
    errors.push(`Step ${st.id} ("${st.title}") has NO visual change!`);
  }

  for (const target of st.add || []) {
    if (!parts.some((p) => p.group === target || p.id === target)) {
      errors.push(`Step ${st.id} add target "${target}" does not match any part.`);
    }
  }
  for (const target of st.remove || []) {
    if (!parts.some((p) => p.group === target || p.id === target)) {
      errors.push(`Step ${st.id} remove target "${target}" does not match any part.`);
    }
  }
  for (const pt of st.paint || []) {
    if (!parts.some((p) => p.group === pt.group || p.id === pt.group)) {
      errors.push(`Step ${st.id} paint group "${pt.group}" does not match any part.`);
    }
  }
}

// 3. Assert every part step refers to an existing step
const stepIds = new Set(STEPS.map((s) => s.id));
for (const p of parts) {
  if (!stepIds.has(p.step)) {
    errors.push(`Part "${p.id}" has invalid step ${p.step}`);
  }
  if (p.removeStep !== null && p.removeStep !== undefined && !stepIds.has(p.removeStep)) {
    errors.push(`Part "${p.id}" has invalid removeStep ${p.removeStep}`);
  }
}

// 4. Assert all non-exempt final-scene parts fit inside x 0..34, z 0..18, h <= 24
// World space: x in [-17, 17], z in [-9, 9], y in [-0.5, 24]
const tol = 0.08;
for (const p of parts) {
  if (p.isEnvelopeExempt) continue;
  p.object3D.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(p.object3D);
  if (box.isEmpty()) continue;

  const minDesignX = box.min.x + 17;
  const maxDesignX = box.max.x + 17;
  const minDesignZ = 9 - box.max.z;
  const maxDesignZ = 9 - box.min.z;
  const maxH = box.max.y;
  const minH = box.min.y;

  if (
    minDesignX < -tol ||
    maxDesignX > 34 + tol ||
    minDesignZ < -tol ||
    maxDesignZ > 18 + tol ||
    maxH > 24 + tol ||
    minH < -0.55
  ) {
    errors.push(
      `Envelope violation on "${p.id}" (step ${p.step}): x=[${minDesignX.toFixed(2)}, ${maxDesignX.toFixed(2)}], z=[${minDesignZ.toFixed(2)}, ${maxDesignZ.toFixed(2)}], h=[${minH.toFixed(2)}, ${maxH.toFixed(2)}]`
    );
  }
}

// 5. Assert every BOM quantity > 0 and stick counts come from packing
for (const item of bom.catalog) {
  if (!(item.qty > 0)) {
    errors.push(`BOM item "${item.id}" has non-positive quantity ${item.qty}`);
  }
}
if (!(bom.sq6Packing.exactSticksNeeded > 0 && bom.sq6Packing.sticksWithSpare >= bom.sq6Packing.exactSticksNeeded)) {
  errors.push('Invalid sq6 packing counts');
}
if (!(bom.exactIcsCount > 0 && bom.icsToBuy >= bom.exactIcsCount)) {
  errors.push('Invalid ics counts');
}

// Print summary
console.log('=== Bethlehem Grotto-Stable Crib Model Validation ===');
console.log(`Steps: ${STEPS.length} across ${PHASES.length} phases`);
console.log(`Parts: ${parts.length} part records`);
console.log(`6mm x 12" Square Sticks: ${bom.sq6Packing.totalPieces} cut pieces (${bom.sq6Packing.totalLinearInches} in) -> ${bom.sq6Packing.exactSticksNeeded} packed sticks -> BUY ${bom.sq6Packing.sticksWithSpare} sticks`);
console.log(`Ice-Cream Sticks: ${bom.exactIcsCount} exact -> ${bom.icsWithSpare} (+15%) -> BUY ${bom.icsToBuy} sticks`);
console.log(`Catalog items: ${bom.catalog.length}, Est. Total: INR ${bom.totalMin} - ${bom.totalMax}`);

if (errors.length > 0) {
  console.error('\nVALIDATION FAILED:');
  for (const e of errors) console.error(' - ' + e);
  process.exit(1);
} else {
  console.log('\nALL VALIDATION CHECKS PASSED!');
}
