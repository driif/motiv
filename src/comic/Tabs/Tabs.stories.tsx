import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withComic } from '../../../.storybook/withComic';
import { Tabs } from './Tabs';

const items = [
  { value: 'overview', label: 'Overview', panel: 'A quick look at everything.' },
  { value: 'activity', label: 'Activity', panel: 'What happened recently.' },
  { value: 'settings', label: 'Settings', panel: 'Tune it to taste.' },
];

function Demo({ tabs = items }: { tabs?: typeof items }) {
  const [value, setValue] = useState(tabs[0].value);
  return <Tabs label="Sections" items={tabs} value={value} onChange={setValue} />;
}

const meta = {
  title: 'Comic/Tabs',
  component: Tabs,
  decorators: [withComic],
  args: { label: 'Sections', items, value: 'overview', onChange: () => {} },
  render: () => <Demo />,
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Themes: Story = {
  render: () => <ThemePair>{() => <Demo />}</ThemePair>,
};

export const LongLabels: Story = {
  render: () => (
    <div style={{ width: '22rem' }}>
      <Demo
        tabs={[
          { value: 'a', label: 'Origin story', panel: 'Where it all began.' },
          { value: 'b', label: 'The big team-up', panel: 'Everyone in one panel.' },
          { value: 'c', label: 'Epilogue', panel: 'Quiet, for now.' },
        ]}
      />
    </div>
  ),
};

export const TokenOverride: Story = {
  render: () => (
    <div
      style={
        {
          '--motiv-tabs-accent': 'var(--motiv-color-secondary)',
          '--motiv-tabs-border-color': 'var(--motiv-color-border)',
        } as CSSProperties
      }
    >
      <Demo />
    </div>
  ),
};
