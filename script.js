'use strict';

/* ============================================================
   TORN CRIME 2.0 ARSON GUIDE — script.js
   ============================================================ */

/* ── Ember Particles ──────────────────────────────────────── */
function spawnEmbers() {
  const container = document.getElementById('emberContainer');
  if (!container) return;
  const COLORS = ['#ff6b1a','#ffaa00','#ff3a1a','#ffc94d','#ff8c00'];
  for (let i = 0; i < 20; i++) {
    const em = document.createElement('div');
    em.classList.add('ember');
    const size  = 2 + Math.random() * 5;
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    em.style.cssText = `
      left:${Math.random()*100}%;
      width:${size}px; height:${size}px;
      background:${color};
      box-shadow:0 0 ${size*2}px ${color};
      animation-delay:${Math.random()*12}s;
      animation-duration:${8+Math.random()*14}s;
      --drift:${(Math.random()-0.5)*180}px;
    `;
    container.appendChild(em);
  }
}

/* ── Helpers ──────────────────────────────────────────────── */
function getDamageLabel(crime) {
  const dm = window.DAMAGE_MODES || {};
  switch (crime.damageMode) {
    case 'total':   return '💥 Total Destruction';
    case 'over':    return `📈 More than ${crime.damageValue}%`;
    case 'under':   return `📉 Less than ${crime.damageValue}%`;
    case 'between': return `↔️ Between ${crime.damageRange[0]}%–${crime.damageRange[1]}%`;
    case 'any':     return '🎯 Any Damage';
    default:        return '— Unknown';
  }
}

function getDamageBadgeClass(mode) {
  const map = { total:'dmg-total', over:'dmg-over', under:'dmg-under', between:'dmg-between', any:'dmg-any' };
  return map[mode] || '';
}

function getCrimeTypeInfo(type) {
  return (window.CRIME_TYPES || {})[type] || { label: type, icon: '❓', badgeClass: '' };
}

function getCategoryInfo(cat) {
  return (window.CATEGORIES || {})[cat] || { label: cat, icon: '🏢', color: '#888' };
}

function countCrimes(building) {
  return (building.crimes || []).length;
}

/* ── Building Grid ────────────────────────────────────────── */
function renderBuildingGrid(list) {
  const grid      = document.getElementById('buildingGrid');
  const emptyState = document.getElementById('emptyState');
  const countEl   = document.getElementById('resultCount');
  if (!grid) return;

  grid.innerHTML = '';

  if (list.length === 0) {
    emptyState && (emptyState.hidden = false);
    if (countEl) countEl.textContent = '0 buildings';
    return;
  }

  emptyState && (emptyState.hidden = true);
  if (countEl) countEl.textContent = `${list.length} building${list.length !== 1 ? 's' : ''}`;

  list.forEach(building => {
    const catInfo    = getCategoryInfo(building.category);
    const crimeCount = countCrimes(building);
    const hasData    = crimeCount > 0;

    const card = document.createElement('div');
    card.classList.add('building-card');
    if (!hasData) card.classList.add('no-data');
    card.setAttribute('role', 'listitem');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `${building.name} — ${catInfo.label}${hasData ? `, ${crimeCount} crime variant${crimeCount !== 1 ? 's' : ''}` : ', no data yet'}`);

    card.innerHTML = `
      <div class="bc-cat-stripe" style="background:${catInfo.color}20;border-left:3px solid ${catInfo.color}"></div>
      <div class="bc-body">
        <div class="bc-top">
          <span class="bc-cat-icon" title="${catInfo.label}">${catInfo.icon}</span>
          <span class="bc-name">${building.name}</span>
        </div>
        <div class="bc-bottom">
          <span class="bc-cat-label" style="color:${catInfo.color}">${catInfo.label}</span>
          ${hasData
            ? `<span class="bc-crime-count">${crimeCount} variant${crimeCount !== 1 ? 's' : ''}</span>`
            : `<span class="bc-no-data">No data yet</span>`
          }
        </div>
      </div>
      <div class="bc-arrow">›</div>
    `;

    card.addEventListener('click',   () => openModal(building));
    card.addEventListener('keydown', e  => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(building); } });

    grid.appendChild(card);
  });
}

/* ── Filter & Search ──────────────────────────────────────── */
function getFilteredBuildings() {
  const query    = (document.getElementById('buildingSearch')?.value || '').toLowerCase().trim();
  const catFilter = document.getElementById('filterCategory')?.value  || 'all';
  const statFilter = document.getElementById('filterStatus')?.value   || 'all';

  return (window.BUILDINGS || []).filter(b => {
    const matchSearch = !query || b.name.toLowerCase().includes(query);
    const matchCat    = catFilter === 'all' || b.category === catFilter;
    const hasData     = (b.crimes || []).length > 0;
    const matchStatus = statFilter === 'all'
      || (statFilter === 'has-data' && hasData)
      || (statFilter === 'no-data'  && !hasData);
    return matchSearch && matchCat && matchStatus;
  });
}

function applyFilters() {
  renderBuildingGrid(getFilteredBuildings());
}

function initSearchFilter() {
  const searchInput = document.getElementById('buildingSearch');
  const clearBtn    = document.getElementById('searchClear');
  const catSel      = document.getElementById('filterCategory');
  const statSel     = document.getElementById('filterStatus');

  searchInput?.addEventListener('input', () => {
    if (clearBtn) clearBtn.hidden = !searchInput.value;
    applyFilters();
  });

  clearBtn?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    clearBtn.hidden = true;
    applyFilters();
  });

  catSel?.addEventListener('change',  applyFilters);
  statSel?.addEventListener('change', applyFilters);
}

