import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, SkipForward, X } from 'lucide-react';
import type {
  CategoryDeck,
  GameSettings,
  RoundWordResult,
  TeamPlayer,
  WordItem,
} from '../types/game';
import { soundEngine } from '../engine/soundEngine';
import {
  createTiltListener,
  needsExplicitMotionPermission,
  type MotionPermissionState,
  type TiltAction,
} from '../engine/tiltSensor';
import { acquireScreenWakeLock } from '../engine/wakeLock';
import { LandscapeStage } from './LandscapeStage';

interface PlayScreenProps {
  deck: CategoryDeck;
  wordQueue: WordItem[];
  settings: GameSettings;
  activeTeam: TeamPlayer | null;
  motionPermission: MotionPermissionState;
  rotationDeg: 90 | -90;
  onFinishRound: (results: RoundWordResult[]) => void;
  onAbort: () => void;
}

/**
 * Computes visual character width so Hangul/CJK chars count as 1.0
 * while Latin/digits/spaces count as ~0.58. Keeps both Korean and English
 * words maximally huge without overflowing the landscape forehead stage.
 */
function getWordSizeClass(text: string): string {
  let visualLen = 0;
  for (const ch of text) {
    visualLen += /[\u3131-\uD79D\u4E00-\u9FFF]/.test(ch) ? 1.0 : 0.58;
  }
  if (visualLen <= 3.2) return 'word-size-xxl';
  if (visualLen <= 5.6) return 'word-size-xl';
  if (visualLen <= 8.4) return 'word-size-lg';
  if (visualLen <= 12.5) return 'word-size-md';
  return 'word-size-sm';
}

