import { fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Button, buttonClassName } from './Button';

describe('Button', () => {
  it('renders primary md by default with type="button"', () => {
    render(<Button>Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toHaveClass(
      'motiv-comic-btn',
      'motiv-comic-btn--primary',
      'motiv-comic-btn--md',
    );
    expect(button).toHaveAttribute('type', 'button');
  });

  it('applies variant and size classes', () => {
    render(
      <Button variant="ghost" size="sm">
        Go
      </Button>,
    );
    expect(screen.getByRole('button')).toHaveClass('motiv-comic-btn--ghost', 'motiv-comic-btn--sm');
  });

  it('merges className and passes native props and ref through', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Button ref={ref} className="extra" data-testid="b" type="submit">
        x
      </Button>,
    );
    const button = screen.getByTestId('b');
    expect(button).toHaveClass('motiv-comic-btn', 'extra');
    expect(button).toHaveAttribute('type', 'submit');
    expect(ref.current).toBe(button);
  });

  it('loading disables the button, sets aria-busy and blocks onClick', () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Save
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
    expect(button.querySelector('.motiv-comic-btn__spinner')).toHaveClass(
      'motiv-comic-btn__spinner--overlay',
    );
  });

  it('loading replaces iconLeft with the spinner and keeps iconRight', () => {
    render(
      <Button loading iconLeft={<svg data-testid="l" />} iconRight={<svg data-testid="r" />}>
        Save
      </Button>,
    );
    expect(screen.queryByTestId('l')).toBeNull();
    expect(screen.getByTestId('r')).toBeInTheDocument();
    const spinner = screen.getByRole('button').querySelector('.motiv-comic-btn__spinner');
    expect(spinner).not.toHaveClass('motiv-comic-btn__spinner--overlay');
  });
});

// React listens for the prefixed name where jsdom lacks AnimationEvent; send both.
function endAnimation(element: Element | null) {
  for (const type of ['animationend', 'webkitAnimationEnd']) {
    fireEvent(element as Element, new Event(type, { bubbles: true }));
  }
}

describe('Button click burst', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('pops a hidden burst at the pointer, cycling through the words', () => {
    const onClick = vi.fn();
    const { container } = render(<Button onClick={onClick}>Hit</Button>);
    const button = screen.getByRole('button', { name: 'Hit' });
    expect(button).not.toHaveAttribute('data-pow');
    fireEvent.click(button, { detail: 1, clientX: 12, clientY: 7 });
    expect(onClick).toHaveBeenCalledTimes(1);
    const pow = container.querySelector('.motiv-comic-pow');
    expect(pow).toHaveTextContent('POW!');
    expect(pow).toHaveStyle({ left: '12px', top: '7px' });
    expect(pow?.querySelector('.motiv-comic-burst')).toHaveAttribute('aria-hidden', 'true');
    expect(button).toHaveAttribute('data-pow');
    fireEvent.click(button, { detail: 1 });
    expect(container.querySelector('.motiv-comic-pow')).toHaveTextContent('BAM!');
    expect(button).toHaveAccessibleName('Hit');
  });

  it('removes the burst when its animation ends', () => {
    const { container } = render(<Button>Hit</Button>);
    fireEvent.click(screen.getByRole('button'));
    endAnimation(container.querySelector('.motiv-comic-pow'));
    expect(container.querySelector('.motiv-comic-pow')).toBeNull();
    expect(screen.getByRole('button')).not.toHaveAttribute('data-pow');
  });

  it('takes custom words and turns off with an empty list', () => {
    const { container, rerender } = render(<Button bursts={['KA-CHING!']}>Buy</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(container.querySelector('.motiv-comic-pow')).toHaveTextContent('KA-CHING!');
    endAnimation(container.querySelector('.motiv-comic-pow'));
    rerender(<Button bursts={[]}>Buy</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(container.querySelector('.motiv-comic-pow')).toBeNull();
  });

  it('skips the burst under reduced motion', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    const onClick = vi.fn();
    const { container } = render(<Button onClick={onClick}>Hit</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalled();
    expect(container.querySelector('.motiv-comic-pow')).toBeNull();
  });
});

describe('buttonClassName', () => {
  it('builds the same classes for non-button elements', () => {
    expect(buttonClassName({ variant: 'outline', size: 'lg', className: 'x' })).toBe(
      'motiv-comic-btn motiv-comic-btn--outline motiv-comic-btn--lg x',
    );
    expect(buttonClassName()).toBe('motiv-comic-btn motiv-comic-btn--primary motiv-comic-btn--md');
  });
});
