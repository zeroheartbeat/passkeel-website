---
title: 'So funktioniert der Cloud-Sync'
nav: 'So funktioniert der Sync'
slug: sync/how-it-works
description: 'Was PassKeel synchronisiert, wie verschlüsselt wird (und der Kompromiss bei der Wiederherstellung), wann hochgeladen wird, Tarifgrenzen, ein Profil nur auf einem Computer halten, Offline-Nutzung und die Bezeichnungen des Sync-Status.'
keywords: 'cloud sync encrypted encryption end-to-end escrow recovery upload automatic only on this computer offline plan limit storage size cap status synced waiting two versions sync all synchronisierung verschlüsselt verschlüsselung wiederherstellung hochladen automatisch nur auf diesem computer offline tarifgrenze speicher größe status synchronisiert alle synchronisieren'
---

Der Cloud-Sync hält Ihre Profile auf all Ihren Computern gleich. Öffnen Sie ein Profil morgens auf Ihrem Desktop-Computer und abends auf Ihrem Laptop: dieselben Cookies, Anmeldungen, Tabs und Einstellungen und dieselbe Geräteidentität.

Der Sync ist **standardmäßig aktiv**, solange Sie angemeldet sind, in jedem Tarif mit Sync (ab Solo). Der Tarif Free hat keinen Sync: Profile bleiben auf dem Computer, auf dem sie angelegt wurden, und die Sync-Einstellungen nennen den Tarif, der ihn hat.

## Was synchronisiert wird <span id="what-is-synced"></span>

| Mit jedem Profil synchronisiert | Pro Computer geführt |
|---|---|
| Name, Notizen, Tags und Gruppenname | Die Erweiterungsbibliothek und welche Erweiterungen jedes Profil nutzt |
| Jede Fingerprint-Einstellung, Startseiten und „When it opens“ (Beim Öffnen) | Vorlagen |
| Der Proxy (einschließlich seines Passworts) | Automatisierungsaufzeichnungen und Zeitpläne |
| Cookies, lokaler Speicher, IndexedDB, Service Worker und zwischengespeicherte Website-Daten | API-Schlüssel und App-Einstellungen |
| Gespeicherte Anmeldungen | Installierte Browserversionen |
| Geöffnete Fenster und Tabs, damit „dort weitermachen, wo Sie aufgehört haben“ überall funktioniert | Das lokale Aktivitätsprotokoll |
| Erweiterungsdaten (zum Beispiel die Einstellungen einer Erweiterung) | Browser-Caches |
| PIN-Sperre und Ausblendestatus | |

Der Proxy eines synchronisierten Profils wird der Proxy-Bibliothek des anderen Computers hinzugefügt (oder dort zugeordnet), wenn das Profil ankommt.

Einige große Web-Apps halten umfangreiche Offline-Datenbanken (zum Beispiel Gmail, Slack, Microsoft Teams, WhatsApp Web, Outlook, Google Drive und Docs, Figma und Discord). Deren Offline-Speicher wird nicht synchronisiert, damit Uploads klein bleiben; ihre Cookies und ihr lokaler Speicher schon, sodass Sie angemeldet bleiben.

## So wird verschlüsselt <span id="how-its-encrypted"></span>

Jedes Profil wird **auf Ihrem Computer verschlüsselt, bevor es hochgeladen wird**, mit AES-256-GCM, und über TLS gesendet. Die Server von PassKeel speichern nur das verschlüsselte Ergebnis. Ihr Passwort verlässt Ihren Computer nie: Es entsperrt Ihren Kontoschlüssel lokal, und bei der Anmeldung weisen Sie nach, dass Sie es kennen, ohne es zu senden.

<div class="pk-note pk-warning">

**Der Kompromiss bei der Wiederherstellung, offen gesagt.** Damit Sie ein vergessenes Passwort per E-Mail zurücksetzen können, *ohne Ihre synchronisierten Profile zu verlieren*, bewahrt PassKeel zusätzlich eine versiegelte Wiederherstellungskopie Ihres Kontoschlüssels auf. Der Schlüssel, der sie öffnet, wird getrennt von unserer Datenbank und ihren Sicherungen aufbewahrt und nur zum Zurücksetzen von Passwörtern verwendet. Das bedeutet: **PassKeel könnte synchronisierte Profile technisch entschlüsseln**; der Sync ist uns gegenüber also nicht Ende-zu-Ende-verschlüsselt. Wir haben uns dafür entschieden, weil der Verlust aller Profile durch ein vergessenes Passwort der wahrscheinlichere Schaden war. Darf ein Profil Ihren Computer nie verlassen, stellen Sie es auf **Only on this computer** („Nur auf diesem Computer“, siehe unten). Mehr dazu auf der Seite [Sicherheit](/security).

