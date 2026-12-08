// Fingerprints product page strings, French ("vous"). Same shape as en.ts.
import type { FingerprintsStrings } from './en';

const fingerprints: FingerprintsStrings = {
  meta: {
    title: 'Empreintes',
    description: 'PassKeel génère un appareil cohérent et ordinaire par profil et l’applique dans le moteur du navigateur, stable à chaque lancement et sur chaque ordinateur.',
  },
  hero: {
    area: 'Empreintes',
    title: 'Chaque profil est un <br class="hidden sm:block" /><span class="grad">appareil cohérent et ordinaire</span>',
    lead: 'Les sites comparent des dizaines de valeurs du navigateur entre elles et avec votre adresse IP. PassKeel les génère comme un ensemble cohérent et les garde stables : un profil a la même apparence aujourd’hui, demain et sur votre autre ordinateur.',
    checks: ['Appliqué dans le moteur', 'Graine stable par profil', 'Accordé au proxy', 'Identique sur chaque ordinateur'],
    tabs: [
      { label: 'Empreinte', title: 'Réglages générés', desc: 'L’appareil que présente un profil, généré à partir de règles d’appareils réels.', tag: 'Profile editor › Fingerprint' },
      { label: 'Général', title: 'Les bases du profil', desc: 'Nom, groupe, étiquettes, notes et pages de démarrage.', tag: 'Profile editor › General' },
      { label: 'Proxy et localisation', title: 'Proxy et localisation', desc: 'Le fuseau horaire, les langues et la localisation suivent le proxy.', tag: 'Profile editor › Proxy' },
      { label: 'Avancé', title: 'Réglages en JSON', desc: 'Le document complet des réglages, vérifié pendant la saisie.', tag: 'Profile editor › Advanced' },
    ],
    stats: ['<b class="text-ink">10</b> surfaces contrôlées', '<b class="text-ink">1</b> graine par profil', 'Alerte de localisation à <b class="text-ink">50 km</b>', 'Identité <b class="text-ink">Chrome</b> ou <b class="text-ink">Edge</b>'],
    start: 'Bien démarrer',
  },
  rules: {
    eyebrow: 'Pourquoi ça tient',
    title: 'Trois règles que <span class="grad">chaque profil suit</span>',
    lead: 'Les contradictions trahissent les profils. PassKeel les évite par construction, et vous signale celles qu’il ne peut pas masquer.',
    cards: [
      ['Généré, pas aléatoire', 'Les valeurs proviennent de règles versionnées d’appareils réels : polices livrées avec le système, noms de GPU qui existent pour lui, tailles d’écran courantes.'],
      ['Accordé au proxy', 'Le fuseau horaire, les langues et la géolocalisation découlent de la localisation de sortie du proxy, avec une alerte avant d’enregistrer une incohérence.'],
      ['Identique sur chaque ordinateur', 'Un profil conserve son identité, GPU compris, lorsqu’il est synchronisé sur un autre ordinateur ou ouvert par un coéquipier.'],
    ],
  },
  generated: {
    eyebrow: 'Généré, pas aléatoire',
    title: 'Des combinaisons qui existent <span class="grad">sur de vrais appareils</span>',
    lead: 'À la création, PassKeel génère un ensemble complet de réglages à partir de règles versionnées d’appareils réels, puis le garde stable grâce à une graine qui lui est propre.',
    bullets: [
      'Une graine par profil garde chaque valeur dérivée stable d’un lancement à l’autre',
      'La version du navigateur dans le user agent et les Client Hints est toujours celle du moteur, car les empreintes réseau du moteur ne sont authentiques que pour cette version',
      'Chaque valeur peut être <b>générée</b>, reprise de <b>cet ordinateur</b> ou définie <b>à la main</b>',
      'Les valeurs manuelles contradictoires sont signalées avant l’enregistrement, et refusées par le moteur',
    ],
    shotTitle: 'Empreinte',
    callout: ['Graine fixe', 'stable à chaque lancement'],
  },
  coverage: {
    eyebrow: 'Couverture',
    title: 'Ce qu’un profil <span class="grad">contrôle</span>',
    lead: 'Appliqué dans le moteur Keel avant le chargement de la première page, dans chaque frame, fenêtre contextuelle et worker.',
    surfaces: [
      ['User agent et Client Hints', 'Toujours identiques à la version du navigateur sur laquelle tourne le profil ; identité Google Chrome ou Microsoft Edge'],
      ['Plateforme et appareil', 'Identité d’appareil Windows ou macOS ; valeurs navigator cohérentes avec le user agent'],
      ['Écran', 'Taille, zone disponible et facteur d’échelle Windows, adaptés au vrai moniteur pour que les fenêtres agrandies le remplissent'],
      ['Matériel', 'Cœurs de processeur et mémoire de l’appareil, avec les valeurs que signalent les vrais appareils'],
      ['GPU', 'Fabricant et renderer WebGL et WebGPU, issus d’une liste choisie d’appareils réels'],
      ['Lectures canvas et WebGL', 'Bruit ou valeurs réelles, réglés ensemble, dérivés de la graine du profil'],
      ['Polices', 'Listes de polices Windows livrées avec le système annoncé et installées ici'],
      ['Voix et périphériques multimédias', 'Voix de synthèse, listes de caméras et de micros par profil'],
      ['Fuseau horaire, langues, géolocalisation', 'Dérivés de la localisation de sortie du proxy, ou définis à la main'],
      ['WebRTC et DNS', 'Aucun UDP hors proxy lorsqu’un proxy est défini ; DNS-over-HTTPS optionnel par profil via le proxy'],
    ],
  },
  location: {
    eyebrow: 'Accordé au proxy',
    title: 'Des valeurs de localisation <span class="grad">cohérentes avec votre IP</span>',
    lead: 'Le fuseau horaire, les langues et la géolocalisation suivent par défaut la localisation de sortie du proxy. Si vous en modifiez une au point qu’elle ne corresponde plus, PassKeel vous le signale avant l’enregistrement.',
    bullets: [
      'Alerte quand la géolocalisation est à plus de 50 km de la sortie du proxy (seuil réglable)',
      'Alerte quand le fuseau horaire ne correspond pas au pays ou à la région du proxy, ou qu’aucune langue n’y est courante',
      'En option, s’aligne sur l’IP de sortie vue depuis le profil en cours d’exécution, pour les extensions VPN ou proxy',
      'Vous pouvez garder une incohérence volontairement, pour des tests ; ce choix est enregistré sur le profil',
    ],
    link: 'À propos des proxys',
    shotTitle: 'Profile editor · Proxy',
  },
  anyHardware: {
    eyebrow: 'Tout ordinateur',
    title: 'Un profil garde son identité <span class="grad">sur chaque ordinateur</span>',
    lead: 'Synchronisez un profil sur un autre de vos ordinateurs, ou confiez-le à un coéquipier : il y présente les mêmes valeurs, y compris sa propre identité GPU, même si cet ordinateur a une autre carte graphique.',
    bullets: [
      'Les nouveaux profils annoncent le fabricant du GPU de cet ordinateur ; un profil créé ailleurs garde celui avec lequel il a été créé',
      'Quand un profil s’ouvre sur un autre GPU, PassKeel le signale : les rendus (lectures canvas, WebGL, WebGPU) viennent du GPU de cet ordinateur et diffèrent d’avant',
      'Sur les ordinateurs à deux GPU, le navigateur est attaché à l’un d’eux pour que chaque lancement rende de la même façon',
      'Les profils sont liés à une famille de systèmes d’exploitation, sauf si vous autorisez l’ouverture d’un profil macOS sous Windows',
    ],
    link: 'Au cœur du moteur Keel',
    shotTitle: 'Profile editor · Advanced',
  },
  honest: {
    quote: '« Aucun navigateur ne peut promettre que les sites ne détecteront ni ne bloqueront jamais un profil, et PassKeel ne le promet pas. »',
    text: 'Ce qu’il fait : éviter les contradictions qui trahissent les profils, et vous signaler celles qu’il ne peut pas masquer. L’équipe Keel tient, à chaque version du moteur, une liste des différences connues avec Google Chrome et de la manière dont un site pourrait les remarquer.',
  },
};

export default fingerprints;
