import { SplitButton } from '@driif/motiv/materia/action-menu';
import { useState } from 'react';

function Icon({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

export function SplitButtonDemo() {
  const [last, setLast] = useState('nothing yet');
  return (
    <div style={{ display: 'grid', alignContent: 'start', gap: '0.75rem', minHeight: '13rem' }}>
      <SplitButton
        onClick={() => setLast('Log sample')}
        items={[
          {
            label: 'Log and photograph',
            onSelect: () => setLast('Log and photograph'),
            icon: <Icon d="M4 8h4l2-3h4l2 3h4v11H4zM12 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />,
          },
          {
            label: 'Log as duplicate',
            onSelect: () => setLast('Log as duplicate'),
            icon: <Icon d="M8 8h12v12H8zM4 4h12v2M4 4v12h2" />,
          },
          {
            label: 'Send to field archive',
            onSelect: () => setLast('Send to field archive'),
            icon: <Icon d="M4 6h16v4H4zM5 10v10h14V10M10 14h4" />,
            disabled: true,
            disabledReason: 'The archive is offline',
          },
        ]}
      >
        Log sample
      </SplitButton>
      <span>Last action: {last}</span>
    </div>
  );
}
