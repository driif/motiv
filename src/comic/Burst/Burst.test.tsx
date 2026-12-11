import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Burst } from './Burst';

describe('Burst', () => {
  it('is a decorative gold burst by default', () => {
    const { container } = render(<Burst>POW!</Burst>);
    const burst = container.firstElementChild;
    expect(burst).toHaveClass('motiv-comic-burst', 'motiv-comic-burst--gold');
    expect(burst).toHaveAttribute('aria-hidden', 'true');
    expect(burst).not.toHaveAttribute('role');
    expect(burst?.querySelector('.motiv-comic-burst__shape')).toHaveTextContent('POW!');
  });

  it('becomes an image named by aria-label', () => {
    render(
      <Burst tone="orange" aria-label="Half price">
        -50%
      </Burst>,
    );
    const burst = screen.getByRole('img', { name: 'Half price' });
    expect(burst).toHaveClass('motiv-comic-burst--orange');
    expect(burst).not.toHaveAttribute('aria-hidden');
  });

  it('merges className and passes native props, style and ref through', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Burst ref={ref} tone="green" className="x" data-testid="b" style={{ marginLeft: 4 }}>
        New
      </Burst>,
    );
    const burst = screen.getByTestId('b');
    expect(burst).toHaveClass('motiv-comic-burst', 'motiv-comic-burst--green', 'x');
    expect(burst).toHaveStyle({ marginLeft: '4px' });
    expect(ref.current).toBe(burst);
  });
});
