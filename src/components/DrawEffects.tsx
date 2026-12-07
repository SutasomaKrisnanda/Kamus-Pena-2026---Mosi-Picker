import { useLayoutEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { SpotlightBeam } from './SpotlightBeam';

type DrawEffectsProps = {
  active: boolean;
  activeId: number | null;
};

type SpotlightRect = {
  top: number;
  left: number;
  width: number;
  height: number;
};

/**
 * Full-viewport draw effects rendered through a portal so no stage container,
 * overflow rule or stacking context can clip the spotlight.
 */
export function DrawEffects({ active, activeId }: DrawEffectsProps) {
  const [rect, setRect] = useState<SpotlightRect | null>(null);

  useLayoutEffect(() => {
    if (!active) {
      return;
    }

    const measure = () => {
      const card = document.querySelector<HTMLElement>('[data-active-card="true"]');
      if (!card) {
        return;
      }

      const { top, left, width, height } = card.getBoundingClientRect();
      setRect({ top, left, width, height });
    };

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [active, activeId]);

  if (!active || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      aria-hidden="true"
      className="fixed inset-0 z-40 overflow-hidden"
    >
      <div className="absolute inset-0 animate-fade-in bg-[radial-gradient(ellipse_at_50%_44%,rgba(18,13,6,0.42)_0%,rgba(18,13,6,0.72)_46%,rgba(18,13,6,0.9)_76%,rgba(10,7,3,0.96)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[42vh] bg-[radial-gradient(ellipse_at_50%_100%,rgba(249,180,73,0.16),transparent_66%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_32%,rgba(0,0,0,0.34)_100%)]" />

      {rect && (
        <div
          className="absolute z-10"
          style={{
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
          }}
        >
          <SpotlightBeam />
        </div>
      )}
    </div>,
    document.body,
  );
}
