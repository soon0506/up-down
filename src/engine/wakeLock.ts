interface WakeLockSentinelLike {
  released: boolean;
  release: () => Promise<void>;
}

interface NavigatorWithWakeLock {
  wakeLock?: {
    request: (type: 'screen') => Promise<WakeLockSentinelLike>;
  };
}

/**
 * Keeps the screen awake during Ready/Play screens (supported on iOS Safari 16.4+).
 * Returns a cleanup function that releases the lock.
 */
export function acquireScreenWakeLock(): () => void {
  let active = true;
  let sentinel: WakeLockSentinelLike | null = null;

  const requestLock = async () => {
    if (!active || document.visibilityState !== 'visible') return;
    const nav = navigator as unknown as NavigatorWithWakeLock;
    if (!nav.wakeLock) return;
    try {
      sentinel = await nav.wakeLock.request('screen');
    } catch {
      // Ignore permission/battery-saver rejections silently
    }
  };

  const handleVisibility = () => {
    if (document.visibilityState === 'visible' && active) {
      void requestLock();
    }
  };

  void requestLock();
  document.addEventListener('visibilitychange', handleVisibility);

  return () => {
    active = false;
    document.removeEventListener('visibilitychange', handleVisibility);
    if (sentinel && !sentinel.released) {
      void sentinel.release().catch(() => {});
    }
  };
}
