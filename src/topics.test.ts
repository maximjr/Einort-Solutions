import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { LANGS, type Lang } from './content.ts';
import { LEGAL_IDS } from './legal.ts';
import { DEFAULT_LINKS } from './links.ts';
import { PLANS, formatXaf } from './plans.ts';
import { legalPath, pagePath, renderPage, renderSitemap, renderTopicPage } from './render.ts';
import { TOPICS, TOPIC_IDS, TOPIC_META, topicPage, topicPath, topicsIn } from './topics.ts';

const links = DEFAULT_LINKS;
const all = LANGS.flatMap((lang) =>
  topicsIn(lang).map((id) => ({
    lang,
    id,
    path: topicPath(lang, id),
    html: renderTopicPage(lang, id, links),
  })),
);
const byPath = new Map<string, string>([
  ...LANGS.map((l) => [pagePath(l), renderPage(l, links)] as const),
  ...all.map((p) => [p.path, p.html] as const),
]);

/** What a reader sees in the page itself, without the menu, the footer and the tags. */
function visible(html: string): string {
  const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  return main
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');
}

const SMALL: Record<Lang, ReadonlySet<string>> = {
  fr: new Set('d de des du l le la les au aux à en et pour un une'.split(' ')),
  en: new Set('a an the in of for to and'.split(' ')),
};
/** Words only, singular, without the small words: how "logiciel achat" finds "logiciel d'achat". */
function words(text: string, lang: Lang): string {
  const kept = text
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter((w) => w && !SMALL[lang].has(w))
    .map((w) => w.replace(/ies$/, 'y').replace(/(?<=\p{L}{3})s$/u, ''));
  return ` ${kept.join(' ')} `;
}

describe('keywords', () => {
  const rows = readFileSync(new URL('../seo/keywords.csv', import.meta.url), 'utf8')
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((line) => {
      const cells = [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].map((m) =>
        (m[1] ?? '').replace(/^"|"$/g, ''),
      );
      return {
        keyword: cells[0] ?? '',
        lang: (cells[1] ?? '').toLowerCase() as Lang,
        address: cells[4] ?? '',
      };
    });

  it('number at least 100 and each has one page', () => {
    expect(rows.length).toBeGreaterThanOrEqual(100);
    expect(new Set(rows.map((r) => `${r.lang}:${r.keyword}`)).size).toBe(rows.length);
    for (const r of rows) expect(byPath.has(r.address), r.address).toBe(true);
  });

  it('are all in the text of their page', () => {
    const text = new Map([...byPath].map(([path, html]) => [path, visible(html)]));
    const missing = rows.filter(
      (r) => !words(text.get(r.address) ?? '', r.lang).includes(words(r.keyword, r.lang)),
    );
    expect(missing.map((r) => `${r.address} ${r.keyword}`)).toEqual([]);
  });
});

