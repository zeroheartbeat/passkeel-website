---
title: 'Eine Social-Media-Agentur führen: ein Profil pro Kunde, keine geteilten Passwörter'
description: 'Wie eine Agentur die Zugänge jedes Kunden in einem eigenen PassKeel-Profil hält, dem Team Zugriff nach Rolle gibt und die Kontrolle behält, wenn Personen oder Kunden wechseln.'
date: 2026-12-12
tags: ['teams', 'sharing', 'guides']
---

Wenn Sie eine Social-Media- oder Marketingagentur führen, kennen Sie den Ablauf. Jeder Kunde hat eine Handvoll Zugänge: eine Unternehmensseite, ein Planungstool, ein Werbekonto, vielleicht ein Shop-Backend und ein gemeinsames Postfach. Ihr Team muss jeden Tag hinein. Und irgendwo gibt es eine Tabelle, einen Chatverlauf oder einen Passwortmanager-Ordner namens „Kundenzugänge“, den mehr Leute lesen können, als sollten.

Dieser Beitrag richtet sich an Agenturinhaber und Teamleiter. Er zeigt, wie Sie Kundenarbeit in PassKeel so organisieren, dass die Zugänge jedes Kunden in einem eigenen Browserprofil liegen, Ihr Team diese Profile öffnet, ohne je ein Passwort zu sehen, und Sie in einer Minute ändern können, wer Zugriff hat, wenn jemand dazukommt, geht oder ein Kunde wechselt.

## Zuerst: Nutzen Sie die Zugriffswerkzeuge der Plattformen, wo es sie gibt

Viele Plattformen bieten ordentliche Wege, einer Agentur Zugriff zu geben: Business Manager, Partnerzugriff, Team-Plätze, delegierte Rollen. Wo eine Plattform das anbietet, nutzen Sie es. Das ist die sauberste Lösung, der Kunde behält die Kontrolle, und Sie bleiben innerhalb der Regeln der Plattform.

PassKeel hilft bei allem drumherum: bei Tools und Konten mit nur einem Zugang, beim Kunden, dem es lieber ist, dass Sie sich in seinem eigenen Konto anmelden, beim Planungstool mit einem einzigen Platz. Es ändert keine Regeln einer Plattform und ist kein Weg darum herum. Wenn eine Plattform begrenzt, wie viele Konten eine Person führen darf, halten Sie sich daran.

## Ein Profil pro Kunde

Ein PassKeel-Profil ist ein eigener Browser mit eigenen Cookies, gespeicherten Anmeldungen, eigenem Verlauf und eigenen Erweiterungen sowie einem eigenen [Fingerabdruck](/de/blog/fingerprint-consistency). Melden Sie sich im Profil eines Kunden bei dessen Konten an, bleiben sie von allen anderen Kunden getrennt. Sie melden sich nie bei einem Kunden ab, um sich beim nächsten anzumelden, und die Sitzung eines Kunden gerät nie in die eines anderen.

Ein einfacher Aufbau, der für die meisten Agenturen funktioniert:

- **Ein Profil pro Kunde**, nach dem Kunden benannt. Hat ein Kunde mehrere Marken oder Regionen, ein Profil pro Marke.
- **Gruppen** nach Ihrer Arbeitsweise: „Retainer“, „Projekte“, „Pausiert“. Gruppen sind fürs Teilen wichtig, wie Sie unten sehen.
- **Tags und Notizen** für das, was das Team wissen muss: welche Konten angemeldet sind, wer der Ansprechpartner beim Kunden ist, an welchen Tagen gepostet wird.
- **Startseiten**, damit sich das Profil direkt mit Dashboard, Postfach und Planungstool des Kunden öffnet.
- **Ein Proxy**, wo es hilft, etwa bei einem Kunden in einem anderen Land, dessen Konten eine Anmeldung von dort erwarten. Siehe [Profil und Proxy aufeinander abstimmen](/de/blog/matching-profile-to-proxy).

