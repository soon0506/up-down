import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import QRCode from 'qrcode';
import { soundEngine } from '../engine/soundEngine';
import { DialogShell } from './DialogShell';

interface ShareQrModalProps {
  open: boolean;
  onClose: () => void;
}

const FALLBACK_SHARE_URL = 'https://soon0506.github.io/up-down/';

function getShareUrl(): string {
  if (typeof window === 'undefined') return FALLBACK_SHARE_URL;
  const { protocol, host, pathname } = window.location;
  if (protocol === 'https:' && !host.startsWith('127.') && !host.startsWith('localhost')) {
    return `${protocol}//${host}${pathname}`;
  }
  return FALLBACK_SHARE_URL;
}

export function ShareQrModal({ open, onClose }: ShareQrModalProps) {
  const shareUrl = useMemo(() => getShareUrl(), []);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    void QRCode.toDataURL(shareUrl, {
      width: 520,
      margin: 2,
      color: {
        dark: '#1E1635',
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        // Ignore QR generation error
      });
    return () => {
      cancelled = true;
    };
  }, [open, shareUrl]);

  const handleCopy = async () => {
    soundEngine.playTap();
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback prompt if clipboard unavailable
      window.prompt('아래 주소를 복사해 공유해 주세요:', shareUrl);
    }
  };

  const handleNativeShare = async () => {
    soundEngine.playTap();
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'UP & DOWN 파티 단어 맞추기',
          text: '무료로 같이 하자! 이마에 폰 대고 위아래로 기울여 맞추는 파티 게임 🎉',
          url: shareUrl,
        });
        return;
      } catch {
        // User canceled share sheet; ignore
        return;
      }
    }
    await handleCopy();
  };

  return (
    <DialogShell open={open} title="QR 코드로 바로 공유" onClose={onClose}>
      <div className="share-stack">
        <p className="share-lead">
          옆 사람 폰 카메라로 아래 QR 코드를 비추면
          <br />
          <strong>앱 설치나 결제 없이 바로 게임이 열립니다!</strong>
        </p>

        <div className="qr-frame">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt="UP & DOWN 게임 바로가기 QR 코드"
              className="qr-image"
            />
          ) : (
            <div className="qr-placeholder">QR 생성 중…</div>
          )}
        </div>

        <code className="share-url-chip">{shareUrl}</code>

        <div className="share-actions">
          <button
            type="button"
            className="secondary-cta-btn"
            onClick={() => void handleCopy()}
          >
            {copied ? (
              <>
                <Check size={18} aria-hidden="true" />
                복사 완료!
              </>
            ) : (
              <>
                <Copy size={18} aria-hidden="true" />
                링크 복사
              </>
            )}
          </button>

          <button
            type="button"
            className="primary-cta-btn"
            onClick={() => void handleNativeShare()}
          >
            <Share2 size={18} aria-hidden="true" />
            카톡·친구에게 공유
          </button>
        </div>
      </div>
    </DialogShell>
  );
}
