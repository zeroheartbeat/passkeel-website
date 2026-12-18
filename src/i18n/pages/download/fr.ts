// Download page strings, French ("vous"). Same shape as en.ts.
import type { DownloadStrings } from './en';

const download: DownloadStrings = {
  meta: {
    title: 'Téléchargement',
    description: 'Installez PassKeel pour Windows 10 et 11 (64 bits) depuis le Microsoft Store ou avec winget, et Keel Browser {keel} de la même façon.',
  },
  hero: {
    eyebrow: 'Téléchargements',
    title: 'Télécharger <span class="grad">PassKeel et Keel</span>',
    lead: 'Deux produits Windows de Vanguard Systems Group LLC : PassKeel, l’espace de travail pour les profils de navigateur, les e-mails et la prospection, et Keel, le navigateur basé sur Chromium sur lequel il repose. Tous deux sont gratuits et proviennent du Microsoft Store, qui les installe et les maintient à jour.',
    crumb: 'Téléchargement',
  },
  passkeel: {
    chip: 'Profils, e-mails, prospection',
    blurb: 'Des profils de navigateur séparés, les e-mails de toutes vos activités et la prospection par e-mail, dans une seule application avec une synchronisation chiffrée de bout en bout. Une seule installation depuis le Microsoft Store vous donne l’application, Mails, Outreach, son service d’arrière-plan et le moteur Keel.',
    facts: ['Gratuit jusqu’à 5 profils de navigateur et 2 comptes de messagerie, avec proxys, extensions et Mails ; compte créé dans l’application', 'Depuis le Microsoft Store : signé par Microsoft, mises à jour automatiques', 'Inclut sa propre copie du moteur Keel'],
  },
  keel: {
    chip: 'Navigateur',
    blurb: 'Notre navigateur basé sur Chromium 160, seul : Memory Saver activé par défaut, Gemini, Lens, Shopping et Topics désactivés.',
    facts: ['Gratuit, sans compte', 'Depuis le Microsoft Store : signé par Microsoft, mises à jour automatiques', 'Ne change pas le navigateur par défaut, aucun service ni tâche planifiée'],
  },
  card: {
    title: '{app} pour Windows',
    version: 'Version {version} dans le Microsoft Store · Windows 10 et 11, 64 bits',
    releaseNotes: 'Notes de version',
    inStore: 'Dans le Store :',
  },
  notSure: 'Vous hésitez ? PassKeel inclut déjà Keel ; n’installez le navigateur Keel que si vous voulez l’utiliser au quotidien.',
  install: {
    eyebrow: 'Installation',
    title: 'Du téléchargement au <span class="grad">premier profil</span>',
    steps: [
      ['Obtenez-le dans le Microsoft Store', 'Choisissez « Télécharger à partir de Microsoft Store » ci-dessus, puis « Obtenir » (ou « Installer ») dans le Store ; ou lancez la commande winget. L’installation se fait pour votre utilisateur Windows, et le Store la maintient à jour.'],
      ['Créez un compte gratuit', 'Inscrivez-vous dans l’application et acceptez la politique d’utilisation. Vous avez déjà acheté une formule ? Utilisez l’adresse e-mail du paiement ; la formule s’applique dès que vous la confirmez.'],
      ['Créez votre premier profil', 'Ajoutez un proxy, créez un profil et ouvrez-le. Le guide « Bien démarrer » vous accompagne pas à pas.'],
    ],
    moving: 'PassKeel ou Keel installé avec un ancien programme d’installation ? Voici comment passer à la version du Microsoft Store pour <a href="{pkMove}" class="link">PassKeel</a> ou <a href="{keelMove}" class="link">Keel Browser</a>.',
    guide: 'Guide « Bien démarrer »',
    shotTitle: 'PassKeel · Nouveau profil de navigateur',
  },
  req: {
    eyebrow: 'Configuration requise',
    title: 'Ce qu’il vous faut',
    caption: 'Configuration requise pour PassKeel et Keel Browser',
    requirement: 'Élément',
    rows: [
      ['Système d’exploitation', 'Windows 10 (version 2004 ou ultérieure) ou Windows 11, 64 bits (x64)', 'Windows 10 (version 2004 ou ultérieure) ou Windows 11, 64 bits (x64)'],
      ['Installation depuis', 'Microsoft Store ou winget', 'Microsoft Store ou winget'],
      ['Mémoire', 'Comptez environ 600 Mo par profil ouvert ; 16 Go permettent d’en garder beaucoup ouverts', 'Comme Chrome ; Memory Saver met en veille les onglets inactifs'],
      ['Disque', 'Environ 1 Go pour l’application et le moteur, plus vos profils', 'Taille de téléchargement indiquée dans le Microsoft Store ; un peu plus une fois installé'],
      ['Réseau', 'Internet pour la connexion, la vérification de licence et la synchronisation', 'Internet pour naviguer'],
      ['Graphisme', 'Un pilote graphique est recommandé ; les machines virtuelles et bureaux à distance fonctionnent en rendu logiciel', 'Un pilote graphique est recommandé'],
      ['Compte', 'Compte PassKeel gratuit, créé dans l’application', 'Aucun'],
    ],
    planned: 'macOS et Linux sont prévus, sans date pour l’instant. <a href="{contact}" class="link">Dites-le-nous</a> si vous en avez besoin.',
  },
};

export default download;