/* ── Modal ────────────────────────────────────────────────── */
function buildCrimeCard(crime) {
  const typeInfo  = getCrimeTypeInfo(crime.type);
  const reqItems  = (crime.requiredItems  || []);
  const optItems  = (crime.optionalItems  || []);

  const reqItemsHTML = reqItems.length
    ? `<div class="crime-items required-items">
        <span class="items-label">Required Items</span>
        <div class="item-tags">${reqItems.map(i => `<span class="item-tag item-required">${i}</span>`).join('')}</div>
      </div>`
    : '';

  const optItemsHTML = optItems.length
    ? `<div class="crime-items optional-items">
        <span class="items-label">Damage Items <span class="items-sublabel">(optional — affect damage %)</span></span>
        <div class="item-tags">${optItems.map(i => `<span class="item-tag item-optional">${i}</span>`).join('')}</div>
      </div>`
    : '';

  const nerveHTML   = crime.nerve    != null ? `<div class="cv-stat"><span class="cv-stat-label">Nerve</span><span class="cv-stat-value nerve-val">${crime.nerve}N</span></div>` : '';
  const rewardHTML  = crime.reward   != null ? `<div class="cv-stat"><span class="cv-stat-label">Reward</span><span class="cv-stat-value money-val">${crime.reward}</span></div>` : '';
  const jailHTML    = crime.jailTime != null ? `<div class="cv-stat"><span class="cv-stat-label">Jail on Fail</span><span class="cv-stat-value">${crime.jailTime}</span></div>` : '';

  const tipHTML = crime.tip
    ? `<div class="cv-tip">💡 ${crime.tip}</div>` : '';

  const descHTML = crime.description
    ? `<p class="cv-desc">${crime.description}</p>` : '';

  return `
    <div class="crime-variant-card cv-${crime.type}">
      <div class="cv-header">
        <span class="cv-icon">${typeInfo.icon}</span>
        <div class="cv-title-group">
          <span class="cv-type-label">${typeInfo.label}</span>
          <span class="cv-damage-badge ${getDamageBadgeClass(crime.damageMode)}">${getDamageLabel(crime)}</span>
        </div>
      </div>
      ${descHTML}
      <div class="cv-stats-row">
        ${nerveHTML}${rewardHTML}${jailHTML}
      </div>
      ${reqItemsHTML}
      ${optItemsHTML}
      ${tipHTML}
    </div>
  `;
}

function openModal(building) {
  const overlay  = document.getElementById('modalOverlay');
  const title    = document.getElementById('modalTitle');
  const subtitle = document.getElementById('modalSubtitle');
  const catBadge = document.getElementById('modalCategory');
  const body     = document.getElementById('modalBody');
  if (!overlay || !body) return;

  const catInfo    = getCategoryInfo(building.category);
  const crimeCount = countCrimes(building);

  if (title)    title.textContent = building.name;
  if (catBadge) {
    catBadge.textContent = `${catInfo.icon} ${catInfo.label}`;
    catBadge.style.color = catInfo.color;
    catBadge.style.borderColor = catInfo.color + '40';
    catBadge.style.background  = catInfo.color + '15';
  }
  if (subtitle) {
    subtitle.textContent = crimeCount > 0
      ? `${crimeCount} crime variant${crimeCount !== 1 ? 's' : ''} available`
      : 'Crime data not yet documented — check back later';
  }

  if (crimeCount === 0) {
    body.innerHTML = `
      <div class="modal-no-data">
        <div class="no-data-icon">📋</div>
        <h3>No crime data yet</h3>
        <p>Crime variant details for <strong>${building.name}</strong> haven't been documented yet. Add entries to <code>data.js</code> under this building's <code>crimes</code> array.</p>
        <div class="no-data-example">
          <p class="example-label">Quick start — paste into <code>data.js</code>:</p>
          <pre class="code-example">// In the '${building.id}' entry:
crimes: [
  {
    id: '${building.id}-simple-1',
    type: 'simple',
    nerve: null,
    damageMode: 'total',
    requiredItems: [],
    optionalItems: [],
    reward: null,
    jailTime: null,
    description: 'Add description here',
    tip: 'Add tip here'
  }
]</pre>
        </div>
      </div>
    `;
  } else {
    body.innerHTML = `
      <div class="modal-crimes-list">
        ${building.crimes.map(c => buildCrimeCard(c)).join('')}
      </div>
    `;
  }

  overlay.hidden = false;
  document.body.classList.add('modal-open');

  // Focus trap
  setTimeout(() => document.getElementById('modalClose')?.focus(), 50);
}

function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  if (!overlay) return;
  overlay.hidden = true;
  document.body.classList.remove('modal-open');
}

function initModal() {
  document.getElementById('modalClose')?.addEventListener('click',   closeModal);
  document.getElementById('modalOverlay')?.addEventListener('click', e => {
    if (e.target === document.getElementById('modalOverlay')) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
}

/* ── Scroll-spy Nav ───────────────────────────────────────── */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const a = document.querySelector(`.nav-link[data-section="${entry.target.id}"]`);
        if (a) a.classList.add('active');
      }
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  sections.forEach(s => observer.observe(s));
}

/* ── Init ─────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  spawnEmbers();

  const buildings = window.BUILDINGS || [];

  // Update stat counts
  const statEl   = document.getElementById('statBuildings');
  const footerEl = document.getElementById('footerBuildingCount');
  if (statEl)   statEl.textContent   = buildings.length;
  if (footerEl) footerEl.textContent = buildings.length;

  renderBuildingGrid(buildings);
  initSearchFilter();
  initModal();
  initScrollSpy();
});