import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface DialogShellProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

/**
 * Native <dialog> modal adhering to modern-web-guidance:
 * - Uses showModal() for built-in top layer, focus trapping, Esc dismissal, and inert background.
 * - Avoids redundant role="dialog" / aria-modal.
 * - Includes pointerdown/pointerup outside-click fallback for Safari where closedby="any" is unsupported.
 */
export function DialogShell({ open, title, onClose, children }: DialogShellProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = `dialog-title-${title.replace(/\s+/g, '-')}`;

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;

    if (open && !el.open) {
      el.showModal();
    } else if (!open && el.open) {
      el.close();
    }
  }, [open]);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;

    const handleClose = () => {
      el.returnValue = '';
      onClose();
    };
    el.addEventListener('close', handleClose);

    // Safari fallback for closedby="any" light dismiss
    let cleanupFallback: (() => void) | undefined;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e) && el.open) {
          el.close();
        }
        pressedOutside = false;
      };
      el.addEventListener('pointerdown', onDown);
      el.addEventListener('pointerup', onUp);
      cleanupFallback = () => {
        el.removeEventListener('pointerdown', onDown);
        el.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      el.removeEventListener('close', handleClose);
      cleanupFallback?.();
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      className="party-dialog"
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="dialog-header">
        <h1 id={titleId} className="dialog-title">
          {title}
        </h1>
        <form method="dialog">
          <button
            type="submit"
            className="icon-circle-btn"
            aria-label="닫기"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </form>
      </div>
      <div className="dialog-body">{children}</div>
    </dialog>
  );
}
