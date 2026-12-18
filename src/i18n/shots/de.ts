// German alt texts of screenshots (keys of SHOTS in src/shots.ts). Add a key when a translated page uses a shot.
import type { ShotAlts } from '../shots';

const de: ShotAlts = {
  profilesLight: 'Die Liste „Browser profiles“ von PassKeel mit gut zwei Dutzend Browserprofilen in den Gruppen E-Commerce, Social, Ads und QA, mit Tags, Status (geöffnet oder geschlossen), Cloud-Sync-Status und dem Proxy-Standort jedes Profils.',
  profilesGroupDark: 'Die Liste „Browser profiles“ von PassKeel im dunklen Design: nur die Profile der Gruppe E-Commerce, die in der Seitenleiste ausgewählt ist.',
  fingerprintDetail: 'Registerkarte „Fingerprint“ im Profileditor mit einer einzeiligen Zusammenfassung der erzeugten Identität (Windows, Browserversion, Bildschirm, Grafik, Zeitzone) und aufgeklappten Details.',
  editorFingerprint: 'Registerkarte „Fingerprint“ im Profileditor mit einer einzeiligen Zusammenfassung der erzeugten Identität (Windows, Browserversion, Bildschirm, Grafik, Zeitzone) und aufgeklappten Details.',
  proxies: 'Proxy-Liste von PassKeel mit benannten Proxys in London, Frankfurt, New York, Paris und weiteren Städten, jeweils mit Land, Prüfergebnis, Geschwindigkeit und Anzahl der Profile.',
  syncStatus: 'Der Sync-Dialog für „Social NL – Amsterdam“ während des Hochladens: ein Fortschrittsbalken mit 7 von 18 Dateien und der Datei, die gerade gesendet wird.',
  team: 'Teamseite von PassKeel für „Growth Team“ mit vier Mitgliedern in den Rollen Owner, Admin, Manager und Member, belegten Plätzen und einer offenen Einladung.',
  synchronizer: 'Die Liste „Browser profiles“ mit der Synchronizer-Leiste oben: „Shop EU – Berlin“ wird in drei Fenster gespiegelt, mit Schaltflächen für Pause, Text pro Fenster, Einstellungen und Stopp.',
  recorder: 'Die Seite „Automatisierung“ mit einer Aufnahmeleiste, die Schritte im geöffneten Profil „Shop EU – Berlin“ live aufzeichnet.',
  apiPanel: 'Der Bereich „Lokale API“ in den Einstellungen mit der lokalen Adresse, mit der sich Skripte verbinden, und der Liste der API-Schlüssel.',
  activity: 'Das Aktivitätsprotokoll von PassKeel mit aktuellen Ereignissen, etwa von der App oder einem Skript geöffneten Profilen, exportierten Cookies und einem erstellten API-Schlüssel, mit Filtern für Bereich und Zeitraum.',
  templates: 'Der Vorlagen-Dialog mit gespeicherten Vorlagen und den Einstellungen, die jede übernimmt, sowie einer Schaltfläche, um aus einer Vorlage mehrere Profile zu erstellen.',
  importDialog: 'Der Dialog „Profile importieren“ mit einer eingelesenen Tabelle: Spalten, die Name, Gruppe, Proxy und Notizen zugeordnet sind, und die Zeilen, die angelegt werden.',
  bulk: 'Vier ausgewählte Profile in der Liste „Browser profiles“ von PassKeel mit einer Leiste, die Öffnen, Schließen, Gruppe, Tags, Proxy und weitere Aktionen für alle gleichzeitig anbietet.',
  keelMenu: 'Das App-Menü von Keel mit Neuer Tab, Ihr Keel, Verlauf, Downloads, Einstellungen, Über Keel und Beenden.',
  // ---- i18n-pages-b (docs home)
  };

export default de;

