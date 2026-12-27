import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { COPY, LANGS, type Copy } from './content.ts';
import { DEFAULT_LINKS, digits, linksFromEnv } from './links.ts';
import { MONTHS_PAID_PER_YEAR, PLANS, formatXaf, yearlyXaf } from './plans.ts';
import { ERP_MENU, ROLE_CODES, ROLE_MENUS } from './erp-menu.ts';
import { LEGAL, LEGAL_IDS } from './legal.ts';
import { topicsIn } from './topics.ts';
import {
  SHOTS,
  esc,
  frenchSpaces,
  renderLegalPage,
  renderPage,
  renderSitemap,
  shotFile,
  renderTopicPage,
} from './render.ts';

const links = DEFAULT_LINKS;
const pages = Object.fromEntries(LANGS.map((l) => [l, renderPage(l, links)])) as Record<
  (typeof LANGS)[number],
  string
>;

/** Every string leaf of a copy object, with its path, so French and English can be compared. */
function shape(value: unknown, path = ''): string[] {
  if (typeof value === 'string') return [path];
  if (typeof value === 'function') return [`${path}()`];
  if (Array.isArray(value))
    return [`${path}[${value.length}]`, ...value.flatMap((v, i) => shape(v, `${path}[${i}]`))];
  return Object.entries(value as object).flatMap(([k, v]) => shape(v, path ? `${path}.${k}` : k));
}

describe('prices', () => {
  it('match the plan table EINORT set', () => {
    expect(PLANS.map((p) => [p.code, p.monthlyXaf, p.users, p.shops])).toEqual([
      ['STARTER', 7500, 2, 1],
      ['BUSINESS', 15000, 5, 2],
      ['PROFESSIONAL', 25000, 15, 5],
    ]);
  });

  it('charge ten months for a year', () => {
    expect(MONTHS_PAID_PER_YEAR).toBe(10);
    expect(PLANS.map(yearlyXaf)).toEqual([75000, 150000, 250000]);
  });

  it('are whole XAF written the local way', () => {
    expect(formatXaf(7500, 'fr')).toBe('7 500');
    expect(formatXaf(250000, 'fr')).toBe('250 000');
    expect(formatXaf(7500, 'en')).toBe('7,500');
    expect(formatXaf(999, 'en')).toBe('999');
    expect(() => formatXaf(7.5, 'en')).toThrow(RangeError);
    expect(() => formatXaf(-1, 'fr')).toThrow(RangeError);
  });

  it('appear on both pages, monthly and yearly', () => {
    for (const lang of LANGS) {
      for (const plan of PLANS) {
        expect(pages[lang]).toContain(esc(formatXaf(plan.monthlyXaf, lang)));
        expect(pages[lang]).toContain(esc(formatXaf(yearlyXaf(plan), lang)));
      }
    }
  });

  it('list POS and Inventory on every card', () => {
    for (const lang of LANGS) {
      const cards = pages[lang].split('class="plan-rows"').slice(1);
      expect(cards).toHaveLength(3);
      for (const card of cards) {
        expect(card.split('</ul>')[0]).toContain(esc(COPY[lang].prices.posInventory));
      }
    }
  });

  it('say who each plan is for, its support, and what every plan includes', () => {
    for (const lang of LANGS) {
      const p = COPY[lang].prices;
      for (const plan of PLANS) {
        expect(pages[lang]).toContain(esc(p.audience[plan.code]));
        expect(pages[lang]).toContain(esc(p.support[plan.code]));
      }
      expect(p.every).toHaveLength(12);
      for (const f of p.every) expect(pages[lang]).toContain(esc(f));
    }
    expect(COPY.fr.prices.every).toHaveLength(COPY.en.prices.every.length);
  });

  it('list Purchasing and Accounting on the Business and Professional cards only', () => {
    expect(PLANS.map((p) => [p.code, p.modules])).toEqual([
      ['STARTER', false],
      ['BUSINESS', true],
      ['PROFESSIONAL', true],
    ]);
    for (const lang of LANGS) {
      const p = COPY[lang].prices;
      const cards = pages[lang].split('class="plan-rows"').slice(1);
      expect(cards).toHaveLength(3);
      for (const [i, plan] of PLANS.entries()) {
        const card = cards[i]!.split('</ul>')[0]!;
        expect(card.includes(esc(p.purchase)), plan.code).toBe(plan.modules);
        expect(card.includes(esc(p.accounting)), plan.code).toBe(plan.modules);
      }
    }
  });
});

