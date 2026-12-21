---
title: 'Support-Teams: viele Kundenkonsolen, je ein Profil'
description: 'Für Support-Teams, die sich täglich in Admin-Konsolen ihrer Kunden anmelden: ein Browserprofil pro Kunde, mit den richtigen Personen geteilt, ohne Passwörter weiterzugeben.'
date: 2026-12-21
tags: ['teams', 'sharing', 'guides']
---

Wenn Ihr Team andere Unternehmen betreut, führt Ihr Arbeitstag vermutlich durch fremde Admin-Konsolen. Ein Hosting-Panel für den einen Kunden, ein Shop-Backend für den nächsten, ein Helpdesk, ein Zahlungs-Dashboard, ein Cloud-Konto. Jeder Kunde hat Ihnen Zugang gegeben, und jeder erwartet, dass Sie sorgsam damit umgehen.

Dieser Beitrag richtet sich an Support-Leiter, Managed Service Provider und ausgelagerte Helpdesks, die in den Konsolen vieler Kunden arbeiten. Er zeigt, wie Sie jedem Kunden in PassKeel ein eigenes Browserprofil geben, wie Sie diese Profile mit den Mitarbeitenden teilen, die sie brauchen, und wie Sie den Überblick behalten, wer was öffnen kann.

## Das alltägliche Problem

Support-Arbeit in einem normalen Browser rutscht leicht in eine dieser Gewohnheiten:

- **Ein Browser, viele Anmeldungen.** Man meldet sich bei der Konsole eines Kunden ab und bei der nächsten an. Früher oder später handelt jemand im falschen Kundenkonto, weil der Tab gleich aussah.
- **Eine gemeinsame Passwortliste.** Zugangsdaten liegen in einer Tabelle oder einer Chat-Nachricht. Niemand weiß, wer eine Kopie hat, und wenn jemand geht, müsste jedes Passwort geändert werden.
- **Sitzungen, die an einem Schreibtisch hängen.** Wer sich letzte Woche angemeldet hat, hat die laufende Sitzung auf seinem Laptop. Ist diese Person krank, muss sich die nächste neu anmelden – oft mit einem Bestätigungscode, der an ein Telefon geht, das sie nicht hat.

## Ein Profil pro Kunde

In PassKeel ist ein **Browserprofil** ein eigener Browser mit eigenen Cookies, gespeicherten Anmeldungen, Tabs und Erweiterungen. Nichts wandert von einem Profil ins andere. Eine Sitzung für Kunde A kann also nicht in die Konsole von Kunde B gelangen.

Eine einfache Ordnung für ein Support-Team:

- **Ein Profil pro Kunde**, nach dem Kunden benannt: „Kunde - Northwind“, „Kunde - Bluebird Retail“.
- Eine **Gruppe** pro Servicestufe oder Region und **Tags** für die Systeme darin („hosting“, „shop“, „billing“), damit man die Liste schnell filtern kann.
- Die **Notizen** des Profils für das, was Mitarbeitende wissen müssen: Eskalationskontakt des Kunden, Geschäftszeiten, welche Konsole welche ist. Passwörter gehören nicht in Notizen; dafür gibt es die gespeicherten Anmeldungen im Profil und die Zugriffskontrollen des Kunden.

Profile machen standardmäßig dort weiter, wo Sie aufgehört haben (**Continue where I left off**). Im Support sind feste Tabs oft besser. Wählen Sie auf dem Tab **General** des Editors unter **When it opens** die Option **Open start pages** (Startseiten öffnen) und tragen Sie die Konsolen des Kunden ein, eine pro Zeile. Dann beginnt jeder auf denselben Seiten, in derselben Reihenfolge. Siehe [Startseiten und Sitzungen](/de/docs/profiles/start-pages).

## Bitten Sie jeden Kunden zuerst um persönliche Zugänge

Bevor Sie etwas einrichten, fragen Sie jeden Kunden, wie Sie sich anmelden sollen. Viele Konsolen erlauben dem Kunden, für jede Ihrer Mitarbeiterinnen und jeden Ihrer Mitarbeiter einen eigenen Benutzer anzulegen, mit eigener Rolle und eigener Anmeldung in zwei Schritten. Das ist meist die beste Lösung: Der Kunde sieht, wer was getan hat, und kann eine Person entfernen, ohne die anderen zu berühren.

