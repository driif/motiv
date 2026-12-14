import { IconButton, IconButtonGroup } from '@driif/motiv/materia';

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconButtonDemo() {
  return (
    <>
      <IconButtonGroup label="Specimen tools">
        <IconButton icon={<Icon d="M4 20l4-1 11-11-3-3L5 16l-1 4z" />} label="Annotate" />
        <IconButton icon={<Icon d="M12 5v14M5 12h14" />} label="Add specimen" />
        <IconButton icon={<Icon d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13" />} label="Discard" />
      </IconButtonGroup>
      <IconButton
        icon={<Icon d="M12 3l7 6-7 12-7-12zM5 9h14" />}
        label="Mark as rare"
        shape="round"
      />
      <IconButton size="sm" icon={<Icon d="M12 5v14M5 12h14" />} label="Add row" />
      <IconButton size="xs" icon={<Icon d="M12 5v14M5 12h14" />} label="Add item" />
      <IconButton shape="round" icon={<Icon d="M6 6l12 12M18 6L6 18" />} label="Close" />
    </>
  );
}