</div>

Ihre Daten werden in der EU gespeichert (Deutschland, AWS Frankfurt).

## Wann hochgeladen wird

Sie müssen nichts tun. PassKeel lädt hoch:

- ein neues Profil wenige Sekunden nach dem Anlegen,
- ein geöffnetes Profil, **wenn es sauber geschlossen wird**,
- alles noch nicht Hochgeladene etwa einmal pro Minute, ein Profil nach dem anderen (zuletzt genutzte zuerst),
- Änderungen an Gruppe oder Proxy eines geschlossenen Profils, einen Moment später.

Hochgeladen werden nur die Teile eines Profils, die sich geändert haben; nach dem ersten Upload sind die meisten Syncs daher klein.

Profile von Ihren anderen Computern kommen etwa einmal pro Minute an, auch wenn das PassKeel-Fenster geschlossen ist. Sie erscheinen sofort in der Liste; die Dateien jedes Profils werden beim ersten Öffnen hier heruntergeladen.

Manuelle Steuerung, wenn Sie sie brauchen:

- **Sync now** (Jetzt synchronisieren) im Dialog **Sync…** eines Profils (Zeilenmenü) lädt seine Änderungen hoch oder holt eine neuere Version.
- **⋯ > Sync all** (Alle synchronisieren) lädt jedes Profil hoch, das noch nicht in der Cloud ist, außer denen mit „Only on this computer“.
- **⋯ > Check for new profiles** (Nach neuen Profilen suchen) holt sofort Profile von Ihren anderen Computern.

Wurde ein Profil nicht normal geschlossen (ein Absturz, ein Stromausfall oder Schließen im Offline-Zustand), werden seine Änderungen beim nächsten sauberen Schließen hochgeladen oder wenn Sie **Sync now** wählen. Ist der Sync-Server nicht erreichbar, werden Uploads aufbewahrt und von selbst erneut versucht.

![Der Sync-Dialog während des Uploads eines Profils, mit einem Fortschrittsbalken für die erledigten Dateien.](../../../../assets/shots/app/sync-progress.webp)

## Sync-Status <span id="sync-status"></span>

Die Spalte **Status** zeigt den Sync-Zustand jedes Profils:

