import { Markdown } from '@driif/motiv/materia/markdown';

export function MarkdownDemo() {
  return (
    <Markdown>{`# Observing log

Write **clear field notes** with *CommonMark* and [relative links](/materia/markdown-editor/).

## Tonight's targets

- Andromeda galaxy
- The double cluster in Perseus

> The sky is the oldest archive we keep.

\`\`\`js
const seeing = 4; // out of 5
\`\`\`

---

Raw HTML stays text: <strong>not markup</strong>.`}</Markdown>
  );
}
