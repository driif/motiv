import type { ButtonProps } from '../../components/Button';
import {
  SplitButtonBase,
  type SplitButtonClassNames,
  type SplitButtonProps,
} from '../../components/SplitButton/SplitButton';
import { actionMenuClassNames } from '../ActionMenu/ActionMenu';
import { Button } from '../Button/Button';

const splitButtonClassNames: SplitButtonClassNames = {
  root: 'motiv-comic-split-button',
  main: 'motiv-comic-split-button__main',
  toggle: 'motiv-comic-split-button__toggle',
};

// The main half bursts like any comic Button; the menu toggle stays quiet.
function SplitPart(props: ButtonProps) {
  return (
    <Button {...props} bursts={props.className === splitButtonClassNames.toggle ? [] : undefined} />
  );
}

export function SplitButton(props: SplitButtonProps) {
  return (
    <SplitButtonBase
      {...props}
      Button={SplitPart}
      classNames={splitButtonClassNames}
      menuClassNames={actionMenuClassNames}
    />
  );
}
