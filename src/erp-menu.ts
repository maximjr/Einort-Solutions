import type { Icon } from './icons.ts';

/**
 * The ERP's own side menu (apps/web/src/layout/navigation.ts) with its French and English labels
 * (packages/i18n), and which items each default role sees. Visibility follows the default
 * permission bundles in apps/api/src/access/permission-catalogue.ts; the owner can change them.
 * site.test.ts recomputes ROLE_MENUS from those files, so this cannot drift from the product.
 */
export type MenuPath =
  | '/'
  | '/advice'
  | '/pos'
  | '/sync-reviews'
  | '/customers'
  | '/collections'
  | '/expenses'
  | '/money'
  | '/payables'
  | '/reports'
  | '/products'
  | '/inventory'
  | '/receiving'
  | '/counts'
  | '/catalogue-setup'
  | '/purchase'
  | '/purchase/requests'
  | '/purchase/rfqs'
  | '/purchase/orders'
  | '/purchase/receipts'
  | '/purchase/bills'
  | '/purchase/returns'
  | '/purchase/prices'
  | '/purchase/restock'
  | '/purchase/reports'
  | '/accounting'
  | '/accounting/entries'
  | '/accounting/invoices'
  | '/accounting/payments'
  | '/accounting/receivables'
  | '/accounting/payables'
  | '/accounting/banks'
  | '/accounting/taxes'
  | '/accounting/ledger'
  | '/accounting/trial-balance'
  | '/accounting/statements'
  | '/accounting/chart'
  | '/accounting/product-accounts'
  | '/accounting/journals'
  | '/accounting/periods'
  | '/accounting/assets'
  | '/accounting/analytic'
  | '/accounting/budgets'
  | '/accounting/currency'
  | '/accounting/closing'
  | '/accounting/automation'
  | '/accounting/settings'
  | '/staff'
  | '/staff-profiles'
  | '/roles'
  | '/devices'
  | '/settings'
  | '/subscription'
  | '/support'
  | '/activity'
  | '/account'
  | '/status';

export interface MenuItem {
  readonly path: MenuPath;
  readonly icon: Icon;
  readonly fr: string;
  readonly en: string;
}

export interface MenuSection {
  readonly fr: string;
  readonly en: string;
  readonly items: readonly MenuItem[];
}

