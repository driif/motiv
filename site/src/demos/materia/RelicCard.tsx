import { Button, RelicCard } from '@driif/motiv/materia';

const title = {
  margin: 0,
  fontFamily: 'var(--motiv-font-title)',
  fontSize: 'var(--motiv-font-size-xl)',
  fontWeight: 400,
};

export function RelicCardDemo() {
  return (
    <RelicCard
      as="article"
      style={{ width: 'min(24rem, 100%)' }}
      beneath={
        <>
          <h3 style={title}>Inside the crystal</h3>
          <p style={{ margin: 0 }}>Three phantom growth layers and a single rutile needle.</p>
          <Button size="sm" variant="outline">
            Open the field log
          </Button>
        </>
      }
    >
      <h3 style={title}>Specimen 14</h3>
      <p style={{ margin: 0 }}>
        Clear quartz from the north face of the Vallon glacier. Hover, or tab to the field log, to
        look inside.
      </p>
    </RelicCard>
  );
}
