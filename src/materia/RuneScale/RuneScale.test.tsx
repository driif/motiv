import { fireEvent, render, screen } from '@testing-library/react';
import { createRef, useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { RuneScale } from './RuneScale';

const captured = new Set<number>();

beforeEach(() => {
  HTMLElement.prototype.setPointerCapture = vi.fn((id: number) => captured.add(id));
  HTMLElement.prototype.hasPointerCapture = vi.fn((id: number) => captured.has(id));
});

afterEach(() => {
  captured.clear();
  delete (HTMLElement.prototype as Partial<HTMLElement>).setPointerCapture;
  delete (HTMLElement.prototype as Partial<HTMLElement>).hasPointerCapture;
});

// Lays the stones out 10px apart from x = 0, as a browser would.
function layOut(slider: HTMLElement) {
  slider.querySelectorAll('.motiv-materia-rune-scale__stone').forEach((stone, i) => {
    stone.getBoundingClientRect = () => ({ left: i * 10 }) as DOMRect;
  });
}

describe('RuneScale', () => {
  it('is one slider with 20 hidden stones and English defaults', () => {
    const { container } = render(<RuneScale />);
    const slider = screen.getByRole('slider', { name: 'Intensity' });
    expect(slider).toHaveClass('motiv-materia-rune-scale');
    expect(slider).toHaveAttribute('tabindex', '0');
    expect(slider).toHaveAttribute('aria-valuemin', '0');
    expect(slider).toHaveAttribute('aria-valuemax', '20');
    expect(slider).toHaveAttribute('aria-valuenow', '0');
    expect(slider).toHaveAttribute('aria-valuetext', '0 of 20');
    const stones = container.querySelectorAll('.motiv-materia-rune-scale__stone');
    expect(stones).toHaveLength(20);
    for (const stone of stones) expect(stone).toHaveAttribute('aria-hidden', 'true');
  });

  it('lights the stones up to the value and marks the highest one', () => {
    const { container } = render(<RuneScale defaultValue={3} max={5} />);
    const stones = [...container.querySelectorAll('.motiv-materia-rune-scale__stone')];
    expect(stones.map((s) => s.hasAttribute('data-lit'))).toEqual([true, true, true, false, false]);
    expect(stones.map((s) => s.hasAttribute('data-crest'))).toEqual([
      false,
      false,
      true,
      false,
      false,
    ]);
  });

  it('gives every stone a rune, cycling past the table', () => {
    const { container } = render(<RuneScale max={24} />);
    const runes = [...container.querySelectorAll('.motiv-materia-rune-scale__groove')].map((p) =>
      p.getAttribute('d'),
    );
    expect(new Set(runes.slice(0, 20)).size).toBe(20);
    expect(runes[20]).toBe(runes[0]);
  });

  it('moves with arrows, PageUp/PageDown, Home and End', () => {
    const onValueChange = vi.fn();
    render(<RuneScale defaultValue={5} onValueChange={onValueChange} />);
    const slider = screen.getByRole('slider');
    const press = (key: string) => fireEvent.keyDown(slider, { key });
    press('ArrowRight');
    expect(slider).toHaveAttribute('aria-valuenow', '6');
    press('ArrowDown');
    press('ArrowLeft');
    expect(slider).toHaveAttribute('aria-valuenow', '4');
    press('ArrowUp');
    expect(slider).toHaveAttribute('aria-valuenow', '5');
    press('PageUp');
    expect(slider).toHaveAttribute('aria-valuenow', '7');
    press('PageDown');
    press('PageDown');
    expect(slider).toHaveAttribute('aria-valuenow', '3');
    press('End');
    expect(slider).toHaveAttribute('aria-valuenow', '20');
    press('ArrowRight');
    expect(slider).toHaveAttribute('aria-valuenow', '20');
    press('Home');
    expect(slider).toHaveAttribute('aria-valuenow', '0');
    press('ArrowLeft');
    expect(onValueChange.mock.calls.map(([v]) => v)).toEqual([6, 5, 4, 5, 7, 5, 3, 20, 0]);
  });

  it('sets the value from a click and follows a captured drag', () => {
    const onValueChange = vi.fn();
    render(<RuneScale max={10} onValueChange={onValueChange} />);
    const slider = screen.getByRole('slider');
    layOut(slider);
    fireEvent.pointerMove(slider, { pointerId: 1, clientX: 45 });
    expect(onValueChange).not.toHaveBeenCalled();
    fireEvent.pointerDown(slider, { pointerId: 1, button: 0, clientX: 32 });
    expect(slider.setPointerCapture).toHaveBeenCalledWith(1);
    expect(slider).toHaveAttribute('aria-valuenow', '4');
    fireEvent.pointerMove(slider, { pointerId: 1, clientX: 71 });
    expect(slider).toHaveAttribute('aria-valuenow', '8');
    fireEvent.pointerMove(slider, { pointerId: 1, clientX: -5 });
    expect(slider).toHaveAttribute('aria-valuenow', '0');
    expect(onValueChange.mock.calls.map(([v]) => v)).toEqual([4, 8, 0]);
  });

  it('is controlled by value', () => {
    function Controlled() {
      const [value, setValue] = useState(2);
      return <RuneScale value={value} max={4} onValueChange={setValue} label="Heat" />;
    }
    render(<Controlled />);
    const slider = screen.getByRole('slider', { name: 'Heat' });
    fireEvent.keyDown(slider, { key: 'ArrowRight' });
    expect(slider).toHaveAttribute('aria-valuenow', '3');
    expect(slider).toHaveAttribute('aria-valuetext', '3 of 4');
  });

  it('does not move a controlled value without onValueChange', () => {
    render(<RuneScale value={2} />);
    const slider = screen.getByRole('slider');
    fireEvent.keyDown(slider, { key: 'End' });
    expect(slider).toHaveAttribute('aria-valuenow', '2');
  });

  it('uses valueText for the spoken value', () => {
    render(<RuneScale defaultValue={7} valueText={(v, max) => `Level ${v}/${max}`} />);
    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuetext', 'Level 7/20');
  });

  it('ignores keys and pointer when disabled and leaves the tab order', () => {
    const onValueChange = vi.fn();
    render(<RuneScale disabled defaultValue={3} onValueChange={onValueChange} />);
    const slider = screen.getByRole('slider');
    expect(slider).toHaveAttribute('aria-disabled', 'true');
    expect(slider).not.toHaveAttribute('tabindex');
    layOut(slider);
    fireEvent.keyDown(slider, { key: 'End' });
    fireEvent.pointerDown(slider, { pointerId: 1, button: 0, clientX: 90 });
    expect(onValueChange).not.toHaveBeenCalled();
    expect(slider).toHaveAttribute('aria-valuenow', '3');
  });

  it('merges className, passes native props and ref, and calls own handlers', () => {
    const ref = createRef<HTMLDivElement>();
    const onKeyDown = vi.fn();
    render(<RuneScale ref={ref} className="x" data-testid="r" onKeyDown={onKeyDown} />);
    const slider = screen.getByTestId('r');
    expect(slider).toHaveClass('motiv-materia-rune-scale', 'x');
    expect(ref.current).toBe(slider);
    fireEvent.keyDown(slider, { key: 'Tab' });
    expect(onKeyDown).toHaveBeenCalled();
  });
});
