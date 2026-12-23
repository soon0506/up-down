import type { DifficultyLevel, WordItem } from '../types/game';

export const w = (
  text: string,
  difficulty: DifficultyLevel,
  hintKo?: string,
): WordItem => (hintKo ? { text, difficulty, hintKo } : { text, difficulty });
