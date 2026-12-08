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