| Bezeichnung | Bedeutung |
|---|---|
| **Waiting to sync** (Wartet auf Sync) | Noch nicht hochgeladen; das geschieht in Kürze |
| **Syncing…** (Wird synchronisiert …) | Wird hoch- oder heruntergeladen |
| **Synced** (Synchronisiert) | Auf dem neuesten Stand |
| **Open here** (Hier geöffnet) | Auf diesem Computer geöffnet (wird beim Schließen hochgeladen) |
| **Open elsewhere** (Anderswo geöffnet) | Auf einem anderen Computer geöffnet; siehe [Übergabe](/docs/sync/hand-over) |
| **In the cloud** (In der Cloud) | Seine Dateien wurden noch nicht auf diesen Computer heruntergeladen; das geschieht beim ersten Öffnen |
| **Two versions** (Zwei Versionen) | Es wurde auf zwei Computern geändert; siehe [Konflikte](/docs/sync/versions#conflicts-two-versions) |
| **Taken over** (Übernommen) | Ein anderer Computer hat es übernommen, während es hier geöffnet war |
| **Sync problem** (Sync-Problem) | Der letzte Sync ist fehlgeschlagen; öffnen Sie **Sync…**, um den Grund zu sehen |
| **Only on this computer** („Nur auf diesem Computer“) | Der Sync ist für dieses Profil ausgeschaltet |
| **Not synced: plan full** (Nicht synchronisiert: Tarif voll) | Ihr Tarif hat in der Cloud keinen Platz dafür |

## Ein Profil nur auf einem Computer halten

Öffnen Sie den Dialog **Sync…** des Profils und schalten Sie **Sync this profile** (Dieses Profil synchronisieren) aus. Sein Status wird zu **Only on this computer**: „PassKeel won't upload it by itself.“ (PassKeel lädt es nicht von selbst hoch.) Nichts schaltet den Sync von selbst wieder ein. Eine Kopie, die schon in der Cloud liegt, bleibt dort, bis Sie sie löschen ([Aus der Cloud löschen](/docs/sync/versions#delete-a-profile-from-the-cloud)).

Profile, die nur auf einem Computer liegen, zählen weiterhin zur Profilgrenze Ihres Tarifs.

## Tarifgrenzen <span id="plan-limits"></span>

| | Free | Solo | Pro | Team | Scale |
|---|---|---|---|---|---|
| Profile pro Konto (synchronisierte und lokale zusammen) | 5 | 50 | 200 | 1.000 | 5.000 |
| Größengrenze pro synchronisiertem Profil | Kein Sync | 200 MB | 500 MB | 500 MB | 500 MB |
| Verschlüsselter Sync-Speicher (Konto gesamt) | Kein Sync | 2 GB | 10 GB | 50 GB | 200 GB |
| Aufbewahrte frühere Versionen pro Profil | Kein Sync | 5 | 5 | 5 | 5 |

- **Profilgröße:** Ist ein Profil größer als die Grenze Ihres Tarifs, werden zuerst optionale Browserdaten (etwa der Favicon-Cache) weggelassen, die größten zuerst: „Other computers rebuild it.“ (Andere Computer bauen sie neu auf.) Sind schon die wesentlichen Daten allein zu groß, wird das Profil nicht hochgeladen.
- **Tarif voll:** Profile, die nicht passen, zeigen **Not synced: plan full** und bleiben auf diesem Computer. „It uploads by itself when there's room.“ (Es wird von selbst hochgeladen, sobald Platz ist.)
- **Speicher voll:** Uploads stoppen mit „The workspace's storage is full“ (Der Speicher des Workspaces ist voll), bis Sie Platz schaffen (nicht benötigte Cloud-Kopien löschen) oder in einen größeren Tarif wechseln.

Siehe [Tarife und Grenzen](/docs/account/plans).

## Offline-Nutzung <span id="offline-use"></span>

- PassKeel funktioniert offline mit Profilen, die bereits auf Ihrem Computer liegen, solange es seinen Dienst in den letzten **72 Stunden** erreicht hat. In den letzten 24 Stunden dieser Frist warnt es Sie; danach öffnet und erstellt es keine Profile mehr, bis Sie wieder online sind („PassKeel couldn't reach the PassKeel service for 72 hours…“, PassKeel konnte den PassKeel-Dienst 72 Stunden lang nicht erreichen …). Auflisten, Bearbeiten, Schließen und Exportieren funktionieren weiterhin.
- Beim Öffnen eines **synchronisierten** Profils prüft PassKeel normalerweise beim Sync-Server, dass kein anderer Computer es geöffnet hat. Ist der Server nicht erreichbar, meldet PassKeel „Can't reach the sync server to open *name*“ (Sync-Server zum Öffnen von *Name* nicht erreichbar) und bietet **Open offline** (Offline öffnen) an. Tun Sie das nur, wenn kein anderer Computer das Profil nutzt; andernfalls erhalten Sie [zwei Versionen](/docs/sync/versions#conflicts-two-versions). Die Änderungen werden beim nächsten Schließen hochgeladen, sobald Sie online sind.

## Abmelden und andere Konten

Jedes Profil gehört zu einem Konto. Meldet sich jemand anderes auf demselben Computer bei PassKeel an, sieht, öffnet und lädt er Ihre Profile nicht hoch. Wenn Sie sich abmelden, bleiben Ihre Profile ausgeblendet auf dem Computer, bis Sie sich wieder anmelden; siehe [Von diesem Computer abmelden](/docs/account/security#sign-out-of-this-computer).

## Aus Skripten

`GET /v1/sync/profiles` listet den Sync-Zustand jedes Profils auf, `POST /v1/profiles/{id}/sync/now` synchronisiert eines, `PUT /v1/profiles/{id}/sync` schaltet den Sync ein oder aus, und `POST /v1/sync/all` führt **Sync all** aus. Siehe die [Endpunkt-Referenz](/docs/reference/api#account-and-cloud-sync).
