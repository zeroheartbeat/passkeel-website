// Fingerprint & leak check page strings, French ("vous"). Same shape as en.ts.
import type { FingerprintCheckStrings } from './en';

const fingerprintCheck: FingerprintCheckStrings = {
  meta: {
    title: 'Test d’empreinte et de fuites du navigateur, gratuit',
    description: 'Test gratuit d’empreinte et de fuites du navigateur : compare votre IP, votre fuseau horaire et votre langue à votre localisation, détecte les fuites WebRTC, analyse canvas et WebGL, les traces d’automatisation et la cohérence du user agent. S’exécute dans votre navigateur ; rien n’est conservé.',
  },
  hero: {
    eyebrow: 'Outil gratuit',
    title: 'Test d’empreinte <span class="grad">et de fuites du navigateur</span>',
    lead: 'Voyez ce que voient les sites : votre IP et sa localisation, les incohérences de fuseau horaire et de langue, les fuites WebRTC, canvas et WebGL, les traces d’automatisation et la cohérence du user agent. Les vérifications s’exécutent dans votre navigateur.',
  },
  card: {
    title: 'Vérification d’empreinte et de fuites',
    running: 'En cours…',
    pill: 'Vérification de votre navigateur…',
    wait: 'Cela prend quelques secondes (WebRTC attend le serveur STUN).',
    badge: 'Vérification',
  },
  copy: 'Copier les résultats',
  rerun: 'Relancer',
  copied: 'Copié',
  privacy: '<b>Votre vie privée :</b> chaque vérification s’exécute localement, dans votre navigateur. Rien de ce que cette page apprend sur votre empreinte ne nous est envoyé ni n’est conservé, et cette page ne charge aucun outil d’analyse d’audience. La seule requête vers notre serveur est la recherche d’IP : elle voit votre adresse IP (comme tout site que vous visitez), et cette adresse n’est ni conservée ni journalisée. La vérification WebRTC interroge aussi un serveur STUN public (celui de Google) pour connaître votre adresse, la même requête que font les sites de visioconférence.',
  cta: {
    title: 'Vous gérez plusieurs comptes ?',
    text: 'PassKeel donne à chaque profil son propre fuseau horaire et ses langues accordés au proxy, cantonne WebRTC au proxy, donne à chaque profil sa propre identité canvas et GPU, et garde navigator.webdriver désactivé même avec une automatisation branchée. Gratuit jusqu’à 5 profils, toutes les fonctionnalités incluses.',
    button: 'Obtenir PassKeel gratuitement',
  },
  explain: {
    eyebrow: 'Ce que signifient les vérifications',
    title: 'Chaque vérification, et <span class="grad">comment corriger</span>',
    lead: '« OK » signifie que tout ressemble à un navigateur ordinaire. « Info » est bon à savoir, sans être un problème. « Alerte » est inhabituel, et certains sites peuvent le remarquer. « Problème » est une fuite manifeste ou une incohérence qu’aucun appareil réel ne présente.',
    fixLabel: 'Comment corriger :',
    items: {
      ip: {
        what: 'L’adresse que voit chaque site, sa localisation et le réseau auquel elle appartient. L’étiquette « réseau d’hébergement » est un indice tiré d’une liste de réseaux cloud, d’hébergement et de CDN : les sites traitent le trafic qui en provient comme probablement issu d’un VPN ou d’un proxy.',
        fix: 'Pour des comptes censés ressembler à un particulier, utilisez un proxy résidentiel ou mobile plutôt qu’un proxy de datacenter, et un proxy par compte.',
      },
      timezone: {
        what: 'Votre navigateur communique son fuseau horaire à chaque page via JavaScript. Si votre IP est en Allemagne mais que votre horloge est à l’heure de New York, c’est l’un des indices de proxy ou de VPN les plus faciles à repérer.',
        fix: 'Réglez le fuseau horaire du profil de navigateur sur la localisation du proxy. Changez les deux ensemble, et changez le fuseau horaire entièrement : un nom de fuseau qui contredit le décalage de l’horloge est un indice en soi.',
      },
      language: {
        what: 'navigator.languages et l’en-tête Accept-Language listent vos langues préférées. On navigue en anglais partout, donc l’anglais seul n’est pas une alerte ; une langue que personne ne parle dans le pays de l’IP est un signal faible.',
        fix: 'Donnez à chaque profil des langues adaptées au pays de son proxy, en général la langue locale suivie de l’anglais.',
      },
      webrtc: {
        what: 'WebRTC (utilisé pour les appels vidéo) peut découvrir votre adresse publique en interrogeant directement un serveur STUN, hors du proxy. S’il trouve une adresse publique différente de celle que voient les sites, votre vraie IP a fuité.',
        fix: 'Limitez WebRTC au proxy (la stratégie Chromium « disable non-proxied UDP ») ou désactivez-le dans le profil. Ne voir que des noms locaux masqués, ou aucune adresse, est le résultat sûr.',
      },
      canvas: {
        what: 'Une page dessine du texte et des formes sur un canvas caché et calcule l’empreinte (hash) des pixels. Pilotes graphiques, polices et réglages font varier le résultat d’un appareil à l’autre. Un hash unique est normal et n’est pas un problème en soi.',
        fix: 'Il compte quand plusieurs comptes censés être sans lien partagent le même hash. Donnez à chaque profil sa propre identité canvas, stable. Un bruit qui change à chaque lecture est détectable : la stabilité compte aussi.',
      },
      webgl: {
        what: 'WebGL révèle le fabricant et le modèle de votre GPU (le « unmasked renderer ») ainsi que ses limites et son rendu. Un GPU Apple avec un user agent Windows, ou un renderer Direct3D sur un Mac, n’existe pas sur un appareil réel.',
        fix: 'Gardez le GPU annoncé cohérent avec le système d’exploitation que le navigateur déclare, et identique pour un profil à chaque ouverture.',
      },
      automation: {
        what: 'navigator.webdriver vaut true quand un navigateur est piloté par Selenium, Puppeteer ou Playwright avec les réglages par défaut. Les variables de pilote (comme les clés cdc_ de chromedriver) et un user agent « HeadlessChrome » trahissent aussi l’automatisation.',
        fix: 'Utilisez un navigateur qui masque navigator.webdriver et n’injecte pas de variables de pilote, et n’utilisez pas le mode headless avec un user agent headless. À noter : cette vérification signale aussi nos propres outils de test, qui utilisent un navigateur headless.',
      },
      useragent: {
        what: 'Les navigateurs Chromium se décrivent de trois façons : la chaîne User-Agent, navigator.platform et les User-Agent Client Hints (navigator.userAgentData). Un sélecteur de user agent ne modifie généralement que la première.',
        fix: 'Changez toute l’identité d’un bloc, pour que le système d’exploitation, la version et l’indicateur mobile concordent partout.',
      },
      hardware: {
        what: 'Taille d’écran, ratio de pixels, profondeur de couleur, threads de processeur et mémoire de l’appareil. Les navigateurs ne signalent la mémoire qu’entre 0,25 et 32 Go, en puissances de deux : une valeur comme 6 Go ne peut pas venir d’un vrai navigateur.',
        fix: 'Utilisez des combinaisons réalistes : une taille d’écran courante pour l’appareil annoncé, un ratio de pixels assorti et des valeurs plausibles de processeur et de mémoire.',
      },
    },
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions sur le test',
    items: [
      { q: 'Ce test est-il gratuit ? Faut-il un compte ?', a: 'Oui, il est gratuit et il n’y a rien à créer. Ouvrez la page : les vérifications se lancent d’elles-mêmes.' },
      { q: 'Quelles données cette page envoie-t-elle ou conserve-t-elle ?', a: 'Chaque vérification s’exécute localement, dans votre navigateur, et rien de ce qu’elle mesure ne nous est envoyé ni n’est conservé. Cette page ne charge aucun outil d’analyse d’audience. La seule requête vers notre serveur est la recherche d’IP : elle voit votre adresse IP, comme tout site que vous visitez, et cette adresse n’est ni conservée ni journalisée. La vérification WebRTC interroge aussi un serveur STUN public (celui de Google) pour connaître votre adresse, la même requête que font les sites de visioconférence.' },
      { q: 'Mon hash canvas est unique. Suis-je pisté ?', a: 'Pas pour cette seule raison. Presque chaque appareil produit une image canvas légèrement différente : un hash unique est donc normal. Il devient un problème quand plusieurs comptes censés être sans lien partagent le même hash, car c’est ainsi que les sites les relient.' },
      { q: 'Pourquoi une IP de datacenter donne-t-elle une alerte et non un problème ?', a: 'Beaucoup de gens honnêtes utilisent des VPN et des services cloud. Mais de nombreux sites jugent les réseaux d’hébergement plus risqués : pour des comptes censés ressembler à un particulier, c’est bon à savoir. L’étiquette est un indice tiré d’une liste de réseaux d’hébergement, pas une preuve dans un sens ou dans l’autre.' },
      { q: 'Le test indique que WebRTC n’affiche aucune adresse. Est-ce grave ?', a: 'Non. Cela signifie que WebRTC ne peut pas établir de connexions directes en contournant votre connexion, et ne peut donc pas révéler votre adresse. C’est l’aspect d’un navigateur dont WebRTC est limité au proxy.' },
      { q: 'Pourquoi navigator.webdriver est-il un problème ?', a: 'Les navigateurs le mettent à true quand un logiciel d’automatisation les pilote, et c’est la première chose que lisent les sites. Un navigateur normal renvoie false. Si vous automatisez un navigateur volontairement, utilisez-en un qui le garde à false.' },
      { q: 'Comment corriger une incohérence de fuseau horaire ou de langue ?', a: 'Accordez-les au proxy : le fuseau horaire de sa localisation et les langues qu’on y parle. Les navigateurs anti-détection comme PassKeel règlent les deux pour chaque profil à partir de la localisation de sortie du proxy.' },
      { q: 'Réussir toutes les vérifications signifie-t-il que je suis indétectable ?', a: 'Aucun test ne peut le promettre. Les sites examinent aussi le comportement, les cookies, l’historique du compte et de nombreux signaux qu’une seule page ne voit pas. Ce test repère les fuites et incohérences courantes et faciles à détecter.' },
    ],
    credits: 'Localisation IP : <a class="link" href="https://db-ip.com">IP Geolocation by DB-IP</a>, sous licence <a class="link" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. L’étiquette « réseau d’hébergement » est notre indice, tiré d’une liste de réseaux d’hébergement, cloud et CDN.',
  },
};

export default fingerprintCheck;
