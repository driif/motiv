import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Carousel } from './Carousel';

const slides = [
  { id: 'quartz', label: 'Quartz', content: <b>Rose quartz from the northern adit</b> },
  { id: 'malachite', label: 'Malachite', content: <b>Banded malachite, polished face</b> },
  { id: 'obsidian', label: 'Obsidian', content: <b>Obsidian flake, field find 1932</b> },
];

const meta = {
  title: 'Materia/Carousel',
  component: Carousel,
  decorators: [withMateria],
  args: { slides, label: 'Specimens' },
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NoLoop: Story = { args: { loop: false } };

export const Themes: Story = {
  render: () => <ThemePair>{() => <Carousel slides={slides} label="Specimens" />}</ThemePair>,
};

export const TokenOverride: Story = {
  render: () => (
    <Carousel
      slides={slides}
      label="Specimens"
      style={
        {
          '--motiv-carousel-accent': 'var(--motiv-materia-rare)',
          '--motiv-carousel-bg': '#eff6ff',
          '--motiv-carousel-radius': '0.25rem',
        } as CSSProperties
      }
    />
  ),
};
