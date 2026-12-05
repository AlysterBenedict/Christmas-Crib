import './styles/main.css';
import { buildAllParts } from './model/parts/index.js';
import { STEPS } from './model/steps.js';
import { computeBOM } from './model/bom.js';
import { createSceneContext } from './scene/setup.js';
import { createDimensionsController } from './ui/dimensions.js';
import { createStepper } from './ui/stepper.js';
import { renderStepPanel } from './ui/panel.js';
import { createTimeline } from './ui/timeline.js';
import { createToolbar } from './ui/toolbar.js';
import { createPartTooltip } from './ui/tooltip.js';
import { createMaterialsDashboard } from './ui/dashboard.js';

function parseHash() {
  const hash = window.location.hash || '#/assembly';
  const [pathPart, queryPart] = hash.replace(/^#\/?/, '').split('?');
  const route = pathPart === 'materials' ? 'materials' : 'assembly';
  const params = new URLSearchParams(queryPart || '');
  const stepParam = params.get('step');
  const stepNum = stepParam ? Number(stepParam) : null;
  return { route, stepNum };
}

function bootstrap() {
  const parts = buildAllParts();
  const bom = computeBOM(parts, STEPS);

  const canvasContainer = document.getElementById('canvas-container');
  const labelsContainer = document.getElementById('labels-container');
  const stepPanelEl = document.getElementById('step-panel');
  const toolbarEl = document.getElementById('toolbar');
  const timelineEl = document.getElementById('timeline-bar');
  const tooltipEl = document.getElementById('tooltip');
  const materialsViewEl = document.getElementById('view-materials');
  const assemblyViewEl = document.getElementById('view-assembly');
  const phasePillEl = document.getElementById('phase-pill');
  const stepBadgeEl = document.getElementById('step-badge');
  const tabAssembly = document.getElementById('tab-assembly');
  const tabMaterials = document.getElementById('tab-materials');

  const ctx = createSceneContext(canvasContainer, labelsContainer);
  const dimensionsCtrl = createDimensionsController(ctx.scene);

  let timelineCtrl = null;
  let toolbarCtrl = null;

  const stepper = createStepper({
    ctx,
    parts,
    steps: STEPS,
    dimensionsCtrl,
    onStateChange(snap) {
      phasePillEl.textContent = `${snap.stepObj.phase}`;
      stepBadgeEl.textContent = `Step ${snap.currentStep} / ${snap.totalSteps}`;
      renderStepPanel(stepPanelEl, snap, parts, bom);
      timelineCtrl?.update(snap);
      toolbarCtrl?.update(snap);
    }
  });

  timelineCtrl = createTimeline(timelineEl, stepper, STEPS);
  toolbarCtrl = createToolbar(toolbarEl, stepper);
  createPartTooltip(canvasContainer, tooltipEl, ctx.camera, parts);

  function setRoute(route, stepNum = null) {
    const isMaterials = route === 'materials';
    assemblyViewEl.classList.toggle('active', !isMaterials);
    materialsViewEl.classList.toggle('active', isMaterials);
    tabAssembly.classList.toggle('active', !isMaterials);
    tabMaterials.classList.toggle('active', isMaterials);

    if (isMaterials) {
      timelineCtrl.stopPlay();
    } else {
      requestAnimationFrame(() => ctx.resize());
      if (stepNum && stepNum >= 1 && stepNum <= STEPS.length) {
        stepper.jumpTo(stepNum);
      }
    }
  }

  createMaterialsDashboard(materialsViewEl, bom, (stepId) => {
    window.location.hash = `#/assembly?step=${stepId}`;
  });

  tabAssembly.addEventListener('click', () => {
    const cur = stepper.getSnapshot().currentStep;
    window.location.hash = `#/assembly?step=${cur}`;
  });
  tabMaterials.addEventListener('click', () => {
    window.location.hash = '#/materials';
  });

  window.addEventListener('hashchange', () => {
    const { route, stepNum } = parseHash();
    setRoute(route, stepNum);
  });

  // Initial route & state
  const init = parseHash();
  const initialStep = init.stepNum && init.stepNum >= 1 && init.stepNum <= STEPS.length ? init.stepNum : 1;
  stepper.applyState(initialStep, { animate: false, moveCamera: true });
  setRoute(init.route, initialStep);

  // Render loop
  function loop(now) {
    stepper.tick(now);
    ctx.render();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

bootstrap();
