/**
 * Where the page's buttons go. Each address can be changed at build time with an environment
 * variable, so moving the ERP to its own domain needs no code change.
 */
export interface Links {
  /** Public address of this site, used for canonical links and the sitemap. No trailing slash. */
  readonly site: string;
  /** Where the free-trial buttons go: EINORT wants the ERP's front page, which links to sign-up. */
  readonly signUp: string;
  /** Where existing businesses sign in (Vercel project einort-client). */
  readonly signIn: string;
  readonly phone: string;
  readonly whatsapp: string;
  readonly email: string;
  /** EINORT's own social pages, named in the structured data. */
  readonly social: readonly string[];
}

export const DEFAULT_LINKS: Links = {
  site: 'https://einortsolutions.com',
  signUp: 'https://erp.einortsolutions.com/',
  signIn: 'https://erp.einortsolutions.com/',
  phone: '+237 686 661 578',
  // EINORT first supplied it one digit short; its own posts give the same number as the phone.
  whatsapp: '+237 686 661 578',
  email: 'einortsolutions237@gmail.com',
  social: [
    'https://www.instagram.com/einortsolutions/',
    'https://www.facebook.com/p/Einort-Solution-61566440977635/',
    'https://www.linkedin.com/in/einort-solutions-5607a7336',
  ],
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
