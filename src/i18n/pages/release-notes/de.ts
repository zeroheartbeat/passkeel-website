// Release notes page strings, German (formal "Sie"). Same shape as en.ts. `notes` translates every release in
// src/releases.ts by tag; a release added there later shows in English with `untranslated` under it until its tag is
// added here. PassKeel app labels (English only) are quoted as the app shows them.
import type { ReleaseNotesStrings } from './en';

const releaseNotes: ReleaseNotesStrings = {
  meta: {
    title: 'Versionshinweise',
    description: 'Was sich in jedem Build von PassKeel und dem Keel-Browser geändert hat.',
  },
  hero: {
    eyebrow: 'Lernen',
    title: '<span class="grad">Versionshinweise</span>',
    crumb: 'Versionshinweise',
    lead: 'PassKeel {latest} und Keel {keel} sind die neuesten Versionen. Beide kommen aus dem Microsoft Store, der Updates für Sie installiert, sobald sie dort verfügbar sind (heute PassKeel {store} und Keel {keel}).',
  },
  tablist: 'Produkt',
  latest: 'Neueste',
  earlier: 'Frühere Test-Builds',
  earlierCount: '{n} Builds vor der ersten öffentlichen Version',
  keelIntro: 'Browser-Builds sind Versionen von Keel Browser aus dem Microsoft Store. Engine-Builds werden nur mit PassKeel ausgeliefert. Alle basieren auf Chromium 160.0.8180.0.',
  kindBrowser: 'Browser',
  kindEngine: 'Engine (in PassKeel)',
  buildLabel: 'Test-Build',
  untranslated: 'Diese Hinweise gibt es bisher nur auf Englisch.',
  notes: {
    'v2.1.4': [
      'Nachdem Sie Ihre PIN eingegeben haben, fragt PassKeel 5 Minuten lang nicht erneut danach: Gesperrte Profile öffnen sich, Sperren lassen sich ändern und ausgeblendete Profile werden ohne Nachfrage angezeigt. Das Sperren von Windows, „Hide hidden profiles now“ und das Schließen von PassKeel beenden diese 5 Minuten vorzeitig. Automatisierung und API übergeben die PIN weiterhin bei jeder Anfrage.',
      'Microsoft-Store-Version: Windows legt die Dateien, die PassKeel anlegt, im eigenen Speicher der Store-App ab; beim Deinstallieren oder Zurücksetzen der Store-App werden sie entfernt. Synchronisierte Profile kommen aus Ihrem Konto zurück, sobald Sie sich wieder anmelden.',
      'Verwenden Sie entweder die Setup-Version oder die Store-Version, nicht beide. Eine Installation über eine frühere Version behält Ihre Profile und Einstellungen; die Keel Engine (Chromium 160.0.8180.0) ist weiterhin enthalten.',
    ],
    'v2.1.3': [
      'Ist ein Profil zu groß für die Sync-Größe Ihres Tarifs, nennt die Meldung den Tarif, der passen würde, und Sie können festlegen, die Offline-Daten einer Website (etwa den Cache einer Web-App) nicht zu synchronisieren. Diese Daten bleiben auf diesem Computer.',
      'Umstieg von GoLogin, Dolphin Anty oder Octo Browser: Deren Profillisten aus der API und deren Proxy-Formate lassen sich importieren, ohne sie von Hand zu korrigieren. Für die eigenen verschlüsselten Exportdateien von Multilogin und Octo gibt es eine klare Meldung, was Sie stattdessen importieren können.',
      'Ein endgültig gelöschtes Profil wird auch aus der Cloud Ihres Kontos entfernt und taucht deshalb auf Ihren anderen Computern nicht wieder auf.',
      'Ein Profil, das Sie zuletzt auf diesem Computer genutzt haben, öffnet sich sofort, statt erneut heruntergeladen zu werden.',
      'Beim Öffnen eines gesperrten Profils schließt sich die PIN-Abfrage, sobald Ihre PIN akzeptiert ist, und die Zeile des Profils zeigt den Download.',
      'Beim Abmelden werden zuerst die gerade geschlossenen Profile fertig hochgeladen.',
    ],
    'v2.1.2': [
      'Sie werden benachrichtigt, wenn ein Profil mit Ihnen geteilt oder an Sie übertragen wird: eine Zahl bei „Team“, ein Banner bei „Profiles“, eine Windows-Benachrichtigung und eine E-Mail. Abschalten können Sie das unter Settings › Notifications › Shares and transfers.',
      'Geteilte Profile sind erkennbar: ein Abzeichen „Shared · Can edit“ (oder „Can open“) in der Liste und im Profilkopf, und nur der Eigentümer kann ein solches Profil löschen oder seinen Sync ändern. Der neue Filter „Shared with me“ zeigt nur diese Profile.',
      '„Team › Transfers“ hat zwei Bereiche: „Waiting for you“ und „Sent by you“. Nachdem Sie angenommen haben, steht das Profil sofort in Ihrer Liste.',
      'Korrekturen: Mit Ihnen geteilte Profile erscheinen in Ihrer Liste, auch wenn Sie keinem Team angehören; die Annahme der Übertragung eines großen Profils läuft nicht mehr in eine Zeitüberschreitung.',
      'Eine Änderung für die Microsoft-Store-Version, die alle Daten im PassKeel-Ordner unter %LOCALAPPDATA% hielt, war in diesem Build enthalten, doch der Store hat 2.1.2 und 2.1.3 nie ausgeliefert. Siehe 2.1.4.',
      'Verwenden Sie entweder die Setup-Version oder die Store-Version, nicht beide. Eine Installation über 2.1.1 behält Ihre Profile und Einstellungen; die Keel Engine (Chromium 160.0.8180.0) ist weiterhin enthalten.',
    ],
    'v2.1.1': [
      'Korrekturen: Auf einem Computer, den mehrere PassKeel-Konten nutzen, konnten Profile mit der Einstellung „Only on this computer“ unter einem anderen Konto erscheinen. Jetzt bleiben sie immer bei dem Konto, zu dem sie gehören.',
      'Ein Profil, das mit der PIN oder dem Passwort eines Kontos gesperrt ist, bleibt immer bei diesem Konto.',
      'Nutzen mehrere PassKeel-Konten denselben Computer, melden Sie sich vor der Installation von 2.1.1 mit Ihrem eigenen Konto an: Beim ersten Start gehen Profile auf dem Computer, die noch keinem Konto zugeordnet sind, an das angemeldete Konto.',
      'Eine Installation über 2.1.0 behält Ihre Profile und Einstellungen. Die Keel Engine (Chromium 160.0.8180.0) ist weiterhin enthalten, sodass PassKeel direkt nach der Installation funktioniert.',
      'Dies war die erste Version im Microsoft Store; spätere Versionen installiert der Store für Sie, sobald sie dort verfügbar sind.',
    ],
    'v2.1.0': [
      'Die erste öffentliche Version. Windows 10 und 11 (64 Bit), Installation pro Benutzer; die Keel Engine (Chromium 160.0.8180.0) ist enthalten, sodass PassKeel direkt nach der Installation funktioniert.',
      'Neue Tarife: Free (5 Profile), Solo (5 $ im Monat, 50 Profile), Pro (15 $, 200 Profile, 3 Plätze), Team (39 $, 1.000 Profile, 10 Plätze) und Scale (99 $, 5.000 Profile, unbegrenzt viele Plätze), mit niedrigeren Preisen bei jährlicher Abrechnung.',
      'Jeder Tarif enthält alle Funktionen: die lokale API und Automatisierung, den Fenster-Synchronizer, den Recorder und Zeitpläne, Cloud-Sync, Workspaces und Freigaben über Ihren Workspace hinaus. „Account › Plan“ zeigt Ihre Limits und vergleicht die Tarife.',
      'Ein neues PassKeel-Logo in der App, der Taskleiste, im Infobereich und im Installationsprogramm.',
      'Die Seite „About“ nennt den Support (support@passkeel.com) und das Unternehmen, Vanguard Systems Group LLC.',
    ],
    'test-18': [
      'Ein anonymer Installations-Ping beim Start von PassKeel: eine zufällige Installations-ID, die App-Version und die Windows-Version. Abschalten können Sie ihn unter Settings › Privacy oder mit PASSKEEL_NO_TELEMETRY=1.',
      'Enthält alles Folgende.',
    ],
    'test-17': [
      '„Share…“ und „Transfer…“ in der Profilliste und im Profilbereich, auch für mehrere Profile gleichzeitig.',
      'Verständliche Fehlermeldungen beim Teilen.',
    ],
    'test-16': [
      'Proxys haben Namen und lassen sich bearbeiten.',
      'Die Standortdatenbank lädt sich selbst herunter, sodass Profile schon ab der ersten Prüfung zur Zeitzone und Sprache ihres Proxys passen.',
      'Enthält die Korrekturen aus Test-Build 15 und Keel Engine r4.',
    ],
    'test-15': [
      'Ein Profil, das auf einem anderen Ihrer Computer geöffnet ist, wird dort auf Anforderung sofort geschlossen – nachdem es gespeichert und hochgeladen wurde.',
      'Cookie-Import und -Export bei einem geschlossenen Profil warten, bis dessen Sync abgeschlossen ist.',
      'Enthält Keel Engine r4.',
    ],
    'test-14': [
      'Profile auf einem Computer, dessen Kopie nie heruntergeladen wurde, werden wieder mit der Cloud verknüpft und heruntergeladen.',
      'Eine leere Kopie ersetzt nie Daten in der Cloud.',
    ],
    'test-13': [
      'Profile lassen sich auf jedem Computer öffnen und behalten ihre GPU-Identität.',
      'Konten bleiben auf einem gemeinsam genutzten Computer getrennt.',
      'CPU- und Speicherverbrauch für jedes geöffnete Profil.',
    ],
    'test-12': ['Behebt den Fehler „VCRUNTIME140.dll was not found“ auf einer frischen Windows-Installation.'],
    'keel-160.0.8180.0': [
      'Die erste öffentliche Version von Keel Browser für Windows (64 Bit). Er wird nur für Ihr Windows-Konto installiert und braucht keine Administratorrechte.',
      'Release-Build: Keel wird jetzt mit denselben Optimierungen gebaut wie die offiziellen Versionen von Google Chrome, daher laufen Seiten und Skripte schneller als in früheren Test-Builds.',
      'Durchgehend der Name Keel: Einstellungen, die Seite „Über“, die Meldung, dass der Browser nicht richtig beendet wurde, und weitere Bildschirme sagen Keel statt Chromium.',
      'Weniger KI-Extras: Der Bereich „KI-Innovationen“ in den Einstellungen und die Schaltfläche „KI-Modus“ in der Adressleiste sind verschwunden, und Keel fragt nicht mehr bei Google nach, ob der KI-Modus verfügbar ist.',
      'Die Hilfe im Menü, F1 und „Hilfe aufrufen“ in den Einstellungen öffnen die Keel-Seite auf passkeel.com.',
      'Menüs und Pop-ups öffnen sich auf demselben Bildschirm wie das Fenster; keine Leiste „nicht unterstütztes Befehlszeilen-Flag“ beim Start; kein falsches „Aktion erforderlich“ neben dem Profilbild.',
      'Jetzt im Microsoft Store als Keel Browser: Der Store installiert ihn und hält ihn aktuell.',
    ],
    'keel-r4': [
      'Nur Keel Engine (in PassKeel ab 0.2.0 Test-Build 15): Ein Profil behält seine angegebene GPU, wenn es auf einem Computer mit anderer Grafikhardware geöffnet wird.',
    ],
    'keel-r3.1': [
      'Mit Bildschirmen im erweiterten Modus öffnen sich Menüs, Sprechblasen und Pop-ups wieder auf dem richtigen Bildschirm (12 von 12 Platzierungen in unserem Test mit drei Bildschirmen, vorher 2 von 12).',
      'Die Profilzeile im App-Menü zeigt den Namen des Profils statt „Your Chromium“.',
      'Windows-Installationsprogramm für den Keel-Browser (pro Benutzer, ohne Administratorrechte).',
    ],
    'keel-r3': ['Nur Keel Engine: Eine Option erlaubt PassKeel, ein macOS-Profil unter Windows zu öffnen.'],
    'keel-r2.1': [
      'Keine Leiste „nicht unterstütztes Befehlszeilen-Flag“ mehr bei jedem Start.',
      'Kein falsches „Aktion erforderlich“ mehr neben dem Profilsymbol, das durch den Registry-Eintrag der Erweiterung eines anderen Herstellers ausgelöst wurde.',
    ],
    'keel-r2': [
      'Erstes Windows-Installationsprogramm: installiert in Ihren Benutzerordner, legt Verknüpfungen im Startmenü an und registriert weder einen Standardbrowser noch Dienste oder einen Updater. Bei der Deinstallation bleiben Ihre Browserdaten erhalten.',
    ],
  },
};

export default releaseNotes;
