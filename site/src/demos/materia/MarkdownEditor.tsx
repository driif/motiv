import { Button } from '@driif/motiv/materia';
import { MarkdownEditor } from '@driif/motiv/materia/markdown';

export function MarkdownEditorDemo() {
  return (
    <form style={{ width: '100%', display: 'grid', gap: '1rem' }}>
      <MarkdownEditor
        label="Expedition report"
        name="report"
        rows={8}
        defaultValue={
          '## Ridge survey\n\nWrite **Markdown** and see the preview as you type.\n\n- Basalt samples logged\n- Quartz vein mapped'
        }
      />
      <Button type="reset" variant="outline" style={{ justifySelf: 'start' }}>
        Reset report
      </Button>
    </form>
  );
}
