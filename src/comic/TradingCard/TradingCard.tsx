import { type ComponentProps, type PointerEvent, type ReactNode, useRef, useState } from 'react';
import { cx } from '../../utils/cx';
import { prefersReducedMotion } from '../../utils/motion';

export interface TradingCardProps extends ComponentProps<'div'> {
  front: ReactNode;
  back: ReactNode;
  flipLabel?: string;
}

export function TradingCard({
  front,
  back,
  flipLabel = 'Flip card',
  className,
  onPointerMove,
  onPointerLeave,
  ...props
}: TradingCardProps) {
  const [flipped, setFlipped] = useState(false);
  const card = useRef<HTMLDivElement>(null);

  const tilt = (x: number, y: number) => {
    const style = card.current?.style;
    style?.setProperty('--_mx', `${x * 100}%`);
    style?.setProperty('--_my', `${y * 100}%`);
    style?.setProperty('--_tx', `${(0.5 - y) * 14}deg`);
    style?.setProperty('--_ty', `${(x - 0.5) * 18}deg`);
  };

  return (
    <div
      {...props}
      className={cx(
        'motiv-comic-trading-card',
        flipped && 'motiv-comic-trading-card--flipped',
        className,
      )}
      onPointerMove={(event: PointerEvent<HTMLDivElement>) => {
        onPointerMove?.(event);
        if (flipped || event.pointerType !== 'mouse' || prefersReducedMotion()) return;
        const box = event.currentTarget.getBoundingClientRect();
        tilt((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height);
      }}
      onPointerLeave={(event: PointerEvent<HTMLDivElement>) => {
        onPointerLeave?.(event);
        tilt(0.5, 0.5);
      }}
    >
      <div ref={card} className="motiv-comic-trading-card__card">
        <div
          className="motiv-comic-trading-card__face motiv-comic-trading-card__face--front"
          inert={flipped}
        >
          {front}
        </div>
        <div
          className="motiv-comic-trading-card__face motiv-comic-trading-card__face--back"
          inert={!flipped}
        >
          {back}
        </div>
      </div>
      <button
        type="button"
        className="motiv-comic-trading-card__flip"
        aria-pressed={flipped}
        onClick={() => {
          tilt(0.5, 0.5);
          setFlipped(!flipped);
        }}
      >
        {flipLabel}
        <span aria-hidden="true"> ↻</span>
      </button>
    </div>
  );
}
