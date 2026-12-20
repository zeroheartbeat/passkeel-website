---
title: 'Laptop verloren oder ersetzt: So kommen alle Profile auf den neuen Computer zurück'
description: 'Ihr Laptop ist verloren, gestohlen oder einfach kaputt. Was Sie zuerst tun, wie Ihre PassKeel-Profile auf einen neuen Computer zurückkommen und wie Sie vorsorgen.'
date: 2026-12-20
tags: ['sync', 'security', 'guides']
---

Ein Laptop bleibt im Zug liegen. Oder er fällt vom Schreibtisch, oder er startet eines Morgens einfach nicht mehr. Ihre Browserprofile waren darauf: der kleine Shop, den Sie nebenher betreiben, die Konten Ihrer Kunden als Freelancer, Ihre private E-Mail und Ihre Bank. Was nun?

Dieser Beitrag richtet sich an Privatpersonen, die PassKeel auf ihrem eigenen Laptop nutzen. Er behandelt drei Dinge: was Sie in der ersten Stunde tun, wenn der Laptop verloren oder gestohlen wurde, wie Sie alle Profile auf einen neuen Computer zurückholen, und was Sie heute einrichten, damit ein verlorener Laptop ärgerlich ist, aber keine Katastrophe.

Vorab eine ehrliche Anmerkung. Ob Profile zurückkommen, hängt vom **Cloud-Sync** ab, und den gibt es in jedem Tarif ab Solo. Der Free-Tarif hat keinen Sync: Seine Profile bleiben auf dem Computer, auf dem sie erstellt wurden. Ist dieser Computer weg, sind es auch die Profile. Mehr dazu weiter unten.

## Laptop verloren oder gestohlen: die erste Stunde

Beginnen Sie mit dem Konto, nicht mit den Profilen. Nutzen Sie dafür einen anderen Computer mit PassKeel oder den neuen, sobald PassKeel darauf installiert ist.

1. **Melden Sie den verlorenen Laptop ab.** Öffnen Sie **Account > Computers** (Konto > Computer). Dort steht jeder Computer mit Namen, System, Grafikkarte und dem Zeitpunkt, zu dem er zuletzt gesehen wurde. Wählen Sie **Sign out** (Abmelden) neben dem fehlenden Laptop. Das beendet seine Sitzungen und gibt die Profile frei, die er geöffnet hatte, sodass sie sich anderswo öffnen lassen.
2. **Ändern Sie Ihr Passwort.** Wählen Sie unter **Account > Security** die Option **Change password** (Passwort ändern) und setzen Sie das Häkchen bei **Sign out all other computers** (Alle anderen Computer abmelden). Ihre Profile bleiben mit denselben Schlüsseln verschlüsselt; nur das Passwort, das sie entsperrt, ändert sich.
3. **Schalten Sie die Anmeldung in zwei Schritten ein**, falls sie noch aus ist. Sie verlangt einen 6-stelligen Code aus einer Authenticator-App, wenn sich jemand auf einem neuen Computer anmeldet.

Einen Computer abzumelden ist keine Fernlöschung. Dateien, die schon auf der Festplatte des Laptops liegen, bleiben dort. Geschützt werden sie durch das, was Sie vorher eingerichtet haben: die Laufwerksverschlüsselung und Anmeldung von Windows sowie die PIN-Sperre von PassKeel. Bei einem Profil mit **Lock with PIN** (Mit PIN sperren) sind Cookies und gespeicherte Anmeldungen verschlüsselt. Eine Kopie seiner Dateien nützt ohne Ihre PIN also nichts.

War in einem Profil etwas Sensibles und es war nicht gesperrt, gehen Sie davon aus, dass jemand seine Sitzungen nutzen könnte. Melden Sie sich von einem anderen Gerät aus bei dieser Website ab, wo die Website das erlaubt, und ändern Sie dort das Passwort.

## Die Profile auf dem neuen Computer zurückholen

Dieser Teil ist kurz, denn der Sync erledigt die Arbeit.

1. Installieren Sie PassKeel aus dem Microsoft Store auf dem neuen Computer. Eine Installation enthält auch den Browser; mehr brauchen Sie nicht.
2. Melden Sie sich mit E-Mail-Adresse und Passwort an (und mit dem Code aus Ihrer Authenticator-App, wenn die Anmeldung in zwei Schritten aktiv ist).
3. PassKeel fügt die Profile hinzu, die Sie synchronisiert haben, und sagt das auch: „Signed in. 12 profiles from your other computers were added.“ (Angemeldet. 12 Profile von Ihren anderen Computern wurden hinzugefügt – mit Ihrer eigenen Zahl.)

