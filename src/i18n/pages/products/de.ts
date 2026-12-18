// Products (features overview) strings, German (formal "Sie"). Same shape as en.ts. Screen tags name the PassKeel
// app's own (English) labels.
import type { ProductsStrings } from './en';

const products: ProductsStrings = {
  meta: {
    title: 'Funktionen',
    description: 'Alles, was PassKeel kann: isolierte Browserprofile mit stimmigen Fingerprints, Mails mit einem Proxy pro E-Mail-Konto, Outreach von Ihrer eigenen Domain, eine Proxy-Bibliothek, Ende-zu-Ende-verschlüsselter Sync, Teams, Automatisierung und eine lokale API.',
  },
  crumbProducts: 'Produkte',
  tabsLabel: 'Bildschirme',
  hero: {
    area: 'Funktionen',
    title: 'Alles, was Sie für <br class="hidden sm:block" /><span class="grad">viele Konten in einer App</span> brauchen',
    lead: 'PassKeel ist ein Arbeitsplatz für Menschen und Teams, die viele Konten, Kunden oder Shops betreuen. Jedes Browserprofil hat eigenen Speicher, eigenen Proxy, eigene Cookies, Erweiterungen und eine stimmige Geräteidentität – und läuft in Keel, unserem Chromium-basierten Browser. Jedes E-Mail-Konto verbindet sich über seinen eigenen Proxy oder das Netzwerk seines Profils, und Outreach schreibt Ihren Leads von Ihrer eigenen Domain.',
    checks: ['Isolierte Profile', 'Stimmige Fingerprints', 'Verschlüsselter Sync', 'Kostenlos für 5 Profile'],
    tabs: [
      { label: 'Browserprofile', title: 'Ihre Browserprofile', desc: 'Gruppen, Tags, Status, Proxy und Gerät auf einen Blick.', tag: 'Browser profiles' },
      { label: 'Neues Browserprofil', title: 'Ein Browserprofil anlegen', desc: 'Ein vollständiges, stimmiges Gerät in einem Schritt.', tag: 'New browser profile' },
      { label: 'Erweiterungen', title: 'Erweiterungen pro Profil', desc: 'Aus dem Chrome Web Store, als .crx-Datei oder aus einem Ordner.', tag: 'Profile editor › Extensions' },
      { label: 'Dunkles Design', title: 'Dunkles Design', desc: 'Hell, dunkel oder wie Windows.', tag: 'Settings › Appearance' },
    ],
    pricing: 'Preise ansehen',
  },
  explore: {
    title: 'Nach <span class="grad">Bereich</span> entdecken',
    mails: {
      badge: 'Jeder Tarif',
      title: 'Mails',
      text: 'Ein vollständiges E-Mail-Programm in PassKeel. Jedes E-Mail-Konto läuft über seinen eigenen Proxy oder das Netzwerk seines Profils; alle Posteingänge in einer Liste, Anmeldecodes an einem Ort, Alias-Ansichten, Regeln, eine Prüfung neuer Absender und E-Mail im Team.',
      link: 'Mails entdecken',
    },
    outreach: {
      badge: 'Ab Pro',
      title: 'Outreach',
      text: 'Persönliche Kaltakquise-E-Mails von E-Mail-Konten auf Ihrer eigenen Domain, in ruhigem Tempo zu den Arbeitszeiten jedes Leads. Stoppt bei jedem, der antwortet oder sich abmeldet; die Antworten bleiben direkt bei der Kampagne.',
      link: 'Outreach entdecken',
    },
    cards: {
      fingerprints: ['Fingerprints', 'Ein stimmiges Gerät pro Profil, erzeugt nach Regeln echter Geräte und auf jedem Computer stabil.'],
      proxies: ['Proxys', 'HTTP-, HTTPS- und SOCKS5-Proxys mit Namen, Prüfungen, Standortabfrage und der strikten Regel: kein Rückfall auf die direkte Verbindung.'],
      sync: ['Sync & Teams', 'Verschlüsselter Sync, automatische Übergabe, Rollen, Rechte pro Profil, Freigaben und Übertragungen.'],
      automation: ['Automatisierung & API', 'Fenster-Synchronizer, No-Code-Recorder und Zeitpläne, lokale API, SDKs, Puppeteer, Playwright und Selenium.'],
      keel: ['Keel Browser', 'Unser eigener Chromium-basierter Browser: die Engine in PassKeel und ein Browser, den Sie auch einzeln installieren können.'],
      security: ['Sicherheit', 'Verschlüsselt vor dem Hochladen, Geheimnisse unter Windows-Schutz, Profile mit PIN-Sperre und ein Aktivitätsprotokoll.'],
    },
  },
  groups: {
    organise: {
      title: 'Browserprofile',
      items: [
        'Profile anlegen, bearbeiten, klonen, löschen und wiederherstellen; gelöschte Profile bleiben 30 Tage im Papierkorb',
        'Name, Gruppe, Tags, Notizen, Proxy, Startseiten und Erweiterungen pro Profil',
        'Vorlagen: die Einrichtung eines Profils speichern und viele Profile daraus anlegen',
        'Massenaktionen: aus einer Vorlage anlegen, Felder bearbeiten, in eine Gruppe verschieben, Proxys zuweisen, öffnen, schließen, exportieren',
        'Suchen, filtern, sortieren und Spalten wählen; eine Befehlspalette (Strg+K), um überallhin zu springen',
        'Last used zeigt, wann jedes Profil zuletzt auf diesem Computer geöffnet war; sortieren Sie mit Recently used danach',
        'Ein neues Browserprofil öffnet zuerst den Fingerprint-Test von PassKeel, damit Sie sehen, was Websites sehen',
        'Open und Close in jeder Profilzeile, dazu Close all, um alle geöffneten Profile mit einem Klick zu schließen',
        'Profile machen dort weiter, wo sie aufgehört haben, mit wiederhergestellten Tabs',
        'Ein Profil nach einer Zeit ohne Eingabe automatisch schließen',
        'Speicher- und CPU-Verbrauch jedes geöffneten Profils in der Liste',
      ],
    },
    cookies: {
      title: 'Cookies, Erweiterungen und Import',
      items: [
        'Cookies als JSON- oder Netscape-Datei in ein geöffnetes oder geschlossenes Profil importieren; exportieren (mit Berechtigung und protokolliert)',
        'Erweiterungsbibliothek: aus dem Chrome Web Store per Link oder ID hinzufügen, oder als .crx-Datei bzw. entpackter Ordner',
        'Erweiterungen Profilen oder ganzen Gruppen zuweisen; sie werden beim Start installiert',
        'Profile aus CSV- oder Excel-Dateien importieren oder aus dem Export einer anderen Multi-Profil-App (Name, Proxy, Cookies, Startseiten, Notizen)',
        'Die Profilliste als CSV oder JSON exportieren',
      ],
    },
    privacy: {
      title: 'Privatsphäre und Kontrolle',
      items: [
        'Sensible Profile mit Ihrer 6-stelligen Konto-PIN sperren, die bei jedem Öffnen abgefragt wird',
        'Profile in der Liste ausblenden, bis die PIN eingegeben ist',
        'Jedes Profil auf „Nur auf diesem Computer“ setzen, damit es nie hochgeladen wird',
        'Aktivitätsprotokoll jeder Änderung, jedes Öffnens, Imports und Exports auf diesem Computer',
        'Anmeldung in zwei Schritten (TOTP) für Ihr Konto',
        'Eine Benachrichtigungszentrale hinter der Glocke: Sync-Probleme, Profile, die sich nicht geöffnet haben, fehlgeschlagene Zeitpläne, Anmeldeprobleme bei E-Mail-Konten, Tarifänderungen und neue Anmeldungen – auf einem Computer gelesen, auf allen gelesen',
      ],
    },
    diagnostics: {
      title: 'Diagnose',
      items: [
        'Lässt sich ein Profil nicht öffnen, erklärt PassKeel den Grund und bietet eine Lösung an, etwa „Fix it for me“ bei ungültigen Einstellungen',
        'Protokolle von PassKeel und dem Browser pro Profil, direkt in der App einsehbar',
        'Ein Support-Paket per Klick, ohne Geheimnisse',
        'Der Microsoft Store hält die App aktuell; Browserversionen werden separat aktualisiert und nebeneinander installiert',
      ],
    },
  },
  platforms: {
    title: 'Plattformen',
    items: [
      ['Windows 10 und 11 (64 Bit)', 'Jetzt im Microsoft Store erhältlich. Installation pro Benutzer, keine Administratorrechte nötig.'],
      ['macOS', 'Geplant, sobald die Keel Engine für macOS erscheint. Noch kein Termin.'],
      ['Linux-Desktop', 'Geplant. Noch kein Termin.'],
    ],
  },
};

export default products;
