import { banks as defaultBanks } from './src/data/banks.js';
import {
  BANK_LABELS,
  BANK_ORDER,
  GROUPS,
  MAX_STYLE_CHARS,
  generateSignal,
  makeSeed,
  tagsOf,
  textOf,
  trimHistory
} from './src/generator.js';

const HISTORY_KEY = 'signal-jumbler-history-v2';
const SETTINGS_KEY = 'signal-jumbler-settings-v2';
const LOCKS_KEY = 'signal-jumbler-locks-v2';
const BANK_STATE_KEY = 'signal-jumbler-bank-state-v2';

const DEFAULT_SETTINGS = { chaos: 62, coherence: 58, maxChars: MAX_STYLE_CHARS };
const DEFAULT_LOCKS = GROUPS.reduce((acc, group) => ({ ...acc, [group.id]: false }), {});
const DEFAULT_BANK_STATE = { custom: {}, disabled: {}, weights: {} };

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

function normalizeTerm(value = '') {
  return String(value).trim().replace(/\s+/g, ' ');
}

function dedupeTerms(entries = []) {
  const seen = new Set();
  return entries.filter(entry => {
    const text = normalizeTerm(textOf(entry));
    const key = text.toLowerCase();
    if (!text || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function arrayFromObjectList(value) {
  return Array.isArray(value) ? value : [];
}

function sanitizeBankState(input = {}) {
  const state = { custom: {}, disabled: {}, weights: {} };
  for (const bankName of BANK_ORDER) {
    state.custom[bankName] = arrayFromObjectList(input.custom?.[bankName]).map(entry => ({
      text: normalizeTerm(textOf(entry)),
      tags: Array.isArray(entry.tags) ? entry.tags.map(normalizeTerm).filter(Boolean) : inferTags(bankName, textOf(entry)),
      weight: Number(entry.weight ?? 1) || 1,
      custom: true
    })).filter(entry => entry.text);
    state.disabled[bankName] = arrayFromObjectList(input.disabled?.[bankName]).map(normalizeTerm).filter(Boolean);
    state.weights[bankName] = { ...(input.weights?.[bankName] ?? {}) };
  }
  return state;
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

function loadBankState() {
  return sanitizeBankState(safeJsonParse(localStorage.getItem(BANK_STATE_KEY), DEFAULT_BANK_STATE));
}

let history = loadHistory();
let settings = loadSettings();
let locks = loadLocks();
let bankState = loadBankState();
let current = history[0] ?? null;
let seedInput = current?.seed ?? '';
let toast = '';
let toastTimer = null;
let importBuffer = '';

function persist() {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  localStorage.setItem(LOCKS_KEY, JSON.stringify(locks));
  localStorage.setItem(BANK_STATE_KEY, JSON.stringify(bankState));
}

function showToast(message) {
  toast = message;
  clearTimeout(toastTimer);
  render();
  toastTimer = setTimeout(() => {
    toast = '';
    render();
  }, 1500);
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

function inferTags(bankName, term = '') {
  const text = normalizeTerm(term).toLowerCase();
  const tags = new Set();
  const add = (...items) => items.forEach(item => tags.add(item));

  if (bankName.includes('genre')) add('custom', 'genre');
  if (bankName.includes('rhythm') || bankName.includes('tempo') || bankName.includes('percussion')) add('rhythm');
  if (bankName.includes('vocal')) add('vocal');
  if (bankName.includes('texture') || bankName.includes('mix')) add('texture');
  if (bankName.includes('arrangement') || bankName.includes('transition') || bankName.includes('hook')) add('structure');
  if (bankName.includes('lyric') || bankName.includes('social')) add('lyric');
  if (bankName.includes('emotion') || bankName.includes('contradiction')) add('emotion');

  const map = [
    [['house','garage','techno','rave','club','dance','funky','gqom','baile','dembow','kuduro','amapiano'], ['club','dance','groove']],
    [['jungle','drum and bass','dnb','breakcore','footwork','juke','breakbeat'], ['breakbeat','fast','bass']],
    [['future funk','city pop','disco','italo','hi-nrg','mallsoft','vapor','slushwave'], ['retro','bright','sample']],
    [['synthwave','darkwave','coldwave','minimal wave','cyberpunk','ebm','industrial'], ['synth','machine','dark']],
    [['hyperpop','nightcore','bitpop','chiptune','weirdcore','dreamcore','post-internet'], ['digital','glitch','internet','bright']],
    [['grindcore','gabber','hardcore','hard house','sludge','doom','blast'], ['hard','fast','extreme']],
    [['shoegaze','blackgaze','dream pop','ethereal'], ['hazy','guitar','wide']],
    [['jazz','bossa','acid jazz','soul','funk','mpb'], ['jazz','warm','groove']],
    [['dub','dub techno','illbient','ambient','fourth world'], ['space','deep','ambient']],
    [['toy','gnome','music-box','arcade','sticker'], ['toy','playful','weird']],
    [['bio','wet','flesh','mold','cell'], ['bio','wet','weird']],
    [['glitch','broken','stutter','corrupt'], ['glitch','rupture','weird']],
    [['water','aero','frutiger','glass','chrome'], ['clean','bright','digital']]
  ];
  for (const [needles, labels] of map) {
    if (needles.some(needle => text.includes(needle))) add(...labels);
  }
  if (tags.size === 0) add('custom');
  return [...tags];
}

function activeBanks() {
  const active = {};
  for (const bankName of BANK_ORDER) {
    const disabled = new Set((bankState.disabled[bankName] ?? []).map(item => item.toLowerCase()));
    const weights = bankState.weights[bankName] ?? {};
    const defaults = (defaultBanks[bankName] ?? []).map(entry => {
      const text = normalizeTerm(textOf(entry));
      const weight = Number(weights[text] ?? entry.weight ?? 1);
      return { ...entry, text, weight, custom: false };
    });
    const custom = (bankState.custom[bankName] ?? []).map(entry => {
      const text = normalizeTerm(textOf(entry));
      const weight = Number(weights[text] ?? entry.weight ?? 1);
      return { ...entry, text, weight, tags: entry.tags?.length ? entry.tags : inferTags(bankName, text), custom: true };
    });
    active[bankName] = dedupeTerms([...custom, ...defaults]).filter(entry => !disabled.has(entry.text.toLowerCase()));
  }
  return active;
}

function editorEntries(bankName) {
  const disabled = new Set((bankState.disabled[bankName] ?? []).map(item => item.toLowerCase()));
  const weights = bankState.weights[bankName] ?? {};
  const custom = (bankState.custom[bankName] ?? []).map(entry => ({
    ...entry,
    text: normalizeTerm(entry.text),
    weight: Number(weights[entry.text] ?? entry.weight ?? 1),
    custom: true,
    muted: disabled.has(normalizeTerm(entry.text).toLowerCase())
  }));
  const defaults = (defaultBanks[bankName] ?? []).map(entry => ({
    ...entry,
    text: normalizeTerm(textOf(entry)),
    weight: Number(weights[normalizeTerm(textOf(entry))] ?? entry.weight ?? 1),
    custom: false,
    muted: disabled.has(normalizeTerm(textOf(entry)).toLowerCase())
  }));
  return dedupeTerms([...custom, ...defaults]);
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
    activeBanks: activeBanks(),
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
    locks,
    activeBanks: activeBanks(),
    enforceFreshness: false
  });
  saveGeneration(generation);
  showToast('Seed rebuilt with current banks');
}

function loadHistoryItem(index) {
  const item = history[index];
  if (!item) return;
  current = item;
  seedInput = item.seed;
  if (item.settings) settings = { ...DEFAULT_SETTINGS, ...item.settings };
  if (item.locks) locks = { ...DEFAULT_LOCKS, ...item.locks };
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

function setTermState(bankName, term) {
  const text = normalizeTerm(term);
  if (!text) return;
  const weights = { ...(bankState.weights[bankName] ?? {}) };
  const disabled = new Set(bankState.disabled[bankName] ?? []);
  const isMuted = [...disabled].some(item => item.toLowerCase() === text.toLowerCase());
  const currentWeight = Number(weights[text] ?? 1);

  if (isMuted) {
    bankState.disabled[bankName] = [...disabled].filter(item => item.toLowerCase() !== text.toLowerCase());
    delete weights[text];
    showToast('Term restored');
  } else if (currentWeight >= 2.5) {
    disabled.add(text);
    delete weights[text];
    bankState.disabled[bankName] = [...disabled];
    showToast('Term muted');
  } else {
    weights[text] = 3;
    showToast('Term boosted ×3');
  }

  bankState.weights[bankName] = weights;
  persist();
  render();
}

function removeTerm(bankName, term) {
  const text = normalizeTerm(term);
  if (!text) return;
  const isCustom = (bankState.custom[bankName] ?? []).some(entry => normalizeTerm(entry.text).toLowerCase() === text.toLowerCase());
  if (isCustom) {
    bankState.custom[bankName] = (bankState.custom[bankName] ?? []).filter(entry => normalizeTerm(entry.text).toLowerCase() !== text.toLowerCase());
    showToast('Custom term removed');
  } else {
    const disabled = new Set(bankState.disabled[bankName] ?? []);
    disabled.add(text);
    bankState.disabled[bankName] = [...disabled];
    showToast('Default term hidden');
  }
  delete (bankState.weights[bankName] ?? {})[text];
  persist();
  render();
}

function addTerms(bankName, raw) {
  const parts = String(raw ?? '')
    .split(/[,
]/g)
    .map(normalizeTerm)
    .filter(Boolean);
  if (!parts.length) return;

  const existing = new Set(editorEntries(bankName).map(entry => entry.text.toLowerCase()));
  const additions = parts
    .filter(term => !existing.has(term.toLowerCase()))
    .map(term => ({ text: term, tags: inferTags(bankName, term), weight: 1, custom: true }));

  if (!additions.length) {
    showToast('No new terms added');
    return;
  }

  bankState.custom[bankName] = [...additions, ...(bankState.custom[bankName] ?? [])];
  persist();
  render();
  showToast(`Added ${additions.length} term${additions.length === 1 ? '' : 's'}`);
}

function resetBank(bankName) {
  bankState.custom[bankName] = [];
  bankState.disabled[bankName] = [];
  bankState.weights[bankName] = {};
  persist();
  render();
  showToast(`${BANK_LABELS[bankName]} reset`);
}

function resetAllBanks() {
  bankState = sanitizeBankState(DEFAULT_BANK_STATE);
  persist();
  render();
  showToast('All banks reset');
}

function importBanks(raw) {
  const parsed = safeJsonParse(raw, null);
  if (!parsed) {
    showToast('Import failed: invalid JSON');
    return;
  }
  bankState = sanitizeBankState(parsed.bankState ?? parsed);
  importBuffer = '';
  persist();
  render();
  showToast('Bank state imported');
}

function cueLabel(key) {
  return BANK_LABELS[key] ?? key.replace(/([A-Z])/g, ' $1').toLowerCase();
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
  const visibleKeys = BANK_ORDER.filter(key => current?.cuesByKey?.[key]);
  return visibleKeys.map(key => `
    <div class="cue-row ${key === 'lyricGrammar' || key === 'socialFunction' ? 'lyric-only-row' : ''}">
      <small>${escapeHtml(cueLabel(key))}${key === 'lyricGrammar' || key === 'socialFunction' ? ' · lyric request only' : ''}</small>
      <span>${escapeHtml(current.cuesByKey[key])}</span>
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

function bankStats(bankName) {
  const total = editorEntries(bankName).length;
  const custom = bankState.custom[bankName]?.length ?? 0;
  const muted = bankState.disabled[bankName]?.length ?? 0;
  const boosted = Object.values(bankState.weights[bankName] ?? {}).filter(value => Number(value) >= 2.5).length;
  return { total, custom, muted, boosted };
}

function renderChips(bankName) {
  return editorEntries(bankName).map(entry => {
    const weight = Number(entry.weight ?? 1);
    const boosted = weight >= 2.5 && !entry.muted;
    const classes = ['term-chip', entry.custom ? 'custom' : 'default', entry.muted ? 'muted' : '', boosted ? 'boosted' : ''].filter(Boolean).join(' ');
    const title = entry.muted ? 'Muted: tap to restore' : boosted ? 'Boosted: tap to mute' : 'Normal: tap to boost';
    return `
      <span class="chip-wrap">
        <button type="button" class="${classes}" data-chip-bank="${bankName}" data-chip-term="${escapeHtml(entry.text)}" title="${title}">
          ${escapeHtml(entry.text)}${boosted ? ' ×3' : ''}${entry.muted ? ' · muted' : ''}
        </button>
        <button type="button" class="chip-remove" data-remove-bank="${bankName}" data-remove-term="${escapeHtml(entry.text)}" aria-label="Remove ${escapeHtml(entry.text)}">×</button>
      </span>
    `;
  }).join('');
}

function renderBankPanel(bankName, index) {
  const stats = bankStats(bankName);
  const open = bankName === 'genreSubstrate';
  return `
    <details class="bank-card" ${open ? 'open' : ''}>
      <summary>
        <span>${escapeHtml(BANK_LABELS[bankName] ?? bankName)}</span>
        <small>${stats.total} terms · ${stats.custom} custom · ${stats.boosted} boosted · ${stats.muted} muted</small>
      </summary>
      <div class="bank-tools">
        <textarea data-bank-input="${bankName}" rows="3" placeholder="Add comma-separated terms to ${escapeHtml(BANK_LABELS[bankName] ?? bankName)}..."></textarea>
        <div class="bank-actions">
          <button type="button" data-add-bank="${bankName}">Add terms</button>
          <button type="button" data-reset-bank="${bankName}">Reset this bank</button>
        </div>
        <p class="bank-help">Tap a tag: normal → boosted ×3 → muted → normal. Use × to remove custom tags or hide default tags.</p>
      </div>
      <div class="chip-cloud">${renderChips(bankName)}</div>
    </details>
  `;
}

function renderBankEditor() {
  const customTotal = Object.values(bankState.custom).reduce((sum, list) => sum + (list?.length ?? 0), 0);
  const mutedTotal = Object.values(bankState.disabled).reduce((sum, list) => sum + (list?.length ?? 0), 0);
  return `
    <section class="panel bank-editor" aria-label="Bank editor">
      <div class="section-title">
        <h2>Bank Editor</h2>
        <small>${customTotal} custom · ${mutedTotal} muted</small>
      </div>
      <p class="editor-note">Mobile-editable word banks. Custom terms save locally on this device. Genre has the biggest gravity, so it stays open by default.</p>
      <div class="bank-list">${BANK_ORDER.map(renderBankPanel).join('')}</div>
      <details class="backup-card">
        <summary><span>Backup / import custom bank state</span><small>localStorage JSON</small></summary>
        <div class="bank-actions backup-actions">
          <button type="button" id="copyBankJsonButton">Copy bank JSON</button>
          <button type="button" id="resetAllBanksButton">Reset all banks</button>
        </div>
        <textarea id="importBankTextarea" rows="5" placeholder="Paste exported bank JSON here..."></textarea>
        <button type="button" id="importBankJsonButton">Import pasted JSON</button>
      </details>
    </section>
  `;
}

function render() {
  const lockSummary = Object.values(locks).filter(Boolean).length;
  const cueCount = current?.styleCues?.length ?? current?.styleBlock?.split(',').filter(Boolean).length ?? 0;
  const styleLength = current?.styleBlock?.length ?? 0;
  const styleWarning = styleLength > settings.maxChars ? 'over-limit' : styleLength > settings.maxChars - 80 ? 'near-limit' : '';

  app.innerHTML = `
    <header class="hero">
      <div>
        <p class="eyebrow">Seedable prompt mutation engine · V2</p>
        <h1>Signal Jumbler</h1>
        <p class="hero-copy">Generate compact, concrete, musically usable AI-music style blocks. The style output is capped at ${settings.maxChars} characters and contains no lyric-only instructions.</p>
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
      <div class="output-header"><span>Style / Prompt Block</span><small class="char-count ${styleWarning}">${styleLength}/${settings.maxChars} · ${cueCount} cues</small></div>
      <p class="style-output">${escapeHtml(current?.styleBlock ?? '')}</p>
    </section>

    <section class="panel lyric-panel" aria-label="Lyric request">
      <div class="output-header"><span>Lyric Request</span><small>separate from style</small></div>
      <p>${escapeHtml(current?.lyricRequest ?? '')}</p>
    </section>

    <section class="panel seed-panel" aria-label="Seed controls">
      <label>
        <span>Seed</span>
        <input id="seedInput" value="${escapeHtml(seedInput)}" spellcheck="false" />
      </label>
      <button type="button" id="rebuildSeedButton">Rebuild Seed</button>
      <p>Seed reproduction uses the current local bank state. History keeps exact saved outputs.</p>
    </section>

    <section class="controls-grid" aria-label="Sliders">
      ${renderSlider('chaos', 'Chaos', 'clean', 'feral', 'Adds extra strangeness, foley pressure, anti-patterns, and controlled contradictions.')}
      ${renderSlider('coherence', 'Coherence', 'hybrid', 'focused', 'Higher values hug one spine; lower values invite wider genre collision.')}
    </section>

    <section class="panel locks-panel" aria-label="Lock toggles">
      <div class="section-title"><h2>Locks</h2><small>${lockSummary ? `${lockSummary} active` : 'tap to preserve categories'}</small></div>
      <div class="lock-grid">${renderLocks()}</div>
    </section>

    <section class="panel anatomy-panel" aria-label="Current cue anatomy">
      <div class="section-title"><h2>Cue Anatomy</h2><small>lyric rows do not enter style</small></div>
      <div class="cue-list">${renderCueRows()}</div>
    </section>

    ${renderBankEditor()}

    <section class="panel history-panel" aria-label="History">
      <div class="section-title"><h2>Last 25</h2><small>${history.length} saved locally</small></div>
      <div class="history-list">${renderHistory()}</div>
    </section>

    ${toast ? `<div class="toast" role="status">${escapeHtml(toast)}</div>` : ''}
  `;

  wireEvents();
}

function wireEvents() {
  app.querySelector('#randomizeButton')?.addEventListener('click', randomize);
  app.querySelector('#copyStyleButton')?.addEventListener('click', async () => {
    await copyText(current?.styleBlock ?? '');
    showToast('Style block copied');
  });
  app.querySelector('#copyLyricButton')?.addEventListener('click', async () => {
    await copyText(current?.lyricRequest ?? '');
    showToast('Lyric request copied');
  });
  app.querySelector('#seedInput')?.addEventListener('input', event => {
    seedInput = event.target.value;
  });
  app.querySelector('#rebuildSeedButton')?.addEventListener('click', rebuildSeed);
  app.querySelectorAll('[data-setting]').forEach(input => {
    input.addEventListener('input', event => updateSetting(event.target.dataset.setting, event.target.value));
  });
  app.querySelectorAll('[data-lock]').forEach(button => {
    button.addEventListener('click', event => toggleLock(event.currentTarget.dataset.lock));
  });
  app.querySelectorAll('[data-history-index]').forEach(button => {
    button.addEventListener('click', event => loadHistoryItem(Number(event.currentTarget.dataset.historyIndex)));
  });
  app.querySelectorAll('[data-chip-bank]').forEach(button => {
    button.addEventListener('click', event => setTermState(event.currentTarget.dataset.chipBank, event.currentTarget.dataset.chipTerm));
  });
  app.querySelectorAll('[data-remove-bank]').forEach(button => {
    button.addEventListener('click', event => {
      event.stopPropagation();
      removeTerm(event.currentTarget.dataset.removeBank, event.currentTarget.dataset.removeTerm);
    });
  });
  app.querySelectorAll('[data-add-bank]').forEach(button => {
    button.addEventListener('click', event => {
      const bankName = event.currentTarget.dataset.addBank;
      const input = app.querySelector(`[data-bank-input="${bankName}"]`);
      addTerms(bankName, input?.value ?? '');
    });
  });
  app.querySelectorAll('[data-reset-bank]').forEach(button => {
    button.addEventListener('click', event => resetBank(event.currentTarget.dataset.resetBank));
  });
  app.querySelector('#copyBankJsonButton')?.addEventListener('click', async () => {
    await copyText(JSON.stringify({ version: 2, bankState }, null, 2));
    showToast('Bank JSON copied');
  });
  app.querySelector('#resetAllBanksButton')?.addEventListener('click', resetAllBanks);
  app.querySelector('#importBankTextarea')?.addEventListener('input', event => {
    importBuffer = event.target.value;
  });
  app.querySelector('#importBankJsonButton')?.addEventListener('click', () => importBanks(importBuffer || app.querySelector('#importBankTextarea')?.value));
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

if (!current) randomize();
else render();
