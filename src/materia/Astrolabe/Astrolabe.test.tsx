import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Astrolabe } from './Astrolabe';

describe('Astrolabe', () => {
  it('is a progressbar with value, range and an English default name', () => {
    render(<Astrolabe value={42} />);
    const bar = screen.getByRole('progressbar', { name: 'Progress' });
    expect(bar).toHaveClass('motiv-materia-astrolabe');
    expect(bar).toHaveAttribute('aria-valuenow', '42');
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
    expect(bar).not.toHaveAttribute('data-indeterminate');
    expect(bar.querySelector('.motiv-materia-astrolabe__value')).toHaveTextContent('42%');
    expect(bar.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('engraves 60 marks, every fifth one long', () => {
    const { container } = render(<Astrolabe value={0} />);
    const ticks = [...container.querySelectorAll('.motiv-materia-astrolabe__engraving line')];
    expect(ticks).toHaveLength(60);
    expect(ticks.filter((t) => t.getAttribute('stroke-width') === '1.6')).toHaveLength(12);
  });

  it('shows the share of max and clamps the value', () => {
    const { rerender } = render(<Astrolabe value={3} max={12} label="Batch" />);
    const bar = screen.getByRole('progressbar', { name: 'Batch' });
    expect(bar).toHaveAttribute('aria-valuemax', '12');
    expect(bar).toHaveTextContent('25%');
    expect(bar.style.getPropertyValue('--_p')).toBe('25');
    rerender(<Astrolabe value={20} max={12} label="Batch" />);
    expect(bar).toHaveAttribute('aria-valuenow', '12');
    expect(bar).toHaveAttribute('data-complete');
    expect(bar).toHaveTextContent('100%');
  });

  it('shows 0% for an empty range instead of NaN', () => {
    render(<Astrolabe value={0} max={0} />);
    const bar = screen.getByRole('progressbar');
    expect(bar).toHaveTextContent('0%');
    expect(bar.style.getPropertyValue('--_p')).toBe('0');
  });

  it('is indeterminate without a value', () => {
    render(<Astrolabe label="Aligning" />);
    const bar = screen.getByRole('progressbar', { name: 'Aligning' });
    expect(bar).toHaveAttribute('data-indeterminate');
    expect(bar).not.toHaveAttribute('aria-valuenow');
    expect(bar).not.toHaveAttribute('aria-valuemin');
    expect(bar).not.toHaveAttribute('aria-valuemax');
    expect(bar.querySelector('.motiv-materia-astrolabe__value')).toBeNull();
  });

  it('merges className and passes native props, style and ref through', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Astrolabe ref={ref} value={10} className="x" data-testid="a" style={{ width: 240 }} />);
    const bar = screen.getByTestId('a');
    expect(bar).toHaveClass('motiv-materia-astrolabe', 'x');
    expect(bar).toHaveStyle({ width: '240px' });
    expect(ref.current).toBe(bar);
  });
});
