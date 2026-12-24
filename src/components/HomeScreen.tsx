import {
  Clock,
  Download,
  QrCode,
  Settings,
  Sparkles,
  Trophy,
  Users,
  Zap,
} from 'lucide-react';
import { filterWordsByDifficulty } from '../data';
import type {
  AudienceMode,
  CategoryDeck,
  DifficultyFilter,
  GameSettings,
  LanguageMode,
} from '../types/game';
import { soundEngine } from '../engine/soundEngine';

interface HomeScreenProps {
  audience: AudienceMode;
  language: LanguageMode;
  difficulty: DifficultyFilter;
  decks: CategoryDeck[];
  settings: GameSettings;
  bestScores: Record<string, number>;
  isInstalledStandalone: boolean;
  onChangeAudience: (mode: AudienceMode) => void;
  onChangeLanguage: (lang: LanguageMode) => void;
  onChangeDifficulty: (diff: DifficultyFilter) => void;
  onSelectDeck: (deck: CategoryDeck) => void;
  onOpenTeamSetup: () => void;
  onOpenSettings: () => void;
  onOpenShareQr: () => void;
  onOpenInstallGuide: () => void;
}

const DIFFICULTIES: Array<{ value: DifficultyFilter; label: string; stars?: string }> = [
  { value: 'all', label: '전체' },
  { value: 1, label: '쉬움', stars: '★' },
  { value: 2, label: '보통', stars: '★★' },
  { value: 3, label: '어려움', stars: '★★★' },
];

