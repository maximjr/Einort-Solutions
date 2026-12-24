// Builds the landing page into dist/: one plain HTML page per language, the stylesheet, the
// self-hosted fonts, the scripts, robots.txt and sitemap.xml. Run with `node scripts/build.ts` (Node 22
// strips the TypeScript types itself). Addresses come from SITE_URL, SIGN_UP_URL and SIGN_IN_URL.
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGS } from '../src/content.ts';
import { linksFromEnv } from '../src/links.ts';
import { LEGAL_IDS } from '../src/legal.ts';
import {
  legalPath,
  pagePath,
  renderLegalPage,
  renderPage,
  renderRobots,
  renderSitemap,
  renderTopicPage,
} from '../src/render.ts';
import { topicPath, topicsIn } from '../src/topics.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const require = createRequire(import.meta.url);
const links = linksFromEnv(process.env);

rmSync(dist, { recursive: true, force: true });
mkdirSync(join(dist, 'assets', 'fonts'), { recursive: true });
mkdirSync(join(dist, 'assets', 'js'), { recursive: true });
cpSync(join(root, 'static'), dist, { recursive: true });

const fonts: Record<string, string> = {
  'plus-jakarta-sans.woff2':
    '@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2',
  'dm-sans.woff2': '@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2',
};
for (const [name, from] of Object.entries(fonts)) {
  cpSync(require.resolve(from), join(dist, 'assets', 'fonts', name));
}

// GSAP 3.15.1 (Standard licence) is served from this site, so the CSP stays script-src 'self'.
for (const name of ['gsap.min.js', 'ScrollTrigger.min.js']) {
  cpSync(require.resolve(`gsap/dist/${name}`), join(dist, 'assets', 'js', name));
}

// The stylesheet and scripts are cached for a day (vercel.json), so each address carries a hash of
// the file: a release changes the address and phones fetch the new file at once.
const versioned = (html: string) =>
  html.replace(/(href|src)="(\/assets\/[^"?]+\.(?:css|js))"/g, (_, attr: string, path: string) => {
    const hash = createHash('sha256')
      .update(readFileSync(join(dist, path)))
      .digest('hex')
      .slice(0, 10);
    return `${attr}="${path}?v=${hash}"`;
  });

let pages = 0;
function write(path: string, html: string) {
  const dir = join(dist, path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), versioned(html));
  pages += 1;
}
for (const lang of LANGS) {
  write(pagePath(lang), renderPage(lang, links));
  for (const id of LEGAL_IDS) write(legalPath(lang, id), renderLegalPage(lang, id, links));
  for (const id of topicsIn(lang)) write(topicPath(lang, id), renderTopicPage(lang, id, links));
}
writeFileSync(join(dist, 'sitemap.xml'), renderSitemap(links));
writeFileSync(join(dist, 'robots.txt'), renderRobots(links));
console.log(`Built ${pages} pages into dist/ for ${links.site}`);
