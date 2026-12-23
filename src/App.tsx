import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { buildRoundWordQueue, getDecksForMode } from './data';
import {
  DEFAULT_SETTINGS,
  loadBestScores,
  loadHomePrefs,
  loadSettings,
  saveBestScore,
  saveHomePrefs,
  saveSettings,
} from './engine/storage';
import { soundEngine } from './engine/soundEngine';
import {
  needsExplicitMotionPermission,
  requestMotionPermission,
  type MotionPermissionState,
} from './engine/tiltSensor';
import type {
  AppScreen,
  AudienceMode,
  CategoryDeck,
  DifficultyFilter,
  GameSettings,
  LanguageMode,
  RoundWordResult,
  TeamMatchState,
  WordItem,
} from './types/game';
import { HomeScreen } from './components/HomeScreen';
import { TeamSetupModal } from './components/TeamSetupModal';
import { TeamTurnBanner } from './components/TeamTurnBanner';
import { ReadyScreen } from './components/ReadyScreen';
import { PlayScreen } from './components/PlayScreen';
import { ResultScreen } from './components/ResultScreen';
import { TeamFinalScreen } from './components/TeamFinalScreen';
import { SettingsModal } from './components/SettingsModal';

export function App() {
  const initialPrefs = useMemo(() => loadHomePrefs(), []);

  const [screen, setScreen] = useState<AppScreen>('home');
  const [audience, setAudience] = useState<AudienceMode>(initialPrefs.audience);
  const [language, setLanguage] = useState<LanguageMode>(initialPrefs.language);
  const [difficulty, setDifficulty] = useState<DifficultyFilter>(
    initialPrefs.difficulty,
  );
  const [settings, setSettings] = useState<GameSettings>(() => loadSettings());
  const [bestScores, setBestScores] = useState<Record<string, number>>(() =>
    loadBestScores(),
  );

  const [selectedDeck, setSelectedDeck] = useState<CategoryDeck | null>(null);
  const [wordQueue, setWordQueue] = useState<WordItem[]>([]);
  const [roundResults, setRoundResults] = useState<RoundWordResult[]>([]);
  const [isNewBest, setIsNewBest] = useState<boolean>(false);

  const [teamMatch, setTeamMatch] = useState<TeamMatchState | null>(null);
  const [teamModalOpen, setTeamModalOpen] = useState<boolean>(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState<boolean>(false);

  const [motionPermission, setMotionPermission] =
    useState<MotionPermissionState>(() =>
      needsExplicitMotionPermission() ? 'unknown' : 'granted',
    );
  const [rotationDeg, setRotationDeg] = useState<90 | -90>(90);

  // Track used word texts per session so repeated rounds avoid duplicates
  const usedWordsRef = useRef<Set<string>>(new Set());

  const decks = useMemo(
    () => getDecksForMode(audience, language),
    [audience, language],
  );

  // Sync sound engine & theme attribute
  useEffect(() => {
    soundEngine.setEnabled(settings.soundEnabled);
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    saveHomePrefs({ audience, language, difficulty });
    document.documentElement.dataset.audience = audience;
  }, [audience, language, difficulty]);

  // Helper: request iOS motion permission directly inside user click if still unknown
  const ensureSensorPermissionOnGesture = useCallback(async () => {
    soundEngine.unlock();
    if (needsExplicitMotionPermission() && motionPermission === 'unknown') {
      const state = await requestMotionPermission();
      setMotionPermission(state);
    }
  }, [motionPermission]);

  const prepareDeckAndEnterReady = useCallback(
    async (deck: CategoryDeck) => {
      await ensureSensorPermissionOnGesture();
      soundEngine.playTap();
      const queue = buildRoundWordQueue(deck, difficulty, usedWordsRef.current);
      setSelectedDeck(deck);
      setWordQueue(queue);
      setRoundResults([]);
      setIsNewBest(false);
      setScreen('ready');
    },
    [difficulty, ensureSensorPermissionOnGesture],
  );

  const handleSelectDeckFromHome = useCallback(
    (deck: CategoryDeck) => {
      setTeamMatch(null);
      void prepareDeckAndEnterReady(deck);
    },
    [prepareDeckAndEnterReady],
  );

  const handleStartTeamMatch = useCallback((match: TeamMatchState) => {
    setTeamModalOpen(false);
    setTeamMatch(match);
    setScreen('team-turn');
  }, []);

  const handleSelectDeckForTeamTurn = useCallback(
    (deck: CategoryDeck) => {
      void prepareDeckAndEnterReady(deck);
    },
    [prepareDeckAndEnterReady],
  );

  const handleStartPlay = useCallback(() => {
    setScreen('play');
  }, []);

  const handleFinishRound = useCallback(
    (results: RoundWordResult[]) => {
      for (const item of results) {
        usedWordsRef.current.add(item.word.text);
      }
      setRoundResults(results);

      const score = results.filter((r) => r.status === 'correct').length;
      if (!teamMatch && selectedDeck) {
        const prevBest = bestScores[selectedDeck.id] ?? -1;
        setIsNewBest(score > prevBest && score > 0);
        setBestScores(saveBestScore(selectedDeck.id, score));
      } else {
        setIsNewBest(false);
      }

      setScreen('result');
    },
    [teamMatch, selectedDeck, bestScores],
  );

  const handleToggleResultStatus = useCallback(
    (id: string) => {
      setRoundResults((prev) => {
        const next: RoundWordResult[] = prev.map((item) =>
          item.id === id
            ? {
                ...item,
                status: item.status === 'correct' ? 'pass' : 'correct',
              }
            : item,
        );
        if (!teamMatch && selectedDeck) {
          const score = next.filter((r) => r.status === 'correct').length;
          setBestScores(saveBestScore(selectedDeck.id, score));
        }
        return next;
      });
    },
    [teamMatch, selectedDeck],
  );

  const handleCommitTeamTurn = useCallback(() => {
    if (!teamMatch || !selectedDeck) return;
    const teamIdx = teamMatch.currentTurnIndex % teamMatch.teams.length;
    const activeTeam = teamMatch.teams[teamIdx];
    const turnScore = roundResults.filter((r) => r.status === 'correct').length;

    const updatedTeams = teamMatch.teams.map((t, i) =>
      i === teamIdx
        ? { ...t, score: t.score + turnScore, roundsPlayed: t.roundsPlayed + 1 }
        : t,
    );

    const nextTurnIndex = teamMatch.currentTurnIndex + 1;
    const totalTurns = teamMatch.teams.length * teamMatch.roundsPerTeam;

    const updatedMatch: TeamMatchState = {
      ...teamMatch,
      teams: updatedTeams,
      currentTurnIndex: nextTurnIndex,
      turnHistory: [
        ...teamMatch.turnHistory,
        {
          turnIndex: teamMatch.currentTurnIndex,
          teamId: activeTeam.id,
          deckTitle: selectedDeck.title,
          score: turnScore,
          results: roundResults,
        },
      ],
    };

    setTeamMatch(updatedMatch);
    if (nextTurnIndex >= totalTurns) {
      setScreen('team-final');
    } else {
      setScreen('team-turn');
    }
  }, [teamMatch, selectedDeck, roundResults]);

  const handleRematch = useCallback(() => {
    if (!teamMatch) return;
    setTeamMatch({
      ...teamMatch,
      teams: teamMatch.teams.map((t) => ({ ...t, score: 0, roundsPlayed: 0 })),
      currentTurnIndex: 0,
      turnHistory: [],
    });
    setScreen('team-turn');
  }, [teamMatch]);

  const activeTeam = teamMatch
    ? teamMatch.teams[teamMatch.currentTurnIndex % teamMatch.teams.length]
    : null;

  return (
    <div className="app-root" data-audience={audience}>
      {screen === 'home' && (
        <HomeScreen
          audience={audience}
          language={language}
          difficulty={difficulty}
          decks={decks}
          settings={settings}
          bestScores={bestScores}
          onChangeAudience={setAudience}
          onChangeLanguage={setLanguage}
          onChangeDifficulty={setDifficulty}
          onSelectDeck={handleSelectDeckFromHome}
          onOpenTeamSetup={() => setTeamModalOpen(true)}
          onOpenSettings={() => setSettingsModalOpen(true)}
        />
      )}

      {screen === 'team-turn' && teamMatch && (
        <TeamTurnBanner
          match={teamMatch}
          decks={decks}
          difficulty={difficulty}
          onSelectDeckForTurn={handleSelectDeckForTeamTurn}
          onExitMatch={() => {
            setTeamMatch(null);
            setScreen('home');
          }}
        />
      )}

      {screen === 'ready' && selectedDeck && (
        <ReadyScreen
          deck={selectedDeck}
          settings={settings}
          activeTeam={activeTeam}
          motionPermission={motionPermission}
          rotationDeg={rotationDeg}
          onChangeRotationDeg={setRotationDeg}
          onMotionPermissionChange={setMotionPermission}
          onStartPlay={handleStartPlay}
          onCancel={() => setScreen(teamMatch ? 'team-turn' : 'home')}
        />
      )}

      {screen === 'play' && selectedDeck && wordQueue.length > 0 && (
        <PlayScreen
          deck={selectedDeck}
          wordQueue={wordQueue}
          settings={settings}
          activeTeam={activeTeam}
          motionPermission={motionPermission}
          rotationDeg={rotationDeg}
          onFinishRound={handleFinishRound}
          onAbort={() => setScreen(teamMatch ? 'team-turn' : 'home')}
        />
      )}

      {screen === 'result' && selectedDeck && (
        <ResultScreen
          deck={selectedDeck}
          results={roundResults}
          teamMatch={teamMatch}
          bestScore={bestScores[selectedDeck.id]}
          isNewBest={isNewBest}
          onToggleResultStatus={handleToggleResultStatus}
          onPlayAgain={() => void prepareDeckAndEnterReady(selectedDeck)}
          onGoHome={() => {
            setTeamMatch(null);
            setScreen('home');
          }}
          onCommitTeamTurn={handleCommitTeamTurn}
        />
      )}

      {screen === 'team-final' && teamMatch && (
        <TeamFinalScreen
          match={teamMatch}
          onRematch={handleRematch}
          onGoHome={() => {
            setTeamMatch(null);
            setScreen('home');
          }}
        />
      )}

      <SettingsModal
        open={settingsModalOpen}
        settings={settings}
        onUpdate={setSettings}
        onResetDefaults={() => setSettings(DEFAULT_SETTINGS)}
        onClose={() => setSettingsModalOpen(false)}
      />

      <TeamSetupModal
        open={teamModalOpen}
        decks={decks}
        language={language}
        onStartMatch={handleStartTeamMatch}
        onClose={() => setTeamModalOpen(false)}
      />
    </div>
  );
}

export default App;
