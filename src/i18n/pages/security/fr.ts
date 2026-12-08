// Security page strings, French ("vous"). Same shape as en.ts.
import type { SecurityStrings } from './en';

const security: SecurityStrings = {
  meta: {
    title: 'Sécurité',
    description: 'Comment PassKeel protège vos profils, vos clés et votre compte : chiffrement avant l’envoi, secrets protégés par Windows, profils verrouillés par PIN, et comment signaler une faille.',
  },
  hero: {
    eyebrow: 'Sécurité',
    title: 'Comment vos données <span class="grad">sont protégées</span>',
    lead: 'PassKeel conserve des sessions connectées, ce qui en fait une cible intéressante. Voici, sans détour, ce que nous faisons pour y répondre, y compris le compromis que nous avons choisi.',
    crumb: 'Sécurité',
  },
  statements: [
    ['Chiffré avant l’envoi', 'Les données et les clés des profils sont chiffrées sur votre ordinateur (AES-GCM) avant la synchronisation. Nos serveurs ne stockent que du texte chiffré : une simple copie de notre base de données ne permettrait pas de lire vos profils.'],
    ['Votre mot de passe n’est jamais envoyé', 'Votre mot de passe sert à dériver vos clés sur votre ordinateur (Argon2id). Le serveur ne reçoit qu’un hachage d’une clé de connexion qui en est dérivée.'],
    ['Réinitialisation par e-mail, en toute transparence', 'Pour que vous puissiez réinitialiser un mot de passe oublié sans perdre vos profils, le service conserve une copie de récupération scellée de la clé de votre compte, sous une clé gardée à part de la base de données et de ses sauvegardes, et utilisée uniquement pour les réinitialisations. Chaque réinitialisation est journalisée et vous est signalée par e-mail. PassKeel pourrait donc techniquement déchiffrer les profils synchronisés.'],
    ['Secrets protégés par Windows', 'Les clés de stockage, mots de passe de proxy, clés d’API et jetons présents sur votre ordinateur sont chiffrés et protégés par la protection des données de Windows.'],
    ['Profils verrouillés par PIN', 'Verrouillez un profil avec le code PIN à 6 chiffres de votre compte, demandé à chaque ouverture. Masquez des profils tant que le PIN n’est pas saisi.'],
    ['Journaux d’activité et d’audit', 'Chaque modification, ouverture, export et import sur votre ordinateur est journalisé. Les équipes disposent d’un journal d’audit des connexions, ouvertures et fermetures, exports et changements de droits.'],
  ],
  appTitle: 'Dans l’application',
  app: [
    'L’API locale n’écoute que sur 127.0.0.1, exige une clé d’API et refuse les requêtes de pages web qui n’en ont pas',
    'Le moteur du navigateur n’ouvre aucun port de débogage ; l’automatisation passe uniquement par le pont de PassKeel, protégé par jeton',
    'Les mots de passe de proxy et les clés de stockage n’atteignent le navigateur que par un canal privé, jamais par un fichier ni par la ligne de commande',
    'Les mises à jour sont signées et vérifiées avant installation, avec retour automatique en arrière en cas d’échec',
    'Retirer un membre d’une équipe renouvelle les clés des profils auxquels il avait accès',
    'Connexion en deux étapes avec une application d’authentification (TOTP)',
  ],
  serversTitle: 'Sur nos serveurs',
  servers: [
    'Serveurs dans l’Union européenne (Francfort, Allemagne)',
    'Chiffrement en transit et au repos ; sauvegardes chiffrées conservées jusqu’à 30 jours',
    'Aucune donnée de profil en clair n’est envoyée au serveur',
    'Les profils réglés sur « Uniquement sur cet ordinateur » ne nous parviennent jamais',
    'Pour la sécurité, la prévention des abus et les demandes légales, nous enregistrons quel ordinateur et quelle adresse réseau un compte utilise, comme décrit dans la politique de confidentialité ; jamais votre navigation ni le contenu de vos profils',
  ],
  privacyLink: 'Lire la politique de confidentialité',
  report: {
    title: 'Signaler une <span class="grad">faille</span>',
    text: 'Si vous pensez avoir trouvé un problème de sécurité dans PassKeel, le moteur Keel ou nos serveurs, écrivez à {mail} avec « Security report » dans l’objet. Indiquez les étapes pour le reproduire et la version testée (dans l’application : Settings &gt; About &gt; Copy version details).',
    rules: [
      'Merci de nous laisser un délai raisonnable pour corriger le problème avant de le rendre public.',
      'N’accédez pas aux données d’autrui, ne dégradez pas le service et ne testez pas sur des comptes qui ne sont pas les vôtres.',
      'Nous accuserons réception de votre signalement et vous tiendrons informé.',
    ],
    note: 'Nous prévoyons un audit de sécurité indépendant avant la disponibilité générale. Nous n’affichons aucune certification que nous ne détenons pas.',
  },
};

export default security;
