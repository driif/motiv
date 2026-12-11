import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Caption } from './Caption';

describe('Caption', () => {
  it('renders its children as a gold caption paragraph by default', () => {
    render(<Caption>Meanwhile, in the build…</Caption>);
    const caption = screen.getByText('Meanwhile, in the build…');
    expect(caption.tagName).toBe('P');
    expect(caption).toHaveClass('motiv-comic-caption', 'motiv-comic-caption--gold');
  });

  it.each(['gold', 'orange', 'green'] as const)('applies the %s tone', (tone) => {
    render(<Caption tone={tone}>Later</Caption>);
    expect(screen.getByText('Later')).toHaveClass(`motiv-comic-caption--${tone}`);
  });

  it('merges className and passes native props, style and ref through', () => {
    const ref = createRef<HTMLParagraphElement>();
    render(
      <Caption ref={ref} tone="green" className="x" id="c" style={{ marginLeft: 4 }}>
        Chapter 2
      </Caption>,
    );
    const caption = screen.getByText('Chapter 2');
    expect(caption).toHaveClass('motiv-comic-caption', 'motiv-comic-caption--green', 'x');
    expect(caption).toHaveAttribute('id', 'c');
    expect(caption).toHaveStyle({ marginLeft: '4px' });
    expect(ref.current).toBe(caption);
  });
});
