---
title: 'Teams in PassKeel: Rollen, Freigabe und Übertragungen'
description: 'Wie Team-Workspaces, fünf Rollen, Rechte pro Profil, Gruppenfreigaben und Übertragungen zusammenspielen – und was die Freigabe eines Profils schützen kann.'
date: 2026-11-25
tags: ['Teams', 'Freigabe', 'Anleitungen']
---

Wer viele Browserprofile betreibt, tut das selten allein. Eine Agentur hat Account-Manager und eine Teamleitung. Ein E-Commerce-Unternehmen hat ein paar Leute, die sich um Shops in verschiedenen Ländern kümmern. Eine QA-Gruppe reicht Testprofile hin und her. Die Team-Funktionen von PassKeel gibt es, damit diese Menschen dieselben Profile nutzen können, ohne Passwörter im Chat herumzuschicken – und damit die verantwortliche Person sieht, wer was getan hat.

Dieser Beitrag erklärt die Bausteine: Workspaces, Rollen, Freigabe mit Rechten, Gruppenfreigaben, Übertragungen und die Protokolle. Am Ende stehen die Grenzen der Freigabe, denn ein Browserprofil ist ein eigenartiges Ding zum Teilen, und uns ist lieber, Sie wissen genau, was Rechte bewirken.

## Workspaces

Jedes Konto hat einen persönlichen Workspace, **My profiles**. Ein **Team-Workspace** ist ein zweiter Ort für Profile, den Sie mit den Menschen darin teilen. Sie können in mehreren Teams sein, und **All profiles** zeigt alles, was Sie sehen dürfen, in einer Liste.

Ein Team hat einen eigenen Verschlüsselungsschlüssel. Er wird auf dem Computer erzeugt, der das Team angelegt hat, und jedem Mitglied verschlüsselt für sein Konto übergeben. Profile im Team werden mit dem Schlüssel des Teams verschlüsselt statt mit dem persönlichen Schlüssel einer Person. Genau das erlaubt dem Team weiterzuarbeiten, wenn jemand geht: Der Zugriff dieser Person endet, und die Schlüssel, die sie hatte, werden ersetzt.

Um bestehende Profile in ein Team zu bringen, markieren Sie sie und wählen **Move to another workspace**. Das Profil erhält im Team einen neuen Schlüssel und zählt zum Tarif des Teams.

## Fünf Rollen

Jedes Mitglied hat genau eine Rolle. Die App beschreibt jede in einer Zeile:

- **Owner**: alles, einschließlich Abrechnung und Übergabe des Teams.
- **Admin**: alle Profile; Einladungen, Rollen und Entfernen von Mitgliedern (nicht von anderen Admins).
- **Manager**: alle Profile; legt Profile an und gibt sie frei.
- **Member**: nur Profile, die für ihn freigegeben sind, mit den erteilten Rechten.
- **Viewer**: sieht Namen und wer ein Profil geöffnet hat; kann keine Profile öffnen.

Ein typisches Agentur-Setup besteht aus einem Owner, ein oder zwei Admins, die sich um die Personen kümmern, Managern, die Gruppen von Kundenkonten betreuen, und Members, die in den für sie freigegebenen Profilen arbeiten. Viewer eignen sich für jemanden, der sehen muss, welche Konten gerade in Benutzung sind, ohne sie anzufassen.

Manche Aktionen sind bewusst eng gefasst. Nur Owner und Admins können Profile eines Teams nach außen übertragen, das Audit-Protokoll einsehen oder ein Profil von einem Computer übernehmen, der nicht mehr reagiert. Der Owner kann nicht einfach gehen; er übergibt das Team zuerst mit **Make owner…** an einen Admin.

## Personen einladen

**Invite people** auf dem Tab „Members“ nimmt eine E-Mail-Adresse und eine Rolle entgegen, und die Rollenauswahl erklärt, was jede Rolle darf. Die Person erhält eine E-Mail und sieht die Einladung in PassKeel; um beizutreten, braucht sie ein PassKeel-Konto. Einladungen verfallen nach 7 Tagen.

Ein **Platz** ist eine Person. Plätze sind in Ihrem Tarif enthalten (Pro 3, Team 10, Scale 30) und decken alle Personen in allen Teams ab, die dem Owner gehören – den Owner eingeschlossen –, dazu offene Einladungen. Computer werden nicht gezählt: Jede Person kann PassKeel auf beliebig vielen eigenen Computern nutzen.

## Ein Profil freigeben

Manager und höhere Rollen sehen jedes Profil im Team. Members sehen nur, was für sie freigegeben ist – über die Freigabe wird also Arbeit verteilt. **Share…** an einem Profil fügt ein Teammitglied mit bestimmten Rechten hinzu:

- **Open**: das Profil öffnen und nutzen. Neue Freigaben haben nur dieses Recht.
- **Edit settings**: Einstellungen des Profils, Proxy-Auswahl, Tags und Notizen ändern.
- **See proxy password**: das Passwort des Proxys sehen und ändern.
- **Export data and automate**: Cookies exportieren und Puppeteer, Playwright oder Selenium verbinden. Ohne dieses Recht hat das Profil keine Automatisierungsverbindung und öffnet sich ohne Entwicklertools.