Wenn Sie viele ähnliche Kunden einrichten, gestalten Sie ein Profil nach Ihren Wünschen und nutzen Sie es als Vorlage. Eine Vorlage behält Gruppe, Tags, Notizen, Proxy, Startseiten und die von Hand geänderten Einstellungen, und jedes neue Profil bekommt trotzdem seinen eigenen Fingerabdruck.

## Kundenprofile in einen Team-Arbeitsbereich legen

PassKeel ordnet Profile in **Arbeitsbereichen**. **My profiles** gehört Ihnen; ein **Team-Arbeitsbereich** wird mit den Menschen geteilt, mit denen Sie arbeiten. Legen Sie unter **Team** mit **New team** einen an, wählen Sie dann Ihre Kundenprofile aus und wählen Sie **Move to another workspace**.

Ein Team hat einen eigenen Schlüssel, der auf diesem Computer erzeugt und jedem Mitglied verschlüsselt für sein Konto übergeben wird. Profile im Team sind mit dem Schlüssel des Teams verschlüsselt und werden synchronisiert. Sie liegen also auf den Computern der Teammitglieder, die sie öffnen dürfen, und nirgendwo sonst.

## Geben Sie jedem die kleinste Rolle, mit der er arbeiten kann

Jedes Teammitglied hat eine Rolle:

| Rolle | Was sie darf |
|---|---|
| **Owner** | Alles, einschließlich Abrechnung und Übergabe des Teams |
| **Admin** | Jedes Profil; Einladungen, Rollen und Entfernen (nicht andere Admins) |
| **Manager** | Jedes Profil; erstellt und teilt Profile |
| **Member** | Nur mit ihm geteilte Profile, mit den gewährten Berechtigungen |
| **Viewer** | Sieht Namen und wer ein Profil geöffnet hat; kann keine Profile öffnen |

Für eine Agentur heißt das meist: Sie sind Owner, eine Leitung für den Betrieb ist Admin, Account Manager sind Manager, Community Manager, Designer und Freelancer sind Member, mit denen nur die Profile ihrer Kunden geteilt sind.

Laden Sie Personen unter **Members** mit **Invite people**, ihrer E-Mail-Adresse und einer Rolle ein. Sie brauchen ein PassKeel-Konto, um beizutreten, und Einladungen laufen nach 7 Tagen ab.

## Kunden teilen, nicht Passwörter

Das ist der Teil, der die Tabelle „Kundenzugänge“ ersetzt. Sie melden sich einmal im Profil des Kunden bei dessen Konten an. Dann teilen Sie das **Profil**, nicht das Passwort. Das Teammitglied öffnet das Profil und ist bereits angemeldet. Es sieht oder tippt das Passwort nie, und nichts muss in einen Chat kopiert werden.

Jede Freigabe hat Berechtigungen:

- **Open**: Profil öffnen und nutzen. Neue Freigaben haben nur diese.
- **Edit settings**: Einstellungen, Proxy-Auswahl, Tags und Notizen des Profils ändern.
- **See proxy password**: das Passwort des Proxys sehen.
- **Export data and automate**: Cookies exportieren und Automatisierungstools verbinden. Ohne diese Berechtigung hat das Profil keine Automatisierungsverbindung und öffnet sich ohne Entwicklertools.

Für einen Community Manager reicht meist **Open**.

Um Zeit zu sparen, teilen Sie eine **Gruppe** statt einzelner Profile: Jedes Teamprofil der Gruppe wird mit dem Teammitglied geteilt, auch Profile, die der Gruppe später beitreten. Teilen Sie die Gruppe „Retainer“ mit Ihrem Account Manager, und jeder neue Retainer-Kunde, den Sie hinzufügen, wird automatisch geteilt. Gruppenfreigaben nutzen einfache Vorgaben: **Can open**, **Can edit** und **Full access**.

Seien Sie sich über eine Grenze im Klaren, die PassKeel offen benennt: Wer ein Profil öffnen kann, kann mit etwas Aufwand seine Cookies kopieren. Teilen Sie nur mit Menschen, denen Sie vertrauen. Berechtigungen verhindern Fehler und halten Export und Automatisierung der App geschlossen, aber sie können eine entschlossene Person nicht aufhalten, die die Daten schon auf ihrem Computer hat. Teilen Sie mit Menschen, denen Sie auch die Arbeit für den Kunden anvertrauen würden.

