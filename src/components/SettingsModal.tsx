import { Volume2, Smartphone, RotateCcw } from 'lucide-react';
import type { GameSettings, TiltSensitivity } from '../types/game';
import { soundEngine } from '../engine/soundEngine';
import { DialogShell } from './DialogShell';

interface SettingsModalProps {
  open: boolean;
  settings: GameSettings;
  onUpdate: (next: GameSettings) => void;
  onResetDefaults: () => void;
  onClose: () => void;
}

const DURATIONS: Array<60 | 90 | 120> = [60, 90, 120];
const SENSITIVITIES: Array<{ value: TiltSensitivity; label: string }> = [
  { value: 'low', label: '둔감' },
  { value: 'normal', label: '보통' },
  { value: 'high', label: '민감' },
];

export function SettingsModal({
  open,
  settings,
  onUpdate,
  onResetDefaults,
  onClose,
}: SettingsModalProps) {
  const patch = (partial: Partial<GameSettings>) => {
    soundEngine.playTap();
    onUpdate({ ...settings, ...partial });
  };

  const handleSoundTest = () => {
    soundEngine.unlock();
    soundEngine.setEnabled(true);
    soundEngine.playCorrect();
  };

  return (
    <DialogShell open={open} title="게임 설정" onClose={onClose}>
      <div className="settings-stack">
        {/* Round duration */}
        <div className="setting-group">
          <div className="setting-label-row">
            <span className="setting-label">라운드 제한 시간</span>
            <span className="setting-hint">{settings.durationSec}초</span>
          </div>
          <div className="segmented-row">
            {DURATIONS.map((sec) => (
              <button
                key={sec}
                type="button"
                className={`seg-btn ${settings.durationSec === sec ? 'is-active' : ''}`}
                onClick={() => patch({ durationSec: sec })}
              >
                {sec}초
              </button>
            ))}
          </div>
        </div>

        {/* Tilt Sensitivity */}
        <div className="setting-group">
          <div className="setting-label-row">
            <span className="setting-label">기울기 센서 민감도</span>
            <span className="setting-hint">
              {settings.sensitivity === 'high'
                ? '살짝만 기울여도 인식'
                : settings.sensitivity === 'low'
                  ? '확실히 기울여야 인식'
                  : '아이폰 기본 권장'}
            </span>
          </div>
          <div className="segmented-row">
            {SENSITIVITIES.map((item) => (
              <button
                key={item.value}
                type="button"
                className={`seg-btn ${settings.sensitivity === item.value ? 'is-active' : ''}`}
                onClick={() => patch({ sensitivity: item.value })}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Toggles */}
        <div className="setting-toggle-list">
          <label className="toggle-row">
            <div>
              <div className="setting-label">효과음 켜기</div>
              <div className="setting-sub">정답·패스·카운트다운 사운드 (무음 스위치 해제 권장)</div>
            </div>
            <input
              type="checkbox"
              className="party-switch"
              checked={settings.soundEnabled}
              onChange={(e) => patch({ soundEnabled: e.target.checked })}
            />
          </label>

          <button
            type="button"
            className="sound-test-btn"
            onClick={handleSoundTest}
          >
            <Volume2 size={18} aria-hidden="true" />
            효과음 소리 테스트 (딩동!)
          </button>

          <label className="toggle-row">
            <div>
              <div className="setting-label">외국어(EN/ES) 한글 뜻 힌트</div>
              <div className="setting-sub">English · Español 단어 아래 작은 한글 뜻 함께 표시</div>
            </div>
            <input
              type="checkbox"
              className="party-switch"
              checked={settings.showKoreanHint}
              onChange={(e) => patch({ showKoreanHint: e.target.checked })}
            />
          </label>

          <label className="toggle-row">
            <div>
              <div className="setting-label">기울기 방향 반전</div>
              <div className="setting-sub">
                {settings.invertTilt
                  ? '현재: 위로 들기 = 정답 / 아래로 숙이기 = 패스'
                  : '기본: 아래로 숙이기 = 정답 / 위로 들기 = 패스'}
              </div>
            </div>
            <input
              type="checkbox"
              className="party-switch"
              checked={settings.invertTilt}
              onChange={(e) => patch({ invertTilt: e.target.checked })}
            />
          </label>

          <label className="toggle-row">
            <div>
              <div className="setting-label">회전 잠금 자동 가로 보정</div>
              <div className="setting-sub">아이폰 세로 고정이 켜져 있어도 자동으로 가로 화면 표시</div>
            </div>
            <input
              type="checkbox"
              className="party-switch"
              checked={settings.forceLandscape}
              onChange={(e) => patch({ forceLandscape: e.target.checked })}
            />
          </label>

          <label className="toggle-row">
            <div>
              <div className="setting-label">화면 터치 버튼 함께 표시</div>
              <div className="setting-sub">기울기 대신 손으로 탭해서 정답/패스 조작 가능</div>
            </div>
            <input
              type="checkbox"
              className="party-switch"
              checked={settings.touchFallback}
              onChange={(e) => patch({ touchFallback: e.target.checked })}
            />
          </label>
        </div>

        {/* iPhone Home Screen PWA Tip */}
        <div className="pwa-tip-box">
          <div className="pwa-tip-head">
            <Smartphone size={18} aria-hidden="true" />
            <strong>아이폰 앱처럼 설치하는 법</strong>
          </div>
          <p>
            Safari 하단 <strong>공유 버튼(□↑)</strong> → <strong>「홈 화면에 추가」</strong>를
            누르면 주소창 없는 전체화면 앱으로 실행되며, 비행기·캠핑장 등 오프라인에서도 그대로 작동합니다.
          </p>
        </div>

        <button
          type="button"
          className="ghost-reset-btn"
          onClick={() => {
            soundEngine.playTap();
            onResetDefaults();
          }}
        >
          <RotateCcw size={16} aria-hidden="true" />
          기본 설정으로 초기화
        </button>
      </div>
    </DialogShell>
  );
}
