export function createToolbar(container, stepper) {
  const buttons = [
    { id: 'fade', label: 'Fade Previous', icon: '👻', action: () => stepper.toggleFadePrev(), isActive: (s) => s.fadePrev },
    { id: 'dims', label: 'Dimensions', icon: '📏', action: () => stepper.toggleDimensions(), isActive: (s) => s.showDimensions },
    { id: 'explode', label: 'Exploded View', icon: '💥', action: () => stepper.toggleExploded(), isActive: (s) => s.exploded },
    { id: 'night', label: 'Day / Night', icon: '🌙', action: () => stepper.toggleNight(), isActive: (s) => s.effectiveNight },
    { id: 'idols', label: 'Show Idols', icon: '👼', action: () => stepper.toggleIdols(), isActive: (s) => s.showIdols },
    { id: 'table', label: 'Show Table', icon: '🪑', action: () => stepper.toggleTable(), isActive: (s) => s.showTable },
    { id: 'autocam', label: 'Auto-Camera', icon: '🎥', action: () => stepper.toggleAutoCamera(), isActive: (s) => s.autoCamera },
    { id: 'reset', label: 'Reset View', icon: '↺', action: () => stepper.resetCamera(), isActive: () => false }
  ];

  const btnEls = new Map();
  for (const b of buttons) {
    const el = document.createElement('button');
    el.className = 'tool-btn';
    el.id = `tb-${b.id}`;
    el.innerHTML = `<span>${b.icon}</span> <span>${b.label}</span>`;
    el.addEventListener('click', b.action);
    container.appendChild(el);
    btnEls.set(b.id, { el, cfg: b });
  }

  function update(snap) {
    for (const [, { el, cfg }] of btnEls) {
      el.classList.toggle('active', cfg.isActive(snap));
    }
    const nightEl = btnEls.get('night')?.el;
    if (nightEl) {
      nightEl.innerHTML = snap.effectiveNight
        ? '<span>🌙</span> <span>Night Lights ON</span>'
        : '<span>☀️</span> <span>Daylight Studio</span>';
    }
  }

  return { update };
}
