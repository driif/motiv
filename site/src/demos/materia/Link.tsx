import { Link } from '@driif/motiv/materia';

export function LinkDemo() {
  return (
    <>
      <Link href="#getting-started">Back to the start</Link>
      <Link href="https://github.com/driif/motiv" external>
        Source on GitHub
      </Link>
      <p style={{ margin: 0 }}>
        Core samples are catalogued in the{' '}
        <Link href="#card" arrow={false}>
          mineral archive
        </Link>
        , sorted by depth.
      </p>
    </>
  );
}
