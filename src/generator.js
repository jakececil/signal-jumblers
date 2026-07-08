import { banks as defaultBanks } from './data/banks.js';

export const MAX_STYLE_CHARS = 1000;

export const BANK_LABELS = {
  genreSubstrate: 'Genre substrate',
  rhythmEngine: 'Rhythm engine',
  tempoBehavior: 'Tempo behavior',
  percussionSource: 'Percussion source',
  bassBehavior: 'Bass behavior',
  harmonicFlavor: 'Harmonic flavor',
  melodicObject: 'Melodic object',
  vocalTreatment: 'Vocal treatment',
  vocalPersona: 'Vocal persona',
  arrangementRupture: 'Arrangement rupture',
  transitionBehavior: 'Transition behavior',
  mixProductionTrick: 'Mix / production trick',
  textureFoleySource: 'Texture / foley source',
  hookMechanism: 'Hook mechanism',
  lyricGrammar: 'Lyric grammar',
  socialFunction: 'Social function',
  emotionalContradiction: 'Emotional contradiction',
  controlledContradictions: 'Controlled contradiction',
  forbiddenCliche: 'Forbidden cliché / anti-pattern'
};

export const GROUPS = [
  { id: 'rhythm', label: 'Rhythm', keys: ['rhythmEngine', 'tempoBehavior', 'percussionSource', 'bassBehavior'] },
  { id: 'genre', label: 'Genre substrate', keys: ['genreSubstrate'] },
  { id: 'vocals', label: 'Vocals', keys: ['vocalTreatment', 'vocalPersona'] },
  { id: 'texture', label: 'Texture', keys: ['textureFoleySource', 'mixProductionTrick'] },
  { id: 'arrangement', label: 'Arrangement', keys: ['arrangementRupture', 'transitionBehavior', 'hookMechanism'] },
  { id: 'lyric', label: 'Lyric behavior', keys: ['lyricGrammar', 'socialFunction'] },
  { id: 'emotion', label: 'Emotion', keys: ['emotionalContradiction', 'controlledContradictions'] }
];

