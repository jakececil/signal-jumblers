import { useEffect, useMemo, useState } from 'react';
import { GROUPS, generateSignal, makeSeed, trimHistory } from './generator.js';
import './styles.css';

const HISTORY_KEY = 'signal-jumbler-history-v1';
const SETTINGS_KEY = 'signal-jumbler-settings-v1';
const LOCKS_KEY = 'signal-jumbler-locks-v1';

const DEFAULT_SETTINGS = { chaos: 62, coherence: 58 };
const DEFAULT_LOCKS = GROUPS.reduce((acc, group) => ({ ...acc, [group.id]: false }), {});

function safeJsonParse(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function loadHistory() {
  if (typeof localStorage === 'undefined') return [];
  const value = safeJsonParse(localStorage.getItem(HISTORY_KEY), []);
  return Array.isArray(value) ? value : [];
}

function loadSettings() {
  if (typeof localStorage === 'undefined') return DEFAULT_SETTINGS;
  return { ...DEFAULT_SETTINGS, ...safeJsonParse(localStorage.getItem(SETTINGS_KEY), DEFAULT_SETTINGS) };
}

function loadLocks() {
  if (typeof localStorage === 'undefined') return DEFAULT_LOCKS;
  return { ...DEFAULT_LOCKS, ...safeJsonParse(localStorage.getItem(LOCKS_KEY), DEFAULT_LOCKS) };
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

function Slider({ label, value, onChange, help, lowLabel, highLabel }) {
  return (
    <label className="slider-card">
      <span className="slider-topline">
        <span>{label}</span>
        <strong>{value}</strong>
      </span>
      <input
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={event => onChange(Number(event.target.value))}
      />
      <span className="slider-scale"><small>{lowLabel}</small><small>{highLabel}</small></span>
      <em>{help}</em>
    </label>
  );
}

function LockToggle({ group, active, onToggle, current }) {
  const lockedCount = group.keys.filter(key => current?.cuesByKey?.[key]).length;
  return (
    <button
      type="button"
      className={`lock-pill ${active ? 'locked' : ''}`}
      onClick={onToggle}
      aria-pressed={active}
    >
      <span className="lock-icon">{active ? '🔒' : '🔓'}</span>
      <span>{group.label}</span>
      {lockedCount > 0 && <small>{lockedCount}</small>}
    </button>
  );
}

function HistoryItem({ item, onLoad }) {
  const date = new Date(item.createdAt);
  const label = Number.isNaN(date.getTime()) ? 'Saved' : date.toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  return (
    <button className="history-item" type="button" onClick={() => onLoad(item)}>
      <span className="history-meta">
        <strong>{item.seed}</strong>
        <small>{label} · chaos {item.settings?.chaos ?? '—'} · coherence {item.settings?.coherence ?? '—'}</small>
      </span>
      <span className="history-text">{item.styleBlock}</span>
    </button>
  );
}

export default function App() {
  const [history, setHistory] = useState(loadHistory);
  const [settings, setSettings] = useState(loadSettings);
  const [locks, setLocks] = useState(loadLocks);
  const [current, setCurrent] = useState(() => loadHistory()[0] ?? null);
  const [seedInput, setSeedInput] = useState(() => loadHistory()[0]?.seed ?? '');
  const [toast, setToast] = useState('');

  const lockSummary = useMemo(() => Object.values(locks).filter(Boolean).length, [locks]);

  useEffect(() => {
    if (!current) {
      const generation = generateSignal({ seed: makeSeed(), settings, previousGeneration: null, locks, enforceFreshness: false });
      setCurrent(generation);
      setSeedInput(generation.seed);
      setHistory([generation]);
    }
    // only on first mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(LOCKS_KEY, JSON.stringify(locks));
  }, [locks]);

  function saveGeneration(generation) {
    setCurrent(generation);
    setSeedInput(generation.seed);
    setHistory(prev => trimHistory(prev, generation));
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

  function replaySeed() {
    const seed = seedInput.trim() || makeSeed();
    const generation = generateSignal({
      seed,
      settings,
      previousGeneration: null,
      locks: DEFAULT_LOCKS,
      enforceFreshness: false
    });
    saveGeneration(generation);
    setToast('Seed rebuilt with current sliders');
  }

  function loadHistoryItem(item) {
    setCurrent(item);
    setSeedInput(item.seed);
    if (item.settings) setSettings({ ...DEFAULT_SETTINGS, ...item.settings });
    setToast('Loaded from history');
  }

  async function handleCopy(kind) {
    const text = kind === 'lyrics' ? current?.lyricRequest : current?.styleBlock;
    if (!text) return;
    await copyText(text);
    setToast(kind === 'lyrics' ? 'Lyric request copied' : 'Style block copied');
  }

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(''), 1400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  return (
    <main className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Seedable prompt mutation engine</p>
          <h1>Signal Jumbler</h1>
          <p className="hero-copy">Generate concrete, strange, musically usable AI-music style blocks without falling into normal genre mush.</p>
        </div>
        <div className="sigil" aria-hidden="true">∿</div>
      </header>

      <section className="panel action-panel" aria-label="Main controls">
        <button className="randomize-button" type="button" onClick={randomize}>Randomize</button>
        <div className="copy-grid">
          <button type="button" onClick={() => handleCopy('style')}>Copy Style Block</button>
          <button type="button" onClick={() => handleCopy('lyrics')}>Copy Lyric Request</button>
        </div>
      </section>

      <section className="panel output-panel" aria-label="Generated output">
        <div className="output-header">
          <span>Style / Prompt Block</span>
          <small>{current?.styleBlock?.split(',').length ?? 0} cues</small>
        </div>
        <p className="style-output">{current?.styleBlock}</p>
      </section>

      <section className="panel lyric-panel" aria-label="Lyric request">
        <div className="output-header">
          <span>Lyric Request</span>
          <small>copyable</small>
        </div>
        <p>{current?.lyricRequest}</p>
      </section>

      <section className="panel seed-panel" aria-label="Seed controls">
        <label>
          <span>Seed</span>
          <input value={seedInput} onChange={event => setSeedInput(event.target.value)} spellCheck="false" />
        </label>
        <button type="button" onClick={replaySeed}>Rebuild Seed</button>
        <p>Rebuild uses the typed seed with current sliders and no locks. History restores exact locked generations.</p>
      </section>

      <section className="controls-grid" aria-label="Sliders">
        <Slider
          label="Chaos"
          value={settings.chaos}
          onChange={value => setSettings(prev => ({ ...prev, chaos: value }))}
          lowLabel="clean"
          highLabel="feral"
          help="Adds strange foley, anti-patterns, extra contradictions, and riskier mutation pressure."
        />
        <Slider
          label="Coherence"
          value={settings.coherence}
          onChange={value => setSettings(prev => ({ ...prev, coherence: value }))}
          lowLabel="hybrid"
          highLabel="focused"
          help="Higher values hug the central spine; lower values invite wider genre collision."
        />
      </section>

      <section className="panel locks-panel" aria-label="Lock toggles">
        <div className="section-title">
          <h2>Locks</h2>
          <small>{lockSummary ? `${lockSummary} active` : 'tap to preserve categories'}</small>
        </div>
        <div className="lock-grid">
          {GROUPS.map(group => (
            <LockToggle
              key={group.id}
              group={group}
              active={locks[group.id]}
              current={current}
              onToggle={() => setLocks(prev => ({ ...prev, [group.id]: !prev[group.id] }))}
            />
          ))}
        </div>
      </section>

      <section className="panel anatomy-panel" aria-label="Current cue anatomy">
        <div className="section-title">
          <h2>Cue Anatomy</h2>
          <small>editable via banks.js</small>
        </div>
        <div className="cue-list">
          {Object.entries(current?.cuesByKey ?? {}).map(([key, value]) => (
            <div className="cue-row" key={key}>
              <small>{key.replace(/([A-Z])/g, ' $1').toLowerCase()}</small>
              <span>{value}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="panel history-panel" aria-label="History">
        <div className="section-title">
          <h2>Last 25</h2>
          <small>{history.length} saved locally</small>
        </div>
        <div className="history-list">
          {history.map(item => <HistoryItem key={item.id} item={item} onLoad={loadHistoryItem} />)}
        </div>
      </section>

      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  );
}