describe('text', () => {
  it('has the same sections in French and English', () => {
    expect(shape(COPY.en)).toEqual(shape(COPY.fr));
  });

  it('leaves no placeholder or empty string', () => {
    const leaves = (c: Copy) => JSON.stringify(c);
    for (const lang of LANGS) {
      expect(leaves(COPY[lang])).not.toMatch(/\[[A-ZÉ -]+\]|""/);
      expect(pages[lang]).not.toMatch(/\[[A-ZÉ -]+\]|undefined|NaN|\[object/);
    }
  });

  it('marks each page with its language and links the other one', () => {
    expect(pages.fr).toContain('<html lang="fr">');
    expect(pages.en).toContain('<html lang="en">');
    expect(pages.fr).toContain('href="/en/" hreflang="en"');
    expect(pages.en).toContain('href="/fr/" hreflang="fr"');
    for (const lang of LANGS) {
      expect(pages[lang]).toContain(`<link rel="canonical" href="${links.site}/${lang}/">`);
      expect(pages[lang].match(/<h1[ >]/g)).toHaveLength(1);
    }
  });

  it('never lets a French ? ! : ; start a line', () => {
    expect(frenchSpaces('Puis-je ? Oui : non ; si !')).toBe(
      'Puis-je\u00a0? Oui\u00a0: non\u00a0; si\u00a0!',
    );
    expect(pages.fr).not.toMatch(/ [?!:;]/);
    expect(pages.en).not.toContain('\u00a0?');
  });

  it('escapes text', () => {
    expect(esc(`<a href="x">'&'</a>`)).toBe(
      '&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;',
    );
  });
});

describe('links', () => {
  it('point every in-page link at a section that exists', () => {
    for (const lang of LANGS) {
      const ids = new Set([...pages[lang].matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
      const anchors = [...pages[lang].matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
      expect(anchors.length).toBeGreaterThan(0);
      for (const a of anchors) expect(ids, `#${a} on /${lang}/`).toContain(a);
    }
  });

  it('use only https, the two language pages, tel and mailto', () => {
    for (const lang of LANGS) {
      const hrefs = [...pages[lang].matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => m[1] ?? '');
      for (const href of hrefs) {
        expect(href, href).toMatch(
          /^(#[a-z]+|\/(fr|en)\/|https:\/\/|tel:\+\d+$|mailto:[^@\s]+@[^@\s]+$)/,
        );
      }
    }
  });

  it('send the trial buttons to sign-up and sign-in to the ERP, never to the demo', () => {
    for (const lang of LANGS) {
      // One address for both (EINORT, 2026-12-24); the demo is kept for EINORT only.
      expect(pages[lang]).toContain(`href="${links.signUp}"`);
      expect(pages[lang]).not.toMatch(/\/register|einort-client/);
      expect(pages[lang]).toContain(`href="${links.signIn}"`);
      expect(pages[lang]).not.toMatch(/erp-demo|[?&]role=/);
      expect(pages[lang]).not.toMatch(/\bd[ée]mo\b/i);
    }
    expect(links.signUp).toBe('https://erp.einortsolutions.com/');
    expect(links.signIn).toBe(links.signUp);
  });

  it('dial and message the numbers EINORT gave', () => {
    expect(pages.fr).toContain('href="tel:+237686661578"');
    expect(pages.fr).toContain(`href="https://wa.me/${digits(links.whatsapp)}"`);
    expect(pages.en).toContain('href="mailto:einortsolutions237@gmail.com"');
  });

  it('can be moved by environment, https only', () => {
    const moved = linksFromEnv({
      SITE_URL: 'https://einortsolutions.com/',
      SIGN_UP_URL: 'https://app.example.test/register',
    });
    expect(moved.site).toBe('https://einortsolutions.com');
    expect(moved.signUp).toBe('https://app.example.test/register');
    expect(moved.signIn).toBe(DEFAULT_LINKS.signIn);
    expect(() => linksFromEnv({ SIGN_UP_URL: 'http://insecure.test' })).toThrow(/https/);
    expect(() => linksFromEnv({ SITE_URL: 'not a url' })).toThrow();
  });

  it('list the home and legal pages in the sitemap with their alternates', () => {
    const map = renderSitemap(links);
    expect(map).toContain(`<loc>${links.site}/fr/</loc>`);
    expect(map).toContain(`<loc>${links.site}/en/</loc>`);
    for (const id of LEGAL_IDS) expect(map).toContain(`<loc>${links.site}/en/${id}/</loc>`);
    // 13 pages in 2 languages (home, 8 subjects, 4 legal) with 2 alternates, 2 French guides with 1.
    expect(map.match(/hreflang=/g)).toHaveLength(54);
  });
});

describe('legal pages', () => {
  it('link each legal page from the footer in both languages', () => {
    for (const lang of LANGS) {
      for (const id of LEGAL_IDS) expect(pages[lang]).toContain(`href="/${lang}/${id}/"`);
    }
  });

  it('render every page with its title, contact links and no left-over token', () => {
    for (const lang of LANGS) {
      for (const id of LEGAL_IDS) {
        const html = renderLegalPage(lang, id, links);
        expect(html).toContain(`<html lang="${lang}">`);
        expect(html).toContain(`<h1>${esc(LEGAL[lang].pages[id].title)}</h1>`);
        expect(html).toContain(`mailto:${links.email}`);
        expect(html).not.toMatch(/\[\[|\]\]/);
        expect(html).toContain(`hreflang="${lang === 'fr' ? 'en' : 'fr'}" lang`);
        // The section links in the header lead back to the home page.
        expect(html).toContain(`href="/${lang}/#features"`);
      }
    }
  });

  it('give both languages the same sections', () => {
    for (const id of LEGAL_IDS) {
      expect(LEGAL.fr.pages[id].sections.length).toBe(LEGAL.en.pages[id].sections.length);
    }
  });
});

describe('scripts', () => {
  it("load only the site's own files, deferred, plus one JSON-LD block", () => {
    for (const lang of LANGS) {
      const srcs = [...pages[lang].matchAll(/<script src="([^"]+)" defer><\/script>/g)].map(
        (m) => m[1],
      );
      expect(srcs).toEqual(['/assets/js/site.js']);
      expect(pages[lang].match(/<script/g)).toHaveLength(2);
      expect(pages[lang]).not.toMatch(/ on[a-z]+="/);
    }
  });

  it('describe the product and its real prices in structured data', () => {
    for (const lang of LANGS) {
      const raw = /<script type="application\/ld\+json">(.*?)<\/script>/.exec(pages[lang])?.[1];
      const data = JSON.parse(raw ?? '{}');
      const app = data['@graph'].find(
        (n: { '@type': string }) => n['@type'] === 'SoftwareApplication',
      );
      expect(app.offers.map((o: { price: string }) => Number(o.price))).toEqual(
        PLANS.map((p) => p.monthlyXaf),
      );
      expect(app.offers.every((o: { priceCurrency: string }) => o.priceCurrency === 'XAF')).toBe(
        true,
      );
    }
  });

  it('ship site.js and are allowed by the CSP', () => {
    expect(existsSync(new URL('../static/assets/js/site.js', import.meta.url))).toBe(true);
    const vercel = readFileSync(new URL('../vercel.json', import.meta.url), 'utf8');
    expect(vercel).toContain("script-src 'self';");
    expect(vercel).not.toContain('unsafe-inline');
  });
});

describe('screenshots', () => {
  it('exist for every size the page asks for, in both languages', () => {
    for (const lang of LANGS) {
      const used = [...pages[lang].matchAll(/\/assets\/shots\/[a-z0-9-]+\.webp/g)].map((m) => m[0]);
      expect(used.length).toBeGreaterThan(8);
      for (const file of new Set(used)) {
        expect(file.startsWith(`/assets/shots/${lang}-`), file).toBe(true);
        expect(existsSync(new URL(`../static${file}`, import.meta.url)), file).toBe(true);
      }
      for (const [id, s] of Object.entries(SHOTS))
        for (const w of s.widths)
          expect(
            existsSync(
              new URL(`../static${shotFile(lang, id as keyof typeof SHOTS, w)}`, import.meta.url),
            ),
          ).toBe(true);
    }
  });

  it('carry a description and a size, so nothing shifts', () => {
    for (const lang of LANGS) {
      const imgs = [...pages[lang].matchAll(/<img [^>]*>/g)].map((m) => m[0]);
      for (const img of imgs) {
        expect(img, img).toMatch(/ width="\d+" height="\d+"/);
        expect(img, img).toMatch(/ alt="/);
      }
    }
  });
});

describe('roles', () => {
  // The two checks that compare ERP_MENU and ROLE_MENUS with the ERP's own navigation and
  // permission catalogue run in the Einort-ERP repository, where that code lives.
  it('never say the manager approves expenses or devices', () => {
    for (const lang of LANGS) {
      const manager = COPY[lang].roles.items.find((r) => r.code === 'MANAGER');
      expect(manager?.text).not.toMatch(/dépenses|expenses|appareil|device/i);
    }
  });
});

describe('logo and icons', () => {
  it('use the EINORT ERP logo files that ship with the site', () => {
    for (const file of ['logo.png', 'assets/logo.webp', 'favicon.png', 'apple-touch-icon.png'])
      expect(existsSync(new URL(`../static/${file}`, import.meta.url))).toBe(true);
    for (const lang of LANGS) {
      expect(pages[lang]).toContain('<img src="/assets/logo.webp" alt=""');
      expect(pages[lang]).toContain('<link rel="icon" href="/favicon.png" type="image/png">');
      expect(pages[lang]).toContain('<link rel="apple-touch-icon" href="/apple-touch-icon.png">');
    }
  });
});

describe('speed', () => {
  const css = readFileSync(new URL('../static/assets/site.css', import.meta.url), 'utf8');

  it('never hides the first screen or a section while a script loads', () => {
    expect(css).not.toContain('motion-ready');
    const motion = css.slice(css.indexOf('/* ---------- Motion ---------- */'));
    expect(motion).not.toMatch(/opacity: 0/);
  });

  it('downloads only the hero picture that shows', () => {
    for (const lang of LANGS) {
      expect(pages[lang]).not.toContain('loading="eager"');
      const preloads = [...pages[lang].matchAll(/<link rel="preload" as="image"[^>]*>/g)];
      expect(preloads).toHaveLength(2);
      for (const [tag] of preloads) {
        expect(tag).toContain(' media="');
        // Same addresses and sizes as the image, or the browser would fetch it twice.
        const set = /imagesrcset="([^"]+)"/.exec(tag)?.[1];
        const sizes = /imagesizes="([^"]+)"/.exec(tag)?.[1];
        expect(pages[lang]).toContain(` srcset="${set}" sizes="${sizes}"`);
      }
    }
  });

  it('writes only letters its trimmed fonts hold', () => {
    const held =
      /^[\x20-\x7e\u00a0-\u00ff\u0152\u0153\u0178\u2009\u2010-\u2014\u2018-\u201a\u201c-\u201e\u2022\u2026\u202f\u2039\u203a\u20ac\u2192\u2212\s]*$/;
    for (const lang of LANGS) {
      for (const html of [
        pages[lang],
        ...LEGAL_IDS.map((id) => renderLegalPage(lang, id, links)),
        ...topicsIn(lang).map((id) => renderTopicPage(lang, id, links)),
      ])
        expect(html).toMatch(held);
    }
  });
});

describe('search engines', () => {
  it('find the words people search for, in titles short enough to show whole', () => {
    for (const lang of LANGS) {
      expect(COPY[lang].htmlTitle.length).toBeLessThanOrEqual(60);
      expect(COPY[lang].description.length).toBeLessThanOrEqual(160);
    }
    expect(pages.fr).toMatch(/<p[^>]*>[^<]*logiciel de caisse, de gestion de stock/);
    expect(pages.en).toMatch(/<p[^>]*>[^<]*point-of-sale, inventory and accounting software/);
    for (const lang of LANGS) expect(pages[lang]).toContain('Douala');
  });

  it('get a share picture on the legal pages too', () => {
    for (const lang of LANGS)
      for (const id of LEGAL_IDS)
        expect(renderLegalPage(lang, id, links)).toContain(`${links.site}/assets/og-${lang}.jpg`);
  });

  it('are sent from the old website to a page that exists', () => {
    const config = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
    const old = config.redirects.filter((r: { has?: unknown }) => !r.has);
    const to = (path: string) =>
      old.find((r: { source: string }) =>
        new RegExp(`^${r.source.replace(':lang(', '(')}$`).test(path),
      )?.destination;
    expect(to('/')).toBe('/fr/');
    expect(to('/fr/services/seo-google-workspace')).toBe('/:lang/');
    expect(to('/fr/services/websites-web-apps')).toBe('/fr/creation-application-web/');
    expect(to('/en/services/mobile-app-development/')).toBe('/en/web-app-development/');
    expect(to('/services/ui-ux-design')).toBe('/en/web-app-development/');
    expect(to('/en/insights/any-article/')).toBe('/:lang/');
    expect(to('/fr/insights/solutions-erp-pour-les-pme-au-cameroun')).toBe(
      '/fr/guides/erp-definition/',
    );
    expect(to('/en/insights/how-much-does-it-cost-to-build-a-website-in-cameroon')).toBe(
      '/en/web-app-development/',
    );
    expect(to('/en/insights/how-inventory-management-software-can-reduce-business-losses')).toBe(
      '/en/inventory-management-software/',
    );
    expect(to('/en/industries/retail')).toBe('/en/shop-management-software/');
    expect(to('/en/industries/finance')).toBe('/en/web-app-development/');
    expect(to('/en/industries/other')).toBe('/:lang/');
    expect(to('/fr/contact')).toBe('/:lang/#contact');
    expect(to('/about/')).toBe('/en/');
    expect(to('/case-studies/global-logistics-erp')).toBe('/en/');
    expect(to('/category/play-spaces/')).toBe('/en/');
    expect(to('/contact')).toBe('/en/#contact');
    expect(to('/cookie-policy')).toBe('/en/privacy/');
    // Every address a redirect names is a page of this site, and none is temporary.
    // Vercel's matcher never matches an optional group that ends with a slash, though RegExp does.
    for (const r of old as { source: string }[]) expect(r.source).not.toContain('/)?');
    const map = renderSitemap(links);
    for (const r of old as { destination: string; permanent: boolean }[]) {
      expect(r.permanent, r.destination).toBe(true);
      for (const lang of LANGS)
        expect(map).toContain(
          `<loc>${links.site}${r.destination.replace(':lang', lang).replace(/#.*/, '')}</loc>`,
        );
    }
    for (const kept of ['/fr/', '/en/terms/', '/en/security/', '/sitemap.xml'])
      expect(to(kept)).toBeUndefined();
  });

  it('are told the name of the site and the date of each page', () => {
    for (const lang of LANGS) {
      const ld = JSON.parse(
        /<script type="application\/ld\+json">(.*?)<\/script>/.exec(pages[lang])?.[1] ?? '{}',
      );
      const site = ld['@graph'].find((n: { '@type': string }) => n['@type'] === 'WebSite');
      expect(site).toMatchObject({ name: 'EINORT Solutions', url: `${links.site}/` });
      expect(pages[lang]).toContain('<meta property="og:site_name" content="EINORT Solutions">');
      expect(COPY[lang].description).toContain('EINORT Solutions');
    }
    const map = renderSitemap(links);
    expect(map.match(/<lastmod>\d{4}-\d\d-\d\d<\/lastmod>/g)).toHaveLength(
      map.match(/<loc>/g)?.length ?? 0,
    );
  });

  it('see one copy of the site: its Vercel address leads to the domain', () => {
    const config = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
    expect(config.redirects[0]).toMatchObject({
      has: [{ type: 'host', value: 'einort-solutions.vercel.app' }],
      destination: `${links.site}/$1`,
      permanent: true,
    });
  });
});
