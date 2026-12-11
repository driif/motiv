import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withComic } from '../../../.storybook/withComic';
import { Badge } from '../Badge';
import { Burst } from '../Burst';
import { Button } from '../Button';
import { TradingCard } from './TradingCard';

const front = (
  <>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h3 style={{ margin: 0, fontSize: '1.75rem' }}>Button</h3>
      <Badge tone="warning">★ Rare</Badge>
    </div>
    <div
      className="motiv-comic-halftone"
      style={{ display: 'grid', placeItems: 'center', minHeight: '7rem', border: '3px solid' }}
    >
      <Burst tone="orange">POW!</Burst>
    </div>
    <p style={{ margin: 0, fontWeight: 700 }}>
      Five variants, three sizes and a burst on every click.
    </p>
  </>
);

const back = (
  <>
    <p style={{ margin: 0, fontWeight: 800 }}>Import it from @driif/motiv/comic.</p>
    <Button variant="secondary">Pick this card</Button>
  </>
);

const meta = {
  title: 'Comic/TradingCard',
  component: TradingCard,
  decorators: [withComic],
  args: { front, back, style: { maxWidth: '18rem' } },
} satisfies Meta<typeof TradingCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Themes: Story = {
  render: (args) => <ThemePair>{() => <TradingCard {...args} />}</ThemePair>,
};

export const LongContent: Story = {
  args: {
    flipLabel: 'Turn the card over to read the rules',
    front: <p style={{ margin: 0 }}>{'A very long card text that wraps. '.repeat(12)}</p>,
  },
};

export const TokenOverride: Story = {
  args: {
    style: {
      maxWidth: '18rem',
      '--motiv-trading-card-bg':
        'color-mix(in oklch, var(--motiv-color-secondary) 20%, var(--motiv-color-surface))',
      '--motiv-trading-card-back-bg': 'var(--motiv-color-secondary)',
      '--motiv-trading-card-radius': '0',
    } as CSSProperties,
  },
};
