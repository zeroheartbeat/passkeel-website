// Proxy checker page strings, French ("vous"). Same shape as en.ts. Formats and examples are code; PassKeel app
// labels (English only) are quoted as the app shows them.
import type { ProxyCheckerStrings } from './en';

const proxyChecker: ProxyCheckerStrings = {
  meta: {
    title: 'Vérificateur de proxys en masse : testez vos proxys SOCKS5 et HTTP en sécurité',
    description: 'Comment vérifier des proxys en sécurité : testez gratuitement des proxys HTTP, HTTPS et SOCKS5 en masse sur votre propre ordinateur avec PassKeel (disponibilité, latence, IP de sortie, pays et réseau), et pourquoi coller ses mots de passe de proxy dans un vérificateur en ligne est risqué.',
  },
  hero: {
    eyebrow: 'Vérificateur de proxys',
    title: 'Vérifiez vos proxys en masse, <span class="grad">sans les divulguer</span>',
    lead: 'Une façon sûre de tester des proxys HTTP, HTTPS et SOCKS5 : sur votre propre ordinateur, pour que vos mots de passe de proxy n’atterrissent jamais sur le serveur d’un inconnu. Gratuit dans l’application de bureau PassKeel.',
    download: 'Télécharger PassKeel gratuitement',
    how: 'Comment vérifier des proxys',
  },
  risk: {
    eyebrow: 'Avant de coller quoi que ce soit',
    title: 'Pourquoi les vérificateurs de proxys en ligne <span class="grad">sont risqués</span>',
    paras: [
      'Pour tester un proxy, un site doit s’y connecter depuis son propre serveur. Vous lui confiez donc l’adresse complète, le nom d’utilisateur et le mot de passe. Quoi que le site promette, ces lignes se retrouvent dans ses journaux de requêtes, sa base de données ou sa mémoire.',
      'Des identifiants de proxy valent de l’argent : qui les détient peut consommer votre trafic payé, faire bannir votre proxy ou faire passer son propre trafic par une IP liée à vos comptes. Un vérificateur gratuit coûte cher à faire tourner, et certains se paient avec ce que vous collez.',
      'Vérifier depuis votre propre ordinateur évite tout cela. Seuls vous, votre fournisseur de proxys et la page que la vérification consulte à travers lui voient le proxy.',
    ],
    safeTitle: 'Une vérification sûre, en bref',
    safe: [
      'Lancez la vérification sur votre propre ordinateur, pas sur le serveur de quelqu’un d’autre',
      'Testez à travers le proxy une simple page d’écho d’IP, et comparez l’IP de sortie à celle attendue',
      'Déterminez le pays et le réseau de l’IP de sortie à partir d’une base locale',
      'Stockez les mots de passe chiffrés, et gardez-les hors des journaux et des captures d’écran',
      'Revérifiez avant d’utiliser un proxy : les IP résidentielles changent et les abonnements expirent',
    ],
  },
  formats: {
    eyebrow: 'Formats',
    title: 'Les formats de liste <span class="grad">que lit PassKeel</span>',
    lead: 'Un proxy par ligne. Les lignes vides et celles qui commencent par # sont ignorées, les doublons écartés, et une ligne illisible est signalée avec son numéro.',
    head: ['Format', 'Exemple', 'Remarques'],
    notes: [
      'Sans identifiants. Le type vient du réglage de la liste (HTTP, sauf si vous en choisissez un autre).',
      'Le format le plus courant chez les fournisseurs. Le mot de passe peut contenir des deux-points.',
      'Forme d’URL, telle que l’affichent de nombreux fournisseurs.',
      'L’adresse d’abord, les identifiants après le @.',
      'Tout format peut commencer par http://, https:// ou socks5:// pour définir le type ligne par ligne.',
    ],
    types: 'Types : <b class="text-ink">HTTP</b>, <b class="text-ink">HTTPS</b> et <b class="text-ink">SOCKS5</b> (socks5h est lu comme SOCKS5). Les adresses IPv6 s’écrivent entre crochets : <code class="font-mono text-[14px]">[2001:db8::1]:1080</code>. SOCKS4 n’est pas pris en charge, car il résout les noms d’hôte sur votre propre réseau.',
  },
  terms: {
    eyebrow: 'Lire les résultats',
    title: 'Disponibilité, latence, IP de sortie <span class="grad">et anonymat</span>',
    items: [
      ['Disponible', 'Le proxy a accepté la connexion et l’authentification, et a fait passer une requête vers Internet. « Hors service » signifie le plus souvent une adresse ou un port erroné, un mauvais mot de passe ou un abonnement expiré.'],
      ['Latence', 'Le temps que prend une requête à travers le proxy, en millisecondes. Sous 300 ms, la navigation paraît normale ; à quelques secondes, les pages se traînent.'],
      ['IP de sortie et pays', 'L’adresse que voient les sites quand vous utilisez le proxy, et sa localisation. Elle peut différer de l’adresse du proxy lui-même : les proxys rotatifs et résidentiels sortent ailleurs.'],
      ['Anonymat', 'Si un site peut savoir que vous utilisez un proxy. Les proxys « transparents » transmettent votre vraie IP dans les en-têtes, les « anonymes » la masquent mais s’annoncent comme proxy, les « élite » ressemblent à un visiteur ordinaire. Pour naviguer, vérifiez aussi que l’IP de sortie n’appartient pas à un datacenter connu.'],
    ],
  },
  how: {
    eyebrow: 'Gratuit, sur votre ordinateur',
    title: 'Vérifiez des centaines de proxys <span class="grad">dans PassKeel</span>',
    lead: 'La bibliothèque de proxys de PassKeel vérifie vos proxys depuis votre propre ordinateur. Collez une liste entière : il en vérifie 16 à la fois et affiche chaque résultat dès qu’il arrive.',
    steps: [
      ['Téléchargez', 'Installez PassKeel pour Windows depuis le Microsoft Store et créez un compte gratuit dans l’application.'],
      ['Ouvrez « Proxies »', 'Choisissez « Proxies » dans la barre latérale.'],
      ['Collez votre liste', 'Choisissez « Add proxy ▾ › Paste a list… », collez un proxy par ligne et choisissez le type des lignes qui n’en indiquent pas.'],
      ['Vérifiez', 'Laissez « Check them after adding » coché, ou cliquez sur « Check all » à tout moment.'],
    ],
    shotTitle: 'Proxies',
    results: [
      ['Fonctionne ou non, et pourquoi', 'Connexion impossible, mot de passe requis, mot de passe erroné, trop lent, adresse introuvable ou mauvais type.'],
      ['Vitesse', 'La latence de chaque proxy, en millisecondes.'],
      ['IP de sortie et localisation', 'L’adresse que verront les sites, avec le pays, la région et la ville.'],
      ['Réseau', 'Le réseau du fournisseur (FAI et ASN) auquel appartient l’IP de sortie.'],
      ['Sur votre ordinateur', 'Les vérifications passent par le proxy vers des pages publiques d’écho d’IP ; la localisation vient d’une base de données sur votre ordinateur.'],
      ['Mots de passe toujours chiffrés', 'Stockés chiffrés sur votre ordinateur, jamais affichés dans les journaux, exclus des exports CSV.'],
    ],
    more: 'En savoir plus sur les proxys dans PassKeel',
    free: 'Gratuit jusqu’à 5 profils, toutes les fonctionnalités incluses. Windows 10 et 11.',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions sur le vérificateur de proxys',
    items: [
      { q: 'Existe-t-il un vérificateur de proxys gratuit en ligne à qui confier mes proxys ?', a: 'Un vérificateur en ligne doit se connecter à votre proxy depuis son propre serveur : il lui faut donc l’adresse complète et le mot de passe. Même un site honnête les garde dans ses journaux ou sa mémoire, et quiconque les détient peut utiliser votre trafic payé. Vérifiez plutôt vos proxys depuis votre propre ordinateur.' },
      { q: 'Comment vérifier de nombreux proxys à la fois ?', a: 'Dans PassKeel, ouvrez <b>Proxies</b>, choisissez <b>Add proxy ▾ › Paste a list…</b>, collez un proxy par ligne, laissez <b>Check them after adding</b> coché, puis ajoutez-les. Plus tard, <b>Check all</b> revérifie toute la liste, ou sélectionnez des lignes et choisissez <b>Check</b>. PassKeel vérifie 16 proxys à la fois.' },
      { q: 'Quels types de proxy PassKeel vérifie-t-il ?', a: 'HTTP, HTTPS et SOCKS5 (socks5h est lu comme SOCKS5), avec ou sans nom d’utilisateur et mot de passe. SOCKS4 n’est pas pris en charge : il résout les noms d’hôte sur votre ordinateur, ce qui révèle les sites visités à votre propre réseau.' },
      { q: 'PassKeel indique-t-il le niveau d’anonymat d’un proxy ?', a: 'Non. Il indique si le proxy fonctionne, sa vitesse, l’IP de sortie que verront les sites, sa localisation (pays, région, ville) et le réseau auquel elle appartient. Vous savez ainsi quelle localisation et quel réseau un site verra. Les proxys qui transmettent votre vraie IP dans les en-têtes sont rares chez les fournisseurs payants.' },
      { q: 'Mes mots de passe de proxy quittent-ils mon ordinateur ?', a: 'Pas pour vérifier un proxy : la vérification s’exécute sur votre ordinateur, à travers le proxy, vers des pages publiques d’écho d’IP (ipify, checkip d’Amazon, icanhazip), et la localisation vient d’une base de données stockée sur votre ordinateur. Les mots de passe sont stockés chiffrés sur votre ordinateur. Si vous synchronisez un profil avec votre compte, ses réglages de proxy voyagent dans les données de synchronisation chiffrées de ce profil, comme le reste du profil.' },
      { q: 'Le vérificateur de proxys de PassKeel est-il gratuit ?', a: 'Oui. PassKeel est gratuit jusqu’à 5 profils avec toutes les fonctionnalités, dont la vérification des proxys. Il fonctionne sous Windows 10 et 11.' },
      { q: 'Que signifie « Not working » ?', a: 'PassKeel vous en donne la raison en termes simples : connexion impossible, mot de passe requis, mot de passe erroné, trop lent, adresse introuvable ou mauvais type (par exemple un proxy SOCKS5 ajouté comme HTTP).' },
      { q: 'Pourquoi la localisation du proxy compte-t-elle pour mon navigateur ?', a: 'Les sites comparent la localisation de votre IP avec le fuseau horaire et les langues de votre navigateur. Dans PassKeel, le fuseau horaire, les langues et la localisation de chaque profil suivent par défaut la sortie de son proxy. <a class="link" href="{fingerprints}">Le fonctionnement des empreintes dans PassKeel</a>.' },
    ],
  },
};

export default proxyChecker;
