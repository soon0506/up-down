import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Play,
  RotateCw,
  Smartphone,
} from 'lucide-react';
import type { CategoryDeck, GameSettings, TeamPlayer } from '../types/game';
import { soundEngine } from '../engine/soundEngine';
import {
  createTiltListener,
  needsExplicitMotionPermission,
  requestMotionPermission,
  type MotionPermissionState,
  type TiltTelemetry,
} from '../engine/tiltSensor';
import { acquireScreenWakeLock } from '../engine/wakeLock';
import { LandscapeStage } from './LandscapeStage';

interface ReadyScreenProps {
  deck: CategoryDeck;
  settings: GameSettings;
  activeTeam: TeamPlayer | null;
  motionPermission: MotionPermissionState;
  rotationDeg: 90 | -90;
  onChangeRotationDeg: (deg: 90 | -90) => void;
  onMotionPermissionChange: (state: MotionPermissionState) => void;
  onStartPlay: () => void;
  onCancel: () => void;
}

export function ReadyScreen({
  deck,
  settings,
  activeTeam,
  motionPermission,
  rotationDeg,
  onChangeRotationDeg,
  onMotionPermissionChange,
  onStartPlay,
  onCancel,
}: ReadyScreenProps) {
  const [countdown, setCountdown] = useState<number | null>(null);
  const [telemetry, setTelemetry] = useState<TiltTelemetry | null>(null);
  const [holdProgress, setHoldProgress] = useState<number>(0);
  const holdStartRef = useRef<number | null>(null);
  const manualFlipLockRef = useRef<boolean>(false);

  const lang = deck.language;
  const showPermissionBtn =
    needsExplicitMotionPermission() && motionPermission !== 'granted';

  // Keep screen awake on Ready screen
  useEffect(() => acquireScreenWakeLock(), []);

  // Listen to motion sensor for live calibration + auto-start on forehead vertical hold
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
      onTelemetry: (t) => {
        setTelemetry(t);
        if (!manualFlipLockRef.current && t.landscapeRotationDeg !== rotationDeg) {
          onChangeRotationDeg(t.landscapeRotationDeg);
        }
      },
    });
  }, [
    motionPermission,
    settings.sensitivity,
    settings.invertTilt,
    rotationDeg,
    onChangeRotationDeg,
  ]);

  // Auto-start detection when phone is held vertically in landscape on forehead
  useEffect(() => {
    if (countdown !== null) return;
    if (!telemetry?.hasSignal) {
      holdStartRef.current = null;
      setHoldProgress(0);
      return;
    }

    if (telemetry.isLandscapeVertical) {
      if (holdStartRef.current === null) {
        holdStartRef.current = performance.now();
      }
      const elapsed = performance.now() - holdStartRef.current;
      const ratio = Math.min(1, elapsed / 850);
      setHoldProgress(ratio);
      if (ratio >= 1) {
        soundEngine.unlock();
        setCountdown(3);
      }
    } else {
      holdStartRef.current = null;
      setHoldProgress(0);
    }
  }, [telemetry, countdown]);

  // Countdown tick timer
  useEffect(() => {
    if (countdown === null) return;

    if (countdown > 0) {
      soundEngine.playCountdownTick(countdown);
      const timer = window.setTimeout(() => {
        setCountdown(countdown - 1);
      }, 900);
      return () => window.clearTimeout(timer);
    }

    soundEngine.playGo();
    const goTimer = window.setTimeout(() => {
      onStartPlay();
    }, 350);
    return () => window.clearTimeout(goTimer);
  }, [countdown, onStartPlay]);

  const handleRequestPermission = async () => {
    soundEngine.unlock();
    soundEngine.playTap();
    const state = await requestMotionPermission();
    onMotionPermissionChange(state);
  };

  const handleManualStart = () => {
    soundEngine.unlock();
    if (countdown === null) {
      setCountdown(3);
    }
  };

  const correctWord = lang === 'ko' ? '정답!' : lang === 'es' ? '¡CORRECTO!' : 'CORRECT!';
  const passWord = lang === 'ko' ? '패스' : lang === 'es' ? 'PASO' : 'PASS';
  const readyEyebrow =
    countdown !== null && countdown > 0
      ? lang === 'ko'
        ? '준비하세요!'
        : lang === 'es'
          ? '¡PREPÁRATE!'
          : 'GET READY!'
      : lang === 'ko'
        ? '시작!'
        : lang === 'es'
          ? '¡YA!'
          : 'GO!';

  const downLabel = settings.invertTilt ? passWord : correctWord;
  const upLabel = settings.invertTilt ? correctWord : passWord;

  return (
    <LandscapeStage
      forceLandscape={settings.forceLandscape}
      rotationDeg={rotationDeg}
      className="ready-stage"
      style={{
        background: `linear-gradient(135deg, ${deck.gradient[0]}, ${deck.gradient[1]})`,
      }}
    >
      {/* Top chrome */}
      <div className="stage-top-bar">
        <button
          type="button"
          className="stage-pill-btn"
          onClick={() => {
            soundEngine.playTap();
            onCancel();
          }}
        >
          <ArrowLeft size={18} aria-hidden="true" />
          <span>뒤로</span>
        </button>

        <div className="stage-center-badges">
          {activeTeam && (
            <span
              className="stage-team-pill"
              style={{ background: activeTeam.color }}
            >
              {activeTeam.name}
            </span>
          )}
          <span className="stage-deck-pill">
            {deck.emoji} {deck.title}
          </span>
        </div>

        <button
          type="button"
          className="stage-pill-btn"
          aria-label="가로 방향 180도 뒤집기"
          onClick={() => {
            soundEngine.playTap();
            manualFlipLockRef.current = true;
            onChangeRotationDeg(rotationDeg === 90 ? -90 : 90);
          }}
        >
          <RotateCw size={18} aria-hidden="true" />
          <span>방향</span>
        </button>
      </div>

      {/* Main Ready Content or Countdown */}
      {countdown !== null ? (
        <div className="countdown-center" aria-live="assertive">
          <span className="countdown-eyebrow">{readyEyebrow}</span>
          <div key={countdown} className="countdown-number">
            {countdown > 0 ? countdown : lang === 'es' ? '¡YA!' : 'GO!'}
          </div>
        </div>
      ) : (
        <div className="ready-center">
          <div className="ready-main-copy">
            <div className="forehead-badge">
              <Smartphone size={28} aria-hidden="true" />
              <span>
                {telemetry?.isLandscapeVertical
                  ? '좋아요! 그대로 유지하면 자동 시작…'
                  : '폰을 가로로 돌려 이마에 대세요!'}
              </span>
            </div>

            {holdProgress > 0 && (
              <div className="auto-hold-bar" aria-hidden="true">
                <div
                  className="auto-hold-fill"
                  style={{ width: `${Math.round(holdProgress * 100)}%` }}
                />
              </div>
            )}

            <div className="tilt-guide-pills">
              <div className={`guide-chip ${settings.invertTilt ? 'is-pass' : 'is-correct'}`}>
                <ArrowDown size={18} aria-hidden="true" />
                <span>아래로 숙이기 = {downLabel}</span>
              </div>
              <div className={`guide-chip ${settings.invertTilt ? 'is-correct' : 'is-pass'}`}>
                <ArrowUp size={18} aria-hidden="true" />
                <span>위로 젖히기 = {upLabel}</span>
              </div>
            </div>
          </div>

          <div className="ready-actions">
            {showPermissionBtn && (
              <button
                type="button"
                className="ready-permission-btn"
                onClick={handleRequestPermission}
              >
                📱 기울기 센서 권한 허용하기 (iPhone 필수)
              </button>
            )}

            {motionPermission === 'denied' && (
              <p className="sensor-warn-text">
                센서 권한이 거부되어 화면 터치 모드로 플레이됩니다.
              </p>
            )}

            <button
              type="button"
              className="ready-go-btn"
              onClick={handleManualStart}
            >
              <Play size={22} fill="currentColor" aria-hidden="true" />
              <span>바로 시작 (3초 카운트)</span>
            </button>

            {telemetry?.hasSignal && (
              <div className="sensor-live-pill">
                <span className="sensor-dot" aria-hidden="true" />
                <span>
                  센서 연결됨 ·{' '}
                  {telemetry.zone === 'down'
                    ? '아래 기울임 감지!'
                    : telemetry.zone === 'up'
                      ? '위 기울임 감지!'
                      : '정면 대기 중'}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </LandscapeStage>
  );
}
