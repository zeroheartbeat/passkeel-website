---
title: 'So funktionieren verschlüsselter Sync und Übergabe'
description: 'Wie PassKeel Profile auf allen Ihren Computern gleich hält: was wie verschlüsselt wird, unser Kompromiss bei der Wiederherstellung, ein Computer zur Zeit und Versionskonflikte.'
date: 2026-11-18
tags: ['Sync', 'Sicherheit', 'Hintergrund']
---

Ein Browserprofil ist eine Menge Zustand: Cookies und Anmeldungen, lokaler Speicher und IndexedDB, offene Tabs, Einstellungen von Erweiterungen, der Proxy, die Geräteidentität. Diesen Zustand sicher zwischen Computern zu bewegen ist schwieriger, als es klingt. Kopieren Sie einen Profilordner, während der Browser läuft, erhalten Sie eine defekte Kopie. Öffnen Sie dasselbe Profil gleichzeitig auf zwei Computern, setzt sich eine Reihe von Änderungen durch, und die andere geht verloren. Laden Sie es unverschlüsselt hoch, hat jeder, der den Server kontrolliert, Ihre Sitzungen.

Der Cloud-Sync von PassKeel beruht auf drei Antworten: auf dem Computer verschlüsseln, ein Profil immer nur an einem Ort geöffnet halten und nie stillschweigend eine Version verwerfen. Dieser Beitrag geht jede davon durch – einschließlich des einen Kompromisses, den wir bewusst eingegangen sind.

## Was synchronisiert wird

Ein synchronisiertes Profil enthält alles, was *genau dieses* Profil ausmacht:

- seinen Namen, Notizen, Tags und seine Gruppe;
- jede Fingerprint-Einstellung, seine Startseiten und was beim Öffnen passiert;
- seinen Proxy, einschließlich Passwort;
- Cookies, lokalen Speicher, IndexedDB, Service Worker und zwischengespeicherte Website-Daten;
- gespeicherte Anmeldungen sowie offene Fenster und Tabs, damit „Dort weitermachen, wo ich aufgehört habe“ auf jedem Computer funktioniert;
- Daten von Erweiterungen, etwa deren Einstellungen.

Manches bleibt auf jedem Computer: die Erweiterungsbibliothek selbst (jeder Computer installiert Erweiterungen), Vorlagen, Automatisierungsaufzeichnungen und Zeitpläne, API-Schlüssel, App-Einstellungen und Browser-Caches. Einige sehr große Web-Apps legen umfangreiche Offlinedatenbanken an; diese werden nicht synchronisiert, damit Uploads klein bleiben. Ihre Cookies und ihr Speicher aber schon, sodass Sie angemeldet bleiben.

## Verschlüsselt, bevor es den Computer verlässt

Jedes Profil wird auf Ihrem Computer mit AES-256-GCM verschlüsselt, **bevor** es hochgeladen wird, und über TLS übertragen. Die Server von PassKeel speichern das verschlüsselte Ergebnis. Auch Ihr Passwort verlässt Ihren Computer nie: Es entsperrt Ihren Kontoschlüssel lokal, und bei der Anmeldung beweisen Sie, dass Sie es kennen, ohne es zu senden.

Uploads sind inkrementell. Nach dem ersten Upload werden nur die geänderten Teile eines Profils übertragen, die meisten Synchronisierungen sind also klein. Ihre Daten werden in der EU gespeichert, in Deutschland.

## Der Kompromiss, für den wir uns entschieden haben

Hier wollen wir ganz offen sein. Würden Profile nur mit einem Schlüssel verschlüsselt, der aus Ihrem Passwort abgeleitet ist, wären bei einem vergessenen Passwort alle synchronisierten Profile endgültig verloren. Unserer Erfahrung nach ist das für die meisten Menschen ein weit wahrscheinlicherer Schaden als das Risiko, vor dem es schützt.

Deshalb bewahrt PassKeel zusätzlich eine **versiegelte Wiederherstellungskopie** Ihres Kontoschlüssels auf. Damit können Sie ein vergessenes Passwort per E-Mail zurücksetzen und behalten Ihre Profile. Der Schlüssel, der diese Kopie öffnet, wird getrennt von unserer Datenbank und deren Backups aufbewahrt und nur für das Zurücksetzen von Passwörtern verwendet. Die Folge: **PassKeel könnte synchronisierte Profile technisch entschlüsseln.** Der Sync ist verschlüsselt, aber nicht Ende-zu-Ende-verschlüsselt uns gegenüber, und wir behaupten auch nichts anderes.

Wenn ein Profil Ihren Computer nie verlassen darf, schalten Sie in seinem Sync-Dialog **Sync this profile** aus. Sein Status wird **Only on this computer**, und nichts schaltet den Sync von selbst wieder ein.

## Wann hochgeladen wird

Sie müssen nichts drücken. Ein neues Profil wird wenige Sekunden nach dem Anlegen hochgeladen. Ein geöffnetes Profil wird hochgeladen, wenn es **sauber geschlossen** wird, denn erst dann sind seine Dateien vollständig und konsistent. Alles, was noch aussteht, wird etwa einmal pro Minute erneut versucht, ein Profil nach dem anderen, das zuletzt genutzte zuerst. Profile von Ihren anderen Computern kommen ebenfalls etwa einmal pro Minute an, auch wenn das PassKeel-Fenster geschlossen ist; ihre Dateien werden beim ersten Öffnen heruntergeladen.

