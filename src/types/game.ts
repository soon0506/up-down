export type AudienceMode = 'kids' | 'friends';
export type LanguageMode = 'ko' | 'en' | 'es';
export type DifficultyLevel = 1 | 2 | 3;
export type DifficultyFilter = 'all' | DifficultyLevel;
export type PlayMode = 'free' | 'team';
export type TiltSensitivity = 'low' | 'normal' | 'high';
export type TeamCategoryRule = 'per-turn' | 'fixed';

export interface WordItem {
  text: string;
  difficulty: DifficultyLevel;
  hintKo?: string;
}

export interface CategoryDeck {
  id: string;
  audience: AudienceMode;
  language: LanguageMode;
  title: string;
  subtitle: string;
  emoji: string;
  gradient: [string, string];
  accentColor: string;
  words: WordItem[];
  isMix?: boolean;
  subDecks?: CategoryDeck[];
}

export interface GameSettings {
  durationSec: 60 | 90 | 120;
  soundEnabled: boolean;
  invertTilt: boolean;
  sensitivity: TiltSensitivity;
  showKoreanHint: boolean;
  touchFallback: boolean;
  forceLandscape: boolean;
}

export interface RoundWordResult {
  id: string;
  word: WordItem;
  status: 'correct' | 'pass';
}

export interface TeamPlayer {
  id: string;
  name: string;
  color: string;
  score: number;
  roundsPlayed: number;
}

export interface TeamTurnRecord {
  turnIndex: number;
  teamId: string;
  deckTitle: string;
  score: number;
  results: RoundWordResult[];
}

export interface TeamMatchState {
  teams: TeamPlayer[];
  roundsPerTeam: number;
  categoryRule: TeamCategoryRule;
  fixedDeckId: string | null;
  currentTurnIndex: number;
  turnHistory: TeamTurnRecord[];
}

export type AppScreen =
  | 'home'
  | 'team-turn'
  | 'ready'
  | 'play'
  | 'result'
  | 'team-final';
