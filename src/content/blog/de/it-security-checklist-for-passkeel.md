---
title: 'Eine Sicherheits-Checkliste für die IT: was PassKeel speichert, wo, und wie Sie es absichern'
description: 'Für IT- und Sicherheitsverantwortliche: wo PassKeel Profildaten ablegt, was wer verschlüsselt, PIN-Sperre, Abmelden, Protokolle und Telemetrie als Checkliste.'
date: 2026-12-19
tags: ['security', 'teams', 'guides']
---

Jemand in Ihrem Team möchte PassKeel für Kundenkonten, Marktplatz-Shops oder Werbekonten nutzen. Bevor Sie zustimmen, haben Sie berechtigte Fragen. Wo liegen die Daten? Was verlässt den Computer? Wer könnte sie lesen? Was passiert, wenn ein Laptop verloren geht oder jemand das Unternehmen verlässt?

Dieser Beitrag richtet sich an IT-Administratoren, Sicherheitsverantwortliche und die Person in einem kleinen Unternehmen, die am Ende beides macht. Es ist eine Checkliste für einen Nachmittag, die sich an das hält, was PassKeel tatsächlich tut – und was nicht.

## 1. Wissen, wo die Daten auf jedem Computer liegen

Alles, was PassKeel auf einem Computer speichert, liegt in einem Ordner: `%LOCALAPPDATA%\PassKeel`. Dazu gehören die Profildatenbank, die Browserdaten jedes Profils, die installierten Browserversionen, Protokolle und Einstellungen. **Settings > Data and storage** (Einstellungen > Daten und Speicher) zeigt **Data folder**, **Profiles folder** und **Logs folder**, jeweils mit **Show folder**. Sie müssen also nicht raten.

Weil der Ordner in den lokalen App-Daten des Windows-Benutzers liegt, gehört er zu diesem Windows-Konto.

**Prüfen:** Der Ordner liegt auf jedem Laptop auf einem verschlüsselten Laufwerk. PassKeel schützt seine eigenen Geheimnisse (nächster Punkt), ist aber keine Festplattenverschlüsselung.

## 2. Verstehen, was verschlüsselt ist und von wem

Es gibt drei Ebenen, und es hilft, sie auseinanderzuhalten.

- **Geheimnisse auf dem Computer.** Speicherschlüssel, Proxy-Passwörter, API-Schlüssel und Tokens werden mit dem Windows-Datenschutz verschlüsselt und sind an das Windows-Konto gebunden.
- **Profile mit PIN-Sperre.** Ist bei einem Profil **Lock with PIN** (mit PIN sperren) eingeschaltet, sind seine Cookies und gespeicherten Anmeldungen verschlüsselt. Eine Kopie der Profildateien ist ohne die PIN nutzlos. Beim Öffnen fragt PassKeel auf jedem Computer nach der PIN.
- **Synchronisierte Profile.** Jedes Profil wird vor dem Hochladen auf dem Computer mit AES-256-GCM verschlüsselt und über TLS gesendet. Die Server speichern nur das verschlüsselte Ergebnis. Die Daten liegen in der EU (Deutschland, AWS Frankfurt).

