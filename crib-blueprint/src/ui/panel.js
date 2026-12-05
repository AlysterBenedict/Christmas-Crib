import { fmt } from '../model/units.js';

export function renderStepPanel(container, snapshot, parts, bom) {
  const { stepObj, totalSteps } = snapshot;

  // Parts added or painted in this step
  const stepParts = parts.filter(
    (p) =>
      p.step === stepObj.id ||
      (stepObj.paint || []).some((pt) => pt.group === p.group || pt.group === p.id)
  );

  const catalogById = new Map(bom.catalog.map((c) => [c.id, c]));

  const partsRows = stepParts
    .map((p) => {
      const isPaintUpdate = p.step !== stepObj.id;
      const qtyStr = p.cut ? `×${p.cut.qty}` : isPaintUpdate ? 'Finish' : '×1';
      const dimStr = p.cut ? fmt(p.cut.length) : p.dimsText || '—';
      return `
        <tr>
          <td>${p.label}</td>
          <td class="qty">${qtyStr}</td>
          <td class="dims">${dimStr}</td>
        </tr>
      `;
    })
    .join('');

  const materialsChips = (stepObj.materialsUsed || [])
    .map((m) => {
      const cat = catalogById.get(m.mat);
      const name = cat ? cat.name : m.mat;
      return `<span class="mat-chip"><b>${name}:</b> ${m.qty}</span>`;
    })
    .join('');

  const instrHtml = (stepObj.instructions || [])
    .map((txt) => `<li>${txt}</li>`)
    .join('');

  const tipsHtml = (stepObj.tips || [])
    .map((txt) => `<li>${txt}</li>`)
    .join('');

  const visualChangeDesc = [
    stepObj.add?.length ? `Added ${stepObj.add.length} group(s)` : null,
    stepObj.remove?.length ? `Replaced ${stepObj.remove.length} temp block(s)` : null,
    stepObj.paint?.length ? `Surface finish applied` : null,
    stepObj.night ? `Night lights active` : null
  ]
    .filter(Boolean)
    .join(' · ');

  container.innerHTML = `
    <div class="step-header">
      <div class="step-phase-row">
        <span class="step-phase-tag">${stepObj.phase} · Step ${stepObj.id} / ${totalSteps}</span>
        <span class="step-time-tag">⏱ ${stepObj.time}</span>
      </div>
      <h2 class="step-title">${stepObj.title}</h2>
      <div class="step-visual-note">✦ ${visualChangeDesc || 'Visual update in 3D view'}</div>
    </div>

    <div class="panel-card">
      <h3>📐 Build Instructions</h3>
      <ol class="instr-list">${instrHtml}</ol>
    </div>

    ${
      partsRows
        ? `<div class="panel-card">
            <h3>🪵 Parts &amp; Cuts in This Step</h3>
            <table class="parts-table">
              <thead><tr><th>Part</th><th>Qty</th><th>Dimension</th></tr></thead>
              <tbody>${partsRows}</tbody>
            </table>
          </div>`
        : ''
    }

    ${
      materialsChips
        ? `<div class="panel-card">
            <h3>🧺 Materials Needed Here</h3>
            <div class="chips-wrap">${materialsChips}</div>
          </div>`
        : ''
    }

    <div class="panel-card">
      <h3>🧴 Adhesive &amp; Cure</h3>
      <div class="glue-grid">
        <div class="glue-box">
          <span class="lbl">Glue / Medium</span>
          <strong>${stepObj.glue || 'None'}</strong>
        </div>
        <div class="glue-box">
          <span class="lbl">Set / Dry Time</span>
          <strong>${stepObj.dryTime || 'Immediate'}</strong>
        </div>
      </div>
    </div>

    ${
      tipsHtml
        ? `<div class="panel-card">
            <h3>💡 Architect Tips</h3>
            <ul class="tips-list">${tipsHtml}</ul>
          </div>`
        : ''
    }

    <div class="safety-card">
      <strong>⚠ Safety &amp; Precision Note</strong>
      ${stepObj.safety}
    </div>
  `;
}
