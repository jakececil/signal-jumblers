import { banks } from './data/banks.js';

export const GROUPS = [
  { id: 'rhythm', label: 'Rhythm', keys: ['rhythmEngine', 'tempoBehavior', 'percussionSource', 'bassBehavior'] },
  { id: 'genre', label: 'Genre substrate', keys: ['genreSubstrate'] },
  { id: 'vocals', label: 'Vocals', keys: ['vocalTreatment', 'vocalPersona'] },
  { id: 'texture', label: 'Texture', keys: ['textureFoleySource', 'mixProductionTrick'] },
  { id: 'arrangement', label: 'Arrangement', keys: ['arrangementRupture', 'transitionBehavior', 'hookMechanism'] },
  { id: 'lyric', label: 'Lyric behavior', keys: ['lyricGrammar', 'socialFunction'] },
  { id: 'emotion', label: 'Emotion', keys: ['emotionalContradiction', 'controlledContradictions'] }
];

const RECENT_OVERLAP_LIMIT = 5;

function xmur3(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i += 1) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return function nextHash() {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^= h >>> 16) >>> 0;
  };
}

function mulberry32(a) {
  return function rng() {
    let t = (a += 0x6D2B79F5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function rngFromSeed(seed) {
  const hash = xmur3(String(seed));
  return mulberry32(hash());
}

export function makeSeed() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const now = Date.now().toString(36).toUpperCase();
  let randomPart = '';
  for (let i = 0; i < 5; i += 1) randomPart += alphabet[Math.floor(Math.random() * alphabet.length)];
  return `SJ-${now}-${randomPart}`;
}

function tagsOf(entry) {
  return Array.isArray(entry?.tags) ? entry.tags : [];
}

function textOf(entry) {
  return typeof entry === 'string' ? entry : entry?.text ?? '';
}

function overlapScore(a = [], b = []) {
  if (!a.length || !b.length) return 0;
  const bSet = new Set(b);
  return a.reduce((score, tag) => score + (bSet.has(tag) ? 1 : 0), 0);
}

function weightedPick(entries, rng, options = {}) {
  const {
    preferTags = [],
    avoidTexts = new Set(),
    usedTexts = new Set(),
    coherence = 65,
    chaos = 40,
    forceWild = false
  } = options;

  const weighted = entries
    .filter(entry => textOf(entry))
    .map(entry => {
      const text = textOf(entry);
      const tagScore = overlapScore(tagsOf(entry), preferTags);
      const coherencePush = forceWild ? (100 - coherence) / 100 : coherence / 100;
      const compatibility = tagScore * (0.6 + coherencePush * 2.8);
      const weirdLift = tagsOf(entry).includes('weird') ? chaos / 85 : 0;
      const oddLift = tagsOf(entry).some(tag => ['glitch', 'odd', 'rupture', 'foley', 'mechanical'].includes(tag)) ? chaos / 120 : 0;
      const avoidPenalty = avoidTexts.has(text) ? 0.12 : 1;
      const usedPenalty = usedTexts.has(text) ? 0.02 : 1;
      const wildNoise = forceWild ? rng() * 2.5 : rng() * (1.4 - coherence / 140);
      return { entry, weight: Math.max(0.01, (1 + compatibility + weirdLift + oddLift + wildNoise) * avoidPenalty * usedPenalty) };
    });

  const total = weighted.reduce((sum, item) => sum + item.weight, 0);
  let roll = rng() * total;
  for (const item of weighted) {
    roll -= item.weight;
    if (roll <= 0) return item.entry;
  }
  return weighted[weighted.length - 1]?.entry ?? entries[0];
}

function pickMany(bankName, count, rng, options) {
  const entries = banks[bankName] ?? [];
  const picks = [];
  const usedTexts = options.usedTexts ?? new Set();
  for (let i = 0; i < count; i += 1) {
    const picked = weightedPick(entries, rng, { ...options, usedTexts });
    if (!picked) continue;
    const text = textOf(picked);
    usedTexts.add(text);
    picks.push(picked);
  }
  return picks;
}

function entryToCue(entry, prefix) {
  const text = textOf(entry);
  return prefix ? `${prefix}: ${text}` : text;
}

function addCue(cuesByKey, key, entry, prefix) {
  cuesByKey[key] = entryToCue(entry, prefix);
}

function groupIsLocked(groupId, locks) {
  return Boolean(locks?.[groupId]);
}

function restoreLockedGroups(cuesByKey, previous, locks) {
  GROUPS.forEach(group => {
    if (!groupIsLocked(group.id, locks)) return;
    group.keys.forEach(key => {
      const prevValue = previous?.cuesByKey?.[key];
      if (prevValue) cuesByKey[key] = prevValue;
    });
  });
}

function generateCore(seed, settings, previousGeneration, locks = {}) {
  const rng = rngFromSeed(`${seed}|${settings.chaos}|${settings.coherence}`);
  const chaos = Number(settings.chaos ?? 40);
  const coherence = Number(settings.coherence ?? 65);
  const usedTexts = new Set();
  const previousCueValues = Object.values(previousGeneration?.cuesByKey ?? {});
  const avoidTexts = new Set();
  previousCueValues.forEach(value => {
    if (!value) return;
    avoidTexts.add(value);
    avoidTexts.add(String(value).replace(/^[^:]+:\s*/, ''));
  });
  const cuesByKey = {};

  const central = weightedPick(banks.genreSubstrate, rng, {
    coherence,
    chaos,
    usedTexts,
    avoidTexts,
    forceWild: coherence < 35
  });
  const centralTags = tagsOf(central);

  if (!groupIsLocked('genre', locks)) {
    addCue(cuesByKey, 'genreSubstrate', central, 'central spine');
    usedTexts.add(textOf(central));

    const extraSubstrateCount = coherence < 25 ? 2 : coherence < 58 ? 1 : chaos > 85 ? 1 : 0;
    if (extraSubstrateCount) {
      const extras = pickMany('genreSubstrate', extraSubstrateCount, rng, {
        preferTags: centralTags,
        avoidTexts,
        usedTexts,
        coherence: Math.max(0, coherence - 30),
        chaos,
        forceWild: true
      }).map(entry => textOf(entry));
      cuesByKey.genreSubstrate += ` mutated with ${extras.join(' + ')}`;
    }
  }

  const baseOptions = { preferTags: centralTags, avoidTexts, usedTexts, coherence, chaos };

  if (!groupIsLocked('rhythm', locks)) {
    addCue(cuesByKey, 'rhythmEngine', weightedPick(banks.rhythmEngine, rng, baseOptions), 'rhythm');
    addCue(cuesByKey, 'tempoBehavior', weightedPick(banks.tempoBehavior, rng, baseOptions), 'tempo behavior');
    addCue(cuesByKey, 'percussionSource', weightedPick(banks.percussionSource, rng, baseOptions), 'percussion source');
    addCue(cuesByKey, 'bassBehavior', weightedPick(banks.bassBehavior, rng, baseOptions), 'bass behavior');
  }

  if (!groupIsLocked('vocals', locks)) {
    addCue(cuesByKey, 'vocalTreatment', weightedPick(banks.vocalTreatment, rng, baseOptions), 'vocal treatment');
    addCue(cuesByKey, 'vocalPersona', weightedPick(banks.vocalPersona, rng, baseOptions), 'vocal persona');
  }

  if (!groupIsLocked('texture', locks)) {
    const textureCount = chaos > 68 ? 2 : 1;
    const textures = pickMany('textureFoleySource', textureCount, rng, baseOptions).map(entry => textOf(entry));
    cuesByKey.textureFoleySource = `texture/foley: ${textures.join(' + ')}`;
    addCue(cuesByKey, 'mixProductionTrick', weightedPick(banks.mixProductionTrick, rng, baseOptions), 'mix trick');
  }

  if (!groupIsLocked('arrangement', locks)) {
    addCue(cuesByKey, 'arrangementRupture', weightedPick(banks.arrangementRupture, rng, baseOptions), 'arrangement rupture');
    addCue(cuesByKey, 'transitionBehavior', weightedPick(banks.transitionBehavior, rng, baseOptions), 'transition');
    addCue(cuesByKey, 'hookMechanism', weightedPick(banks.hookMechanism, rng, baseOptions), 'hook mechanism');
  }

  if (!groupIsLocked('lyric', locks)) {
    addCue(cuesByKey, 'lyricGrammar', weightedPick(banks.lyricGrammar, rng, baseOptions), 'lyric grammar');
    addCue(cuesByKey, 'socialFunction', weightedPick(banks.socialFunction, rng, baseOptions), 'lyric/social function');
  }

  if (!groupIsLocked('emotion', locks)) {
    addCue(cuesByKey, 'emotionalContradiction', weightedPick(banks.emotionalContradiction, rng, baseOptions), 'emotional contradiction');
    const contradictionCount = chaos > 85 ? 3 : chaos > 48 ? 2 : 1;
    const contradictions = pickMany('controlledContradictions', contradictionCount, rng, {
      ...baseOptions,
      forceWild: chaos > 70 || coherence < 45
    }).map(entry => textOf(entry));
    cuesByKey.controlledContradictions = `controlled contradiction: ${contradictions.join(' + ')}`;
  }

  restoreLockedGroups(cuesByKey, previousGeneration, locks);

  const antiPatternChance = chaos > 75 ? 0.9 : chaos > 45 ? 0.55 : 0.25;
  if (rng() < antiPatternChance) {
    cuesByKey.forbiddenCliche = entryToCue(weightedPick(banks.forbiddenCliche, rng, { chaos, coherence, usedTexts, avoidTexts }), 'anti-pattern');
  }

  const orderedKeys = [
    'genreSubstrate',
    'rhythmEngine',
    'tempoBehavior',
    'percussionSource',
    'bassBehavior',
    'harmonicFlavor',
    'melodicObject',
    'vocalTreatment',
    'vocalPersona',
    'arrangementRupture',
    'transitionBehavior',
    'mixProductionTrick',
    'textureFoleySource',
    'hookMechanism',
    'lyricGrammar',
    'socialFunction',
    'emotionalContradiction',
    'controlledContradictions',
    'forbiddenCliche'
  ];

  // Harmony and melody are not lock groups, but they are core musical glue. Keep them near the center.
  if (!cuesByKey.harmonicFlavor) addCue(cuesByKey, 'harmonicFlavor', weightedPick(banks.harmonicFlavor, rng, baseOptions), 'harmonic flavor');
  if (!cuesByKey.melodicObject) addCue(cuesByKey, 'melodicObject', weightedPick(banks.melodicObject, rng, baseOptions), 'melodic object');

  const styleCues = orderedKeys.map(key => cuesByKey[key]).filter(Boolean);
  const styleBlock = styleCues.join(', ');
  const lyricRequest = buildLyricRequest(styleBlock, cuesByKey);

  return {
    id: `${seed}-${Math.floor(rng() * 1e8).toString(36)}`,
    seed,
    createdAt: new Date().toISOString(),
    settings: { chaos, coherence },
    locks: { ...locks },
    cuesByKey,
    styleBlock,
    lyricRequest
  };
}

function countOverlap(a, b) {
  if (!a || !b) return 0;
  const one = new Set(a.styleBlock.split(',').map(s => s.trim()));
  return b.styleBlock.split(',').map(s => s.trim()).filter(cue => one.has(cue)).length;
}

export function generateSignal({ seed = makeSeed(), settings, previousGeneration, locks = {}, enforceFreshness = true }) {
  let finalSeed = seed;
  let generation = generateCore(finalSeed, settings, previousGeneration, locks);

  if (enforceFreshness && previousGeneration) {
    for (let attempt = 1; attempt <= 7 && countOverlap(generation, previousGeneration) > RECENT_OVERLAP_LIMIT; attempt += 1) {
      finalSeed = `${seed}-R${attempt}`;
      generation = generateCore(finalSeed, settings, previousGeneration, locks);
    }
  }

  return generation;
}

function buildLyricRequest(styleBlock, cuesByKey) {
  const grammar = cuesByKey.lyricGrammar?.replace(/^lyric grammar: /, '') ?? 'concrete lyric behavior implied by the style block';
  const social = cuesByKey.socialFunction?.replace(/^lyric\/social function: /, '') ?? 'a clear implied use-case';
  const emotion = cuesByKey.emotionalContradiction?.replace(/^emotional contradiction: /, '') ?? 'one vivid emotional contradiction';

  return `Write complete song lyrics for this style block: ${styleBlock}. Match the rhythm, vocal treatment, hook behavior, lyric grammar, social function, and emotional contradiction. Use ${grammar}; let the song feel like ${social}; preserve the tension of ${emotion}. Do not add extra lore, named places, plot themes, characters, or worldbuilding nouns unless they are directly implied by the style block. Keep the language singable, concrete, and structurally aware.`;
}

export function trimHistory(history, nextGeneration) {
  const combined = [nextGeneration, ...history.filter(item => item.id !== nextGeneration.id)];
  return combined.slice(0, 25);
}
