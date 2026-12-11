/// <reference types="vite/client" />
import { fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { TradingCard } from './TradingCard';
import css from './TradingCard.css?raw';

function setup(props: Partial<Parameters<typeof TradingCard>[0]> = {}) {
  const view = render(
    <TradingCard
      data-testid="root"
      front={<button type="button">Front action</button>}
      back={<button type="button">Back action</button>}
      {...props}
    />,
  );
  const root = screen.getByTestId('root');
  const card = root.querySelector<HTMLElement>('.motiv-comic-trading-card__card');
  if (!card) throw new Error('missing card');
  vi.spyOn(root, 'getBoundingClientRect').mockReturnValue(
    DOMRect.fromRect({ x: 0, y: 0, width: 200, height: 100 }),
  );
  return { ...view, root, card };
}

const faces = (root: HTMLElement) => [
  root.querySelector('.motiv-comic-trading-card__face--front'),
  root.querySelector('.motiv-comic-trading-card__face--back'),
];

describe('TradingCard', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('shows the front, keeps the back inert and offers a flip toggle', () => {
    const { root } = setup();
    const [front, back] = faces(root);
    expect(front).not.toHaveAttribute('inert');
    expect(back).toHaveAttribute('inert');
    expect(screen.getByRole('button', { name: 'Flip card' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(screen.getByRole('button', { name: 'Front action' })).toBeVisible();
  });

  it('flips to the back and back again', () => {
    const { root } = setup({ flipLabel: 'Turn over' });
    const flip = screen.getByRole('button', { name: 'Turn over' });
    fireEvent.click(flip);
    const [front, back] = faces(root);
    expect(flip).toHaveAttribute('aria-pressed', 'true');
    expect(root).toHaveClass('motiv-comic-trading-card--flipped');
    expect(front).toHaveAttribute('inert');
    expect(back).not.toHaveAttribute('inert');
    fireEvent.click(flip);
    expect(flip).toHaveAttribute('aria-pressed', 'false');
    expect(back).toHaveAttribute('inert');
  });

  it('tilts toward a mouse pointer and settles when it leaves', () => {
    const onPointerMove = vi.fn();
    const { root, card } = setup({ onPointerMove });
    fireEvent.pointerMove(root, { pointerType: 'mouse', clientX: 150, clientY: 25 });
    expect(onPointerMove).toHaveBeenCalledOnce();
    expect(card.style.getPropertyValue('--_mx')).toBe('75%');
    expect(card.style.getPropertyValue('--_my')).toBe('25%');
    expect(card.style.getPropertyValue('--_ty')).toBe('4.5deg');
    expect(card.style.getPropertyValue('--_tx')).toBe('3.5deg');
    fireEvent.pointerLeave(root);
    expect(card.style.getPropertyValue('--_ty')).toBe('0deg');
    expect(card.style.getPropertyValue('--_mx')).toBe('50%');
  });

  it('does not tilt for touch, under reduced motion or while flipped', () => {
    const { root, card } = setup();
    fireEvent.pointerMove(root, { pointerType: 'touch', clientX: 150, clientY: 25 });
    expect(card.style.getPropertyValue('--_ty')).toBe('');

    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    fireEvent.pointerMove(root, { pointerType: 'mouse', clientX: 150, clientY: 25 });
    expect(card.style.getPropertyValue('--_ty')).toBe('');
    vi.unstubAllGlobals();

    fireEvent.click(screen.getByRole('button', { name: 'Flip card' }));
    fireEvent.pointerMove(root, { pointerType: 'mouse', clientX: 150, clientY: 25 });
    expect(card.style.getPropertyValue('--_ty')).toBe('0deg');
  });

  it('spreads props, merges className and passes ref to the root', () => {
    const ref = createRef<HTMLDivElement>();
    render(<TradingCard ref={ref} className="mine" id="card" front="F" back="B" />);
    expect(ref.current).toHaveClass('motiv-comic-trading-card', 'mine');
    expect(ref.current).toHaveAttribute('id', 'card');
  });

  it('drops the flip transition under reduced motion', () => {
    expect(css).toMatch(/prefers-reduced-motion: reduce[\s\S]*__card[\s\S]*transition: none/);
  });
});