**Der Kompromiss, offen gesagt.** Damit sich ein vergessenes Passwort per E-Mail zurücksetzen lässt, ohne alle Profile zu verlieren, bewahrt PassKeel eine versiegelte Wiederherstellungskopie des Kontoschlüssels auf. Der Schlüssel dazu liegt getrennt von der Datenbank und ihren Backups und wird nur für das Zurücksetzen verwendet. Das heißt: **PassKeel könnte synchronisierte Profile technisch entschlüsseln.** Der Sync ist uns gegenüber nicht Ende-zu-Ende-verschlüsselt. Soll ein Profil den Computer nie verlassen, öffnen Sie seinen Dialog **Sync…** und schalten **Sync this profile** aus. Sein Status wird dann **Only on this computer** („Nur auf diesem Computer“), und es erreicht unsere Server nie. Die ganze Erklärung finden Sie unter [So funktioniert der Cloud-Sync](/de/docs/sync/how-it-works#how-its-encrypted).

**Prüfen:** Legen Sie fest, welche Profile synchronisiert werden dürfen und welche **Only on this computer** bleiben müssen, und halten Sie es schriftlich fest.

## 3. Die Konten schützen, nicht nur die Computer

Jede Person meldet sich mit ihrem eigenen Konto bei PassKeel an. Machen Sie Folgendes zum Teil des Onboardings:

- **Anmeldung in zwei Schritten.** Unter **Account** ergänzt **Two-step sign-in** die Anmeldung auf einem neuen Computer um einen 6-stelligen Code aus einer Authenticator-App. Laut Doku ist das der wirksamste Schutz für ein Konto, besonders für Owner und Admins eines Teams. PassKeel zeigt einmalig 10 Wiederherstellungscodes; lassen Sie diese im Passwortmanager des Unternehmens speichern.
- **Sitzungen.** Sitzungen gelten 30 Tage. **Account > Computers** listet jeden angemeldeten Computer mit System, Grafik und letzter Aktivität. **Sign out** neben einem Eintrag „ends its sessions and releases the profiles it has open“ (beendet seine Sitzungen und gibt seine geöffneten Profile frei).
- **Passwortwechsel.** Wer sein Passwort ändert, kann **Sign out all other computers** ankreuzen, wenn jemand anderes das alte Passwort kennen könnte.

**Prüfen:** Jeder Owner und Admin hat die Anmeldung in zwei Schritten aktiviert. Niemand teilt ein PassKeel-Konto mit anderen; geben Sie jeder Person ein eigenes und teilen Sie stattdessen Profile.

Jeden Schritt finden Sie unter [Kontosicherheit](/de/docs/account/security).

## 4. Die Profile sperren, die Schaden anrichten können

Die Konto-PIN ist eine 6-stellige PIN pro Konto. Sie wird auf dem Computer geprüft und nie an die Server von PassKeel gesendet. Auf dem Tab **Security** eines Profils finden Sie drei Schutzfunktionen:

- **Lock with PIN** für Zahlungs-, Admin- und Kundenkonten, bei denen es um Geld geht. Nach einer richtigen PIN fragt PassKeel 5 Minuten lang nicht erneut. Dieses Zeitfenster endet früher, wenn Windows gesperrt wird, beim Abmelden, wenn das PassKeel-Fenster geschlossen wird oder mit **Hide hidden profiles now**.
- **Hide** (ausblenden) nimmt ein Profil aus der Liste, der Suche und der API, bis jemand ausgeblendete Profile mit der PIN anzeigt. Ausblenden ist keine Verschlüsselung; nutzen Sie es zusammen mit der Sperre.
- **Close when idle** schließt ein ungenutztes Profil nach 5 bis 60 Minuten (oder einer eigenen Zeit). Ein Profil mit PIN-Sperre ist danach wieder gesperrt.

**Prüfen:** Sensible Profile sind gesperrt, und Windows selbst sperrt nach kurzer Inaktivität, was das PIN-Zeitfenster beendet. Mehr dazu unter [Profile mit PIN-Sperre und ausgeblendete Profile](/de/docs/profiles/protection).

## 5. Gemeinsam genutzte und geliehene Computer

Wenn sich jemand abmeldet, bleiben die Profile auf dem Computer, aber ausgeblendet; wer sich mit einem anderen Konto anmeldet, sieht sie nicht. Auf einem gemeinsam genutzten oder geliehenen Computer gibt es eine stärkere Option: Kreuzen Sie beim Abmelden **Also remove this account's profiles from this computer** an. Synchronisierte Profile kommen zurück, sobald sich die Person anderswo anmeldet. PassKeel warnt, wenn ein Profil nie synchronisiert wurde, denn es ginge verloren.

**Prüfen:** Eine schriftliche Regel für gemeinsam genutzte PCs, zum Beispiel „immer mit **Also remove this account's profiles from this computer** abmelden“.

## 6. Die kleinste passende Rolle vergeben

In einem Team-Arbeitsbereich sind Profile mit dem Schlüssel des Teams verschlüsselt, nicht mit dem einer einzelnen Person. Die Rollen reichen von **Owner** und **Admin** über **Manager** und **Member** bis zu **Viewer**: Viewer sehen Namen und Status, können aber keine Profile öffnen. Member sehen nur Profile, die mit ihnen geteilt wurden, mit den vergebenen Rechten. Um zum Beispiel Cookies eines geteilten Profils zu exportieren, braucht man das Recht **Export data and automate**. Das ist wichtig, denn exportierte Cookies sind so gut wie eine Anmeldung.

Verlässt jemand das Team, beendet **Remove** den Zugriff: „Their access ends now and every key they had is replaced.“ (Der Zugriff endet sofort, und jeder Schlüssel der Person wird ersetzt.) Seien Sie ehrlich mit der Grenze: Entfernen macht nicht ungeschehen, was jemand bereits gesehen hat. Wenn das wichtig ist, melden Sie die betroffenen Konten auf ihren Websites ab und ändern Sie die Passwörter. Unser Beitrag [Wenn jemand das Unternehmen verlässt](/de/blog/when-an-employee-leaves) beschreibt den Tag selbst, und [Workspaces, Rollen und Einladungen](/de/docs/teams/workspaces) enthält die vollständige Rollentabelle.

**Prüfen:** Die meisten Personen sind **Member**; nur wer das Team selbst verwaltet, ist **Admin**.

## 7. Wissen, was protokolliert wird, und wo

PassKeel führt zwei Protokolle:

- Das **Audit-Protokoll** des Teams (**Team > Audit log**, nur für Owner und Admins) erfasst Einladungen, Rollenänderungen, Team-Schlüssel, Freigaben, Übertragungen und Profile, die ins Team oder aus ihm verschoben wurden. Sie können es durchsuchen und mit **Export as CSV** exportieren.
- Das **Aktivitätsprotokoll** (**Settings > Activity log**) listet, was auf diesem Computer getan wurde, von einer Person in der App oder von einem Skript über die API: geöffnete und geschlossene Profile, exportierte Cookies, erstellte oder gelöschte API-Schlüssel, geänderte Einstellungen. Es bleibt auf diesem Computer und lässt sich als CSV oder JSON exportieren.

Unabhängig davon erfassen die Server von PassKeel zur Sicherheit und gegen Missbrauch, welcher Computer und welche Netzwerkadresse ein Konto nutzen und wann Profile geöffnet werden – nie das Surfen oder den Inhalt der Profile. Diese Daten werden 12 Monate aufbewahrt. Siehe [Audit-Protokoll und Aktivitätsprotokoll](/de/docs/teams/activity-log).

## 8. Skripte und die lokale API

Wenn Ihr Team automatisiert: Die lokale API lauscht nur auf `127.0.0.1`, andere Computer im Netzwerk erreichen sie also nicht. Jede Anfrage braucht einen API-Schlüssel, und Anfragen von Webseiten ohne gültigen Schlüssel werden abgelehnt. Geben Sie jedem Skript einen eigenen Schlüssel mit klarer Bezeichnung, damit Sie ein Werkzeug sperren können, ohne die anderen anzuhalten. Skripte, die Profile mit PIN-Sperre öffnen, müssen die PIN bei jedem Öffnen mitsenden.

**Prüfen:** Keine API-Schlüssel in geteilten Dokumenten oder im Quellcode; ein Schlüssel pro Werkzeug.

## 9. Telemetrie, Absturzberichte und Support-Pakete

Beim Start sendet PassKeel ein anonymes Start-Ereignis, in den Worten der App „only a random install ID, the app version and the Windows version. Never your profiles, sites, proxies, account or anything you type.“ (Nur eine zufällige Installations-ID, die App-Version und die Windows-Version. Nie Ihre Profile, Websites, Proxys, Ihr Konto oder etwas, das Sie eingeben.) Es ist standardmäßig eingeschaltet. Sie schalten es unter **Settings > Privacy > Send anonymous usage statistics** aus, oder bei verwalteten Installationen mit der Umgebungsvariable `PASSKEEL_NO_TELEMETRY=1`, die es ausschaltet und ausgeschaltet lässt.

Absturzberichte bleiben auf dem Computer; PassKeel lädt sie nie hoch. Ein Support-Paket ist eine Zip-Datei, die auf dem Computer erstellt und nie hochgeladen wird. Sie entscheiden, ob Sie es senden, und es enthält nichts aus dem Inneren eines Profils. Einzelheiten finden Sie unter [Datenschutz-Einstellungen](/de/docs/account/privacy) und auf der Seite [Telemetrie](/de/telemetry).

## Was PassKeel nicht tut

Zu einer fairen Checkliste gehören die Grenzen. PassKeel ist kein VPN und keine Festplattenverschlüsselung, und es kann keinen Computer schützen, der bereits kompromittiert ist. Wegen der oben beschriebenen Wiederherstellungskopie ist der Sync gegenüber PassKeel nicht Ende-zu-Ende-verschlüsselt. Und keine Einstellung ersetzt gute Gewohnheiten: eigene Konten pro Person, gesperrte Bildschirme und Anmeldung in zwei Schritten auf den Websites selbst. Die Seite [Sicherheit](/de/security) beschreibt, was wir auf unserer Seite tun und wie Sie eine Schwachstelle melden.

## Erste Schritte

Installieren Sie PassKeel aus dem Microsoft Store über die [Download-Seite](/de/download) und gehen Sie diese Liste mit einem Testprofil durch, bevor Sie es im Unternehmen einführen. Beginnen Sie mit der Anmeldung in zwei Schritten, der PIN und der Entscheidung zum Sync.
