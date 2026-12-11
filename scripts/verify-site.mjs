import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const errors = [];
const checks = [];

function assert(condition, message) {
  if (!condition) {
    errors.push(message);
  } else {
    checks.push(message);
  }
}

// 1. Expected Phase 1 routes & assets
const expectedFiles = [
  'index.html',
  'about/index.html',
  'research/index.html',
  'research/brax-calibration-qa/index.html',
  'research/multimodal-interaction-learning/index.html',
  'publications/index.html',
  'open-science/index.html',
  'contact/index.html',
  '404.html',
  'favicon.svg',
  'robots.txt',
  'sitemap-index.xml',
];

for (const rel of expectedFiles) {
  const full = path.join(distDir, rel);
  assert(fs.existsSync(full), `Expected build artifact exists: ${rel}`);
}

// 2. Collect all HTML files in dist
function walkHtml(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkHtml(full));
    } else if (entry.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

const htmlFiles = fs.existsSync(distDir) ? walkHtml(distDir) : [];
assert(htmlFiles.length >= 9, `Built HTML file count >= 9 (found ${htmlFiles.length})`);

// 3. Validate each HTML file
const forbiddenPatterns = [
  /lorem ipsum/i,
  /TODO/,
  /FIXME/,
  /93060\s*78820/,
  /CMPB-D-26-07832/i,
  /Paper ID:\s*385/i,
  /Swasthya Doot/i,
  /SOTLI/,
  /federated traffic/i,
  /ECG risk-controlled/i,
  /example\.com/i,
  /<github-username>/i,
];

let brokenLinkCount = 0;
let unsafeBlankCount = 0;

for (const file of htmlFiles) {
  const relFile = path.relative(distDir, file);
  const html = fs.readFileSync(file, 'utf8');

  assert(/<html[^>]+lang="en"/.test(html), `${relFile}: <html lang="en"> present`);
  assert(/<header\b/.test(html), `${relFile}: <header> landmark present`);
  assert(/<main\b[^>]*id="main-content"/.test(html), `${relFile}: <main id="main-content"> present`);
  assert(/<footer\b/.test(html), `${relFile}: <footer> landmark present`);
  assert(/class="skip-link"\s+href="#main-content"/.test(html), `${relFile}: skip link present`);

  const h1Matches = html.match(/<h1\b/g) || [];
  assert(h1Matches.length === 1, `${relFile}: exactly one <h1> (found ${h1Matches.length})`);

  for (const pat of forbiddenPatterns) {
    assert(!pat.test(html), `${relFile}: does not contain forbidden/leak pattern ${pat}`);
  }

  // Check internal links (href="/..." and src="/...")
  const attrRegex = /(?:href|src)="([^"]+)"/g;
  let match;
  while ((match = attrRegex.exec(html)) !== null) {
    const target = match[1];
    if (
      target.startsWith('http://') ||
      target.startsWith('https://') ||
      target.startsWith('mailto:') ||
      target.startsWith('#') ||
      target.startsWith('data:')
    ) {
      continue;
    }
    const cleanTarget = target.split('#')[0].split('?')[0];
    if (!cleanTarget.startsWith('/')) continue;

    const directPath = path.join(distDir, cleanTarget);
    const indexPath = path.join(distDir, cleanTarget, 'index.html');
    const exists =
      (fs.existsSync(directPath) && fs.statSync(directPath).isFile()) ||
      (fs.existsSync(indexPath) && fs.statSync(indexPath).isFile());
    if (!exists) {
      brokenLinkCount += 1;
      errors.push(`${relFile}: broken internal target "${target}"`);
    }
  }

  // Check target="_blank" security attributes
  const blankRegex = /<a\b[^>]*target="_blank"[^>]*>/g;
  let bMatch;
  while ((bMatch = blankRegex.exec(html)) !== null) {
    const tag = bMatch[0];
    if (!/rel="[^"]*noopener[^"]*noreferrer[^"]*"/.test(tag) && !/rel="[^"]*noreferrer[^"]*noopener[^"]*"/.test(tag)) {
      unsafeBlankCount += 1;
      errors.push(`${relFile}: target="_blank" link missing rel="noopener noreferrer": ${tag}`);
    }
  }
}

assert(brokenLinkCount === 0, 'All internal href/src targets resolve inside dist/');
assert(unsafeBlankCount === 0, 'All external target="_blank" links include noopener noreferrer');

// 4. Verify seed ORCID and Zenodo DOI links appear in output
const homeHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
assert(
  homeHtml.includes('https://orcid.org/0009-0004-9355-2011'),
  'Homepage includes verified ORCID link'
);
assert(
  homeHtml.includes('https://doi.org/10.5281/zenodo.24997420'),
  'Homepage includes BRAX-Calibration-QA Zenodo DOI'
);
assert(
  homeHtml.includes('https://doi.org/10.5281/zenodo.24757410'),
  'Homepage includes Multimodal Interaction Learning Zenodo DOI'
);

// 5. Verify WCAG 2.2 AA contrast ratios for Paper & Pine tokens
function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hex1, hex2) {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

const contrastPairs = [
  // Light theme text (4.5:1 AA)
  ['Light text-primary on background', '#202925', '#F7F5EF', 4.5],
  ['Light text-primary on surface', '#202925', '#FFFFFF', 4.5],
  ['Light text-primary on surface-muted', '#202925', '#ECEAE2', 4.5],
  ['Light text-secondary on background', '#59645F', '#F7F5EF', 4.5],
  ['Light text-secondary on surface-muted', '#59645F', '#ECEAE2', 4.5],
  ['Light accent on background', '#245C50', '#F7F5EF', 4.5],
  ['Light accent on surface', '#245C50', '#FFFFFF', 4.5],
  ['Light accent-ink on accent', '#FFFFFF', '#245C50', 4.5],
  ['Light accent-warm on background', '#9B5034', '#F7F5EF', 4.5],
  ['Light border-control on background (UI 3:1)', '#74807A', '#F7F5EF', 3.0],
  // Dark theme text (4.5:1 AA)
  ['Dark text-primary on background', '#E7ECE7', '#151D1B', 4.5],
  ['Dark text-primary on surface', '#E7ECE7', '#202C27', 4.5],
  ['Dark text-primary on surface-muted', '#E7ECE7', '#28352F', 4.5],
  ['Dark text-secondary on background', '#A9B7AF', '#151D1B', 4.5],
  ['Dark text-secondary on surface-muted', '#A9B7AF', '#28352F', 4.5],
  ['Dark accent on background', '#91C8B5', '#151D1B', 4.5],
  ['Dark accent on surface', '#91C8B5', '#202C27', 4.5],
  ['Dark accent-ink on accent', '#151D1B', '#91C8B5', 4.5],
  ['Dark accent-warm on background', '#D69C7D', '#151D1B', 4.5],
  ['Dark border-control on background (UI 3:1)', '#6E8077', '#151D1B', 3.0],
];

for (const [label, fg, bg, minRatio] of contrastPairs) {
  const ratio = contrastRatio(fg, bg);
  assert(
    ratio >= minRatio,
    `Contrast ${label}: ${ratio.toFixed(2)}:1 >= ${minRatio.toFixed(1)}:1`
  );
}

console.log(`Verification checks passed: ${checks.length}`);
if (errors.length > 0) {
  console.error(`\nVerification failures (${errors.length}):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}
console.log('All static build, link, privacy, and contrast checks passed.');
