// Proxies product page strings, French ("vous"). Same shape as en.ts.
import type { ProxiesStrings } from './en';

const proxies: ProxiesStrings = {
  meta: {
    title: 'Proxys',
    description: 'Une bibliothèque de proxys HTTP, HTTPS et SOCKS5 : import en masse, noms, vérifications avec IP et localisation de sortie, un proxy par profil, et jamais de repli vers la connexion directe quand un proxy échoue.',
  },
  hero: {
    area: 'Proxys',
    title: 'Apportez vos proxys.<br class="hidden sm:block" /> <span class="grad">PassKeel s’assure qu’ils tiennent parole.</span>',
    lead: 'Ajoutez des proxys de n’importe quel fournisseur, vérifiez-les, nommez-les et attribuez-en un à chaque profil. PassKeel n’est pas un fournisseur de proxys : il garantit que chaque profil passe vraiment par le proxy choisi.',
    checks: ['HTTP, HTTPS et SOCKS5', 'Collez des listes entières', 'IP et localisation de sortie', 'Jamais de repli direct'],
    tabs: [
      { label: 'Liste des proxys', title: 'Tous vos proxys', desc: 'Noms, localisation, état, et nombre de profils qui utilisent chacun.', tag: 'Proxies' },
      { label: 'Ajouter un proxy', title: 'Ajouter ou coller des proxys', desc: 'Un par un ou une liste entière, dans les formats des fournisseurs.', tag: 'Proxies › Add' },
      { label: 'Par profil', title: 'Un proxy pour chaque profil', desc: 'Les valeurs de localisation suivent le proxy attribué.', tag: 'Profile editor › Proxy' },
      { label: 'Thème sombre', title: 'Proxys, thème sombre', desc: 'Le même écran avec le thème sombre de l’application.', tag: 'Settings › Appearance' },
    ],
    stats: ['<b class="text-ink">3</b> types de proxy', '<b class="text-ink">4</b> formats de liste', '<b class="text-ink">1</b> proxy par profil', '<b class="text-ink">0</b> repli direct'],
    first: 'Ajouter votre premier proxy',
  },
  why: {
    eyebrow: 'Pourquoi c’est important',
    title: 'Un proxy auquel vous pouvez <span class="grad">vraiment faire confiance</span>',
    lead: 'Un profil n’est isolé que si sa connexion l’est. PassKeel vérifie le proxy, y accorde le profil, et ne le contourne jamais en silence.',
    library: ['Une seule bibliothèque', 'Tous vos proxys dans une liste, nommés, étiquetés et faciles à rechercher, avec des mots de passe stockés chiffrés.'],
    check: ['Vérifié avant usage', 'Joignabilité, IP de sortie, pays, ville, opérateur et latence, avant l’ouverture d’un profil.'],
    kill: ['Jamais de repli direct', 'Un proxy défaillant bloque le trafic ; il ne le laisse jamais fuir par votre propre connexion.'],
  },
  library: {
    eyebrow: 'Bibliothèque de proxys',
    title: 'Une seule liste pour <span class="grad">tous vos proxys</span>',
    lead: 'HTTP, HTTPS et SOCKS5, avec nom d’utilisateur et mot de passe si nécessaire. Collez-en un seul, ou une liste entière dans les formats fournis par les fournisseurs.',
    bullets: [
      'Formats : <code class="font-mono text-[14px]">host:port</code>, <code class="font-mono text-[14px]">host:port:user:pass</code>, <code class="font-mono text-[14px]">user:pass@host:port</code>, avec un préfixe de type facultatif comme <code class="font-mono text-[14px]">socks5://</code>',
      'Noms, étiquettes et recherche ; modifiez un proxy à tout moment',
      'Voyez combien de profils partagent chaque proxy, avec une alerte quand ils sont plusieurs',
      'Les mots de passe sont stockés chiffrés et affichés uniquement avec autorisation',
    ],
    shotTitle: 'Ajouter des proxys',
  },
  check: {
    eyebrow: 'Vérification des proxys',
    title: 'Vérifiés <span class="grad">avant chaque ouverture</span>',
    lead: 'La vérification d’un proxy indique s’il est joignable, son IP de sortie, son pays et sa ville, l’opérateur réseau et la latence. Elle s’exécute à la demande et avant l’ouverture d’un profil.',
    items: [
      ['Joignable', 'Disponible ou non, avec une raison formulée simplement'],
      ['IP de sortie', 'L’adresse que verront les sites'],
      ['Localisation', 'Pays, ville et opérateur réseau, d’après une base hors ligne qui se télécharge d’elle-même'],
      ['Latence', 'Le temps que met le proxy à répondre'],
    ],
    shotTitle: 'Edit proxy',
  },
  location: {
    eyebrow: 'Accord de la localisation',
    title: 'Fuseau horaire, langue et localisation <span class="grad">suivent le proxy</span>',
    lead: 'Quand un profil utilise un proxy, son fuseau horaire, ses langues et sa géolocalisation découlent par défaut de la localisation de sortie du proxy. Changez de proxy, et ils suivent. Modifiez l’un d’eux, et PassKeel vous alerte si le résultat contredit l’adresse IP.',
    bullets: [
      'Les données de localisation proviennent d’une base hors ligne qui se télécharge d’elle-même',
      'Une alerte quand la géolocalisation est à plus de 50 km de la sortie',
      'Une alerte quand le fuseau horaire ou les langues ne correspondent pas au pays',
    ],
    link: 'Le fonctionnement des valeurs de localisation',
    shotTitle: 'Profile editor · Proxy',
  },
  kill: {
    eyebrow: 'Jamais de repli direct',
    title: 'Un proxy défaillant bloque le trafic. <span class="grad-cyan">Il ne le laisse jamais fuir.</span>',
    items: [
      'Si la vérification du proxy échoue au lancement, le profil ne s’ouvre pas, sauf si vous choisissez de passer outre',
      'Après le lancement, si le proxy cesse de fonctionner, chaque requête échoue au lieu de partir en direct : pages, workers, téléchargements',
      'Avec un proxy défini, les noms d’hôte sont résolus via le proxy, et l’UDP qui ne peut pas passer par lui (comme WebRTC) est bloqué',
      'Les profils dont le proxy est défaillant sont signalés dans la liste tant qu’ils sont ouverts',
    ],
  },
};

export default proxies;
