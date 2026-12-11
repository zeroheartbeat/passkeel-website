---
title: 'Sperren, ausblenden, abmelden: Profile an gemeinsam genutzten Computern schützen'
description: 'Profile im Büro und zu Hause: Wie PIN-Sperre, Ausblenden, Schließen bei Inaktivität und Abmelden in PassKeel schützen – und was sie nicht leisten können.'
date: 2026-12-06
tags: ['Sicherheit', 'Anleitungen', 'mehrere Computer']
---

Profile [zwischen Büro und Zuhause](/blog/office-and-home-profiles-everywhere) mitzunehmen ist praktisch, bedeutet aber, dass Ihre Profile auf mehr als einem Computer liegen. Zu Hause ist das meist unproblematisch. Im Büro setzt sich vielleicht ein Kollege an Ihren Platz, während Sie in einer Besprechung sind, der PC wird mit der nächsten Schicht geteilt, oder die IT gibt Ihren Rechner nächstes Jahr an jemand anderen weiter.

Für genau diese Fälle hat PassKeel einige Schutzfunktionen – verschiedene Werkzeuge für verschiedene Risiken. Dieser Beitrag erklärt jedes davon in einfachen Worten, auch, wovor es nicht schützt.

## Eine PIN für Ihr Konto

Sperren und Ausblenden nutzen beide Ihre **Konto-PIN**: eine 6-stellige PIN, die – so beschreibt es die App – jedes gesperrte Profil öffnet und ausgeblendete Profile anzeigt, auf all Ihren Computern. Sie müssen sie nur einmal festlegen.

PassKeel fordert Sie mit **Create your PIN** dazu auf, sobald Sie zum ersten Mal ein Profil sperren oder ausblenden; Sie können sie auch unter **Settings > Security** festlegen oder ändern. Dieselbe PIN gilt auf Ihrem Büro-PC und Ihrem Heim-PC. Sie wird auf Ihrem Computer geprüft und nie an die Server von PassKeel gesendet.

## Lock with PIN: für Profile, mit denen Fremde Schaden anrichten könnten

Öffnen Sie den Editor eines Profils, gehen Sie zum Tab **Security** und aktivieren Sie **Lock with PIN**. Cookies und gespeicherte Anmeldungen des Profils werden verschlüsselt, und zum Öffnen ist Ihre PIN nötig, auf jedem Computer.

Gut zu wissen:

- Nachdem Sie Ihre PIN eingegeben haben, fragt PassKeel **5 Minuten** lang nicht erneut danach (ab PassKeel 2.1.4): Gesperrte Profile öffnen sich, Sperren lassen sich ändern und ausgeblendete Profile werden ohne Nachfrage angezeigt. Die 5 Minuten zählen ab Ihrer PIN und verlängern sich nicht durch Nutzung. Sie enden vorzeitig, wenn Sie **Hide hidden profiles now** wählen, Windows sperren, sich abmelden oder das PassKeel-Fenster schließen, und wenn die PIN geändert oder zurückgesetzt wird. Die PIN wird nie auf der Festplatte gespeichert.
- Die Sperre wird synchronisiert: Ein Profil, das Sie zu Hause sperren, ist auch im Büro gesperrt.
- Gesperrte Profile tragen in der Liste ein Schloss-Symbol. Um die Sperre aufzuheben, brauchen Sie die PIN.
- Skripte, die ein gesperrtes Profil über die lokale API öffnen, müssen bei jedem Öffnen die PIN mitsenden.

Nutzen Sie die Sperre für die Profile, auf die es ankommt: Zahlungs- und Admin-Konten, Kundenkonten mit Guthaben, alles, was Sie nicht von irgendwem an Ihrem Schreibtisch geöffnet sehen möchten.

