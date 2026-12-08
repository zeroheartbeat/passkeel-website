// Keel Browser product page strings, German (formal "Sie"). Same shape as en.ts. Keel's own menus follow the
// Windows language (Chromium translations), so its settings paths are written as a German Keel shows them.
import type { KeelBrowserStrings } from './en';

const keelBrowser: KeelBrowserStrings = {
  meta: {
    title: 'Keel Browser',
    description: 'Keel ist unser Browser für Windows auf Basis von Chromium 160: Arbeitsspeicher-Sparmodus standardmäßig an, Gemini, Lens, Shopping und Topics aus – und die Engine in PassKeel. Kostenlos im Microsoft Store, Version {version}.',
  },
  hero: {
    area: 'Browser',
    crumb: 'Keel Browser',
    title: 'Ein ruhigeres Chromium,<br class="hidden sm:block" /> <span class="grad">gemacht für viele Tabs</span>',
    lead: 'Keel ist unser eigener Browser, gebaut aus Chromium 160. Inaktive Tabs schlafen standardmäßig ein, Gemini, Lens, Shopping und die Privacy-Sandbox-Topics sind abgeschaltet – und er ist die Engine, in der jedes PassKeel-Profil läuft.',
    checks: ['Chromium 160', 'Windows 10 und 11, 64 Bit', 'Kostenlos', 'Microsoft Store'],
    tabs: [
      { label: 'Neuer Tab', title: 'Seite „Neuer Tab“', desc: 'Ein frisches Profil mit der Schaltfläche „Keel anpassen“.' },
      { label: 'Surfen', title: 'Surfen im Alltag', desc: 'Tabs, die Symbolleiste und eine normale Webseite.' },
      { label: 'Speicher-Sparmodus', title: 'Einstellungen des Arbeitsspeicher-Sparmodus', desc: 'Standardmäßig an; Sie wählen, wie schnell Tabs einschlafen.', tag: 'Einstellungen › Leistung' },
      { label: 'Über Keel', title: 'Über Keel', desc: 'Die Version, die Sie verwenden.', tag: 'Einstellungen › Über Keel' },
    ],
    stats: ['<b class="text-ink">Chromium</b> 160.0.8180.0', '<b class="text-ink">Microsoft</b> Store', '<b class="text-ink">Automatische</b> Updates', '<b class="text-ink">Keine</b> Dienste'],
    requirements: 'Systemanforderungen',
  },
  why: {
    eyebrow: 'Warum Keel',
    title: 'Drei Dinge, die <span class="grad">Keel anders macht</span>',
    lead: 'Darunter steckt Chromium, Websites funktionieren also wie in Chrome. Anders ist, was standardmäßig läuft.',
    sleep: ['Tabs, die schlafen', 'Der Arbeitsspeicher-Sparmodus ist ab dem ersten Start an. Inaktive Tabs werden verworfen und kommen zurück, sobald Sie sie anklicken – in der Tableiste abgeblendet, damit Sie sie erkennen.'],
    quiet: ['Standardmäßig ruhiger', 'Gemini, Googles Dienst für KI-Modelle auf dem Gerät, Shopping, Lens und die Privacy-Sandbox-Topics sind entfernt oder abgeschaltet. Standardmäßig keine Nutzungsstatistiken und keine Absturzberichte.'],
    fixes: ['Korrekturen, die zählen', 'Menüs, Sprechblasen und Pop-ups öffnen sich im erweiterten Modus auf dem richtigen Bildschirm – ein Chromium-Fehler, den wir für unsere eigenen Nutzer gefunden und behoben haben.'],
  },
  memory: {
    eyebrow: 'Arbeitsspeicher-Sparmodus',
    title: 'Inaktive Tabs <span class="grad">schlafen ein</span>',
    lead: 'Keel wird mit eingeschaltetem Arbeitsspeicher-Sparmodus ausgeliefert. Tabs, die Sie eine Weile nicht genutzt haben, werden verworfen, ihr Speicher wird frei, und sie laden neu, wenn Sie zu ihnen zurückkehren.',
    bullets: [
      'Schlafende Tabs sind leicht zu erkennen: ein abgeblendeter Titel und ein graues, verblasstes Symbol',
      'Feed-Websites (YouTube, Reddit, X, Facebook, Instagram, LinkedIn, TikTok) warten fünfmal länger, bevor sie einschlafen',
      'Kehrt ein schlafender Tab zurück, stellt Keel auf den meisten Websites die Scrollposition wieder her',
      'Wie schnell Tabs einschlafen – oder ob überhaupt –, legen Sie unter Einstellungen › Leistung fest',
    ],
    shotTitle: 'Keel · schlafende Tabs',
    shotNote: 'Speicher-Sparmodus',
    callout: ['−75 % Speicher', 'Hintergrund-Tabs, 12-Minuten-Test*'],
    footnote: '*Unser Test mit Hintergrund-Tabs: Der private Speicher sank innerhalb von 12 Minuten von etwa 2,6 GB auf etwa 590 MB, während Tabs verworfen wurden; die Zeit bis zum Verwerfen war für den Test auf 5 Minuten verkürzt. Mit 10 geöffneten Websites und ohne Verwerfen brauchte Keel etwas weniger Speicher als Chrome und Edge (2,27 GB, 2,33 GB, 2,64 GB); im Leerlauf mit einem Tab brauchte Edge weniger.',
  },
  privacy: {
    eyebrow: 'Standardmäßig ruhiger',
    title: 'Weniger läuft <span class="grad">im Hintergrund</span>',
    lead: 'Keel behält die Webplattform von Chromium und lässt die Google-Funktionen weg oder schaltet sie ab, um die die meisten nie gebeten haben.',
    bullets: [
      'Aus dem Build entfernt: Gemini-Ressourcen, der Dienst für KI-Modelle auf dem Gerät, VR und AR, der Host für Chrome Remote Desktop, Cast und Live Caption',
      'Abgeschaltet: Gemini in Chrome, Privacy-Sandbox-Topics und Attribution Reporting, Hinweise und Modell-Downloads des Optimization Guide, Shopping und Lens',
      'Google-Anmeldung standardmäßig aus; keine Nutzungsstatistiken oder Absturzberichte, solange Sie sie nicht einschalten',
      'Wiedergabe von H.264, AAC und MP3 enthalten; Widevine lädt sich nach dem ersten Start selbst herunter',
    ],
    shotTitle: 'Keel · Menü',
  },
  monitors: {
    eyebrow: 'Mehrere Bildschirme',
    title: 'Menüs öffnen sich <span class="grad">auf dem richtigen Bildschirm</span>',
    lead: 'Mit Bildschirmen im erweiterten Modus konnte Chromium Menüs, Sprechblasen und Pop-ups auf dem falschen Bildschirm öffnen, wenn die Anzeigeskalierung erzwungen war. Keel behebt das an der Wurzel.',
    bullets: [
      'In unserem Test mit drei Bildschirmen landeten 12 von 12 Menüplatzierungen richtig, vorher 2 von 12',
      'Im Anzeige-Code behoben – das gilt für Menüs, Sprechblasen, Pop-ups und Fensterpositionen gleichermaßen',
      'Die Profilzeile im App-Menü zeigt den eigenen Namen des Profils',
    ],
    link: 'Versionshinweise zu Keel',
    shotTitle: 'Keel',
  },
  engine: {
    eyebrow: 'In PassKeel',
    title: 'Keel Engine: <span class="grad">der Build, den PassKeel nutzt</span>',
    lead: 'Jedes PassKeel-Profil läuft in der Keel Engine, einem Build desselben Codes mit einem verwalteten Modus für Profilmanager. Sie gibt sich als gewöhnliches Chromium aus, sodass ein Profil durchgehend als Chrome oder Edge auftreten kann.',
    cards: [
      ['Einstellungen nativ angewendet', 'Die Einstellungen eines Profils erreichen Browser-, Netzwerk-, GPU- und Seitenprozesse vor der ersten Navigation, in jedem Frame, Pop-up und Worker. Keine Erweiterung, kein eingeschleustes Skript, keine DevTools-Überschreibungen.'],
      ['Geheimnisse nur über eine Pipe', 'Proxy-Passwörter und der Speicherschlüssel des Profils erreichen die Engine über eine private Pipe – nie in einer Datei oder auf der Befehlszeile.'],
      ['Kein Debugging-Port', 'Im verwalteten Modus verweigert die Engine Remote-Debugging-Ports. Ihre Werkzeuge verbinden sich über die tokengeschützte Bridge von PassKeel.'],
      ['Strikte Proxy-Führung', 'Mit gesetztem Proxy fällt nichts auf eine direkte Verbindung zurück, Hostnamen werden über den Proxy aufgelöst, und UDP, das sich nicht über den Proxy leiten lässt, wird blockiert.'],
      ['Stimmigkeitsprüfungen', 'Einstellungen, die einander widersprechen, werden mit einer klaren Fehlermeldung abgelehnt, statt eine halb echte Identität zu erzeugen.'],
      ['Native Eingabeübertragung', 'Der Fenster-Synchronizer nutzt die eigene Eingabeaufzeichnung und -wiedergabe der Engine – schneller und zuverlässiger als skriptgesteuerte Eingaben.'],
    ],
    anyTitle: 'Ein Profil behält sein Gerät auf jedem Computer',
    anyText: 'Seit Engine r4 behält ein Profil die angegebene GPU, wenn es auf einem Computer mit anderer Grafikhardware geöffnet wird, und PassKeel kann auf Wunsch ein macOS-Profil unter Windows öffnen. Gezeichnet wird weiterhin von der GPU dieses Computers, und Schriftarten, Emojis und Formularelemente bleiben die des Hosts.',
    stats: [['r4', 'eigene GPU überall'], ['r3', 'anderes Betriebssystem auf Wunsch'], ['160', 'Chromium-Version'], ['0', 'Debugging-Ports']],
    link: 'Wie PassKeel die Engine für Fingerprints nutzt',
  },
  req: {
    eyebrow: 'Systemanforderungen',
    title: 'Läuft unter <span class="grad">Windows 10 und 11</span>',
    items: ['Windows 10 (Version 2004 oder neuer) oder Windows 11, 64 Bit (x64)', 'Installation aus dem Microsoft Store für Ihr Windows-Konto, ohne Administratorrechte', 'Macht sich nicht zum Standardbrowser und richtet keine Dienste oder geplanten Aufgaben ein', 'Der Microsoft Store hält ihn aktuell', 'Deinstallation unter Einstellungen › Apps'],
    goodTitle: 'Gut zu wissen',
    good: [
      'Keel als Standardbrowser? Wählen Sie ihn in Windows unter Einstellungen › Apps › Standard-Apps.',
      'Funktionen, die Googles API-Schlüssel benötigen (Anmeldung, Übersetzer, Spracherkennung auf dem Server, Standort über das Netzwerk), funktionieren nicht.',
      'Updates kommen automatisch über den Microsoft Store.',
    ],
  },
  get: {
    title: '<span class="grad-cyan">Keel {version}</span> herunterladen',
    sub: 'Version {version} · Windows 10 und 11, 64 Bit · kostenlos im Microsoft Store',
    releaseNotes: 'Versionshinweise',
  },
  faq: {
    title: 'Häufige Fragen',
    lead: 'Keel, Keel Engine und PassKeel – klar erklärt.',
    items: [
      { q: 'Ist Keel derselbe Browser, den PassKeel nutzt?', a: 'Derselbe Code, zwei Builds. <b>Keel</b> ist der Browser mit eigenem Namen, den Sie einzeln installieren können. <b>Keel Engine</b> ist der Build, den PassKeel für Profile startet; er gibt sich als gewöhnliches Chromium aus und bringt den verwalteten Modus mit, den PassKeel braucht. PassKeel installiert seine eigene Engine – für PassKeel brauchen Sie Keel also nicht.' },
      { q: 'Welche Chromium-Version ist es?', a: 'Chromium 160.0.8180.0. Der aktuelle Browser-Build ist {version}.' },
      { q: 'Wo bekomme ich Keel?', a: 'Aus dem Microsoft Store: Nutzen Sie die Schaltfläche „Vom Microsoft Store herunterladen“ auf dieser Seite oder suchen Sie in der Store-App nach Keel Browser. Im Terminal: <code>{winget}</code>. Der Store hält Keel aktuell.' },
      { q: 'Synchronisiert Keel mit einem Google-Konto?', a: 'Nein. Die Google-Anmeldung ist standardmäßig aus, und Google-Dienste, die Googles API-Schlüssel benötigen (Anmeldung, Übersetzer, Spracherkennung auf dem Server, Standort über das Netzwerk), funktionieren in Keel nicht.' },
      { q: 'Kann ich geschützte Videos ansehen?', a: 'Widevine ist aktiviert und lädt sich wenige Minuten nach dem ersten Start selbst herunter. Schutz auf Hardwareebene (den manche Dienste für ihre höchsten Auflösungen nutzen) ist nicht verfügbar.' },
      { q: 'Und macOS und Linux?', a: 'Vorerst nur Windows 10 und 11 (64 Bit). macOS und Linux sind geplant.' },
    ],
  },
  cta: {
    title: '<span class="grad">Keel</span> unter Windows ausprobieren',
    lead: 'Kostenlos im Microsoft Store. Installieren Sie ihn neben Ihrem bisherigen Browser – Ihre Standardeinstellungen bleiben unverändert.',
  },
};

export default keelBrowser;
