import { existsSync, readFileSync } from 'node:fs';
import { catalog, categories, groups, pages } from '../site/src/catalog.mjs';
import { examples, usedPages } from '../site/src/examples.mjs';

const entries = {
  kinetic: {
    '@driif/motiv': '../dist/index.js',
    '@driif/motiv/action-menu': '../dist/action-menu/index.js',
    '@driif/motiv/markdown': '../dist/markdown/index.js',
    '@driif/motiv/data-table': '../dist/data-table/index.js',
  },
  drawn: {
    '@driif/motiv/drawn': '../dist/drawn/index.js',
    '@driif/motiv/drawn/action-menu': '../dist/drawn/action-menu/index.js',
    '@driif/motiv/drawn/markdown': '../dist/drawn/markdown/index.js',
    '@driif/motiv/drawn/data-table': '../dist/drawn/data-table/index.js',
  },
  matrix: {
    '@driif/motiv/matrix': '../dist/matrix/index.js',
    '@driif/motiv/matrix/action-menu': '../dist/matrix/action-menu/index.js',
    '@driif/motiv/matrix/markdown': '../dist/matrix/markdown/index.js',
    '@driif/motiv/matrix/data-table': '../dist/matrix/data-table/index.js',
  },
  comic: {
    '@driif/motiv/comic': '../dist/comic/index.js',
    '@driif/motiv/comic/action-menu': '../dist/comic/action-menu/index.js',
    '@driif/motiv/comic/markdown': '../dist/comic/markdown/index.js',
    '@driif/motiv/comic/data-table': '../dist/comic/data-table/index.js',
  },
  materia: {
    '@driif/motiv/materia': '../dist/materia/index.js',
    '@driif/motiv/materia/action-menu': '../dist/materia/action-menu/index.js',
    '@driif/motiv/materia/markdown': '../dist/materia/markdown/index.js',
    '@driif/motiv/materia/data-table': '../dist/materia/data-table/index.js',
  },
};

const problems = [];
for (const { name, group } of categories) {
  if (!groups.some((known) => known.name === group)) {
    problems.push(`category ${name} has unknown group ${group}`);
  }
}
for (const [style, styleEntries] of Object.entries(entries)) {
  const sections = catalog[style];
  const defaultEntry = style === 'kinetic' ? '@driif/motiv' : `@driif/motiv/${style}`;
  const claimed = sections.flatMap((section) => section.symbols);
  for (const [index, name] of claimed.entries()) {
    if (claimed.indexOf(name) !== index) problems.push(`${style}: ${name} is claimed twice`);
  }
  for (const section of sections) {
    const entry = section.entry ?? defaultEntry;
    if (!(entry in styleEntries)) problems.push(`${style}: unknown entry ${entry}`);
  }
  const owners = new Map();
  for (const [entry, path] of Object.entries(styleEntries)) {
    const exported = Object.keys(await import(path));
    const entryClaims = sections
      .filter((section) => (section.entry ?? defaultEntry) === entry)
      .flatMap((section) => section.symbols);
    for (const name of exported) {
      if (owners.has(name))
        problems.push(`${name} is exported by both ${owners.get(name)} and ${entry}`);
      owners.set(name, entry);
      // cx is a helper, shown in the kinetic getting-started steps instead of a demo.
      if (!entryClaims.includes(name) && !(entry === '@driif/motiv' && name === 'cx'))
        problems.push(`${entry}: ${name} is exported but not on the site`);
    }
    for (const name of entryClaims) {
      if (!exported.includes(name))
        problems.push(`${entry}: ${name} is on the site but not exported`);
    }
  }
  const page = readFileSync(new URL(`../site/src/pages/${style}/index.astro`, import.meta.url));
  if (style === 'kinetic' && !String(page).includes('cx(')) {
    problems.push('kinetic: cx is neither on the site nor in the getting-started snippet');
  }
  // Component pages and the sidebar come from pages(): every section on exactly one page.
  const placed = pages(style).flatMap((page) => page.sections.map((section) => section.id));
  for (const { id } of sections) {
    const count = placed.filter((placedId) => placedId === id).length;
    if (count !== 1) problems.push(`${style}: section #${id} is on ${count} pages`);
  }
  const slugs = pages(style).map((page) => page.slug);
  for (const [index, slug] of slugs.entries()) {
    if (slugs.indexOf(slug) !== index) problems.push(`${style}: two pages share the slug ${slug}`);
  }
  for (const { name } of categories) {
    if (!sections.some((section) => section.category === name)) {
      problems.push(`${style}: no section for category ${name}`);
    }
  }
  for (const { id, demo, category, group } of sections) {
    if (category !== null && !categories.some(({ name }) => name === category)) {
      problems.push(`${style}: section #${id} has unknown category ${category}`);
    }
    if (category === null && !groups.some(({ name }) => name === group)) {
      problems.push(`${style}: style-specific section #${id} has unknown group ${group}`);
    }
    if (!existsSync(new URL(`../site/src/demos/${style}/${demo}.tsx`, import.meta.url))) {
      problems.push(`${style}: demo site/src/demos/${style}/${demo}.tsx is missing`);
    }
    // Each style overrides :root tokens and shares class names, so demos render in iframes.
    if (!existsSync(new URL(`../site/src/pages/preview/${style}/${id}.astro`, import.meta.url))) {
      problems.push(`${style}: preview site/src/pages/preview/${style}/${id}.astro is missing`);
    }
  }
}

// Example apps: the same ones in every style, each using at least its listed category pages.
for (const { id, title, components } of examples) {
  for (const name of components) {
    if (!categories.some((category) => category.name === name)) {
      problems.push(`example ${id} lists unknown category ${name}`);
    }
  }
  for (const style of Object.keys(entries)) {
    if (pages(style).some((page) => page.slug === 'examples')) {
      problems.push(`${style}: a component page takes the examples slug`);
    }
    const file = new URL(`../site/src/examples/${style}/${title}.tsx`, import.meta.url);
    if (
      !existsSync(
        new URL(`../site/src/pages/preview/${style}/examples/${id}.astro`, import.meta.url),
      )
    ) {
      problems.push(
        `${style}: preview site/src/pages/preview/${style}/examples/${id}.astro is missing`,
      );
    }
    if (!existsSync(file)) {
      problems.push(`${style}: example site/src/examples/${style}/${title}.tsx is missing`);
      continue;
    }
    const source = String(readFileSync(file));
    if (!new RegExp(`export function ${title}\\b`).test(source)) {
      problems.push(`${style}: example ${title}.tsx does not export function ${title}`);
    }
    const used = usedPages(style, source).map((page) => page.title);
    for (const name of components) {
      if (!used.includes(name)) problems.push(`${style}: example ${title} does not use ${name}`);
    }
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('site coverage ok');
