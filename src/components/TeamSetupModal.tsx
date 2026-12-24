import { useState } from 'react';
import { Plus, Trash2, Trophy } from 'lucide-react';
import type {
  CategoryDeck,
  LanguageMode,
  TeamCategoryRule,
  TeamMatchState,
} from '../types/game';
import { soundEngine } from '../engine/soundEngine';
import { DialogShell } from './DialogShell';

interface TeamSetupModalProps {
  open: boolean;
  decks: CategoryDeck[];
  language: LanguageMode;
  onStartMatch: (match: TeamMatchState) => void;
  onClose: () => void;
}

const TEAM_COLORS = ['#FF5A36', '#2563EB', '#10B981', '#9333EA'];
const DEFAULT_NAMES_KO = ['A팀', 'B팀', 'C팀', 'D팀'];
const DEFAULT_NAMES_EN = ['Team A', 'Team B', 'Team C', 'Team D'];
const DEFAULT_NAMES_ES = ['Equipo A', 'Equipo B', 'Equipo C', 'Equipo D'];

export function TeamSetupModal({
  open,
  decks,
  language,
  onStartMatch,
  onClose,
}: TeamSetupModalProps) {
  const defaults =
    language === 'ko'
      ? DEFAULT_NAMES_KO
      : language === 'es'
        ? DEFAULT_NAMES_ES
        : DEFAULT_NAMES_EN;
  const [teamNames, setTeamNames] = useState<string[]>([defaults[0], defaults[1]]);
  const [roundsPerTeam, setRoundsPerTeam] = useState<number>(2);
  const [categoryRule, setCategoryRule] = useState<TeamCategoryRule>('per-turn');
  const [fixedDeckId, setFixedDeckId] = useState<string>(decks[0]?.id ?? '');

  const selectableDecks = decks.flatMap((d) =>
    d.subDecks ? [d, ...d.subDecks] : [d],
  );
  const resolvedFixedId = selectableDecks.some((d) => d.id === fixedDeckId)
    ? fixedDeckId
    : (decks[0]?.id ?? '');

  const handleAddTeam = () => {
    if (teamNames.length >= 4) return;
    soundEngine.playTap();
    setTeamNames([...teamNames, defaults[teamNames.length] ?? `팀 ${teamNames.length + 1}`]);
  };

  const handleRemoveTeam = (idx: number) => {
    if (teamNames.length <= 2) return;
    soundEngine.playTap();
    setTeamNames(teamNames.filter((_, i) => i !== idx));
  };

  const handleNameChange = (idx: number, value: string) => {
    const next = [...teamNames];
    next[idx] = value;
    setTeamNames(next);
  };

  const handleStart = () => {
    soundEngine.unlock();
    soundEngine.playGo();
    const teams = teamNames.map((raw, idx) => ({
      id: `team-${idx + 1}`,
      name: raw.trim() || defaults[idx] || `팀 ${idx + 1}`,
      color: TEAM_COLORS[idx % TEAM_COLORS.length],
      score: 0,
      roundsPlayed: 0,
    }));

    onStartMatch({
      teams,
      roundsPerTeam,
      categoryRule,
      fixedDeckId: categoryRule === 'fixed' ? resolvedFixedId : null,
      currentTurnIndex: 0,
      turnHistory: [],
    });
  };

  return (
    <DialogShell open={open} title="팀전 모드 설정" onClose={onClose}>
      <div className="settings-stack">
        {/* Teams list */}
        <div className="setting-group">
          <div className="setting-label-row">
            <span className="setting-label">참가 팀 ({teamNames.length}팀)</span>
            {teamNames.length < 4 && (
              <button
                type="button"
                className="mini-add-btn"
                onClick={handleAddTeam}
              >
                <Plus size={15} aria-hidden="true" /> 팀 추가
              </button>
            )}
          </div>
          <div className="team-input-list">
            {teamNames.map((name, idx) => (
              <div key={idx} className="team-input-row">
                <span
                  className="team-color-dot"
                  style={{ background: TEAM_COLORS[idx % TEAM_COLORS.length] }}
                  aria-hidden="true"
                />
                <input
                  type="text"
                  className="party-input"
                  value={name}
                  maxLength={14}
                  placeholder={defaults[idx]}
                  aria-label={`팀 ${idx + 1} 이름`}
                  onChange={(e) => handleNameChange(idx, e.target.value)}
                />
                {teamNames.length > 2 && (
                  <button
                    type="button"
                    className="icon-trash-btn"
                    aria-label={`${name} 삭제`}
                    onClick={() => handleRemoveTeam(idx)}
                  >
                    <Trash2 size={17} aria-hidden="true" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Rounds per team */}
        <div className="setting-group">
          <div className="setting-label-row">
            <span className="setting-label">팀당 라운드 수</span>
            <span className="setting-hint">총 {teamNames.length * roundsPerTeam}턴 진행</span>
          </div>
          <div className="segmented-row">
            {[1, 2, 3, 5].map((r) => (
              <button
                key={r}
                type="button"
                className={`seg-btn ${roundsPerTeam === r ? 'is-active' : ''}`}
                onClick={() => {
                  soundEngine.playTap();
                  setRoundsPerTeam(r);
                }}
              >
                {r}라운드
              </button>
            ))}
          </div>
        </div>

        {/* Category selection rule */}
        <div className="setting-group">
          <span className="setting-label">주제 선택 방식</span>
          <div className="segmented-row">
            <button
              type="button"
              className={`seg-btn ${categoryRule === 'per-turn' ? 'is-active' : ''}`}
              onClick={() => {
                soundEngine.playTap();
                setCategoryRule('per-turn');
              }}
            >
              매 턴 자유 선택
            </button>
            <button
              type="button"
              className={`seg-btn ${categoryRule === 'fixed' ? 'is-active' : ''}`}
              onClick={() => {
                soundEngine.playTap();
                setCategoryRule('fixed');
              }}
            >
              하나의 주제로 공정 대결
            </button>
          </div>
        </div>

        {categoryRule === 'fixed' && (
          <div className="setting-group">
            <label htmlFor="fixed-deck-select" className="setting-label">
              대결 주제 선택
            </label>
            <select
              id="fixed-deck-select"
              className="party-select"
              value={resolvedFixedId}
              onChange={(e) => setFixedDeckId(e.target.value)}
            >
              {decks.flatMap((deck) => {
                const items = [
                  <option key={deck.id} value={deck.id}>
                    {deck.emoji} {deck.title}
                    {deck.subDecks ? ' (전체 섞기)' : ''}
                  </option>,
                ];
                if (deck.subDecks) {
                  for (const sub of deck.subDecks) {
                    items.push(
                      <option key={sub.id} value={sub.id}>
                        &nbsp;&nbsp;↳ {sub.emoji} {sub.title}
                      </option>,
                    );
                  }
                }
                return items;
              })}
            </select>
          </div>
        )}

        <button
          type="button"
          className="primary-cta-btn"
          onClick={handleStart}
        >
          <Trophy size={20} aria-hidden="true" />
          팀전 시작하기!
        </button>
      </div>
    </DialogShell>
  );
}
