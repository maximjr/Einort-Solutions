/**
 * Where the page's buttons go. Each address can be changed at build time with an environment
 * variable, so moving the ERP to its own domain needs no code change.
 */
export interface Links {
  /** Public address of this site, used for canonical links and the sitemap. No trailing slash. */
  readonly site: string;
  /** Where a new business signs up for its free trial (ADR 0041, Vercel project einort-client). */
  readonly signUp: string;
  /** Where existing businesses sign in (Vercel project einort-client). */
  readonly signIn: string;
  readonly phone: string;
  readonly whatsapp: string;
  readonly email: string;
}

export const DEFAULT_LINKS: Links = {
  site: 'https://landing-page-einort-commerce.vercel.app',
  signUp: 'https://einort-client.vercel.app/register',
  signIn: 'https://einort-client.vercel.app',
  phone: '+237 686 661 578',
  // As supplied by EINORT on 2026-12-13. Cameroon numbers have nine digits after +237 and this
  // has eight: EINORT is asked to confirm it before the page goes live.
  whatsapp: '+237 86 66 15 78',
  email: 'einortsolutions237@gmail.com',
};

const URL_KEYS = ['site', 'signUp', 'signIn'] as const;

/** Reads SITE_URL, SIGN_UP_URL and SIGN_IN_URL; anything else keeps its default. */
export function linksFromEnv(env: Record<string, string | undefined>): Links {
  const links: Links = {
    ...DEFAULT_LINKS,
    site: env.SITE_URL || DEFAULT_LINKS.site,
    signUp: env.SIGN_UP_URL || DEFAULT_LINKS.signUp,
    signIn: env.SIGN_IN_URL || DEFAULT_LINKS.signIn,
  };
  for (const key of URL_KEYS) {
    const url = new URL(links[key]);
    if (url.protocol !== 'https:') throw new Error(`${key} must be an https address`);
  }
  return { ...links, site: links.site.replace(/\/+$/, '') };
}

/** Digits only, with the country code: what tel: and wa.me want. */
export function digits(phone: string): string {
  return phone.replace(/\D/g, '');
}
