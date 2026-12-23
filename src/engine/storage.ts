import type {
  AudienceMode,
  DifficultyFilter,
  GameSettings,
  LanguageMode,
} from '../types/game';

const SETTINGS_KEY = 'updown_settings_v1';
const PREFS_KEY = 'updown_prefs_v1';
const BEST_SCORES_KEY = 'updown_best_scores_v1';

export const DEFAULT_SETTINGS: GameSettings = {
  durationSec: 60,
  soundEnabled: true,
  invertTilt: false,
  sensitivity: 'normal',
  showKoreanHint: false,
  touchFallback: false,
  forceLandscape: true,
};

export interface HomePrefs {
  audience: AudienceMode;
  language: LanguageMode;
  difficulty: DifficultyFilter;
}

export const DEFAULT_PREFS: HomePrefs = {
  audience: 'kids',
  language: 'ko',
  difficulty: 'all',
};

export function loadSettings(): GameSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: GameSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore private mode quota errors
  }
}

export function loadHomePrefs(): HomePrefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function saveHomePrefs(prefs: HomePrefs): void {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore
  }
}

export function loadBestScores(): Record<string, number> {
  try {
    const raw = localStorage.getItem(BEST_SCORES_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export function saveBestScore(deckId: string, score: number): Record<string, number> {
  const current = loadBestScores();
  if ((current[deckId] ?? -1) < score) {
    current[deckId] = score;
    try {
      localStorage.setItem(BEST_SCORES_KEY, JSON.stringify(current));
    } catch {
      // Ignore
    }
  }
  return current;
}
