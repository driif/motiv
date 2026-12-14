import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Divider } from './Divider';

describe('Divider', () => {
  it('is a horizontal <hr> with an inlaid crystal by default', () => {
    render(<Divider />);
    const divider = screen.getByRole('separator');
    expect(divider.tagName).toBe('HR');
    expect(divider).toHaveClass('motiv-materia-divider', 'motiv-materia-divider--horizontal');
    expect(divider).not.toHaveClass('motiv-materia-divider--plain');
    expect(divider).not.toHaveAttribute('aria-orientation');
  });

  it('drops the crystal with ornament={false}', () => {
    render(<Divider ornament={false} />);
    expect(screen.getByRole('separator')).toHaveClass('motiv-materia-divider--plain');
  });

  it('can stand vertically', () => {
    render(<Divider orientation="vertical" />);
    const divider = screen.getByRole('separator');
    expect(divider).toHaveAttribute('aria-orientation', 'vertical');
    expect(divider).toHaveClass('motiv-materia-divider--vertical');
  });

  it('merges className and passes native props and ref through', () => {
    const ref = createRef<HTMLHRElement>();
    render(<Divider ref={ref} className="x" data-testid="d" />);
    const divider = screen.getByTestId('d');
    expect(divider).toHaveClass('motiv-materia-divider', 'x');
    expect(ref.current).toBe(divider);
  });
});
