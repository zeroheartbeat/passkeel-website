// French alt texts of screenshots (keys of SHOTS in src/shots.ts). Add a key when a translated page uses a shot.
import type { ShotAlts } from '../shots';

const fr: ShotAlts = {
  profilesLight: 'Liste des profils de PassKeel affichant une vingtaine de profils de navigateur répartis dans les groupes E-commerce, Social, Ads et QA, avec étiquettes, état ouvert ou fermé, état de la synchronisation cloud et localisation du proxy de chaque profil.',
  profilesGroupDark: 'PassKeel en thème sombre, n’affichant que les profils du groupe E-commerce sélectionné dans la barre latérale.',
  fingerprintDetail: 'Onglet Empreinte de l’éditeur de profil, avec un résumé sur une ligne de l’identité générée (Windows, version du navigateur, écran, carte graphique, fuseau horaire) et le détail déplié.',
  editorFingerprint: 'Onglet Empreinte de l’éditeur de profil, avec un résumé sur une ligne de l’identité générée (Windows, version du navigateur, écran, carte graphique, fuseau horaire) et le détail déplié.',
  proxies: 'Liste des proxys de PassKeel avec des proxys nommés à Londres, Francfort, New York, Paris et dans d’autres villes, chacun avec son pays, le résultat de la vérification, sa vitesse et le nombre de profils.',
  syncStatus: 'La fenêtre de synchronisation de « Social NL – Amsterdam » pendant l’envoi : une barre de progression à 7 fichiers sur 18 et le fichier en cours d’envoi.',
  team: 'Page d’équipe de PassKeel pour « Growth Team » listant quatre membres avec les rôles owner, admin, manager et member, les sièges utilisés et une invitation en attente.',
  synchronizer: 'La liste des profils avec, en haut, la barre du synchroniseur indiquant que « Shop EU – Berlin » est reproduit dans trois fenêtres, avec les boutons pause, texte par fenêtre, réglages et arrêt.',
  recorder: 'La page Automatisation avec une barre d’enregistrement qui capture en direct les étapes dans le profil ouvert « Shop EU – Berlin ».',
  apiPanel: 'La section API locale des réglages, avec l’adresse locale à laquelle les scripts se connectent et la liste des clés d’API.',
  activity: 'Le journal d’activité de PassKeel listant les événements récents, comme des profils ouverts par l’application ou par un script, des cookies exportés et une clé d’API créée, avec des filtres par domaine et par période.',
  templates: 'La fenêtre des modèles listant les modèles enregistrés et les réglages que chacun conserve, avec un bouton pour créer plusieurs profils à partir d’un modèle.',
  importDialog: 'La fenêtre Importer des profils affichant le contenu d’un tableur : colonnes associées au nom, au groupe, au proxy et aux notes, et lignes qui seront créées.',
  bulk: 'Quatre profils sélectionnés dans la liste de PassKeel, avec une barre proposant d’ouvrir, fermer, grouper, étiqueter, attribuer un proxy et d’autres actions pour tous à la fois.',
  keelMenu: 'Le menu de Keel avec Nouvel onglet, Votre Keel, Historique, Téléchargements, Paramètres, À propos de Keel et Quitter.',
  // ---- i18n-pages-b (docs home)
  newProfile: 'La boîte de dialogue « Nouveau profil » de PassKeel, avec les champs nom, groupe, appareil et proxy.',
};

export default fr;

