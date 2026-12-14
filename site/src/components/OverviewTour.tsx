import { buttonClassName, SegmentedControl } from '@driif/motiv';
import { useState } from 'react';

const styles = ['kinetic', 'drawn', 'matrix', 'comic', 'materia'];
const options = styles.map((style) => ({ value: style, label: style }));

// Rendered client-only, so the frame loads the visitor's last style without loading kinetic first.
function lastStyle() {
  let style: string | null = null;
  try {
    style = localStorage.getItem('motiv-site-style');
  } catch {}
  return style && styles.includes(style) ? style : 'kinetic';
}

export function OverviewTour() {
  const [style, setStyle] = useState(lastStyle);
  return (
    <div className="site-view__panel">
      <div className="site-view__bar site-overview__bar">
        <SegmentedControl
          label="Overview style"
          options={options}
          value={style}
          onChange={setStyle}
        />
        <a
          className={buttonClassName({ variant: 'outline', size: 'sm' })}
          href={`/${style}/examples/overview/`}
        >
          Open full page
        </a>
      </div>
      <iframe
        className="site-overview__frame"
        src={`/preview/${style}/examples/overview/`}
        title={`Overview example, ${style} style`}
        loading="lazy"
      />
    </div>
  );
}