// --- i18n-pages-a: alt texts for the screenshots on the download, support, product and pricing pages ---
Object.assign(de, {
  newProfile: 'Der Dialog „New browser profile“ in PassKeel mit Feldern für Name, Gruppe, Gerät und Proxy.',
  newProfileDetail: 'Der Dialog „New browser profile“ in PassKeel mit Feldern für Name, Gruppe, Gerät und Proxy.',
  editorExtensions: 'Registerkarte „Extensions“ im Profileditor mit den Erweiterungen, die dieses Profil lädt – aus dem Profil selbst und aus seiner Gruppe.',
  profilesDark: 'Die Liste „Browser profiles“ von PassKeel im dunklen Design mit gruppierten Profilen, Tags, Status, Sync-Zustand und Proxy-Standorten.',
  editorCookies: 'Registerkarte „Cookies“ im Profileditor mit Cookie-Export im Netscape-Format und eingefügten Cookies für shop.example.org zum Import.',
  editorSecurity: 'Registerkarte „Security“ im Profileditor mit Schaltern, um das Profil mit einer PIN zu sperren, es bei Inaktivität zu schließen, die Zeitzone an die Proxy-IP anzupassen und es auszublenden.',
  supportBundle: 'Die Karte für das Support-Paket mit den Dateien, die es enthält, und einer Liste dessen, was nie enthalten ist, etwa Cookies, gespeicherte Passwörter und Proxy-Zugangsdaten.',
  schedules: 'Die Registerkarte „Schedules“ mit einer täglichen Ausführung am Morgen, einer wöchentlichen Aktualisierung und einer pausierten Prüfung alle zwei Stunden, mit den nächsten Ausführungszeiten und Ein/Aus-Schaltern.',
  synchronizerDetail: 'Der Dialog des Fenster-Synchronizers mit drei ausgewählten Profilen, eines davon als Leitfenster, und Optionen, Navigation, Tabs und Fenstergröße mit Tastenverzögerung zu spiegeln.',
  editorGeneral: 'Profileditor für „Shop EU – Berlin“ auf der Registerkarte „General“ mit Name, Gruppe, Tags, Startverhalten und Notizen.',
  editorProxy: 'Registerkarte „Proxy“ im Profileditor mit dem zugewiesenen Berliner Proxy, seinem Typ, seiner IP-Adresse, seinem Standort, Netz und seiner Geschwindigkeit.',
  editorProxyDetail: 'Registerkarte „Proxy“ im Profileditor mit dem zugewiesenen Berliner Proxy, seinem Typ, seiner IP-Adresse, seinem Standort, Netz und seiner Geschwindigkeit.',
  editorJson: 'Der Dialog „Edit as JSON“ mit dem vollständigen Einstellungsdokument eines Profils und einer Prüfzeile darunter.',
  proxyDialog: 'Der Dialog „Add proxy“ nach dem Einfügen einer Proxy-Zeile, mit dem Namen Amsterdam sowie ausgefülltem Host, Port und Zugangsdaten.',
  proxyDialogDetail: 'Der Dialog „Add proxy“ nach dem Einfügen einer Proxy-Zeile, mit dem Namen Amsterdam sowie ausgefülltem Host, Port und Zugangsdaten.',
  proxiesDark: 'Proxy-Liste von PassKeel im dunklen Design mit benannten Proxys, ihren Standorten, Prüfergebnissen und Geschwindigkeiten.',
  proxyEdit: 'Der Dialog „Edit proxy“ mit dem Namen London, Typ SOCKS5, Host 203.0.113.24, Port 1080 und einem Benutzernamen.',
  versions: 'Der Cloud-Sync-Dialog eines Profils: Sync ist an, das Profil ist aktuell, und frühere Versionen von zwei Computern lassen sich wiederherstellen.',
  versionsDetail: 'Der Cloud-Sync-Dialog eines Profils: Sync ist an, das Profil ist aktuell, und frühere Versionen von zwei Computern lassen sich wiederherstellen.',
  share: 'Der Dialog „Share“ für „Shop EU – Berlin“ mit zwei Teammitgliedern und ihren Rechten zum Öffnen, Bearbeiten, für Proxy und Export sowie einem Feld, um jemanden per E-Mail hinzuzufügen.',
  shareDetail: 'Der Dialog „Share“ für „Shop EU – Berlin“ mit zwei Teammitgliedern und ihren Rechten zum Öffnen, Bearbeiten, für Proxy und Export sowie einem Feld, um jemanden per E-Mail hinzuzufügen.',
  handover: 'Der Übergabe-Dialog: Das Profil ist auf dem „Travel laptop“ geöffnet, mit einer Schaltfläche, die diesen Computer bittet, es zu schließen und zu übergeben.',
  conflict: 'Der Sync-Dialog erklärt, dass sich das Profil auf zwei Computern geändert hat und welche Version verwendet wird, mit einer Schaltfläche, um stattdessen die Version dieses Computers zu nutzen.',
  editorAccess: 'Registerkarte „Access“ im Profileditor: Das Profil ist mit zwei Teammitgliedern geteilt, jeweils mit Rechten zum Öffnen, Bearbeiten, für Proxy und Export.',
  transfer: 'Der Dialog „Transfer“, um ein Profil an ein anderes Konto zu übertragen, mit ausgefüllter E-Mail-Adresse des Empfängers.',
  keelNewTab: 'Die Seite „Neuer Tab“ im Keel-Browser mit türkis getönter Tableiste und Symbolleiste, einem Suchfeld und der Schaltfläche „Keel anpassen“',
  keelTabs: 'Der Keel-Browser mit vier geöffneten Tabs und der Startseite von PassKeel',
  keelMemorySaver: 'Die Leistungseinstellungen von Keel mit eingeschaltetem Arbeitsspeicher-Sparmodus auf der Stufe „Maximal“',
  keelAbout: 'Die Seite „Über Keel“ mit der Version 160.0.8180.0',
  keelSleeping: 'Die Tableiste des Keel-Browsers, in der zwei schlafende Tabs neben aktiven abgeblendet erscheinen',
} satisfies ShotAlts);
