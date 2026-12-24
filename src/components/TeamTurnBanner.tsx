import { ArrowLeft, Play, Sparkles, Trophy } from 'lucide-react';
import { filterWordsByDifficulty, getDeckById } from '../data';
import type {
  CategoryDeck,
  DifficultyFilter,
  TeamMatchState,
} from '../types/game';
import { soundEngine } from '../engine/soundEngine';

interface TeamTurnBannerProps {
  match: TeamMatchState;
  decks: CategoryDeck[];
  difficulty: DifficultyFilter;
  onSelectDeckForTurn: (deck: CategoryDeck) => void;
  onExitMatch: () => void;
}

export function TeamTurnBanner({
  match,
  decks,
  difficulty,
  onSelectDeckForTurn,
  onExitMatch,
}: TeamTurnBannerProps) {
  const teamCount = match.teams.length;
  const activeTeam = match.teams[match.currentTurnIndex % teamCount];
  const currentRound = Math.floor(match.currentTurnIndex / teamCount) + 1;
  const fixedDeck =
    match.categoryRule === 'fixed'
      ? (match.fixedDeckId ? getDeckById(match.fixedDeckId) : undefined) ?? decks[0]
      : null;

  return (
    <div className="team-turn-shell">
      <header className="sub-header">
        <button
          type="button"
          className="back-pill-btn"
          onClick={() => {
            soundEngine.playTap();
            onExitMatch();
          }}
        >
          <ArrowLeft size={18} aria-hidden="true" />
          팀전 나가기
        </button>
        <span className="round-indicator">
          {currentRound} / {match.roundsPerTeam} 라운드
        </span>
      </header>

      {/* Cumulative Scoreboard */}
      <section className="mini-scoreboard" aria-label="현재 팀 점수">
        {match.teams.map((team) => {
          const isCurrent = team.id === activeTeam.id;
          return (
            <div
              key={team.id}
              className={`score-tile ${isCurrent ? 'is-current-turn' : ''}`}
              style={{ borderColor: isCurrent ? team.color : undefined }}
            >
              <span
                className="team-color-dot"
                style={{ background: team.color }}
                aria-hidden="true"
              />
              <span className="score-tile-name">{team.name}</span>
              <strong className="score-tile-val">{team.score}</strong>
            </div>
          );
        })}
      </section>

      {/* Active Team Hero Card */}
      <section
        className="turn-hero-card"
        style={{ background: `linear-gradient(135deg, ${activeTeam.color}, #1E1B4B)` }}
      >
        <span className="turn-hero-eyebrow">
          <Trophy size={16} aria-hidden="true" /> ROUND {currentRound}
        </span>
        <h1 className="turn-hero-title">{activeTeam.name} 차례!</h1>
        <p className="turn-hero-sub">
          {fixedDeck
            ? '문제 맞출 사람이 폰을 잡고 준비되면 시작하세요!'
            : '이번 턴에 도전할 주제를 선택해 주세요!'}
        </p>

        {fixedDeck && (
          <div className="fixed-deck-preview">
            <span className="fixed-deck-emoji" aria-hidden="true">
              {fixedDeck.emoji}
            </span>
            <div>
              <strong>{fixedDeck.title}</strong>
              <span>
                {filterWordsByDifficulty(fixedDeck.words, difficulty).length}단어 대기 중
              </span>
            </div>
          </div>
        )}

        {fixedDeck && (
          <button
            type="button"
            className="turn-start-btn"
            onClick={() => onSelectDeckForTurn(fixedDeck)}
          >
            <Play size={22} fill="currentColor" aria-hidden="true" />
            이마에 대고 시작하기
          </button>
        )}
      </section>

      {/* Per-turn Category Picker */}
      {!fixedDeck && (
        <section className="deck-section">
          <div className="section-head">
            <h2 className="section-title">
              <Sparkles size={18} aria-hidden="true" />
              <span>{activeTeam.name}의 도전 주제 선택</span>
            </h2>
          </div>
          <div className="deck-grid-container">
            <div className="deck-grid">
              {decks.map((deck) => {
                const count = filterWordsByDifficulty(
                  deck.words,
                  difficulty,
                ).length;
                return (
                  <button
                    key={deck.id}
                    type="button"
                    className={`deck-card ${deck.isMix ? 'is-mix-card' : ''}`}
                    style={{
                      background: `linear-gradient(135deg, ${deck.gradient[0]}, ${deck.gradient[1]})`,
                    }}
                    onClick={() => onSelectDeckForTurn(deck)}
                  >
                    <div className="deck-card-top">
                      <span className="deck-emoji" aria-hidden="true">
                        {deck.emoji}
                      </span>
                      <div className="deck-badges">
                        {deck.subDecks && deck.subDecks.length > 0 && (
                          <span className="deck-sub-badge">
                            세부 {deck.subDecks.length}개 ▾
                          </span>
                        )}
                        <span className="deck-count-badge">{count}단어</span>
                      </div>
                    </div>
                    <div className="deck-card-body">
                      <h3 className="deck-card-title">{deck.title}</h3>
                      <p className="deck-card-sub">{deck.subtitle}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
