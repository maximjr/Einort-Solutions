import { COPY, LANGS, type FeatureId, type Lang, type ShotId } from './content.ts';
import { ERP_MENU, ROLE_MENUS, type RoleCode } from './erp-menu.ts';
import { ICONS, type Icon } from './icons.ts';
import { digits, type Links } from './links.ts';
import { PLANS, formatXaf, yearlyXaf } from './plans.ts';
import { LEGAL, LEGAL_IDS, LEGAL_UPDATED_ISO, type LegalId } from './legal.ts';
import {
  TOPICS,
  TOPIC_IDS,
  TOPIC_META,
  TOPIC_UI,
  topicPage,
  topicPath,
  topicsIn,
  type TopicId,
  type TopicSection,
} from './topics.ts';

/** Escapes text for HTML element content and double-quoted attribute values. */
export function esc(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** French typography: a non-breaking space before ? ! : ; so they never start a line. */
export function frenchSpaces(text: string): string {
  return text.replace(/ ([?!:;])/g, ' $1');
}

/** Path of a language's page on the site. */
export function pagePath(lang: Lang): string {
  return `/${lang}/`;
}

function icon(name: Icon, size = 20, cls = 'icon'): string {
  return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;
}

/**
 * Real screenshots of the ERP, taken from the demo shop in each language (fictional demo data).
 * Each lists the widths it was exported at and the size of the largest one.
 */
export const SHOTS: Record<ShotId, { widths: readonly number[]; w: number; h: number }> = {
  dashboard: { widths: [900, 1600], w: 1600, h: 1000 },
  pos: { widths: [680, 1200], w: 1200, h: 947 },
  inventory: { widths: [640, 1100], w: 1100, h: 724 },
  reports: { widths: [640, 1100], w: 1100, h: 555 },
  customers: { widths: [900], w: 900, h: 316 },
  cart: { widths: [560], w: 560, h: 739 },
  alerts: { widths: [560], w: 560, h: 294 },
  mpos: { widths: [600], w: 600, h: 1128 },
  accounting: { widths: [640, 1100], w: 1100, h: 692 },
  order: { widths: [640, 1100], w: 1100, h: 733 },
  invoices: { widths: [640, 1100], w: 1100, h: 394 },
};

export function shotFile(lang: Lang, id: ShotId, width: number): string {
  return `/assets/shots/${lang}-${id}-${width}.webp`;
}

interface ShotOptions {
  readonly sizes: string;
  /** The page's one main picture, near the top: ask for it first. */
  readonly first?: boolean;
}

const srcset = (lang: Lang, id: ShotId) =>
  SHOTS[id].widths.map((w) => `${shotFile(lang, id, w)} ${w}w`).join(', ');

const HERO_SIZES = '(max-width: 1279px) 92vw, 1160px';
const PHONE_SIZES = '300px';

/**
 * The first screen has one picture on phones and another on wider screens. Each is asked for early
 * where it shows; both images are lazy, so the hidden one is never downloaded.
 */
function heroPreloads(lang: Lang): string {
  const one = (id: ShotId, media: string, sizes: string) =>
    `<link rel="preload" as="image" type="image/webp" media="${media}" imagesrcset="${srcset(lang, id)}" imagesizes="${sizes}" fetchpriority="high">`;
  return `${one('dashboard', '(min-width: 720px)', HERO_SIZES)}
${one('mpos', '(max-width: 719.98px)', PHONE_SIZES)}`;
}

function shot(lang: Lang, id: ShotId, alt: string, o: ShotOptions): string {
  const s = SHOTS[id];
  const largest = s.widths[s.widths.length - 1] ?? s.w;
  return `<img src="${shotFile(lang, id, largest)}" srcset="${srcset(lang, id)}" sizes="${o.sizes}" width="${s.w}" height="${s.h}" alt="${esc(lang === 'fr' ? frenchSpaces(alt) : alt)}" ${o.first ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

const FEATURE_ICON: Record<FeatureId, Icon> = {
  till: 'cart',
  stock: 'boxes',
  purchases: 'truck',
  customers: 'contact',
  expenses: 'wallet',
  reports: 'chart',
};

/** Which real screenshot illustrates a feature tile; the others carry their icon only. */
const FEATURE_SHOT: Partial<Record<FeatureId, { id: ShotId; sizes: string }>> = {
  till: { id: 'pos', sizes: '(max-width: 899px) 92vw, 680px' },
  stock: { id: 'alerts', sizes: '(max-width: 899px) 92vw, 460px' },
  reports: { id: 'reports', sizes: '(max-width: 899px) 92vw, 640px' },
  customers: { id: 'customers', sizes: '(max-width: 899px) 92vw, 560px' },
};

/** When the home and subject pages last changed in substance: the sitemap tells search engines. */
const HOME_UPDATED = '2026-12-27';
const TOPICS_UPDATED = '2026-12-24';

/** EINORT itself, the same node on every page that names it. */
function organization(links: Links) {
  return {
    '@type': 'Organization',
    '@id': `${links.site}/#org`,
    name: 'EINORT Solutions',
    url: `${links.site}/`,
    logo: `${links.site}/logo.png`,
  };
}

/** Where a page sits under the home page. */
function breadcrumbs(lang: Lang, links: Links, name: string, url: string) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'EINORT ERP',
        item: links.site + pagePath(lang),
      },
      { '@type': 'ListItem', position: 2, name, item: url },
    ],
  };
}

