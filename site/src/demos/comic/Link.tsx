import { Link } from '@driif/motiv/comic';

export function LinkDemo() {
  return (
    <>
      <Link href="#getting-started">Back to the start</Link>
      <Link href="https://github.com/driif/motiv" external>
        Source on GitHub
      </Link>
      <p style={{ margin: 0 }}>
        Read the{' '}
        <Link href="#card" arrow={false}>
          next panel
        </Link>{' '}
        before you turn the page.
      </p>
    </>
  );
}
