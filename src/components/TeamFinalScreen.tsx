import { useEffect } from 'react';
import { Crown, Home, RotateCcw, Trophy } from 'lucide-react';
import type { TeamMatchState } from '../types/game';
import { soundEngine } from '../engine/soundEngine';

interface TeamFinalScreenProps {
  match: TeamMatchState;
  onRematch: () => void;
  onGoHome: () => void;
}

const CONFETTI_PIECES = Array.from({ length: 24 }, (_, idx) => ({
  id: idx,
  left: `${(idx * 17 + 7) % 96}%`,
  delay: `${(idx % 6) * 0.25}s`,
  duration: `${2.4 + (idx % 4) * 0.55}s`,
  color: ['#FF5A36', '#FFD43B', '#10B981', '#3B82F6', '#EC4899', '#8B5CF6'][
    idx % 6
  ],
}));

export function TeamFinalScreen({
  match,
  onRematch,
  onGoHome,
}: TeamFinalScreenProps) {
  useEffect(() => {
    soundEngine.playFanfare();
  }, []);

  const ranked = [...match.teams].sort((a, b) => b.score - a.score);
  const topScore = ranked[0]?.score ?? 0;
  const winners = ranked.filter((t) => t.score === topScore);
  const isTie = winners.length > 1;

  return (
    <div className="final-shell">
      {/* Lightweight pure-CSS celebration confetti */}
      <div className="confetti-layer" aria-hidden="true">
        {CONFETTI_PIECES.map((piece) => (
          <span
            key={piece.id}
            className="confetti-dot"
            style={{
              left: piece.left,
              animationDelay: piece.delay,
              animationDuration: piece.duration,
              background: piece.color,
            }}
          />
        ))}
      </div>

      <section className="final-hero">
        <div className="crown-circle" aria-hidden="true">
          <Crown size={40} strokeWidth={2.4} />
        </div>
        <span className="final-eyebrow">FINAL RESULT</span>
        <h1 className="final-winner-title">
          {isTie
            ? `공동 우승! ${winners.map((w) => w.name).join(' · ')}`
            : `${winners[0]?.name} 우승!`}
        </h1>
        <p className="final-winner-score">
          <Trophy size={18} aria-hidden="true" />
          최고 점수 {topScore}점
        </p>
      </section>

      <section className="final-ranking-card">
        <h2>최종 순위표</h2>
        <ol className="ranking-list">
          {ranked.map((team, idx) => {
            const rank =
              team.score === topScore ? 1 : idx + 1;
            return (
              <li
                key={team.id}
                className={`ranking-row ${rank === 1 ? 'is-winner' : ''}`}
              >
                <span className="rank-medal">
                  {rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `${rank}`}
                </span>
                <span
                  className="team-color-dot"
                  style={{ background: team.color }}
                  aria-hidden="true"
                />
                <span className="ranking-name">{team.name}</span>
                <strong className="ranking-score">{team.score}점</strong>
              </li>
            );
          })}
        </ol>
      </section>

      {match.turnHistory.length > 0 && (
        <section className="final-history-card">
          <h3>턴별 기록</h3>
          <ul className="history-list">
            {match.turnHistory.map((item) => {
              const team = match.teams.find((t) => t.id === item.teamId);
              return (
                <li key={item.turnIndex} className="history-row">
                  <span className="history-team">
                    <span
                      className="team-color-dot"
                      style={{ background: team?.color ?? '#888' }}
                      aria-hidden="true"
                    />
                    {team?.name}
                  </span>
                  <span className="history-deck">{item.deckTitle}</span>
                  <strong className="history-score">+{item.score}</strong>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <div className="result-actions">
        <div className="result-dual-actions">
          <button
            type="button"
            className="secondary-cta-btn"
            onClick={() => {
              soundEngine.playTap();
              onGoHome();
            }}
          >
            <Home size={19} aria-hidden="true" />
            홈으로
          </button>
          <button
            type="button"
            className="primary-cta-btn"
            onClick={() => {
              soundEngine.playTap();
              onRematch();
            }}
          >
            <RotateCcw size={19} aria-hidden="true" />
            같은 팀으로 재대결!
          </button>
        </div>
      </div>
    </div>
  );
}