Wo eine Konsole das bietet, geben Sie jeder Person ein eigenes Profil für diesen Kunden oder ein gemeinsames Kundenprofil, in dem jeder seine eigene Anmeldung speichert. Wo der Kunde Ihnen bewusst einen einzigen Support-Zugang gibt, teilen Sie das Profil, in dem er gespeichert ist, wie unten beschrieben. In jedem Fall gelten die Regeln des Kunden und Ihr Vertrag mit ihm. PassKeel hält Sitzungen getrennt; es ändert nichts daran, was ein Kunde erlaubt hat.

## Kundenprofile gehören in einen Team-Workspace

Kundenprofile sollten Ihrem Unternehmen gehören, nicht der Person, die sie angelegt hat. In PassKeel heißt das: ein **Team-Workspace**. Profile in einem Team sind mit dem Schlüssel des Teams verschlüsselt und bleiben im Team, wenn Menschen kommen und gehen. Team-Workspaces brauchen einen Tarif mit Sync; wie viele Personen Sie einladen können, hängt von den Mitgliedern Ihres Tarifs ab. Die Details stehen unter [Workspaces und Rollen](/de/docs/teams/workspaces).

Geben Sie dann jedem die kleinste Rolle, die zur Arbeit reicht:

| Rolle | Für wen, in einem Support-Team |
|---|---|
| **Owner** | Die Person, die für das Konto und die Abrechnung verantwortlich ist |
| **Admin** | Support-Leiter, die Personen einladen und Rollen ändern |
| **Manager** | Teamleiter, die Kundenprofile anlegen und teilen |
| **Member** | Mitarbeitende im Support: Sie sehen nur die Profile, die mit ihnen geteilt sind |
| **Viewer** | Personen, die sehen müssen, wer welches Profil geöffnet hat, ohne selbst eines zu öffnen |

Die meisten Mitarbeitenden sollten **Member** sein. Ein Member sieht nur die Kundenprofile, die mit ihm geteilt sind. Wer neu im Handels-Support anfängt, sieht die Finanzkunden also gar nicht.

## Nach Kundengruppe teilen, nicht per Passwort

Statt Profile einzeln zu teilen, teilen Sie eine **Gruppe** mit einer Person. Jedes Teamprofil in der Gruppe wird mit ihr geteilt, auch Kundenprofile, die später dazukommen; ein Profil, das die Gruppe verlässt, wird nicht mehr geteilt. Wenn Sie einen neuen Kunden übernehmen, legen Sie sein Profil in die richtige Gruppe, und das ganze Team hat es.

Gruppenfreigaben haben drei Voreinstellungen: **Can open**, **Can edit** und **Full access**. Für die meisten Mitarbeitenden reicht **Can open** (kann öffnen). Damit öffnen sie das Profil und arbeiten in der Konsole des Kunden, mehr nicht:

- Sie können die Einstellungen oder den Proxy des Profils nicht ändern (das wäre **Edit settings**).
- Sie sehen das Passwort des Proxys nicht (**See proxy password**).
- Sie können keine Cookies exportieren und keine Automatisierungstools verbinden, und das Profil öffnet sich ohne Entwicklertools (**Export data and automate**).

Das Passwort des Kunden sehen sie nie: Die Konsole ist bereits angemeldet.

Seien Sie ehrlich zu sich selbst, was die Grenzen angeht. In den Worten der App: „Anyone who can open a profile can, with effort, copy its cookies. Share only with people you trust.“ (Wer ein Profil öffnen kann, kann mit etwas Aufwand seine Cookies kopieren. Teilen Sie nur mit Personen, denen Sie vertrauen.) Rechte bewahren ehrliche Menschen vor Fehlern. Sie ersetzen nicht das Vertrauen in Ihr Team. Die vollständige Liste finden Sie unter [Freigabe, Rechte und Übertragungen](/de/docs/teams/sharing).

## Eine Person pro Kundenkonsole

Ein synchronisiertes Profil ist immer nur auf einem Computer geöffnet. Das passt zur Support-Arbeit: Zwei Personen können nicht unbemerkt in derselben Kundensitzung arbeiten.

