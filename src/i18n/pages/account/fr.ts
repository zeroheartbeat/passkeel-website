import type { AccountStrings } from './en';

// App labels (Account, Forgot password?, delete account) stay as the app shows them.
const account: AccountStrings = {
  meta: {
    title: 'Gérer votre abonnement',
    description: 'Achetez une formule PassKeel avec l’adresse e-mail de votre compte PassKeel ; la formule est liée à l’adresse e-mail. Modifiez-la ou résiliez-la dans le portail client de Polar.',
  },
  hero: {
    eyebrow: 'Compte',
    title: 'Gérer votre <span class="grad">formule PassKeel</span>',
    lead: 'Votre formule est liée à l’adresse e-mail avec laquelle vous payez. Les comptes se créent dans l’application PassKeel ; les abonnements se gèrent dans le portail client de Polar.',
    crumb: 'Gérer l’abonnement',
  },
  billing: {
    title: 'Gérer votre abonnement',
    steps: [
      '<b class="text-ink">Achetez sur la <a href="{pricing}" class="link">page des tarifs</a></b> avec l’adresse e-mail de votre compte PassKeel. Vous saisissez l’adresse e-mail lors du paiement chez Polar ; aucune connexion n’est nécessaire ici.',
      '<b class="text-ink">La formule suit l’adresse e-mail.</b> Si un compte existe avec cette adresse, il passe à la nouvelle formule en quelques secondes, et l’application la prend en compte lors de sa prochaine vérification auprès du serveur.',
      '<b class="text-ink">Nouvelle adresse e-mail ?</b> Installez PassKeel depuis le Microsoft Store et créez votre compte dans l’application avec cette même adresse ; la formule est appliquée dès que vous avez confirmé l’adresse.',
    ],
    portalButton: 'Gérer l’abonnement',
    download: 'Télécharger PassKeel',
    note: 'Pour modifier ou résilier un abonnement, écrivez à <a href="mailto:support@passkeel.com" class="link">support@passkeel.com</a> depuis l’adresse e-mail avec laquelle vous avez payé.',
    noteWithPortal: '« Gérer l’abonnement » ouvre le portail client de Polar : connectez-vous avec l’adresse e-mail avec laquelle vous avez payé (par code à usage unique), puis modifiez ou résiliez votre formule et consultez vos factures.',
  },
  cards: [
    { title: 'Modifier ou résilier une formule', text: 'Dans le portail client de Polar : connectez-vous avec l’adresse e-mail avec laquelle vous avez payé (vous recevez un code à usage unique). Après une résiliation, vous gardez votre formule jusqu’à la fin de la période payée, puis vous passez à la formule Free. Rien n’est supprimé.' },
    { title: 'Reçus et factures', text: 'Polar, notre prestataire de paiement et revendeur officiel (merchant of record), vous envoie vos reçus par e-mail. Les factures se trouvent aussi dans le portail client.' },
    { title: 'Acheté deux fois, ou avec la mauvaise adresse e-mail ?', text: 'Écrivez à <a href="mailto:support@passkeel.com" class="link">support@passkeel.com</a>. Nous remboursons les achats en double et pouvons transférer une formule vers le bon compte.' },
    { title: 'Votre compte se gère dans l’application', text: 'Ouvrez <b>Account</b> depuis le menu (ou Ctrl+9) : adresse e-mail et vérification, formule et utilisation, vos ordinateurs, sessions de connexion, connexion en deux étapes et suppression du compte.' },
    { title: 'Mot de passe oublié', text: 'Choisissez <b>Forgot password?</b> sur la page de connexion de l’application. Nous vous envoyons par e-mail un lien à usage unique ; vos profils synchronisés restent utilisables après la réinitialisation.' },
    { title: 'Supprimer votre compte', text: 'Dans l’application : Account &gt; delete account. Un délai de grâce de 7 jours s’applique ; ensuite, vos données sont effacées et les profils synchronisés deviennent illisibles. Résiliez d’abord tout abonnement payant, dans le portail client.' },
  ],
};

export default account;