**Falsche Versuche sind begrenzt.** Die ersten vier falschen PINs in Folge kosten nichts; nach dem 5. bis 9. Fehlversuch müssen Sie vor dem nächsten Versuch warten (30 Sekunden, dann länger, bis zu 5 Minuten). Nach 10 Fehlversuchen wird die PIN auf diesem Computer deaktiviert, bis sie mit Ihrem Kontopasswort zurückgesetzt wird. Sie haben sie selbst vergessen? Mit **Forgot PIN?** und Ihrem Kontopasswort legen Sie eine neue fest, und nichts geht verloren: Ihre gesperrten Profile öffnen sich mit der neuen PIN.

## Hide: ein Profil aus dem Blickfeld nehmen

Auf demselben Tab **Security** aktivieren Sie **Hide**: Das Profil verschwindet aus der Liste, der Suche und der API, bis Sie ausgeblendete Profile anzeigen. Ausgeblendete Profile fallen auch aus Gruppen, Zählungen und Automatisierungen heraus, und der Ausblendstatus wird mit Ihren anderen Computern synchronisiert.

Um sie zu sehen, wählen Sie **⋯ > Show hidden profiles…** und geben Ihre PIN ein. Sie verschwinden von selbst wieder, wenn Windows gesperrt wird, nach 10 Minuten ohne Nutzung, beim Abmelden und beim Schließen von PassKeel. Mit **Hide hidden profiles now** unter **Settings > Security** blenden Sie sie auch sofort aus – eine gute Gewohnheit, bevor Sie den Schreibtisch verlassen.

Die App ist bei dieser Grenze ehrlich, und wir sind es auch: Ausblenden ist keine Verschlüsselung, es hält das Profil nur aus dem Blickfeld; um seine Daten zu schützen, sperren Sie es mit Ihrer PIN. Ausblenden verhindert, dass ein Kollege beim Blick auf Ihre Liste den Namen eines Profils sieht. Sperren verhindert, dass er es öffnet. Für Profile, die privat bleiben müssen, nutzen Sie beides.

## Close when idle: kein offenes Profil am leeren Schreibtisch

Eine Sperre hilft nur, wenn ein Profil geschlossen ist. Lassen Sie ein gesperrtes Profil offen und gehen weg, ist es offen. **Close when idle**, ebenfalls auf dem Tab **Security**, schließt ein Profil, das niemand nutzt: nach 5, 15 (Standard), 30 oder 60 Minuten oder nach einer eigenen Zeit. PassKeel zählt Maus- und Tastatureingaben im Fenster des Profils, und Profile, in denen eine Automatisierung läuft, bleiben offen. Eine Minute vorher bietet ein Hinweis **Keep open** an.

Zusammen mit **Lock with PIN** heißt das: Ein Profil, das Sie im Büro vergessen haben, sperrt sich nach einer Weile von selbst wieder.

<a id="signing-out-of-a-shared-or-office-pc"></a>

## Abmelden an einem gemeinsam genutzten PC oder Büro-PC

Wählen Sie **Sign out** unten im Menü. Ihre Profile bleiben auf dem Computer, sind aber laut App ausgeblendet, bis Sie sich wieder anmelden, und für niemanden sichtbar, der sich hier mit einem anderen Konto anmeldet. Jedes Profil gehört zu einem Konto, und wer sich am selben PC bei PassKeel anmeldet, sieht nur seine eigenen Profile.

An einem Computer, den Sie teilen oder bald zurückgeben, setzen Sie den Haken bei **Also remove this account's profiles from this computer**. Die Option ist für gemeinsam genutzte Computer gedacht: Synchronisierte Profile bleiben in Ihrem Konto und kommen zurück, wenn Sie sich an einem beliebigen Computer anmelden. PassKeel weist Sie vorher darauf hin, wenn ein Profil nie synchronisiert wurde, denn dieses ginge verloren, und bestätigt mit **Remove and sign out**.

Bevor die Sitzung endet, schließt das Abmelden Ihre offenen Profile (**Close and sign out**) und schließt anstehende Uploads ab. So lassen Sie Ihre letzten Änderungen nicht auf dem Büro-PC zurück.