Ein Profil muss synchronisiert sein, um es freizugeben, denn die Freigabe läuft über die Cloud-Kopie.

In größeren Teams wird es schnell mühsam, Profile einzeln freizugeben. **Group shares** geben jedes Team-Profil einer Gruppe für ein Teammitglied frei – auch Profile, die später zur Gruppe hinzukommen – mit drei Voreinstellungen: **Can open**, **Can edit** und **Full access**. Verschieben Sie ein Profil in die Gruppe „Kunde A“, und alle, die an Kunde A arbeiten, haben es.

## Freigabe außerhalb des Teams

Manchmal ist die Person, die ein Profil braucht, nicht in Ihrem Team: ein Kunde, der sein eigenes Konto prüfen möchte, oder ein Freelancer für eine Woche. In jedem Tarif mit Synchronisierung (ab Solo) gibt **Share with any PassKeel account** ein Profil für jede Person mit PassKeel-Konto frei, in jedem Tarif, auch Free. Das Profil zählt weiterhin nur zu Ihrem Tarif.

## Übertragungen

Bei einer Freigabe bleibt das Profil Ihres. Eine **Übertragung** gibt es endgültig ab: Das Profil wechselt mit all seinen Versionen und Daten zum anderen Konto und zählt zu dessen Tarif, und Sie verlieren den Zugriff, sobald die andere Seite annimmt. Das ist das richtige Werkzeug, wenn ein Konto den Besitzer wechselt: Ein Kunde holt seine Konten ins eigene Haus, oder ein Projekt geht an ein anderes Unternehmen.

Übertragungen werden per E-Mail-Adresse angeboten, warten darauf, dass der Empfänger sie annimmt (**Accept**) oder ablehnt (**Decline**), und verfallen nach 14 Tagen. Sie stehen in jedem Tarif mit Synchronisierung (ab Solo) zur Verfügung.

## Wer hat was getan

Teams haben zwei Arten von Aufzeichnungen. Das **Audit-Protokoll des Teams** (für Owner und Admins) listet Einladungen, Beitritte und Entfernungen, Rollenwechsel, Schlüsselwechsel, Freigaben und Rechteänderungen, Übertragungen und Verschiebungen auf, jeweils mit Computer und Uhrzeit; es lässt sich als CSV exportieren. Jeder Computer führt außerdem ein **Aktivitätsprotokoll** darüber, was auf diesem Computer getan wurde, einschließlich der Angabe, ob eine Aktion aus der App oder aus einem Skript kam.

Neben der Freigabe sorgt die [Übergabe](/blog/encrypted-sync-and-hand-over) dafür, dass sich Teammitglieder nicht in die Quere kommen: Ein Profil ist immer nur auf einem Computer geöffnet, und der Computer eines Teammitglieds gibt es erst ab, wenn es eine Weile unbenutzt war. So verliert niemand mitten in der Sitzung seine Arbeit.

## Was Rechte nicht können

Jetzt der ehrliche Teil. Wenn jemand ein Profil öffnet, liegen dessen Cookies und Speicher auf seinem Computer – so funktioniert ein Browser nun einmal. PassKeel setzt **Open** auf dem Server durch: Ohne dieses Recht bekommt die Person das Profil überhaupt nicht. Die anderen drei Rechte setzt ihre PassKeel-App durch, die ihre eigenen Export-, Proxy-Passwort- und Automatisierungsfunktionen verschlossen hält. Das verhindert Fehler und hält ehrliche Menschen ehrlich. Es kann aber niemanden aufhalten, der entschlossen ist und die Daten bereits auf seinem Computer hat, ein Cookie auf anderem Weg zu kopieren.

Dasselbe gilt für das Entziehen von Zugriff. **Stop sharing** oder das Entfernen eines Mitglieds ersetzt den Schlüssel des Profils, sodass die Person nichts mehr lesen kann, was ab dann gespeichert wird, und ihre Computer löschen ihre Kopien bei der nächsten Verbindung. Bereits heruntergeladene Kopien lassen sich nicht zurückholen.

Deshalb: Geben Sie Profile nur für Menschen frei, denen Sie vertrauen, geben Sie jeder Person die kleinste Rolle und die geringsten Rechte, mit denen sie arbeiten kann, und wenn jemand im Streit geht, melden Sie die betroffenen Konten zusätzlich auf ihren Websites ab und ändern Sie deren Passwörter.

## Erste Schritte

Teams mit mehr als einer Person brauchen einen Tarif mit Plätzen für alle: Pro (3 Plätze), Team (10) oder Scale (30). Weitere Plätze kosten in Team je 2 $ im Monat, bis 100 insgesamt, in Scale je 2,50 $ im Monat, bis 200 insgesamt; für mehr sprechen Sie uns an. Die Anleitungen führen Schritt für Schritt: [Workspaces, Rollen und Einladungen](/docs/teams/workspaces), [Freigabe, Rechte und Übertragungen](/docs/teams/sharing) sowie [Audit- und Aktivitätsprotokolle](/docs/teams/activity-log).
