/// <reference types="vite/client" />
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { MenuButton } from './MenuButton';
import css from './MenuButton.css?raw';

describe('MenuButton', () => {
  it('is a "Menu" button that reports expansion and clicks', () => {
    const onToggle = vi.fn();
    render(<MenuButton open={false} onToggle={onToggle} aria-controls="nav" className="x" />);
    const button = screen.getByRole('button', { name: 'Menu' });
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveAttribute('aria-controls', 'nav');
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveClass('motiv-comic-menu-button', 'x');
    expect(button.querySelectorAll('.motiv-comic-menu-button__bar')).toHaveLength(3);
    fireEvent.click(button);
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it('marks open and takes a custom label', () => {
    render(<MenuButton open onToggle={() => {}} label="Navigation" />);
    expect(screen.getByRole('button', { name: 'Navigation' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
  });

  it('styles the open cross from aria-expanded and boils only with motion allowed', () => {
    expect(css).toContain(
      '.motiv-comic-menu-button[aria-expanded="true"] .motiv-comic-menu-button__bar',
    );
    expect(css).toMatch(/prefers-reduced-motion: no-preference[\s\S]*motiv-comic-menu-button-boil/);
  });
});
