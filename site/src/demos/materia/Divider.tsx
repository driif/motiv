import { Divider } from '@driif/motiv/materia';

export function DividerDemo() {
  return (
    <div style={{ width: 'min(28rem, 100%)' }}>
      <p style={{ margin: 0 }}>Expedition log, day one: the col was clear by noon.</p>
      <Divider />
      <p style={{ margin: 0 }}>Day two: fresh snow, camp moved below the moraine.</p>
      <Divider ornament={false} />
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <span>Basalt</span>
        <Divider orientation="vertical" />
        <span>Granite</span>
        <Divider orientation="vertical" ornament={false} />
        <span>Quartz</span>
      </div>
    </div>
  );
}
