// Sync & teams product page strings, German (formal "Sie"). Same shape as en.ts. Role names stay English as in the app.
import type { SyncTeamsStrings } from './en';

const syncTeams: SyncTeamsStrings = {
  meta: {
    title: 'Sync & Teams',
    description: 'Verschlüsselter Cloud-Sync zwischen Ihren Computern, automatische Übergabe, Team-Workspaces mit Rollen und Rechten pro Profil, Freigaben an andere Konten und Übertragungen.',
  },
  hero: {
    area: 'Sync & Teams',
    title: 'Ihre Profile auf jedem Computer,<br class="hidden sm:block" /> <span class="grad">und mit Ihrem Team</span>',
    lead: 'Profile werden verschlüsselt zwischen Ihren Computern synchronisiert, solange Sie angemeldet sind. Teams erhalten Workspaces, Rollen, Rechte pro Profil und ein Audit-Protokoll.',
    checks: ['Verschlüsselt vor dem Hochladen', 'Automatische Übergabe', 'Rollen und Rechte', 'Teilen ohne Passwörter'],
    tabs: [
      { label: 'Sync', title: 'Sync-Status', desc: 'Profile werden nach einem sauberen Schließen hochgeladen und vor dem Öffnen heruntergeladen.', tag: 'Sync' },
      { label: 'Versionen', title: 'Profilversionen', desc: 'Kostenpflichtige Tarife bewahren die letzten 5 Versionen jedes Profils auf.', tag: 'Profile › Versions' },
      { label: 'Team', title: 'Teammitglieder und Rollen', desc: 'Owner, Admin, Manager und Member, mit Plätzen je nach Tarif.', tag: 'Team' },
      { label: 'Freigabe', title: 'Ein Profil teilen', desc: 'Geben Sie Zugriff auf ein Profil, nicht auf seine Passwörter.', tag: 'Profile › Share' },
    ],
    stats: ['<b class="text-ink">AES-GCM</b>-Verschlüsselung', '<b class="text-ink">5</b> Versionen aufbewahrt', '<b class="text-ink">10</b> Mitglieder im Team-Tarif', '<b class="text-ink">1</b> Computer gleichzeitig'],
    compare: 'Tarife vergleichen',
  },
  sync: {
    eyebrow: 'Verschlüsselter Sync',
    title: 'Auf einem anderen Computer anmelden – <span class="grad">und Ihre Profile sind da</span>',
    lead: 'Jedes Profil wird standardmäßig synchronisiert, solange Sie angemeldet sind: nachdem der Browser ein sauberes Schließen bestätigt hat, und vor dem Öffnen an anderer Stelle wird es heruntergeladen. Neue Profile von Ihren anderen Computern erscheinen von selbst.',
    bullets: [
      'Auf Ihrem Computer verschlüsselt (AES-GCM), bevor es hochgeladen wird; der Server speichert nur Chiffretext und erhält nie Ihr Passwort',
      'Nur die Dateien, die ein Profil braucht, werden synchronisiert – in Blöcken, und nur was sich geändert hat',
      'Eine Größengrenze pro Profil (200 MB bei Solo, 500 MB ab Pro) und eine Warnung, die die größten Websites nennt',
      'Kostenpflichtige Tarife bewahren die letzten 5 Versionen jedes Profils auf, um jede davon wiederherzustellen',
      'Markieren Sie ein Profil mit „Nur auf diesem Computer“, und es wird nie hochgeladen',
    ],
    shotTitle: 'Profilversionen',
    callout: ['Nur Chiffretext', 'auf dem Server'],
  },
  handover: {
    eyebrow: 'Automatische Übergabe',
    title: 'Ein Profil, geöffnet <span class="grad">an nur einem Ort</span>',
    lead: 'Beim Öffnen setzt ein Profil eine Sperre, damit nie zwei Computer gleichzeitig hineinschreiben. Ist es anderswo geöffnet, sagt PassKeel Ihnen, wo und seit wann, und fordert es an.',
    bullets: [
      '<b>Ihre eigenen Computer:</b> Der andere Computer speichert das Profil, lädt es hoch und schließt es sofort; dann öffnet es sich hier mit seinen Tabs und Anmeldungen',
      '<b>Der Computer eines Teammitglieds:</b> Es wird um die Übergabe gebeten; standardmäßig wird das Profil nach 10 Minuten ohne Eingabe von selbst übergeben',
      '<b>Ein nicht mehr erreichbarer Computer:</b> Nach 10 Minuten ohne Antwort kann ein Admin die Sperre aufheben – mit dem Hinweis, dass nicht synchronisierte Änderungen verloren gehen',
    ],
    shotTitle: 'Open on this computer',
  },
  conflicts: {
    eyebrow: 'Sicher von Grund auf',
    title: 'Wenn zwei Kopien abweichen, <span class="grad">entscheiden Sie</span>',
    lead: 'Hat sich ein Profil an zwei Orten geändert, überschreibt PassKeel nie stillschweigend die eine Kopie mit der anderen. Es zeigt beide Kopien und lässt Sie wählen, und eine leere Kopie ersetzt nie Daten in der Cloud.',
    bullets: [
      'Beide Kopien werden mit Ort und Zeitpunkt der Änderung angezeigt',
      'Behalten Sie eine davon; die andere bleibt in jedem Tarif als Konfliktversion erhalten',
      'Cookie-Import und -Export bei einem geschlossenen Profil warten, bis dessen Sync abgeschlossen ist',
    ],
    shotTitle: 'Sync conflict',
  },
  teams: {
    eyebrow: 'Teams',
    title: 'Workspaces mit <span class="grad">Rollen und Plätzen</span>',
    lead: 'Legen Sie ein Team an, laden Sie Personen per E-Mail ein und geben Sie jeder genau den Zugriff, den sie braucht. Die Mitglieder sind in Ihrem Tarif enthalten (Pro: 3, Team: 10, Scale: 30); Team und Scale können weitere hinzufügen.',
    bullets: [
      'Rechte pro Gruppe und pro Profil: ansehen, öffnen, Einstellungen bearbeiten, Proxy bearbeiten, Cookies exportieren, löschen, teilen',
      'Sensible Aktionen erfordern eigene Rechte: Cookies exportieren, Proxy-Passwörter sehen',
      'Audit-Protokoll von Anmeldungen, Öffnen und Schließen (wer, wann, von welchem Computer), Einstellungsänderungen, Exporten und Rechteänderungen',
      'Wird ein Mitglied entfernt, endet sein Zugriff sofort, von ihm geöffnete Profile werden geschlossen und die Schlüssel, die es nutzen konnte, erneuert',
    ],
    shotTitle: 'Profile editor · Access',
  },
  roles: {
    title: 'Rollen <span class="grad">auf einen Blick</span>',
    items: [
      ['Owner', 'Alles, einschließlich Abrechnung, Übergabe des Teams und Ernennung von Admins.'],
      ['Admin', 'Jedes Profil; lädt Personen ein; ändert die Rollen von Managern und Members und entfernt sie.'],
      ['Manager', 'Arbeitet mit den zugewiesenen Gruppen und Profilen; sieht das Audit-Protokoll.'],
      ['Member', 'Öffnet und bearbeitet, was ihm zugewiesen ist, im Rahmen seiner Rechte.'],
    ],
  },
  share: {
    eyebrow: 'Teilen und übertragen',
    title: 'Teilen oder übertragen – <span class="grad">ohne Passwörter</span>',
    lead: 'Geben Sie jemandem ein Profil mit seiner gespeicherten Sitzung: Die Person öffnet es und ist bereits angemeldet, ohne das Passwort je zu sehen.',
    share: { file: 'Share profile', eyebrow: 'Teilen', title: 'Widerrufbarer Zugriff', text: 'Teilen Sie ein Profil mit einem Teammitglied oder mit einem beliebigen anderen PassKeel-Konto außerhalb Ihres Workspaces. Die Freigabe lässt sich jederzeit widerrufen; endet der Zugriff, wird die Kopie der anderen Person entfernt.' },
    transfer: { file: 'Transfer profile', eyebrow: 'Übertragen', title: 'Endgültig übergeben', text: 'Übergeben Sie ein Profil an ein anderes Konto, in jedem Tarif mit Sync. Der Empfänger nimmt es an, und der Schlüssel des Profils wird an sein Konto gebunden. „Share“ und „Transfer“ finden Sie direkt in der Profilliste.' },
  },
  plain: {
    title: 'Offen gesagt: wer synchronisierte Daten lesen kann',
    text: 'Profildaten und Schlüssel werden auf Ihrem Computer verschlüsselt, und der Server speichert nur Chiffretext. Damit ein vergessenes Passwort per E-Mail zurückgesetzt werden kann, ohne dass Sie Ihre Profile verlieren, bewahrt der Dienst zusätzlich eine versiegelte Wiederherstellungskopie Ihres Kontoschlüssels auf – unter einem Schlüssel, der getrennt von der Datenbank und ihren Backups liegt und nur zum Zurücksetzen dient. PassKeel könnte synchronisierte Profile also technisch entschlüsseln; das sagen wir Ihnen vorab. Profile mit „Nur auf diesem Computer“ erreichen uns nie. <a href="{security}" class="link">Details zur Sicherheit</a>.',
  },
};

export default syncTeams;
