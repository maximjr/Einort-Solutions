// Text of the legal pages: terms, privacy, account deletion and security, in French and English.
// Written for EINORT ERP from what the product does (docs/adr, apps/api); not copied from anyone.
// Tokens in the text: [[email]] [[whatsapp]] [[phone]] become contact links, [[page:<id>]] a link to
// another legal page. Facts here must stay true: change the text when the product changes.
import type { Lang } from './content.ts';

export const LEGAL_IDS = ['terms', 'privacy', 'delete-account', 'security'] as const;
export type LegalId = (typeof LEGAL_IDS)[number];

export interface LegalSection {
  readonly h: string;
  readonly p?: readonly string[];
  readonly list?: readonly string[];
}
export interface LegalPage {
  readonly title: string;
  readonly description: string;
  readonly intro: readonly string[];
  readonly sections: readonly LegalSection[];
}
export interface LegalCopy {
  readonly updatedLabel: string;
  readonly updated: string;
  readonly back: string;
  readonly otherPages: string;
  readonly linkNames: Record<LegalId, string>;
  readonly pages: Record<LegalId, LegalPage>;
}

const UPDATED_ISO = '2026-12-20';
export const LEGAL_UPDATED_ISO = UPDATED_ISO;

const en: LegalCopy = {
  updatedLabel: 'Last updated',
  updated: '20 December 2026',
  back: 'Back to the home page',
  otherPages: 'Other legal pages',
  linkNames: {
    terms: 'Terms of service',
    privacy: 'Privacy policy',
    'delete-account': 'Delete an account',
    security: 'Security',
  },
  pages: {
    terms: {
      title: 'Terms of service',
      description:
        'The terms that apply when a business signs up for EINORT ERP: trial, plans, payment, suspension, data and responsibilities.',
      intro: [
        'EINORT ERP is an online management software for shops and small businesses: point of sale, stock, customers and credit, expenses, money accounts, reports and staff roles. It is provided by EINORT SOLUTIONS, based in Cameroon ("EINORT", "we").',
        'These terms form the agreement between EINORT and the business that creates an EINORT ERP account (the "client"). The person who signs up confirms that they are an adult and that they may commit the business. Using the service means accepting these terms.',
      ],
      sections: [
        {
          h: '1. The service',
          p: [
            'Each business has its own space, reached at its own address. Its data is kept apart from other businesses by the database itself (see [[page:security]]).',
            'The features available depend on the plan chosen. We improve the service over time; we may change or remove a feature, and we tell clients in advance when a change reduces what their plan includes.',
          ],
        },
        {
          h: '2. Creating an account',
          list: [
            'The owner signs up with the business name, an email address that they confirm with a code, and a password.',
            'The information given must be true and kept up to date, in particular the email address, which is used for codes and notices.',
            'The owner is responsible for the people they add as staff, for the roles and permissions they give them, and for keeping passwords and PIN codes secret.',
            'Tell us at once at [[email]] if you think someone else has used your account.',
          ],
        },
        {
          h: '3. Free trial',
          p: [
            'A new business gets a 7-day free trial of the chosen plan, without payment details. If no plan is paid when the trial ends, 3 more days of grace are given; after that the account becomes read-only, as described in section 6.',
          ],
        },
        {
          h: '4. Plans, prices and invoices',
          list: [
            'Prices are shown in CFA francs (XAF) on the pricing section of this site and in the app. A month is 30 days and a year is 365 days.',
            'EINORT issues an invoice for each period. It is paid by the payment methods written on the invoice; we never ask for a card number in the app.',
            'After paying, the owner can send the payment receipt from the Subscription page. The period starts when EINORT has recorded the payment.',
            'Moving to a bigger plan is charged for the days left in the current period. Moving to a smaller plan takes effect at the next period, if the business fits within its limits.',
            'We may change prices. A new price applies from the next period, and we tell clients at least 30 days before.',
            'Amounts paid are not refunded for a period that has started, except where the law requires it or where EINORT has failed to provide the service.',
          ],
        },
        {
          h: '5. Acceptable use',
          p: ['The client agrees not to:'],
          list: [
            'use the service for an activity that is against the law, or to record false sales, receipts or invoices;',
            'try to reach another business’s data, test the security without our written agreement, or overload the service;',
            'copy, resell or rent out the service, or make it available to another business;',
            'upload files that contain viruses or that the client has no right to use.',
          ],
        },
        {
          h: '6. Unpaid periods, suspension and cancellation',
          list: [
            'When a paid period ends without payment, a grace of 1 day is given. The app warns the owner 5 days before a period ends.',
            'After the grace, the account is suspended: everyone can still sign in, read all records and export them, but nothing new can be recorded until payment.',
            'The client may stop at any time by not renewing, or by writing to [[email]]. The data stays readable and exportable until the account is deleted (see [[page:delete-account]]).',
            'EINORT may suspend an account that breaks section 5, after telling the owner, unless the risk to the service or to other clients requires acting at once.',
          ],
        },
        {
          h: '7. The client’s data',
          list: [
            'Everything a business records in EINORT ERP (products, sales, customers, expenses, staff and so on) belongs to that business. EINORT uses it only to provide the service, as set out in the [[page:privacy]].',
            'The owner can export the business’s data at any time from the app, including while the account is suspended.',
            'Sales, payments and stock movements that have been finalized cannot be edited or deleted. A mistake is corrected by a return, a reversal or an adjustment, which keeps the history true.',
            'The client is responsible for the data they enter, including the personal data of their own customers and staff, and for keeping the records that tax and accounting law requires of them.',
          ],
        },
        {
          h: '8. Support',
          p: [
            'Support is given by WhatsApp ([[whatsapp]]), phone ([[phone]]), email ([[email]]) and the Support page in the app. When the owner asks for help, an EINORT staff member may open a read-only view of the business for a stated reason, for at most one hour. It appears in the business’s activity log.',
          ],
        },
        {
          h: '9. Availability',
          p: [
            'We aim to keep the service available at all times, but we do not promise that it will never stop. Maintenance, network failures and the providers we rely on can interrupt it. Sales made at the till while the internet is down are kept on the device and sent when the connection returns.',
          ],
        },
        {
          h: '10. Responsibility',
          p: [
            'The service is provided as it is. EINORT is responsible for the damage it causes by its own fault, within the limits allowed by law. EINORT is not responsible for indirect losses, such as lost profit or lost business, or for losses caused by a misuse of the account, by an internet or power failure on the client’s side, or by a third party.',
            'Except where the law does not allow it, EINORT’s total responsibility under these terms is limited to the amounts the client paid for the service in the 12 months before the event.',
            'EINORT ERP helps with record keeping and taxes shown on receipts, but it does not replace the advice of an accountant. The client remains responsible for their declarations.',
          ],
        },
        {
          h: '11. Intellectual property',
          p: [
            'The software, its design, the EINORT name and logo belong to EINORT SOLUTIONS. The client receives the right to use the service for its own business while the subscription runs. Suggestions sent to us may be used to improve the service.',
          ],
        },
        {
          h: '12. Changes to these terms',
          p: [
            'We may update these terms. The date at the top of this page shows the latest version. For an important change, we tell the owner by email or in the app at least 30 days before it applies. A client who does not accept the change may stop before that date.',
          ],
        },
        {
          h: '13. Applicable law',
          p: [
            'These terms are governed by the law of the Republic of Cameroon. We will first try to settle any disagreement amicably; if that fails, the competent courts of Cameroon will decide.',
          ],
        },
        {
          h: '14. Contact',
          p: ['EINORT SOLUTIONS, email [[email]], phone [[phone]], WhatsApp [[whatsapp]].'],
        },
      ],
    },
    privacy: {
      title: 'Privacy policy',
      description:
        'What personal data EINORT ERP collects, why, who processes it, how long it is kept and how to exercise your rights.',
      intro: [
        'This policy explains which personal data EINORT SOLUTIONS ("EINORT", "we") handles when you visit this site or use EINORT ERP, why, and what rights you have. It follows the personal data protection law of Cameroon.',
        'There are two roles. For the accounts of business owners and their staff, and for our own billing, EINORT decides how data is used. For the records a business keeps in EINORT ERP about its own customers and suppliers, the business decides, and EINORT only processes them on its behalf.',
      ],
      sections: [
        {
          h: '1. What we collect',
          list: [
            'Account: name of the business and of the owner, email address, phone number if given, business address in EINORT ERP, logo, plan.',
            'Staff: name, role, username, the hash of the password or PIN (never the password itself), and the devices allowed to sell offline.',
            'Billing: invoices, payments and the payment receipts the owner sends us. We never collect card numbers.',
            'Support: messages and files exchanged on the Support page, and the reason and time of any support view.',
            'Technical: the address of the device (IP address), browser type, time of sign-in and actions recorded in the activity log, to keep accounts secure.',
            'The business’s records: products, sales, customers, debts, suppliers, expenses and so on. These belong to the business (see section 2).',
          ],
        },
        {
          h: '2. Data the business keeps about others',
          p: [
            'A business may record its customers’ names, phone numbers and debts, or its suppliers’ details. We store and process these only to run the service for that business. We do not read them, except during a support view the owner asked for, or when the law requires it. The business is responsible for having the right to record them and for answering its customers’ requests.',
          ],
        },
        {
          h: '3. Why we use data',
          list: [
            'To create and run the account, sign people in and keep the business’s data apart from others.',
            'To send codes, notices of renewal, invoices and replies to support.',
            'To bill the subscription and keep the accounting records that law requires.',
            'To protect the service: stop attacks, limit repeated sign-in attempts and investigate misuse.',
            'To improve the service, using statistics that do not identify anyone.',
          ],
          p: [
            'We do not sell personal data, we do not show advertising and we do not use advertising trackers.',
          ],
        },
        {
          h: '4. Who processes the data for us',
          p: [
            'We use a small number of providers. Each receives only what it needs to do its job:',
          ],
          list: [
            'Vercel Inc.: hosts the application and the files (logos, product photos, payment receipts, message files). The application runs in Frankfurt, Germany.',
            'Neon Inc.: hosts the PostgreSQL database that holds the accounts and the businesses’ records, with its backups.',
            'Resend: sends emails such as confirmation codes and notices.',
            'The push services of browsers (for example Google, Apple, Mozilla or Microsoft): deliver the alerts on phones and computers of people who turn them on. They receive the alert text and an address for the device.',
          ],
        },
        {
          h: '5. Transfers outside Cameroon',
          p: [
            'These providers store data outside Cameroon, in particular in the European Union and the United States. We choose providers that protect data with encryption and strict access controls, and we transfer only what is needed.',
          ],
        },
        {
          h: '6. Cookies and the device',
          list: [
            'EINORT ERP uses only the cookies it needs to work: one that keeps you signed in and one that protects forms against forged requests. They are not used for tracking.',
            'To sell without internet, the app keeps the catalogue and the sales waiting to be sent in the browser of that device.',
            'This landing site sets no cookies and has no audience tracking.',
          ],
        },
        {
          h: '7. How long we keep data',
          list: [
            'Account and business records: while the account exists, then until it is deleted as described on [[page:delete-account]].',
            'Invoices and payments to EINORT: as long as tax and accounting law requires.',
            'Activity and security logs: as long as needed to protect accounts, then deleted.',
            'Backups: deleted data disappears from backups when they are replaced, within the provider’s restore period.',
          ],
        },
        {
          h: '8. Security',
          p: [
            'We protect data with encryption in transit, passwords hashed with Argon2id, permissions checked on the server and a database that keeps each business’s data apart. Details are on [[page:security]].',
          ],
        },
        {
          h: '9. Your rights',
          p: [
            'You can ask to see the personal data we hold about you, to correct it, to have it deleted, or to object to a use of it. The owner can also export all of the business’s data from the app. Write to [[email]] from the email address of your account; we may ask you to confirm who you are, and we answer within 30 days.',
            'If you are a customer of a business that uses EINORT ERP, please ask that business first: it decides about the data it recorded. We will help it answer.',
            'You may also complain to the authority in charge of personal data protection in Cameroon.',
          ],
        },
        {
          h: '10. Children',
          p: [
            'EINORT ERP is for businesses. Accounts are opened by adults, and we do not knowingly collect data about children for our own purposes.',
          ],
        },
        {
          h: '11. Changes',
          p: [
            'We update this policy when the service changes. The date at the top shows the latest version; we tell owners of important changes by email or in the app.',
          ],
        },
        {
          h: '12. Contact',
          p: ['EINORT SOLUTIONS, email [[email]], phone [[phone]], WhatsApp [[whatsapp]].'],
        },
      ],
    },
    'delete-account': {
      title: 'Delete an account',
      description:
        'How to delete your EINORT ERP business account or a staff account, what is deleted and what is kept.',
      intro: [
        'This page explains how to delete an EINORT ERP account, what is deleted and what must be kept. There are two cases: the account of a whole business, and the account of one staff member.',
      ],
      sections: [
        {
          h: 'Delete the account of a business',
          p: ['Only the owner of the business can ask for it.'],
          list: [
            'First export your data from the app if you want to keep a copy: after deletion it cannot be recovered.',
            'Write to [[email]] from the owner’s email address, or on WhatsApp at [[whatsapp]], giving the business name and its address in EINORT ERP. Say that you want the account deleted.',
            'We check that the request really comes from the owner, for example with a code sent to the account’s email address.',
            'We confirm the request and stop the subscription. Nobody can sign in to the business after that.',
            'The business and its data are deleted within 30 days of the confirmation. Until then, you can change your mind by writing to us.',
          ],
        },
        {
          h: 'What is deleted',
          list: [
            'The business’s space and its address in EINORT ERP.',
            'All its records: products, stock, sales, customers, debts, suppliers, expenses, money accounts and reports.',
            'The owner’s and staff accounts, their passwords and PIN codes, devices and sessions.',
            'Logos, product photos, payment receipts and message files.',
            'Copies in backups disappear when the backups are replaced, within the provider’s restore period.',
          ],
        },
        {
          h: 'What is kept',
          list: [
            'Invoices that EINORT issued to the business and the payments received, for as long as tax and accounting law requires.',
            'A record that the account was deleted, when and at whose request.',
          ],
        },
        {
          h: 'Delete the account of a staff member',
          list: [
            'A cashier, accountant or manager should ask the owner of the business. The owner deactivates the account in the app, under Staff & users.',
            'The person can no longer sign in, and their devices lose access.',
            'Sales, payments and stock movements they recorded stay in the business’s history with their name, because finalized records cannot be changed. The business decides about that history; to have it deleted, the whole business account must be deleted.',
          ],
        },
        {
          h: 'Questions',
          p: ['Write to [[email]] or on WhatsApp at [[whatsapp]].'],
        },
      ],
    },
    security: {
      title: 'Security',
      description:
        'How EINORT ERP protects businesses’ data: separation between businesses, sign-in, permissions, encryption, audit and how to report a weakness.',
      intro: [
        'A business’s sales, stock and customers are sensitive. This page describes the measures built into EINORT ERP to protect them, and how to tell us about a weakness.',
      ],
      sections: [
        {
          h: 'Each business is kept apart',
          p: [
            'Every business record carries the identity of its business, and the PostgreSQL database itself refuses to show or change a record of another business (row-level security). The application signs in to the database with an account that cannot bypass this rule.',
          ],
        },
        {
          h: 'Signing in',
          list: [
            'Passwords and PIN codes are stored as Argon2id hashes, never in plain text.',
            'The owner’s email address is confirmed with a code.',
            'Repeated wrong attempts are slowed down and then blocked for a while.',
            'The session is kept in a cookie that page scripts cannot read, sent only over HTTPS, with a separate token against forged requests.',
            'The owner can revoke a device’s right to sell offline at any time.',
          ],
        },
        {
          h: 'Permissions checked by the server',
          p: [
            'Each action needs a specific permission (for example "give a discount" or "see reports"), checked by the server on every request. Hiding a button is never the only protection. The owner decides which role has which permission.',
          ],
        },
        {
          h: 'Records that cannot be falsified',
          p: [
            'A finalized sale, payment or stock movement cannot be edited or deleted; it is corrected by a return, a reversal or an adjustment. A sale sent twice, for example after a network failure, is recorded only once. Sensitive actions, such as a price change, a refund or a new permission, are written in the activity log with who did them and when.',
          ],
        },
        {
          h: 'Protection against common attacks',
          list: [
            'Database queries are built with parameters, never by pasting text, which prevents SQL injection.',
            'Everything entered is checked on the server, and the pages escape what they display, which prevents cross-site scripting.',
            'Uploaded files are limited in size and type, checked, and images are re-encoded before being stored.',
            'Strict browser rules (content security policy, HSTS, no framing) are sent with every page.',
            'The number of requests is limited to resist abuse.',
          ],
        },
        {
          h: 'Encryption and hosting',
          p: [
            'All traffic uses HTTPS. The data is stored with providers that encrypt it at rest and back it up, listed in the [[page:privacy]]. Secret keys stay on the servers, never in the app or in the code.',
          ],
        },
        {
          h: 'EINORT staff access',
          p: [
            'EINORT staff use a separate admin panel, protected by a password and a second factor (a code from an authenticator app). They cannot change a business’s records. When an owner asks for help, a staff member may open a read-only view of that business, for a stated reason and at most one hour; it is recorded in the business’s activity log.',
          ],
        },
        {
          h: 'How we build and check',
          p: [
            'Every change is tested automatically before release, including tests that try to read another business’s data. We review the code for security, keep dependencies up to date and fix known weaknesses quickly.',
          ],
        },
        {
          h: 'Report a weakness',
          p: [
            'If you find a security problem, write to [[email]] with the details and the steps to reproduce it. Please do not access other people’s data and do not make the problem public before it is fixed. We reply quickly, keep you informed and tell affected clients when necessary.',
          ],
        },
      ],
    },
  },
};

