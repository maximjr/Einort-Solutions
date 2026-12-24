import type { RoleCode } from './erp-menu.ts';
import type { Plan } from './plans.ts';

type PlanCode = Plan['code'];

/**
 * Every word on the landing page, in French and English. Base text approved by EINORT with the
 * L1 mock-up (2026-12-13); the R redesign adds labels for its new parts and corrects three
 * statements to match the product's default permissions (offline device approval, the manager's
 * role, the offline FAQ answer). Facts only: no invented figures, quotes or customer names.
 */
export type Lang = 'fr' | 'en';
export const LANGS: readonly Lang[] = ['fr', 'en'];

export type FeatureId = 'till' | 'stock' | 'purchases' | 'customers' | 'expenses' | 'reports';
export type ShotId =
  | 'dashboard'
  | 'cart'
  | 'alerts'
  | 'mpos'
  | 'pos'
  | 'inventory'
  | 'reports'
  | 'customers'
  | 'accounting'
  | 'order'
  | 'invoices';

interface Feature {
  readonly id: FeatureId;
  readonly title: string;
  readonly text: string;
}
interface Qa {
  readonly q: string;
  readonly a: string;
}
interface Role {
  readonly code: RoleCode;
  readonly name: string;
  readonly text: string;
}
interface Way {
  readonly title: string;
  readonly key: string;
  readonly text: string;
  readonly link: string;
}

export interface Copy {
  readonly htmlTitle: string;
  readonly description: string;
  readonly ogAlt: string;
  readonly skip: string;
  readonly menuLabel: string;
  readonly menuOpen: string;
  readonly menuClose: string;
  readonly nav: { features: string; offline: string; prices: string; questions: string };
  readonly otherLanguage: string;
  readonly languageLabel: string;
  readonly signIn: string;
  /** Opens the sign-up for the free trial (ADR 0041). */
  readonly startTrial: string;
  readonly contactUs: string;
  readonly hero: {
    eyebrow: string;
    title: string;
    lead: string;
    trialNote: string;
    facts: (fromPrice: string) => readonly string[];
    factsLabel: string;
  };
  readonly shots: Record<ShotId, string>;
  readonly features: { title: string; lead: string; items: readonly Feature[] };
  readonly offline: {
    title: string;
    text: string;
    steps: readonly string[];
    device: string;
    queue: string;
    server: string;
    online: string;
    offline: string;
    sale: string;
    synced: string;
    replay: string;
  };
  readonly roles: {
    title: string;
    lead: string;
    tabsLabel: string;
    menuTitle: string;
    items: readonly Role[];
    note: string;
  };
  readonly prices: {
    title: string;
    lead: string;
    billingLabel: string;
    monthly: string;
    yearly: string;
    perMonth: string;
    perYearUnit: string;
    perYear: (amount: string) => string;
    yearlyNote: string;
    users: (n: number) => string;
    shops: (n: number) => string;
    unlimited: string;
    posInventory: string;
    /** The paid modules' rows on each plan card: included, or not included. */
    purchase: string;
    accounting: string;
    cta: string;
    /** Who each plan is for, by plan code. */
    audience: Readonly<Record<PlanCode, string>>;
    /** The support each plan comes with, by plan code. */
    support: Readonly<Record<PlanCode, string>>;
    everyTitle: string;
    /** Features in the app today, the same on every plan (EINORT 2026-12-20). */
    every: readonly string[];
  };
  readonly ways: { title: string; online: Way; custom: Way };
  /** What the ERP is, in the words people search for, and the way into the subject pages. */
  readonly solutions: { title: string; text: readonly string[]; listTitle: string };
  readonly faq: { title: string; items: readonly Qa[]; moreTitle: string; moreText: string };
  readonly contact: {
    title: string;
    lead: string;
    phone: string;
    whatsapp: string;
    email: string;
  };
  readonly footer: {
    product: string;
    access: string;
    contact: string;
    tagline: string;
    legalLabel: string;
    privacy: string;
    terms: string;
    legal: string;
    comingSoon: string;
  };
}

