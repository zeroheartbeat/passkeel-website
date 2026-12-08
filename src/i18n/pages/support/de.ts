// Support page strings, German (formal "Sie"). Same shape as en.ts. Labels of the PassKeel app (English only) are
// quoted as the app shows them.
import type { SupportStrings } from './en';

const support: SupportStrings = {
  meta: {
    title: 'Support',
    description: 'Hilfe zu PassKeel und dem Keel-Browser: Dokumentation durchsuchen, ein Support-Paket senden oder das Team kontaktieren.',
  },
  hero: {
    eyebrow: 'Lernen & Support',
    title: 'Wie können wir <span class="grad">Ihnen helfen?</span>',
    lead: 'Dokumentation, Anleitungen für den Einstieg, Versionshinweise und Support-Kontakte für PassKeel und den Keel-Browser. Wir lesen jede Nachricht.',
    searchLabel: 'PassKeel-Hilfe durchsuchen',
    searchPlaceholder: 'Hilfe durchsuchen, z. B. Proxy, Sync, Selenium',
    searchButton: 'Suchen',
    mailSubject: 'PassKeel-Support',
    quick: { mail: 'Support per E-Mail', start: 'Erste Schritte', downloads: 'Downloads' },
  },
  docs: {
    eyebrow: 'Dokumentation',
    title: 'Hilfe und Dokumentation',
    lead: 'Wählen Sie ein Produkt und starten Sie mit Anleitungen und Referenz.',
    groups: [
      { title: 'PassKeel', links: [['Erste Schritte', '/docs/getting-started'], ['Referenz der lokalen API', '/docs/local-api'], ['SDKs', '/docs/sdks'], ['Automatisierung', '/docs/automation'], ['FAQ', '/docs/faq'], ['Alle Funktionen', '/products']] },
      { title: 'Keel Browser', links: [['Überblick', '/products/keel-browser'], ['Systemanforderungen', '/products/keel-browser#requirements'], ['Keel herunterladen', '/download#keel'], ['Versionshinweise', '/release-notes#keel']] },
      { title: 'Konto und Daten', links: [['Tarif verwalten', '/account'], ['Sicherheit', '/security'], ['Datenschutzerklärung', '/privacy'], ['Telemetrie', '/telemetry']] },
      { title: 'Richtlinien', links: [['Support-Richtlinie', '/support/policy'], ['Nutzungsrichtlinie', '/aup'], ['Nutzungsbedingungen', '/terms'], ['Cookie-Richtlinie', '/cookies']] },
    ],
  },
  bundle: {
    eyebrow: 'Schnellste Hilfe',
    title: 'Ein <span class="grad">Support-Paket</span> senden',
    text: 'Öffnen Sie in PassKeel die Seite <b class="text-ink">Logs</b> (oder bei einem Profil <b class="text-ink">Show log</b>) und wählen Sie <b class="text-ink">Create a support bundle</b>. Sie erhalten eine ZIP-Datei mit Systemangaben, Protokollen von PassKeel und Browser sowie Absturzberichten – API-Schlüssel, Tokens, Passwörter und Proxy-Zugangsdaten sind entfernt.',
    attach: 'Hängen Sie sie an Ihre E-Mail an {mail} an',
    version: '<b class="text-ink">Settings › About › Copy version details</b> kopiert fünf Zeilen: App, Hintergrunddienst, Browser, Tarif und Windows-Build',
    abuse: 'Missbrauchsmeldungen gehen an {abuse}',
    button: 'Support per E-Mail',
    shotTitle: 'PassKeel · Logs',
    shotNote: 'Geheimnisse entfernt',
  },
  fixes: {
    eyebrow: 'Häufige Lösungen',
    title: 'Schnelle Antworten zuerst',
    lead: 'Die Probleme, nach denen am häufigsten gefragt wird, und was zu tun ist.',
    items: [
      { q: 'Ein Profil lässt sich nicht öffnen', a: 'Lesen Sie den Dialog: Er nennt die Ursache und bietet eine Lösung an („Fix it for me“, „Edit proxy“, „Retry“). Unter „Details“ finden Sie den Exit-Code und das Protokoll des Browsers.' },
      { q: '„Auf einem anderen Computer geöffnet“', a: 'Fordern Sie das Profil an: Ihr eigener Computer übergibt es sofort; der Computer eines Teammitglieds, sobald es das Profil schließt oder nach 10 Minuten ohne Eingabe.' },
      { q: 'Die Proxy-Prüfung schlägt fehl', a: 'Prüfen Sie auf der Seite „Proxies“ das Adressformat und die Zugangsdaten und wählen Sie dann erneut „Check“. Manche Anbieter lassen nur freigegebene IP-Adressen zu.' },
      { q: 'Profile fehlen auf einem neuen Computer', a: 'Stellen Sie sicher, dass Sie mit demselben Konto angemeldet sind. PassKeel sucht kurz nach dem Start und dann alle 5 Minuten nach neuen Profilen – oder Sie wählen „Check for new profiles“.' },
      { q: 'Wo lade ich PassKeel herunter?', a: 'Aus dem Microsoft Store: Nutzen Sie die Schaltfläche „Vom Microsoft Store herunterladen“ auf der <a class="link" href="{download}">Download-Seite</a> oder führen Sie <code>{winget}</code> aus. Der Store installiert Updates automatisch. Mit dem früheren Setup-Programm installiert? Lesen Sie <a class="link" href="{moving}">Wechsel zur Store-Version</a>.' },
    ],
  },
  resources: {
    eyebrow: 'Ressourcen',
    title: 'Lern- und <span class="grad">Support-Ressourcen</span>',
    learn: { title: 'Lernen', links: [['Dokumentation', '/docs'], ['Blog', '/blog'], ['Versionshinweise', '/release-notes'], ['FAQ', '/docs/faq']] },
    essentials: { title: 'Support-Grundlagen', links: [['Kontakt', '/contact'], ['Support-Richtlinie', '/support/policy'], ['Sicherheit', '/security'], ['Tarif verwalten', '/account']] },
    downloads: { title: 'Downloads', links: [['PassKeel für Windows', '/download'], ['Keel Browser', '/download#keel'], ['Systemanforderungen', '/download#requirements'], ['Alle Builds', '/release-notes']] },
  },
};

export default support;
