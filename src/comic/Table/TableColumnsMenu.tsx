import type { TableColumnsMenuProps } from '../../components/Table';
import { cx } from '../../utils/cx';
import { useColumnsMenu } from '../../utils/useColumnsMenu';
import { Button } from '../Button';
import { Checkbox } from '../Checkbox';

export function TableColumnsMenu({
  columns,
  hiddenColumns,
  onHiddenColumnsChange,
  label = 'Columns',
  size,
  className,
  ...props
}: TableColumnsMenuProps) {
  const { triggerProps, panelProps, checkboxProps } = useColumnsMenu({
    columns,
    hiddenColumns,
    onHiddenColumnsChange,
  });

  return (
    <div {...props} className={cx('motiv-comic-table-menu', className)}>
      <Button {...triggerProps} variant="outline" size={size} bursts={[]}>
        {label}
      </Button>
      <fieldset {...panelProps} aria-label={label} className="motiv-comic-table-menu__panel">
        {columns.map((column) => (
          <Checkbox key={column.id} label={column.label} {...checkboxProps(column.id)} />
        ))}
      </fieldset>
    </div>
  );
}
