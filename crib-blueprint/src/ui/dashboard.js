const STORAGE_KEY = 'crib_bom_checked_v1';

function loadChecked() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveChecked(obj) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
  } catch {
    // Ignore storage restriction
  }
}

export function createMaterialsDashboard(container, bom, onJumpToStep) {
  let checkedMap = loadChecked();
  let activeCategory = 'All';
  let searchQuery = '';

  const categories = ['All', ...new Set(bom.catalog.map((c) => c.category))];

  function formatRupees(minP, maxP) {
    if (minP === 0 && maxP === 0) return 'Free / Home';
    if (minP === maxP) return `₹${minP}`;
    return `₹${minP}–${maxP}`;
  }

  function render() {
    const checkedCount = bom.catalog.filter((c) => checkedMap[c.id]).length;

    const filteredItems = bom.catalog.filter((item) => {
      const catOk = activeCategory === 'All' || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const searchOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.spec.toLowerCase().includes(q) ||
        item.shop.toLowerCase().includes(q);
      return catOk && searchOk;
    });

    // Group filtered items by category
    const grouped = new Map();
    for (const item of filteredItems) {
      if (!grouped.has(item.category)) grouped.set(item.category, []);
      grouped.get(item.category).push(item);
    }

    const filterPillsHtml = categories
      .map(
        (cat) =>
          `<button class="filter-pill ${cat === activeCategory ? 'active' : ''}" data-cat="${cat}">${cat}</button>`
      )
      .join('');

    const sectionsHtml = Array.from(grouped.entries())
      .map(([cat, items]) => {
        const rowsHtml = items
          .map((item) => {
            const isChecked = Boolean(checkedMap[item.id]);
            const chipsHtml = (item.steps || [])
              .map(
                (stId) =>
                  `<button class="step-chip" data-step="${stId}" title="Jump to Step ${stId} in 3D">Step ${stId}</button>`
              )
              .join('');
            return `
              <tr class="${isChecked ? 'checked' : ''}">
                <td><input type="checkbox" class="bom-check" data-id="${item.id}" ${isChecked ? 'checked' : ''} aria-label="Mark ${item.name} acquired" /></td>
                <td class="item-name">
                  <strong>${item.name}</strong>
                  <div style="font-size:11.5px; color:var(--text-muted); margin-top:2px;">${item.notes}</div>
                </td>
                <td style="font-size:12px; color:var(--text-muted);">${item.spec}</td>
                <td style="font-family:var(--font-mono); color:var(--gold-bright); font-weight:700; white-space:nowrap;">${item.qty} ${item.unit}</td>
                <td style="white-space:nowrap;">${formatRupees(item.minPrice, item.maxPrice)}</td>
                <td><span class="shop-badge">${item.shop}</span></td>
                <td><div class="step-chips">${chipsHtml || '<span style="color:var(--text-dim);font-size:11px;">General</span>'}</div></td>
              </tr>
            `;
          })
          .join('');

        return `
          <section class="dash-section">
            <h3><span>${cat}</span> <span style="font-size:12px; color:var(--text-muted);">${items.length} item(s)</span></h3>
            <table class="bom-table">
              <thead>
                <tr>
                  <th style="width:36px;">✓</th>
                  <th>Material</th>
                  <th>Specification</th>
                  <th>Buy Qty</th>
                  <th>Est. ₹</th>
                  <th>Where to Buy (India)</th>
                  <th>Used in Steps</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </section>
        `;
      })
      .join('');

    const cutRowsHtml = bom.cutList
      .map(
        (c) => `
        <tr>
          <td><span class="shop-badge">${c.stock === 'sq6' ? '6 mm Square Stick' : 'Ice-Cream Stick'}</span></td>
          <td style="font-family:var(--font-mono); color:var(--gold-bright); font-weight:700;">${c.lengthText}</td>
          <td style="font-family:var(--font-mono); font-weight:700;">×${c.qty}</td>
          <td>${c.use}</td>
          <td><button class="step-chip" data-step="${c.step}">Step ${c.step}</button></td>
        </tr>
      `
      )
      .join('');

    const toolsHtml = bom.tools
      .map(
        (t) => `
        <div class="tool-card">
          <strong>${t.name}</strong>
          <span style="color:var(--text-muted);">${t.desc}</span>
        </div>
      `
      )
      .join('');

    container.innerHTML = `
      <div class="dash-wrap">
        <div class="dash-header">
          <div>
            <h2>Materials, Cut List &amp; Indian Craft Shop Guide</h2>
            <p class="dash-note">${bom.priceDisclaimer}</p>
          </div>
          <div class="dash-actions">
            <span style="font-size:12.5px; color:var(--text-muted);">Checklist: <strong style="color:var(--gold-bright);">${checkedCount} / ${bom.catalog.length}</strong> ready</span>
            <button id="btn-reset-checks" class="tl-btn">Reset Checklist</button>
            <button id="btn-print-bom" class="tl-btn primary">🖨 Print Cut Sheet &amp; Buy List</button>
          </div>
        </div>

        <div class="summary-grid">
          <div class="summary-card">
            <div class="sc-lbl">Estimated Total Budget</div>
            <div class="sc-val">₹${bom.totalMin.toLocaleString('en-IN')} – ₹${bom.totalMax.toLocaleString('en-IN')}</div>
            <div class="sc-sub">Excludes existing idols &amp; tools already owned</div>
          </div>
          <div class="summary-card">
            <div class="sc-lbl">6 mm × 12 in Square Sticks</div>
            <div class="sc-val">${bom.sq6Packing.sticksWithSpare} sticks</div>
            <div class="sc-sub">${bom.sq6Packing.exactSticksNeeded} bin-packed (${bom.sq6Packing.totalPieces} cuts) + 15% spare</div>
          </div>
          <div class="summary-card">
            <div class="sc-lbl">Ice-Cream Sticks (4.5 in)</div>
            <div class="sc-val">${bom.icsToBuy} sticks</div>
            <div class="sc-sub">${bom.exactIcsCount} exact + 15% spare (${bom.icsToBuy / 50} × 50-packs)</div>
          </div>
          <div class="summary-card">
            <div class="sc-lbl">Hot Glue Sticks</div>
            <div class="sc-val">${bom.totalGlueSticks} sticks</div>
            <div class="sc-sub">Plus Fevicol MR (200 g) &amp; Fevicol SH (250 g)</div>
          </div>
          <div class="summary-card">
            <div class="sc-lbl">Total Build Time</div>
            <div class="sc-val">~20–24 hrs</div>
            <div class="sc-sub">48 visual steps (3–4 relaxed weekend sessions)</div>
          </div>
        </div>

        <div class="dash-filter-bar">
          <div class="filter-pills">${filterPillsHtml}</div>
          <input id="bom-search" type="search" value="${searchQuery.replace(/"/g, '&quot;')}" placeholder="Filter materials or shops..."
            style="background:var(--bg-card); border:1px solid var(--border); color:var(--text-main); padding:6px 12px; border-radius:8px; font-size:13px; min-width:240px;" />
        </div>

        ${sectionsHtml || '<div class="dash-section">No materials match your filter.</div>'}

        <section class="dash-section">
          <h3><span>Exact Stick Cut List (Derived from 3D Model)</span> <span style="font-size:12px; color:var(--text-muted);">Saw kerf allowance: 0.06 in (1.5 mm)</span></h3>
          <table class="bom-table">
            <thead>
              <tr>
                <th>Stock Type</th>
                <th>Cut Length</th>
                <th>Quantity</th>
                <th>Architectural Use</th>
                <th>Step</th>
              </tr>
            </thead>
            <tbody>${cutRowsHtml}</tbody>
          </table>
        </section>

        <section class="dash-section">
          <h3><span>Required Tools &amp; Workshop Setup</span></h3>
          <div class="tools-grid">${toolsHtml}</div>
        </section>
      </div>
    `;

    // Attach listeners
    container.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.cat;
        render();
      });
    });

    const searchInput = container.querySelector('#bom-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const nextInp = container.querySelector('#bom-search');
        if (nextInp) {
          nextInp.focus();
          nextInp.setSelectionRange(pos, pos);
        }
      });
    }

    container.querySelectorAll('.bom-check').forEach((cb) => {
      cb.addEventListener('change', () => {
        checkedMap[cb.dataset.id] = cb.checked;
        saveChecked(checkedMap);
        render();
      });
    });

    container.querySelectorAll('.step-chip[data-step]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const stId = Number(chip.dataset.step);
        if (onJumpToStep) onJumpToStep(stId);
      });
    });

    container.querySelector('#btn-reset-checks')?.addEventListener('click', () => {
      checkedMap = {};
      saveChecked(checkedMap);
      render();
    });

    container.querySelector('#btn-print-bom')?.addEventListener('click', () => {
      window.print();
    });
  }

  render();
  return { render };
}
