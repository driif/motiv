import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Card, CardBody, CardFooter, CardHeader } from './Card';

describe('Card', () => {
  it('renders an elevated md div by default', () => {
    render(<Card data-testid="c">x</Card>);
    const card = screen.getByTestId('c');
    expect(card.tagName).toBe('DIV');
    expect(card).toHaveClass(
      'motiv-materia-card',
      'motiv-materia-card--elevated',
      'motiv-materia-card--p-md',
    );
    expect(card).not.toHaveClass('motiv-materia-card--interactive');
  });

  it('applies variant, padding, interactive, as and className', () => {
    render(
      <ul>
        <Card
          as="li"
          variant="outlined"
          padding="none"
          interactive
          className="mine"
          data-testid="c"
        >
          x
        </Card>
      </ul>,
    );
    const card = screen.getByTestId('c');
    expect(card.tagName).toBe('LI');
    expect(card).toHaveClass(
      'motiv-materia-card--outlined',
      'motiv-materia-card--p-none',
      'motiv-materia-card--interactive',
      'mine',
    );
  });

  it('forwards ref to the rendered element', () => {
    const ref = createRef<HTMLElement>();
    render(<Card as="section" ref={ref} />);
    expect(ref.current?.tagName).toBe('SECTION');
  });

  it('CardHeader renders title as h3 by default, description and actions', () => {
    render(
      <CardHeader
        title="Users"
        description="Active"
        actions={<button type="button">Add</button>}
      />,
    );
    expect(screen.getByRole('heading', { level: 3, name: 'Users' })).toHaveClass(
      'motiv-materia-card__title',
    );
    expect(screen.getByText('Active')).toHaveClass('motiv-materia-card__description');
    expect(screen.getByRole('button', { name: 'Add' }).parentElement).toHaveClass(
      'motiv-materia-card__actions',
    );
  });

  it('CardHeader titleAs changes the heading element and omits empty slots', () => {
    const { container } = render(<CardHeader title="T" titleAs="h2" />);
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
    expect(container.querySelector('.motiv-materia-card__description')).toBeNull();
    expect(container.querySelector('.motiv-materia-card__actions')).toBeNull();
  });

  it('CardHeader renders a styled level-one heading', () => {
    render(<CardHeader title="Page title" titleAs="h1" />);
    expect(screen.getByRole('heading', { level: 1, name: 'Page title' })).toHaveClass(
      'motiv-materia-card__title',
    );
  });

  it('CardBody and CardFooter merge className', () => {
    render(
      <>
        <CardBody className="b" data-testid="body" />
        <CardFooter className="f" data-testid="footer" />
      </>,
    );
    expect(screen.getByTestId('body')).toHaveClass('motiv-materia-card__body', 'b');
    expect(screen.getByTestId('footer')).toHaveClass('motiv-materia-card__footer', 'f');
  });
});