const fr: LegalCopy = {
  updatedLabel: 'Dernière mise à jour',
  updated: '20 décembre 2026',
  back: "Retour à l'accueil",
  otherPages: 'Autres pages légales',
  linkNames: {
    terms: "Conditions d'utilisation",
    privacy: 'Politique de confidentialité',
    'delete-account': 'Supprimer un compte',
    security: 'Sécurité',
  },
  pages: {
    terms: {
      title: "Conditions générales d'utilisation",
      description:
        "Les conditions qui s'appliquent quand une entreprise s'inscrit à EINORT ERP : essai, formules, paiement, suspension, données et responsabilités.",
      intro: [
        "EINORT ERP est un logiciel de gestion en ligne pour les boutiques et les petites entreprises : caisse, stock, clients et crédit, dépenses, comptes d'argent, rapports et rôles du personnel. Il est fourni par EINORT SOLUTIONS, établie au Cameroun (« EINORT », « nous »).",
        "Ces conditions forment l'accord entre EINORT et l'entreprise qui crée un compte EINORT ERP (le « client »). La personne qui s'inscrit confirme qu'elle est majeure et qu'elle peut engager l'entreprise. Utiliser le service vaut acceptation de ces conditions.",
      ],
      sections: [
        {
          h: '1. Le service',
          p: [
            'Chaque entreprise a son propre espace, à sa propre adresse. Ses données sont séparées de celles des autres entreprises par la base de données elle-même (voir [[page:security]]).',
            "Les fonctions disponibles dépendent de la formule choisie. Nous améliorons le service au fil du temps ; nous pouvons modifier ou retirer une fonction, et nous prévenons les clients à l'avance quand un changement réduit ce que comprend leur formule.",
          ],
        },
        {
          h: '2. Création du compte',
          list: [
            "Le propriétaire s'inscrit avec le nom de l'entreprise, une adresse e-mail qu'il confirme avec un code, et un mot de passe.",
            "Les informations données doivent être exactes et tenues à jour, en particulier l'adresse e-mail, qui sert aux codes et aux avis.",
            'Le propriétaire est responsable des personnes qu’il ajoute au personnel, des rôles et permissions qu’il leur donne, et du secret des mots de passe et codes PIN.',
            "Prévenez-nous tout de suite à [[email]] si vous pensez qu'une autre personne a utilisé votre compte.",
          ],
        },
        {
          h: '3. Essai gratuit',
          p: [
            "Une nouvelle entreprise bénéficie de 7 jours d'essai gratuit de la formule choisie, sans moyen de paiement. Si aucune formule n'est payée à la fin de l'essai, 3 jours de grâce sont accordés ; ensuite le compte passe en lecture seule, comme décrit à l'article 6.",
          ],
        },
        {
          h: '4. Formules, prix et factures',
          list: [
            "Les prix sont affichés en francs CFA (XAF) dans la section Tarifs de ce site et dans l'application. Un mois compte 30 jours et une année 365 jours.",
            "EINORT émet une facture pour chaque période. Elle se paie par les moyens de paiement indiqués sur la facture ; nous ne demandons jamais de numéro de carte dans l'application.",
            'Après le paiement, le propriétaire peut envoyer le reçu depuis la page Abonnement. La période commence quand EINORT a enregistré le paiement.',
            "Passer à une formule supérieure est facturé pour les jours restants de la période en cours. Passer à une formule inférieure prend effet à la période suivante, si l'entreprise respecte ses limites.",
            'Nous pouvons modifier les prix. Un nouveau prix s’applique à partir de la période suivante, et nous prévenons les clients au moins 30 jours avant.',
            "Les sommes payées ne sont pas remboursées pour une période commencée, sauf si la loi l'exige ou si EINORT n'a pas fourni le service.",
          ],
        },
        {
          h: '5. Usage autorisé',
          p: ["Le client s'engage à ne pas :"],
          list: [
            'utiliser le service pour une activité contraire à la loi, ou pour enregistrer de fausses ventes, de faux reçus ou de fausses factures ;',
            "chercher à atteindre les données d'une autre entreprise, tester la sécurité sans notre accord écrit, ou surcharger le service ;",
            "copier, revendre ou louer le service, ou le mettre à la disposition d'une autre entreprise ;",
            "envoyer des fichiers contenant des virus ou que le client n'a pas le droit d'utiliser.",
          ],
        },
        {
          h: '6. Impayés, suspension et résiliation',
          list: [
            "Quand une période payée se termine sans paiement, une grâce d'un jour est accordée. L'application prévient le propriétaire 5 jours avant la fin d'une période.",
            'Après la grâce, le compte est suspendu : chacun peut encore se connecter, consulter et exporter tous les enregistrements, mais rien de nouveau ne peut être enregistré avant le paiement.',
            "Le client peut arrêter à tout moment en ne renouvelant pas, ou en écrivant à [[email]]. Les données restent consultables et exportables jusqu'à la suppression du compte (voir [[page:delete-account]]).",
            "EINORT peut suspendre un compte qui enfreint l'article 5, après en avoir informé le propriétaire, sauf si le risque pour le service ou pour les autres clients impose d'agir immédiatement.",
          ],
        },
        {
          h: '7. Les données du client',
          list: [
            "Tout ce qu'une entreprise enregistre dans EINORT ERP (produits, ventes, clients, dépenses, personnel, etc.) appartient à cette entreprise. EINORT ne l'utilise que pour fournir le service, comme le prévoit la [[page:privacy]].",
            "Le propriétaire peut exporter les données de l'entreprise à tout moment depuis l'application, y compris quand le compte est suspendu.",
            "Les ventes, paiements et mouvements de stock validés ne peuvent être ni modifiés ni supprimés. Une erreur se corrige par un retour, une annulation ou un ajustement, ce qui garde l'historique fidèle.",
            "Le client est responsable des données qu'il saisit, y compris des données personnelles de ses propres clients et de son personnel, et de la conservation des documents que la loi fiscale et comptable lui impose.",
          ],
        },
        {
          h: '8. Assistance',
          p: [
            "L'assistance se fait par WhatsApp ([[whatsapp]]), téléphone ([[phone]]), e-mail ([[email]]) et la page Support de l'application. Quand le propriétaire demande de l'aide, un membre d'EINORT peut ouvrir une vue en lecture seule de l'entreprise, pour un motif indiqué et pendant une heure au plus. Elle apparaît dans le journal d'activité de l'entreprise.",
          ],
        },
        {
          h: '9. Disponibilité',
          p: [
            "Nous faisons en sorte que le service soit disponible en permanence, mais nous ne garantissons pas qu'il ne s'arrêtera jamais. La maintenance, les pannes de réseau et les prestataires dont nous dépendons peuvent l'interrompre. Les ventes faites à la caisse pendant une coupure d'internet sont gardées sur l'appareil et envoyées au retour de la connexion.",
          ],
        },
        {
          h: '10. Responsabilité',
          p: [
            "Le service est fourni en l'état. EINORT répond des dommages causés par sa propre faute, dans les limites permises par la loi. EINORT ne répond pas des pertes indirectes, comme un manque à gagner ou une perte de clientèle, ni des pertes dues à un mauvais usage du compte, à une panne d'internet ou de courant chez le client, ou à un tiers.",
            "Sauf si la loi ne le permet pas, la responsabilité totale d'EINORT au titre de ces conditions est limitée aux sommes payées par le client pour le service au cours des 12 mois précédant l'événement.",
            "EINORT ERP aide à tenir les comptes et à afficher les taxes sur les reçus, mais ne remplace pas les conseils d'un comptable. Le client reste responsable de ses déclarations.",
          ],
        },
        {
          h: '11. Propriété intellectuelle',
          p: [
            "Le logiciel, sa présentation, le nom et le logo EINORT appartiennent à EINORT SOLUTIONS. Le client reçoit le droit d'utiliser le service pour sa propre entreprise pendant la durée de l'abonnement. Les suggestions qui nous sont envoyées peuvent servir à améliorer le service.",
          ],
        },
        {
          h: '12. Modification des conditions',
          p: [
            "Nous pouvons mettre à jour ces conditions. La date en haut de cette page indique la dernière version. Pour un changement important, nous prévenons le propriétaire par e-mail ou dans l'application au moins 30 jours avant son entrée en vigueur. Un client qui n'accepte pas le changement peut arrêter avant cette date.",
          ],
        },
        {
          h: '13. Droit applicable',
          p: [
            "Ces conditions sont régies par le droit de la République du Cameroun. Nous chercherons d'abord à régler tout désaccord à l'amiable ; à défaut, les tribunaux compétents du Cameroun trancheront.",
          ],
        },
        {
          h: '14. Contact',
          p: ['EINORT SOLUTIONS, e-mail [[email]], téléphone [[phone]], WhatsApp [[whatsapp]].'],
        },
      ],
    },
    privacy: {
      title: 'Politique de confidentialité',
      description:
        "Les données personnelles qu'EINORT ERP collecte, pourquoi, qui les traite, combien de temps elles sont gardées et comment exercer vos droits.",
      intro: [
        'Cette politique explique quelles données personnelles EINORT SOLUTIONS (« EINORT », « nous ») traite quand vous visitez ce site ou utilisez EINORT ERP, pourquoi, et quels sont vos droits. Elle suit la loi camerounaise sur la protection des données à caractère personnel.',
        "Il y a deux rôles. Pour les comptes des propriétaires et de leur personnel, et pour notre propre facturation, EINORT décide de l'usage des données. Pour les enregistrements qu'une entreprise tient dans EINORT ERP sur ses propres clients et fournisseurs, c'est l'entreprise qui décide ; EINORT les traite seulement pour son compte.",
      ],
      sections: [
        {
          h: '1. Ce que nous collectons',
          list: [
            "Compte : nom de l'entreprise et du propriétaire, adresse e-mail, numéro de téléphone s'il est donné, adresse de l'entreprise dans EINORT ERP, logo, formule.",
            "Personnel : nom, rôle, identifiant, l'empreinte du mot de passe ou du code PIN (jamais le mot de passe lui-même), et les appareils autorisés à vendre hors ligne.",
            'Facturation : factures, paiements et reçus de paiement que le propriétaire nous envoie. Nous ne collectons jamais de numéro de carte.',
            "Assistance : messages et fichiers échangés sur la page Support, ainsi que le motif et l'heure de chaque vue d'assistance.",
            "Technique : l'adresse de l'appareil (adresse IP), le type de navigateur, l'heure de connexion et les actions inscrites au journal d'activité, pour protéger les comptes.",
            "Les enregistrements de l'entreprise : produits, ventes, clients, dettes, fournisseurs, dépenses, etc. Ils appartiennent à l'entreprise (voir l'article 2).",
          ],
        },
        {
          h: "2. Les données que l'entreprise tient sur d'autres personnes",
          p: [
            "Une entreprise peut enregistrer le nom, le téléphone et les dettes de ses clients, ou les coordonnées de ses fournisseurs. Nous les conservons et les traitons uniquement pour faire fonctionner le service de cette entreprise. Nous ne les consultons pas, sauf pendant une vue d'assistance demandée par le propriétaire, ou si la loi l'exige. L'entreprise est responsable d'avoir le droit de les enregistrer et de répondre aux demandes de ses clients.",
          ],
        },
        {
          h: '3. Pourquoi nous utilisons ces données',
          list: [
            "Créer et faire fonctionner le compte, connecter les utilisateurs et séparer les données de l'entreprise de celles des autres.",
            "Envoyer les codes, les avis de renouvellement, les factures et les réponses de l'assistance.",
            "Facturer l'abonnement et tenir les documents comptables que la loi impose.",
            'Protéger le service : arrêter les attaques, limiter les tentatives de connexion répétées et enquêter sur les abus.',
            "Améliorer le service, à partir de statistiques qui n'identifient personne.",
          ],
          p: [
            "Nous ne vendons pas de données personnelles, nous n'affichons pas de publicité et nous n'utilisons pas de traceurs publicitaires.",
          ],
        },
        {
          h: '4. Qui traite les données pour nous',
          p: [
            'Nous faisons appel à un petit nombre de prestataires. Chacun ne reçoit que ce dont il a besoin pour sa tâche :',
          ],
          list: [
            "Vercel Inc. : héberge l'application et les fichiers (logos, photos de produits, reçus de paiement, fichiers des messages). L'application fonctionne à Francfort, en Allemagne.",
            'Neon Inc. : héberge la base de données PostgreSQL qui contient les comptes et les enregistrements des entreprises, avec ses sauvegardes.',
            'Resend : envoie les e-mails, comme les codes de confirmation et les avis.',
            "Les services de notification des navigateurs (par exemple Google, Apple, Mozilla ou Microsoft) : remettent les alertes sur les téléphones et ordinateurs des personnes qui les activent. Ils reçoivent le texte de l'alerte et une adresse de l'appareil.",
          ],
        },
        {
          h: '5. Transferts hors du Cameroun',
          p: [
            "Ces prestataires conservent des données hors du Cameroun, notamment dans l'Union européenne et aux États-Unis. Nous choisissons des prestataires qui protègent les données par le chiffrement et des contrôles d'accès stricts, et nous ne transférons que le nécessaire.",
          ],
        },
        {
          h: '6. Cookies et appareil',
          list: [
            "EINORT ERP n'utilise que les cookies nécessaires à son fonctionnement : l'un garde la session ouverte, l'autre protège les formulaires contre les requêtes falsifiées. Ils ne servent pas au suivi.",
            "Pour vendre sans internet, l'application garde le catalogue et les ventes en attente d'envoi dans le navigateur de l'appareil.",
            "Ce site de présentation ne dépose aucun cookie et ne mesure pas l'audience.",
          ],
        },
        {
          h: '7. Durée de conservation',
          list: [
            "Compte et enregistrements de l'entreprise : tant que le compte existe, puis jusqu'à sa suppression comme décrit sur [[page:delete-account]].",
            "Factures et paiements à EINORT : aussi longtemps que la loi fiscale et comptable l'exige.",
            "Journaux d'activité et de sécurité : le temps nécessaire à la protection des comptes, puis supprimés.",
            'Sauvegardes : les données supprimées disparaissent des sauvegardes quand elles sont remplacées, dans le délai de restauration du prestataire.',
          ],
        },
        {
          h: '8. Sécurité',
          p: [
            'Nous protégeons les données par le chiffrement en transit, des mots de passe hachés avec Argon2id, des permissions vérifiées par le serveur et une base de données qui sépare les données de chaque entreprise. Les détails figurent sur [[page:security]].',
          ],
        },
        {
          h: '9. Vos droits',
          p: [
            "Vous pouvez demander à consulter les données personnelles que nous détenons sur vous, à les corriger, à les faire supprimer, ou vous opposer à un usage. Le propriétaire peut aussi exporter toutes les données de l'entreprise depuis l'application. Écrivez à [[email]] depuis l'adresse e-mail de votre compte ; nous pouvons vous demander de confirmer votre identité, et nous répondons sous 30 jours.",
            "Si vous êtes client d'une entreprise qui utilise EINORT ERP, adressez-vous d'abord à cette entreprise : c'est elle qui décide des données qu'elle a enregistrées. Nous l'aiderons à vous répondre.",
            "Vous pouvez aussi saisir l'autorité chargée de la protection des données personnelles au Cameroun.",
          ],
        },
        {
          h: '10. Enfants',
          p: [
            "EINORT ERP s'adresse aux entreprises. Les comptes sont ouverts par des adultes, et nous ne collectons pas sciemment de données sur des enfants pour nos propres besoins.",
          ],
        },
        {
          h: '11. Modifications',
          p: [
            "Nous mettons à jour cette politique quand le service change. La date en haut indique la dernière version ; nous informons les propriétaires des changements importants par e-mail ou dans l'application.",
          ],
        },
        {
          h: '12. Contact',
          p: ['EINORT SOLUTIONS, e-mail [[email]], téléphone [[phone]], WhatsApp [[whatsapp]].'],
        },
      ],
    },
    'delete-account': {
      title: 'Supprimer un compte',
      description:
        "Comment supprimer le compte EINORT ERP de votre entreprise ou le compte d'un membre du personnel, ce qui est supprimé et ce qui est conservé.",
      intro: [
        "Cette page explique comment supprimer un compte EINORT ERP, ce qui est supprimé et ce qui doit être conservé. Il y a deux cas : le compte d'une entreprise entière, et le compte d'un membre du personnel.",
      ],
      sections: [
        {
          h: "Supprimer le compte d'une entreprise",
          p: ["Seul le propriétaire de l'entreprise peut le demander."],
          list: [
            "Exportez d'abord vos données depuis l'application si vous voulez en garder une copie : après la suppression, elles ne peuvent plus être récupérées.",
            "Écrivez à [[email]] depuis l'adresse e-mail du propriétaire, ou sur WhatsApp au [[whatsapp]], en indiquant le nom de l'entreprise et son adresse dans EINORT ERP. Précisez que vous voulez supprimer le compte.",
            "Nous vérifions que la demande vient bien du propriétaire, par exemple avec un code envoyé à l'adresse e-mail du compte.",
            "Nous confirmons la demande et arrêtons l'abonnement. Plus personne ne peut se connecter à l'entreprise ensuite.",
            "L'entreprise et ses données sont supprimées dans les 30 jours suivant la confirmation. D'ici là, vous pouvez changer d'avis en nous écrivant.",
          ],
        },
        {
          h: 'Ce qui est supprimé',
          list: [
            "L'espace de l'entreprise et son adresse dans EINORT ERP.",
            "Tous ses enregistrements : produits, stock, ventes, clients, dettes, fournisseurs, dépenses, comptes d'argent et rapports.",
            'Les comptes du propriétaire et du personnel, leurs mots de passe et codes PIN, appareils et sessions.',
            'Les logos, photos de produits, reçus de paiement et fichiers des messages.',
            'Les copies dans les sauvegardes disparaissent quand les sauvegardes sont remplacées, dans le délai de restauration du prestataire.',
          ],
        },
        {
          h: 'Ce qui est conservé',
          list: [
            "Les factures émises par EINORT à l'entreprise et les paiements reçus, aussi longtemps que la loi fiscale et comptable l'exige.",
            'Une trace de la suppression du compte : quand, et à la demande de qui.',
          ],
        },
        {
          h: "Supprimer le compte d'un membre du personnel",
          list: [
            "Un caissier, comptable ou gérant doit s'adresser au propriétaire de l'entreprise. Le propriétaire désactive le compte dans l'application, rubrique Personnel et utilisateurs.",
            "La personne ne peut plus se connecter, et ses appareils perdent l'accès.",
            "Les ventes, paiements et mouvements de stock qu'elle a enregistrés restent dans l'historique de l'entreprise avec son nom, car les enregistrements validés ne peuvent pas être modifiés. C'est l'entreprise qui décide de cet historique ; pour le faire supprimer, il faut supprimer le compte de toute l'entreprise.",
          ],
        },
        {
          h: 'Des questions',
          p: ['Écrivez à [[email]] ou sur WhatsApp au [[whatsapp]].'],
        },
      ],
    },
    security: {
      title: 'Sécurité',
      description:
        "Comment EINORT ERP protège les données des entreprises : séparation entre entreprises, connexion, permissions, chiffrement, journal et signalement d'une faille.",
      intro: [
        "Les ventes, le stock et les clients d'une entreprise sont des informations sensibles. Cette page décrit les mesures intégrées à EINORT ERP pour les protéger, et comment nous signaler une faille.",
      ],
      sections: [
        {
          h: 'Chaque entreprise est séparée des autres',
          p: [
            "Chaque enregistrement porte l'identité de son entreprise, et la base de données PostgreSQL elle-même refuse d'afficher ou de modifier un enregistrement d'une autre entreprise (sécurité au niveau des lignes). L'application se connecte à la base avec un compte qui ne peut pas contourner cette règle.",
          ],
        },
        {
          h: 'La connexion',
          list: [
            'Les mots de passe et codes PIN sont conservés sous forme d’empreintes Argon2id, jamais en clair.',
            "L'adresse e-mail du propriétaire est confirmée par un code.",
            'Les essais répétés avec un mauvais mot de passe sont ralentis, puis bloqués pendant un moment.',
            'La session est gardée dans un cookie que les scripts de la page ne peuvent pas lire, envoyé uniquement en HTTPS, avec un jeton séparé contre les requêtes falsifiées.',
            "Le propriétaire peut retirer à tout moment le droit d'un appareil à vendre hors ligne.",
          ],
        },
        {
          h: 'Des permissions vérifiées par le serveur',
          p: [
            "Chaque action exige une permission précise (par exemple « accorder une remise » ou « voir les rapports »), vérifiée par le serveur à chaque requête. Masquer un bouton n'est jamais la seule protection. Le propriétaire décide quel rôle a quelle permission.",
          ],
        },
        {
          h: 'Des enregistrements infalsifiables',
          p: [
            "Une vente, un paiement ou un mouvement de stock validé ne peut être ni modifié ni supprimé ; il se corrige par un retour, une annulation ou un ajustement. Une vente envoyée deux fois, par exemple après une coupure de réseau, n'est enregistrée qu'une fois. Les actions sensibles, comme un changement de prix, un remboursement ou une nouvelle permission, sont inscrites au journal d'activité avec leur auteur et leur date.",
          ],
        },
        {
          h: 'Protection contre les attaques courantes',
          list: [
            "Les requêtes à la base de données sont construites avec des paramètres, jamais en collant du texte, ce qui empêche l'injection SQL.",
            "Toutes les saisies sont vérifiées par le serveur, et les pages échappent ce qu'elles affichent, ce qui empêche l'injection de scripts (XSS).",
            'Les fichiers envoyés sont limités en taille et en type, vérifiés, et les images sont réencodées avant d’être conservées.',
            "Des règles strictes pour le navigateur (politique de sécurité du contenu, HSTS, interdiction d'intégration) accompagnent chaque page.",
            'Le nombre de requêtes est limité pour résister aux abus.',
          ],
        },
        {
          h: 'Chiffrement et hébergement',
          p: [
            "Tous les échanges passent par HTTPS. Les données sont conservées chez des prestataires qui les chiffrent au repos et les sauvegardent, listés dans la [[page:privacy]]. Les clés secrètes restent sur les serveurs, jamais dans l'application ni dans le code.",
          ],
        },
        {
          h: "L'accès du personnel d'EINORT",
          p: [
            "Le personnel d'EINORT utilise un panneau d'administration séparé, protégé par un mot de passe et un second facteur (un code d'une application d'authentification). Il ne peut pas modifier les enregistrements d'une entreprise. Quand un propriétaire demande de l'aide, un membre du personnel peut ouvrir une vue en lecture seule de cette entreprise, pour un motif indiqué et pendant une heure au plus ; elle est inscrite au journal d'activité de l'entreprise.",
          ],
        },
        {
          h: 'Comment nous développons et vérifions',
          p: [
            "Chaque modification est testée automatiquement avant sa mise en ligne, y compris par des tests qui tentent de lire les données d'une autre entreprise. Nous relisons le code sous l'angle de la sécurité, tenons les dépendances à jour et corrigeons rapidement les failles connues.",
          ],
        },
        {
          h: 'Signaler une faille',
          p: [
            "Si vous trouvez un problème de sécurité, écrivez à [[email]] avec les détails et les étapes pour le reproduire. Merci de ne pas accéder aux données d'autrui et de ne pas rendre le problème public avant sa correction. Nous répondons rapidement, vous tenons informé et prévenons les clients concernés si nécessaire.",
          ],
        },
      ],
    },
  },
};

export const LEGAL: Record<Lang, LegalCopy> = { en, fr };