Wird ein Profil nicht sauber geschlossen (Absturz, Stromausfall), werden seine Änderungen beim nächsten sauberen Schließen hochgeladen oder wenn Sie **Sync now** wählen. Ist der Server nicht erreichbar, warten Uploads und werden von selbst wiederholt.

## Ein Computer zur Zeit

Das schwierigste Problem beim Profil-Sync ist nicht die Verschlüsselung, sondern die Gleichzeitigkeit. Browserdaten lassen sich nicht Datei für Datei zusammenführen: Zwei Kopien einer Cookie-Datenbank, die sich beide geändert haben, lassen sich nicht zu einer korrekten vereinen. Deshalb ist ein synchronisiertes Profil immer **nur auf einem Computer** geöffnet.

Wenn Sie ein Profil öffnen, setzt PassKeel eine Sperre darauf. Solange es offen ist, meldet sich der Computer jede Minute. Öffnen Sie dasselbe Profil dann auf einem anderen Computer, sagt PassKeel Ihnen, dass es anderswo geöffnet ist, nennt den Computer und bietet **Ask to close it there** an. Was dann passiert, hängt davon ab, wessen Computer es ist:

- **Ihre eigenen Computer übergeben sofort.** Der andere Computer schließt das Profil, speichert es, lädt die Änderungen hoch, und das Profil öffnet sich dort, wo Sie sind – meist innerhalb einer Minute. Lassen Sie es auf dem Desktop-PC offen, öffnen Sie es abends auf dem Laptop, und es zieht um.
- **Der Computer eines Teammitglieds wartet, bis das Profil unbenutzt ist.** Wir ziehen niemandem ein Profil unter den Händen weg, während er darin arbeitet. Standardmäßig wird es nach 10 Minuten ohne Eingabe in diesem Fenster geschlossen, gespeichert und übergeben. Das Teammitglied sieht die Anfrage und kann **Keep it open** oder **Close and hand over** wählen; jeder Computer legt seine eigene Wartezeit fest oder schaltet die automatische Übergabe ab.

Ein verbundenes Automatisierungsskript zählt als Aktivität, ein laufender Job wird also nie durch eine Übergabeanfrage unterbrochen.

## Wenn ein Computer verschwindet

Manchmal antwortet der Computer, auf dem ein Profil geöffnet ist, einfach nicht mehr: Er wurde mit offenem Profil ausgeschaltet oder hat seine Verbindung verloren. Nach 10 Minuten ohne Rückmeldung gilt die Sperre als verwaist, und PassKeel bietet **Take over** an. Das Profil öffnet sich dann aus seiner zuletzt hochgeladenen Version. In einem Team können nur Owner und Admins übernehmen; in Ihrem persönlichen Workspace können Sie es immer.

Nicht synchronisierte Änderungen des verschwundenen Computers werden nicht verworfen. Meldet er sich zurück, werden sie als **Konfliktversion** aufbewahrt.

## Zwei Versionen, beide behalten

Konflikte entstehen, wenn sich dasselbe Profil an zwei Orten geändert hat, ohne dass einer die Änderungen des anderen gesehen hat: nach einer Übernahme oder nachdem jemand **Open offline** gewählt hat, während ein anderer Computer das Profil hatte. PassKeel bestimmt nie stillschweigend einen Gewinner. Das Profil zeigt **Two versions**, und sein Sync-Dialog meldet „This profile was changed on two computers. We kept both“ (das Profil wurde auf zwei Computern geändert, beide Fassungen wurden behalten), mit einer Schaltfläche, um stattdessen die andere Version zu verwenden. Die Version, die Sie nicht wählen, bleibt in der Versionsliste.

Unabhängig davon wird jeder Upload zu einer Version. Free behält eine frühere Version, kostenpflichtige Tarife behalten fünf, und alle Tarife behalten zusätzlich bis zu fünf Konfliktversionen. **Restore** macht eine frühere Version überall zur aktuellen und speichert Ihre nicht synchronisierten Änderungen zuvor als Version – so lässt sich auch eine Wiederherstellung rückgängig machen.

## Offline

PassKeel funktioniert offline mit Profilen, die bereits auf Ihrem Computer sind, solange es seinen Dienst in den letzten 72 Stunden erreicht hat. Beim Öffnen eines synchronisierten Profils wird normalerweise die Sperre beim Server geprüft; ist der Server nicht erreichbar, steht **Open offline** bereit – mit dem Hinweis, es nur zu verwenden, wenn kein anderer Computer das Profil hat.

## Abmelden

Jedes Profil gehört zu einem Konto. Meldet sich jemand anderes am selben Computer an, sieht er Ihre Profile nicht. Wenn Sie sich abmelden, bleiben Ihre Profile auf dem Computer, aber ausgeblendet; an einem gemeinsam genutzten Computer können Sie sie beim Abmelden entfernen, und synchronisierte Profile kommen zurück, wo immer Sie sich als Nächstes anmelden. Um die Profile eines verlorenen Laptops freizugeben, melden Sie ihn auf einem beliebigen anderen Computer unter **Account > Computers** ab.

## Weiterlesen

Die Dokumentation beschreibt jeden Teil im Detail: [So funktioniert der Sync](/docs/sync/how-it-works), [Übergabe zwischen Computern](/docs/sync/hand-over) und [Versionen und Konflikte](/docs/sync/versions). Zur Sicherheit, einschließlich der Meldung von Schwachstellen, lesen Sie die [Sicherheitsseite](/security).
