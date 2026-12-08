// Automation & API product page strings, French ("vous"). Same shape as en.ts.
import type { AutomationStrings } from './en';

const automation: AutomationStrings = {
  meta: {
    title: 'Automatisation et API',
    description: 'Synchroniseur de fenêtres, enregistreur sans code avec planifications, API HTTP locale avec SDK Python et Node.js, et connexions Puppeteer, Playwright et Selenium aux profils PassKeel.',
  },
  hero: {
    area: 'Automatisation et API',
    title: 'Pilotez de nombreux profils,<br class="hidden sm:block" /> <span class="grad">à la main ou par script</span>',
    lead: 'Répétez vos actions dans plusieurs fenêtres avec le synchroniseur, enregistrez et planifiez des tâches sans code, ou connectez vos propres scripts via l’API locale.',
    checks: ['Synchroniseur de fenêtres', 'Enregistreur sans code', 'API HTTP locale', 'Puppeteer, Playwright, Selenium'],
    tabs: [
      { label: 'Synchroniseur', title: 'Synchroniseur de fenêtres', desc: 'Une fenêtre principale et des fenêtres suiveuses ; les actions sont rejouées dans chacune.', tag: 'Synchronizer' },
      { label: 'Enregistreur', title: 'Enregistreur', desc: 'Les étapes enregistrées, modifiables par leur nom.', tag: 'Automation › Recorder' },
      { label: 'Planifications', title: 'Planifications', desc: 'Exécutions par intervalle ou expression cron.', tag: 'Automation › Schedules' },
      { label: 'API', title: 'API locale', desc: 'Clés d’API et informations de connexion.', tag: 'Settings › API' },
    ],
    stats: ['<b class="text-ink">0,6 ms</b> de délai médian du synchroniseur', '<b class="text-ink">127.0.0.1</b>:50325', '<b class="text-ink">2</b> SDK', '<b class="text-ink">0</b> port de débogage'],
    apiRef: 'Référence de l’API locale',
  },
  ways: {
    eyebrow: 'Trois façons d’automatiser',
    title: 'Choisissez le niveau <span class="grad">adapté à la tâche</span>',
    synchronizer: ['Synchroniseur', 'Faites-le une fois à la main, et chaque fenêtre suiveuse fait de même, grâce à la diffusion native des saisies de Keel.'],
    recorder: ['Enregistreur', 'Enregistrez les étapes une fois, modifiez-les par leur nom, et exécutez-les sur de nombreux profils avec des variables CSV et des planifications.'],
    api: ['API locale', 'SDK Python et Node.js, OpenAPI, et connexions CDP ou WebDriver pour les outils que vous utilisez déjà.'],
  },
  sync: {
    eyebrow: 'Synchroniseur de fenêtres',
    title: 'Une seule fois, <span class="grad">dans de nombreuses fenêtres</span>',
    lead: 'Choisissez une fenêtre principale et des fenêtres suiveuses. Les clics, la saisie, le défilement, les onglets et la navigation dans la fenêtre principale sont rejoués dans chaque suiveuse, grâce à la diffusion native des saisies de Keel.',
    bullets: [
      'Délai ajouté mesuré : 0,6 ms en médiane et 3 ms au 95ᵉ centile avec 5 fenêtres suiveuses',
      'Un texte différent par fenêtre, saisi dans le champ actif, pour les formulaires qui exigent des valeurs uniques',
      'Délai entre les touches, pause et reprise ; les suiveuses prennent la taille de la fenêtre principale au démarrage',
      'Disposer les fenêtres en grille sur l’écran choisi, en cascade, ou les redimensionner toutes',
      'Inclus dans chaque formule, Free comprise',
    ],
    shotTitle: 'Synchroniseur',
    callout: ['0,6 ms', 'de délai médian, 5 suiveuses'],
  },
  recorder: {
    eyebrow: 'Automatisation sans code',
    title: 'Enregistrez, modifiez, <span class="grad">exécutez partout</span>',
    lead: 'Enregistrez clics, saisies, navigation et attentes dans un profil. Modifiez les étapes par leur nom. Puis exécutez l’enregistrement sur de nombreux profils.',
    bullets: [
      'Exécution sur plusieurs profils avec limite de parallélisme, délais et variables issues d’un fichier CSV (une ligne par profil)',
      'Les profils fermés sont ouverts pour l’exécution puis refermés',
      'Journaux et captures d’écran pour chaque profil à chaque exécution',
      'Planifications par intervalle ou expression cron, tant que PassKeel est lancé',
      'Chaque formule, Free comprise, exécute sur de nombreux profils et dispose des planifications',
    ],
    shotTitle: 'Planifications',
  },
  api: {
    eyebrow: 'API locale et SDK',
    title: 'Une API HTTP <span class="grad">sur votre propre ordinateur</span>',
    lead: 'Le service d’arrière-plan de PassKeel expose une API sur 127.0.0.1 (port 50325 par défaut). Elle liste, crée, modifie, ouvre et ferme des profils, gère les proxys et les groupes, et diffuse des événements via un WebSocket.',
    bullets: [
      'Clés d’API par utilisateur, envoyées dans <code>X-Api-Key</code> ; débit limité ; les requêtes de pages web sans clé valide sont refusées',
      'Décrite en OpenAPI, servie par l’application à <code>/openapi.json</code>',
      'SDK Python (3.9+, bibliothèque standard uniquement) et Node.js (18+, sans dépendance d’exécution) couvrant chaque opération',
      'Les ouvertures headless présentent la même identité qu’une fenêtre',
    ],
    link: 'Lire la référence de l’API',
    codeComments: ['// lit PASSKEEL_API_KEY', '// fermé et enregistré ensuite'],
  },
  tools: {
    title: 'Vos outils habituels <span class="grad">se connectent comme d’habitude</span>',
    lead: 'Keel n’ouvre jamais de port de débogage. À la place, ouvrir un profil via l’API renvoie des informations de connexion avec un jeton de session impossible à deviner, servies par le pont de PassKeel.',
    items: [
      ['Puppeteer', '<code>puppeteer.connect({ browserWSEndpoint })</code> avec le point de terminaison renvoyé par l’API'],
      ['Playwright', '<code>chromium.connectOverCDP(endpoint)</code>, depuis Node.js ou Python'],
      ['Selenium', 'Une URL WebDriver distante pour le pilote standard <code>Remote</code> de Selenium ; PassKeel lance pour vous le chromedriver correspondant'],
      ['Tout client CDP', 'Points de terminaison compatibles Chrome <code>/json/version</code>, <code>/json/list</code>, <code>/json/new</code> et WebSocket'],
    ],
    shotTitle: 'Settings · API',
    note: 'Le pont bloque les commandes qui modifieraient les réglages de lancement d’un profil ou fermeraient le navigateur à l’insu de PassKeel ; tout le reste est le Chrome DevTools Protocol standard. Brancher une automatisation ne change aucune valeur visible par un site, et les onglets automatisés ne sont pas mis en veille pour économiser la mémoire.',
  },
};

export default automation;
