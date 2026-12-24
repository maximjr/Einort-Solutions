import type { TopicId, TopicPage } from './topics.ts';

export const TOPICS_FR: Partial<Record<TopicId, TopicPage>> = {
  pos: {
    slug: 'logiciel-de-caisse',
    link: 'Logiciel de caisse',
    title: 'Logiciel de caisse au Cameroun, même hors ligne | EINORT',
    description:
      'Logiciel de caisse pour les commerces au Cameroun : vendez sans internet, imprimez les reçus et clôturez la caisse chaque soir.',
    h1: 'Logiciel de caisse au Cameroun, même sans internet',
    lead: "EINORT ERP transforme un ordinateur, une tablette ou un téléphone en point de vente. Le caissier vend, le reçu s'imprime, le stock baisse, et le propriétaire voit les ventes du jour.",
    sections: [
      {
        h: 'Une caisse qui continue quand le réseau coupe',
        p: [
          "Dans beaucoup de boutiques, internet coupe en pleine journée, et une caisse uniquement en ligne s'arrête avec lui. Avec EINORT ERP, sur un appareil de caisse enregistré, le caissier continue de vendre et d'imprimer les reçus sans connexion.",
          "Les ventes attendent sur l'appareil. Au retour du réseau, chacune est envoyée une seule fois, sans doublon, et le stock est mis à jour. Le gérant voit les ventes qui demandent une vérification.",
        ],
      },
      {
        h: 'Ce que fait le caissier au point de vente',
        list: [
          'Trouver un article par son nom ou son code, ou scanner son code-barres avec un lecteur.',
          'Encaisser en espèces, par Mobile Money ou par un autre moyen que vous avez configuré, ou en combinant plusieurs moyens.',
          'Vendre à crédit à un client qui a un plafond.',
          'Imprimer le reçu sur une imprimante de 58 ou 80 mm, ou le donner en PDF.',
          "Enregistrer les retours et les remboursements sur la vente d'origine.",
          'Demander au gérant de valider une remise au-dessus de sa limite.',
        ],
      },
      {
        h: 'Remplacer la caisse enregistreuse',
        p: [
          "Une caisse enregistreuse additionne des montants. Elle ne sait pas quel article est sorti, ni ce qu'il reste en rayon. Un logiciel de caisse enregistreuse garde le détail de chaque vente : l'article, la quantité, la remise, le moyen de paiement et le caissier.",
          "Il n'y a pas de matériel spécial à acheter chez nous. L'application de caisse s'ouvre dans le navigateur de l'ordinateur, de la tablette ou du téléphone que vous avez déjà. Vous cherchez une caisse enregistreuse au Cameroun ? Commencez par essayer avec votre propre appareil.",
        ],
      },
      {
        h: "Clôturer la caisse et trouver l'écart",
        p: [
          "Chaque soir, une seule question compte : le compte est-il bon ? EINORT ERP compare l'argent compté avec les ventes, les remboursements et les sorties, puis affiche l'écart sur le rapport Z.",
        ],
        steps: [
          "Ouvrir la caisse avec l'argent présent dans le tiroir.",
          'Vendre pendant la journée, en ligne ou hors ligne.',
          "Compter l'argent et fermer la session.",
          "Le gérant vérifie le rapport Z et l'écart éventuel.",
        ],
      },
      {
        h: 'La gestion des ventes pour le propriétaire',
        p: [
          'Un logiciel point de vente sert aussi à décider. Suivez les ventes, les marges, les remises, les retours et le crédit par période et par boutique, puis exportez-les en CSV ou en PDF. Comme le stock, les clients et les dépenses sont dans le même logiciel de vente, personne ne ressaisit les ventes du jour.',
        ],
      },
    ],
    faq: [
      {
        q: 'De quel matériel ai-je besoin ?',
        a: "D'un ordinateur, d'une tablette ou d'un téléphone avec un navigateur récent. Une imprimante de reçus (58 ou 80 mm) et un lecteur de codes-barres sont utiles, pas obligatoires.",
      },
      {
        q: 'Ce logiciel de caisse fonctionne-t-il sans internet au Cameroun ?',
        a: 'Oui, sur un appareil de caisse enregistré, après une première connexion en ligne. Il fonctionne hors ligne pendant la durée fixée dans vos réglages.',
      },
      {
        q: 'Chaque caissier a-t-il son propre accès ?',
        a: "Oui. Chacun a son identifiant, et le propriétaire choisit ce que chaque rôle peut faire et la remise qu'il peut accorder.",
      },
      {
        q: 'Puis-je utiliser plusieurs caisses ?',
        a: 'Oui. Chaque caisse a ses propres sessions et ses propres rapports Z, et toutes partagent le stock de la boutique.',
      },
    ],
  },
  stock: {
    slug: 'logiciel-gestion-de-stock',
    link: 'Logiciel de gestion de stock',
    title: 'Logiciel de gestion de stock au Cameroun | EINORT ERP',
    description:
      'Logiciel de gestion de stock pour les commerces au Cameroun : réceptions, inventaires, alertes de stock bas et valeur du stock.',
    h1: 'Logiciel de gestion de stock au Cameroun, article par article',
    lead: 'Sachez ce que vous avez, où cela se trouve et combien cela vaut. EINORT ERP met le stock à jour à chaque vente, réception, retour et inventaire.',
    sections: [
      {
        h: 'Pourquoi le cahier ne suffit plus',
        p: [
          "Un cahier montre ce que vous avez écrit, pas ce qu'il y a en rayon. Avec deux vendeurs, il est faux avant midi. Une application de gestion de stock change la quantité au moment même de la vente : le chiffre à l'écran est celui sur lequel vous pouvez compter.",
        ],
      },
      {
        h: 'La fiche de stock se remplit toute seule',
        p: [
          "Sur papier, une fiche de stock note les entrées, les sorties et le reste pour un article. Ici, chaque mouvement est enregistré avec son type, sa date, sa quantité et la personne qui l'a fait. Un carton manquant devient une question à laquelle on peut répondre.",
        ],
        list: [
          'Réceptions des fournisseurs, avec le coût et le numéro du bon de livraison.',
          'Ventes et retours clients, repris de la caisse sans saisie.',
          'Ajustements pour casse, perte ou usage interne, avec leur motif.',
          "Écarts trouvés à l'inventaire.",
          'Quantités par boutique, si vous en avez plusieurs.',
        ],
      },
      {
        h: "Faire l'inventaire sans fermer la boutique",
        p: [
          "L'inventaire de stock compare ce que dit l'écran avec ce qui est en rayon. Dans ce logiciel d'inventaire, celui qui compte ne peut pas valider son propre comptage : cette règle protège l'entreprise autant que le magasinier.",
        ],
        steps: [
          'Ouvrir un inventaire pour la boutique.',
          'Compter les rayons et saisir les quantités.',
          'Vérifier les écarts affichés.',
          'Faire valider par une autre personne : le stock est corrigé.',
        ],
      },
      {
        h: 'Des alertes avant la rupture',
        p: [
          "Donnez à chaque article un seuil de réapprovisionnement. Dès qu'il est atteint, l'article apparaît dans la liste à commander, et une alerte peut arriver sur votre téléphone.",
          "Avec les formules Business et Professional, le module d'achats va plus loin : il propose ce qu'il faut commander, et chez quel fournisseur.",
        ],
      },
      {
        h: 'Combien vaut votre stock ?',
        p: [
          "Le stock, c'est de l'argent posé sur une étagère. EINORT ERP garde la valeur de chaque article au coût moyen pondéré : si vous achetez le même riz à deux prix, le coût est la moyenne selon les quantités. Vous voyez la valeur de tout le stock et la marge sur ce que vous vendez.",
        ],
      },
    ],
    faq: [
      {
        q: "Qu'est-ce que la gestion des stocks ?",
        a: "C'est le suivi de ce qui entre, de ce qui sort et de ce qui reste, pour acheter la bonne quantité au bon moment.",
      },
      {
        q: 'Puis-je importer mes articles existants ?',
        a: "Oui. Les produits et le stock de départ s'importent depuis un fichier CSV, que tout tableur sait enregistrer. Les lignes en erreur sont listées pour que vous les corrigiez.",
      },
      {
        q: 'Le nombre de produits est-il limité ?',
        a: 'Non. Les produits sont illimités dans toutes les formules.',
      },
      {
        q: 'Convient-il à plusieurs boutiques ?',
        a: 'Oui. La formule Business couvre deux boutiques et la formule Professional cinq, chacune avec ses propres quantités.',
      },
    ],
  },
  accounting: {
    slug: 'logiciel-de-comptabilite',
    link: 'Logiciel de comptabilité',
    title: 'Logiciel de comptabilité SYSCOHADA, Cameroun | EINORT',
    description:
      'Logiciel de comptabilité SYSCOHADA au Cameroun : écritures automatiques, grand livre, TVA, rapprochement bancaire, bilan et compte de résultat.',
    h1: 'Logiciel de comptabilité SYSCOHADA pour le Cameroun',
    lead: 'Les ventes, les achats et les dépenses deviennent des écritures au fur et à mesure. Votre comptable contrôle les livres au lieu de les ressaisir.',
    sections: [
      {
        h: "Les écritures se font avec l'activité",
        p: [
          'Dans beaucoup de petites entreprises, la comptabilité arrive après coup : une boîte de reçus part chez le comptable, qui ressaisit tout. Dans EINORT ERP, la vente est faite à la caisse et son écriture est passée dans les livres. Il en va de même pour les factures fournisseurs, les dépenses, les paiements et le stock.',
          "C'est l'avantage sur un logiciel comptable isolé : chaque chiffre vient de l'opération elle-même, et chaque écriture ramène au document qui la justifie.",
        ],
      },
      {
        h: 'Un logiciel de comptabilité OHADA dès le premier jour',
        p: [
          "Un logiciel de comptabilité au Cameroun doit suivre le SYSCOHADA, le référentiel que partagent les États membres de l'OHADA. EINORT ERP s'ouvre avec un plan de comptes SYSCOHADA de départ pour une entreprise commerciale, que votre comptable peut compléter. Le bilan comptable et le compte de résultat sont présentés selon ses classes.",
          "La comptabilité SYSCOHADA reste l'affaire d'un professionnel : l'application demande que le plan de comptes soit vérifié par un comptable avant de se fier aux livres.",
        ],
      },
      {
        h: 'Ce que couvre le module',
        list: [
          'Grand livre, balance et journaux.',
          'Bilan, compte de résultat et tableau des flux de trésorerie.',
          'Factures clients et fournisseurs, avec les dettes et créances par ancienneté.',
          'TVA collectée et déductible, déclarations de TVA et synthèse des taxes.',
          'Budgets par compte et par période, avec validation et écarts.',
          'Devises étrangères, avec taux de change et réévaluation.',
          "Clôture de l'exercice.",
          'Exports en PDF, Excel et CSV.',
        ],
      },
      {
        h: 'Rapprochement bancaire et gestion de trésorerie',
        p: [
          "Importez le relevé de la banque en CSV, puis rapprochez chaque ligne de l'écriture correspondante. Le rapprochement bancaire montre ce que la banque a vu et que vos livres ignorent encore, et l'inverse.",
          "Pour la gestion de trésorerie de tous les jours, chaque compte d'argent a son solde : la caisse, le Mobile Money, la banque. Les virements entre eux sont enregistrés, pas devinés.",
        ],
      },
      {
        h: 'Gestion des immobilisations',
        p: [
          "Un véhicule, un congélateur, un ordinateur : ces biens servent plusieurs années et perdent de la valeur. Enregistrez-les une fois, avec leur durée d'utilisation. Les amortissements sont calculés et passés en comptabilité, jusqu'à la vente ou à la mise au rebut.",
        ],
      },
    ],
    faq: [
      {
        q: "Faut-il connaître la comptabilité pour l'utiliser ?",
        a: "Pas pour vendre, acheter ou noter une dépense : les écritures se font pour vous. Clôturer une période et contrôler les livres restent le travail d'un comptable, qui peut avoir son propre accès.",
      },
      {
        q: 'Ce logiciel remplace-t-il mon comptable ?',
        a: 'Non. Il lui évite la ressaisie et lui donne des chiffres reliés à leurs documents.',
      },
      {
        q: "Mon entreprise n'est pas assujettie à la TVA. Puis-je l'utiliser ?",
        a: "Oui. La TVA est désactivée par défaut et ne s'applique que si vous l'activez.",
      },
      {
        q: "Puis-je commencer en cours d'année ?",
        a: "Oui. Vous choisissez une date de départ, et une écriture d'ouverture reprend le stock, l'argent, les créances et les dettes à cette date. Faites-la vérifier par votre comptable.",
      },
    ],
  },
  purchasing: {
    slug: 'logiciel-gestion-des-achats',
    link: 'Logiciel de gestion des achats',
    title: 'Logiciel de gestion des achats et fournisseurs | EINORT',
    description:
      'Logiciel de gestion des achats au Cameroun : comparez les devis, validez les bons de commande et ne payez que ce qui a été livré.',
    h1: 'Logiciel de gestion des achats, de la demande au paiement',
    lead: "Commandez ce qu'il faut, au prix convenu, et ne payez que ce qui a été livré. EINORT ERP relie chaque achat au stock et aux comptes.",
    sections: [
      {
        h: "Où l'argent se perd dans les achats",
        p: [
          "Les pertes à l'achat sont discrètes : un prix qui monte sans que personne ne le remarque, un carton facturé mais jamais livré, une facture payée deux fois. Un logiciel d'achat les évite en comparant trois documents qui dorment souvent à trois endroits.",
        ],
        table: {
          head: ['Document', "Ce qu'il dit", 'Ce que le système vérifie'],
          rows: [
            [
              'Bon de commande',
              'Ce que vous avez accepté d’acheter, et le prix',
              'Est-il validé ?',
            ],
            ['Réception', 'Ce qui est vraiment arrivé', 'Manque-t-il quelque chose ?'],
            [
              'Facture fournisseur',
              'Ce que le fournisseur vous demande de payer',
              'Correspond-elle aux deux autres ?',
            ],
          ],
        },
      },
      {
        h: 'La gestion des achats, étape par étape',
        steps: [
          "Quelqu'un demande des articles, ou la page de réapprovisionnement les propose d'après les seuils.",
          'Vous demandez un devis à plusieurs fournisseurs et comparez les prix côte à côte.',
          'Le bon de commande est préparé, validé, puis imprimé ou enregistré en PDF pour le fournisseur.',
          'Le magasinier enregistre ce qui est arrivé. Seule la marchandise acceptée entre en stock.',
          'La facture est rapprochée de la commande et de la réception, puis validée par une autre personne.',
          'Vous payez en espèces, par Mobile Money ou par banque, en une ou plusieurs fois.',
        ],
        end: [
          'Chaque étape est facultative là où votre entreprise le permet. Une petite boutique peut commander sans demande préalable.',
        ],
      },
      {
        h: 'La gestion des fournisseurs au même endroit',
        p: [
          'Un bon logiciel de gestion des fournisseurs garde la mémoire des prix. Quand le fournisseur annonce une hausse, vous voyez ce que vous avez payé les fois précédentes.',
        ],
        list: [
          'Coordonnées, conditions de paiement et historique de chaque fournisseur.',
          'Listes de prix par fournisseur, avec les anciens prix.',
          'Ce que vous devez à chacun, et ce qui est en retard.',
          'Marchandises retournées et avoirs attendus.',
        ],
      },
      {
        h: 'La gestion des dépenses, avec un accord avant de payer',
        p: [
          "Le loyer, l'électricité ou le transport ne passent pas par un bon de commande. Un employé enregistre la dépense, une personne autorisée la valide, et elle sort d'un compte connu : caisse, Mobile Money ou banque.",
          "Chaque rôle a aussi une limite d'achat. Au-dessus, la commande attend la validation d'une personne dont la limite est plus haute. Le propriétaire garde la main, même loin de la boutique.",
        ],
      },
    ],
    faq: [
      {
        q: 'Puis-je enregistrer une facture sans bon de commande ?',
        a: 'Oui, par exemple pour un achat fait directement au marché.',
      },
      {
        q: 'Un bon de commande change-t-il mon stock ?',
        a: 'Non. Seule la marchandise reçue et acceptée change le stock.',
      },
      {
        q: 'La gestion des dépenses est-elle dans toutes les formules ?',
        a: "Oui. Les dépenses, les factures et les paiements fournisseurs sont dans toutes les formules. Les demandes, devis, bons de commande et réceptions font partie du module d'achats, avec Business et Professional.",
      },
    ],
  },
  invoicing: {
    slug: 'logiciel-de-facturation',
    link: 'Logiciel de facturation',
    title: 'Logiciel de facturation au Cameroun | EINORT ERP',
    description:
      'Logiciel de facturation au Cameroun : factures clients en PDF, paiements, crédit avec plafond, échéanciers et suivi des impayés.',
    h1: 'Logiciel de facturation au Cameroun, jusqu’au paiement',
    lead: "Préparez la facture, enregistrez chaque paiement et voyez qui vous doit encore. EINORT ERP suit le crédit client de la vente jusqu'au dernier franc.",
    sections: [
      {
        h: 'De la facture au paiement',
        steps: [
          'Choisissez le client et ajoutez les lignes.',
          'Vérifiez le brouillon, puis validez. La facture reçoit son numéro.',
          'Imprimez-la ou envoyez le PDF.',
          'Enregistrez chaque paiement. La facture montre le reste dû.',
        ],
        end: [
          "Une facture validée ne se modifie pas en cachette. Une erreur se corrige par un avoir : vos comptes et ceux du client restent d'accord. C'est la différence entre un logiciel de facturation et un document texte avec un logo.",
        ],
      },
      {
        h: 'Le crédit, avec des limites',
        p: [
          'Le crédit garde les bons clients et coule les boutiques imprudentes. Donnez un plafond à chaque client : la caisse refuse une vente à crédit qui le dépasserait. Pour le reste, il faut de la mémoire, et le logiciel en a.',
        ],
        list: [
          'Un échéancier avec une seule date ou plusieurs parts.',
          'Une liste des paiements à encaisser, avec ceux du jour et ceux en retard.',
          'Des notes de relance : ce que le client a promis, et pour quand.',
          'Des remboursements enregistrés, et déduits de la dette du client.',
          'Une alerte quand un paiement arrive à échéance.',
        ],
      },
      {
        h: 'La gestion de la clientèle sans cahier',
        p: [
          "Chaque client a sa page : coordonnées, achats, plafond, solde et paiements. Les clients que vous avez déjà s'importent depuis un fichier CSV. Un relevé montre au client chaque achat et chaque paiement, ce qui évite les discussions.",
        ],
      },
      {
        h: 'Un logiciel de gestion commerciale complet',
        p: [
          "La gestion commerciale, c'est la chaîne qui va du produit au paiement : prix, stock, vente, facture, encaissement et relance. Quand ces maillons sont dans le même logiciel, une vente à la caisse, une facture à une école et la dette d'un grossiste se lisent au même endroit.",
        ],
      },
    ],
    faq: [
      {
        q: 'Le crédit client est-il dans toutes les formules ?',
        a: 'Oui. Les clients, les ventes à crédit, les plafonds, les échéanciers, les relevés et les remboursements sont dans toutes les formules. Les factures clients et le classement des dettes par ancienneté font partie du module de comptabilité, avec Business et Professional.',
      },
      {
        q: 'Quelle différence entre un reçu et une facture ?',
        a: "Un reçu prouve qu'une vente a été payée. Une facture demande un paiement, en général avant une date, et nomme le client.",
      },
      {
        q: 'Ce logiciel de facturation gère-t-il la TVA au Cameroun ?',
        a: 'Oui, si votre entreprise y est assujettie. La TVA est désactivée par défaut.',
      },
    ],
  },
  shops: {
    slug: 'logiciel-gestion-boutique',
    link: 'Boutique et supermarché',
    title: 'Logiciel de gestion de boutique et supermarché | EINORT',
    description:
      'Logiciel de gestion de boutique, de magasin et de supermarché au Cameroun : caisse, stock, clients, personnel et rapports.',
    h1: 'Logiciel de gestion de boutique, même quand vous êtes absent',
    lead: "Une seule application pour la caisse, les rayons, le personnel et l'argent. Ouvrez-la sur votre téléphone et voyez comment va chaque boutique.",
    sections: [
      {
        h: 'Cinq questions auxquelles un patron doit pouvoir répondre',
        list: [
          'Combien avons-nous vendu aujourd’hui, et avec quelle marge ?',
          "L'argent dans le tiroir est-il celui qui devrait y être ?",
          "Qu'est-ce qui va bientôt manquer ?",
          'Quels clients nous doivent de l’argent ?',
          "Qu'avons-nous dépensé, et qui l'a validé ?",
        ],
        end: [
          'Un logiciel de gestion de magasin sert à y répondre à toute heure, sans appeler personne.',
        ],
      },
      {
        h: 'Selon votre commerce',
        table: {
          head: ['Votre commerce', 'Ce qui aide le plus'],
          rows: [
            [
              'Boutique de quartier, mini-market',
              'Caisse hors ligne, alertes de stock bas, crédit client',
            ],
            [
              'Supermarché',
              'Codes-barres, plusieurs caisses, rapport Z par caissier, inventaires par catégorie',
            ],
            ['Quincaillerie', 'Unités et décimales (mètre, kilogramme), crédit pour les chantiers'],
            ['Vêtements et chaussures', 'Variantes par taille et par couleur, retours'],
            ['Grossiste', 'Plafonds de crédit, échéanciers, bons de commande, plusieurs boutiques'],
          ],
        },
      },
      {
        h: 'Logiciel de gestion de supermarché : plusieurs mains, un seul compte',
        p: [
          'Dans un supermarché, beaucoup de personnes touchent au même stock. Le logiciel doit donc dire qui a fait quoi. Dans EINORT ERP, chacun se connecte avec son accès, voit seulement ce que son rôle demande, et laisse une trace : le journal garde les remises, les retours et les corrections.',
          "Une remise ou un retour au-dessus de la limite du caissier demande l'accord d'un gérant.",
        ],
      },
      {
        h: 'Logiciel de gestion de quincaillerie : au mètre, au kilo, à crédit',
        p: [
          "Une quincaillerie vend une vis comme un rouleau de câble. Chaque article a son unité, avec ou sans décimales, et le stock suit. Les clients de chantier paient souvent plus tard : le plafond et l'échéancier gardent ces ventes sous contrôle.",
        ],
      },
      {
        h: 'Deux boutiques, ou cinq',
        p: [
          "Chaque boutique garde son stock, ses caisses et ses ventes, et le propriétaire les compare. Plus besoin d'attendre l'appel du soir pour savoir ce que l'autre boutique a fait.",
        ],
      },
    ],
    faq: [
      {
        q: 'Combien de temps faut-il pour démarrer ?',
        a: 'Vous ouvrez un compte, vous saisissez vos produits ou les importez depuis un fichier CSV, et vous vendez. La formule Professional comprend une mise en route accompagnée.',
      },
      {
        q: 'Convient-il à un restaurant ?',
        a: "Il n'a ni service à table ni commandes en cuisine : un restaurant avec service à table a besoin d'un autre outil. Une boulangerie ou un snack qui vend au comptoir peut l'utiliser.",
      },
      {
        q: "L'application existe-t-elle en anglais ?",
        a: 'Oui. Chaque utilisateur choisit le français ou l’anglais, et les reçus peuvent être bilingues.',
      },
    ],
  },
  webapps: {
    slug: 'creation-application-web',
    link: 'Applications web et logiciels sur mesure',
    title: "Création d'application web et logiciel sur mesure | EINORT",
    description:
      "EINORT Solutions, entreprise informatique à Douala : création d'applications web, ERP et logiciels sur mesure au Cameroun, sur devis.",
    h1: "Création d'applications web et logiciels sur mesure",
    lead: 'EINORT Solutions est une entreprise informatique à Douala. Nous développons des applications web et des logiciels de gestion adaptés à votre façon de travailler.',
    sections: [
      {
        h: 'Ce que nous développons',
        list: [
          'Des applications web, utilisées dans un navigateur, sur ordinateur et sur téléphone.',
          'Un ERP sur mesure : votre installation et votre base de données, pour une seule entreprise.',
          'Des outils de caisse, de stock, d’achats et de comptabilité.',
          'Des outils internes qui remplacent les tableaux partagés et les fiches papier.',
          'Des évolutions sur une installation EINORT existante.',
        ],
      },
      {
        h: 'Notre référence, c’est notre propre logiciel',
        p: [
          "Une entreprise informatique au Cameroun montre souvent une liste de logos. Nous préférons montrer un produit : EINORT ERP, conçu et développé par nous, est en service par abonnement. Il gère la vente hors ligne, le stock, les achats et la comptabilité SYSCOHADA, en français et en anglais. Vous pouvez l'essayer 7 jours avant de nous parler de votre projet.",
        ],
      },
      {
        h: 'Produit existant ou logiciel sur mesure ?',
        table: {
          head: ['Choisissez', 'Quand'],
          rows: [
            [
              'Un produit existant',
              'Vos besoins sont courants : vendre, stocker, facturer, tenir les comptes',
            ],
            [
              'Une installation à part',
              'Vous voulez votre propre base de données, ou des règles qu’un produit partagé ne permet pas',
            ],
            [
              'Le développement de logiciel sur mesure',
              "Votre métier ne ressemble pas aux autres, et l'outil vous donne un avantage",
            ],
          ],
        },
        end: [
          'Si un produit existant suffit, nous vous le dirons. Il coûte moins cher et démarre plus tôt.',
        ],
      },
      {
        h: "Le déroulement d'un développement d'application web",
        steps: [
          "Nous écoutons : qui va l'utiliser, pour quoi faire, et ce qui coince aujourd'hui.",
          'Nous écrivons ce qui sera fait, et vous remettons un devis.',
          'Nous développons par étapes, et vous essayez chacune.',
          'Nous mettons en ligne et formons les personnes qui vont travailler avec.',
          'Nous restons disponibles pour les corrections et les ajouts.',
        ],
      },
      {
        h: 'Digitalisation des entreprises : une tâche à la fois',
        p: [
          "La transformation digitale fait peur parce qu'on l'imagine d'un seul bloc. En pratique, elle commence par une tâche qui fait perdre du temps chaque jour : compter le stock, relancer les clients, recopier des chiffres d'un fichier à l'autre. Régler celle-là finance la suivante.",
        ],
      },
    ],
    faq: [
      {
        q: "Combien coûte le développement d'un logiciel ?",
        a: "Cela dépend de ce qu'il doit faire : chaque projet est sur devis. Décrivez-nous le vôtre par WhatsApp ou par e-mail, nous poserons les bonnes questions.",
      },
      {
        q: 'Faites-vous du développement web au Cameroun, hors de Douala ?',
        a: 'Oui. Nous sommes basés à Douala, et le développement web se fait très bien à distance. Nous travaillons en français et en anglais.',
      },
      {
        q: "À qui appartiennent les données d'une installation sur mesure ?",
        a: "À vous. L'installation a sa propre base de données, et EINORT n'y a pas accès sans votre permission.",
      },
    ],
  },
  'erp-guide': {
    slug: 'guides/erp-definition',
    link: "Qu'est-ce qu'un ERP ?",
    title: 'ERP : définition simple, modules et exemple | EINORT',
    description:
      'ERP, définition : un seul logiciel pour les ventes, le stock, les achats et la comptabilité. À quoi il sert, et comment bien le choisir.',
    h1: 'ERP : définition simple et exemple concret',
    lead: "Un ERP est un logiciel unique qui fait tourner le travail principal d'une entreprise : ventes, stock, achats, clients et comptabilité. En français, on dit progiciel de gestion intégré (PGI).",
    sections: [
      {
        h: "L'idée en un exemple",
        p: [
          'Une boutique vend dix sacs de riz. Sans ERP, le caissier note la vente, le magasinier corrige sa fiche, et le comptable saisit le montant à la fin du mois. Trois personnes écrivent trois fois le même événement, et les trois versions concordent rarement.',
          "Avec un ERP, la vente est enregistrée une seule fois. Le stock baisse, la caisse monte et l'écriture comptable est passée, à partir du même enregistrement.",
        ],
      },
      {
        h: 'Que veut dire ERP ?',
        p: [
          "Le sigle vient de l'anglais enterprise resource planning, la planification des ressources de l'entreprise. Le mot important est intégré : les modules partagent les mêmes données au lieu de se les envoyer.",
        ],
        table: {
          head: ['Module', 'La question à laquelle il répond'],
          rows: [
            ['Point de vente', "Qu'avons-nous vendu, et comment a-t-on payé ?"],
            ['Stock', 'Que reste-t-il, où, et pour quelle valeur ?'],
            ['Achats', 'Qu’avons-nous commandé, reçu, et que devons-nous ?'],
            ['Clients et crédit', "Qui nous doit de l'argent, et depuis quand ?"],
            ['Comptabilité', 'Avons-nous fait un bénéfice ?'],
            ['Rapports', 'Que faut-il décider maintenant ?'],
          ],
        },
      },
      {
        h: 'Une petite entreprise en a-t-elle besoin ?',
        p: [
          'Pas le premier jour. Les signes viennent ensuite : un stock qui ne tombe jamais juste, une deuxième boutique, des employés à qui vous devez faire confiance de loin, un crédit client que vous ne retenez plus de tête, ou un comptable qui réclame chaque mois les mêmes papiers. Deux de ces signes suffisent pour commencer à chercher.',
        ],
      },
      {
        h: 'Comment bien choisir',
        list: [
          'Continue-t-il quand internet coupe ?',
          'Suit-il le référentiel comptable de votre pays ? Au Cameroun, c’est le SYSCOHADA.',
          'Le prix complet est-il clair, en FCFA, avec le nombre d’utilisateurs et de boutiques ?',
          'Vos employés peuvent-ils l’utiliser dans leur langue ?',
          'Pouvez-vous récupérer toutes vos données si vous partez ?',
          'Pouvez-vous l’essayer avec vos propres produits avant de payer ?',
          'Quelqu’un répond-il quand vous avez besoin d’aide ?',
        ],
      },
      {
        h: 'En ligne ou installé chez vous ?',
        p: [
          "Un ERP en ligne fonctionne sur les serveurs du fournisseur et s'ouvre dans un navigateur : vous payez un abonnement et n'avez rien à entretenir. Un ERP installé tourne sur votre propre serveur, avec votre propre base de données : plus de contrôle, et plus d'entretien. EINORT propose les deux.",
        ],
      },
    ],
    faq: [
      {
        q: 'Un ERP est-il un logiciel de comptabilité ?',
        a: 'Pas seulement. Un logiciel de comptabilité enregistre les chiffres. Un ERP gère aussi le travail qui les produit : vendre, acheter et stocker.',
      },
      {
        q: 'Combien coûte un ERP ?',
        a: 'Les prix varient beaucoup. EINORT ERP commence à 7 500 FCFA par mois pour une boutique et deux utilisateurs. La comptabilité et les achats sont inclus à partir de la formule Business, à 15 000 FCFA par mois.',
      },
      {
        q: 'Par où commencer ?',
        a: 'Par la caisse et le stock. Ajoutez les achats et la comptabilité quand ces deux-là sont stables.',
      },
    ],
  },
  'proforma-guide': {
    slug: 'guides/facture-proforma',
    link: 'Facture proforma, facture et bons',
    title: 'Facture proforma, bon de commande, bon de livraison',
    description:
      'Facture proforma, bon de commande, bon de livraison, facture : qui écrit chaque document, à quel moment, et ce qu’il doit contenir.',
    h1: 'Facture proforma, bon de commande, bon de livraison et facture',
    lead: 'Quatre documents accompagnent une vente entre entreprises. Chacun arrive à un moment précis et ne dit pas la même chose. Voici comment ne plus les confondre.',
    sections: [
      {
        h: "Les quatre documents en un coup d'œil",
        table: {
          head: ['Document', 'Qui le fait', 'Quand', 'Ce qu’il dit'],
          rows: [
            ['Facture proforma', 'Le vendeur', 'Avant la vente', 'Voici ce que vous paieriez'],
            ['Bon de commande', "L'acheteur", 'Pour commander', 'Je veux ceci, à ce prix'],
            [
              'Bon de livraison',
              'Le vendeur',
              'Avec la marchandise',
              'Voici ce que je vous remets',
            ],
            ['Facture', 'Le vendeur', 'Une fois la vente faite', 'Voici ce que vous me devez'],
          ],
        },
      },
      {
        h: "Qu'est-ce qu'une facture proforma ?",
        p: [
          "La facture proforma ressemble à une facture, mais elle ne réclame pas d'argent. Elle montre à l'avance les articles, les quantités, les prix et les conditions. Le client s'en sert pour demander un accord à sa direction, un crédit à sa banque ou une autorisation d'achat.",
          "Comme la vente n'est pas encore faite, une facture proforma n'est pas enregistrée en comptabilité comme une vente. Écrivez « facture proforma » en haut du document, pour que personne ne la prenne pour la facture définitive.",
        ],
        list: [
          'Vos coordonnées et celles du client.',
          'La date, et la durée de validité de l’offre.',
          'Chaque article, avec sa quantité et son prix.',
          'Le total, avec les taxes si elles s’appliquent.',
          'Les conditions de paiement et de livraison.',
        ],
      },
      {
        h: 'Le bon de commande',
        p: [
          "Le bon de commande vient de l'acheteur. Il transforme une intention en engagement : les articles, les quantités, le prix convenu, la date et le lieu de livraison. Une fois accepté par le vendeur, il sert de référence en cas de désaccord.",
          'Donnez-lui un numéro. Il permettra de retrouver la livraison et la facture qui y répondent.',
        ],
      },
      {
        h: 'Le bon de livraison',
        p: [
          'Le bon de livraison accompagne la marchandise. Celui qui reçoit compte, note ce qui manque ou ce qui est abîmé, puis signe. Il indique les quantités, et souvent pas les prix.',
          "Signer sans compter coûte cher : c'est ce papier qui prouvera, plus tard, ce qui est vraiment arrivé.",
        ],
      },
      {
        h: 'La facture',
        p: [
          "La facture demande le paiement et sert de pièce comptable, chez le vendeur comme chez l'acheteur. Elle porte un numéro qui suit les précédents, une date, l'identité des deux parties, le détail des articles, le total et la date de paiement.",
          'Les mentions obligatoires dépendent de votre régime fiscal. Faites valider votre modèle par votre comptable.',
        ],
      },
      {
        h: 'Avant de payer, comparez trois documents',
        steps: [
          'Le bon de commande : avions-nous demandé ces articles, à ce prix ?',
          'Le bon de livraison : avons-nous reçu ces quantités ?',
          'La facture : demande-t-elle la même chose que les deux autres ?',
        ],
        end: ['Si les trois concordent, payez. Sinon, appelez le fournisseur avant, pas après.'],
      },
    ],
    faq: [
      {
        q: 'Une facture proforma oblige-t-elle le client à payer ?',
        a: "Non. C'est une offre détaillée. Le paiement est dû sur la base de la commande acceptée et de la facture.",
      },
      {
        q: 'Quelle différence entre un devis et une facture proforma ?',
        a: 'Les deux annoncent un prix avant la vente. Le devis sert à proposer et à négocier. La facture proforma a la forme de la facture à venir, ce que demandent souvent une banque ou une administration.',
      },
      {
        q: 'Que fait EINORT ERP pour ces documents ?',
        a: 'Il prépare les bons de commande aux fournisseurs, enregistre les réceptions avec le numéro du bon de livraison, rapproche la facture du fournisseur, et établit les factures clients. Il ne fait pas de facture proforma comme document à part.',
      },
    ],
  },
  'ohada-guide': {
    slug: 'guides/plan-comptable-ohada',
    link: 'Plan comptable OHADA',
    title: 'Plan comptable OHADA : les 9 classes du SYSCOHADA',
    description:
      'Le plan comptable OHADA expliqué simplement : les 9 classes du SYSCOHADA révisé, le sens des numéros de compte et des exemples de commerce.',
    h1: 'Plan comptable OHADA : comprendre les 9 classes',
    lead: "Le plan comptable OHADA donne un numéro à chaque type d'opération. Une fois les neuf classes comprises, un numéro de compte se lit comme une adresse.",
    sections: [
      {
        h: "Qu'est-ce que le SYSCOHADA ?",
        p: [
          "Le SYSCOHADA est le système comptable de l'OHADA, l'Organisation pour l'harmonisation en Afrique du droit des affaires. Le Cameroun en est membre. Le même plan de comptes et les mêmes règles de présentation servent dans tous les États membres.",
          "La version en vigueur est le SYSCOHADA révisé. Selon l'OHADA, il s'applique depuis le 1er janvier 2018 aux comptes personnels des entités, et depuis le 1er janvier 2019 aux comptes consolidés et combinés.",
        ],
      },
      {
        h: 'Les 9 classes du plan comptable SYSCOHADA',
        table: {
          head: ['Classe', 'Nom', 'Dans un commerce'],
          rows: [
            ['1', 'Ressources durables', 'Le capital, les emprunts à long terme'],
            ['2', 'Actif immobilisé', 'Le véhicule, le congélateur, le mobilier'],
            ['3', 'Stocks', 'La marchandise à vendre'],
            ['4', 'Tiers', 'Les clients, les fournisseurs, le personnel, l’État'],
            ['5', 'Trésorerie', 'La banque et la caisse'],
            ['6', 'Charges des activités ordinaires', 'Les achats, le loyer, les salaires'],
            ['7', 'Produits des activités ordinaires', 'Les ventes'],
            ['8', 'Autres charges et autres produits', 'La vente d’un véhicule de l’entreprise'],
            [
              '9',
              'Engagements hors bilan et comptabilité analytique',
              'Une caution donnée, un suivi par activité',
            ],
          ],
        },
        p: [
          'Les classes 1 à 5 forment le bilan : ce que l’entreprise possède et ce qu’elle doit. Les classes 6, 7 et 8 donnent le résultat : le bénéfice ou la perte.',
        ],
      },
      {
        h: 'Lire un numéro de compte',
        p: [
          'Le premier chiffre donne la classe. Chaque chiffre ajouté précise. Prenons les ventes de marchandises :',
        ],
        table: {
          head: ['Numéro', 'Signification'],
          rows: [
            ['7', 'Produits des activités ordinaires'],
            ['70', 'Ventes'],
            ['701', 'Ventes de marchandises'],
          ],
        },
      },
      {
        h: 'Les comptes les plus utilisés dans un commerce',
        table: {
          head: ['Compte', 'Nom'],
          rows: [
            ['31', 'Marchandises'],
            ['401', 'Fournisseurs, dettes en compte'],
            ['411', 'Clients'],
            ['443', 'État, TVA facturée'],
            ['445', 'État, TVA récupérable'],
            ['521', 'Banques locales'],
            ['571', 'Caisse siège social'],
            ['601', 'Achats de marchandises'],
            ['701', 'Ventes de marchandises'],
          ],
        },
      },
      {
        h: 'Un exemple : une vente au comptant',
        p: [
          "Une boutique vend pour 10 000 FCFA de marchandises, payées en espèces, sans TVA. La caisse reçoit l'argent : le compte 571 est débité de 10 000. La vente est un produit : le compte 701 est crédité de 10 000. Les deux montants sont égaux, comme dans toute écriture en partie double.",
        ],
      },
      {
        h: 'Par où commencer dans votre entreprise',
        steps: [
          'Listez vos opérations courantes : ventes, achats, loyer, salaires, banque.',
          'Demandez à votre comptable le compte qui correspond à chacune.',
          'Utilisez toujours le même compte pour la même opération.',
          'Faites contrôler les livres à chaque fin de période.',
        ],
      },
    ],
    faq: [
      {
        q: 'Combien de classes compte le plan comptable OHADA ?',
        a: 'Neuf. Les huit premières servent à la comptabilité générale, la neuvième aux engagements hors bilan et à la comptabilité analytique.',
      },
      {
        q: 'Le plan comptable OHADA est-il le même au Cameroun et en Côte d’Ivoire ?',
        a: "Oui. Les deux pays sont membres de l'OHADA et utilisent le SYSCOHADA. Les impôts et leurs taux, eux, sont fixés par chaque pays.",
      },
      {
        q: 'EINORT ERP utilise-t-il ce plan ?',
        a: "Oui. Il s'ouvre avec un plan de comptes SYSCOHADA de départ pour une entreprise commerciale, à compléter et à faire vérifier par votre comptable.",
      },
    ],
  },
};
