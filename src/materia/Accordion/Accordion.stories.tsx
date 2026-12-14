import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Accordion } from './Accordion';

const items = [
  {
    id: 'loan',
    title: 'Can I borrow a specimen?',
    content: 'Registered researchers may borrow up to three specimens for six weeks.',
  },
  {
    id: 'handling',
    title: 'How are samples handled?',
    content: 'Gloves, a padded tray and no more than one drawer open at a time.',
  },
  { id: 'archive', title: 'Where are the field notes?', content: 'In the east archive, by year.' },
];

const meta = {
  title: 'Materia/Accordion',
  component: Accordion,
  decorators: [withMateria],
  args: { items },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Multiple: Story = { args: { multiple: true, defaultOpen: ['shipping'] } };

export const Themes: Story = {
  render: () => <ThemePair>{() => <Accordion items={items} />}</ThemePair>,
};

export const TokenOverride: Story = {
  render: () => (
    <Accordion
      items={items}
      defaultOpen={['loan']}
      style={
        {
          '--motiv-accordion-bg': '#eff6ff',
          '--motiv-accordion-accent': '#2563eb',
          '--motiv-accordion-radius': '0.25rem',
        } as CSSProperties
      }
    />
  ),
};
