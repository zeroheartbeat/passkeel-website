// Support page strings, French ("vous"). Same shape as en.ts. Labels of the PassKeel app (English only) are quoted
// as the app shows them.
import type { SupportStrings } from './en';

const support: SupportStrings = {
  meta: {
    title: 'Support',
    description: 'De l’aide pour PassKeel et le navigateur Keel : cherchez dans la documentation, envoyez un paquet de diagnostic ou contactez l’équipe.',
  },
  hero: {
    eyebrow: 'Ressources et support',
    title: 'Comment pouvons-nous <span class="grad">vous aider ?</span>',
    lead: 'Documentation, guides pour bien démarrer, notes de version et contacts du support pour PassKeel et le navigateur Keel. Nous lisons chaque message.',
    searchLabel: 'Rechercher dans l’aide PassKeel',
    searchPlaceholder: 'Rechercher, par ex. proxy, synchronisation, Selenium',
    searchButton: 'Rechercher',
    mailSubject: 'Support%20PassKeel',
    quick: { mail: 'Support par e-mail', start: 'Bien démarrer', downloads: 'Téléchargements' },
  },
  docs: {
    eyebrow: 'Documentation',
    title: 'Documentation d’aide',
    lead: 'Choisissez un produit pour commencer, avec des guides et la référence.',
    groups: [
      { title: 'PassKeel', links: [['Bien démarrer', '/docs/getting-started'], ['Référence de l’API locale', '/docs/local-api'], ['SDK', '/docs/sdks'], ['Automatisation', '/docs/automation'], ['FAQ', '/docs/faq'], ['Toutes les fonctionnalités', '/products']] },
      { title: 'Keel Browser', links: [['Présentation', '/products/keel-browser'], ['Configuration requise', '/products/keel-browser#requirements'], ['Télécharger Keel', '/download#keel'], ['Notes de version', '/release-notes#keel']] },
      { title: 'Compte et données', links: [['Gérer l’abonnement', '/account'], ['Sécurité', '/security'], ['Politique de confidentialité', '/privacy'], ['Télémétrie', '/telemetry']] },
      { title: 'Politiques', links: [['Politique de support', '/support/policy'], ['Utilisation acceptable', '/aup'], ['Conditions d’utilisation', '/terms'], ['Politique relative aux cookies', '/cookies']] },
    ],
  },
  bundle: {
    eyebrow: 'L’aide la plus rapide',
    title: 'Envoyez un <span class="grad">paquet de diagnostic</span>',
    text: 'Dans PassKeel, ouvrez la page <b class="text-ink">Logs</b> (ou <b class="text-ink">Show log</b> sur un profil) et choisissez <b class="text-ink">Create a support bundle</b>. Vous obtenez un fichier ZIP avec les informations système, les journaux de PassKeel et du navigateur et les rapports de plantage, sans clés d’API, jetons, mots de passe ni identifiants de proxy.',
    attach: 'Joignez-le à votre e-mail à {mail}',
    version: '<b class="text-ink">Settings › About › Copy version details</b> copie cinq lignes : application, service d’arrière-plan, navigateur, formule et build de Windows',
    abuse: 'Les signalements d’abus vont à {abuse}',
    button: 'Support par e-mail',
    shotTitle: 'PassKeel · Logs',
    shotNote: 'Secrets retirés',
  },
  fixes: {
    eyebrow: 'Solutions courantes',
    title: 'Les réponses rapides d’abord',
    lead: 'Les problèmes les plus fréquents, et ce qu’il faut faire.',
    items: [
      { q: 'Un profil ne s’ouvre pas', a: 'Lisez la boîte de dialogue : elle indique la cause et propose une solution (« Fix it for me », « Edit proxy », « Retry »). Les « Details » contiennent le code de sortie et le journal du navigateur.' },
      { q: '« Ouvert sur un autre ordinateur »', a: 'Demandez-le : votre propre ordinateur le cède aussitôt ; celui d’un coéquipier le fait quand il le ferme, ou après 10 minutes sans saisie.' },
      { q: 'La vérification du proxy échoue', a: 'Vérifiez le format de l’adresse et les identifiants dans l’écran « Proxies », puis relancez « Check ». Certains fournisseurs n’acceptent que des adresses IP autorisées.' },
      { q: 'Des profils manquent sur un nouvel ordinateur', a: 'Vérifiez que vous êtes connecté au même compte ; PassKeel cherche les nouveaux profils peu après le démarrage puis toutes les 5 minutes, ou utilisez « Check for new profiles ».' },
      { q: 'Où télécharger PassKeel ?', a: 'Depuis le Microsoft Store : utilisez le badge « Télécharger à partir de Microsoft Store » de la <a class="link" href="{download}">page de téléchargement</a>, ou lancez <code>{winget}</code>. Le Store installe les mises à jour automatiquement. Installé avec l’ancien programme d’installation ? Consultez <a class="link" href="{moving}">le passage à la version du Store</a>.' },
    ],
  },
  resources: {
    eyebrow: 'Ressources',
    title: 'Ressources d’apprentissage <span class="grad">et de support</span>',
    learn: { title: 'Apprendre', links: [['Documentation', '/docs'], ['Blog', '/blog'], ['Notes de version', '/release-notes'], ['FAQ', '/docs/faq']] },
    essentials: { title: 'L’essentiel du support', links: [['Nous contacter', '/contact'], ['Politique de support', '/support/policy'], ['Sécurité', '/security'], ['Gérer l’abonnement', '/account']] },
    downloads: { title: 'Téléchargements', links: [['PassKeel pour Windows', '/download'], ['Keel Browser', '/download#keel'], ['Configuration requise', '/download#requirements'], ['Toutes les versions', '/release-notes']] },
  },
};

export default support;
