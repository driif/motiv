import { SpeechBubble } from '@driif/motiv/comic';

export function SpeechBubbleDemo() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'start' }}>
      <SpeechBubble>Click any button. Go on!</SpeechBubble>
      <SpeechBubble tail="bottom">POW! It's a tooltip now.</SpeechBubble>
      <SpeechBubble variant="thought" tail="right">
        One more panel…
      </SpeechBubble>
    </div>
  );
}