// --- i18n-pages-a: alt texts for the screenshots on the download, support, product and pricing pages ---
Object.assign(fr, {
  newProfile: 'La boîte de dialogue « New profile » de PassKeel, avec les champs nom, groupe, appareil et proxy.',
  newProfileDetail: 'La boîte de dialogue « New profile » de PassKeel, avec les champs nom, groupe, appareil et proxy.',
  editorExtensions: 'L’onglet « Extensions » de l’éditeur de profil, listant les extensions que charge ce profil, issues du profil lui-même et de son groupe.',
  profilesDark: 'La liste des profils de PassKeel en thème sombre, avec profils groupés, étiquettes, état, synchronisation et localisation des proxys.',
  editorCookies: 'L’onglet « Cookies » de l’éditeur de profil, avec l’export des cookies au format Netscape et des cookies de shop.example.org collés pour l’import.',
  editorSecurity: 'L’onglet « Security » de l’éditeur de profil, avec des interrupteurs pour verrouiller le profil par PIN, le fermer en cas d’inactivité, accorder le fuseau horaire à l’IP du proxy et le masquer.',
  supportBundle: 'La carte du paquet de diagnostic, listant les fichiers qu’il contient et ce qui n’y figure jamais, comme les cookies, les mots de passe enregistrés et les identifiants de proxy.',
  schedules: 'L’onglet « Schedules » listant une exécution quotidienne le matin, une mise à jour hebdomadaire et une vérification toutes les deux heures en pause, avec les prochaines exécutions et des interrupteurs.',
  synchronizerDetail: 'La boîte de dialogue du synchroniseur de fenêtres avec trois profils sélectionnés, dont un comme fenêtre principale, et des options pour reproduire la navigation, les onglets et la taille des fenêtres avec un délai de frappe.',
  editorGeneral: 'L’éditeur de profil de « Shop EU – Berlin » sur l’onglet « General », avec nom, groupe, étiquettes, ouverture au démarrage et notes.',
  editorProxy: 'L’onglet « Proxy » de l’éditeur de profil, montrant le proxy de Berlin attribué au profil, son type, son adresse IP, sa localisation, son réseau et sa vitesse.',
  editorProxyDetail: 'L’onglet « Proxy » de l’éditeur de profil, montrant le proxy de Berlin attribué au profil, son type, son adresse IP, sa localisation, son réseau et sa vitesse.',
  editorJson: 'La boîte de dialogue « Edit as JSON » affichant le document complet des réglages d’un profil, avec une ligne de validation dessous.',
  proxyDialog: 'La boîte de dialogue « Add proxy » après le collage d’une ligne de proxy, avec le nom Amsterdam, l’hôte, le port et les identifiants renseignés.',
  proxyDialogDetail: 'La boîte de dialogue « Add proxy » après le collage d’une ligne de proxy, avec le nom Amsterdam, l’hôte, le port et les identifiants renseignés.',
  proxiesDark: 'La liste des proxys de PassKeel en thème sombre, avec les proxys nommés, leur localisation, le résultat des vérifications et leur vitesse.',
  proxyEdit: 'La boîte de dialogue « Edit proxy » avec le nom London, le type SOCKS5, l’hôte 203.0.113.24, le port 1080 et un nom d’utilisateur.',
  versions: 'La boîte de dialogue de synchronisation cloud d’un profil : la synchronisation est active, le profil est à jour, et des versions antérieures provenant de deux ordinateurs peuvent être restaurées.',
  versionsDetail: 'La boîte de dialogue de synchronisation cloud d’un profil : la synchronisation est active, le profil est à jour, et des versions antérieures provenant de deux ordinateurs peuvent être restaurées.',
  share: 'La boîte de dialogue « Share » de « Shop EU – Berlin », listant deux coéquipiers et leurs droits d’ouverture, de modification, de proxy et d’export, ainsi qu’un champ pour ajouter quelqu’un par e-mail.',
  shareDetail: 'La boîte de dialogue « Share » de « Shop EU – Berlin », listant deux coéquipiers et leurs droits d’ouverture, de modification, de proxy et d’export, ainsi qu’un champ pour ajouter quelqu’un par e-mail.',
  handover: 'La boîte de dialogue de passage de relais indiquant que le profil est ouvert sur le « Travel laptop », avec un bouton pour demander à cet ordinateur de le fermer et de le céder.',
  conflict: 'La boîte de dialogue de synchronisation expliquant que le profil a changé sur deux ordinateurs et quelle version est utilisée, avec un bouton pour utiliser plutôt la version de cet ordinateur.',
  editorAccess: 'L’onglet « Access » de l’éditeur de profil, montrant le profil partagé avec deux coéquipiers, chacun avec des droits d’ouverture, de modification, de proxy et d’export.',
  transfer: 'La boîte de dialogue « Transfer » pour céder un profil à un autre compte, avec l’adresse e-mail du destinataire renseignée.',
  keelNewTab: 'La page Nouvel onglet du navigateur Keel, avec une barre d’onglets et une barre d’outils teintées de bleu-vert, un champ de recherche et un bouton « Personnaliser Keel »',
  keelTabs: 'Le navigateur Keel avec quatre onglets ouverts, affichant la page d’accueil de PassKeel',
  keelMemorySaver: 'Les réglages Performances de Keel, avec l’économiseur de mémoire activé et réglé sur « Maximal »',
  keelAbout: 'La page « À propos de Keel » indiquant la version 160.0.8180.0',
  keelSleeping: 'La barre d’onglets du navigateur Keel, où deux onglets en veille apparaissent atténués à côté des onglets actifs',
} satisfies ShotAlts);