export const BANK_ORDER = [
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

const STYLE_KEYS = [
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
  'emotionalContradiction',
  'controlledContradictions',
  'forbiddenCliche'
];

const RECENT_OVERLAP_LIMIT = 4;
const LYRIC_WORD_RE = /\b(lyric|lyrics|rhyme|rhymes|verse|chorus|stanza|words|wordplay|narrator|narrative|character|plot|lore|line|lines|syllable|syllables|consonant|consonants|refrain|title phrase|word|meaning|meaningful|lie|lies|truth|confession|confessional)\b/i;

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

export function textOf(entry) {
  return typeof entry === 'string' ? entry : entry?.text ?? '';
}

export function tagsOf(entry) {
  return Array.isArray(entry?.tags) ? entry.tags : [];
}

function weightOf(entry) {
  const value = Number(entry?.weight ?? 1);
  return Number.isFinite(value) ? Math.max(0, value) : 1;
}

function normalizeText(value = '') {
  return String(value).trim().replace(/\s+/g, ' ');
}

function overlapScore(a = [], b = []) {
  if (!a.length || !b.length) return 0;
  const bSet = new Set(b);
  return a.reduce((score, tag) => score + (bSet.has(tag) ? 1 : 0), 0);
}

function weightedPick(entries = [], rng, options = {}) {
  const {
    preferTags = [],
    avoidTexts = new Set(),
    usedTexts = new Set(),
    coherence = 65,
    chaos = 40,
    forceWild = false,
    styleSafeOnly = false
  } = options;

  let candidates = entries
    .filter(entry => normalizeText(textOf(entry)))
    .filter(entry => weightOf(entry) > 0)
    .filter(entry => !styleSafeOnly || !LYRIC_WORD_RE.test(textOf(entry)));

  const unusedCandidates = candidates.filter(entry => !usedTexts.has(normalizeText(textOf(entry))));
  if (unusedCandidates.length) candidates = unusedCandidates;

  const weighted = candidates
    .map(entry => {
      const text = normalizeText(textOf(entry));
      const tagScore = overlapScore(tagsOf(entry), preferTags);
      const coherencePush = forceWild ? (100 - coherence) / 100 : coherence / 100;
      const compatibility = tagScore * (0.55 + coherencePush * 2.9);
      const entryTags = tagsOf(entry);
      const weirdLift = entryTags.some(tag => ['weird', 'uncanny', 'glitch', 'internet', 'bio'].includes(tag)) ? chaos / 80 : 0;
      const oddLift = entryTags.some(tag => ['odd', 'rupture', 'foley', 'mechanical', 'extreme', 'toy'].includes(tag)) ? chaos / 110 : 0;
      const avoidPenalty = avoidTexts.has(text) ? 0.08 : 1;
      const usedPenalty = usedTexts.has(text) ? 0.02 : 1;
      const wildNoise = forceWild ? rng() * 3 : rng() * Math.max(0.15, 1.4 - coherence / 130);
      return { entry, weight: Math.max(0.001, weightOf(entry) * (1 + compatibility + weirdLift + oddLift + wildNoise) * avoidPenalty * usedPenalty) };
    });

  if (!weighted.length) return entries.find(entry => normalizeText(textOf(entry))) ?? null;
  const total = weighted.reduce((sum, item) => sum + item.weight, 0);
  let roll = rng() * total;
  for (const item of weighted) {
    roll -= item.weight;
    if (roll <= 0) return item.entry;
  }
  return weighted[weighted.length - 1]?.entry ?? null;
}

function pickMany(bankName, count, rng, options, activeBanks) {
  const entries = activeBanks[bankName] ?? [];
  const picks = [];
  const usedTexts = options.usedTexts ?? new Set();
  for (let i = 0; i < count; i += 1) {
    const picked = weightedPick(entries, rng, { ...options, usedTexts });
    if (!picked) continue;
    const text = normalizeText(textOf(picked));
    usedTexts.add(text);
    picks.push(picked);
  }
  return picks;
}

function addCue(cuesByKey, key, entry) {
  const text = normalizeText(textOf(entry));
  if (text) cuesByKey[key] = text;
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

function cueListWithLimit(cuesByKey, limit = MAX_STYLE_CHARS) {
  const final = [];
  for (const key of STYLE_KEYS) {
    const cue = normalizeText(cuesByKey[key]);
    if (!cue) continue;
    const next = [...final, cue].join(', ');
    if (next.length <= limit) final.push(cue);
  }
  return final;
}

function countOverlap(a, b) {
  if (!a || !b) return 0;
  const one = new Set(a.styleBlock.split(',').map(s => s.trim()));
  return b.styleBlock.split(',').map(s => s.trim()).filter(cue => one.has(cue)).length;
}

function genreTagsFromPrevious(previous, activeBanks) {
  const prev = normalizeText(previous?.cuesByKey?.genreSubstrate ?? '').toLowerCase();
  if (!prev) return [];
  const found = (activeBanks.genreSubstrate ?? []).find(entry => prev.includes(normalizeText(textOf(entry)).toLowerCase()));
  return tagsOf(found);
}

function generateCore(seed, settings, previousGeneration, locks = {}, activeBanks = defaultBanks) {
  const chaos = Number(settings.chaos ?? 40);
  const coherence = Number(settings.coherence ?? 65);
  const maxChars = Number(settings.maxChars ?? MAX_STYLE_CHARS);
  const rng = rngFromSeed(`${seed}|${chaos}|${coherence}|${maxChars}`);
  const usedTexts = new Set();
  const previousCueValues = Object.values(previousGeneration?.cuesByKey ?? {});
  const avoidTexts = new Set();
  previousCueValues.forEach(value => {
    const cue = normalizeText(value);
    if (!cue) return;
    avoidTexts.add(cue);
    cue.split(' + ').forEach(part => avoidTexts.add(normalizeText(part)));
  });

  const cuesByKey = {};
  const central = weightedPick(activeBanks.genreSubstrate, rng, {
    coherence,
    chaos,
    usedTexts,
    avoidTexts,
    forceWild: coherence < 35
  });
  let centralTags = tagsOf(central);

  if (!groupIsLocked('genre', locks)) {
    addCue(cuesByKey, 'genreSubstrate', central);
    usedTexts.add(textOf(central));

    const extraSubstrateCount = coherence < 22 ? 2 : coherence < 58 ? 1 : chaos > 88 ? 1 : 0;
    if (extraSubstrateCount) {
      const extras = pickMany('genreSubstrate', extraSubstrateCount, rng, {
        preferTags: centralTags,
        avoidTexts,
        usedTexts,
        coherence: Math.max(0, coherence - 35),
        chaos,
        forceWild: true
      }, activeBanks).map(entry => textOf(entry));
      if (extras.length) cuesByKey.genreSubstrate = `${cuesByKey.genreSubstrate} x ${extras.join(' x ')}`;
    }
  } else {
    centralTags = genreTagsFromPrevious(previousGeneration, activeBanks);
  }

  const baseOptions = { preferTags: centralTags, avoidTexts, usedTexts, coherence, chaos };
  const styleOptions = { ...baseOptions, styleSafeOnly: true };

  if (!groupIsLocked('rhythm', locks)) {
    addCue(cuesByKey, 'rhythmEngine', weightedPick(activeBanks.rhythmEngine, rng, styleOptions));
    addCue(cuesByKey, 'tempoBehavior', weightedPick(activeBanks.tempoBehavior, rng, styleOptions));
    addCue(cuesByKey, 'percussionSource', weightedPick(activeBanks.percussionSource, rng, styleOptions));
    addCue(cuesByKey, 'bassBehavior', weightedPick(activeBanks.bassBehavior, rng, styleOptions));
  }

  if (!groupIsLocked('vocals', locks)) {
    addCue(cuesByKey, 'vocalTreatment', weightedPick(activeBanks.vocalTreatment, rng, styleOptions));
    addCue(cuesByKey, 'vocalPersona', weightedPick(activeBanks.vocalPersona, rng, styleOptions));
  }

  if (!groupIsLocked('texture', locks)) {
    const textureCount = chaos > 72 ? 2 : 1;
    const textures = pickMany('textureFoleySource', textureCount, rng, styleOptions, activeBanks).map(entry => textOf(entry));
    if (textures.length) cuesByKey.textureFoleySource = textures.join(' + ');
    addCue(cuesByKey, 'mixProductionTrick', weightedPick(activeBanks.mixProductionTrick, rng, styleOptions));
  }

  if (!groupIsLocked('arrangement', locks)) {
    addCue(cuesByKey, 'arrangementRupture', weightedPick(activeBanks.arrangementRupture, rng, styleOptions));
    addCue(cuesByKey, 'transitionBehavior', weightedPick(activeBanks.transitionBehavior, rng, styleOptions));
    addCue(cuesByKey, 'hookMechanism', weightedPick(activeBanks.hookMechanism, rng, styleOptions));
  }

  if (!groupIsLocked('lyric', locks)) {
    addCue(cuesByKey, 'lyricGrammar', weightedPick(activeBanks.lyricGrammar, rng, baseOptions));
    addCue(cuesByKey, 'socialFunction', weightedPick(activeBanks.socialFunction, rng, baseOptions));
  }

  if (!groupIsLocked('emotion', locks)) {
    addCue(cuesByKey, 'emotionalContradiction', weightedPick(activeBanks.emotionalContradiction, rng, styleOptions));
    const contradictionCount = chaos > 88 ? 2 : 1;
    const contradictions = pickMany('controlledContradictions', contradictionCount, rng, {
      ...styleOptions,
      forceWild: chaos > 70 || coherence < 45
    }, activeBanks).map(entry => textOf(entry));
    if (contradictions.length) cuesByKey.controlledContradictions = contradictions.join(' + ');
  }

  // Harmony and melody act as musical glue, so they stay outside the lock groups.
  addCue(cuesByKey, 'harmonicFlavor', weightedPick(activeBanks.harmonicFlavor, rng, styleOptions));
  addCue(cuesByKey, 'melodicObject', weightedPick(activeBanks.melodicObject, rng, styleOptions));

  restoreLockedGroups(cuesByKey, previousGeneration, locks);

  const antiPatternChance = chaos > 80 ? 0.72 : chaos > 45 ? 0.38 : 0.14;
  if (rng() < antiPatternChance) {
    addCue(cuesByKey, 'forbiddenCliche', weightedPick(activeBanks.forbiddenCliche, rng, {
      chaos,
      coherence,
      usedTexts,
      avoidTexts,
      styleSafeOnly: true
    }));
  }

  const styleCues = cueListWithLimit(cuesByKey, maxChars);
  const styleBlock = styleCues.join(', ');
  const lyricRequest = buildLyricRequest(styleBlock, cuesByKey);

  return {
    id: `${seed}-${Math.floor(rng() * 1e8).toString(36)}`,
    seed,
    createdAt: new Date().toISOString(),
    settings: { chaos, coherence, maxChars },
    locks: { ...locks },
    cuesByKey,
    styleCues,
    styleBlock,
    lyricRequest
  };
}

export function generateSignal({ seed = makeSeed(), settings, previousGeneration, locks = {}, enforceFreshness = true, activeBanks = defaultBanks }) {
  let finalSeed = seed;
  let generation = generateCore(finalSeed, settings, previousGeneration, locks, activeBanks);

  if (enforceFreshness && previousGeneration) {
    for (let attempt = 1; attempt <= 7 && countOverlap(generation, previousGeneration) > RECENT_OVERLAP_LIMIT; attempt += 1) {
      finalSeed = `${seed}-R${attempt}`;
      generation = generateCore(finalSeed, settings, previousGeneration, locks, activeBanks);
    }
  }

  return generation;
}

function buildLyricRequest(styleBlock, cuesByKey) {
  const grammar = cuesByKey.lyricGrammar ?? 'the lyric behavior implied by the style block';
  const social = cuesByKey.socialFunction ?? 'the implied setting or use-case';
  const emotion = cuesByKey.emotionalContradiction ?? 'the emotional contradiction already implied by the sound';

  return `Write complete song lyrics that match this style block: ${styleBlock}. Keep the lyrics driven by the sound, rhythm, vocal treatment, hook behavior, and emotional tension already present. Use this lyric behavior only as guidance: ${grammar}. Let the song function like: ${social}. Preserve this emotional contradiction: ${emotion}. Do not add extra lore, named places, plot themes, characters, or worldbuilding nouns unless they are directly implied by the style block. Keep it singable, concrete, and structurally aware.`;
}

export function trimHistory(history, nextGeneration) {
  const combined = [nextGeneration, ...history.filter(item => item.id !== nextGeneration.id)];
  return combined.slice(0, 25);
}
