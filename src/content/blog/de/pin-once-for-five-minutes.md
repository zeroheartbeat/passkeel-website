---
title: 'PIN einmal eingeben, 5 Minuten arbeiten: PassKeel 2.1.4'
description: 'PassKeel 2.1.4 fragt nicht mehr bei jedem Klick nach Ihrer PIN. Was die 5 Minuten abdecken, was sie vorzeitig beendet und warum gesperrte Profile geschützt bleiben.'
date: 2026-12-11
tags: ['security', 'product']
---

Wenn Sie einige PassKeel-Profile gesperrt halten (Ihre Bank, das Werbekonto eines Kunden, den Admin-Zugang Ihres Shops), kennen Sie die PIN-Abfrage wahrscheinlich besser, als Ihnen lieb ist. Ein Profil öffnen: PIN. Das nächste öffnen: wieder PIN. Ausgeblendete Profile anzeigen und dann eines davon entsperren: PIN, PIN.

Das war Absicht. Frühere Versionen kannten überhaupt keinen Zustand „eine Weile entsperrt“, also fragte jede einzelne Aktion. Das war sicher, aber ermüdend. PassKeel 2.1.4, jetzt im Microsoft Store, ändert das auf eine kleine Weise, die Sie jeden Tag bemerken werden:

**Nachdem Sie Ihre PIN eingegeben haben, fragt PassKeel 5 Minuten lang nicht erneut danach.**

Dieser Beitrag erklärt, was diese 5 Minuten abdecken, was sie vorzeitig beendet und warum die Änderung den Schutz Ihrer gesperrten Profile nicht schwächt. Er richtet sich an alle, die PassKeel auf ihrem eigenen Computer nutzen; wenn Sie Automatisierung einsetzen, finden Sie gegen Ende einen kurzen Abschnitt für Sie.

## Kurz zur Erinnerung: Was die PIN schützt

PassKeel hat eine **6-stellige PIN** für Ihr ganzes Konto. Sie öffnet jedes gesperrte Profil und zeigt ausgeblendete an, auf all Ihren Computern. Sie legen sie nur einmal fest.

Sie verwenden sie an zwei Stellen:

- **Lock with PIN** (Tab **Security** des Profils) verschlüsselt die Cookies und gespeicherten Anmeldungen des Profils. Ohne Ihre PIN lässt sich das Profil auf keinem Computer öffnen.
- **Hide** nimmt ein Profil aus der Liste, der Suche und der API, bis Sie **Show hidden profiles…** wählen und Ihre PIN eingeben. Wie die App sagt: Ausblenden ist keine Verschlüsselung, es hält das Profil nur aus dem Blickfeld. Nutzen Sie beides für Profile, die privat bleiben müssen.

Ihre PIN wird auf Ihrem Computer geprüft und nie an die Server von PassKeel gesendet. Mehr zur Wahl zwischen diesen Schutzfunktionen lesen Sie in [Sperren, ausblenden und abmelden](/de/blog/lock-and-hide-profiles-on-shared-computers).

## Was sich in 2.1.4 geändert hat

Wenn Sie in der PassKeel-App die richtige PIN eingeben, beginnt ein 5-Minuten-Fenster. Währenddessen:

- **Öffnen sich gesperrte Profile ohne Nachfrage.** Bankprofil öffnen, schließen, das Profil des Kunden öffnen: eine PIN für beide.
- **Lassen sich Sperren ohne Nachfrage ändern.** **Lock with PIN** für ein weiteres Profil ein- oder auszuschalten fragt nicht erneut.
- **Werden ausgeblendete Profile ohne Nachfrage angezeigt.** Anzeigen, das richtige finden und öffnen, alles mit derselben PIN.
- **Fragt das gleichzeitige Öffnen mehrerer gesperrter Profile nur einmal.** Wählen Sie fünf gesperrte Profile aus und starten Sie sie zusammen: Sie geben die PIN für das erste ein, die übrigen folgen.

Die Abfrage sagt das jetzt selbst: „This profile is locked. Enter your PIN to open it. PassKeel won’t ask again for 5 minutes.“

Die 5 Minuten zählen ab dem Moment, in dem Sie Ihre PIN eingegeben haben. Die Nutzung von PassKeel verlängert sie nicht. Danach fragt das nächste gesperrte Profil wieder, und neue 5 Minuten beginnen.

## Was die 5 Minuten vorzeitig beendet

Das Fenster ist für „Ich sitze am Schreibtisch und arbeite“ gedacht. Alles, was darauf hindeutet, dass Sie weggegangen sind, schließt es sofort:

