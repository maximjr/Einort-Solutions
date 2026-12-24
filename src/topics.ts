import type { Lang, ShotId } from './content.ts';
import type { Icon } from './icons.ts';
import { TOPICS_EN } from './topics-en.ts';
import { TOPICS_FR } from './topics-fr.ts';

/**
 * The subject pages: one page per thing people search for. The words each page is written for are
 * in seo/keywords.csv, and a test checks that every one of them is on its page. Every sentence
 * about EINORT ERP describes something the product does today.
 */
export const TOPIC_IDS = [
  'pos',
  'stock',
  'accounting',
  'purchasing',
  'invoicing',
  'shops',
  'webapps',
  'erp-guide',
  'proforma-guide',
  'ohada-guide',
] as const;
export type TopicId = (typeof TOPIC_IDS)[number];

export interface TopicSection {
  readonly h: string;
  readonly p?: readonly string[];
  readonly list?: readonly string[];
  /** A real sequence, shown numbered. */
  readonly steps?: readonly string[];
  /** Said after the list, steps or table. */
  readonly end?: readonly string[];
  readonly table?: { readonly head: readonly string[]; readonly rows: readonly string[][] };
}

export interface TopicPage {
  /** Address after the language, without slashes at the ends. */
  readonly slug: string;
  /** Name of the page in lists of links. */
  readonly link: string;
  readonly title: string;
  readonly description: string;
  readonly h1: string;
  readonly lead: string;
  readonly sections: readonly TopicSection[];
  readonly faq: readonly { readonly q: string; readonly a: string }[];
}

/** What a page is about besides its text: its picture, its plan note and where it leads next. */
export interface TopicMeta {
  readonly icon: Icon;
  readonly shot?: ShotId;
  /** Which plans hold what the page describes; `none` for pages that sell no plan. */
  readonly plans: 'all' | 'modules' | 'none';
  readonly kind: 'software' | 'service' | 'guide';
  readonly related: readonly TopicId[];
}

export const TOPIC_META: Record<TopicId, TopicMeta> = {
  pos: {
    icon: 'cart',
    shot: 'pos',
    plans: 'all',
    kind: 'software',
    related: ['stock', 'shops', 'invoicing'],
  },
  stock: {
    icon: 'boxes',
    shot: 'inventory',
    plans: 'all',
    kind: 'software',
    related: ['purchasing', 'pos', 'shops'],
  },
  accounting: {
    icon: 'chart',
    shot: 'accounting',
    plans: 'modules',
    kind: 'software',
    related: ['invoicing', 'purchasing', 'ohada-guide', 'erp-guide'],
  },
  purchasing: {
    icon: 'truck',
    shot: 'order',
    plans: 'modules',
    kind: 'software',
    related: ['stock', 'accounting', 'proforma-guide', 'erp-guide'],
  },
  invoicing: {
    icon: 'receipt',
    shot: 'invoices',
    plans: 'modules',
    kind: 'software',
    related: ['accounting', 'pos', 'proforma-guide', 'erp-guide'],
  },
  shops: {
    icon: 'store',
    shot: 'dashboard',
    plans: 'all',
    kind: 'software',
    related: ['pos', 'stock', 'accounting'],
  },
  webapps: {
    icon: 'devices',
    plans: 'none',
    kind: 'service',
    related: ['erp-guide', 'shops', 'accounting'],
  },
  'erp-guide': {
    icon: 'database',
    plans: 'none',
    kind: 'guide',
    related: ['pos', 'accounting', 'webapps'],
  },
  'proforma-guide': {
    icon: 'receipt',
    plans: 'none',
    kind: 'guide',
    related: ['invoicing', 'purchasing', 'ohada-guide'],
  },
  'ohada-guide': {
    icon: 'chart',
    plans: 'none',
    kind: 'guide',
    related: ['accounting', 'invoicing', 'erp-guide'],
  },
};

export const TOPICS: Record<Lang, Partial<Record<TopicId, TopicPage>>> = {
  fr: TOPICS_FR,
  en: TOPICS_EN,
};

/** The pages written in a language, in order. Two guides exist in French only. */
export function topicsIn(lang: Lang): readonly TopicId[] {
  return TOPIC_IDS.filter((id) => TOPICS[lang][id]);
}

export function topicPage(lang: Lang, id: TopicId): TopicPage {
  const page = TOPICS[lang][id];
  if (!page) throw new Error(`No ${id} page in ${lang}`);
  return page;
}

/** Path of a subject page, or of the home page where the language has no such page. */
export function topicPath(lang: Lang, id: TopicId): string {
  const page = TOPICS[lang][id];
  return page ? `/${lang}/${page.slug}/` : `/${lang}/`;
}

/** Words shared by every subject page. */
export const TOPIC_UI: Record<
  Lang,
  {
    home: string;
    trail: string;
    questions: string;
    related: string;
    solutions: string;
    planTitle: string;
    planAll: (from: string) => string;
    planModules: (business: string, professional: string) => string;
    planLink: string;
    serviceCta: string;
  }
> = {
  fr: {
    home: 'Accueil',
    trail: "Fil d'Ariane",
    questions: 'Questions fréquentes',
    related: 'À lire aussi',
    solutions: 'Solutions',
    planTitle: 'Le prix',
    planAll: (from) =>
      `Inclus dans les trois formules d'EINORT ERP, à partir de ${from} FCFA par mois. Payez à l'année pour le prix de 10 mois. L'essai est gratuit pendant 7 jours.`,
    planModules: (b, p) =>
      `Inclus dans les formules Business (${b} FCFA par mois) et Professional (${p} FCFA par mois). Payez à l'année pour le prix de 10 mois. L'essai est gratuit pendant 7 jours.`,
    planLink: 'Voir les formules',
    serviceCta: 'Demander un devis',
  },
  en: {
    home: 'Home',
    trail: 'Breadcrumb',
    questions: 'Questions',
    related: 'Read next',
    solutions: 'Solutions',
    planTitle: 'The price',
    planAll: (from) =>
      `Included in all three EINORT ERP plans, from ${from} FCFA a month. Pay yearly for the price of 10 months. The trial is free for 7 days.`,
    planModules: (b, p) =>
      `Included in the Business plan (${b} FCFA a month) and the Professional plan (${p} FCFA a month). Pay yearly for the price of 10 months. The trial is free for 7 days.`,
    planLink: 'See the plans',
    serviceCta: 'Ask for a quote',
  },
};
