import {
  SplitButtonBase,
  type SplitButtonClassNames,
  type SplitButtonProps,
} from '../../components/SplitButton/SplitButton';
import { actionMenuClassNames } from '../ActionMenu/ActionMenu';
import { QuietButton } from '../Button/Button';

const splitButtonClassNames: SplitButtonClassNames = {
  root: 'motiv-comic-split-button',
  main: 'motiv-comic-split-button__main',
  toggle: 'motiv-comic-split-button__toggle',
};

export function SplitButton(props: SplitButtonProps) {
  return (
    <SplitButtonBase
      {...props}
      Button={QuietButton}
      classNames={splitButtonClassNames}
      menuClassNames={actionMenuClassNames}
    />
  );
}
