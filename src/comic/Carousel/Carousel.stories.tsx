import type { Meta, StoryObj } from '@storybook/react-vite';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withComic } from '../../../.storybook/withComic';
import { Carousel } from './Carousel';

const slides = [
  { id: 'panels', label: 'Panels', content: <b>Inked panels with hard shadows</b> },
  { id: 'bursts', label: 'Bursts', content: <b>Every click lands a POW!</b> },
  { id: 'themes', label: 'Themes', content: <b>Light and dark, same ink</b> },
];

const meta = {
  title: 'Comic/Carousel',
  component: Carousel,
  decorators: [withComic],
  args: { slides, label: 'Features' },
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NoLoop: Story = { args: { loop: false } };

export const Themes: Story = {
  render: () => <ThemePair>{() => <Carousel slides={slides} label="Features" />}</ThemePair>,
};
