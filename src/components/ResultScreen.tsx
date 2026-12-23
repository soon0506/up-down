import {
  ArrowRight,
  CheckCircle2,
  Home,
  RotateCcw,
  SkipForward,
  Sparkles,
  Trophy,
} from 'lucide-react';
import type {
  CategoryDeck,
  RoundWordResult,
  TeamMatchState,
} from '../types/game';
import { soundEngine } from '../engine/soundEngine';

interface ResultScreenProps {
  deck: CategoryDeck;
  results: RoundWordResult[];
  teamMatch: TeamMatchState | null;
  bestScore?: number;
  isNewBest: boolean;
  onToggleResultStatus: (id: string) => void;
  onPlayAgain: () => void;
  onGoHome: () => void;
  onCommitTeamTurn: () => void;
}

export function ResultScreen({
  deck,
  results,
  teamMatch,
  bestScore,
  isNewBest,
  onToggleResultStatus,
  onPlayAgain,
  onGoHome,
  onCommitTeamTurn,
}: ResultScreenProps) {
  const correctCount = results.filter((r) => r.status === 'correct').length;
  const passCount = results.length - correctCount;

  const activeTeam = teamMatch
    ? teamMatch.teams[teamMatch.currentTurnIndex % teamMatch.teams.length]
    : null;
  const totalTurns = teamMatch
    ? teamMatch.teams.length * teamMatch.roundsPerTeam
    : 0;
  const isFinalTurn = teamMatch
    ? teamMatch.currentTurnIndex + 1 >= totalTurns
    : false;

  const headline =
    correctCount >= 12
      ? '대박! 완벽한 호흡! 🔥'
      : correctCount >= 7
        ? '아주 잘했어요! 🎉'
        : correctCount >= 3
          ? '좋아요! 한 판 더? 😄'
          : '워밍업 완료! 다시 도전! 💪';

  return (
    <div className="result-shell">
      {/* Score Hero */}
      <section
        className="result-hero"
        style={{
          background: activeTeam
            ? `linear-gradient(135deg, ${activeTeam.color}, #1E1B4B)`
            : `linear-gradient(135deg, ${deck.gradient[0]}, ${deck.gradient[1]})`,
        }}
      >
        <div className="result-hero-badges">
          {activeTeam && (
            <span className="result-pill">{activeTeam.name} 턴 결과</span>
          )}
          <span className="result-pill">
            {deck.emoji} {deck.title}
          </span>
          {!teamMatch && isNewBest && correctCount > 0 && (
            <span className="result-pill is-gold">
              <Sparkles size={14} aria-hidden="true" /> 최고 기록 갱신!
            </span>
          )}
        </div>

        <div className="result-score-big">
          <span className="result-score-value">{correctCount}</span>
          <span className="result-score-unit">점</span>
        </div>

        <p className="result-headline">{headline}</p>

        <div className="result-stats-row">
          <span>정답 {correctCount}</span>
          <span aria-hidden="true">·</span>
          <span>패스 {passCount}</span>
          {!teamMatch && bestScore !== undefined && (
            <>
              <span aria-hidden="true">·</span>
              <span>최고 {bestScore}점</span>
            </>
          )}
        </div>
      </section>

      {/* Word List with 1-tap O/X correction */}
      <section className="result-list-card">
        <div className="result-list-head">
          <h2>출제 단어 복기 ({results.length})</h2>
          <span className="result-edit-hint">실수했다면 단어를 눌러 O/X 수정</span>
        </div>

        {results.length === 0 ? (
          <div className="result-empty">
            <p>이번 라운드에는 넘긴 단어가 없어요.</p>
          </div>
        ) : (
          <ul className="result-word-list">
            {results.map((item) => {
              const isCorrect = item.status === 'correct';
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`result-word-row ${isCorrect ? 'is-correct' : 'is-pass'}`}
                    onClick={() => {
                      soundEngine.playTap();
                      onToggleResultStatus(item.id);
                    }}
                  >
                    <div className="result-word-info">
                      <span className="result-word-text">{item.word.text}</span>
                      {item.word.hintKo && (
                        <span className="result-word-hint">{item.word.hintKo}</span>
                      )}
                    </div>
                    <span className={`result-status-tag ${isCorrect ? 'is-correct' : 'is-pass'}`}>
                      {isCorrect ? (
                        <>
                          <CheckCircle2 size={16} aria-hidden="true" />
                          정답
                        </>
                      ) : (
                        <>
                          <SkipForward size={16} aria-hidden="true" />
                          패스
                        </>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Bottom Action Bar */}
      <div className="result-actions">
        {teamMatch ? (
          <button
            type="button"
            className="primary-cta-btn"
            onClick={() => {
              soundEngine.playTap();
              onCommitTeamTurn();
            }}
          >
            {isFinalTurn ? (
              <>
                <Trophy size={20} aria-hidden="true" />
                최종 우승 팀 발표 보기!
              </>
            ) : (
              <>
                <span>점수 확정 &amp; 다음 팀 차례</span>
                <ArrowRight size={20} aria-hidden="true" />
              </>
            )}
          </button>
        ) : (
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
              다른 주제
            </button>
            <button
              type="button"
              className="primary-cta-btn"
              onClick={() => {
                soundEngine.playTap();
                onPlayAgain();
              }}
            >
              <RotateCcw size={19} aria-hidden="true" />
              같은 주제 다시!
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
