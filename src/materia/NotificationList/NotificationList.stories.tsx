import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import type { NotificationItem } from '../../components/NotificationList';
import { NotificationList } from './NotificationList';

const tones: NotificationItem[] = [
  {
    id: '1',
    title: 'Survey published',
    text: 'The northern glacier plates are live.',
    time: '2 min ago',
    tone: 'success',
  },
  {
    id: '2',
    title: 'Ada annotated a plate',
    text: 'Can you check the quartz sample?',
    time: '10 min ago',
    href: '#mention',
  },
  {
    id: '3',
    title: 'Archive at 90%',
    text: 'Storage fills up in about a week.',
    time: '1 h ago',
    tone: 'warning',
  },
  {
    id: '4',
    title: 'Station offline',
    text: 'The weather station stopped reporting.',
    time: 'Yesterday',
    tone: 'danger',
  },
];

const long: NotificationItem[] = [
  {
    id: 'l1',
    title: 'A notification title that is long enough to wrap onto a second line in the panel',
    text: 'The body text goes on as well, with a URL like https://example.com/a/very/long/path/that/never/breaks/on/its/own to check wrapping.',
    time: '3 days ago',
  },
  ...Array.from({ length: 12 }, (_, i) => ({
    id: `n${i}`,
    title: `Core sample #${120 + i} logged`,
    time: `${i + 1} h ago`,
    tone: 'success' as const,
  })),
];

function Demo({ initial }: { initial: NotificationItem[] }) {
  const [items, setItems] = useState(initial);
  return (
    <NotificationList
      items={items}
      onDismiss={(id) => setItems(items.filter((item) => item.id !== id))}
      onDismissAll={() => setItems([])}
      onOpen={(id) => setItems(items.filter((item) => item.id !== id))}
    />
  );
}

const meta = {
  title: 'Materia/NotificationList',
  component: NotificationList,
  decorators: [withMateria],
  args: { items: tones, onDismiss: () => {}, onDismissAll: () => {} },
  render: (args) => <Demo initial={args.items} />,
} satisfies Meta<typeof NotificationList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Empty: Story = { args: { items: [] } };

export const LongContent: Story = { args: { items: long } };

export const Themes: Story = {
  render: () => <ThemePair>{() => <Demo initial={tones} />}</ThemePair>,
};

export const TokenOverride: Story = {
  render: () => (
    <div
      style={
        {
          '--motiv-menu-accent': 'var(--motiv-materia-rare)',
          '--motiv-menu-radius': '0',
          '--motiv-icon-button-radius': 'var(--motiv-materia-carve-sm)',
        } as CSSProperties
      }
    >
      <Demo initial={tones} />
    </div>
  ),
};
