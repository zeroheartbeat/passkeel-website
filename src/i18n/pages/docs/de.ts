import type { DocsHomeStrings } from './en';

const docsHome: DocsHomeStrings = {
  meta: {
    title: 'Dokumentation',
    description: 'PassKeel-Dokumentation: Installation, Profile und Fingerprints, Proxys, Cloud-Sync, Teams, Automatisierung, die lokale API, Fehlerbehebung und FAQ.',
  },
  hero: {
    eyebrow: 'Doku',
    title: 'PassKeel-<span class="grad">Dokumentation</span>',
    lead: 'Installieren Sie PassKeel, richten Sie Profile und Proxys ein, synchronisieren und teilen Sie sie, und automatisieren Sie sie mit Ihren eigenen Skripten.',
    crumb: 'Doku',
  },
  search: { label: 'Dokumentation durchsuchen', placeholder: 'Doku durchsuchen …', button: 'Suchen' },
  start: {
    eyebrow: 'Hier beginnen',
    title: 'Ihr erstes Profil <span class="grad">in zehn Minuten</span>',
    shotTitle: 'Neues Browserprofil',
  },
  guides: {
    eyebrow: 'Anleitungen',
    title: 'Alles, was PassKeel kann, <span class="grad">Schritt für Schritt</span>',
  },
  dev: {
    eyebrow: 'Für Entwickler',
    title: 'Automatisieren mit <span class="grad">der lokalen API</span>',
    text: 'Erstellen Sie in der App einen API-Schlüssel und nutzen Sie dann das Python- oder Node.js-SDK, oder verbinden Sie Puppeteer, Playwright oder Selenium mit einem beliebigen Profil. Jeder Endpunkt ist in der Referenz aufgeführt.',
    shotTitle: 'Einstellungen · API',
    guide: 'Anleitung zur lokalen API',
    reference: 'Endpunkt-Referenz',
    sdks: 'SDKs',
  },
  help: {
    troubleshooting: { title: 'Fehlerbehebung', text: 'Die Meldungen, die PassKeel anzeigt, was sie bedeuten und wie Sie das Problem beheben.' },
    faq: { title: 'FAQ', text: 'Kurze Antworten zu Sync, Fingerprints, Proxys, Tarifen und Plattformen.' },
    releaseNotes: { title: 'Versionshinweise', text: 'Was sich in jedem Build von PassKeel und Keel geändert hat.' },
  },
};

export default docsHome;