export function HomeScreen({
  audience,
  language,
  difficulty,
  decks,
  settings,
  bestScores,
  isInstalledStandalone,
  onChangeAudience,
  onChangeLanguage,
  onChangeDifficulty,
  onSelectDeck,
  onOpenTeamSetup,
  onOpenSettings,
  onOpenShareQr,
  onOpenInstallGuide,
}: HomeScreenProps) {
  const sectionTitle =
    language === 'ko'
      ? audience === 'kids'
        ? '키즈·패밀리 주제 고르기'
        : '프렌즈 파티 주제 고르기'
      : language === 'es'
        ? audience === 'kids'
          ? 'Temas Familia · Español'
          : 'Temas Amigos · Español'
        : audience === 'kids'
          ? 'Kids & Family · English'
          : 'Friends · English';

  return (
    <div className="home-shell">
      {/* Top header */}
      <header className="home-header">
        <div className="brand-block">
          <div className="brand-badge" aria-hidden="true">
            <span>▲▼</span>
          </div>
          <div>
            <h1 className="brand-title">UP &amp; DOWN</h1>
            <p className="brand-sub">
              {audience === 'kids'
                ? '가족·아이와 함께하는 신나는 단어 퀴즈'
                : '친구들과 즐기는 텐션 폭발 파티 퀴즈'}
            </p>
          </div>
        </div>

        <div className="header-actions">
          {!isInstalledStandalone && (
            <button
              type="button"
              className="install-pill-btn"
              aria-label="홈 화면에 앱 추가 방법 보기"
              onClick={() => {
                soundEngine.unlock();
                soundEngine.playTap();
                onOpenInstallGuide();
              }}
            >
              <Download size={16} aria-hidden="true" />
              <span>앱 추가</span>
            </button>
          )}

          <button
            type="button"
            className="icon-circle-btn"
            aria-label="QR 코드로 친구에게 공유"
            onClick={() => {
              soundEngine.unlock();
              soundEngine.playTap();
              onOpenShareQr();
            }}
          >
            <QrCode size={20} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="icon-circle-btn header-settings-btn"
            aria-label="게임 설정 열기"
            onClick={() => {
              soundEngine.unlock();
              soundEngine.playTap();
              onOpenSettings();
            }}
          >
            <Settings size={21} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mode Switcher Panel */}
      <section className="mode-panel" aria-label="게임 모드 선택">
        <div className="mode-switch-row">
          {/* Audience Mode */}
          <div className="pill-switch audience-switch" role="group" aria-label="대상 모드">
            <button
              type="button"
              className={`pill-opt ${audience === 'kids' ? 'is-active is-kids' : ''}`}
              onClick={() => {
                soundEngine.unlock();
                soundEngine.playTap();
                onChangeAudience('kids');
              }}
            >
              <span aria-hidden="true">👨‍👩‍👧‍👦</span>
              <span>키즈·패밀리</span>
            </button>
            <button
              type="button"
              className={`pill-opt ${audience === 'friends' ? 'is-active is-friends' : ''}`}
              onClick={() => {
                soundEngine.unlock();
                soundEngine.playTap();
                onChangeAudience('friends');
              }}
            >
              <span aria-hidden="true">🎉</span>
              <span>프렌즈 (성인)</span>
            </button>
          </div>

          {/* Language Mode (KR / EN / ES) */}
          <div className="pill-switch lang-switch" role="group" aria-label="언어 모드">
            <button
              type="button"
              className={`pill-opt ${language === 'ko' ? 'is-active' : ''}`}
              onClick={() => {
                soundEngine.unlock();
                soundEngine.playTap();
                onChangeLanguage('ko');
              }}
            >
              <span aria-hidden="true">🇰🇷</span>
              <span>한국어</span>
            </button>
            <button
              type="button"
              className={`pill-opt ${language === 'en' ? 'is-active' : ''}`}
              onClick={() => {
                soundEngine.unlock();
                soundEngine.playTap();
                onChangeLanguage('en');
              }}
            >
              <span aria-hidden="true">🇺🇸</span>
              <span>English</span>
            </button>
            <button
              type="button"
              className={`pill-opt ${language === 'es' ? 'is-active' : ''}`}
              onClick={() => {
                soundEngine.unlock();
                soundEngine.playTap();
                onChangeLanguage('es');
              }}
            >
              <span aria-hidden="true">🇪🇸</span>
              <span>Español</span>
            </button>
          </div>
        </div>

        {/* Difficulty + Quick Info Row */}
        <div className="filter-bar">
          <div className="difficulty-chips" role="group" aria-label="난이도 필터">
            {DIFFICULTIES.map((item) => (
              <button
                key={String(item.value)}
                type="button"
                className={`diff-chip ${difficulty === item.value ? 'is-active' : ''}`}
                onClick={() => {
                  soundEngine.unlock();
                  soundEngine.playTap();
                  onChangeDifficulty(item.value);
                }}
              >
                <span>{item.label}</span>
                {item.stars && <span className="diff-stars">{item.stars}</span>}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="duration-pill"
            onClick={() => {
              soundEngine.unlock();
              soundEngine.playTap();
              onOpenSettings();
            }}
            aria-label={`라운드 시간 ${settings.durationSec}초, 설정 변경`}
          >
            <Clock size={14} aria-hidden="true" />
            <span>{settings.durationSec}초</span>
          </button>
        </div>
      </section>

      {/* Team Mode Banner CTA */}
      <section className="team-banner">
        <div className="team-banner-text">
          <div className="team-banner-title">
            <Users size={18} aria-hidden="true" />
            <span>팀전 모드로 대결할까요?</span>
          </div>
          <p>2~4팀 점수 누적 · 턴 자동 교대 · 최종 우승 팡파레!</p>
        </div>
        <button
          type="button"
          className="team-banner-btn"
          onClick={() => {
            soundEngine.unlock();
            soundEngine.playTap();
            onOpenTeamSetup();
          }}
        >
          <Trophy size={16} aria-hidden="true" />
          팀전 시작
        </button>
      </section>

      {/* Category Deck Grid */}
      <main className="deck-section">
        <div className="section-head">
          <h2 className="section-title">
            <Sparkles size={18} aria-hidden="true" />
            <span>{sectionTitle}</span>
          </h2>
          <span className="section-meta">
            {language !== 'ko' && settings.showKoreanHint ? '한글 힌트 ON · ' : ''}
            {decks.length}개 덱
          </span>
        </div>

        <div className="deck-grid-container">
          <div className="deck-grid">
            {decks.map((deck) => {
              const filteredCount = filterWordsByDifficulty(
                deck.words,
                difficulty,
              ).length;
              const best = bestScores[deck.id];

              return (
                <button
                  key={deck.id}
                  type="button"
                  className={`deck-card ${deck.isMix ? 'is-mix-card' : ''}`}
                  style={{
                    background: `linear-gradient(135deg, ${deck.gradient[0]}, ${deck.gradient[1]})`,
                  }}
                  onClick={() => onSelectDeck(deck)}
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
                      {best !== undefined && (
                        <span className="deck-best-badge">
                          <Zap size={12} aria-hidden="true" />
                          최고 {best}
                        </span>
                      )}
                      <span className="deck-count-badge">{filteredCount}단어</span>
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
      </main>

      <footer className="home-footer">
        <p>
          이마에 가로로 대고 <strong>아래로 숙이면 정답</strong> ·{' '}
          <strong>위로 젖히면 패스</strong>
        </p>
        <div className="footer-quick-links">
          <button
            type="button"
            className="footer-chip-btn"
            onClick={() => {
              soundEngine.unlock();
              soundEngine.playTap();
              onOpenShareQr();
            }}
          >
            <QrCode size={15} aria-hidden="true" />
            옆 사람에게 QR로 공유하기
          </button>
          {!isInstalledStandalone && (
            <button
              type="button"
              className="footer-chip-btn"
              onClick={() => {
                soundEngine.unlock();
                soundEngine.playTap();
                onOpenInstallGuide();
              }}
            >
              <Download size={15} aria-hidden="true" />
              홈 화면에 앱 추가
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
