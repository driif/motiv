import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { SpeechBubble } from './SpeechBubble';

describe('SpeechBubble', () => {
  it('renders a speech bubble with the tail to the left by default', () => {
    render(
      <SpeechBubble className="x" data-testid="b">
        Hello there!
      </SpeechBubble>,
    );
    const bubble = screen.getByTestId('b');
    expect(bubble).toHaveTextContent('Hello there!');
    expect(bubble).toHaveClass(
      'motiv-comic-bubble',
      'motiv-comic-bubble--speech',
      'motiv-comic-bubble--tail-left',
      'x',
    );
  });

  it.each([
    ['right', 'thought'],
    ['bottom', 'speech'],
  ] as const)('takes tail %s and variant %s', (tail, variant) => {
    render(
      <SpeechBubble tail={tail} variant={variant} data-testid="b">
        Hmm…
      </SpeechBubble>,
    );
    expect(screen.getByTestId('b')).toHaveClass(
      `motiv-comic-bubble--tail-${tail}`,
      `motiv-comic-bubble--${variant}`,
    );
  });

  it('passes native props and the ref to the div', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <SpeechBubble ref={ref} id="hi" aria-label="Narrator">
        Meanwhile…
      </SpeechBubble>,
    );
    expect(ref.current).toHaveAttribute('id', 'hi');
    expect(ref.current).toHaveAttribute('aria-label', 'Narrator');
  });
});
