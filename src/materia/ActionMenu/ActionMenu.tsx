import {
  ActionMenuBase,
  type ActionMenuClassNames,
  type ActionMenuProps,
} from '../../components/ActionMenu/ActionMenu';
import { Button } from '../Button';

export const actionMenuClassNames: ActionMenuClassNames = {
  content: 'motiv-materia-action-menu__content',
  item: 'motiv-materia-action-menu__item',
  icon: 'motiv-materia-action-menu__icon',
  text: 'motiv-materia-action-menu__text',
  reason: 'motiv-materia-action-menu__reason',
  chevron: 'motiv-materia-action-menu__chevron',
};

export function ActionMenu(props: ActionMenuProps) {
  return <ActionMenuBase {...props} Button={Button} classNames={actionMenuClassNames} />;
}
