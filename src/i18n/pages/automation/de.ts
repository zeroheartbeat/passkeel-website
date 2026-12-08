// Automation & API product page strings, German (formal "Sie"). Same shape as en.ts.
import type { AutomationStrings } from './en';

const automation: AutomationStrings = {
  meta: {
    title: 'Automatisierung & API',
    description: 'Fenster-Synchronizer, ein No-Code-Recorder mit Zeitplänen, eine lokale HTTP-API mit SDKs für Python und Node.js sowie Verbindungen von Puppeteer, Playwright und Selenium zu PassKeel-Profilen.',
  },
  hero: {
    area: 'Automatisierung & API',
    title: 'Viele Profile steuern –<br class="hidden sm:block" /> <span class="grad">von Hand oder per Skript</span>',
    lead: 'Wiederholen Sie Ihre Aktionen mit dem Synchronizer in vielen Fenstern, zeichnen Sie Aufgaben ohne Code auf und planen Sie sie – oder verbinden Sie Ihre eigenen Skripte über die lokale API.',
    checks: ['Fenster-Synchronizer', 'No-Code-Recorder', 'Lokale HTTP-API', 'Puppeteer, Playwright, Selenium'],
    tabs: [
      { label: 'Synchronizer', title: 'Fenster-Synchronizer', desc: 'Ein Leitfenster und Folgefenster; Aktionen werden in jedem Fenster wiederholt.', tag: 'Synchronizer' },
      { label: 'Recorder', title: 'Recorder', desc: 'Aufgezeichnete Schritte, nach Namen bearbeitbar.', tag: 'Automation › Recorder' },
      { label: 'Zeitpläne', title: 'Zeitpläne', desc: 'Ausführungen nach Intervall oder Cron-Ausdruck.', tag: 'Automation › Schedules' },
      { label: 'API', title: 'Lokale API', desc: 'API-Schlüssel und Verbindungsdaten.', tag: 'Settings › API' },
    ],
    stats: ['<b class="text-ink">0,6 ms</b> mittlere Synchronizer-Verzögerung', '<b class="text-ink">127.0.0.1</b>:50325', '<b class="text-ink">2</b> SDKs', '<b class="text-ink">0</b> Debugging-Ports'],
    apiRef: 'Referenz der lokalen API',
  },
  ways: {
    eyebrow: 'Drei Wege zur Automatisierung',
    title: 'Wählen Sie die Stufe, <span class="grad">die zur Aufgabe passt</span>',
    synchronizer: ['Synchronizer', 'Einmal von Hand erledigen, und jedes Folgefenster macht dasselbe – über die native Eingabeübertragung von Keel.'],
    recorder: ['Recorder', 'Schritte einmal aufzeichnen, nach Namen bearbeiten und mit CSV-Variablen und Zeitplänen in vielen Profilen ausführen.'],
    api: ['Lokale API', 'SDKs für Python und Node.js, OpenAPI sowie CDP- oder WebDriver-Verbindungen für die Werkzeuge, die Sie schon nutzen.'],
  },
  sync: {
    eyebrow: 'Fenster-Synchronizer',
    title: 'Einmal tun, <span class="grad">in vielen Fenstern</span>',
    lead: 'Wählen Sie ein Leitfenster und Folgefenster. Klicks, Eingaben, Scrollen, Tabs und Navigation im Leitfenster werden in jedem Folgefenster wiederholt – über die native Eingabeübertragung von Keel.',
    bullets: [
      'Gemessene zusätzliche Verzögerung: 0,6 ms im Median und 3 ms im 95. Perzentil bei 5 Folgefenstern',
      'Ein eigener Text pro Fenster, ins fokussierte Feld getippt – für Formulare, die eindeutige Werte brauchen',
      'Tastenverzögerung, Pause und Fortsetzen; Folgefenster übernehmen beim Start die Fenstergröße des Leitfensters',
      'Fenster als Raster auf einem gewählten Bildschirm anordnen, überlappend anordnen oder alle in der Größe ändern',
      'In jedem Tarif enthalten, auch in Free',
    ],
    shotTitle: 'Synchronizer',
    callout: ['0,6 ms', 'mittlere Verzögerung, 5 Folgefenster'],
  },
  recorder: {
    eyebrow: 'Automatisierung ohne Code',
    title: 'Aufzeichnen, bearbeiten, <span class="grad">überall ausführen</span>',
    lead: 'Zeichnen Sie Klicks, Eingaben, Navigation und Wartezeiten in einem Profil auf. Bearbeiten Sie die Schritte nach Namen. Dann führen Sie die Aufzeichnung in vielen Profilen aus.',
    bullets: [
      'Ausführung über viele Profile mit Parallelitätslimit, Verzögerungen und Variablen aus einer CSV-Datei (eine Zeile pro Profil)',
      'Geschlossene Profile werden für die Ausführung geöffnet und danach wieder geschlossen',
      'Protokolle und Screenshots für jedes Profil in jeder Ausführung',
      'Zeitpläne nach Intervall oder Cron-Ausdruck, solange PassKeel läuft',
      'Jeder Tarif, auch Free, führt Aufzeichnungen in vielen Profilen aus und hat Zeitpläne',
    ],
    shotTitle: 'Zeitpläne',
  },
  api: {
    eyebrow: 'Lokale API und SDKs',
    title: 'Eine HTTP-API <span class="grad">auf Ihrem eigenen Computer</span>',
    lead: 'Der Hintergrunddienst von PassKeel stellt eine API auf 127.0.0.1 bereit (standardmäßig Port 50325). Sie listet, erstellt, bearbeitet, öffnet und schließt Profile, verwaltet Proxys und Gruppen und streamt Ereignisse über einen WebSocket.',
    bullets: [
      'API-Schlüssel pro Benutzer, gesendet als <code>X-Api-Key</code>; mit Ratenbegrenzung; Anfragen von Webseiten ohne gültigen Schlüssel werden abgewiesen',
      'Beschrieben mit OpenAPI, von der App unter <code>/openapi.json</code> bereitgestellt',
      'SDKs für Python (3.9+, nur Standardbibliothek) und Node.js (18+, keine Laufzeitabhängigkeiten), die jede Operation abdecken',
      'Headless geöffnete Profile zeigen dieselbe Identität wie im Fenster',
    ],
    link: 'Zur API-Referenz',
    codeComments: ['// liest PASSKEEL_API_KEY', '// danach geschlossen und gespeichert'],
  },
  tools: {
    title: 'Ihre gewohnten Werkzeuge <span class="grad">verbinden sich wie gewohnt</span>',
    lead: 'Keel öffnet nie einen Debugging-Port. Stattdessen liefert das Öffnen eines Profils über die API Verbindungsdaten mit einem nicht erratbaren Sitzungstoken, bereitgestellt von der Bridge von PassKeel.',
    items: [
      ['Puppeteer', '<code>puppeteer.connect({ browserWSEndpoint })</code> mit dem Endpunkt, den die API zurückgibt'],
      ['Playwright', '<code>chromium.connectOverCDP(endpoint)</code>, aus Node.js oder Python'],
      ['Selenium', 'Eine Remote-WebDriver-URL für den Standardtreiber <code>Remote</code> von Selenium; PassKeel startet den passenden chromedriver für Sie'],
      ['Jeder CDP-Client', 'Chrome-kompatible Endpunkte <code>/json/version</code>, <code>/json/list</code>, <code>/json/new</code> und WebSocket'],
    ],
    shotTitle: 'Settings · API',
    note: 'Die Bridge blockiert Befehle, die die Starteinstellungen eines Profils ändern oder den Browser an PassKeel vorbei schließen würden; alles andere ist das normale Chrome DevTools Protocol. Angehängte Automatisierung ändert keinen Wert, den eine Website sehen kann, und Tabs unter Automatisierung werden nicht verworfen, um Speicher zu sparen.',
  },
};

export default automation;
