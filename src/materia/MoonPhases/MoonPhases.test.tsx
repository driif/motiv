import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { MoonPhases } from './MoonPhases';

const moons = (bar: HTMLElement) => [
  ...bar.querySelectorAll<HTMLElement>('.motiv-materia-moon-phases__moon'),
];

describe('MoonPhases', () => {
  it('is a progressbar of 8 hidden moons with an English default name', () => {
    render(<MoonPhases value={50} />);
    const bar = screen.getByRole('progressbar', { name: 'Progress' });
    expect(bar).toHaveClass('motiv-materia-moon-phases');
    expect(bar).toHaveAttribute('aria-valuenow', '50');
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
    expect(moons(bar)).toHaveLength(8);
    for (const moon of moons(bar)) expect(moon).toHaveAttribute('aria-hidden', 'true');
  });

  it('lights the moons progress has reached and warms the next one', () => {
    render(<MoonPhases value={45} />);
    const row = moons(screen.getByRole('progressbar'));
    expect(row.map((m) => m.hasAttribute('data-lit'))).toEqual([
      true,
      true,
      true,
      false,
      false,
      false,
      false,
      false,
    ]);
    expect(row[3].style.getPropertyValue('--_dawn')).toBe('0.60');
    expect(row[4].style.getPropertyValue('--_dawn')).toBe('');
  });

  it('waxes from a crescent to a full moon', () => {
    render(<MoonPhases value={0} count={4} />);
    const shapes = moons(screen.getByRole('progressbar')).map((m) =>
      m.querySelector('path')?.getAttribute('d'),
    );
    expect(shapes[0]).toBe('M12 2A10 10 0 0 1 12 22A5.00 10 0 0 0 12 2Z');
    expect(shapes[1]).toBe('M12 2A10 10 0 0 1 12 22A0.00 10 0 0 0 12 2Z');
    expect(shapes[3]).toBe('M12 2A10 10 0 0 1 12 22A10.00 10 0 0 1 12 2Z');
  });

  it('takes max, count and label, and clamps the value', () => {
    render(<MoonPhases value={9} max={6} count={3} label="Nights observed" />);
    const bar = screen.getByRole('progressbar', { name: 'Nights observed' });
    expect(bar).toHaveAttribute('aria-valuenow', '6');
    expect(bar).toHaveAttribute('aria-valuemax', '6');
    expect(moons(bar).every((m) => m.hasAttribute('data-lit'))).toBe(true);
  });

  it('merges className and passes native props and ref through', () => {
    const ref = createRef<HTMLDivElement>();
    render(<MoonPhases ref={ref} value={1} className="x" data-testid="m" />);
    const bar = screen.getByTestId('m');
    expect(bar).toHaveClass('motiv-materia-moon-phases', 'x');
    expect(ref.current).toBe(bar);
  });
});
