import { readdirSync, statSync } from 'node:fs';
import { pages as componentPages, styles } from '../site/src/catalog.mjs';
import { examples } from '../site/src/examples.mjs';

// Bytes, about 15% above the sizes measured when the budget was set; raise them on purpose.
const pages = {
  // Raised from 28_500 for the fifth style's card and tour stop (measured 29_846).
  'index.html': 34_500,
  // Raised from 56_000 for the sidebar's Overview example link (measured 56_074).
  'kinetic/index.html': 64_500,
  'drawn/index.html': 82_000,
  'matrix/index.html': 83_000,
  'comic/index.html': 73_500,
  'materia/index.html': 85_000,
};
// Every generated component page, /<style>/<slug>/; the largest measured 56_918 (materia table,
// the longest sidebar).
const componentPage = 65_500;
// Example app pages, /<style>/examples/<id>/, carry a whole app's highlighted source; the largest
// measured 108_443 (materia overview).
const examplePage = 125_000;
// Raised from 720_000 for materia.css, the fifth style's stylesheet and its textures
// (measured 871_682).
const totalCss = 1_000_000;
const largestJs = 245_000;

const dist = new URL('../site/dist/', import.meta.url);
const size = (path) => statSync(new URL(path, dist)).size;
const assets = readdirSync(new URL('_astro/', dist)).map((name) => ({
  name,
  size: size(`_astro/${name}`),
}));

const problems = [];
const check = (label, actual, budget) => {
  if (actual > budget) problems.push(`${label} is ${actual} bytes, over the ${budget} byte budget`);
};
for (const [path, budget] of Object.entries(pages)) check(path, size(path), budget);
for (const style of styles) {
  for (const { slug } of componentPages(style)) {
    const path = `${style}/${slug}/index.html`;
    check(path, size(path), componentPage);
  }
  check(`${style}/examples/index.html`, size(`${style}/examples/index.html`), componentPage);
  for (const { id } of examples) {
    const path = `${style}/examples/${id}/index.html`;
    check(path, size(path), examplePage);
  }
}
const cssBytes = assets
  .filter(({ name }) => name.endsWith('.css'))
  .reduce((sum, { size }) => sum + size, 0);
check('total CSS', cssBytes, totalCss);
for (const file of assets.filter(({ name }) => name.endsWith('.js'))) {
  check(`_astro/${file.name}`, file.size, largestJs);
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('site size ok');
