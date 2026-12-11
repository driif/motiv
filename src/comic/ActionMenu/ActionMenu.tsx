import {
  ActionMenuBase,
  type ActionMenuClassNames,
  type ActionMenuProps,
} from '../../components/ActionMenu/ActionMenu';
import { QuietButton } from '../Button/Button';

export const actionMenuClassNames: ActionMenuClassNames = {
  content: 'motiv-comic-action-menu__content',
  item: 'motiv-comic-action-menu__item',
  icon: 'motiv-comic-action-menu__icon',
  text: 'motiv-comic-action-menu__text',
  reason: 'motiv-comic-action-menu__reason',
  chevron: 'motiv-comic-action-menu__chevron',
};

export function ActionMenu(props: ActionMenuProps) {
  return <ActionMenuBase {...props} Button={QuietButton} classNames={actionMenuClassNames} />;
}
