import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Nav } from './Nav';

const items = [
  { id: 'issues', label: 'Issues', count: 12 },
  { id: 'heroes', label: 'Heroes' },
];

describe('Nav', () => {
  it('is a labelled list of buttons with the current one marked', () => {
    render(<Nav label="Library" items={items} value="heroes" onChange={vi.fn()} />);
    expect(screen.getByRole('navigation', { name: 'Library' })).toHaveClass('motiv-materia-nav');
    expect(screen.getByRole('button', { name: 'Heroes' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: /^Issues, ?12$/ })).not.toHaveAttribute(
      'aria-current',
    );
  });

  it('reports the clicked id with the event', () => {
    const onChange = vi.fn();
    render(<Nav label="Library" items={items} value="issues" onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Heroes' }));
    expect(onChange).toHaveBeenCalledWith('heroes', expect.objectContaining({ type: 'click' }));
  });

  it('renders href items as links', () => {
    render(
      <Nav
        label="Library"
        items={[...items, { id: 'help', label: 'Help', href: '/help' }]}
        value="help"
        onChange={() => {}}
      />,
    );
    const help = screen.getByRole('link', { name: 'Help' });
    expect(help).toHaveAttribute('href', '/help');
    expect(help).toHaveAttribute('aria-current', 'page');
  });

  it('works as a link-only nav without onChange and forwards item attributes', () => {
    render(
      <Nav
        label="Library"
        value="help"
        items={[
          { id: 'help', label: 'Help', href: '/help', attributes: { 'data-astro-prefetch': '' } },
        ]}
      />,
    );
    const help = screen.getByRole('link', { name: 'Help' });
    expect(help).toHaveAttribute('data-astro-prefetch', '');
    fireEvent.click(help);
  });

  it('hides icons from assistive tech and passes native props to the root', () => {
    render(
      <Nav
        label="Library"
        value="issues"
        items={[{ id: 'issues', label: 'Issues', icon: <svg data-testid="icon" /> }]}
        className="x"
        id="side"
      />,
    );
    const nav = screen.getByRole('navigation');
    expect(nav).toHaveClass('motiv-materia-nav', 'x');
    expect(nav).toHaveAttribute('id', 'side');
    expect(screen.getByTestId('icon').parentElement).toHaveAttribute('aria-hidden', 'true');
  });
});
