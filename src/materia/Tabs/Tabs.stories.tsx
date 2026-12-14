import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Tabs } from './Tabs';

const items = [
  { value: 'overview', label: 'Overview', panel: 'Every specimen in the collection at a glance.' },
  { value: 'survey', label: 'Survey', panel: 'Readings from the last expedition.' },
  { value: 'archive', label: 'Archive', panel: 'Field notes, maps and plates.' },
];

function Demo({ tabs = items }: { tabs?: typeof items }) {
  const [value, setValue] = useState(tabs[0].value);
  return <Tabs label="Sections" items={tabs} value={value} onChange={setValue} />;
}

const meta = {
  title: 'Materia/Tabs',
  component: Tabs,
  decorators: [withMateria],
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
          { value: 'a', label: 'Northern glacier', panel: 'Ice cores from the upper basin.' },
          {
            value: 'b',
            label: 'Quartz and feldspar',
            panel: 'Thin sections under polarised light.',
          },
          { value: 'c', label: 'Plates', panel: 'Engraved in 1871.' },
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
          '--motiv-tabs-accent': 'var(--motiv-materia-rare)',
          '--motiv-tabs-border-color': 'var(--motiv-color-border)',
        } as CSSProperties
      }
    >
      <Demo />
    </div>
  ),
};
