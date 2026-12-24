import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  PlusSquare,
  Share,
  Smartphone,
} from 'lucide-react';
import { soundEngine } from '../engine/soundEngine';
import { isIOSLikeDevice } from '../engine/tiltSensor';
import { DialogShell } from './DialogShell';

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface InstallAppModalProps {
  open: boolean;
  deferredPrompt: BeforeInstallPromptEvent | null;
  onTriggerNativeInstall: () => Promise<void>;
  onClose: () => void;
}

function isInAppBrowser(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return /KAKAOTALK|Instagram|NAVER|FBAN|FBAV|Line\//i.test(ua);
}

export function InstallAppModal({
  open,
  deferredPrompt,
  onTriggerNativeInstall,
  onClose,
}: InstallAppModalProps) {
  const [copied, setCopied] = useState(false);
  const isIOS = isIOSLikeDevice();
  const inApp = isInAppBrowser();
  const currentUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : 'https://soon0506.github.io/up-down/';

  const handleCopyUrl = async () => {
    soundEngine.playTap();
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Safari에 붙여넣을 주소:', currentUrl);
    }
  };

  return (
    <DialogShell open={open} title="홈 화면에 앱처럼 추가" onClose={onClose}>
      <div className="install-stack">
        <div className="install-benefit-banner">
          <Smartphone size={22} aria-hidden="true" />
          <div>
            <strong>주소창 없는 전체화면 + 오프라인 실행</strong>
            <p>한 번만 추가해 두면 비행기·캠핑장에서도 진짜 앱처럼 바로 켜집니다.</p>
          </div>
        </div>

        {/* Native 1-tap install button (Android Chrome / Desktop Chrome) */}
        {deferredPrompt && (
          <button
            type="button"
            className="primary-cta-btn"
            onClick={() => {
              soundEngine.playTap();
              void onTriggerNativeInstall();
            }}
          >
            <Download size={20} aria-hidden="true" />
            지금 바로 홈 화면에 설치하기
          </button>
        )}

        {/* In-app browser warning (KakaoTalk / Instagram / Naver) */}
        {inApp && (
          <div className="inapp-warn-box">
            <div className="inapp-warn-title">
              <ExternalLink size={17} aria-hidden="true" />
              <strong>먼저 Safari(외부 브라우저)로 열어주세요!</strong>
            </div>
            <p>
              카카오톡·인스타그램 안에서는 홈 화면 추가가 막혀 있어요.
              우측 하단/상단 메뉴에서 <strong>「Safari로 열기」</strong>를 누르거나,
              아래 버튼으로 주소를 복사해 Safari에 붙여넣어 주세요.
            </p>
            <button
              type="button"
              className="secondary-cta-btn"
              onClick={() => void handleCopyUrl()}
            >
              {copied ? (
                <>
                  <Check size={17} aria-hidden="true" /> 주소 복사됨! Safari에 붙여넣기
                </>
              ) : (
                <>
                  <Copy size={17} aria-hidden="true" /> 주소 복사하기
                </>
              )}
            </button>
          </div>
        )}

        {/* iPhone Safari 3-step visual guide */}
        <ol className="install-steps">
          <li className="install-step-item">
            <span className="step-num">1</span>
            <div className="step-body">
              <strong>
                {isIOS
                  ? 'Safari 화면 맨 아래 공유 버튼 누르기'
                  : '브라우저 메뉴(⋮ 또는 공유 버튼) 누르기'}
              </strong>
              <p>
                {isIOS ? (
                  <>
                    하단 중앙의 <span className="inline-icon-badge"><Share size={14} aria-hidden="true" /> 공유</span> 아이콘을 탭하세요.
                  </>
                ) : (
                  '브라우저 우측 상단 ⋮ 메뉴를 탭하세요.'
                )}
              </p>
            </div>
          </li>

          <li className="install-step-item">
            <span className="step-num">2</span>
            <div className="step-body">
              <strong>「홈 화면에 추가」 선택하기</strong>
              <p>
                메뉴를 살짝 아래로 내려{' '}
                <span className="inline-icon-badge">
                  <PlusSquare size={14} aria-hidden="true" /> 홈 화면에 추가
                </span>{' '}
                버튼을 누르세요.
              </p>
            </div>
          </li>

          <li className="install-step-item">
            <span className="step-num">3</span>
            <div className="step-body">
              <strong>오른쪽 위 「추가」 누르면 완성!</strong>
              <p>
                바탕화면에 <strong>UP &amp; DOWN</strong> 아이콘이 생기고, 앱으로
                실행하면 이 안내 버튼은 자동으로 사라집니다.
              </p>
            </div>
          </li>
        </ol>

        {isIOS && (
          <p className="ios-policy-note">
            ※ 아이폰(iOS)은 보안 정책상 앱 내부 버튼으로 자동 설치가 불가해, Safari
            공유 메뉴를 한 번만 거쳐야 합니다.
          </p>
        )}
      </div>
    </DialogShell>
  );
}
