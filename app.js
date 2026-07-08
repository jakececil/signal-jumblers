import { GROUPS, generateSignal, makeSeed, trimHistory } from './src/generator.js';

const HISTORY_KEY = 'signal-jumbler-history-v1';
const SETTINGS_KEY = 'signal-jumbler-settings-v1';
const LOCKS_KEY = 'signal-jumbler-locks-v1';

const DEFAULT_SETTINGS = { chaos: 62, coherence: 58 };
const DEFAULT_LOCKS = GROUPS.reduce((acc, group) => ({ ...acc, [group.id]: false }), {});

const app = document.querySelector('#app');

function safeJsonParse(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function loadHistory() {
  const value = safeJsonParse(localStorage.getItem(HISTORY_KEY), []);
  return Array.isArray(value) ? value : [];
}

function loadSettings() {
  return { ...DEFAULT_SETTINGS, ...safeJsonParse(localStorage.getItem(SETTINGS_KEY), DEFAULT_SETTINGS) };
}

function loadLocks() {
  return { ...DEFAULT_LOCKS, ...safeJsonParse(localStorage.getItem(LOCKS_KEY), DEFAULT_LOCKS) };
}

let history = loadHistory();
let settings = loadSettings();
let locks = loadLocks();
let current = history[0] ?? null;
let seedInput = current?.seed ?? '';
let toast = '';
let toastTimer = null;

function persist() {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  localStorage.setItem(LOCKS_KEY, JSON.stringify(locks));
}

function showToast(message) {
  toast = message;
  clearTimeout(toastTimer);
  render();
  toastTimer = setTimeout(() => {
    toast = '';
    render();
  }, 1400);
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const node = document.createElement('textarea');
  node.value = text;
  node.setAttribute('readonly', '');
  node.style.position = 'fixed';
  node.style.opacity = '0';
  document.body.appendChild(node);
  node.select();
  document.execCommand('copy');
  document.body.removeChild(node);
}

function saveGeneration(generation) {
  current = generation;
  seedInput = generation.seed;
  history = trimHistory(history, generation);
  persist();
  render();
}

function randomize() {
  const generation = generateSignal({
    seed: makeSeed(),
    settings,
    previousGeneration: current,
    locks,
    enforceFreshness: true
  });
  saveGeneration(generation);
}

function rebuildSeed() {
  const seed = seedInput.trim() || makeSeed();
  const generation = generateSignal({
    seed,
    settings,
    previousGeneration: null,
    locks: DEFAULT_LOCKS,
    enforceFreshness: false
  });
  saveGeneration(generation);
  showToast('Seed rebuilt with current sliders');
}

function loadHistoryItem(index) {
  const item = history[index];
  if (!item) return;
  current = item;
  seedInput = item.seed;
  if (item.settings) settings = { ...DEFAULT_SETTINGS, ...item.settings };
  persist();
  render();
  showToast('Loaded from history');
}

function updateSetting(name, value) {
  settings = { ...settings, [name]: Number(value) };
  persist();
  render();
}

function toggleLock(groupId) {
  locks = { ...locks, [groupId]: !locks[groupId] };
  persist();
  render();
}

function cueLabel(key) {
  return key.replace(/([A-Z])/g, ' $1').toLowerCase();
}

function dateLabel(createdAt) {
  const date = new Date(createdAt);
  if (Number.isNaN(date.getTime())) return 'Saved';
  return date.toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}

function renderSlider(name, label, lowLabel, highLabel, help) {
  const value = settings[name];
  return `
    <label class="slider-card">
      <span class="slider-topline"><span>${label}</span><strong>${value}</strong></span>
      <input type="range" min="0" max="100" value="${value}" data-setting="${name}" />
      <span class="slider-scale"><small>${lowLabel}</small><small>${highLabel}</small></span>
      <em>${help}</em>
    </label>
  `;
}

function renderLocks() {
  return GROUPS.map(group => {
    const active = Boolean(locks[group.id]);
    const lockedCount = group.keys.filter(key => current?.cuesByKey?.[key]).length;
    return `
      <button type="button" class="lock-pill ${active ? 'locked' : ''}" data-lock="${group.id}" aria-pressed="${active}">
        <span class="lock-icon">${active ? '🔒' : '🔓'}</span>
        <span>${escapeHtml(group.label)}</span>
        ${lockedCount > 0 ? `<small>${lockedCount}</small>` : ''}
      </button>
    `;
  }).join('');
}

function renderCueRows() {
  return Object.entries(current?.cuesByKey ?? {}).map(([key, value]) => `
    <div class="cue-row">
      <small>${escapeHtml(cueLabel(key))}</small>
      <span>${escapeHtml(value)}</span>
    </div>
  `).join('');
}

function renderHistory() {
  return history.map((item, index) => `
    <button class="history-item" type="button" data-history-index="${index}">
      <span class="history-meta">
        <strong>${escapeHtml(item.seed)}</strong>
        <small>${escapeHtml(dateLabel(item.createdAt))} · chaos ${escapeHtml(item.settings?.chaos ?? '—')} · coherence ${escapeHtml(item.settings?.coherence ?? '—')}</small>
      </span>
      <span class="history-text">${escapeHtml(item.styleBlock)}</span>
    </button>
  `).join('');
}

function render() {
  const lockSummary = Object.values(locks).filter(Boolean).length;
  const cueCount = current?.styleBlock?.split(',').length ?? 0;

  app.innerHTML = `
    <header class="hero">
      <div>
        <p class="eyebrow">Seedable prompt mutation engine</p>
        <h1>Signal Jumbler</h1>
        <p class="hero-copy">Generate concrete, strange, musically usable AI-music style blocks without falling into normal genre mush.</p>
      </div>
      <div class="sigil" aria-hidden="true">∿</div>
    </header>

    <section class="panel action-panel" aria-label="Main controls">
      <button class="randomize-button" type="button" id="randomizeButton">Randomize</button>
      <div class="copy-grid">
        <button type="button" id="copyStyleButton">Copy Style Block</button>
        <button type="button" id="copyLyricButton">Copy Lyric Request</button>
      </div>
    </section>

    <section class="panel output-panel" aria-label="Generated output">
      <div class="output-header"><span>Style / Prompt Block</span><small>${cueCount} cues</small></div>
      <p class="style-output">${escapeHtml(current?.styleBlock ?? '')}</p>
    </section>

    <section class="panel lyric-panel" aria-label="Lyric request">
      <div class="output-header"><span>Lyric Request</span><small>copyable</small></div>
      <p>${escapeHtml(current?.lyricRequest ?? '')}</p>
    </section>

    <section class="panel seed-panel" aria-label="Seed controls">
      <label>
        <span>Seed</span>
        <input id="seedInput" value="${escapeHtml(seedInput)}" spellcheck="false" />
      </label>
      <button type="button" id="rebuildSeedButton">Rebuild Seed</button>
      <p>Rebuild uses the typed seed with current sliders and no locks. History restores exact locked generations.</p>
    </section>

    <section class="controls-grid" aria-label="Sliders">
      ${renderSlider('chaos', 'Chaos', 'clean', 'feral', 'Adds strange foley, anti-patterns, extra contradictions, and riskier mutation pressure.')}
      ${renderSlider('coherence', 'Coherence', 'hybrid', 'focused', 'Higher values hug the central spine; lower values invite wider genre collision.')}
    </section>

    <section class="panel locks-panel" aria-label="Lock toggles">
      <div class="section-title"><h2>Locks</h2><small>${lockSummary ? `${lockSummary} active` : 'tap to preserve categories'}</small></div>
      <div class="lock-grid">${renderLocks()}</div>
    </section>

    <section class="panel anatomy-panel" aria-label="Current cue anatomy">
      <div class="section-title"><h2>Cue Anatomy</h2><small>editable via src/data/banks.js</small></div>
      <div class="cue-list">${renderCueRows()}</div>
    </section>

    <section class="panel history-panel" aria-label="History">
      <div class="section-title"><h2>Last 25</h2><small>${history.length} saved locally</small></div>
      <div class="history-list">${renderHistory()}</div>
    </section>

    ${toast ? `<div class="toast" role="status">${escapeHtml(toast)}</div>` : ''}
  `;

  app.querySelector('#randomizeButton')?.addEventListener('click', randomize);
  app.querySelector('#copyStyleButton')?.addEventListener('click', async () => {
    await copyText(current?.styleBlock ?? '');
    showToast('Style block copied');
  });
  app.querySelector('#copyLyricButton')?.addEventListener('click', async () => {
    await copyText(current?.lyricRequest ?? '');
    showToast('Lyric request copied');
  });
  app.querySelector('#rebuildSeedButton')?.addEventListener('click', rebuildSeed);
  app.querySelector('#seedInput')?.addEventListener('input', event => {
    seedInput = event.target.value;
  });
  app.querySelectorAll('[data-setting]').forEach(input => {
    input.addEventListener('input', event => updateSetting(event.target.dataset.setting, event.target.value));
  });
  app.querySelectorAll('[data-lock]').forEach(button => {
    button.addEventListener('click', event => toggleLock(event.currentTarget.dataset.lock));
  });
  app.querySelectorAll('[data-history-index]').forEach(button => {
    button.addEventListener('click', event => loadHistoryItem(Number(event.currentTarget.dataset.historyIndex)));
  });
}

if (!current) {
  current = generateSignal({ seed: makeSeed(), settings, previousGeneration: null, locks, enforceFreshness: false });
  seedInput = current.seed;
  history = [current];
  persist();
}

render();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(error => {
      console.warn('Service worker registration failed:', error);
    });
  });
}
