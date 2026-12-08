// Contact page strings, French ("vous"). Same shape as en.ts.
import type { ContactStrings } from './en';

const contact: ContactStrings = {
  meta: {
    title: 'Contact',
    description: 'Contactez l’équipe PassKeel de Vanguard Systems Group LLC : support, formules, confidentialité et signalements d’abus.',
  },
  hero: {
    eyebrow: 'Entreprise',
    title: '<span class="grad">Nous contacter</span>',
    lead: 'PassKeel et Keel sont développés par Vanguard Systems Group LLC. Choisissez l’adresse qui convient : chaque message est lu par une personne.',
    crumb: 'Contact',
  },
  cards: {
    support: ['Support produit', 'Problèmes, questions, rapports de bug. Joignez un paquet de diagnostic si possible.', 'Support PassKeel'],
    sales: ['Formules et équipes', 'Plus de profils ou de sièges, configurations d’équipe, formules payantes avant l’ouverture du paiement en ligne.', 'Formules PassKeel'],
    privacy: ['Demandes de confidentialité', 'Accès, rectification ou suppression de vos données personnelles.', 'Demande de confidentialité'],
    abuse: ['Signaler un abus', 'Une utilisation de PassKeel qui enfreint la politique d’utilisation acceptable.', 'Signalement d’abus'],
  },
  security: 'Failles de sécurité : merci de suivre les étapes de notre <a href="{security}" class="link">page Sécurité</a>.',
};

export default contact;
