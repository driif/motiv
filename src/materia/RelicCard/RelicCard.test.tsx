import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { RelicCard } from './RelicCard';

describe('RelicCard', () => {
  it('renders the surface over the layer beneath in a div', () => {
    render(
      <RelicCard data-testid="r" beneath={<p>Quartz, 2.6 g/cm³</p>}>
        <h3>Specimen 14</h3>
      </RelicCard>,
    );
    const card = screen.getByTestId('r');
    expect(card.tagName).toBe('DIV');
    expect(card).toHaveAttribute('tabindex', '0');
    expect(card).toHaveClass('motiv-materia-relic-card');
    expect(screen.getByRole('heading', { name: 'Specimen 14' }).parentElement).toHaveClass(
      'motiv-materia-relic-card__surface',
    );
    expect(screen.getByText('Quartz, 2.6 g/cm³').parentElement).toHaveClass(
      'motiv-materia-relic-card__beneath',
    );
  });

  it('keeps the hidden layer reachable for keyboard and assistive tech', () => {
    render(
      <RelicCard beneath={<a href="#log">Field log</a>}>
        <p>Surface</p>
      </RelicCard>,
    );
    const link = screen.getByRole('link', { name: 'Field log' });
    const beneath = link.parentElement as HTMLElement;
    expect(beneath).not.toHaveAttribute('aria-hidden');
    expect(beneath).not.toHaveAttribute('inert');
    link.focus();
    expect(link).toHaveFocus();
  });

  it('takes as, merges className and passes native props and ref through', () => {
    const ref = createRef<HTMLElement>();
    render(
      <ul>
        <RelicCard as="li" ref={ref} className="x" tabIndex={0} data-testid="r" beneath="b">
          a
        </RelicCard>
      </ul>,
    );
    const card = screen.getByTestId('r');
    expect(card.tagName).toBe('LI');
    expect(card).toHaveClass('motiv-materia-relic-card', 'x');
    expect(card).toHaveAttribute('tabindex', '0');
    expect(ref.current).toBe(card);
  });
});