Öffnet jemand ein Profil, das ein Kollege geöffnet hat, zeigt PassKeel, auf welchem Computer es offen ist und seit wann. Die Person wählt **Ask to close it there** (dort schließen lassen). Auf dem Computer des Kollegen bietet ein Hinweis **Keep it open** oder **Close and hand over**. Antwortet niemand und wird das Profil nicht benutzt, wird es nach der Leerlaufzeit übergeben, die unter **Settings > Sync > Let another computer take a profile** eingestellt ist (standardmäßig 10 Minuten). Niemand verliert mitten im Telefonat seine Sitzung. Siehe [Übergabe zwischen Computern](/de/docs/sync/hand-over).

Beim Schichtwechsel übernimmt die Spätschicht also dieselbe angemeldete Sitzung wie die Frühschicht, am eigenen Computer, meist ohne neue Anmeldung und ohne auf einen Bestätigungscode zu warten.

## Sensible Konsolen schützen

Manche Kundenkonsolen können echten Schaden anrichten: Abrechnung, Domain-Einstellungen, Zahlungs-Dashboards. Auf dem Tab **Security** des Profils:

- **Lock with PIN**: Cookies und gespeicherte Anmeldungen des Profils werden verschlüsselt, und zum Öffnen braucht es Ihre PIN, auf jedem Computer.
- **Close when idle**: Das Profil schließt sich nach einer festgelegten Zeit ohne Maus- oder Tastatureingabe in seinem Fenster (standardmäßig 15 Minuten). Mit PIN-Sperre ist es danach wieder gesperrt. Nützlich, wenn jemand einen gemeinsam genutzten Arbeitsplatz verlässt.

Details unter [Profile mit PIN-Sperre und ausgeblendete Profile](/de/docs/profiles/protection). Bitten Sie außerdem alle, die Anmeldung in zwei Schritten für ihr eigenes PassKeel-Konto einzuschalten.

## Wissen, wer was getan hat

Kunden fragen oft: „Wer war am Dienstag in unserem Konto?“ Ihre eigenen Aufzeichnungen sollten bei der Antwort helfen.

- **Team > Audit log** (Owner und Admins) listet Einladungen, Rollenänderungen, Freigaben, geänderte Rechte und Übertragungen. Sie können es durchsuchen und mit **Export as CSV** exportieren.
- **Settings > Activity log** listet auf jedem Computer, welche Profile dort geöffnet und geschlossen wurden, von einer Person oder einem Skript. Es bleibt auf diesem Computer.

Die Protokolle in der Konsole des Kunden bleiben die wichtigste Aufzeichnung dessen, was in seinem Konto geschieht.

## Wenn jemand geht oder ein Kunde geht

Verlässt jemand das Team, wählt ein Admin auf dem Tab **Members** die Option **Remove**. Der Zugang endet, jeder Schlüssel dieser Person wird ersetzt, und ihre Computer löschen ihre Kopien der Teamprofile bei der nächsten Rückmeldung. Bereits heruntergeladene Kopien lassen sich nicht zurückholen. Bitten Sie den Kunden deshalb, wo es darauf ankommt, auch die Sitzung abzumelden und das Passwort zu ändern. Unser Beitrag [Wenn jemand das Unternehmen verlässt](/de/blog/when-an-employee-leaves) geht die ganze Checkliste durch.

Endet die Zusammenarbeit mit einem Kunden, nehmen Sie sein Profil aus Ihren Gruppen, damit es niemand aus Gewohnheit öffnet. Bitten Sie den Kunden, Ihren Zugang auf seiner Seite zu entfernen, und legen Sie das Profil dann in den Papierkorb.

## Was PassKeel nicht tut

PassKeel hält die Sitzungen jedes Kunden getrennt und lässt Sie sie teilen, ohne Passwörter zu teilen. Es verwaltet nicht die Benutzer des Kunden, es zeichnet nicht auf, was jemand in einer Konsole tut, und es ist kein VPN. Lässt ein Kunde den Zugang nur von bestimmten IP-Adressen zu, geben Sie seinem Profil einen Proxy mit fester Adresse, die der Kunde freigegeben hat.

## Erste Schritte

Installieren Sie PassKeel aus dem Microsoft Store über die [Download-Seite](/de/download). Legen Sie einen Team-Workspace an, erstellen Sie ein Profil für Ihren größten Kunden mit seinen Konsolen als Startseiten, und teilen Sie es mit zwei Personen, nur mit dem Recht **Open**. Danach nehmen Sie die übrigen Kunden auf dieselbe Weise auf.
