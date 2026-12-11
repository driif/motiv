import { act, fireEvent, render, screen } from '@testing-library/react';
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

const powEl = () => document.querySelector('.motiv-comic-pow');

describe('Button click burst', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('pops a hidden burst at the pointer on the page, cycling through the words', () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Hit</Button>);
    const button = screen.getByRole('button', { name: 'Hit' });
    fireEvent.click(button, { detail: 1, clientX: 112, clientY: 57 });
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(powEl()).toHaveTextContent('POW!');
    expect(powEl()?.parentElement).toBe(document.body);
    expect(powEl()).toHaveStyle({ left: '112px', top: '57px' });
    expect(powEl()?.querySelector('.motiv-comic-burst')).toHaveAttribute('aria-hidden', 'true');
    fireEvent.click(button, { detail: 1 });
    expect(powEl()).toHaveTextContent('BAM!');
    expect(button).toHaveAccessibleName('Hit');
  });

  it('bursts from the centre of the button on a keyboard click', () => {
    render(<Button>Hit</Button>);
    const button = screen.getByRole('button');
    button.getBoundingClientRect = () => ({ left: 100, top: 50, width: 80, height: 40 }) as DOMRect;
    fireEvent.click(button, { detail: 0, clientX: 0, clientY: 0 });
    expect(powEl()).toHaveStyle({ left: '140px', top: '70px' });
  });

  it('pops inside an open dialog, which sits in the top layer above the page', () => {
    render(
      <dialog open>
        <Button>Save</Button>
      </dialog>,
    );
    fireEvent.click(screen.getByRole('button'));
    expect(powEl()?.parentElement?.tagName).toBe('DIALOG');
  });

  it('removes the burst after it played, even when its animation never ends', () => {
    vi.useFakeTimers();
    render(<Button>Hit</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(powEl()).not.toBeNull();
    act(() => vi.advanceTimersByTime(700));
    expect(powEl()).toBeNull();
  });

  it('takes custom words and turns off with an empty list', () => {
    const { rerender } = render(<Button bursts={['KA-CHING!']}>Buy</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(powEl()).toHaveTextContent('KA-CHING!');
    rerender(<Button bursts={[]}>Buy</Button>);
    expect(powEl()).toBeNull();
    fireEvent.click(screen.getByRole('button'));
    expect(powEl()).toBeNull();
  });

  it('skips the burst on an aria-disabled button', () => {
    const onClick = vi.fn();
    render(
      <Button aria-disabled="true" onClick={onClick}>
        Hit
      </Button>,
    );
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalled();
    expect(powEl()).toBeNull();
  });

  it('skips the burst under reduced motion', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Hit</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalled();
    expect(powEl()).toBeNull();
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
