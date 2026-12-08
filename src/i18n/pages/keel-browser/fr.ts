// Keel Browser product page strings, French ("vous"). Same shape as en.ts. Keel's own menus follow the Windows
// language (Chromium translations), so its settings paths are written as a French Keel shows them.
import type { KeelBrowserStrings } from './en';

const keelBrowser: KeelBrowserStrings = {
  meta: {
    title: 'Keel Browser',
    description: 'Keel est notre navigateur pour Windows basé sur Chromium 160 : économiseur de mémoire activé par défaut, Gemini, Lens, Shopping et Topics désactivés, et le moteur de PassKeel. Gratuit dans le Microsoft Store, version {version}.',
  },
  hero: {
    area: 'Navigateur',
    crumb: 'Keel Browser',
    title: 'Un Chromium plus discret,<br class="hidden sm:block" /> <span class="grad">conçu pour de nombreux onglets</span>',
    lead: 'Keel est notre propre navigateur, construit à partir de Chromium 160. Les onglets inactifs se mettent en veille par défaut, Gemini, Lens, Shopping et les Topics de la Privacy Sandbox sont désactivés, et c’est le moteur dans lequel s’exécute chaque profil PassKeel.',
    checks: ['Chromium 160', 'Windows 10 et 11, 64 bits', 'Gratuit', 'Microsoft Store'],
    tabs: [
      { label: 'Nouvel onglet', title: 'Page Nouvel onglet', desc: 'Un profil neuf, avec le bouton « Personnaliser Keel ».' },
      { label: 'Navigation', title: 'La navigation au quotidien', desc: 'Les onglets, la barre d’outils et une page web ordinaire.' },
      { label: 'Économiseur de mémoire', title: 'Réglages de l’économiseur de mémoire', desc: 'Activé par défaut ; choisissez la rapidité de mise en veille des onglets.', tag: 'Paramètres › Performances' },
      { label: 'À propos', title: 'À propos de Keel', desc: 'La version que vous utilisez.', tag: 'Paramètres › À propos de Keel' },
    ],
    stats: ['<b class="text-ink">Chromium</b> 160.0.8180.0', '<b class="text-ink">Microsoft</b> Store', 'Mises à jour <b class="text-ink">automatiques</b>', '<b class="text-ink">Aucun</b> service'],
    requirements: 'Configuration requise',
  },
  why: {
    eyebrow: 'Pourquoi Keel',
    title: 'Trois choses que <span class="grad">Keel fait autrement</span>',
    lead: 'Il repose sur Chromium : les sites fonctionnent comme dans Chrome. Ce qui change, c’est ce qui s’exécute par défaut.',
    sleep: ['Des onglets qui dorment', 'L’économiseur de mémoire est actif dès le premier démarrage. Les onglets inactifs sont déchargés et reviennent d’un clic, grisés dans la barre d’onglets pour que vous les repériez.'],
    quiet: ['Plus discret par défaut', 'Gemini, le service de modèles d’IA sur l’appareil de Google, Shopping, Lens et les Topics de la Privacy Sandbox sont retirés ou désactivés. Ni statistiques d’utilisation ni rapports de plantage par défaut.'],
    fixes: ['Des corrections qui comptent', 'Les menus, bulles et fenêtres contextuelles s’ouvrent sur le bon écran en mode étendu : un bug de Chromium que nous avons trouvé et corrigé pour nos propres utilisateurs.'],
  },
  memory: {
    eyebrow: 'Économiseur de mémoire',
    title: 'Les onglets inactifs <span class="grad">se mettent en veille</span>',
    lead: 'Keel est livré avec l’économiseur de mémoire activé. Les onglets inutilisés depuis un moment sont déchargés, ce qui libère leur mémoire, et se rechargent quand vous y revenez.',
    bullets: [
      'Les onglets en veille se repèrent facilement : un titre atténué et une icône grise et pâlie',
      'Les sites à fil d’actualité (YouTube, Reddit, X, Facebook, Instagram, LinkedIn, TikTok) attendent cinq fois plus longtemps avant de se mettre en veille',
      'Quand un onglet en veille revient, Keel restaure la position de défilement sur la plupart des sites',
      'Réglez la rapidité de mise en veille, ou désactivez-la, dans Paramètres › Performances',
    ],
    shotTitle: 'Keel · onglets en veille',
    shotNote: 'Économiseur de mémoire',
    callout: ['−75 % de mémoire', 'onglets en arrière-plan, test de 12 minutes*'],
    footnote: '*Notre test d’onglets en arrière-plan : la mémoire privée est passée d’environ 2,6 Go à environ 590 Mo en 12 minutes à mesure que les onglets étaient déchargés, avec un délai de déchargement ramené à 5 minutes pour le test. Avec 10 sites ouverts et rien de déchargé, Keel utilisait un peu moins de mémoire que Chrome et Edge (2,27 Go, 2,33 Go, 2,64 Go) ; au repos avec un seul onglet, Edge en utilisait moins.',
  },
  privacy: {
    eyebrow: 'Plus discret par défaut',
    title: 'Moins de choses <span class="grad">en arrière-plan</span>',
    lead: 'Keel conserve la plateforme web de Chromium et retire ou désactive les fonctions Google que la plupart des gens n’ont jamais demandées.',
    bullets: [
      'Retirés du build : les ressources Gemini, le service de modèles d’IA sur l’appareil, la RV et la RA, l’hôte Chrome Remote Desktop, Cast et les sous-titres instantanés',
      'Désactivés : Gemini dans Chrome, les Topics et l’attribution reporting de la Privacy Sandbox, les suggestions et téléchargements de modèles d’Optimization Guide, Shopping et Lens',
      'Connexion Google désactivée par défaut ; ni statistiques d’utilisation ni rapports de plantage, sauf si vous les activez',
      'Lecture H.264, AAC et MP3 incluse ; Widevine se télécharge de lui-même après le premier démarrage',
    ],
    shotTitle: 'Keel · menu',
  },
  monitors: {
    eyebrow: 'Plusieurs écrans',
    title: 'Les menus s’ouvrent <span class="grad">sur le bon écran</span>',
    lead: 'Avec des écrans en mode étendu, Chromium pouvait ouvrir menus, bulles et fenêtres contextuelles sur le mauvais écran lorsque la mise à l’échelle était forcée. Keel corrige le problème à la source.',
    bullets: [
      'Lors de notre test à trois écrans, 12 placements de menu sur 12 étaient corrects, contre 2 sur 12 auparavant',
      'Corrigé dans le code d’affichage : menus, bulles, fenêtres contextuelles et positions de fenêtres en bénéficient tous',
      'La ligne du profil dans le menu de l’application affiche le nom propre du profil',
    ],
    link: 'Notes de version de Keel',
    shotTitle: 'Keel',
  },
  engine: {
    eyebrow: 'Au cœur de PassKeel',
    title: 'Keel Engine : <span class="grad">le build qu’utilise PassKeel</span>',
    lead: 'Chaque profil PassKeel s’exécute dans Keel Engine, un build du même code doté d’un mode géré conçu pour les gestionnaires de profils. Il se présente comme un Chromium ordinaire, si bien qu’un profil peut s’annoncer comme Chrome ou Edge de façon cohérente.',
    cards: [
      ['Réglages appliqués nativement', 'Les réglages d’un profil atteignent les processus du navigateur, du réseau, du GPU et des pages avant la première navigation, dans chaque frame, fenêtre contextuelle et worker. Aucune extension, aucun script injecté, aucune surcharge DevTools.'],
      ['Des secrets uniquement par un canal privé', 'Les mots de passe de proxy et la clé de stockage du profil parviennent au moteur par un canal (pipe) privé, jamais dans un fichier ni sur la ligne de commande.'],
      ['Aucun port de débogage', 'En mode géré, le moteur refuse les ports de débogage à distance. Vos outils se connectent via le pont de PassKeel, protégé par jeton.'],
      ['Routage strict par le proxy', 'Avec un proxy défini, rien ne se replie sur une connexion directe, les noms d’hôte sont résolus via le proxy, et l’UDP qui ne peut pas y passer est bloqué.'],
      ['Contrôles de cohérence', 'Les réglages contradictoires sont refusés avec une erreur claire, plutôt que de produire une identité à moitié réelle.'],
      ['Diffusion native des saisies', 'Le synchroniseur de fenêtres utilise la capture et la relecture des saisies propres au moteur, plus rapides et plus fiables qu’une saisie scriptée.'],
    ],
    anyTitle: 'Un profil garde son appareil sur chaque ordinateur',
    anyText: 'Depuis le moteur r4, un profil conserve le GPU qu’il annonce lorsqu’il s’ouvre sur un ordinateur doté d’un autre matériel graphique, et PassKeel peut ouvrir un profil macOS sous Windows si vous l’autorisez. Le rendu reste assuré par le GPU de cet ordinateur, et les polices, emoji et contrôles de formulaire restent ceux de l’hôte.',
    stats: [['r4', 'son propre GPU partout'], ['r3', 'autre système sur option'], ['160', 'version de Chromium'], ['0', 'port de débogage']],
    link: 'Comment PassKeel utilise le moteur pour les empreintes',
  },
  req: {
    eyebrow: 'Configuration requise',
    title: 'Fonctionne sous <span class="grad">Windows 10 et 11</span>',
    items: ['Windows 10 (version 2004 ou ultérieure) ou Windows 11, 64 bits (x64)', 'S’installe depuis le Microsoft Store pour votre compte Windows, sans droits d’administrateur', 'Ne se définit pas comme navigateur par défaut et n’ajoute ni service ni tâche planifiée', 'Le Microsoft Store le maintient à jour', 'Désinstallez-le dans Paramètres › Applications'],
    goodTitle: 'Bon à savoir',
    good: [
      'Vous voulez Keel comme navigateur par défaut ? Choisissez-le dans Paramètres de Windows › Applications › Applications par défaut.',
      'Les fonctions qui nécessitent les clés d’API de Google (connexion, Traduction, reconnaissance vocale sur serveur, localisation par le réseau) ne fonctionnent pas.',
      'Les mises à jour arrivent automatiquement par le Microsoft Store.',
    ],
  },
  get: {
    title: 'Téléchargez <span class="grad-cyan">Keel {version}</span>',
    sub: 'Version {version} · Windows 10 et 11, 64 bits · gratuit dans le Microsoft Store',
    releaseNotes: 'Notes de version',
  },
  faq: {
    title: 'Questions fréquentes',
    lead: 'Keel, Keel Engine et PassKeel, en termes simples.',
    items: [
      { q: 'Keel est-il le navigateur qu’utilise PassKeel ?', a: 'Même code, deux builds. <b>Keel</b> est le navigateur à part entière, que vous pouvez installer seul. <b>Keel Engine</b> est le build que PassKeel lance pour les profils ; il se présente comme un Chromium ordinaire et ajoute le mode géré dont PassKeel a besoin. PassKeel installe son propre moteur : vous n’avez donc pas besoin de Keel pour utiliser PassKeel.' },
      { q: 'Quelle version de Chromium ?', a: 'Chromium 160.0.8180.0. Le build actuel du navigateur est {version}.' },
      { q: 'Où obtenir Keel ?', a: 'Dans le Microsoft Store : utilisez le badge « Télécharger à partir de Microsoft Store » de cette page, ou cherchez Keel Browser dans l’application Store. Depuis un terminal : <code>{winget}</code>. Le Store maintient Keel à jour.' },
      { q: 'Se synchronise-t-il avec un compte Google ?', a: 'Non. La connexion Google est désactivée par défaut, et les services Google qui nécessitent les clés d’API de Google (connexion, Traduction, reconnaissance vocale sur serveur, localisation par le réseau) ne fonctionnent pas dans Keel.' },
      { q: 'Puis-je regarder des vidéos protégées ?', a: 'Widevine est activé et se télécharge de lui-même quelques minutes après le premier démarrage. La protection au niveau matériel (utilisée par certains services pour leurs plus hautes résolutions) n’est pas disponible.' },
      { q: 'Et macOS et Linux ?', a: 'Uniquement Windows 10 et 11 (64 bits) pour l’instant. macOS et Linux sont prévus.' },
    ],
  },
  cta: {
    title: 'Adoptez <span class="grad">Keel</span> sous Windows',
    lead: 'Gratuit dans le Microsoft Store. Installez-le à côté de votre navigateur actuel ; il ne modifie pas vos réglages par défaut.',
  },
};

export default keelBrowser;
