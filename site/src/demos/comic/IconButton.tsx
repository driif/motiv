import { IconButton, IconButtonGroup } from '@driif/motiv/comic';

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconButtonDemo() {
  return (
    <>
      <IconButtonGroup label="Tools">
        <IconButton icon={<Icon d="M4 20l4-1 11-11-3-3L5 16l-1 4z" />} label="Edit" />
        <IconButton icon={<Icon d="M12 5v14M5 12h14" />} label="Add" />
        <IconButton
          icon={<Icon d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13" />}
          label="Delete"
          bursts={['CRUNCH!']}
        />
      </IconButtonGroup>
      <IconButton
        icon={<Icon d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />}
        label="Like"
        bursts={['LOVE!', 'WOW!']}
      />
      <IconButton size="sm" icon={<Icon d="M12 5v14M5 12h14" />} label="Add row" />
      <IconButton size="xs" icon={<Icon d="M12 5v14M5 12h14" />} label="Add item" />
      <IconButton shape="round" icon={<Icon d="M6 6l12 12M18 6L6 18" />} label="Close" />
    </>
  );
}
