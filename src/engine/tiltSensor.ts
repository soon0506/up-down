import type { TiltSensitivity } from '../types/game';

export type MotionPermissionState = 'unknown' | 'granted' | 'denied' | 'unsupported';
export type TiltAction = 'correct' | 'pass';
export type TiltZone = 'neutral' | 'down' | 'up';

export interface TiltTelemetry {
  normX: number;
  normY: number;
  normZ: number;
  zone: TiltZone;
  isLandscapeVertical: boolean;
  landscapeRotationDeg: 90 | -90;
  hasSignal: boolean;
}

interface DeviceMotionEventWithPermission {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

export function isIOSLikeDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return (
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

export function needsExplicitMotionPermission(): boolean {
  if (typeof window === 'undefined' || typeof DeviceMotionEvent === 'undefined') {
    return false;
  }
  const dme = DeviceMotionEvent as unknown as DeviceMotionEventWithPermission;
  return typeof dme.requestPermission === 'function';
}

export function isMotionSensorSupported(): boolean {
  return typeof window !== 'undefined' && 'DeviceMotionEvent' in window;
}

/**
 * Must be invoked directly inside a user gesture (click/tap) on iOS 13+.
 */
export async function requestMotionPermission(): Promise<MotionPermissionState> {
  if (!isMotionSensorSupported()) {
    return 'unsupported';
  }
  const dme = DeviceMotionEvent as unknown as DeviceMotionEventWithPermission;
  if (typeof dme.requestPermission === 'function') {
    try {
      const result = await dme.requestPermission();
      return result === 'granted' ? 'granted' : 'denied';
    } catch {
      return 'denied';
    }
  }
  return 'granted';
}

export function getThresholds(sensitivity: TiltSensitivity): {
  trigger: number;
  neutral: number;
} {
  switch (sensitivity) {
    case 'high':
      return { trigger: 5.3, neutral: 2.8 };
    case 'low':
      return { trigger: 7.5, neutral: 3.6 };
    case 'normal':
    default:
      return { trigger: 6.4, neutral: 3.2 };
  }
}

export interface TiltControllerOptions {
  sensitivity: TiltSensitivity;
  invertTilt: boolean;
  cooldownMs?: number;
  onTrigger?: (action: TiltAction) => void;
  onTelemetry?: (telemetry: TiltTelemetry) => void;
}

/**
 * Gravity-vector tilt controller with EMA smoothing and neutral-return hysteresis.
 * Normalized convention (both iOS & Android):
 *   normZ ≈  0.0  -> vertical screen facing friends (neutral)
 *   normZ ≈ -9.8  -> screen facing floor (nod head DOWN -> default CORRECT)
 *   normZ ≈ +9.8  -> screen facing ceiling (tilt head UP -> default PASS)
 */
export function createTiltListener(options: TiltControllerOptions): () => void {
  const {
    sensitivity,
    invertTilt,
    cooldownMs = 700,
    onTrigger,
    onTelemetry,
  } = options;

  const { trigger, neutral } = getThresholds(sensitivity);
  const axisSign = isIOSLikeDevice() ? -1 : 1;

  let smoothX = 0;
  let smoothY = 0;
  let smoothZ = 0;
  let initialized = false;
  let armed = false;
  let cooldownUntil = 0;
  let lastRotationDeg: 90 | -90 = 90;

  const alpha = 0.36;

  const handleMotion = (event: DeviceMotionEvent) => {
    const acc = event.accelerationIncludingGravity;
    if (!acc || acc.x === null || acc.y === null || acc.z === null) {
      return;
    }

    const rawX = acc.x * axisSign;
    const rawY = acc.y * axisSign;
    const rawZ = acc.z * axisSign;

    if (!initialized) {
      smoothX = rawX;
      smoothY = rawY;
      smoothZ = rawZ;
      initialized = true;
    } else {
      smoothX = smoothX + alpha * (rawX - smoothX);
      smoothY = smoothY + alpha * (rawY - smoothY);
      smoothZ = smoothZ + alpha * (rawZ - smoothZ);
    }

    if (smoothX > 4.2) {
      lastRotationDeg = 90;
    } else if (smoothX < -4.2) {
      lastRotationDeg = -90;
    }

    const absZ = Math.abs(smoothZ);
    const zone: TiltZone =
      smoothZ <= -trigger ? 'down' : smoothZ >= trigger ? 'up' : 'neutral';

    const isLandscapeVertical =
      Math.abs(smoothX) > 6.2 && Math.abs(smoothY) < 4.8 && absZ < 4.2;

    onTelemetry?.({
      normX: smoothX,
      normY: smoothY,
      normZ: smoothZ,
      zone,
      isLandscapeVertical,
      landscapeRotationDeg: lastRotationDeg,
      hasSignal: true,
    });

    const now = performance.now();
    if (now < cooldownUntil) {
      return;
    }

    if (!armed) {
      if (absZ <= neutral) {
        armed = true;
      }
      return;
    }

    if (smoothZ <= -trigger) {
      armed = false;
      cooldownUntil = now + cooldownMs;
      onTrigger?.(invertTilt ? 'pass' : 'correct');
    } else if (smoothZ >= trigger) {
      armed = false;
      cooldownUntil = now + cooldownMs;
      onTrigger?.(invertTilt ? 'correct' : 'pass');
    }
  };

  window.addEventListener('devicemotion', handleMotion, { passive: true });
  return () => {
    window.removeEventListener('devicemotion', handleMotion);
  };
}
