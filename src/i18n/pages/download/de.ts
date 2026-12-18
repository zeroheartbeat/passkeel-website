// Download page strings, German (formal "Sie"). Same shape as en.ts.
import type { DownloadStrings } from './en';

const download: DownloadStrings = {
  meta: {
    title: 'Download',
    description: 'PassKeel für Windows 10 und 11 (64 Bit) aus dem Microsoft Store oder mit winget herunterladen – und Keel Browser {keel} auf demselben Weg.',
  },
  hero: {
    eyebrow: 'Downloads',
    title: '<span class="grad">PassKeel und Keel</span> herunterladen',
    lead: 'Zwei Windows-Produkte von Vanguard Systems Group LLC: PassKeel, der Arbeitsplatz für Browserprofile, E-Mail und Outreach, und Keel, der Chromium-basierte Browser, auf dem er läuft. Beide sind kostenlos, und beide kommen aus dem Microsoft Store, der sie installiert und aktuell hält.',
    crumb: 'Download',
  },
  passkeel: {
    chip: 'Profile, E-Mail, Outreach',
    blurb: 'Getrennte Browserprofile, die E-Mails all Ihrer Unternehmen und Kaltakquise per E-Mail – in einer App mit Ende-zu-Ende-verschlüsseltem Sync. Eine Installation aus dem Microsoft Store liefert die App, Mails, Outreach, ihren Hintergrunddienst und die Keel Engine.',
    facts: ['Kostenlos für 5 Browserprofile und 2 E-Mail-Konten, mit Proxys, Erweiterungen und Mails; das Konto legen Sie in der App an', 'Aus dem Microsoft Store: von Microsoft signiert, Updates kommen automatisch', 'Bringt eine eigene Kopie der Keel Engine mit'],
  },
  keel: {
    chip: 'Browser',
    blurb: 'Unser Chromium-160-basierter Browser als eigenständige App: Memory Saver standardmäßig an, Gemini, Lens, Shopping und Topics aus.',
    facts: ['Kostenlos, kein Konto nötig', 'Aus dem Microsoft Store: von Microsoft signiert, Updates kommen automatisch', 'Ändert nicht den Standardbrowser, keine Dienste oder geplanten Aufgaben'],
  },
  card: {
    title: '{app} für Windows',
    version: 'Version {version} im Microsoft Store · Windows 10 und 11, 64 Bit',
    releaseNotes: 'Versionshinweise',
    inStore: 'Im Store:',
  },
  notSure: 'Nicht sicher, was Sie brauchen? PassKeel enthält Keel bereits. Installieren Sie den Keel-Browser nur, wenn Sie ihn als Alltagsbrowser nutzen möchten.',
  install: {
    eyebrow: 'Installation',
    title: 'Vom Download zum <span class="grad">ersten Profil</span>',
    steps: [
      ['Aus dem Microsoft Store holen', 'Wählen Sie oben „Vom Microsoft Store herunterladen“ und im Store dann „Abrufen“ (oder „Installieren“) – oder führen Sie den winget-Befehl aus. Die App wird für Ihr Windows-Benutzerkonto installiert, und der Store hält sie aktuell.'],
      ['Kostenloses Konto anlegen', 'Registrieren Sie sich in der App und akzeptieren Sie die Nutzungsrichtlinie. Schon einen Tarif gekauft? Verwenden Sie die E-Mail-Adresse, mit der Sie bezahlt haben; der Tarif wird übernommen, sobald Sie sie bestätigen.'],
      ['Erstes Profil anlegen', 'Fügen Sie einen Proxy hinzu, legen Sie ein Profil an und öffnen Sie es. Die Anleitung „Erste Schritte“ führt Sie durch alles.'],
    ],
    moving: 'PassKeel oder Keel mit einem früheren Setup-Programm installiert? So wechseln Sie zur Microsoft-Store-Version: <a href="{pkMove}" class="link">PassKeel</a> oder <a href="{keelMove}" class="link">Keel Browser</a>.',
    guide: 'Anleitung „Erste Schritte“',
    shotTitle: 'PassKeel · Neues Browserprofil',
  },
  req: {
    eyebrow: 'Systemanforderungen',
    title: 'Was Sie brauchen',
    caption: 'Systemanforderungen für PassKeel und Keel Browser',
    requirement: 'Anforderung',
    rows: [
      ['Betriebssystem', 'Windows 10 (Version 2004 oder neuer) oder Windows 11, 64 Bit (x64)', 'Windows 10 (Version 2004 oder neuer) oder Windows 11, 64 Bit (x64)'],
      ['Installation über', 'Microsoft Store oder winget', 'Microsoft Store oder winget'],
      ['Arbeitsspeicher', 'Rechnen Sie mit etwa 600 MB pro geöffnetem Profil; mit 16 GB können Sie viele gleichzeitig offen halten', 'Wie bei Chrome; Memory Saver legt ungenutzte Tabs schlafen'],
      ['Speicherplatz', 'Etwa 1 GB für App und Engine, dazu Ihre Profile', 'Downloadgröße laut Microsoft Store; nach der Installation etwas mehr'],
      ['Netzwerk', 'Internet für Anmeldung, Lizenzprüfung und Sync', 'Internet zum Surfen'],
      ['Grafik', 'Ein Grafiktreiber wird empfohlen; virtuelle Maschinen und Remotedesktops funktionieren mit Software-Rendering', 'Ein Grafiktreiber wird empfohlen'],
      ['Konto', 'Kostenloses PassKeel-Konto, in der App angelegt', 'Keines'],
    ],
    planned: 'macOS und Linux sind geplant, noch ohne Termin. <a href="{contact}" class="link">Sagen Sie uns Bescheid</a>, wenn Sie sie brauchen.',
  },
};

export default download;