function legalJsonLd(lang: Lang, id: LegalId, links: Links): string {
  const page = LEGAL[lang].pages[id];
  const url = links.site + legalPath(lang, id);
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: page.title,
        url,
        description: page.description,
        inLanguage: lang,
        dateModified: LEGAL_UPDATED_ISO,
        publisher: organization(links),
      },
      breadcrumbs(lang, links, page.title, url),
    ],
  };
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function jsonLd(lang: Lang, links: Links): string {
  const t = COPY[lang];
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      // The name Google shows above the page's title in its results.
      {
        '@type': 'WebSite',
        '@id': `${links.site}/#website`,
        name: 'EINORT Solutions',
        alternateName: ['EINORT ERP', 'EINORT', new URL(links.site).hostname],
        url: `${links.site}/`,
        inLanguage: ['fr', 'en'],
        publisher: { '@id': `${links.site}/#org` },
      },
      {
        ...organization(links),
        email: links.email,
        telephone: `+${digits(links.phone)}`,
        address: { '@type': 'PostalAddress', addressLocality: 'Douala', addressCountry: 'CM' },
        areaServed: 'CM',
        sameAs: links.social,
      },
      {
        '@type': 'SoftwareApplication',
        name: 'EINORT ERP',
        url: links.site + pagePath(lang),
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        inLanguage: ['fr', 'en'],
        description: t.description,
        publisher: { '@id': `${links.site}/#org` },
        offers: PLANS.map((p) => ({
          '@type': 'Offer',
          name: p.name,
          price: String(p.monthlyXaf),
          priceCurrency: 'XAF',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: String(p.monthlyXaf),
            priceCurrency: 'XAF',
            unitCode: 'MON',
          },
        })),
      },
    ],
  };
  // JSON inside <script>: escape < so no text can close the element.
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/** Path of a legal page (terms, privacy, delete-account, security) in a language. */
export function legalPath(lang: Lang, id: LegalId): string {
  return `/${lang}/${id}/`;
}

interface Chrome {
  t: (typeof COPY)[Lang];
  tx: (text: string) => string;
  signUpUrl: string;
  tel: string;
  wa: string;
  mail: string;
  navLinks: string;
  langSwitch: (cls: string) => string;
}

/** What the header and footer share. `pathFor` gives this page's address in each language. */
function chrome(lang: Lang, links: Links, pathFor: (l: Lang) => string): Chrome {
  const t = COPY[lang];
  const tx = (text: string) => esc(lang === 'fr' ? frenchSpaces(text) : text);
  const signUpUrl = links.signUp;
  const tel = `tel:+${digits(links.phone)}`;
  const wa = `https://wa.me/${digits(links.whatsapp)}`;
  const mail = `mailto:${esc(links.email)}`;
  // On a legal page the section links lead back to the home page.
  const home = pathFor(lang) === pagePath(lang) ? '' : pagePath(lang);
  const langName: Record<Lang, string> = { fr: 'Français', en: 'English' };
  const langSwitch = (cls: string) =>
    `<ul class="${cls}" aria-label="${tx(t.languageLabel)}">${LANGS.map(
      (l) =>
        `<li><a href="${pathFor(l)}" hreflang="${l}" lang="${l}" title="${langName[l]}"${l === lang ? ' aria-current="page"' : ''}>${l.toUpperCase()}</a></li>`,
    ).join('')}</ul>`;

  const navLinks = `<a href="${home}#features">${tx(t.nav.features)}</a>
<a href="${home}#offline">${tx(t.nav.offline)}</a>
<a href="${home}#prices">${tx(t.nav.prices)}</a>
<a href="${home}#questions">${tx(t.nav.questions)}</a>`;

  return { t, tx, signUpUrl, tel, wa, mail, navLinks, langSwitch };
}

function renderHeader(lang: Lang, links: Links, pathFor: (l: Lang) => string): string {
  const { t, tx, signUpUrl, navLinks, langSwitch } = chrome(lang, links, pathFor);
  return `<header class="top" data-header>
<div class="wrap top-row">
<a class="brand" href="${pagePath(lang)}"><span class="mark"><img src="/assets/logo.webp" alt="" width="28" height="28"></span><span>EINORT ERP</span></a>
<nav aria-label="${tx(t.menuLabel)}" class="menu" id="site-menu" data-menu>
<div class="menu-links">
${navLinks}
</div>
<div class="menu-extra">
<a class="btn btn-primary menu-trial" href="${esc(signUpUrl)}">${tx(t.startTrial)}</a>
${langSwitch('lang lang-menu')}
<a class="btn btn-ghost-dark" href="${esc(links.signIn)}">${tx(t.signIn)}</a>
</div>
</nav>
<div class="actions">
${langSwitch('lang lang-top')}
<a class="btn btn-ghost-dark top-signin" href="${esc(links.signIn)}">${tx(t.signIn)}</a>
<a class="btn btn-primary top-trial" href="${esc(signUpUrl)}">${tx(t.startTrial)}</a>
<button type="button" class="menu-btn" aria-expanded="false" aria-controls="site-menu" data-menu-btn data-open="${tx(t.menuOpen)}" data-close="${tx(t.menuClose)}" aria-label="${tx(t.menuOpen)}">${icon('menu', 22, 'icon i-open')}${icon('x', 22, 'icon i-close')}</button>
</div>
</div>
</header>`;
}