**Laptop verloren oder am Büro-PC angemeldet geblieben?** Öffnen Sie auf einem beliebigen anderen Computer **Account > Computers** und wählen Sie **Sign out** neben dem betreffenden Gerät. Das beendet dessen Sitzungen und gibt die Profile frei, die dort geöffnet sind. Wenn Sie die Anmeldung in zwei Schritten aktivieren (**Account**, unter **Security**), kann sich jemand, der Ihr Passwort erfährt, ohne Ihr Smartphone trotzdem nicht an einem neuen Computer anmelden.

## Delete forever heißt: aus Ihrem Konto entfernt

Manchmal ist die richtige Antwort, ein Profil ganz loszuwerden. Im **Trash** bleibt es 30 Tage lang wiederherstellbar. **Delete forever** (oder **Empty trash**) löscht es, und seit Version 2.1.3 schließt das die Cloud ein: Laut Bestätigung werden Cookies, Anmeldungen und Browserdaten des Profils von diesem Computer und aus der Cloud Ihres Kontos gelöscht, damit es auf Ihren anderen Computern nicht wieder auftaucht.

Was auf Ihren anderen Computern passiert: Innerhalb von etwa einer Minute bemerken sie, dass das Profil aus Ihrer Cloud verschwunden ist. Eine Kopie, die dort nur aufgelistet war, verschwindet; eine Kopie, deren Dateien heruntergeladen wurden, wandert mit ausgeschaltetem Sync in den Papierkorb dieses Computers. Wenn Sie zu Hause ein sensibles Profil löschen, lohnt es sich also, auch auf dem Büro-PC den Papierkorb zu leeren. Mehr dazu in [ein Profil endgültig löschen](/blog/deleting-a-profile-everywhere).

## Was diese Schutzfunktionen nicht können

Ganz offen zu den Grenzen:

- Ausblenden ist keine Verschlüsselung. Sperren schon.
- Eine Sperre schützt ein geschlossenes Profil. Ein offenes Profil an einem nicht gesperrten, unbeaufsichtigten Arbeitsplatz ist offen. Sperren Sie Windows, wenn Sie weggehen (das blendet auch ausgeblendete Profile wieder aus).
- Software, die unter Ihrem eigenen Windows-Benutzer läuft, kommt an dieselben Schlüssel wie PassKeel. Die PIN schützt vor einer Person an der Tastatur und vor kopierten Dateien, nicht vor Schadsoftware in Ihrem Benutzerkonto.
- Hat jemand bereits Daten aus einem offenen Profil kopiert, kann keine Einstellung sie zurückholen. Ändern Sie die Passwörter der betroffenen Websites.

## Eine sinnvolle Einrichtung für Büro und Zuhause

1. Legen Sie Ihre PIN einmal unter **Settings > Security** fest.
2. Sperren Sie die Profile mit Geld, Admin-Rechten oder Kundendaten.
3. Blenden Sie die Profile aus, deren Namen allein schon niemand sehen soll, und sperren Sie auch diese.
4. Aktivieren Sie **Close when idle** für gesperrte Profile, die Sie im Büro nutzen.
5. Sperren Sie Windows, wenn Sie den Schreibtisch verlassen, und nutzen Sie **Hide hidden profiles now**, falls Sie ausgeblendete Profile angezeigt hatten.
6. Melden Sie sich an einem gemeinsam genutzten PC mit **Also remove this account's profiles from this computer** ab.

Die Dokumentation geht Schritt für Schritt vor: [Profile mit PIN-Sperre und ausgeblendete Profile](/docs/profiles/protection) und [Kontosicherheit](/docs/account/security). Für die Sync-Seite derselben Routine lesen Sie [Büro und Zuhause: dieselben Profile auf jedem Computer](/blog/office-and-home-profiles-everywhere).
