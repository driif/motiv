import { useId } from 'react';
import type { AccordionProps } from '../../components/Accordion';
import { cx } from '../../utils/cx';
import { useDisclosure } from '../../utils/useDisclosure';

export function Accordion({
  items,
  multiple = false,
  defaultOpen = [],
  open,
  onOpenChange,
  headingLevel = 3,
  className,
  ...props
}: AccordionProps) {
  const baseId = useId();
  const { openIds, toggle } = useDisclosure({ multiple, defaultOpen, open, onOpenChange });
  const Heading = `h${headingLevel}` as const;

  return (
    <div {...props} className={cx('motiv-materia-accordion', className)}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const triggerId = `${baseId}-${item.id}-t`;
        const panelId = `${baseId}-${item.id}-p`;
        return (
          <div key={item.id} className="motiv-materia-accordion__item">
            <Heading className="motiv-materia-accordion__heading">
              <button
                id={triggerId}
                type="button"
                className="motiv-materia-accordion__trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
              >
                {item.title}
                <span className="motiv-materia-accordion__glyph" aria-hidden="true" />
              </button>
            </Heading>
            <section
              id={panelId}
              aria-labelledby={triggerId}
              className="motiv-materia-accordion__panel"
              hidden={!isOpen}
            >
              {item.content}
            </section>
          </div>
        );
      })}
    </div>
  );
}