export const ERP_MENU: readonly MenuSection[] = [
  {
    fr: 'Opérations',
    en: 'Operations',
    items: [
      { path: '/', icon: 'layoutGrid', fr: 'Vue d’ensemble', en: 'Overview' },
      { path: '/advice', icon: 'lightbulb', fr: 'Conseils', en: 'Advice' },
      { path: '/pos', icon: 'cart', fr: 'Point de vente', en: 'Point of sale' },
      {
        path: '/sync-reviews',
        icon: 'cloudOff',
        fr: 'Ventes hors ligne à vérifier',
        en: 'Offline sales to check',
      },
    ],
  },
  {
    fr: 'Finances',
    en: 'Finance',
    items: [
      { path: '/customers', icon: 'contact', fr: 'Clients', en: 'Customers' },
      {
        path: '/collections',
        icon: 'calendarClock',
        fr: 'Paiements à encaisser',
        en: 'Payments to collect',
      },
      { path: '/expenses', icon: 'receipt', fr: 'Dépenses', en: 'Expenses' },
      { path: '/money', icon: 'wallet', fr: 'Trésorerie', en: 'Money accounts' },
      {
        path: '/payables',
        icon: 'fileText',
        fr: 'Balance âgée fournisseurs',
        en: 'Payables ageing',
      },
      { path: '/reports', icon: 'chart', fr: 'Rapports', en: 'Reports' },
    ],
  },
  {
    fr: 'Catalogue et stock',
    en: 'Catalogue & stock',
    items: [
      { path: '/products', icon: 'package', fr: 'Produits', en: 'Products' },
      { path: '/inventory', icon: 'boxes', fr: 'Stock', en: 'Inventory' },
      { path: '/receiving', icon: 'truck', fr: 'Réceptions', en: 'Receiving' },
      { path: '/counts', icon: 'clipboardCheck', fr: 'Inventaires', en: 'Stock counts' },
      {
        path: '/catalogue-setup',
        icon: 'tags',
        fr: 'Catégories, unités et fournisseurs',
        en: 'Categories, units & suppliers',
      },
    ],
  },
  {
    fr: 'Achats',
    en: 'Purchasing',
    items: [
      {
        path: '/purchase',
        icon: 'layoutGrid',
        fr: 'Vue d’ensemble achats',
        en: 'Purchasing overview',
      },
      {
        path: '/purchase/requests',
        icon: 'fileText',
        fr: 'Demandes d’achat',
        en: 'Purchase requests',
      },
      { path: '/purchase/rfqs', icon: 'receipt', fr: 'Devis', en: 'Quotations' },
      { path: '/purchase/orders', icon: 'cart', fr: 'Bons de commande', en: 'Purchase orders' },
      { path: '/purchase/receipts', icon: 'truck', fr: 'Réceptions', en: 'Goods received' },
      {
        path: '/purchase/bills',
        icon: 'wallet',
        fr: 'Factures fournisseurs',
        en: 'Supplier bills',
      },
      {
        path: '/purchase/returns',
        icon: 'refresh',
        fr: 'Retours fournisseurs',
        en: 'Supplier returns',
      },
      { path: '/purchase/prices', icon: 'tags', fr: 'Prix fournisseurs', en: 'Supplier prices' },
      {
        path: '/purchase/restock',
        icon: 'boxes',
        fr: 'Réapprovisionnement',
        en: 'Restocking',
      },
      {
        path: '/purchase/reports',
        icon: 'chart',
        fr: 'Rapports d’achat',
        en: 'Purchasing reports',
      },
    ],
  },
  {
    fr: 'Comptabilité',
    en: 'Accounting',
    items: [
      {
        path: '/accounting',
        icon: 'layoutGrid',
        fr: 'Vue d’ensemble comptable',
        en: 'Accounting overview',
      },
      { path: '/accounting/entries', icon: 'fileText', fr: 'Écritures', en: 'Journal entries' },
      {
        path: '/accounting/invoices',
        icon: 'fileText',
        fr: 'Factures clients',
        en: 'Customer invoices',
      },
      {
        path: '/accounting/payments',
        icon: 'wallet',
        fr: 'Règlements clients',
        en: 'Customer payments',
      },
      {
        path: '/accounting/receivables',
        icon: 'contact',
        fr: 'Balance âgée clients',
        en: 'Receivables ageing',
      },
      {
        path: '/accounting/payables',
        icon: 'truck',
        fr: 'Balance âgée fournisseurs',
        en: 'Payables ageing',
      },
      {
        path: '/accounting/banks',
        icon: 'wallet',
        fr: 'Banques et rapprochement',
        en: 'Banks and reconciliation',
      },
      { path: '/accounting/taxes', icon: 'fileText', fr: 'Taxes', en: 'Taxes' },
      { path: '/accounting/ledger', icon: 'receipt', fr: 'Grand livre', en: 'General ledger' },
      {
        path: '/accounting/trial-balance',
        icon: 'chart',
        fr: 'Balance générale',
        en: 'Trial balance',
      },
      {
        path: '/accounting/statements',
        icon: 'chart',
        fr: 'États financiers',
        en: 'Financial statements',
      },
      { path: '/accounting/chart', icon: 'tags', fr: 'Plan de comptes', en: 'Chart of accounts' },
      {
        path: '/accounting/product-accounts',
        icon: 'package',
        fr: 'Comptes des produits',
        en: 'Product accounts',
      },
      { path: '/accounting/journals', icon: 'clipboardCheck', fr: 'Journaux', en: 'Journals' },
      {
        path: '/accounting/periods',
        icon: 'calendarClock',
        fr: 'Exercices et périodes',
        en: 'Fiscal periods',
      },
      { path: '/accounting/assets', icon: 'boxes', fr: 'Immobilisations', en: 'Fixed assets' },
      {
        path: '/accounting/analytic',
        icon: 'chart',
        fr: 'Comptabilité analytique',
        en: 'Analytic accounting',
      },
      { path: '/accounting/budgets', icon: 'chart', fr: 'Budgets', en: 'Budgets' },
      { path: '/accounting/currency', icon: 'wallet', fr: 'Devises', en: 'Foreign currency' },
      {
        path: '/accounting/closing',
        icon: 'calendarClock',
        fr: 'Clôture de l’exercice',
        en: 'Year-end closing',
      },
      {
        path: '/accounting/automation',
        icon: 'refresh',
        fr: 'Écritures automatiques',
        en: 'Automatic postings',
      },
      {
        path: '/accounting/settings',
        icon: 'settings',
        fr: 'Paramètres comptables',
        en: 'Accounting settings',
      },
    ],
  },
  {
    fr: 'Équipe',
    en: 'Team',
    items: [
      { path: '/staff', icon: 'users', fr: 'Personnel et utilisateurs', en: 'Staff & users' },
      {
        path: '/staff-profiles',
        icon: 'userCog',
        fr: 'Profils du personnel',
        en: 'Staff profiles',
      },
      { path: '/roles', icon: 'shieldCheck', fr: 'Rôles et droits', en: 'Roles & permissions' },
      { path: '/devices', icon: 'devices', fr: 'Appareils', en: 'Devices' },
    ],
  },
  {
    fr: 'Système',
    en: 'System',
    items: [
      { path: '/settings', icon: 'settings', fr: 'Paramètres', en: 'Settings' },
      { path: '/subscription', icon: 'creditCard', fr: 'Abonnement', en: 'Subscription' },
      { path: '/support', icon: 'message', fr: 'Support', en: 'Support' },
      { path: '/activity', icon: 'history', fr: 'Journal d’activité', en: 'Activity log' },
      { path: '/account', icon: 'userRound', fr: 'Mon compte', en: 'My account' },
      { path: '/status', icon: 'activity', fr: 'État du système', en: 'System status' },
    ],
  },
];