Die Profile erscheinen sofort in der Liste, mit dem Status **In the cloud** (In der Cloud). Die Dateien eines Profils werden beim ersten Öffnen auf diesem Computer heruntergeladen. Sie warten also nicht auf alles auf einmal.

Jedes Profil kommt zurück mit:

- seinen Cookies, dem lokalen Speicher und den gespeicherten Anmeldungen, sodass Sie bei den meisten Websites angemeldet bleiben,
- seinen offenen Fenstern und Tabs,
- allen Fingerprint-Einstellungen, seinen Notizen, Tags und seiner Gruppe,
- seinem Proxy samt Passwort (er wird der Proxy-Bibliothek dieses Computers hinzugefügt),
- seiner PIN-Sperre und dem Status „ausgeblendet“.

Die vollständige Liste steht unter [So funktioniert der Cloud-Sync](/de/docs/sync/how-it-works).

### Dasselbe Gerät auf anderer Hardware

Ihr neuer Laptop hat wahrscheinlich eine andere Grafikkarte oder einen anderen Bildschirm. Ein Profil behält seine eigene Identität, wo immer es geöffnet wird, einschließlich der Grafikkarte, die es meldet. Websites sehen also dasselbe Gerät wie vorher. Stammt die neue Grafikkarte von einem anderen Hersteller, sagt PassKeel Ihnen das: Das Profil zeigt Websites weiterhin seine alte Grafikkarte, aber Zeichnungen kommen von der neuen Hardware und fallen etwas anders aus – ähnlich wie nach einem Treiber-Update.

Ist der neue Bildschirm anders groß, wählen Sie **Fit this monitor** (An diesen Monitor anpassen) auf dem Tab **Fingerprint** des Profils. Damit übernimmt das Profil Größe und Skalierung dieses Monitors und ändert sonst nichts. Einzelheiten finden Sie unter [Profile auf anderen Computern](/de/docs/profiles/other-computers).

### Was Sie neu einrichten

Manches gehört zu einem Computer, nicht zu einem Profil, und kommt deshalb nicht mit:

- **Erweiterungen.** Die Erweiterungsbibliothek und die Zuordnung, welches Profil welche Erweiterung nutzt, gelten je Computer. Die Daten einer Erweiterung (ihre Einstellungen) werden synchronisiert. Sobald Sie die Erweiterung wieder hinzufügen, sind ihre Einstellungen also zurück.
- **Vorlagen**, **Aufzeichnungen und Zeitpläne der Automatisierung**, **API-Schlüssel** und App-Einstellungen.
- **Offline-Daten einiger großer Web-Apps.** Damit Uploads klein bleiben, werden die großen Offline-Datenbanken von Apps wie Gmail, Slack oder WhatsApp Web nicht synchronisiert. Ihre Cookies schon, sodass Sie meist angemeldet bleiben. Manche Websites speichern die Anmeldung aber in diesen Daten; dort müssen Sie sich eventuell neu anmelden.

### Auch Ihre E-Mail kommt zurück

Wenn Sie **Mails** nutzen, werden die Einstellungen jedes Mail-Kontos samt Anmeldung und Proxy wie Profile synchronisiert. Die Konten funktionieren auf dem neuen Computer also sofort. Die Mails selbst kommen vom Mailserver; bei mehreren großen Postfächern kann der erste Download dauern. Seit PassKeel 2.5.1 öffnen sich Ihre Browserprofile sofort, während Mails heruntergeladen werden, und der Eintrag **Mails** im Menü zeigt **Syncing** (Synchronisiert), bis alles da ist.

Konten mit der Einstellung **Only on this computer** („Nur auf diesem Computer“) kommen nicht mit; diese fügen Sie neu hinzu.

## Was verloren gehen kann

Der Sync lädt ein Profil hoch, wenn es sauber geschlossen wird, und alles noch nicht Hochgeladene etwa einmal pro Minute. Ein verlorener Laptop kostet Sie also die Änderungen seit dem letzten Upload eines Profils. In der Praxis ist das meist die Sitzung, die offen war, als der Laptop verschwand.

Zwei Fälle verdienen einen Gedanken:

- **Profile mit „Nur auf diesem Computer“.** Sie haben die Cloud nie erreicht, und das war Ihre Entscheidung. Ist der Laptop weg, sind sie es auch. Verstehen Sie diese Einstellung als „Ich nehme in Kauf, das zu verlieren“.
- **Profile im Free-Tarif.** Ohne Sync gibt es keine Kopie an anderer Stelle. Ein verschlüsselter Export eines ganzen Profils ist geplant, aber heute lässt sich ein Profil außerhalb des Syncs nicht sichern.

