// Contact page strings, German (formal "Sie"). Same shape as en.ts.
import type { ContactStrings } from './en';

const contact: ContactStrings = {
  meta: {
    title: 'Kontakt',
    description: 'So erreichen Sie das PassKeel-Team bei Vanguard Systems Group LLC: Support, Tarife, Datenschutz und Missbrauchsmeldungen.',
  },
  hero: {
    eyebrow: 'Unternehmen',
    title: 'Kontakt <span class="grad">aufnehmen</span>',
    lead: 'PassKeel und Keel werden von Vanguard Systems Group LLC entwickelt. Wählen Sie die passende Adresse – jede Nachricht liest ein Mensch.',
    crumb: 'Kontakt',
  },
  cards: {
    support: ['Produkt-Support', 'Probleme, Fragen, Fehlerberichte. Hängen Sie nach Möglichkeit ein Support-Paket an.', 'PassKeel-Support'],
    sales: ['Tarife und Teams', 'Mehr Profile oder Plätze, Team-Setups, kostenpflichtige Tarife, bevor der Checkout freigeschaltet ist.', 'PassKeel-Tarife'],
    privacy: ['Datenschutzanfragen', 'Auskunft, Berichtigung oder Löschung Ihrer personenbezogenen Daten.', 'Datenschutzanfrage'],
    abuse: ['Missbrauch melden', 'Nutzung von PassKeel, die gegen die Nutzungsrichtlinie verstößt.', 'Missbrauchsmeldung'],
  },
  security: 'Sicherheitslücken: Bitte folgen Sie den Schritten auf unserer <a href="{security}" class="link">Sicherheitsseite</a>.',
};

export default contact;
