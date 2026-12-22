/**
 * Plan table shown on the landing page (ADR 0034, prices set by EINORT on 2026-12-06).
 * Amounts are whole XAF (currency exponent 0), never floats. A year costs ten months.
 *
 * The ERP's public API does not publish plan prices yet, so they are written into the page at
 * build time. Change them here, rebuild and redeploy (plan U8, section 3.3).
 */
export interface Plan {
  readonly code: 'STARTER' | 'BUSINESS' | 'PROFESSIONAL';
  readonly name: string;
  readonly monthlyXaf: number;
  readonly users: number;
  readonly shops: number;
  /** Purchase and Accounting modules included (EINORT 2026-12-22: Business and Professional). */
  readonly modules: boolean;
}

export const MONTHS_PAID_PER_YEAR = 10;
export const TRIAL_DAYS = 7;

export const PLANS: readonly Plan[] = [
  { code: 'STARTER', name: 'Starter', monthlyXaf: 7_500, users: 2, shops: 1, modules: false },
  { code: 'BUSINESS', name: 'Business', monthlyXaf: 15_000, users: 5, shops: 2, modules: true },
  {
    code: 'PROFESSIONAL',
    name: 'Professional',
    monthlyXaf: 25_000,
    users: 15,
    shops: 5,
    modules: true,
  },
];

export function yearlyXaf(plan: Plan): number {
  return plan.monthlyXaf * MONTHS_PAID_PER_YEAR;
}

/**
 * Whole XAF amount as people write it: "7 500" in French (non-breaking space), "7,500" in
 * English. Written by hand rather than with Intl so the output never depends on the build
 * machine's ICU data.
 */
export function formatXaf(amount: number, lang: 'fr' | 'en'): string {
  if (!Number.isSafeInteger(amount) || amount < 0) {
    throw new RangeError(`XAF amounts are whole, non-negative numbers: ${amount}`);
  }
  const separator = lang === 'fr' ? ' ' : ',';
  return String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, separator);
}
