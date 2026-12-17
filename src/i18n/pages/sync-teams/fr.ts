// Sync & teams product page strings, French ("vous"). Same shape as en.ts. Role names stay English as in the app.
import type { SyncTeamsStrings } from './en';

const syncTeams: SyncTeamsStrings = {
  meta: {
    title: 'Synchro et équipes',
    description: 'Synchronisation cloud chiffrée entre vos ordinateurs, passage de relais automatique, espaces de travail d’équipe avec rôles et droits par profil, partage avec d’autres comptes et transferts.',
  },
  hero: {
    area: 'Synchro et équipes',
    title: 'Vos profils sur chaque ordinateur,<br class="hidden sm:block" /> <span class="grad">et avec votre équipe</span>',
    lead: 'Les profils se synchronisent, chiffrés, entre vos ordinateurs tant que vous êtes connecté. Les équipes disposent d’espaces de travail, de rôles, de droits par profil et d’un journal d’audit.',
    checks: ['Chiffré avant l’envoi', 'Passage de relais automatique', 'Rôles et droits', 'Partage sans mots de passe'],
    tabs: [
      { label: 'Synchro', title: 'État de la synchronisation', desc: 'Les profils sont envoyés après une fermeture propre et téléchargés avant leur ouverture.', tag: 'Sync' },
      { label: 'Versions', title: 'Versions des profils', desc: 'Les formules payantes conservent les 5 dernières versions de chaque profil.', tag: 'Profile › Versions' },
      { label: 'Équipe', title: 'Membres et rôles de l’équipe', desc: 'Owner, Admin, Manager et Member, avec des sièges selon la formule.', tag: 'Team' },
      { label: 'Partage', title: 'Partager un profil', desc: 'Donnez accès à un profil, pas à ses mots de passe.', tag: 'Profile › Share' },
    ],
    stats: ['Chiffrement <b class="text-ink">AES-GCM</b>', '<b class="text-ink">5</b> versions conservées', '<b class="text-ink">10</b> membres avec Team', '<b class="text-ink">1</b> ordinateur à la fois'],
    compare: 'Comparer les formules',
  },
  sync: {
    eyebrow: 'Synchronisation chiffrée',
    title: 'Connectez-vous sur un autre ordinateur <span class="grad">et vos profils sont là</span>',
    lead: 'Chaque profil se synchronise par défaut tant que vous êtes connecté, une fois que le navigateur a confirmé une fermeture propre, et se télécharge avant de s’ouvrir ailleurs. Les nouveaux profils de vos autres ordinateurs apparaissent d’eux-mêmes.',
    bullets: [
      'Chiffré sur votre ordinateur (AES-GCM) avant l’envoi ; le serveur ne stocke que du texte chiffré et ne reçoit jamais votre mot de passe',
      'Seuls les fichiers dont un profil a besoin sont synchronisés, par blocs, en n’envoyant que ce qui a changé',
      'Une taille maximale par profil (200 Mo avec Solo, 500 Mo à partir de Pro) et une alerte qui nomme les sites les plus volumineux',
      'Les formules payantes conservent les 5 dernières versions de chaque profil, toutes restaurables',
      'Réglez un profil sur « Uniquement sur cet ordinateur » et il n’est jamais envoyé',
    ],
    shotTitle: 'Versions des profils',
    callout: ['Texte chiffré uniquement', 'sur le serveur'],
  },
  handover: {
    eyebrow: 'Passage de relais automatique',
    title: 'Un profil, ouvert <span class="grad">à un seul endroit à la fois</span>',
    lead: 'Ouvrir un profil pose un verrou, pour que deux ordinateurs n’y écrivent jamais en même temps. S’il est ouvert ailleurs, PassKeel vous indique où et depuis quand, et le demande.',
    bullets: [
      '<b>Vos propres ordinateurs :</b> l’autre ordinateur enregistre le profil, l’envoie et le ferme aussitôt ; il s’ouvre alors ici avec ses onglets et ses connexions',
      '<b>L’ordinateur d’un coéquipier :</b> il lui est demandé de le céder ; par défaut, le profil est cédé automatiquement après 10 minutes sans saisie',
      '<b>Un ordinateur qui a disparu :</b> après 10 minutes sans réponse, un admin peut lever son verrou, avec un avertissement : les modifications non synchronisées sont perdues',
    ],
    shotTitle: 'Open on this computer',
  },
  conflicts: {
    eyebrow: 'Sûr par défaut',
    title: 'Quand deux copies diffèrent, <span class="grad">c’est vous qui décidez</span>',
    lead: 'Si un profil a changé à deux endroits, PassKeel n’écrase jamais l’une par l’autre en silence. Il affiche les deux copies et vous laisse choisir, et une copie vide ne remplace jamais les données du cloud.',
    bullets: [
      'Les deux copies sont listées avec l’endroit et le moment de leur modification',
      'Gardez l’une ou l’autre ; l’autre est conservée comme version de conflit, quelle que soit la formule',
      'L’import et l’export de cookies sur un profil fermé attendent la fin de sa synchronisation',
    ],
    shotTitle: 'Sync conflict',
  },
  teams: {
    eyebrow: 'Équipes',
    title: 'Des espaces de travail avec <span class="grad">rôles et sièges</span>',
    lead: 'Créez une équipe, invitez des personnes par e-mail et donnez à chacune exactement l’accès dont elle a besoin. Les membres sont inclus dans votre formule (Pro : 3, Team : 10, Scale : 30), et Team et Scale peuvent en ajouter.',
    bullets: [
      'Droits par groupe et par profil : voir, ouvrir, modifier les réglages, modifier le proxy, exporter les cookies, supprimer, partager',
      'Les actions sensibles ont leurs propres droits : exporter les cookies, voir les mots de passe de proxy',
      'Journal d’audit des connexions, ouvertures et fermetures (qui, quand, depuis quel ordinateur), changements de réglages, exports et changements de droits',
      'Retirer un membre met fin à son accès immédiatement, ferme les profils qu’il détient et renouvelle les clés qu’il pouvait utiliser',
    ],
    shotTitle: 'Profile editor · Access',
  },
  roles: {
    title: 'Les rôles <span class="grad">en un coup d’œil</span>',
    items: [
      ['Owner', 'Tout, y compris la facturation, la cession de l’équipe et la nomination des admins.'],
      ['Admin', 'Tous les profils ; invite des personnes ; change le rôle des managers et des members, et peut les retirer.'],
      ['Manager', 'Travaille avec les groupes et profils qui lui sont attribués ; voit le journal d’audit.'],
      ['Member', 'Ouvre et modifie ce qui lui est attribué, dans la limite de ses droits.'],
    ],
  },
  share: {
    eyebrow: 'Partage et transfert',
    title: 'Partagez ou transférez, <span class="grad">sans mots de passe</span>',
    lead: 'Confiez à quelqu’un un profil avec sa session enregistrée : il l’ouvre et il est déjà connecté, sans jamais voir le mot de passe.',
    share: { file: 'Share profile', eyebrow: 'Partage', title: 'Un accès révocable', text: 'Partagez un profil avec un coéquipier, ou avec n’importe quel autre compte PassKeel hors de votre espace de travail. Le partage est révocable à tout moment ; quand l’accès prend fin, sa copie est supprimée.' },
    transfer: { file: 'Transfer profile', eyebrow: 'Transfert', title: 'Le céder pour de bon', text: 'Cédez un profil à un autre compte, quelle que soit sa formule. Le destinataire l’accepte, et la clé du profil est scellée pour son compte. « Share » et « Transfer » sont directement dans la liste des profils.' },
  },
  plain: {
    title: 'En toute transparence : qui peut lire les données synchronisées',
    text: 'Les données et les clés des profils sont chiffrées sur votre ordinateur, et le serveur ne stocke que du texte chiffré. Pour qu’un mot de passe oublié puisse être réinitialisé par e-mail sans perdre vos profils, le service conserve aussi une copie de récupération scellée de la clé de votre compte, sous une clé gardée à part de la base de données et de ses sauvegardes, et utilisée uniquement pour les réinitialisations. PassKeel pourrait donc techniquement déchiffrer les profils synchronisés ; nous préférons vous le dire d’emblée. Les profils réglés sur « Uniquement sur cet ordinateur » ne nous parviennent jamais. <a href="{security}" class="link">Détails sur la sécurité</a>.',
  },
};

export default syncTeams;
