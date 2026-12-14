import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Card, CardBody, CardFooter, CardHeader } from './Card';

const meta = {
  title: 'Materia/Card',
  component: Card,
  decorators: [withMateria],
  argTypes: {
    variant: { control: 'inline-radio', options: ['elevated', 'outlined', 'subtle'] },
    padding: { control: 'inline-radio', options: ['none', 'sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Card {...args} style={{ maxWidth: '24rem' }}>
      <CardHeader
        title="Issue #42"
        description="On the stands this week"
        actions={<Badge tone="success">New</Badge>}
      />
      <CardBody>Six panels, two cliffhangers and one very loud button.</CardBody>
      <CardFooter>
        <Button variant="outline" size="sm">
          Preview
        </Button>
        <Button size="sm">Read now</Button>
      </CardFooter>
    </Card>
  ),
};

export const NarrowWithActions: Story = {
  render: () => (
    <Card style={{ width: 290 }}>
      <CardHeader
        title="Reading list"
        description="Issues you saved for later."
        actions={
          <>
            <Button variant="outline" size="sm">
              Import
            </Button>
            <Button size="sm">Add issue</Button>
          </>
        }
      />
    </Card>
  ),
};

export const Variants: Story = {
  render: () => (
    <ThemePair>
      {() =>
        (['elevated', 'outlined', 'subtle'] as const).map((variant) => (
          <Card key={variant} variant={variant}>
            <CardHeader title={variant} description="Card description" />
            <CardBody>Card body text.</CardBody>
          </Card>
        ))
      }
    </ThemePair>
  ),
};

export const Interactive: Story = {
  render: () => (
    <ThemePair>
      {() => (
        <Card interactive tabIndex={0}>
          <CardHeader title="Focusable card" description="Hover lifts; Tab shows the focus ring." />
        </Card>
      )}
    </ThemePair>
  ),
};

export const TokenOverride: Story = {
  render: () => (
    <Card
      style={
        {
          maxWidth: '24rem',
          '--motiv-card-bg': 'var(--motiv-color-primary)',
          '--motiv-card-radius': '0',
          '--motiv-card-shadow': 'none',
        } as CSSProperties
      }
    >
      <CardHeader title="Square, flat, orange" description="Component tokens on a wrapper." />
    </Card>
  ),
};
