import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Button } from '../Button';
import { RelicCard } from './RelicCard';

const title: CSSProperties = {
  margin: 0,
  fontFamily: 'var(--motiv-font-title)',
  fontSize: 'var(--motiv-font-size-xl)',
  fontWeight: 400,
};

const surface = (
  <>
    <h3 style={title}>Specimen 14</h3>
    <p style={{ margin: 0 }}>
      Clear quartz, north face of the Vallon glacier. Hover to look inside.
    </p>
  </>
);

const beneath = (
  <>
    <h3 style={title}>Inside the crystal</h3>
    <p style={{ margin: 0 }}>Three phantom growth layers and a single rutile needle.</p>
    <Button size="sm" variant="outline">
      Open the field log
    </Button>
  </>
);

const meta = {
  title: 'Materia/RelicCard',
  component: RelicCard,
  decorators: [withMateria],
  args: { children: surface, beneath, style: { maxWidth: '24rem' } },
} satisfies Meta<typeof RelicCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Themes: Story = {
  render: () => (
    <ThemePair>
      {() => (
        <RelicCard beneath={beneath} tabIndex={0} aria-label="Specimen 14">
          {surface}
        </RelicCard>
      )}
    </ThemePair>
  ),
};

export const Revealed: Story = {
  render: () => (
    <ThemePair>
      {() => (
        <RelicCard
          beneath={beneath}
          style={{ '--_whole': 'var(--_shard)', '--_rim': 'var(--_shard-rim)' } as CSSProperties}
        >
          {surface}
        </RelicCard>
      )}
    </ThemePair>
  ),
};

export const TokenOverride: Story = {
  render: () => (
    <RelicCard
      beneath={beneath}
      style={
        {
          maxWidth: '24rem',
          '--motiv-materia-energy': '#3b82f6',
          '--motiv-materia-glow': '#bfdbfe',
          '--motiv-materia-deep': '#0b1530',
        } as CSSProperties
      }
    >
      {surface}
    </RelicCard>
  ),
};
