import type {
  AudienceMode,
  CategoryDeck,
  DifficultyFilter,
  LanguageMode,
  WordItem,
} from '../types/game';
import { DECKS_FRIENDS_EN } from './decksFriendsEn';
import { DECKS_FRIENDS_ES } from './decksFriendsEs';
import { DECKS_FRIENDS_KO } from './decksFriendsKo';
import { DECKS_KIDS_EN } from './decksKidsEn';
import { DECKS_KIDS_ES } from './decksKidsEs';
import { DECKS_KIDS_KO } from './decksKidsKo';

export const ALL_BASE_DECKS: CategoryDeck[] = [
  ...DECKS_KIDS_KO,
  ...DECKS_FRIENDS_KO,
  ...DECKS_KIDS_EN,
  ...DECKS_FRIENDS_EN,
  ...DECKS_KIDS_ES,
  ...DECKS_FRIENDS_ES,
];

function createMixDeck(
  audience: AudienceMode,
  language: LanguageMode,
  sourceDecks: CategoryDeck[],
): CategoryDeck {
  const seen = new Set<string>();
  const words: WordItem[] = [];
  for (const deck of sourceDecks) {
    for (const item of deck.words) {
      const key = item.text.trim().toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        words.push(item);
      }
    }
  }

  const isKids = audience === 'kids';
  let title: string;
  let subtitle: string;

  if (language === 'ko') {
    title = '전체 랜덤 믹스';
    subtitle = isKids
      ? '모든 키즈·패밀리 주제를 한 번에!'
      : '모든 프렌즈 주제를 한 번에!';
  } else if (language === 'es') {
    title = 'Mezcla Total';
    subtitle = isKids
      ? '¡Todos los temas de Familia mezclados!'
      : '¡Todos los temas de Amigos mezclados!';
  } else {
    title = 'All Mix Shuffle';
    subtitle = isKids
      ? 'Every Kids & Family deck mixed!'
      : 'Every Friends deck mixed together!';
  }

  return {
    id: `${audience}-${language}-mix`,
    audience,
    language,
    title,
    subtitle,
    emoji: '🎲',
    gradient: isKids ? ['#FFB703', '#FB5607'] : ['#FF006E', '#8338EC'],
    accentColor: isKids ? '#FB5607' : '#FF006E',
    words,
    isMix: true,
  };
}

export function getDecksForMode(
  audience: AudienceMode,
  language: LanguageMode,
): CategoryDeck[] {
  const matched = ALL_BASE_DECKS.filter(
    (d) => d.audience === audience && d.language === language,
  );
  return [createMixDeck(audience, language, matched), ...matched];
}

export function getDeckById(id: string): CategoryDeck | undefined {
  for (const deck of ALL_BASE_DECKS) {
    if (deck.id === id) return deck;
    if (deck.subDecks) {
      const sub = deck.subDecks.find((s) => s.id === id);
      if (sub) return sub;
    }
  }

  const match = /^(kids|friends)-(ko|en|es)-mix$/.exec(id);
  if (match) {
    const audience = match[1] as AudienceMode;
    const language = match[2] as LanguageMode;
    return getDecksForMode(audience, language)[0];
  }
  return undefined;
}

export function filterWordsByDifficulty(
  words: WordItem[],
  difficulty: DifficultyFilter,
): WordItem[] {
  if (difficulty === 'all') return words;
  return words.filter((item) => item.difficulty === difficulty);
}

export function shuffleWords<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buildRoundWordQueue(
  deck: CategoryDeck,
  difficulty: DifficultyFilter,
  usedWordTexts: Set<string>,
): WordItem[] {
  const filtered = filterWordsByDifficulty(deck.words, difficulty);
  if (filtered.length === 0) return shuffleWords(deck.words);

  const unseen = filtered.filter((item) => !usedWordTexts.has(item.text));
  const seen = filtered.filter((item) => usedWordTexts.has(item.text));

  if (unseen.length === 0) {
    return shuffleWords(filtered);
  }
  return [...shuffleWords(unseen), ...shuffleWords(seen)];
}
