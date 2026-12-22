import { useEffect, useRef, useState } from 'react';
import { Pause, Play, MoveHorizontal } from 'lucide-react';
import { useReducedMotion } from './hooks/useReducedMotion';

export function Sculpture() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const angle = useRef(0);
  const still = reduced || paused;
  useEffect(() => {
    const surface = canvas.current;
    if (!surface) return;
    let dispose: (() => void) | undefined;
    let active = true;
    import('./knot').then(({ mount }) => {
      if (active) dispose = mount(surface, angle);
    });
    return () => {
      active = false;
      dispose?.();
    };
  }, []);
  return (
    <div className="art" data-paused={still}>
      <div className="stage">
        <canvas
          ref={canvas}
          tabIndex={0}
          role="img"
          aria-label="Copper trefoil sculpture. Drag or use the left and right arrow keys to rotate."
        />
      </div>
      <img
        className="hero-portrait"
        src="/Sabir.webp"
        width={992}
        height={1030}
        fetchPriority="high"
        alt="Sabir Ali"
      />
      <div className="caption">
        <span>
          <MoveHorizontal /> Drag to rotate
        </span>
        {!reduced && (
          <button
            aria-label={paused ? 'Play sculpture' : 'Pause sculpture'}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
        )}
      </div>
    </div>
  );
}