describe('subject pages', () => {
  it('are 18, with their own title, description and heading', () => {
    expect(all).toHaveLength(18);
    for (const key of ['title', 'description', 'h1', 'slug'] as const)
      expect(new Set(all.map((p) => topicPage(p.lang, p.id)[key])).size, key).toBe(18);
    for (const p of all) {
      const page = topicPage(p.lang, p.id);
      expect(page.title.length, page.title).toBeLessThanOrEqual(60);
      expect(page.description.length, page.description).toBeLessThanOrEqual(160);
      expect(page.description.length, page.description).toBeGreaterThanOrEqual(110);
      expect(p.html.match(/<h1[ >]/g), p.path).toHaveLength(1);
      expect(p.html).toContain(`<link rel="canonical" href="${links.site}${p.path}">`);
      expect(p.html).toContain('name="twitter:card"');
      expect(p.html).toContain(`${links.site}/assets/og-${p.lang}.png`);
      expect(p.html).not.toMatch(/undefined|NaN|\[object|\[\[/);
      expect(p.html).not.toMatch(/ on[a-z]+="| style="|gsap/);
    }
  });

  it('name the other language only where the page exists in it', () => {
    for (const p of all) {
      const langs = LANGS.filter((l) => TOPICS[l][p.id]);
      expect(p.html.match(/<link rel="alternate" hreflang="(fr|en)"/g), p.path).toHaveLength(
        langs.length,
      );
      const other = p.lang === 'fr' ? 'en' : 'fr';
      expect(p.html).toContain(`href="${topicPath(other, p.id)}" hreflang="${other}"`);
    }
    expect(topicPath('en', 'ohada-guide')).toBe('/en/');
    expect(topicPath('en', 'proforma-guide')).toBe('/en/');
  });

  it('link only to pages and sections that exist', () => {
    const known = new Set([
      ...byPath.keys(),
      ...LANGS.flatMap((l) => LEGAL_IDS.map((id) => legalPath(l, id))),
    ]);
    for (const [path, html] of byPath) {
      for (const [, href = ''] of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
        if (/^(https:|tel:|mailto:)/.test(href)) continue;
        const [to = '', hash] = href.split('#');
        const target = to === '' ? html : byPath.get(to);
        expect(to === '' || known.has(to), `${path} -> ${href}`).toBe(true);
        if (hash) expect(target, `${path} -> ${href}`).toContain(`id="${hash}"`);
      }
    }
  });

  it('are reached from the home page and listed in the sitemap', () => {
    const map = renderSitemap(links);
    for (const p of all) {
      expect(byPath.get(pagePath(p.lang))).toContain(`href="${p.path}"`);
      expect(map).toContain(`<loc>${links.site}${p.path}</loc>`);
    }
    // 2 home pages, 18 subject pages, 8 legal pages.
    expect(map.match(/<url>/g)).toHaveLength(28);
  });

  it('send trials to the ERP, and web projects to EINORT', () => {
    for (const p of all) {
      const hero = p.html.slice(p.html.indexOf('topic-hero'), p.html.indexOf('topic-doc'));
      const service = TOPIC_META[p.id].kind === 'service';
      expect(hero.includes(`href="${links.signUp}"`), p.path).toBe(!service);
      expect(hero.includes('https://wa.me/'), p.path).toBe(service);
      expect(p.html).not.toMatch(/\/register|einort-client|erp-demo/);
    }
  });

  it('name only prices in the plan table', () => {
    for (const p of all) {
      const prices = [
        ...visible(p.html).matchAll(/(\d{1,3}[,\u00a0]\d{3}) FCFA (?:par mois|a month)/g),
      ];
      const real = PLANS.map((plan) => formatXaf(plan.monthlyXaf, p.lang).replace(/\s/g, ' '));
      for (const [, price = ''] of prices)
        expect(real, p.path).toContain(price.replace(/\s/g, ' '));
      expect(prices.length > 0, p.path).toBe(
        TOPIC_META[p.id].plans !== 'none' || p.id === 'erp-guide',
      );
    }
  });

  it('say that purchasing and accounting need Business or Professional', () => {
    for (const p of all.filter((x) => TOPIC_META[x.id].plans === 'modules')) {
      const plan = p.html.slice(p.html.indexOf('id="t-plan"'), p.html.indexOf('id="t-faq"'));
      expect(plan).toContain('Business');
      expect(plan).toContain('Professional');
    }
  });

  it('keep French spaces and carry valid structured data', () => {
    for (const p of all) {
      if (p.lang === 'fr')
        expect(visible(p.html).replace(/\s*\n\s*/g, '')).not.toMatch(/\p{L} [?!:;]/u);
      const raw = /<script type="application\/ld\+json">(.*?)<\/script>/.exec(p.html)?.[1];
      const graph = JSON.parse(raw ?? '{}')['@graph'];
      expect(graph[0].url).toBe(links.site + p.path);
      expect(graph[1]['@type']).toBe('BreadcrumbList');
    }
  });

  it('use pictures that ship with the site', () => {
    for (const p of all)
      for (const [file] of p.html.matchAll(/\/assets\/shots\/[a-z0-9-]+\.webp/g)) {
        expect(file.startsWith(`/assets/shots/${p.lang}-`), file).toBe(true);
        expect(existsSync(new URL(`../static${file}`, import.meta.url)), file).toBe(true);
      }
    expect(TOPIC_IDS).toHaveLength(10);
  });
});
