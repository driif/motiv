/// <reference types="vite/client" />
import { act, fireEvent, render, screen } from '@testing-library/react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeToggle } from './ThemeToggle';
import css from './ThemeToggle.css?raw';

let reducedMotion = false;

beforeEach(() => {
  reducedMotion = false;
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query.includes('reduced-motion') && reducedMotion,
    addEventListener() {},
    removeEventListener() {},
  }));
});

afterEach(() => {
  vi.unstubAllGlobals();
  delete document.documentElement.dataset.theme;
  Reflect.deleteProperty(document, 'startViewTransition');
});

describe('ThemeToggle', () => {
  it('is a pressed-state button named "Dark mode" that reports clicks', () => {
    const onToggle = vi.fn();
    render(<ThemeToggle dark={false} onToggle={onToggle} className="x" />);
    const button = screen.getByRole('button', { name: 'Dark mode' });
    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveClass('motiv-materia-theme-toggle', 'x');
    expect(button).not.toHaveClass('motiv-materia-theme-toggle--dark');
    fireEvent.click(button);
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it('takes a custom label and marks dark', () => {
    render(<ThemeToggle dark onToggle={() => {}} label="Night edition" />);
    const button = screen.getByRole('button', { name: 'Night edition' });
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button).toHaveClass('motiv-materia-theme-toggle--dark');
  });

  it('follows the root data-theme when dark is omitted', async () => {
    const root = document.documentElement;
    root.dataset.theme = 'dark';
    const html = renderToString(<ThemeToggle onToggle={() => {}} />);
    expect(html).not.toContain('aria-pressed');
    const container = document.createElement('div');
    container.innerHTML = html;
    document.body.append(container);
    const app = await act(async () => hydrateRoot(container, <ThemeToggle onToggle={() => {}} />));
    const button = screen.getByRole('button', { name: 'Dark mode' });
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button).toHaveClass('motiv-materia-theme-toggle--dark');
    await act(async () => {
      root.dataset.theme = 'light';
    });
    expect(button).toHaveAttribute('aria-pressed', 'false');
    act(() => app.unmount());
    container.remove();
  });

  it('wraps the toggle in a fracture-marked view transition when the browser has one', async () => {
    let finish = () => {};
    const finished = new Promise<void>((resolve) => {
      finish = resolve;
    });
    const root = document.documentElement;
    const startViewTransition = vi.fn((update: () => void) => {
      expect(root).toHaveAttribute('data-motiv-materia-fracture');
      update();
      return { finished };
    });
    Object.defineProperty(document, 'startViewTransition', {
      value: startViewTransition,
      configurable: true,
    });
    const onToggle = vi.fn();
    render(<ThemeToggle dark={false} onToggle={onToggle} />);
    fireEvent.click(screen.getByRole('button'));
    expect(startViewTransition).toHaveBeenCalledTimes(1);
    expect(onToggle).toHaveBeenCalledTimes(1);
    finish();
    await finished;
    await Promise.resolve();
    expect(root).not.toHaveAttribute('data-motiv-materia-fracture');
  });

  it('skips the view transition under reduced motion', () => {
    reducedMotion = true;
    const startViewTransition = vi.fn();
    Object.defineProperty(document, 'startViewTransition', {
      value: startViewTransition,
      configurable: true,
    });
    const onToggle = vi.fn();
    render(<ThemeToggle dark={false} onToggle={onToggle} />);
    fireEvent.click(screen.getByRole('button'));
    expect(startViewTransition).not.toHaveBeenCalled();
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it('picks the icon from the root theme before hydration and drops motion when reduced', () => {
    expect(css).toContain(
      ':root[data-theme="dark"] .motiv-materia-theme-toggle:not([aria-pressed])',
    );
    expect(css).toMatch(/prefers-reduced-motion: reduce[\s\S]*transition: none/);
  });
});
