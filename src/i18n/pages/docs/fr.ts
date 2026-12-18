import type { DocsHomeStrings } from './en';

const docsHome: DocsHomeStrings = {
  meta: {
    title: 'Documentation',
    description: 'Documentation de PassKeel : installation, profils et empreintes, proxys, synchronisation cloud, équipes, automatisation, API locale, dépannage et FAQ.',
  },
  hero: {
    eyebrow: 'Docs',
    title: '<span class="grad">Documentation</span> de PassKeel',
    lead: 'Installez PassKeel, configurez vos profils et vos proxys, synchronisez-les et partagez-les, et automatisez-les depuis vos propres scripts.',
    crumb: 'Docs',
  },
  search: { label: 'Rechercher dans la documentation', placeholder: 'Rechercher dans les docs…', button: 'Rechercher' },
  start: {
    eyebrow: 'Commencer ici',
    title: 'Votre premier profil <span class="grad">en dix minutes</span>',
    shotTitle: 'Nouveau profil de navigateur',
  },
  guides: {
    eyebrow: 'Guides',
    title: 'Tout ce que fait PassKeel, <span class="grad">étape par étape</span>',
  },
  dev: {
    eyebrow: 'Pour les développeurs',
    title: 'Automatisez avec <span class="grad">l’API locale</span>',
    text: 'Créez une clé d’API dans l’application, puis utilisez le SDK Python ou Node.js, ou connectez Puppeteer, Playwright ou Selenium à n’importe quel profil. Chaque point de terminaison figure dans la référence.',
    shotTitle: 'Réglages · API',
    guide: 'Guide de l’API locale',
    reference: 'Référence des points de terminaison',
    sdks: 'SDK',
  },
  help: {
    troubleshooting: { title: 'Dépannage', text: 'Les messages qu’affiche PassKeel, ce qu’ils signifient et comment résoudre le problème.' },
    faq: { title: 'FAQ', text: 'Des réponses courtes sur la synchronisation, les empreintes, les proxys, les formules et les plateformes.' },
    releaseNotes: { title: 'Notes de version', text: 'Ce qui a changé dans chaque build de PassKeel et de Keel.' },
  },
};

export default docsHome;
