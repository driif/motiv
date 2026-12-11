import { Badge, Burst, Button, TradingCard } from '@driif/motiv/comic';
import type { CSSProperties } from 'react';

const cards = [
  {
    name: 'Button',
    level: 'Common',
    burst: 'POW!',
    text: 'Five variants, three sizes, a burst on every click.',
  },
  {
    name: 'Burst',
    level: '★ Rare',
    burst: 'BOOM!',
    text: 'Starburst lettering in gold, orange or green.',
  },
] as const;

export function TradingCardDemo() {
  return cards.map((card) => (
    <TradingCard
      key={card.name}
      flipLabel={`Flip the ${card.name} card`}
      style={{ width: '16rem' }}
      front={
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ margin: 0, fontSize: '1.75rem' }}>{card.name}</h4>
            <Badge tone="warning">{card.level}</Badge>
          </div>
          <div
            className="motiv-comic-halftone"
            style={{
              display: 'grid',
              placeItems: 'center',
              minHeight: '8.5rem',
              border: '3px solid',
            }}
          >
            <Burst
              tone={card.name === 'Burst' ? 'green' : 'orange'}
              style={{ '--motiv-burst-size': '6.5rem' } as CSSProperties}
            >
              {card.burst}
            </Burst>
          </div>
          <p style={{ margin: 0, fontWeight: 700 }}>{card.text}</p>
        </>
      }
      back={
        <>
          <p style={{ margin: 0, fontWeight: 800 }}>Import it from @driif/motiv/comic.</p>
          <Button variant="secondary" size="sm">
            Add {card.name}
          </Button>
        </>
      }
    />
  ));
}