## Freelancer und Kunden außerhalb Ihres Teams

Nicht jeder braucht einen Platz. **Share with any PassKeel account** teilt ein Profil mit jemandem außerhalb des Teams, etwa einer freien Videocutterin oder der Marketingperson des Kunden. Sie brauchen ein kostenloses PassKeel-Konto; das Profil zählt nur zu Ihrem Tarif.

## Wenn Personen oder Kunden wechseln

Agenturen ändern sich ständig, und genau da zahlt sich der Ansatz mit Profilen am meisten aus.

**Jemand geht.** Wählen Sie unter **Members** **Remove**. Der Zugriff endet sofort, und jeder Schlüssel, den die Person hatte, wird ersetzt. Ihre Computer löschen ihre Kopien der Teamprofile beim nächsten Abgleich, etwa eine Minute später. Weil die Person die Passwörter nie hatte, müssen Sie nicht am selben Nachmittag jedes Kundenpasswort ändern. Konnte sie ein Profil öffnen, ist es trotzdem gute Praxis, die Konten von anderen Sitzungen abzumelden und bei den sensiblen die Passwörter zu ändern, wie PassKeels eigener Hinweis sagt.

**Jemand wechselt zu anderen Kunden.** Beenden Sie die Freigabe einer Gruppe und teilen Sie eine andere. Das Entfernen einer Freigabe ersetzt den Schlüssel des Profils, sodass ab dann Gespeichertes nicht mehr lesbar ist.

**Ein Kunde holt die Arbeit ins Haus.** **Transfer…** gibt das Profil endgültig an das eigene PassKeel-Konto des Kunden, mit allen Anmeldungen. Er nimmt es unter **Team > Transfers** an, und das Profil verlässt Ihr Konto.

## Wissen, wer was getan hat

Owner und Admins sehen **Team > Audit log**: Einladungen, Beitritte und Austritte, Rollenänderungen, geteilte und nicht mehr geteilte Profile, Änderungen an Berechtigungen, Übertragungen. Sie können es durchsuchen oder mit **Export as CSV** exportieren. Auf jedem Computer listet **Settings > Activity log**, was dort getan wurde, einschließlich Profilen, die von der App oder einem Skript geöffnet wurden.

Wenn ein Kunde fragt „Wer hatte im März Zugriff auf unser Konto?“, antworten Sie aus dem Protokoll statt aus dem Gedächtnis.

## Welcher Tarif

Team-Arbeitsbereiche gibt es in jedem Tarif mit Synchronisierung; der Unterschied sind die Plätze. Solo hat einen Platz (Sie), Pro hat 3, Team 10 und Scale 30 (weitere Plätze kosten in Team je 2 $ im Monat, bis 100 insgesamt, in Scale je 2,50 $ im Monat, bis 200 insgesamt). Plätze zählen Personen, nicht Computer: Jeder kann PassKeel auf beliebig vielen eigenen Computern nutzen. Tarife und aktuelle Preise finden Sie auf der [Preisseite](/de/pricing).

## Loslegen

1. [Holen Sie PassKeel aus dem Microsoft Store](/de/download) und legen Sie ein Konto an.
2. Legen Sie ein Profil pro Kunde an, melden Sie sich dort bei dessen Konten an und ergänzen Sie Startseiten und Notizen.
3. Erstellen Sie ein Team, verschieben Sie die Kundenprofile hinein und laden Sie Ihr Team mit der kleinsten passenden Rolle ein.
4. Teilen Sie Kundengruppen, nicht Passwörter.

Die Details finden Sie unter [Arbeitsbereiche, Rollen und Einladungen](/de/docs/teams/workspaces), [Teilen, Berechtigungen und Übertragungen](/de/docs/teams/sharing) und in unserem früheren Beitrag über [Teams, Rollen, Teilen und Übertragungen](/de/blog/teams-roles-sharing-transfers).
