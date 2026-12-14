import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Link } from './Link';

const meta = {
  title: 'Materia/Link',
  component: Link,
  decorators: [withMateria],
  args: { href: '#top', children: 'Read the field notes' },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const External: Story = { args: { href: 'https://example.com', external: true } };

export const WithoutArrow: Story = { args: { arrow: false } };

export const InProse: Story = {
  render: (args) => (
    <p style={{ maxWidth: '28rem' }}>
      The core samples are catalogued in the{' '}
      <Link {...args} arrow={false}>
        mineral archive
      </Link>
      , sorted by depth and expedition.
    </p>
  ),
};

export const Themes: Story = {
  render: (args) => <ThemePair>{() => <Link {...args} />}</ThemePair>,
};

export const TokenOverride: Story = {
  render: (args) => (
    <div
      style={
        {
          '--motiv-link-color': 'var(--motiv-color-secondary)',
          '--motiv-link-bg-hover': 'var(--motiv-materia-rare)',
        } as CSSProperties
      }
    >
      <Link {...args} />
    </div>
  ),
};
