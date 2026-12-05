import { PHASES } from '../model/steps.js';

export function createTimeline(container, stepper, steps) {
  let playTimer = null;

  function getPhaseColor(stepId) {
    const ph = PHASES.find((p) => stepId >= p.steps[0] && stepId <= p.steps[1]);
    return ph ? ph.color : '#e3b34c';
  }

  container.innerHTML = `
    <div class="slider-wrap">
      <input id="step-slider" class="step-slider" type="range" min="1" max="${steps.length}" value="1" aria-label="Assembly step scrubber" />
      <div id="phase-strip" class="phase-strip"></div>
    </div>
    <div class="timeline-controls">
      <div class="timeline-btns">
        <button id="btn-prev" class="tl-btn" title="Previous step (←)">⏮ Prev</button>
        <button id="btn-play" class="tl-btn" title="Auto-advance every 4s (Space)">▶ Play</button>
        <button id="btn-next" class="tl-btn primary" title="Next step (→)">Next step ⏭</button>
      </div>
      <span id="tl-step-label" class="tl-step-label">1 / ${steps.length}</span>
    </div>
  `;

  const btnPrev = container.querySelector('#btn-prev');
  const btnPlay = container.querySelector('#btn-play');
  const btnNext = container.querySelector('#btn-next');
  const slider = container.querySelector('#step-slider');
  const strip = container.querySelector('#phase-strip');
  const tlLabel = container.querySelector('#tl-step-label');

  // Render 48 clickable phase ticks
  const ticks = [];
  for (const st of steps) {
    const tick = document.createElement('button');
    tick.type = 'button';
    tick.className = 'phase-tick';
    tick.style.background = getPhaseColor(st.id);
    tick.title = `Step ${st.id} (${st.phase}): ${st.title}`;
    tick.setAttribute('aria-label', `Jump to Step ${st.id}: ${st.title}`);
    tick.dataset.step = String(st.id);
    tick.addEventListener('click', () => {
      stopPlay();
      stepper.jumpTo(st.id);
    });
    strip.appendChild(tick);
    ticks.push(tick);
  }

  function stopPlay() {
    if (playTimer) {
      clearInterval(playTimer);
      playTimer = null;
      btnPlay.textContent = '▶ Play';
      btnPlay.classList.remove('active');
    }
  }

  function togglePlay() {
    if (playTimer) {
      stopPlay();
      return;
    }
    btnPlay.textContent = '⏸ Pause';
    btnPlay.classList.add('active');
    playTimer = setInterval(() => {
      const snap = stepper.getSnapshot();
      if (snap.currentStep >= snap.totalSteps) {
        stopPlay();
      } else {
        stepper.next();
      }
    }, 4000);
  }

  btnPrev.addEventListener('click', () => {
    stopPlay();
    stepper.prev();
  });

  btnNext.addEventListener('click', () => {
    stopPlay();
    stepper.next();
  });

  btnPlay.addEventListener('click', togglePlay);

  slider.addEventListener('input', (e) => {
    stopPlay();
    stepper.scrubTo(Number(e.target.value));
  });

  window.addEventListener('keydown', (e) => {
    const tag = (e.target?.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    if (document.getElementById('view-assembly')?.classList.contains('active') !== true) return;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stopPlay();
      stepper.next();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stopPlay();
      stepper.prev();
    } else if (e.key === 'Home') {
      e.preventDefault();
      stopPlay();
      stepper.jumpTo(1);
    } else if (e.key === 'End') {
      e.preventDefault();
      stopPlay();
      stepper.jumpTo(steps.length);
    } else if (e.key === ' ') {
      e.preventDefault();
      togglePlay();
    }
  });

  function update(snap) {
    slider.value = String(snap.currentStep);
    tlLabel.textContent = `Step ${snap.currentStep} / ${snap.totalSteps}`;
    btnPrev.disabled = snap.currentStep <= 1;
    btnNext.disabled = snap.currentStep >= snap.totalSteps;

    ticks.forEach((tk, idx) => {
      const id = idx + 1;
      tk.classList.toggle('done', id < snap.currentStep);
      tk.classList.toggle('current', id === snap.currentStep);
    });
  }

  return { update, stopPlay };
}
