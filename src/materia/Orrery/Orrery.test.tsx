import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Orrery } from './Orrery';

describe('Orrery', () => {
  it('is a status named by a visually hidden English default label', () => {
    const { container } = render(<Orrery />);
    const status = screen.getByRole('status');
    expect(status).toHaveClass('motiv-materia-orrery');
    expect(status).toHaveTextContent('Loading');
    expect(screen.getByText('Loading')).toHaveClass('motiv-visually-hidden');
    expect(container.querySelectorAll('.motiv-materia-orrery__body')).toHaveLength(3);
    for (const part of container.querySelectorAll(
      '.motiv-materia-orrery__core, .motiv-materia-orrery__orbit',
    ))
      expect(part).toHaveAttribute('aria-hidden', 'true');
  });

  it('takes a label', () => {
    render(<Orrery label="Charting the sky" />);
    expect(screen.getByRole('status')).toHaveTextContent('Charting the sky');
  });

  it('merges className and passes native props and ref through', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Orrery ref={ref} className="x" data-testid="o" />);
    const status = screen.getByTestId('o');
    expect(status).toHaveClass('motiv-materia-orrery', 'x');
    expect(ref.current).toBe(status);
  });
});