function renderFooter(lang: Lang, links: Links, pathFor: (l: Lang) => string): string {
  const { t, tx, signUpUrl, tel, wa, mail, navLinks, langSwitch } = chrome(lang, links, pathFor);
  return `<footer class="foot">
<div class="wrap foot-grid">
<div class="foot-brand">
<a class="brand" href="${pagePath(lang)}"><span class="mark"><img src="/assets/logo.webp" alt="" width="28" height="28" loading="lazy"></span><span>EINORT ERP</span></a>
<p>${tx(t.footer.tagline)}</p>
${langSwitch('lang lang-foot')}
</div>
<nav class="foot-col" aria-label="${tx(t.footer.product)}"><p class="foot-title">${tx(t.footer.product)}</p>${navLinks}</nav>
<nav class="foot-col" aria-label="${tx(TOPIC_UI[lang].solutions)}"><p class="foot-title">${tx(TOPIC_UI[lang].solutions)}</p>${topicsIn(
    lang,
  )
    .filter((id) => TOPIC_META[id].kind !== 'guide')
    .map((id) => `<a href="${topicPath(lang, id)}">${tx(topicPage(lang, id).link)}</a>`)
    .join('')}</nav>
<nav class="foot-col" aria-label="${tx(t.footer.access)}"><p class="foot-title">${tx(t.footer.access)}</p><a href="${esc(signUpUrl)}">${tx(t.startTrial)}</a><a href="${esc(links.signIn)}">${tx(t.signIn)}</a></nav>
<div class="foot-col"><p class="foot-title">${tx(t.footer.contact)}</p><a href="${tel}" class="nowrap">${esc(links.phone)}</a><a href="${wa}">${tx(t.contact.whatsapp)}</a><a href="${mail}"><span>${esc(links.email).replace('@', '<wbr>@')}</span></a></div>
</div>
<div class="wrap foot-bottom">
<p>© 2026 EINORT SOLUTIONS</p>
<ul class="legal" aria-label="${tx(t.footer.legalLabel)}">
${LEGAL_IDS.map((id) => `<li><a href="${legalPath(lang, id)}">${tx(LEGAL[lang].linkNames[id])}</a></li>`).join('')}
<li>${tx(t.footer.legal)} <span class="soon">(${tx(t.footer.comingSoon)})</span></li>
</ul>
</div>
</footer>`;
}

/** The closing band with EINORT's contact details; `primary` is its main button. */
function renderContact(lang: Lang, links: Links, primary: string): string {
  const { t, tx, tel, wa, mail } = chrome(lang, links, pagePath);
  return `<section id="contact" class="contact" aria-labelledby="contact-title">
<div class="wrap">
<div class="contact-card">
<div class="contact-copy">
<h2 id="contact-title">${tx(t.contact.title)}</h2>
<p class="section-lead">${tx(t.contact.lead)}</p>
<div class="cta-row">
${primary}
<a class="btn btn-ghost-dark btn-lg" href="${wa}">${tx(t.contact.whatsapp)}</a>
</div>
</div>
<ul class="contact-list">
<li><a href="${tel}">${icon('phone', 20)}<span><span class="c-label">${tx(t.contact.phone)}</span><span class="c-value nowrap">${esc(links.phone)}</span></span></a></li>
<li><a href="${wa}">${icon('message', 20)}<span><span class="c-label">${tx(t.contact.whatsapp)}</span><span class="c-value nowrap">${esc(links.whatsapp)}</span></span></a></li>
<li><a href="${mail}">${icon('mail', 20)}<span><span class="c-label">${tx(t.contact.email)}</span><span class="c-value">${esc(links.email).replace('@', '<wbr>@')}</span></span></a></li>
</ul>
</div>
</div>
</section>`;
}

