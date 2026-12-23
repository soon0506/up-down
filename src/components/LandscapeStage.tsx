import { useEffect, useState, type ReactNode } from 'react';

interface LandscapeStageProps {
  forceLandscape: boolean;
  rotationDeg: 90 | -90;
  className?: string;
  style?: React.CSSProperties;
  children: ReactNode;
}

/**
 * Renders a fullscreen landscape play stage.
 * - If device is already in native landscape (width >= height), fills 100dvw x 100dvh.
 * - If device is locked in portrait (height > width) and forceLandscape is true,
 *   rotates the stage by +/-90deg via CSS so iPhone Portrait Lock users can still
 *   hold the phone sideways on their forehead with upright horizontal words.
 */
export function LandscapeStage({
  forceLandscape,
  rotationDeg,
  className = '',
  style,
  children,
}: LandscapeStageProps) {
  const [isPortraitViewport, setIsPortraitViewport] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.innerHeight > window.innerWidth
      : false,
  );

  useEffect(() => {
    const update = () => {
      setIsPortraitViewport(window.innerHeight > window.innerWidth);
    };
    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
    };
  }, []);

  const shouldRotate = forceLandscape && isPortraitViewport;

  return (
    <div
      className={`landscape-outer ${shouldRotate ? 'is-css-rotated' : ''}`}
      data-rotation={shouldRotate ? rotationDeg : 0}
    >
      <div
        className={`landscape-inner ${shouldRotate ? (rotationDeg === 90 ? 'rot-90' : 'rot-neg-90') : ''} ${className}`}
        style={style}
      >
        {children}
      </div>
    </div>
  );
}