export const COPY: Record<Lang, Copy> = {
  fr: {
    htmlTitle: 'EINORT ERP : logiciel de caisse et de stock au Cameroun',
    description:
      'Logiciel de caisse, de gestion de stock et de comptabilité pour les commerces au Cameroun. La caisse marche sans internet. Essai gratuit, prix en FCFA.',
    ogAlt: 'EINORT ERP : le tableau de bord de l’application, avec le logo EINORT.',
    skip: 'Aller au contenu',
    menuLabel: 'Menu principal',
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
    nav: { features: 'Fonctions', offline: 'Hors ligne', prices: 'Prix', questions: 'Questions' },
    otherLanguage: 'English',
    languageLabel: 'Langue',
    signIn: 'Se connecter',
    startTrial: 'Commencer l’essai gratuit',
    contactUs: 'Nous contacter',
    hero: {
      eyebrow: 'Pour les commerces au Cameroun',
      title: 'Vendez, suivez votre stock et vos comptes, même sans internet.',
      lead: 'EINORT ERP est un logiciel de caisse, de gestion de stock et de comptabilité. Il réunit aussi les achats, les clients à crédit, les dépenses et les rapports, en français et en anglais.',
      trialNote:
        'Essai gratuit de 7 jours sur la formule de votre choix. Pendant l’essai, vous pouvez changer de formule.',
      facts: (from) => [
        'En français et en anglais',
        'Caisse utilisable hors ligne',
        `Dès ${from} FCFA par mois`,
        'Données séparées par entreprise',
      ],
      factsLabel: 'En bref',
    },
    shots: {
      dashboard:
        'Tableau de bord d’EINORT ERP pour une boutique d’exemple : ventes du jour, charges, marge brute, articles et vente moyenne, avec les graphiques des 7 derniers jours.',
      cart: 'Panier du point de vente : trois articles, TVA et CAC détaillées, total à payer 6 500 XAF.',
      alerts: 'Alertes de stock : un article sous son seuil, un autre en rupture de stock.',
      mpos: 'Point de vente d’EINORT ERP sur téléphone : recherche d’article et catalogue avec prix et quantités en stock.',
      pos: 'Écran de caisse : catalogue d’articles avec prix et stock, panier et total à payer.',
      inventory:
        'Écran Stock : quantité en stock, valeur au coût moyen pondéré, stock bas et niveaux article par article.',
      reports:
        'Écran Rapports : ventes, ventes brutes, remises, retours, taxes et ventes à crédit de la période, avec export CSV et PDF.',
      customers: 'Écran Clients : plafond de crédit et solde dû pour chaque client.',
      accounting:
        "Vue d'ensemble comptable d'une boutique d'exemple : caisse, banque, créances, dettes, TVA, produits, charges et résultat.",
      order:
        'Bon de commande d’exemple en attente d’approbation : quatre articles avec quantités et prix, total 266 000 XAF.',
      invoices:
        'Liste des factures clients d’exemple : un brouillon et une facture payée en partie, avec échéance et reste dû.',
    },
    features: {
      title: 'Tout ce dont votre commerce a besoin',
      lead: "Une seule application pour le comptoir et le bureau. La TVA n'est appliquée que si votre entreprise y est assujettie.",
      items: [
        {
          id: 'till',
          title: 'Caisse et reçus',
          text: 'Vente rapide, plusieurs moyens de paiement, reçus imprimés en 58 ou 80 mm ou en PDF, retours et remboursements.',
        },
        {
          id: 'stock',
          title: 'Stock',
          text: 'Réception de marchandises, inventaires, ajustements et alertes de stock bas, boutique par boutique.',
        },
        {
          id: 'purchases',
          title: 'Achats et fournisseurs',
          text: 'Factures fournisseurs, paiements et dettes envers vos fournisseurs, avec leur échéance.',
        },
        {
          id: 'customers',
          title: 'Clients et crédit',
          text: 'Ventes à crédit avec plafond par client, suivi des dettes et encaissement des remboursements.',
        },
        {
          id: 'expenses',
          title: 'Dépenses et caisses',
          text: "Dépenses validées, comptes d'argent (espèces, Mobile Money, banque), virements entre comptes et clôture de caisse.",
        },
        {
          id: 'reports',
          title: 'Rapports et export',
          text: 'Ventes, marges, dépenses et dettes par période. Exportez toutes vos données quand vous le voulez.',
        },
      ],
    },
    offline: {
      title: 'Le réseau coupe ? La vente continue.',
      text: "Sur un appareil de caisse enregistré, la caisse fonctionne sans internet. Les ventes sont gardées sur l'appareil puis envoyées dès que la connexion revient, une seule fois chacune, sans doublon.",
      steps: [
        "Le propriétaire enregistre l'appareil de caisse, et le caissier s'y connecte une fois en ligne.",
        "Sans réseau, le caissier vend et imprime les reçus comme d'habitude, pendant la durée fixée dans les paramètres.",
        'Au retour du réseau, chaque vente est envoyée une seule fois et le stock est mis à jour. Le gérant vérifie les ventes signalées.',
      ],
      device: 'Appareil de caisse',
      queue: 'Ventes en attente',
      server: 'Serveur EINORT',
      online: 'En ligne',
      offline: 'Hors ligne',
      sale: 'Vente',
      synced: 'Stock mis à jour',
      replay: 'Rejouer l’animation',
    },
    roles: {
      title: 'Chacun voit ce qui le concerne',
      lead: 'Chaque rôle a son propre menu. Voici ce que chacun voit avec les droits par défaut.',
      tabsLabel: 'Rôles',
      menuTitle: 'Menu dans l’application',
      items: [
        {
          code: 'OWNER',
          name: 'Propriétaire',
          text: "Tout : vue d'ensemble, rapports, personnel, rôles, appareils et réglages.",
        },
        {
          code: 'MANAGER',
          name: 'Gérant',
          text: 'Ventes, retours, stock, clients, revue des caisses et des ventes hors ligne.',
        },
        { code: 'CASHIER', name: 'Caissier', text: 'Ventes, reçus, retours et sa propre caisse.' },
        {
          code: 'ACCOUNTANT',
          name: 'Comptable',
          text: 'Validation des dépenses, trésorerie, dettes, rapports financiers et exports.',
        },
        {
          code: 'STOCK_MANAGER',
          name: 'Magasinier',
          text: 'Produits, réceptions, inventaires et ajustements.',
        },
      ],
      note: "Les droits sont donnés par le propriétaire et contrôlés par le serveur, pas seulement à l'écran.",
    },
    prices: {
      title: 'Des prix simples, en FCFA',
      lead: "Payez au mois, ou à l'année pour le prix de 10 mois. Produits illimités dans toutes les formules ; achats et comptabilité avec Business et Professional. 7 jours d'essai gratuit.",
      billingLabel: 'Facturation',
      monthly: 'Mensuel',
      yearly: 'Annuel',
      perMonth: 'FCFA / mois',
      perYearUnit: 'FCFA / an',
      perYear: (amount) => `ou ${amount} FCFA / an`,
      yearlyNote: '10 mois payés sur 12',
      users: (n) => `${n} utilisateurs`,
      shops: (n) => (n === 1 ? '1 boutique' : `${n} boutiques`),
      unlimited: 'Produits illimités',
      posInventory: 'Point de vente et stock',
      purchase: 'Achats et fournisseurs',
      accounting: 'Comptabilité',
      cta: 'Essayer 7 jours gratuits',
      audience: {
        STARTER: 'Pour une petite boutique, un mini-market ou une entreprise qui démarre.',
        BUSINESS:
          'Pour une entreprise qui grandit, avec plusieurs employés et deux points de vente.',
        PROFESSIONAL: 'Pour un supermarché ou une enseigne qui gère plusieurs points de vente.',
      },
      support: {
        STARTER: 'Assistance par WhatsApp et e-mail',
        BUSINESS: 'Assistance prioritaire',
        PROFESSIONAL: 'Assistance prioritaire et mise en route accompagnée',
      },
      everyTitle: 'Inclus dans toutes les formules',
      every: [
        'Caisse qui marche même sans internet',
        'Tickets 58 / 80 mm et en PDF',
        'Produits, variantes et codes-barres',
        'Réceptions, ajustements et inventaires de stock',
        'Alertes de stock bas, aussi sur le téléphone',
        'Valeur du stock',
        'Sessions de caisse et rapport Z de fin de journée',
        'Clients, ventes à crédit et échéanciers',
        'Dépenses, factures et paiements fournisseurs',
        'Retours et remboursements',
        'Rapports de ventes et exports',
        'Rôles, permissions et journal des actions',
      ],
    },
    ways: {
      title: "Deux façons de l'utiliser",
      online: {
        title: 'En ligne, par abonnement',
        key: 'Rien à installer',
        text: "Nous hébergeons l'application. Vous vous connectez avec le code de votre entreprise. Les données de chaque entreprise sont séparées de celles des autres.",
        link: 'Voir les prix',
      },
      custom: {
        title: 'Installation sur mesure',
        key: 'Sur devis',
        text: "Votre propre installation et votre propre base de données, pour une seule entreprise. EINORT n'y a pas accès sans votre permission.",
        link: 'Demander un devis',
      },
    },
    solutions: {
      title: 'Un logiciel de gestion pour les PME',
      text: [
        "EINORT ERP est un logiciel de gestion d'entreprise : un seul outil pour la caisse, le stock, les achats, les clients et la comptabilité. On parle de progiciel de gestion intégré, ou ERP, quand ces métiers partagent les mêmes données. Ce type de logiciel ERP était réservé aux grandes sociétés. Le nôtre est un logiciel de gestion pour PME, qui s'ouvre dans un navigateur et se paie en FCFA.",
        "Voyez-le comme un assistant de gestion. Il note chaque vente, prévient avant la rupture, rappelle qui vous doit de l'argent et prépare les chiffres pour le comptable. L'application de gestion fait les comptes, vous prenez les décisions.",
        "EINORT Solutions conçoit et développe ce logiciel de gestion au Cameroun, à Douala. Un bon ERP au Cameroun doit marcher quand le réseau ne marche pas, suivre le SYSCOHADA et rester au prix d'un commerce. La gestion d'entreprise commence souvent par un seul sujet : choisissez le vôtre.",
      ],
      listTitle: 'Choisissez un sujet',
    },
    faq: {
      title: 'Questions fréquentes',
      moreTitle: 'Une autre question ?',
      moreText: 'Écrivez-nous sur WhatsApp ou par e-mail.',
      items: [
        {
          q: 'Puis-je vendre sans internet ?',
          a: 'Oui, sur un appareil de caisse enregistré, après une connexion en ligne. Les ventes sont envoyées dès le retour de la connexion, une seule fois chacune.',
        },
        {
          q: 'Mes données sont-elles séparées de celles des autres entreprises ?',
          a: 'Oui. Chaque entreprise ne voit que ses propres données ; la séparation est appliquée dans la base de données elle-même.',
        },
        {
          q: 'Je ne suis pas assujetti à la TVA. Est-ce un problème ?',
          a: "Non. La TVA est désactivée par défaut et ne s'applique que si vous l'activez.",
        },
        {
          q: "Combien de personnes peuvent l'utiliser ?",
          a: '2, 5 ou 15 utilisateurs selon la formule. Chacun a son propre accès et ses propres droits.',
        },
        {
          q: 'Puis-je récupérer mes données ?',
          a: "Oui. Le propriétaire peut exporter toutes les données de l'entreprise à tout moment.",
        },
        {
          q: "L'application est-elle en français ?",
          a: 'En français et en anglais. Chaque utilisateur choisit sa langue, et les reçus peuvent être bilingues.',
        },
      ],
    },
    contact: {
      title: 'Parlons de votre commerce',
      lead: 'Pour ouvrir un compte, poser une question ou demander une installation sur mesure. EINORT SOLUTIONS est basée à Douala, au Cameroun.',
      phone: 'Téléphone',
      whatsapp: 'WhatsApp',
      email: 'E-mail',
    },
    footer: {
      product: 'Produit',
      access: 'Accès',
      contact: 'Contact',
      tagline: 'Design. Build. Innovate. Transform.',
      legalLabel: 'Liens légaux',
      privacy: 'Confidentialité',
      terms: "Conditions d'utilisation",
      legal: 'Mentions légales',
      comingSoon: 'bientôt',
    },
  },
  en: {
    htmlTitle: 'EINORT ERP: POS, stock and accounting software in Cameroon',
    description:
      'Point-of-sale, inventory and accounting software for shops and businesses in Cameroon. The till works without internet. Free trial, prices in FCFA.',
    ogAlt: 'EINORT ERP: the app’s dashboard, with the EINORT logo.',
    skip: 'Skip to content',
    menuLabel: 'Main menu',
    menuOpen: 'Open the menu',
    menuClose: 'Close the menu',
    nav: { features: 'Features', offline: 'Offline', prices: 'Prices', questions: 'Questions' },
    otherLanguage: 'Français',
    languageLabel: 'Language',
    signIn: 'Sign in',
    startTrial: 'Start your free trial',
    contactUs: 'Contact us',
    hero: {
      eyebrow: 'For shops and businesses in Cameroon',
      title: 'Sell, track your inventory and manage your accounts, even without internet.',
      lead: 'EINORT ERP is point-of-sale, inventory and accounting software. It also brings purchases, customer credit, expenses and reports together, in English and French.',
      trialNote: '7-day free trial on the plan you choose. During the trial you can change plan.',
      facts: (from) => [
        'In English and French',
        'The till works offline',
        `From ${from} FCFA a month`,
        "Each business's data kept apart",
      ],
      factsLabel: 'At a glance',
    },
    shots: {
      dashboard:
        'The EINORT ERP dashboard for a sample shop: sales today, operating costs, gross margin, catalogue items and average sale, with charts for the last 7 days.',
      cart: 'Point-of-sale cart: three items, VAT and ACT shown separately, total due 6,500 XAF.',
      alerts: 'Stock alerts: one item below its threshold, another out of stock.',
      mpos: 'The EINORT ERP point of sale on a phone: product search and the catalogue with prices and quantities in stock.',
      pos: 'Till screen: product catalogue with prices and stock, the cart and the total due.',
      inventory:
        'Inventory screen: quantity in stock, value at weighted average cost, low stock and levels item by item.',
      reports:
        "Reports screen: the period's sales, gross sales, discounts, returns, taxes and credit sales, with CSV and PDF export.",
      customers: 'Customers screen: credit limit and balance owed for each customer.',
      accounting:
        'Accounting overview of a sample shop: cash, bank, amounts owed by customers and to suppliers, VAT, income, expenses and result.',
      order:
        'Sample purchase order waiting for approval: four items with quantities and prices, total 266,000 XAF.',
      invoices:
        'List of sample customer invoices: a draft and a partly paid invoice, with due date and amount still due.',
    },
    features: {
      title: 'Everything your business needs',
      lead: 'One app for the counter and the office. VAT is applied only if your business is registered for it.',
      items: [
        {
          id: 'till',
          title: 'Till and receipts',
          text: 'Fast checkout, several payment methods, receipts printed on 58 or 80 mm or as PDF, returns and refunds.',
        },
        {
          id: 'stock',
          title: 'Stock',
          text: 'Goods receiving, stock counts, adjustments and low-stock alerts, shop by shop.',
        },
        {
          id: 'purchases',
          title: 'Purchases and suppliers',
          text: 'Supplier bills, payments and what you owe each supplier, with due dates.',
        },
        {
          id: 'customers',
          title: 'Customers and credit',
          text: 'Credit sales with a limit per customer, debt tracking and repayments.',
        },
        {
          id: 'expenses',
          title: 'Expenses and money accounts',
          text: 'Approved expenses, money accounts (cash, Mobile Money, bank), transfers between accounts and end-of-day till close.',
        },
        {
          id: 'reports',
          title: 'Reports and export',
          text: 'Sales, margins, expenses and debts by period. Export all your data whenever you want.',
        },
      ],
    },
    offline: {
      title: 'Network down? Keep selling.',
      text: 'On a registered till device the till works without internet. Sales are kept on the device and sent as soon as the connection is back, each exactly once, with no duplicates.',
      steps: [
        'The owner registers the till device, and the cashier signs in on it once while online.',
        'With no network, the cashier sells and prints receipts as usual, for the period set in the settings.',
        'When the network returns, each sale is sent exactly once and stock is updated. The manager checks any flagged sale.',
      ],
      device: 'Till device',
      queue: 'Sales waiting',
      server: 'EINORT server',
      online: 'Online',
      offline: 'Offline',
      sale: 'Sale',
      synced: 'Stock updated',
      replay: 'Replay the animation',
    },
    roles: {
      title: 'Everyone sees what their job needs',
      lead: 'Each role gets its own menu. Here is what each one sees with the default permissions.',
      tabsLabel: 'Roles',
      menuTitle: 'Menu in the app',
      items: [
        {
          code: 'OWNER',
          name: 'Owner',
          text: 'Everything: overview, reports, staff, roles, devices and settings.',
        },
        {
          code: 'MANAGER',
          name: 'Manager',
          text: 'Sales, returns, stock, customers, till reviews and offline sales to check.',
        },
        { code: 'CASHIER', name: 'Cashier', text: 'Sales, receipts, returns and their own till.' },
        {
          code: 'ACCOUNTANT',
          name: 'Accountant',
          text: 'Approving expenses, money accounts, debts, financial reports and exports.',
        },
        {
          code: 'STOCK_MANAGER',
          name: 'Stock manager',
          text: 'Products, receiving, counts and adjustments.',
        },
      ],
      note: 'The owner grants each permission, and the server enforces it, not just the screen.',
    },
    prices: {
      title: 'Simple prices, in FCFA',
      lead: 'Pay monthly, or yearly for the price of 10 months. Unlimited products on every plan; purchasing and accounting with Business and Professional. 7-day free trial.',
      billingLabel: 'Billing',
      monthly: 'Monthly',
      yearly: 'Yearly',
      perMonth: 'FCFA / month',
      perYearUnit: 'FCFA / year',
      perYear: (amount) => `or ${amount} FCFA / year`,
      yearlyNote: '10 months paid out of 12',
      users: (n) => `${n} users`,
      shops: (n) => (n === 1 ? '1 shop' : `${n} shops`),
      unlimited: 'Unlimited products',
      posInventory: 'POS and Inventory',
      purchase: 'Purchasing and suppliers',
      accounting: 'Accounting',
      cta: 'Try it free for 7 days',
      audience: {
        STARTER: 'For a small shop, a mini-market or a business just starting out.',
        BUSINESS: 'For a growing business with several staff and two outlets.',
        PROFESSIONAL: 'For a supermarket or a retailer running several outlets.',
      },
      support: {
        STARTER: 'Support by WhatsApp and email',
        BUSINESS: 'Priority support',
        PROFESSIONAL: 'Priority support and guided set-up',
      },
      everyTitle: 'Included on every plan',
      every: [
        'Till that works without internet',
        'Receipts on 58 / 80 mm printers and as PDF',
        'Products, variants and barcodes',
        'Stock receiving, adjustments and counts',
        'Low-stock alerts, on your phone too',
        'Stock value',
        'Cash sessions and end-of-day Z report',
        'Customers, credit sales and payment plans',
        'Expenses, supplier bills and payments',
        'Returns and refunds',
        'Sales reports and exports',
        'Roles, permissions and an activity log',
      ],
    },
    ways: {
      title: 'Two ways to run it',
      online: {
        title: 'Online, by subscription',
        key: 'Nothing to install',
        text: "We host the app. You sign in with your business code. Each business's data is kept apart from every other business.",
        link: 'See prices',
      },
      custom: {
        title: 'Custom installation',
        key: 'On quotation',
        text: 'Your own installation and your own database, for one business. EINORT has no access without your permission.',
        link: 'Ask for a quote',
      },
    },
    solutions: {
      title: 'An ERP system for small business',
      text: [
        'EINORT ERP is business management software: one ERP system for the till, the stock, the purchases, the customers and the accounts. ERP stands for enterprise resource planning, and an enterprise resource planner used to be something only large companies could pay for. Ours is a cloud ERP for small business, opened in a browser and priced in FCFA.',
        'Think of it as a digital business assistant. It notes each sale, warns you before the shelf is empty, reminds you who owes you money and prepares the figures for your accountant. The business management system does the counting, and you make the decisions.',
        'EINORT Solutions designs and develops its business software in Cameroon, from Douala. If you are comparing ERP solutions, look beyond the list of functions: a good ERP in Cameroon has to work when the network does not, follow SYSCOHADA and cost what a shop can pay. That is what we ask of our small business software. Here is our ERP software in Cameroon, subject by subject.',
      ],
      listTitle: 'Choose a subject',
    },
    faq: {
      title: 'Questions',
      moreTitle: 'Another question?',
      moreText: 'Write to us on WhatsApp or by email.',
      items: [
        {
          q: 'Can I sell without internet?',
          a: 'Yes, on a registered till device, after signing in once online. Sales are sent when the connection returns, each exactly once.',
        },
        {
          q: "Is my data kept apart from other businesses'?",
          a: 'Yes. Each business sees only its own data; the database itself enforces the separation.',
        },
        {
          q: "I'm not registered for VAT. Is that a problem?",
          a: 'No. VAT is off by default and applies only if you turn it on.',
        },
        {
          q: 'How many people can use it?',
          a: '2, 5 or 15 users depending on the plan. Each has their own sign-in and permissions.',
        },
        {
          q: 'Can I take my data with me?',
          a: "Yes. The owner can export all the business's data at any time.",
        },
        {
          q: 'Is it in French and English?',
          a: 'Yes. Each user picks their language, and receipts can be bilingual.',
        },
      ],
    },
    contact: {
      title: "Let's talk about your business",
      lead: 'To open an account, ask a question or request a custom installation. EINORT SOLUTIONS is based in Douala, Cameroon.',
      phone: 'Phone',
      whatsapp: 'WhatsApp',
      email: 'Email',
    },
    footer: {
      product: 'Product',
      access: 'Access',
      contact: 'Contact',
      tagline: 'Design. Build. Innovate. Transform.',
      legalLabel: 'Legal links',
      privacy: 'Privacy',
      terms: 'Terms of use',
      legal: 'Legal notice',
      comingSoon: 'coming soon',
    },
  },
};