export function renderPage(lang: Lang, links: Links): string {
  const t = COPY[lang];
  // Page text, escaped; in French the space before ? ! : ; never breaks.
  const tx = (text: string) => esc(lang === 'fr' ? frenchSpaces(text) : text);
  const url = links.site + pagePath(lang);
  const ogImage = `${links.site}/assets/og-${lang}.jpg`;
  const signUpUrl = links.signUp;
  const wa = `https://wa.me/${digits(links.whatsapp)}`;
  const mail = `mailto:${esc(links.email)}`;
  const fromPrice = formatXaf(PLANS[0]?.monthlyXaf ?? 0, lang);

  const alternates = LANGS.map(
    (l) => `<link rel="alternate" hreflang="${l}" href="${esc(links.site + pagePath(l))}">`,
  ).join('\n');

  // Hero
  const facts = t.hero
    .facts(fromPrice)
    .map((f) => `<li>${icon('check', 16)}<span>${tx(f)}</span></li>`)
    .join('');

  // Features: a bento of six different tiles.
  const features = t.features.items
    .map((f) => {
      const s = FEATURE_SHOT[f.id];
      const media = s
        ? `<div class="tile-shot">${shot(lang, s.id, t.shots[s.id], { sizes: s.sizes })}</div>`
        : '';
      return `<li class="tile tile-${f.id}${s ? ' has-shot' : ''}" data-reveal>
<div class="tile-text"><span class="tile-icon">${icon(FEATURE_ICON[f.id], 22)}</span><h3>${tx(f.title)}</h3><p>${tx(f.text)}</p></div>
${media}</li>`;
    })
    .join('\n');

  // Offline
  const steps = (items: readonly string[]) => items.map((s) => `<li>${tx(s)}</li>`).join('');
  const sales = [1, 2, 3];
  const queue = sales
    .map(
      (n) => `<li class="token" data-token>${icon('receipt', 14)}${tx(t.offline.sale)} ${n}</li>`,
    )
    .join('');
  const synced = sales
    .map((n) => `<li class="done" data-done>${icon('check', 14)}${tx(t.offline.sale)} ${n}</li>`)
    .join('');

  // Roles: the ERP's own side menu, as each default role sees it.
  const roleTabs = t.roles.items
    .map(
      (r, i) =>
        `<button type="button" class="role-tab" role="tab" id="tab-${r.code}" aria-controls="panel-${r.code}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><span>${tx(r.name)}</span><span class="role-count" aria-hidden="true">${ROLE_MENUS[r.code].length}</span></button>`,
    )
    .join('');
  const menuFor = (code: RoleCode) =>
    ERP_MENU.map((section) => {
      const items = section.items.filter((i) => ROLE_MENUS[code].includes(i.path));
      if (items.length === 0) return '';
      return `<li><p class="erp-group">${tx(section[lang])}</p><ul>${items
        .map((i) => `<li>${icon(i.icon, 16)}<span>${tx(i[lang])}</span></li>`)
        .join('')}</ul></li>`;
    }).join('');
  const rolePanels = t.roles.items
    .map(
      (r, i) =>
        `<div class="role-panel${i === 0 ? ' is-active' : ''}" role="tabpanel" id="panel-${r.code}" aria-labelledby="tab-${r.code}" tabindex="0">
<div class="role-head"><h3>${tx(r.name)}</h3><p>${tx(r.text)}</p></div>
<div class="erp-side">
<p class="erp-brand"><img src="/assets/logo.webp" alt="" width="22" height="22" loading="lazy"><span>EINORT</span><span class="erp-caption">${tx(t.roles.menuTitle)}</span></p>
<ul class="erp-menu">${menuFor(r.code)}</ul>
</div>
</div>`,
    )
    .join('\n');

  // Prices
  const plans = PLANS.map((p, i) => {
    const m = formatXaf(p.monthlyXaf, lang);
    const y = formatXaf(yearlyXaf(p), lang);
    const featured = i === 1;
    return `<li class="plan${featured ? ' plan-featured' : ''}" data-reveal>
<h3>${tx(p.name)}</h3>
<p class="plan-for">${tx(t.prices.audience[p.code])}</p>
<p class="price"><span class="amount" data-m="${esc(m)}" data-y="${esc(y)}">${esc(m)}</span> <span class="unit" data-m="${tx(t.prices.perMonth)}" data-y="${tx(t.prices.perYearUnit)}">${tx(t.prices.perMonth)}</span></p>
<p class="price-alt" data-m="${tx(t.prices.perYear(y))}" data-y="${tx(t.prices.yearlyNote)}">${tx(t.prices.perYear(y))}</p>
<ul class="plan-rows">
<li>${icon('users', 18)}<span>${tx(t.prices.users(p.users))}</span></li>
<li>${icon('store', 18)}<span>${tx(t.prices.shops(p.shops))}</span></li>
<li>${icon('package', 18)}<span>${tx(t.prices.unlimited)}</span></li>
<li>${icon('receipt', 18)}<span>${tx(t.prices.posInventory)}</span></li>
${
  p.modules
    ? `<li>${icon('cart', 18)}<span>${tx(t.prices.purchase)}</span></li>
<li>${icon('chart', 18)}<span>${tx(t.prices.accounting)}</span></li>`
    : ''
}
<li>${icon('message', 18)}<span>${tx(t.prices.support[p.code])}</span></li>
</ul>
<a class="btn ${featured ? 'btn-primary' : 'btn-outline'}" href="${esc(signUpUrl)}">${tx(t.prices.cta)}</a>
</li>`;
  }).join('\n');

  // FAQ
  const faq = t.faq.items
    .map(
      (item, i) =>
        `<details${i === 0 ? ' open' : ''}><summary><span>${tx(item.q)}</span>${icon('chevronDown', 20, 'icon chev')}</summary><div class="answer"><p>${tx(item.a)}</p></div></details>`,
    )
    .join('\n');

  const way = (w: (typeof t.ways)['online'], href: string, ic: Icon, cls: string) =>
    `<li class="way ${cls}" data-reveal>
<span class="way-icon">${icon(ic, 24)}</span>
<p class="way-key">${tx(w.key)}</p>
<h3>${tx(w.title)}</h3>
<p>${tx(w.text)}</p>
<a class="text-link" href="${href}">${tx(w.link)}</a>
</li>`;

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${tx(t.htmlTitle)}</title>
<meta name="description" content="${tx(t.description)}">
<link rel="canonical" href="${esc(url)}">
${alternates}
<link rel="alternate" hreflang="x-default" href="${esc(links.site + pagePath('fr'))}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="EINORT Solutions">
<meta property="og:title" content="${tx(t.htmlTitle)}">
<meta property="og:description" content="${tx(t.description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:locale" content="${lang === 'fr' ? 'fr_CM' : 'en_CM'}">
<meta property="og:locale:alternate" content="${lang === 'fr' ? 'en_CM' : 'fr_CM'}">
<meta property="og:image" content="${esc(ogImage)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${tx(t.ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#050d1a">
<link rel="icon" href="/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/plus-jakarta-sans-2.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/dm-sans-2.woff2" as="font" type="font/woff2" crossorigin>
${heroPreloads(lang)}
<link rel="stylesheet" href="/assets/site.css">
<script src="/assets/js/site.js" defer></script>
<script type="application/ld+json">${jsonLd(lang, links)}</script>
</head>
<body>
<a class="skip" href="#main">${tx(t.skip)}</a>
${renderHeader(lang, links, pagePath)}

<main id="main">
<section class="hero" aria-labelledby="hero-title">
<div class="hero-sky" aria-hidden="true"></div>
<div class="wrap hero-copy">
<p class="eyebrow">${icon('store', 16)}<span>${tx(t.hero.eyebrow)}</span></p>
<h1 id="hero-title">${tx(t.hero.title)}</h1>
<p class="lead">${tx(t.hero.lead)}</p>
<div class="cta-row">
<a class="btn btn-primary btn-lg" href="${esc(signUpUrl)}">${tx(t.startTrial)}</a>
<a class="btn btn-ghost-dark btn-lg" href="#contact">${tx(t.contactUs)}</a>
</div>
<ul class="facts" aria-label="${tx(t.hero.factsLabel)}">${facts}</ul>
<p class="note">${tx(t.hero.trialNote)}</p>
</div>
<div class="wrap stage-wrap">
<div class="stage">
<div class="stage-glow" aria-hidden="true"></div>
<div class="frame">
<div class="frame-bar" aria-hidden="true"><span class="dots"><i></i><i></i><i></i></span><span class="frame-url">${icon('lock', 12)}${esc(new URL(links.signIn).host)}</span></div>
${shot(lang, 'dashboard', t.shots.dashboard, { sizes: HERO_SIZES })}
</div>
<div class="float float-cart">${shot(lang, 'cart', t.shots.cart, { sizes: '280px' })}</div>
<div class="float float-alerts">${shot(lang, 'alerts', t.shots.alerts, { sizes: '300px' })}</div>
<div class="phone">${shot(lang, 'mpos', t.shots.mpos, { sizes: PHONE_SIZES })}</div>
</div>
</div>
</section>

<section id="features" class="section features" aria-labelledby="features-title">
<div class="wrap">
<div class="section-head">
<h2 id="features-title">${tx(t.features.title)}</h2>
<p class="section-lead">${tx(t.features.lead)}</p>
</div>
<ul class="bento">
${features}
</ul>
</div>
</section>

<section id="offline" class="section offline" aria-labelledby="offline-title">
<div class="wrap offline-grid">
<div class="offline-copy">
<h2 id="offline-title">${tx(t.offline.title)}</h2>
<p class="section-lead">${tx(t.offline.text)}</p>
<ol class="steps">${steps(t.offline.steps)}</ol>
</div>
<div class="sync" data-sync>
<div class="sync-node sync-device">
<p class="sync-label">${icon('smartphone', 18)}<span>${tx(t.offline.device)}</span></p>
<p class="status" data-status data-online="${tx(t.offline.online)}" data-offline="${tx(t.offline.offline)}">${icon('wifi', 14, 'icon s-on')}${icon('wifiOff', 14, 'icon s-off')}<span>${tx(t.offline.online)}</span></p>
</div>
<div class="sync-node sync-queue">
<p class="sync-label">${icon('database', 18)}<span>${tx(t.offline.queue)}</span></p>
<ul class="tokens">${queue}</ul>
</div>
<div class="sync-line" aria-hidden="true"><span class="pulse" data-pulse></span></div>
<div class="sync-node sync-server">
<p class="sync-label">${icon('server', 18)}<span>${tx(t.offline.server)}</span></p>
<ul class="tokens tokens-done">${synced}</ul>
<p class="sync-ok" data-ok>${icon('refresh', 14)}<span>${tx(t.offline.synced)}</span></p>
</div>
<button type="button" class="replay" data-replay>${icon('refresh', 16)}<span>${tx(t.offline.replay)}</span></button>
</div>
</div>
</section>

<section id="roles" class="section roles" aria-labelledby="roles-title">
<div class="wrap">
<div class="section-head">
<h2 id="roles-title">${tx(t.roles.title)}</h2>
<p class="section-lead">${tx(t.roles.lead)}</p>
</div>
<div class="roles-ui" data-tabs>
<div class="role-tabs" role="tablist" aria-label="${tx(t.roles.tabsLabel)}">${roleTabs}</div>
<div class="role-panels">
${rolePanels}
</div>
</div>
<p class="roles-note">${icon('shieldCheck', 18)}<span>${tx(t.roles.note)}</span></p>
</div>
</section>

<section id="prices" class="section prices" aria-labelledby="prices-title">
<div class="wrap">
<div class="section-head section-head-center">
<h2 id="prices-title">${tx(t.prices.title)}</h2>
<p class="section-lead">${tx(t.prices.lead)}</p>
<div class="billing" role="group" aria-label="${tx(t.prices.billingLabel)}" data-billing>
<button type="button" aria-pressed="true" data-period="m">${tx(t.prices.monthly)}</button>
<button type="button" aria-pressed="false" data-period="y">${tx(t.prices.yearly)}</button>
</div>
</div>
<ul class="plans" data-plans>
${plans}
</ul>
<div class="plan-every" data-reveal>
<h3>${tx(t.prices.everyTitle)}</h3>
<ul>${t.prices.every.map((f) => `<li>${icon('check', 18)}<span>${tx(f)}</span></li>`).join('')}</ul>
</div>
</div>
</section>

<section id="ways" class="section ways" aria-labelledby="ways-title">
<div class="wrap">
<div class="section-head">
<h2 id="ways-title">${tx(t.ways.title)}</h2>
</div>
<ul class="ways-grid">
${way(t.ways.online, '#prices', 'cloud', 'way-online')}
${way(t.ways.custom, '#contact', 'server', 'way-custom')}
</ul>
</div>
</section>

<section id="solutions" class="section solutions" aria-labelledby="solutions-title">
<div class="wrap solutions-grid">
<div>
<h2 id="solutions-title">${tx(t.solutions.title)}</h2>
${t.solutions.text.map((p) => `<p>${tx(p)}</p>`).join('\n')}
</div>
<nav aria-label="${tx(t.solutions.listTitle)}">
<h3>${tx(t.solutions.listTitle)}</h3>
${topicLinks(lang, topicsIn(lang))}
</nav>
</div>
</section>

<section id="questions" class="section faq" aria-labelledby="faq-title">
<div class="wrap faq-grid">
<div class="faq-side">
<h2 id="faq-title">${tx(t.faq.title)}</h2>
<p class="faq-more"><strong>${tx(t.faq.moreTitle)}</strong> ${tx(t.faq.moreText)}</p>
<p class="faq-links"><a class="text-link" href="${wa}">${tx(t.contact.whatsapp)}</a><a class="text-link" href="${mail}">${tx(t.contact.email)}</a></p>
</div>
<div class="faq-list">
${faq}
</div>
</div>
</section>

${renderContact(lang, links, `<a class="btn btn-primary btn-lg" href="${esc(signUpUrl)}">${tx(t.startTrial)}</a>`)}
</main>

${renderFooter(lang, links, pagePath)}
</body>
</html>
`;
}

/** Page text with its tokens: [[email]] [[phone]] [[whatsapp]] and [[page:<id>]] become links. */
function legalText(lang: Lang, links: Links, raw: string): string {
  const { tx, tel, wa, mail } = chrome(lang, links, (l) => pagePath(l));
  return tx(raw).replace(/\[\[([a-z:-]+)\]\]/g, (_, token: string) => {
    if (token === 'email') return `<a href="${mail}">${esc(links.email)}</a>`;
    if (token === 'phone') return `<a href="${tel}" class="nowrap">${esc(links.phone)}</a>`;
    if (token === 'whatsapp') return `<a href="${wa}" class="nowrap">${esc(links.whatsapp)}</a>`;
    const id = token.startsWith('page:') ? (token.slice(5) as LegalId) : undefined;
    if (id && LEGAL_IDS.includes(id)) {
      return `<a href="${legalPath(lang, id)}">${tx(LEGAL[lang].linkNames[id])}</a>`;
    }
    throw new Error(`Unknown token [[${token}]] in the legal text`);
  });
}

/** One legal page: terms, privacy, account deletion or security. */
export function renderLegalPage(lang: Lang, id: LegalId, links: Links): string {
  const t = COPY[lang];
  const legal = LEGAL[lang];
  const page = legal.pages[id];
  const tx = (text: string) => esc(lang === 'fr' ? frenchSpaces(text) : text);
  const text = (raw: string) => legalText(lang, links, raw);
  const url = links.site + legalPath(lang, id);
  const pathFor = (l: Lang) => legalPath(l, id);
  const alternates = LANGS.map(
    (l) => `<link rel="alternate" hreflang="${l}" href="${esc(links.site + legalPath(l, id))}">`,
  ).join('\n');
  const sections = page.sections
    .map((sec, i) => {
      const paras = (sec.p ?? []).map((para) => `<p>${text(para)}</p>`).join('\n');
      const list = sec.list
        ? `<ul>${sec.list.map((item) => `<li>${text(item)}</li>`).join('')}</ul>`
        : '';
      return `<section aria-labelledby="s${i + 1}"><h2 id="s${i + 1}">${tx(sec.h)}</h2>\n${paras}\n${list}</section>`;
    })
    .join('\n');
  const others = LEGAL_IDS.filter((o) => o !== id)
    .map((o) => `<li><a href="${legalPath(lang, o)}">${tx(legal.linkNames[o])}</a></li>`)
    .join('');

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${tx(page.title)} · EINORT ERP</title>
<meta name="description" content="${tx(page.description)}">
<link rel="canonical" href="${esc(url)}">
${alternates}
<link rel="alternate" hreflang="x-default" href="${esc(links.site + legalPath('fr', id))}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="EINORT Solutions">
<meta property="og:title" content="${tx(page.title)}">
<meta property="og:description" content="${tx(page.description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:locale" content="${lang === 'fr' ? 'fr_CM' : 'en_CM'}">
<meta property="og:image" content="${esc(`${links.site}/assets/og-${lang}.jpg`)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${tx(t.ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#050d1a">
<link rel="icon" href="/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/plus-jakarta-sans-2.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/dm-sans-2.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
<script src="/assets/js/site.js" defer></script>
<script type="application/ld+json">${legalJsonLd(lang, id, links)}</script>
</head>
<body class="legal-body">
<a class="skip" href="#main">${tx(t.skip)}</a>
${renderHeader(lang, links, pathFor)}

<main id="main">
<div class="legal-hero">
<div class="wrap legal-wrap">
<p class="legal-back"><a href="${pagePath(lang)}">${tx(legal.back)}</a></p>
<h1>${tx(page.title)}</h1>
<p class="legal-updated">${tx(lang === 'fr' ? `${legal.updatedLabel} :` : `${legal.updatedLabel}:`)} <time datetime="${LEGAL_UPDATED_ISO}">${tx(legal.updated)}</time></p>
</div>
</div>
<article class="wrap legal-wrap legal-doc">
${page.intro.map((para) => `<p class="legal-intro">${text(para)}</p>`).join('\n')}
${sections}
<nav class="legal-others" aria-label="${tx(legal.otherPages)}"><p class="legal-others-title">${tx(legal.otherPages)}</p><ul>${others}</ul></nav>
</article>
</main>

${renderFooter(lang, links, pathFor)}
</body>
</html>
`;
}

