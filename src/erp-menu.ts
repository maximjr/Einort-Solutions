import type { Icon } from './icons.ts';

/**
 * The ERP's own side menu (apps/web/src/layout/navigation.ts) with its French and English labels
 * (packages/i18n), and which items each default role sees. Visibility follows the default
 * permission bundles in apps/api/src/access/permission-catalogue.ts; the owner can change them.
 * site.test.ts recomputes ROLE_MENUS from those files, so this cannot drift from the product.
 */
export type MenuPath =
  | '/'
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
  | '/staff'
  | '/staff-profiles'
  | '/roles'
  | '/devices'
  | '/settings'
  | '/subscription'
  | '/support'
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
      { path: '/payables', icon: 'fileText', fr: 'Dettes fournisseurs', en: 'Payables' },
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
    '/staff-profiles',
    '/support',
    '/account',
    '/status',
  ],
  CASHIER: [
    '/',
    '/pos',
    '/customers',
    '/collections',
    '/reports',
    '/inventory',
    '/settings',
    '/account',
    '/status',
  ],
  ACCOUNTANT: [
    '/',
    '/pos',
    '/customers',
    '/collections',
    '/expenses',
    '/money',
    '/payables',
    '/reports',
    '/inventory',
    '/settings',
    '/account',
    '/status',
  ],
  STOCK_MANAGER: [
    '/',
    '/products',
    '/inventory',
    '/receiving',
    '/counts',
    '/catalogue-setup',
    '/account',
    '/status',
  ],
};
