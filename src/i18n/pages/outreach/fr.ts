// Outreach product page strings, French ("vous"). Same shape as en.ts. Screen tags and app labels name the PassKeel
// app's own (English) labels.
import type { OutreachStrings } from './en';

const outreach: OutreachStrings = {
  meta: {
    title: 'Outreach',
    description: 'Outreach dans PassKeel : des e-mails de prospection personnels depuis vos comptes de messagerie sur votre propre domaine, à un rythme régulier pendant les heures de travail de chaque prospect, avec arrêt pour toute personne qui répond ou se désinscrit, et les réponses dans PassKeel. Pro et au-delà.',
  },
  hero: {
    area: 'Outreach',
    title: 'La prospection par e-mail, une personne à la fois.<br class="hidden sm:block" /> <span class="grad">Depuis votre propre domaine.</span>',
    lead: 'Écrivez aux prospects que vous choisissez depuis vos propres comptes de messagerie, comme dans une messagerie. PassKeel envoie <b class="font-semibold text-ink">un e-mail personnel à chacun, à un rythme régulier pendant ses heures de travail</b>, s’arrête pour toute personne qui répond ou se désinscrit, et garde les réponses à côté de la campagne.',
    checks: ['Votre propre domaine et votre boîte mail', 'Le fuseau horaire de chaque prospect', 'Arrêt à la réponse', 'Désinscription dans chaque e-mail'],
    tabs: [
      { label: 'Campagnes', title: 'Toutes les campagnes en un coup d’œil', desc: 'État, expéditeur, progression, réponses et prochain e-mail de chaque campagne.', tag: 'Outreach › Campaigns' },
      { label: 'Rédaction', title: 'Rédigez-le comme un e-mail', desc: 'Une seule carte de rédaction : From, To, Subject, une barre d’outils et votre signature.', tag: 'New campaign › Email' },
      { label: 'Démarrage', title: 'Sachez quand il part', desc: 'Un résumé avec des liens Change et une frise à l’heure de chaque prospect.', tag: 'New campaign › Start' },
      { label: 'Réponses', title: 'Répondez sur place', desc: 'Les réponses s’ouvrent en conversations, auxquelles vous répondez depuis le même compte.', tag: 'Outreach › Replies' },
    ],
    stats: ['<b class="text-ink">Pro</b> et au-delà', '<b class="text-ink">10 000</b> prospects avec Pro', '<b class="text-ink">2 à 7 min</b> entre deux e-mails', '<b class="text-ink">0</b> suivi d’ouverture'],
    guide: 'Lire le guide Outreach',
  },
  why: {
    eyebrow: 'Pourquoi Outreach dans PassKeel',
    title: 'Une prospection par e-mail qui se lit <span class="grad">comme si vous l’aviez écrite vous-même</span>',
    lead: 'Outreach envoie depuis les comptes de messagerie que vous lisez déjà dans Mails, par leur propre réseau, un e-mail à la fois. Pas de serveurs d’envoi partagés, pas de listes d’adresses dans un même message.',
    own: ['Votre propre boîte mail', 'Les campagnes partent d’un compte de messagerie sur votre propre domaine, vérifié une fois par un code. Les réponses arrivent dans cette boîte.'],
    pace: ['Un rythme humain', 'Jours et heures ouvrés dans le fuseau horaire de chaque prospect, à quelques minutes d’intervalle, dans une petite limite quotidienne par compte.'],
    stop: ['Arrêt automatique', 'Une réponse, une désinscription ou un rebond retire aussitôt le prospect. Trop de rebonds ou de désinscriptions mettent la campagne en pause.'],
  },
  senders: {
    eyebrow: 'Expéditeurs',
    title: 'Envoyez depuis <span class="grad">un domaine qui vous appartient</span>',
    lead: 'Un expéditeur est un compte de messagerie de Mails sur votre propre domaine. Choisissez-le dans la liste From d’une nouvelle campagne et confirmez un code à 6 chiffres que PassKeel envoie depuis cette adresse à elle-même.',
    bullets: [
      'La liste <b>From</b> se filtre par nom, adresse ou domaine, et indique les expéditeurs <b>Verified</b> (vérifiés), <b>Not verified yet</b> (pas encore vérifiés) ou <b>Can’t send</b> (envoi impossible)',
      'PassKeel trouve le code dans la boîte mail elle-même (réception, indésirables ou envoyés) : vous avez rarement à le saisir',
      'Les boîtes mail gratuites comme Gmail, Outlook.com ou Yahoo ne peuvent pas envoyer de campagnes : cela protège vos comptes et les personnes à qui vous écrivez',
      'Les enregistrements SPF, DKIM et DMARC de votre domaine sont vérifiés une fois par jour, avec des conseils quand quelque chose est faible',
      'Chaque compte envoie par défaut jusqu’à 30 e-mails par jour (50 au plus) ; les nouveaux comptes commencent à 10 et augmentent de 5 par semaine',
    ],
    link: 'Expéditeurs et vérification',
    shotTitle: 'New campaign · From',
  },
  leads: {
    eyebrow: 'Prospects',
    title: 'Vos prospects restent <span class="grad">à vous, et chiffrés</span>',
    lead: 'Importez des prospects depuis un fichier CSV ou collez-les, associez les colonnes et indiquez où vous les avez trouvés. Ils sont conservés sur vos ordinateurs, chiffrés.',
    bullets: [
      'Des champs pour le nom, l’entreprise, le poste, la ville, le pays, les étiquettes et vos propres champs personnalisés, utilisés dans l’e-mail',
      '<b>Found via</b> (trouvé via) enregistre où vous avez trouvé chaque prospect ; l’information figure dans le pied de page de chaque e-mail',
      'Une liste <b>Do not contact</b> (ne pas contacter) que rien ne contourne : désinscriptions, demandes de suppression et rebonds définitifs y entrent d’eux-mêmes',
      'Des règles par pays écartent les prospects qui exigent un consentement préalable, les adresses personnelles quand la loi le demande, et toute personne contactée au cours des 90 derniers jours',
      'Filtrez selon l’engagement : réponse, clic, sans réponse, rebond ou désinscription',
    ],
    link: 'Importer et gérer les prospects',
    shotTitle: 'Outreach · Leads',
  },
  email: {
    eyebrow: 'L’étape Email',
    title: 'Rédigez-le <span class="grad">comme dans une messagerie</span>',
    lead: 'L’étape Email d’une nouvelle campagne tient sur une seule carte de rédaction. Ce que vous écrivez est l’e-mail que reçoit chaque prospect, complété avec ses propres informations.',
    items: [
      ['mail', 'From et To', 'From est une liste de vos expéditeurs avec recherche ; To indique qui le reçoit, avec Change pour revenir aux prospects.'],
      ['file', 'Une barre d’outils familière', 'Gras, italique, lien, liste, Insert field pour les informations du prospect, et Templates avec un e-mail de départ.'],
      ['eye', 'Le rendu pour un prospect', 'Passez de Write au rendu pour un prospect et choisissez-en un pour voir exactement ce qu’il recevra.'],
      ['zap', 'Les parties à compléter', 'Les parties [entre crochets] de l’e-mail de départ restent surlignées tant que vous ne les avez pas remplacées par vos propres mots.'],
      ['lock', 'Signature et pied de page', 'Votre signature sous le message, et un pied de page verrouillé avec votre entreprise, votre adresse, la mention de confidentialité et le lien de désinscription.'],
      ['check', 'Before you start', 'Une liste de contrôle à côté de la carte : ce qui va bien, ce qu’il faut corriger, et Show me pour y aller. Puis Send me a test.'],
    ] as [string, string, string][],
    shotTitle: 'New campaign · Email',
  },
  start: {
    eyebrow: 'L’étape Start',
    title: 'Voyez exactement <span class="grad">quand partent les premiers e-mails</span>',
    lead: 'Avant tout envoi, l’étape Start résume la campagne et montre quand partent les premiers e-mails, à l’heure de chaque prospect.',
    bullets: [
      '<b>Ready to start</b> (prêt à démarrer) : les destinataires, l’expéditeur, l’e-mail, le suivi des liens et le rythme, chacun avec un lien <b>Change</b>',
      '<b>When</b> (quand) : <b>Start now</b> (démarrer maintenant) ou <b>Schedule…</b> (planifier) à une date et une heure, avec une frise des premiers e-mails à l’heure de chaque prospect',
      'Une courte confirmation qu’il s’agit de contacts professionnels auxquels vous pouvez légalement écrire ; <b>What this means</b> (ce que cela signifie) l’explique',
      '<b>Sends from this computer while PassKeel is open</b> (envoie depuis cet ordinateur tant que PassKeel est ouvert) : s’il est fermé, l’envoi se met en pause et reprend plus tard',
      'Tant que quelque chose doit être corrigé, <b>Start campaign</b> reste indisponible et la raison s’affiche en rouge à côté, avec un lien vers la correction',
    ],
    link: 'Créer une campagne',
    shotTitle: 'New campaign · Start',
  },
  replies: {
    eyebrow: 'Réponses',
    title: 'Les réponses reviennent <span class="grad-cyan">à la campagne</span>',
    lead: 'Chaque réponse est une conversation que vous lisez et à laquelle vous répondez dans Outreach, depuis le même compte, dans le même fil, comme une réponse dans Mails.',
    items: [
      'Un prospect qui répond est aussitôt retiré de la campagne, quelle que soit sa réponse',
      'Les réponses comme « unsubscribe » ou « remove me » ajoutent l’adresse à Do not contact',
      'Étiquetez les réponses Interested, Meeting booked, Not now ou Wrong person',
      'Filtrez par New, Waiting for your answer ou All',
      'Chaque campagne affiche les contacts, les envois du jour, les réponses, les désinscriptions, les rebonds et, si vous balisez les liens, les visites sur votre site web',
      'Le centre de notifications vous prévient quand une campagne se termine ou se met elle-même en pause',
    ],
    link: 'Mener une campagne et répondre',
    shotTitle: 'Outreach · Replies',
  },
  rules: {
    eyebrow: 'Intégrées, impossibles à désactiver',
    title: 'Les règles qui gardent <span class="grad">votre domaine digne de confiance</span>',
    cards: [
      ['shield', 'Désinscription dans chaque e-mail', 'Un lien et un en-tête de désinscription en un clic, le nom et l’adresse postale de votre entreprise, et une mention de confidentialité qui explique pourquoi le destinataire l’a reçu.'],
      ['clock', 'Régulier, pas en masse', 'De 2 à 7 minutes au hasard entre deux e-mails, uniquement pendant les heures de travail, et au plus 200 par jour pour tout l’espace de travail.'],
      ['zap', 'Pause automatique', 'À 3 % de rebonds, 5 % de désinscriptions, ou quand le fournisseur de messagerie refuse un envoi ou que les vérifications du domaine commencent à échouer.'],
      ['eye', 'Aucun suivi d’ouverture', 'Aucune image de suivi et aucun accusé de lecture, jamais. Les réponses sont la mesure ; le balisage des liens est facultatif.'],
    ] as [string, string, string][],
  },
  broadcasts: {
    title: 'Les envois groupés aussi',
    text: 'Un message aux prospects que vous choisissez par règles ou par étiquettes, envoyé au rythme d’une campagne. Chacun reçoit son propre e-mail, jamais une liste d’adresses.',
  },
  plans: {
    eyebrow: 'Outreach avec Pro et au-delà',
    title: 'Les formules diffèrent par <span class="grad">le nombre de prospects conservés</span>',
    lead: 'Pro, Team et Scale incluent Outreach avec les mêmes limites d’envoi. Free et Solo l’affichent, pour que vous voyiez ce qu’il fait avant de changer de formule.',
    items: [['Pro', '10 000'], ['Team', '50 000'], ['Scale', '200 000']] as [string, string][],
    unit: 'prospects enregistrés',
    link: 'Comparer les formules',
  },
  faq: {
    title: 'Questions sur Outreach',
    items: [
      { q: 'Quelles formules incluent Outreach ?', a: 'Pro, Team et Scale. Elles conservent jusqu’à 10 000, 50 000 et 200 000 prospects, et les limites d’envoi sont les mêmes dans les trois. Avec Free et Solo, Outreach montre ce qu’il fait et propose See plans. <a class="link" href="{pricing}">Comparer les formules</a>.' },
      { q: 'Quelles adresses peuvent envoyer ?', a: 'Un compte de messagerie de Mails sur votre propre domaine, confirmé une fois par un code à 6 chiffres. Les boîtes mail gratuites comme Gmail, Outlook.com ou Yahoo ne peuvent pas envoyer de campagnes. Les comptes connectés avec Google pourront envoyer dès que Google aura approuvé PassKeel ; d’ici là, ajoutez le compte avec un mot de passe d’application.' },
      { q: 'Les e-mails partent-ils des serveurs de PassKeel ?', a: 'Non. Les e-mails des campagnes partent par votre propre compte de messagerie, par son propre réseau, depuis votre ordinateur tant que PassKeel est ouvert. Ils comptent aussi dans la limite d’envoi de ce compte, et une campagne laisse toujours de la place pour vos e-mails ordinaires.' },
      { q: 'Puis-je envoyer des relances ?', a: 'Pas encore. Une campagne envoie un e-mail personnel à chaque prospect et s’arrête pour toute personne qui répond. Vous répondez aux réponses dans Outreach.' },
      { q: 'À qui puis-je écrire ?', a: 'À des contacts professionnels auxquels vous pouvez légalement écrire, à leur adresse professionnelle. PassKeel écarte les prospects des pays qui exigent un consentement préalable, sauf si vous l’avez enregistré, les adresses personnelles quand la loi demande un consentement, toute personne sur Do not contact et toute personne contactée au cours des 90 derniers jours. Les listes de particuliers achetées et les adresses personnelles collectées automatiquement sont interdites. Voir la <a class="link" href="{aup}">politique d’utilisation acceptable</a>.' },
      { q: 'Suivez-vous les ouvertures ?', a: 'Non. Il n’y a ni image de suivi ni accusé de lecture. Si vous activez Tag links, PassKeel ajoute une courte référence à chaque lien web, pour que vous voyiez quelles pages de votre site un prospect a visitées depuis cet e-mail.' },
    ],
  },
};

export default outreach;