/** Links to subject pages, each with its icon. */
function topicLinks(lang: Lang, ids: readonly TopicId[]): string {
  return `<ul class="topic-links">${ids
    .map(
      (id) =>
        `<li><a href="${topicPath(lang, id)}">${icon(TOPIC_META[id].icon, 20)}<span>${topicText(lang, topicPage(lang, id).link)}</span></a></li>`,
    )
    .join('')}</ul>`;
}

/** Subject page text: escaped, curly apostrophes, French spaces and thousands that never break. */
function topicText(lang: Lang, raw: string): string {
  const text = raw.replace(/'/g, '’');
  if (lang === 'en') return esc(text);
  return esc(frenchSpaces(text).replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0'));
}

function renderTopicSection(lang: Lang, sec: TopicSection, n: number): string {
  const tx = (text: string) => topicText(lang, text);
  const paras = (list: readonly string[] = []) => list.map((p) => `<p>${tx(p)}</p>`).join('\n');
  const items = (list: readonly string[]) => list.map((i) => `<li>${tx(i)}</li>`).join('');
  const list = sec.list ? `<ul class="topic-list">${items(sec.list)}</ul>` : '';
  const steps = sec.steps ? `<ol class="topic-steps">${items(sec.steps)}</ol>` : '';
  const head = sec.table?.head ?? [];
  // On a phone each row becomes a block, and data-h repeats the column's name.
  const table = sec.table
    ? `<table class="topic-table"><thead><tr>${head
        .map((h) => `<th scope="col">${tx(h)}</th>`)
        .join('')}</tr></thead><tbody>${sec.table.rows
        .map(
          (row) =>
            `<tr>${row
              .map((cell, i) =>
                i === 0
                  ? `<th scope="row">${tx(cell)}</th>`
                  : `<td data-h="${tx(`${head[i] ?? ''}${lang === 'fr' ? ' :' : ':'}`)}">${tx(cell)}</td>`,
              )
              .join('')}</tr>`,
        )
        .join('')}</tbody></table>`
    : '';
  return `<section class="topic-row" aria-labelledby="t${n}">
<h2 id="t${n}">${tx(sec.h)}</h2>
<div class="topic-body">
${[paras(sec.p), list, steps, table, paras(sec.end)].filter(Boolean).join('\n')}
</div>
</section>`;
}

function topicJsonLd(lang: Lang, id: TopicId, links: Links): string {
  const page = topicPage(lang, id);
  const url = links.site + topicPath(lang, id);
  const org = organization(links);
  const kind = TOPIC_META[id].kind;
  const about =
    kind === 'guide'
      ? {
          '@type': 'Article',
          headline: page.h1,
          image: `${links.site}/assets/og-${lang}.jpg`,
          datePublished: TOPICS_UPDATED,
          dateModified: TOPICS_UPDATED,
          author: org,
          publisher: org,
        }
      : kind === 'service'
        ? {
            '@type': 'Service',
            name: page.link,
            provider: org,
            areaServed: { '@type': 'Country', name: lang === 'fr' ? 'Cameroun' : 'Cameroon' },
          }
        : { '@type': 'WebPage', name: page.h1, publisher: org };
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { ...about, url, description: page.description, inLanguage: lang },
      breadcrumbs(lang, links, page.link, url),
    ],
  };
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/** One subject page: a part of the ERP, a service, or a guide. */
export function renderTopicPage(lang: Lang, id: TopicId, links: Links): string {
  const page = topicPage(lang, id);
  const meta = TOPIC_META[id];
  const ui = TOPIC_UI[lang];
  // A guide in one language only sends the language switch to the other home page.
  const pathFor = (l: Lang) => topicPath(l, id);
  const { t, signUpUrl, wa } = chrome(lang, links, pathFor);
  const tx = (text: string) => topicText(lang, text);
  const url = links.site + topicPath(lang, id);
  const langs = LANGS.filter((l) => TOPICS[l][id]);
  const alternates = langs
    .map(
      (l) => `<link rel="alternate" hreflang="${l}" href="${esc(links.site + topicPath(l, id))}">`,
    )
    .join('\n');

  const service = meta.kind === 'service';
  const primary = (cls: string) =>
    service
      ? `<a class="btn btn-primary ${cls}" href="${wa}">${tx(ui.serviceCta)}</a>`
      : `<a class="btn btn-primary ${cls}" href="${esc(signUpUrl)}">${tx(t.startTrial)}</a>`;
  const picture = meta.shot
    ? `<div class="topic-shot"><div class="frame"><div class="frame-bar" aria-hidden="true"><span class="dots"><i></i><i></i><i></i></span><span class="frame-url">${icon('lock', 12)}${esc(new URL(links.signIn).host)}</span></div>
${shot(lang, meta.shot, t.shots[meta.shot], { sizes: '(max-width: 999px) 92vw, 640px', first: true })}</div></div>`
    : '';
  const price = (code: string) =>
    formatXaf(PLANS.find((p) => p.code === code)?.monthlyXaf ?? 0, lang);
  const planText =
    meta.plans === 'all'
      ? ui.planAll(price('STARTER'))
      : ui.planModules(price('BUSINESS'), price('PROFESSIONAL'));
  const plan =
    meta.plans === 'none'
      ? ''
      : `<section class="topic-row" aria-labelledby="t-plan">
<h2 id="t-plan">${tx(ui.planTitle)}</h2>
<div class="topic-body"><p>${tx(planText)}</p><p><a class="text-link" href="${pagePath(lang)}#prices">${tx(ui.planLink)}</a></p></div>
</section>`;
  const faq = page.faq
    .map(
      (item) =>
        `<details><summary><span>${tx(item.q)}</span>${icon('chevronDown', 20, 'icon chev')}</summary><div class="answer"><p>${tx(item.a)}</p></div></details>`,
    )
    .join('\n');
  const related = meta.related.filter((r) => TOPICS[lang][r]).slice(0, 3);

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${tx(page.title)}</title>
<meta name="description" content="${tx(page.description)}">
<link rel="canonical" href="${esc(url)}">
${alternates}
<link rel="alternate" hreflang="x-default" href="${esc(links.site + topicPath('fr', id))}">
<meta property="og:type" content="${meta.kind === 'guide' ? 'article' : 'website'}">
<meta property="og:site_name" content="EINORT Solutions">
<meta property="og:title" content="${tx(page.title)}">
<meta property="og:description" content="${tx(page.description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:locale" content="${lang === 'fr' ? 'fr_CM' : 'en_CM'}">
<meta property="og:image" content="${esc(`${links.site}/assets/og-${lang}.jpg`)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${tx(t.ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#050d1a">
<link rel="icon" href="/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/plus-jakarta-sans-2.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/dm-sans-2.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
<script src="/assets/js/site.js" defer></script>
<script type="application/ld+json">${topicJsonLd(lang, id, links)}</script>
</head>
<body class="legal-body">
<a class="skip" href="#main">${tx(t.skip)}</a>
${renderHeader(lang, links, pathFor)}

<main id="main">
<div class="topic-hero${meta.shot ? ' has-shot' : ''}">
<div class="wrap topic-hero-grid">
<div class="topic-copy">
<nav class="topic-trail" aria-label="${tx(ui.trail)}"><ol><li><a href="${pagePath(lang)}">${tx(ui.home)}</a></li><li aria-current="page">${tx(page.link)}</li></ol></nav>
<h1>${tx(page.h1)}</h1>
<p class="lead">${tx(page.lead)}</p>
<div class="cta-row">
${primary('btn-lg')}
<a class="btn btn-ghost-dark btn-lg" href="#contact">${tx(t.contactUs)}</a>
</div>
</div>
${picture}
</div>
</div>
<div class="wrap topic-doc">
${page.sections.map((sec, i) => renderTopicSection(lang, sec, i + 1)).join('\n')}
${plan}
<section class="topic-row" aria-labelledby="t-faq">
<h2 id="t-faq">${tx(ui.questions)}</h2>
<div class="topic-body faq-list">
${faq}
</div>
</section>
<nav class="topic-row" aria-labelledby="t-next">
<h2 id="t-next">${tx(ui.related)}</h2>
<div class="topic-body">${topicLinks(lang, related)}</div>
</nav>
</div>
${renderContact(lang, links, primary('btn-lg'))}
</main>

${renderFooter(lang, links, pathFor)}
</body>
</html>
`;
}

export function renderSitemap(links: Links): string {
  const urls = LANGS.map((lang) => {
    const alts = LANGS.map(
      (l) =>
        `<xhtml:link rel="alternate" hreflang="${l}" href="${esc(links.site + pagePath(l))}"/>`,
    ).join('');
    return `<url><loc>${esc(links.site + pagePath(lang))}</loc><lastmod>${HOME_UPDATED}</lastmod>${alts}</url>`;
  }).join('\n');
  const topicUrls = TOPIC_IDS.flatMap((id) => {
    const langs = LANGS.filter((l) => TOPICS[l][id]);
    const alts = langs
      .map(
        (l) =>
          `<xhtml:link rel="alternate" hreflang="${l}" href="${esc(links.site + topicPath(l, id))}"/>`,
      )
      .join('');
    return langs.map(
      (l) =>
        `<url><loc>${esc(links.site + topicPath(l, id))}</loc><lastmod>${TOPICS_UPDATED}</lastmod>${alts}</url>`,
    );
  }).join('\n');
  const legalUrls = LEGAL_IDS.flatMap((id) =>
    LANGS.map((lang) => {
      const alts = LANGS.map(
        (l) =>
          `<xhtml:link rel="alternate" hreflang="${l}" href="${esc(links.site + legalPath(l, id))}"/>`,
      ).join('');
      return `<url><loc>${esc(links.site + legalPath(lang, id))}</loc><lastmod>${LEGAL_UPDATED_ISO}</lastmod>${alts}</url>`;
    }),
  ).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
${topicUrls}
${legalUrls}
</urlset>
`;
}

export function renderRobots(links: Links): string {
  return `User-agent: *\nAllow: /\nSitemap: ${links.site}/sitemap.xml\n`;
}
