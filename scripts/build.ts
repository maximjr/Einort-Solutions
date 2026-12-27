// Builds the landing page into dist/: one plain HTML page per language, the stylesheet, the
// script, robots.txt and sitemap.xml. Run with `node scripts/build.ts` (Node 22
// strips the TypeScript types itself). Addresses come from SITE_URL, SIGN_UP_URL and SIGN_IN_URL.
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { transformSync } from 'esbuild';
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
const links = linksFromEnv(process.env);

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
cpSync(join(root, 'static'), dist, { recursive: true });

// The stylesheet and the script are written to be read; visitors get them without the spaces.
for (const [name, loader] of [
  ['site.css', 'css'],
  ['js/site.js', 'js'],
] as const) {
  const file = join(dist, 'assets', name);
  const { code } = transformSync(readFileSync(file, 'utf8'), { loader, minify: true });
  writeFileSync(file, code);
}

// The stylesheet and scripts are cached for a year (vercel.json), so each address carries a hash of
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
