// Products (features overview) strings, French ("vous"). Same shape as en.ts. Screen tags name the PassKeel app's
// own (English) labels.
import type { ProductsStrings } from './en';

const products: ProductsStrings = {
  meta: {
    title: 'Fonctionnalités',
    description: 'Tout ce que fait PassKeel : des profils de navigateur isolés aux empreintes cohérentes, une bibliothèque de proxys, la synchronisation chiffrée, les équipes, l’automatisation et une API locale.',
  },
  crumbProducts: 'Produits',
  tabsLabel: 'Écrans',
  hero: {
    area: 'Fonctionnalités',
    title: 'Tout ce qu’il faut pour gérer <br class="hidden sm:block" /><span class="grad">de nombreux comptes, dans une seule application</span>',
    lead: 'PassKeel gère des profils de navigateur isolés sous Windows. Chaque profil a son propre stockage, son proxy, ses cookies, ses extensions et une identité d’appareil cohérente, et s’exécute dans Keel, notre navigateur basé sur Chromium.',
    checks: ['Profils isolés', 'Empreintes cohérentes', 'Synchronisation chiffrée', 'Gratuit jusqu’à 5 profils'],
    tabs: [
      { label: 'Profils de navigateur', title: 'Vos profils de navigateur', desc: 'Groupes, étiquettes, état, proxy et appareil en un coup d’œil.', tag: 'Browser profiles' },
      { label: 'Nouveau profil de navigateur', title: 'Créer un profil de navigateur', desc: 'Un appareil complet et cohérent en une étape.', tag: 'New browser profile' },
      { label: 'Extensions', title: 'Extensions par profil', desc: 'Depuis le Chrome Web Store, un fichier .crx ou un dossier.', tag: 'Profile editor › Extensions' },
      { label: 'Thème sombre', title: 'Thème sombre', desc: 'Clair, sombre ou comme Windows.', tag: 'Settings › Appearance' },
    ],
    pricing: 'Voir les tarifs',
  },
  explore: {
    title: 'Explorer <span class="grad">par domaine</span>',
    cards: {
      fingerprints: ['Empreintes', 'Un appareil cohérent par profil, généré à partir de règles d’appareils réels et stable sur chaque ordinateur.'],
      proxies: ['Proxys', 'Proxys HTTP, HTTPS et SOCKS5 avec noms, vérifications, localisation et une règle stricte : jamais de repli vers la connexion directe.'],
      sync: ['Synchro et équipes', 'Synchronisation chiffrée, passage de relais automatique, rôles, droits par profil, partage et transferts.'],
      automation: ['Automatisation et API', 'Synchroniseur de fenêtres, enregistreur sans code et planificateur, API locale, SDK, Puppeteer, Playwright et Selenium.'],
      keel: ['Keel Browser', 'Notre propre navigateur basé sur Chromium : le moteur de PassKeel, et un navigateur que vous pouvez installer seul.'],
      security: ['Sécurité', 'Chiffrement avant l’envoi, secrets protégés par Windows, profils verrouillés par PIN et journal d’activité.'],
    },
  },
  groups: {
    organise: {
      title: 'Profils de navigateur',
      items: [
        'Créer, modifier, cloner, supprimer et restaurer des profils ; les profils supprimés restent 30 jours dans la corbeille',
        'Nom, groupe, étiquettes, notes, proxy, pages de démarrage et extensions par profil',
        'Modèles : enregistrer la configuration d’un profil et en créer de nombreux à partir d’elle',
        'Actions groupées : créer depuis un modèle, modifier des champs, déplacer dans un groupe, attribuer des proxys, ouvrir, fermer, exporter',
        'Rechercher, filtrer, trier et choisir les colonnes ; une palette de commandes (Ctrl+K) pour aller n’importe où',
        'Les profils reprennent là où ils s’étaient arrêtés, avec leurs onglets restaurés',
        'Fermer automatiquement un profil après une période sans saisie',
        'Mémoire et processeur utilisés par chaque profil ouvert, dans la liste',
      ],
    },
    cookies: {
      title: 'Cookies, extensions et import',
      items: [
        'Importer des cookies dans un profil ouvert ou fermé au format JSON ou Netscape ; les exporter (avec autorisation, et journalisé)',
        'Bibliothèque d’extensions : ajout depuis le Chrome Web Store par lien ou identifiant, ou en fichier .crx ou dossier décompressé',
        'Attribuer des extensions à des profils ou à des groupes entiers ; elles s’installent au lancement',
        'Importer des profils depuis des fichiers CSV ou Excel, ou depuis l’export d’une autre application multi-profils (nom, proxy, cookies, pages de démarrage, notes)',
        'Exporter la liste des profils en CSV ou JSON',
      ],
    },
    privacy: {
      title: 'Confidentialité et contrôle',
      items: [
        'Verrouiller les profils sensibles avec le PIN à 6 chiffres de votre compte, demandé à chaque ouverture',
        'Masquer des profils dans la liste tant que le PIN n’est pas saisi',
        'Régler n’importe quel profil sur « Uniquement sur cet ordinateur » pour qu’il ne soit jamais envoyé',
        'Journal d’activité de chaque modification, ouverture, import et export sur cet ordinateur',
        'Connexion en deux étapes (TOTP) pour votre compte',
      ],
    },
    diagnostics: {
      title: 'Diagnostic',
      items: [
        'Un profil qui ne s’ouvre pas explique pourquoi et propose une solution, comme « Fix it for me » pour des réglages invalides',
        'Journaux de PassKeel et du navigateur par profil, consultables dans l’application',
        'Un paquet de diagnostic en un clic, sans aucun secret',
        'Le Microsoft Store maintient l’application à jour ; les versions du navigateur se mettent à jour séparément et s’installent côte à côte',
      ],
    },
  },
  platforms: {
    title: 'Plateformes',
    items: [
      ['Windows 10 et 11 (64 bits)', 'Disponible dès maintenant dans le Microsoft Store. Installation par utilisateur, sans droits d’administrateur.'],
      ['macOS', 'Prévu, dès que le moteur Keel sera disponible pour macOS. Pas encore de date.'],
      ['Linux (bureau)', 'Prévu. Pas encore de date.'],
    ],
  },
};

export default products;
