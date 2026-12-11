// Release notes page strings, French ("vous"). Same shape as en.ts. `notes` translates every release in
// src/releases.ts, keyed by noteKey(tag); a release added there later shows in English with `untranslated` under it
// until it is added here. PassKeel app labels (English only) are quoted as the app shows them.
import type { ReleaseNotesStrings } from './en';

const releaseNotes: ReleaseNotesStrings = {
  meta: {
    title: 'Notes de version',
    description: 'Ce qui a changé dans chaque build de PassKeel et du navigateur Keel.',
  },
  hero: {
    eyebrow: 'Ressources',
    title: 'Notes de <span class="grad">version</span>',
    crumb: 'Notes de version',
    lead: 'PassKeel {latest} et Keel {keel} sont les dernières versions. Toutes deux proviennent du Microsoft Store, qui installe les mises à jour pour vous dès qu’elles y sont disponibles (aujourd’hui PassKeel {store} et Keel {keel}).',
  },
  tablist: 'Produit',
  latest: 'Dernière',
  earlier: 'Anciens builds de test',
  earlierCount: '{n} builds avant la première version publique',
  keelIntro: 'Les builds « Navigateur » sont des versions de Keel Browser, distribué par le Microsoft Store. Les builds « Moteur » ne sont livrés qu’avec PassKeel. Tous reposent sur Chromium 160.0.8180.0.',
  kindBrowser: 'Navigateur',
  kindEngine: 'Moteur (dans PassKeel)',
  buildLabel: 'build de test',
  untranslated: 'Ces notes ne sont disponibles qu’en anglais pour le moment.',
  notes: {
    'v2.1.4': [
      'Après la saisie de votre code PIN, PassKeel ne le redemande pas pendant 5 minutes : les profils verrouillés s’ouvrent, les verrous se modifient et les profils masqués s’affichent sans nouvelle demande. Verrouiller Windows, « Hide hidden profiles now » et la fermeture de PassKeel mettent fin à ces 5 minutes plus tôt. L’automatisation et l’API transmettent toujours le code PIN à chaque requête.',
      'Version du Microsoft Store : Windows conserve les fichiers créés par PassKeel dans le stockage propre de l’application du Store ; désinstaller ou réinitialiser l’application du Store les supprime. Les profils synchronisés reviennent depuis votre compte lorsque vous vous reconnectez.',
      'Utilisez soit la version d’installation, soit celle du Store, pas les deux. Installer par-dessus une version antérieure conserve vos profils et vos réglages ; le moteur Keel (Chromium 160.0.8180.0) est toujours inclus.',
    ],
    'v2.1.3': [
      'Lorsqu’un profil dépasse la taille de synchronisation de votre formule, le message indique la formule qui conviendrait, et vous pouvez choisir de ne pas synchroniser les données hors ligne d’un site (par exemple le cache d’une application web). Ces données restent sur cet ordinateur.',
      'Vous venez de GoLogin, Dolphin Anty ou Octo Browser ? Leurs listes de profils issues de l’API et leurs formats de proxy s’importent sans retouche manuelle. Pour les fichiers d’export chiffrés propres à Multilogin et Octo, un message clair indique quoi importer à la place.',
      'Un profil supprimé définitivement est aussi retiré du cloud de votre compte, et ne réapparaît donc pas sur vos autres ordinateurs.',
      'Un profil utilisé en dernier sur cet ordinateur s’ouvre immédiatement au lieu d’être téléchargé à nouveau.',
      'À l’ouverture d’un profil verrouillé, la demande de PIN se ferme dès que votre PIN est accepté, et la ligne du profil affiche le téléchargement.',
      'La déconnexion termine d’abord l’envoi des profils que vous venez de fermer.',
    ],
    'v2.1.2': [
      'Vous êtes prévenu quand un profil est partagé avec vous ou vous est transféré : un compteur sur « Team », une bannière sur « Profiles », une notification Windows et un e-mail. Désactivez-les dans Settings › Notifications › Shares and transfers.',
      'Les profils partagés se distinguent : un badge « Shared · Can edit » (ou « Can open ») dans la liste et l’en-tête du profil, et seul le propriétaire peut le supprimer ou modifier sa synchronisation. Le nouveau filtre « Shared with me » n’affiche qu’eux.',
      '« Team › Transfers » comporte deux parties, « Waiting for you » et « Sent by you ». Une fois accepté, le profil apparaît aussitôt dans votre liste.',
      'Corrections : les profils partagés avec vous apparaissent dans votre liste même si vous ne faites partie d’aucune équipe ; accepter le transfert d’un gros profil n’expire plus.',
      'Une modification de la version du Microsoft Store, qui gardait toutes les données dans le dossier PassKeel sous %LOCALAPPDATA%, figurait dans ce build, mais le Store n’a jamais distribué les versions 2.1.2 et 2.1.3. Voir la 2.1.4.',
      'Utilisez soit la version d’installation, soit celle du Store, pas les deux. Installer par-dessus la 2.1.1 conserve vos profils et vos réglages ; le moteur Keel (Chromium 160.0.8180.0) est toujours inclus.',
    ],
    'v2.1.1': [
      'Corrections : sur un ordinateur partagé par plusieurs comptes PassKeel, des profils réglés sur « Only on this computer » pouvaient apparaître sous un autre compte. Ils restent désormais toujours avec le compte auquel ils appartiennent.',
      'Un profil verrouillé avec le PIN ou le mot de passe d’un compte reste toujours avec ce compte.',
      'Si plusieurs comptes PassKeel utilisent le même ordinateur, connectez-vous à votre propre compte avant d’installer la 2.1.1 : au premier démarrage, les profils de l’ordinateur qui ne sont encore liés à aucun compte vont au compte connecté.',
      'Installer par-dessus la 2.1.0 conserve vos profils et vos réglages. Le moteur Keel (Chromium 160.0.8180.0) est toujours inclus, si bien que PassKeel fonctionne dès son installation.',
      'C’était la première version proposée dans le Microsoft Store ; le Store installe les versions suivantes pour vous dès qu’elles y sont disponibles.',
    ],
    'v2.1.0': [
      'La première version publique. Windows 10 et 11 (64 bits), installation par utilisateur ; le moteur Keel (Chromium 160.0.8180.0) est inclus, si bien que PassKeel fonctionne dès son installation.',
      'Nouvelles formules : Free (5 profils), Solo (5 $ par mois, 50 profils), Pro (15 $, 200 profils, 3 sièges), Team (39 $, 1 000 profils, 10 sièges) et Scale (99 $, 5 000 profils, sièges illimités), avec des prix réduits en facturation annuelle.',
      'Chaque formule inclut toutes les fonctionnalités : l’API locale et l’automatisation, le synchroniseur de fenêtres, l’enregistreur et les planifications, la synchronisation cloud, les espaces de travail et le partage hors de votre espace de travail. « Account › Plan » affiche vos limites et compare les formules.',
      'Un nouveau logo PassKeel dans l’application, la barre des tâches, la zone de notification et le programme d’installation.',
      'La page « About » indique le support (support@passkeel.com) et l’entreprise, Vanguard Systems Group LLC.',
    ],
    'test-18': [
      'Un ping d’installation anonyme au démarrage de PassKeel : un identifiant d’installation aléatoire, la version de l’application et celle de Windows. Désactivez-le dans Settings › Privacy ou avec PASSKEEL_NO_TELEMETRY=1.',
      'Inclut tout ce qui suit.',
    ],
    'test-17': [
      '« Share… » et « Transfer… » depuis la liste des profils et le panneau du profil, aussi pour plusieurs profils à la fois.',
      'Des erreurs de partage formulées simplement.',
    ],
    'test-16': [
      'Les proxys ont un nom et peuvent être modifiés.',
      'La base de localisation se télécharge d’elle-même, si bien que les profils correspondent au fuseau horaire et à la langue de leur proxy dès la première vérification.',
      'Inclut les corrections du build de test 15 et le moteur Keel r4.',
    ],
    'test-15': [
      'Un profil ouvert sur un autre de vos ordinateurs s’y ferme aussitôt que vous le demandez, après avoir été enregistré et envoyé.',
      'L’import et l’export de cookies sur un profil fermé attendent la fin de sa synchronisation.',
      'Inclut le moteur Keel r4.',
    ],
    'test-14': [
      'Les profils d’un ordinateur dont la copie n’a jamais été téléchargée sont reliés de nouveau au cloud et téléchargés.',
      'Une copie vide ne remplace jamais les données du cloud.',
    ],
    'test-13': [
      'Les profils s’ouvrent sur n’importe quel ordinateur et conservent leur identité GPU.',
      'Les comptes restent séparés sur un ordinateur partagé.',
      'Utilisation du processeur et de la mémoire pour chaque profil ouvert.',
    ],
    'test-12': ['Corrige l’erreur « VCRUNTIME140.dll was not found » sur une installation de Windows neuve.'],
    'keel-160.0.8180.0': [
      'La première version publique de Keel Browser pour Windows (64 bits). Il s’installe uniquement pour votre compte Windows et ne demande aucun droit d’administrateur.',
      'Build de production : Keel est désormais compilé avec les mêmes optimisations que les versions officielles de Google Chrome, si bien que les pages et les scripts s’exécutent plus vite que dans les anciens builds de test.',
      'Le nom Keel partout : les paramètres, la page « À propos », le message signalant que le navigateur ne s’est pas fermé correctement et d’autres écrans indiquent Keel au lieu de Chromium.',
      'Moins d’extras IA : la section « Innovations IA » des paramètres et le bouton « Mode IA » de la barre d’adresse ont disparu, et Keel ne demande plus à Google si le mode IA est disponible.',
      'L’aide du menu, F1 et « Obtenir de l’aide » dans les paramètres ouvrent la page Keel sur passkeel.com.',
      'Les menus et fenêtres contextuelles s’ouvrent sur le même écran que la fenêtre ; plus de barre « option de ligne de commande non prise en charge » au démarrage ; plus de faux « Action requise » à côté de la photo de profil.',
      'Désormais dans le Microsoft Store sous le nom Keel Browser : le Store l’installe et le maintient à jour.',
    ],
    'keel-r4': [
      'Moteur Keel uniquement (dans PassKeel 0.2.0 build de test 15 et suivants) : un profil conserve le GPU qu’il annonce lorsqu’il s’ouvre sur un ordinateur doté d’un autre matériel graphique.',
    ],
    'keel-r3.1': [
      'Avec des écrans en mode étendu, les menus, bulles et fenêtres contextuelles s’ouvrent de nouveau sur le bon écran (12 placements sur 12 dans notre test à trois écrans, contre 2 sur 12 auparavant).',
      'La ligne du profil dans le menu de l’application affiche le nom du profil au lieu de « Your Chromium ».',
      'Programme d’installation Windows pour le navigateur Keel (par utilisateur, sans droits d’administrateur).',
    ],
    'keel-r3': ['Moteur Keel uniquement : une option permet à PassKeel d’ouvrir un profil macOS sous Windows.'],
    'keel-r2.1': [
      'Plus de barre « option de ligne de commande non prise en charge » à chaque démarrage.',
      'Plus de faux « Action requise » à côté de l’icône du profil, causé par l’entrée de registre d’une extension d’un autre éditeur.',
    ],
    'keel-r2': [
      'Premier programme d’installation Windows : il installe dans votre dossier utilisateur, ajoute des raccourcis au menu Démarrer et n’enregistre ni navigateur par défaut, ni service, ni programme de mise à jour. La désinstallation conserve vos données de navigation.',
    ],
  },
};

export default releaseNotes;
