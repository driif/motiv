import { type NotificationItem, NotificationList } from '@driif/motiv/materia';
import { useState } from 'react';

const initial: NotificationItem[] = [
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
  },
  { id: '3', title: 'Archive at 90%', time: '1 h ago', tone: 'warning' },
  {
    id: '4',
    title: 'Station offline',
    text: 'The weather station stopped reporting.',
    time: 'Yesterday',
    tone: 'danger',
  },
];

export function NotificationListDemo() {
  const [items, setItems] = useState(initial);
  const remove = (id: string) => setItems(items.filter((item) => item.id !== id));
  return (
    <NotificationList
      items={items}
      onDismiss={remove}
      onDismissAll={() => setItems([])}
      onOpen={remove}
    />
  );
}
