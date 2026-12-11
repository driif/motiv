import { Markdown } from '@driif/motiv/comic/markdown';

export function MarkdownDemo() {
  return (
    <Markdown>{`# Issue #1

Write **clear updates** with *CommonMark* and [relative links](/comic/markdown-editor/).

## In this issue

- Headings and lists
- Inline \`code\` and fenced code blocks

> Meanwhile, back at the docs…

\`\`\`js
const sound = 'KAPOW!';
\`\`\`

---

Raw HTML stays text: <strong>not markup</strong>.`}</Markdown>
  );
}