- **Sie sperren Windows** (Windows-Taste + L, oder der Bildschirm sperrt sich von selbst).
- **Sie wählen Hide hidden profiles now** unter **Settings > Security**. Nutzen Sie das, wenn jemand an Ihren Schreibtisch kommt.
- **Sie melden sich von PassKeel ab.**
- **Sie schließen das PassKeel-Fenster.**
- **Ihre PIN wird geändert oder zurückgesetzt** oder nach zu vielen falschen Versuchen abgeschaltet.

Dieselben Ereignisse blenden auch Ihre ausgeblendeten Profile wieder aus, beides greift also ineinander: Weggehen, Windows sperren, und wenn Sie zurückkommen, sind die ausgeblendeten Profile verborgen und das nächste gesperrte Profil fragt nach Ihrer PIN.

## Warum das weiterhin sicher ist

Berechtigte Frage: Wenn PassKeel nicht mehr fragt, bleibt dann nicht etwas entsperrt?

**Der Schutz auf der Festplatte ändert sich nicht.** Cookies und gespeicherte Anmeldungen eines gesperrten Profils bleiben auf Ihrem Computer verschlüsselt, und in der Cloud, wenn Sie es synchronisieren. Die 5 Minuten entschlüsseln nichts im Voraus; sie bedeuten nur, dass PassKeel das nächste Profil ohne neue Abfrage für Sie öffnen kann.

**Nichts wird aufgeschrieben.** PassKeel hält die 5 Minuten nur im Arbeitsspeicher. Sie werden nie auf die Festplatte geschrieben und nirgendwohin gesendet, also überstehen sie weder das Schließen des Fensters noch das Abmelden oder einen Neustart.

**Nur Sie in der App bekommen die 5 Minuten.** Skripte und API-Schlüssel nicht. Mehr dazu unten.

**Falsche Versuche bleiben begrenzt.** Ab der 5. falschen PIN lässt PassKeel Sie vor dem nächsten Versuch warten (zuerst 30 Sekunden, bis zu 5 Minuten). Nach 10 falschen Versuchen ist die PIN auf diesem Computer abgeschaltet, bis Sie sie mit Ihrem Kontopasswort zurücksetzen.

Kurz: Die 5 Minuten schützen vor demselben wie zuvor (jemandem, der Ihre PIN nicht kennt) und entfernen nur die Abfragen, die Sie vor sich selbst geschützt haben.

## Ein paar Beispiele aus dem Alltag

**Morgendliche Routine.** Sie öffnen Ihre drei gesperrten Kundenprofile, um die Bestellungen der Nacht zu prüfen. Vor 2.1.4 waren das drei PINs, jetzt ist es eine.

**Ein ausgeblendetes Profil finden.** Auf einem Familien-PC halten Sie einige Profile ausgeblendet. Sie zeigen sie mit Ihrer PIN an, öffnen das benötigte, und es wird nicht erneut gefragt. Wenn Sie Windows sperren, um kurz wegzugehen, sind sie wieder ausgeblendet.

**Jemand kommt an Ihren Schreibtisch.** Wählen Sie **Hide hidden profiles now** unter **Settings > Security** oder sperren Sie einfach Windows. Beides beendet die 5 Minuten sofort.

Wenn Sie PassKeel [im Büro und zu Hause](/de/blog/office-and-home-profiles-everywhere) nutzen, gelten auf jedem Computer dieselben Regeln, und die 5 Minuten auf dem einen gelten nicht auf dem anderen.

## Wenn Sie die Local API oder Automatisierung nutzen

Für Automatisierung ändert sich nichts. Ein Skript, das ein gesperrtes Profil über die [Local API](/de/docs/local-api) öffnet, sendet die PIN weiterhin bei jeder Anfrage zum Öffnen mit, und API-Schlüssel bekommen das 5-Minuten-Fenster nie, auch nicht direkt nachdem Sie Ihre PIN in der App eingegeben haben. Das ist gewollt: Ein Skript, das unbeaufsichtigt läuft, soll keine Entsperrung erben, die Sie von Hand vorgenommen haben. Wie Skripte Profile öffnen, lesen Sie in [Automatisierung mit der Local API](/de/blog/automation-with-the-local-api).

## Loslegen

PassKeel 2.1.4 ist jetzt im Microsoft Store, und der Store aktualisiert PassKeel von selbst. Wenn Sie es bereits aus dem Store haben, erhalten Sie 2.1.4 automatisch; Sie können auch im Store **Library** öffnen und **Get updates** wählen, um sofort zu aktualisieren.

Neu bei PassKeel? [Holen Sie es aus dem Microsoft Store](/de/download), legen Sie Ihr erstes Profil an und legen Sie Ihre PIN fest, wenn Sie zum ersten Mal ein Profil sperren oder ausblenden. Alle Details finden Sie unter [Mit PIN gesperrte und ausgeblendete Profile](/de/docs/profiles/protection).
