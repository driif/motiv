import { type MouseEvent, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { prefersReducedMotion } from '../../utils/motion';
import { Burst } from './Burst';

export const POW_WORDS = ['POW!', 'BAM!', 'BOOM!', 'ZAP!', 'WHAM!'];
const tones = ['gold', 'orange', 'green'] as const;

type Pow = { n: number; x: number; y: number; layer: Element };

/** A Burst that pops where the element was clicked, cycling through `words` and the tones. */
export function usePow(words: readonly string[]) {
  const [pow, setPow] = useState<Pow | null>(null);
  const count = useRef(0);

  // Outlives the 0.65s pop. A timer, not animationend: a dialog that closes on the click
  // cancels the animation, and the burst would replay when it opens again.
  useEffect(() => {
    if (!pow) return;
    const timer = setTimeout(() => setPow(null), 700);
    return () => clearTimeout(timer);
  }, [pow]);

  const trigger = (event: MouseEvent<HTMLElement>) => {
    const target = event.currentTarget;
    if (!words.length || target.getAttribute('aria-disabled') === 'true') return;
    if (prefersReducedMotion()) return;
    const rect = target.getBoundingClientRect();
    // A keyboard click has no pointer position (detail 0), so it bursts from the centre.
    const pointer = event.detail > 0;
    setPow({
      n: count.current++,
      x: pointer ? event.clientX : rect.left + rect.width / 2,
      y: pointer ? event.clientY : rect.top + rect.height / 2,
      // Fixed on the page, or in the open modal's top layer, so no scroll box clips it.
      layer: target.closest('dialog, [popover]') ?? target.ownerDocument.body,
    });
  };

  const node =
    pow &&
    words.length > 0 &&
    createPortal(
      <span key={pow.n} className="motiv-comic-pow" style={{ left: pow.x, top: pow.y }}>
        <Burst tone={tones[pow.n % tones.length]}>{words[pow.n % words.length]}</Burst>
      </span>,
      pow.layer,
    );

  return { trigger, node };
}