export function PlayScreen({
  deck,
  wordQueue,
  settings,
  activeTeam,
  motionPermission,
  rotationDeg,
  onFinishRound,
  onAbort,
}: PlayScreenProps) {
  const [timeLeft, setTimeLeft] = useState<number>(settings.durationSec);
  const [wordIndex, setWordIndex] = useState<number>(0);
  const [results, setResults] = useState<RoundWordResult[]>([]);
  const [flash, setFlash] = useState<TiltAction | null>(null);
  const [hasSensorSignal, setHasSensorSignal] = useState<boolean>(false);

  const resultsRef = useRef<RoundWordResult[]>([]);
  const wordIndexRef = useRef<number>(0);
  const finishedRef = useRef<boolean>(false);
  const flashTimerRef = useRef<number | null>(null);
  const lastActionAtRef = useRef<number>(0);

  const lang = deck.language;
  const scoreLabel = lang === 'ko' ? '정답' : lang === 'es' ? 'PUNTOS' : 'SCORE';
  const correctLabel = lang === 'ko' ? '정답!' : lang === 'es' ? '¡CORRECTO!' : 'CORRECT!';
  const passLabel = lang === 'ko' ? '패스' : lang === 'es' ? 'PASO' : 'PASS';
  const currentWord = wordQueue[wordIndex % wordQueue.length];
  const score = results.filter((r) => r.status === 'correct').length;

  // Keep screen awake during play
  useEffect(() => acquireScreenWakeLock(), []);

  const finishNow = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    soundEngine.playTimeUp();
    onFinishRound(resultsRef.current);
  }, [onFinishRound]);

  // Countdown timer (1s interval)
  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        const next = prev - 1;
        if (next <= 0) {
          window.clearInterval(id);
          finishNow();
          return 0;
        }
        if (next <= 5) {
          soundEngine.playWarningTick();
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [finishNow]);

  const handleAction = useCallback(
    (action: TiltAction) => {
      if (finishedRef.current) return;
      const now = performance.now();
      if (now - lastActionAtRef.current < 420) return;
      lastActionAtRef.current = now;

      const idx = wordIndexRef.current;
      const word = wordQueue[idx % wordQueue.length];
      if (!word) return;

      if (action === 'correct') {
        soundEngine.playCorrect();
      } else {
        soundEngine.playPass();
      }

      const entry: RoundWordResult = {
        id: `${idx}-${word.text}`,
        word,
        status: action,
      };
      const updated = [...resultsRef.current, entry];
      resultsRef.current = updated;
      setResults(updated);
      setFlash(action);

      if (flashTimerRef.current !== null) {
        window.clearTimeout(flashTimerRef.current);
      }
      flashTimerRef.current = window.setTimeout(() => {
        setFlash(null);
        wordIndexRef.current = idx + 1;
        setWordIndex(idx + 1);
      }, 620);
    },
    [wordQueue],
  );

  useEffect(() => {
    return () => {
      if (flashTimerRef.current !== null) {
        window.clearTimeout(flashTimerRef.current);
      }
    };
  }, []);

  // Motion tilt listener
  useEffect(() => {
    if (motionPermission === 'denied' || motionPermission === 'unsupported') {
      return;
    }
    if (needsExplicitMotionPermission() && motionPermission !== 'granted') {
      return;
    }

    return createTiltListener({
      sensitivity: settings.sensitivity,
      invertTilt: settings.invertTilt,
      cooldownMs: 700,
      onTelemetry: (t) => {
        if (t.hasSignal) setHasSensorSignal(true);
      },
      onTrigger: (action) => handleAction(action),
    });
  }, [motionPermission, settings.sensitivity, settings.invertTilt, handleAction]);

  // Desktop / external keyboard controls (ArrowDown/Enter = Correct, ArrowUp/Space = Pass)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'Enter') {
        e.preventDefault();
        handleAction('correct');
      } else if (e.key === 'ArrowUp' || e.key === ' ') {
        e.preventDefault();
        handleAction('pass');
      } else if (e.key === 'Escape') {
        onAbort();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleAction, onAbort]);

  const progressPct = Math.max(0, (timeLeft / settings.durationSec) * 100);
  const showTouchButtons =
    settings.touchFallback ||
    motionPermission === 'denied' ||
    motionPermission === 'unsupported' ||
    !hasSensorSignal;

  const stageClass =
    flash === 'correct'
      ? 'play-stage is-flash-correct'
      : flash === 'pass'
        ? 'play-stage is-flash-pass'
        : 'play-stage';

  return (
    <LandscapeStage
      forceLandscape={settings.forceLandscape}
      rotationDeg={rotationDeg}
      className={stageClass}
      style={
        flash
          ? undefined
          : {
              background: `linear-gradient(135deg, ${deck.gradient[0]}, ${deck.gradient[1]})`,
            }
      }
    >
      {/* Top HUD */}
      <div className="play-hud">
        <button
          type="button"
          className="stage-pill-btn play-exit-btn"
          aria-label="라운드 종료"
          onClick={() => {
            soundEngine.playTap();
            onAbort();
          }}
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="timer-wrap">
          <div className={`timer-digits ${timeLeft <= 10 ? 'is-urgent' : ''}`}>
            {timeLeft}
          </div>
          <div className="timer-track" aria-hidden="true">
            <div
              className={`timer-fill ${timeLeft <= 10 ? 'is-urgent' : ''}`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="play-score-pill">
          {activeTeam && (
            <span
              className="play-team-dot"
              style={{ background: activeTeam.color }}
              aria-hidden="true"
            />
          )}
          <span className="play-score-label">{scoreLabel}</span>
          <strong className="play-score-num">{score}</strong>
        </div>
      </div>

      {/* Center Word or Fullscreen Feedback */}
      <div className="play-center" aria-live="polite">
        {flash === 'correct' ? (
          <div className="flash-feedback">
            <div className="flash-icon-circle">
              <Check size={56} strokeWidth={3.5} aria-hidden="true" />
            </div>
            <div className="flash-label">{correctLabel}</div>
          </div>
        ) : flash === 'pass' ? (
          <div className="flash-feedback">
            <div className="flash-icon-circle">
              <SkipForward size={52} strokeWidth={3} aria-hidden="true" />
            </div>
            <div className="flash-label">{passLabel}</div>
          </div>
        ) : (
          <div className="word-card-display">
            <span className="word-deck-tag">
              {deck.emoji} {deck.title}
              {currentWord.difficulty === 1
                ? ' · ★'
                : currentWord.difficulty === 2
                  ? ' · ★★'
                  : ' · ★★★'}
            </span>
            <h1 className={`play-word-text ${getWordSizeClass(currentWord.text)}`}>
              {currentWord.text}
            </h1>
            {deck.language !== 'ko' &&
              settings.showKoreanHint &&
              currentWord.hintKo && (
                <p className="word-ko-hint">{currentWord.hintKo}</p>
              )}
          </div>
        )}
      </div>

      {/* Touch Controls (shown when touchFallback enabled or no accelerometer detected) */}
      {showTouchButtons && !flash && (
        <div className="play-touch-bar">
          <button
            type="button"
            className="touch-action-btn is-pass"
            onClick={() => handleAction('pass')}
          >
            <SkipForward size={20} aria-hidden="true" />
            <span>{passLabel} (↑)</span>
          </button>
          <button
            type="button"
            className="touch-action-btn is-correct"
            onClick={() => handleAction('correct')}
          >
            <Check size={22} aria-hidden="true" />
            <span>{correctLabel} (↓)</span>
          </button>
        </div>
      )}
    </LandscapeStage>
  );
}