Ist nach dem Umzug etwas schiefgegangen, etwa ein Profil, das abgemeldet zurückkam, öffnen Sie seinen Dialog **Sync…**. Unter **Versions** (Versionen) hält PassKeel 5 frühere Versionen jedes synchronisierten Profils bereit, und **Restore** (Wiederherstellen) macht eine davon auf allen Computern zur aktuellen Version. Siehe [Versionen und Konflikte](/de/docs/sync/versions).

## Ein ersetzter Laptop ist einfacher

Wenn Sie auf einen neuen Laptop umsteigen und der alte noch funktioniert, gehen Sie in dieser Reihenfolge vor:

1. Schließen Sie auf dem alten Laptop Ihre Profile und wählen Sie dann **⋯ > Sync all** (Alle synchronisieren), um alles hochzuladen, was noch nicht in der Cloud ist. Prüfen Sie die Spalte **Status**: Überall sollte **Synced** (Synchronisiert) stehen, außer bei Profilen, die Sie bewusst „Nur auf diesem Computer“ halten.
2. Entscheiden Sie über diese Profile. Wenn Sie eines auf dem neuen Laptop haben möchten, öffnen Sie seinen Dialog **Sync…**, schalten **Sync this profile** (Dieses Profil synchronisieren) ein und lassen es hochladen.
3. Melden Sie sich auf dem neuen Laptop an und öffnen Sie ein paar Profile, um zu prüfen, dass alles so ist, wie Sie es verlassen haben.
4. Wählen Sie auf dem alten Laptop **Sign out** und setzen Sie das Häkchen bei **Also remove this account's profiles from this computer** (Profile dieses Kontos auch von diesem Computer entfernen). PassKeel warnt Sie, wenn ein Profil nie synchronisiert wurde, denn das ginge verloren. Bestätigen Sie mit **Remove and sign out**.

Unsere [Checkliste für einen neuen Arbeitscomputer](/de/blog/new-work-computer-checklist) geht denselben Umzug ausführlicher durch.

## Heute vorsorgen, in zehn Minuten

Über einen verlorenen Laptop denkt man am besten nach, bevor er verloren ist:

- **Lassen Sie den Sync eingeschaltet** für jedes Profil, das Sie nicht neu aufbauen möchten. Er ist standardmäßig an, solange Sie angemeldet sind, ab dem Tarif Solo.
- **Schalten Sie die Anmeldung in zwei Schritten ein** und speichern Sie die 10 Wiederherstellungscodes in Ihrem Passwortmanager, nicht nur auf dem Laptop. Verlieren Sie Ihr Telefon, funktioniert ein Wiederherstellungscode auf der Seite zum Zurücksetzen des Passworts.
- **Sperren Sie die wichtigen Profile** mit Ihrer PIN: Bank, Zahlungsdienste und Kundenkonten, an denen Geld hängt. Siehe [Profile mit PIN-Sperre und ausgeblendete Profile](/de/docs/profiles/protection).
- **Schalten Sie die Laufwerksverschlüsselung von Windows ein** und nutzen Sie eine Windows-Anmeldung. PassKeel schützt seine eigenen Geheimnisse, ist aber keine Festplattenverschlüsselung.
- **Werfen Sie ab und zu einen Blick auf Account > Computers** und melden Sie Computer ab, die Sie nicht mehr nutzen.

## Was PassKeel nicht kann

PassKeel kann Ihren Laptop weder finden noch aus der Ferne löschen. Es ist kein VPN und keine Sicherung Ihres ganzen Computers: Dokumente und Fotos brauchen ihre eigene Sicherung. Und es kann Sie nicht bei einer Website abmelden; dafür ist die Sicherheitsseite der jeweiligen Website da. Was es kann: Ihre Browserprofile zurückbringen, angemeldet und als dasselbe Gerät.

## Erste Schritte

Holen Sie PassKeel auf der [Download-Seite](/de/download) aus dem Microsoft Store, melden Sie sich an und prüfen Sie, ob Ihre wichtigen Profile **Synced** zeigen. Wenn Sie den Free-Tarif nutzen und dieses Sicherheitsnetz möchten, zeigt die [Preisseite](/de/pricing), welche Tarife Sync enthalten. Wie Sync und Übergabe im Hintergrund funktionieren, lesen Sie in [So funktionieren verschlüsselter Sync und Übergabe](/de/blog/encrypted-sync-and-hand-over).
