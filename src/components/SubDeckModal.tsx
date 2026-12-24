import { Layers, Zap } from 'lucide-react';
import { filterWordsByDifficulty } from '../data';
import type { CategoryDeck, DifficultyFilter } from '../types/game';
import { soundEngine } from '../engine/soundEngine';
import { DialogShell } from './DialogShell';

interface SubDeckModalProps {
  parentDeck: CategoryDeck | null;
  difficulty: DifficultyFilter;
  bestScores: Record<string, number>;
  onSelectSubDeck: (deck: CategoryDeck) => void;
  onClose: () => void;
}

export function SubDeckModal({
  parentDeck,
  difficulty,
  bestScores,
  onSelectSubDeck,
  onClose,
}: SubDeckModalProps) {
  const open = parentDeck !== null && Boolean(parentDeck.subDecks?.length);
  const subDecks = parentDeck?.subDecks ?? [];

  const title = parentDeck
    ? `${parentDeck.emoji} ${parentDeck.title} · 세부 주제`
    : '세부 주제 선택';

  const mixAllCount = parentDeck
    ? filterWordsByDifficulty(parentDeck.words, difficulty).length
    : 0;

  return (
    <DialogShell open={open} title={title} onClose={onClose}>
      {parentDeck && (
        <div className="subdeck-stack">
          <p className="subdeck-lead">
            원하는 세부 주제를 고르면 <strong>그 종류의 단어만</strong> 출제돼서
            힌트 주기가 훨씬 쉬워져요!
          </p>

          <div className="subdeck-list">
            {subDecks.map((sub) => {
              const count = filterWordsByDifficulty(sub.words, difficulty).length;
              const best = bestScores[sub.id];
              return (
                <button
                  key={sub.id}
                  type="button"
                  className="subdeck-card"
                  style={{
                    background: `linear-gradient(135deg, ${sub.gradient[0]}, ${sub.gradient[1]})`,
                  }}
                  onClick={() => {
                    soundEngine.unlock();
                    soundEngine.playTap();
                    onSelectSubDeck(sub);
                  }}
                >
                  <span className="subdeck-emoji" aria-hidden="true">
                    {sub.emoji}
                  </span>
                  <div className="subdeck-text">
                    <strong>{sub.title}</strong>
                    <span>{sub.subtitle}</span>
                  </div>
                  <div className="subdeck-meta">
                    {best !== undefined && (
                      <span className="deck-best-badge">
                        <Zap size={11} aria-hidden="true" />
                        {best}
                      </span>
                    )}
                    <span className="deck-count-badge">{count}단어</span>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="subdeck-all-btn"
            onClick={() => {
              soundEngine.unlock();
              soundEngine.playTap();
              onSelectSubDeck({
                ...parentDeck,
                subDecks: undefined,
                title: `${parentDeck.title} (전체 섞기)`,
              });
            }}
          >
            <Layers size={18} aria-hidden="true" />
            <span>
              {parentDeck.title} 전체 다 섞어서 하기 ({mixAllCount}단어)
            </span>
          </button>
        </div>
      )}
    </DialogShell>
  );
}
