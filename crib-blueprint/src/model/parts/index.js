import { buildWorkbenchAndTable } from './workbench.js';
import { buildBaseParts } from './base.js';
import { buildTerrainParts } from './terrain.js';
import { buildGrottoParts } from './grotto.js';
import { buildBackdropParts } from './backdrop.js';
import { buildStableParts } from './stable.js';
import { buildPropsParts } from './props.js';
import { buildLightingParts } from './lighting.js';
import { buildGroundCoverParts } from './groundcover.js';
import { buildIdolsParts } from './idols.js';

export function buildAllParts() {
  return [
    ...buildWorkbenchAndTable(),
    ...buildBaseParts(),
    ...buildTerrainParts(),
    ...buildGrottoParts(),
    ...buildBackdropParts(),
    ...buildStableParts(),
    ...buildPropsParts(),
    ...buildLightingParts(),
    ...buildGroundCoverParts(),
    ...buildIdolsParts()
  ];
}
