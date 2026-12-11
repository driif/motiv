import { type MouseEvent, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../utils/motion';
import { Burst } from './Burst';

export const POW_WORDS = ['POW!', 'BAM!', 'BOOM!', 'ZAP!', 'WHAM!'];
const tones = ['gold', 'orange', 'green'] as const;

/** A Burst that pops where the element was clicked, cycling through `words` and the tones. */
export function usePow(words: readonly string[]) {
  const [pow, setPow] = useState<{ n: number; x: number; y: number } | null>(null);
  const count = useRef(0);

  const trigger = (event: MouseEvent<HTMLElement>) => {
    if (!words.length || prefersReducedMotion()) return;
    const rect = event.currentTarget.getBoundingClientRect();
    // A keyboard click has no pointer position (detail 0), so it bursts from the centre.
    const pointer = event.detail > 0;
    setPow({
      n: count.current++,
      x: pointer ? event.clientX - rect.left : rect.width / 2,
      y: pointer ? event.clientY - rect.top : rect.height / 2,
    });
  };

  const node = pow && words.length > 0 && (
    <span
      key={pow.n}
      className="motiv-comic-pow"
      style={{ left: pow.x, top: pow.y }}
      onAnimationEnd={() => setPow(null)}
    >
      <Burst tone={tones[pow.n % tones.length]}>{words[pow.n % words.length]}</Burst>
    </span>
  );

  return { trigger, node };
}