export type RoleCode = 'OWNER' | 'MANAGER' | 'CASHIER' | 'ACCOUNTANT' | 'STOCK_MANAGER';
export const ROLE_CODES: readonly RoleCode[] = [
  'OWNER',
  'MANAGER',
  'CASHIER',
  'ACCOUNTANT',
  'STOCK_MANAGER',
];

const ALL = ERP_MENU.flatMap((s) => s.items.map((i) => i.path));

/** Menu items each role sees with the default permissions (subscription edition). */
export const ROLE_MENUS: Record<RoleCode, readonly MenuPath[]> = {
  OWNER: ALL,
  MANAGER: [
    '/',
    '/advice',
    '/pos',
    '/sync-reviews',
    '/customers',
    '/collections',
    '/expenses',
    '/money',
    '/payables',
    '/reports',
    '/products',
    '/inventory',
    '/receiving',
    '/counts',
    '/catalogue-setup',
    '/purchase',
    '/purchase/requests',
    '/purchase/rfqs',
    '/purchase/orders',
    '/purchase/receipts',
    '/purchase/bills',
    '/purchase/returns',
    '/purchase/prices',
    '/purchase/restock',
    '/purchase/reports',
    '/accounting',
    '/accounting/entries',
    '/accounting/invoices',
    '/accounting/payments',
    '/accounting/receivables',
    '/accounting/payables',
    '/accounting/banks',
    '/accounting/taxes',
    '/accounting/ledger',
    '/accounting/trial-balance',
    '/accounting/statements',
    '/accounting/chart',
    '/accounting/product-accounts',
    '/accounting/journals',
    '/accounting/periods',
    '/accounting/assets',
    '/accounting/analytic',
    '/accounting/budgets',
    '/accounting/currency',
    '/accounting/closing',
    '/accounting/automation',
    '/staff-profiles',
    '/support',
    '/account',
    '/status',
  ],
  CASHIER: [
    '/',
    '/advice',
    '/pos',
    '/customers',
    '/collections',
    '/reports',
    '/inventory',
    '/account',
    '/status',
  ],
  ACCOUNTANT: [
    '/',
    '/advice',
    '/pos',
    '/customers',
    '/collections',
    '/expenses',
    '/money',
    '/payables',
    '/reports',
    '/inventory',
    '/purchase',
    '/purchase/requests',
    '/purchase/rfqs',
    '/purchase/orders',
    '/purchase/receipts',
    '/purchase/bills',
    '/purchase/returns',
    '/purchase/prices',
    '/purchase/restock',
    '/purchase/reports',
    '/accounting',
    '/accounting/entries',
    '/accounting/invoices',
    '/accounting/payments',
    '/accounting/receivables',
    '/accounting/payables',
    '/accounting/banks',
    '/accounting/taxes',
    '/accounting/ledger',
    '/accounting/trial-balance',
    '/accounting/statements',
    '/accounting/chart',
    '/accounting/product-accounts',
    '/accounting/journals',
    '/accounting/periods',
    '/accounting/assets',
    '/accounting/analytic',
    '/accounting/budgets',
    '/accounting/currency',
    '/accounting/closing',
    '/accounting/automation',
    '/settings',
    '/account',
    '/status',
  ],
  STOCK_MANAGER: [
    '/',
    '/advice',
    '/products',
    '/inventory',
    '/receiving',
    '/counts',
    '/catalogue-setup',
    '/purchase',
    '/purchase/requests',
    '/purchase/rfqs',
    '/purchase/orders',
    '/purchase/receipts',
    '/purchase/bills',
    '/purchase/returns',
    '/purchase/prices',
    '/purchase/restock',
    '/account',
    '/status',
  ],
};
