---
title: 'Workspaces, Rollen und Einladungen'
nav: 'Workspaces und Rollen'
slug: teams/workspaces
description: 'Legen Sie einen Team-Workspace an, laden Sie Personen ein, wählen Sie Rollen (owner, admin, manager, member, viewer), verwalten Sie Mitglieder und Plätze, entfernen Sie Mitglieder und übergeben Sie ein Team.'
keywords: 'team workspace roles owner admin manager member viewer invite invitation seats remove member leave team make owner security key fingerprint arbeitsbereich rollen einladen einladung plätze mitglied entfernen team verlassen sicherheitsschlüssel'
---

PassKeel ordnet Profile in **Workspaces** (Arbeitsbereichen):

- **My profiles** (Meine Profile), Ihr persönlicher Workspace. Jedes Konto hat einen. Profile, die andere mit Ihnen geteilt haben, stehen ebenfalls hier.
- **Team-Workspaces**, die Sie mit den Personen teilen, mit denen Sie arbeiten, jeweils mit einer Rolle.

Der Workspace-Umschalter bietet außerdem **All profiles** (Alle Profile), das alles, was Sie sehen dürfen, in einer Liste zeigt.

Team-Workspaces laufen über den Sync, es gibt sie also ab Solo. Wie viele Personen Sie einladen können, hängt von den Mitgliedern Ihres Tarifs ab: Solo hat eines (Sie selbst), Sie können also ein Team anlegen, aber noch niemanden einladen; Pro hat 3, Team 10 und Scale 30, und Sie können in Team Mitglieder bis 100 insgesamt hinzufügen, in Scale bis 200 insgesamt.

## Team anlegen

1. Öffnen Sie **Team** (<kbd>Ctrl</kbd>+<kbd>5</kbd>) und wählen Sie **New team** (Neues Team).
2. Geben Sie ihm einen Namen (1 bis 80 Zeichen).

„A team has its own key, made on this computer and given to each member encrypted to their account.“ (Ein Team hat einen eigenen Schlüssel, der auf diesem Computer erzeugt und jedem Mitglied verschlüsselt für sein Konto übergeben wird.) Profile im Team werden mit dem Schlüssel des Teams verschlüsselt, nicht mit Ihrem. Die Team-Seite hat die Tabs **Members** (Mitglieder), **Browser profiles** (Browserprofile), **Shared with me** (Mit mir geteilt), **Transfers** (Übertragungen) und **Audit log** (Audit-Protokoll).

Um bestehende Profile ins Team zu bringen, wählen Sie sie aus und dann **Move to another workspace** (In einen anderen Workspace verschieben); siehe [Profile zwischen Workspaces verschieben](/docs/teams/sharing#move-profiles-between-workspaces).

## Rollen

| Rolle | In den Worten der App |
|---|---|
| **Owner** | Alles, auch Abrechnung und Übergabe des Teams |
| **Admin** | Jedes Profil; Einladungen, Rollen und Entfernen (nicht anderer Admins) |
| **Manager** | Jedes Profil; legt Profile an und teilt sie |
| **Member** | Nur Profile, die mit ihm geteilt wurden, mit den vergebenen Rechten |
| **Viewer** | Sieht Namen und wer ein Profil geöffnet hat; kann keine Profile öffnen |

Im Detail:

| Aktion | Owner | Admin | Manager | Member | Viewer |
|---|:-:|:-:|:-:|:-:|:-:|
| Jedes Team-Profil sehen | Ja | Ja | Ja | Geteilte | Nur Namen und Status |
| Profile öffnen | Alle | Alle | Alle | Wenn mit **Open** geteilt | Nein |
| Profile und Gruppen mit Teammitgliedern teilen | Ja | Ja | Ja | Nein | Nein |
| Mit Konten außerhalb des Teams teilen | Ja | Ja | Ja | Nein | Nein |
| Ein Profil an ein anderes Konto übertragen | Ja | Ja | Nein | Nein | Nein |
| Personen einladen | Jede Rolle außer Owner | Manager, Member, Viewer | Nein | Nein | Nein |
| Rollen ändern und Personen entfernen | Alle | Manager, Member, Viewer | Nein | Nein | Nein |
| Team umbenennen, Einladungen und Audit-Protokoll sehen | Ja | Ja | Nein | Nein | Nein |
| Ein Profil von einem Computer übernehmen, der nicht reagiert | Ja | Ja | Nein | Nein | Nein |
| Team verlassen | Nach der Übergabe | Ja | Ja | Ja | Ja |

Nur der Owner kann jemanden zum Admin machen.

<div class="pk-note pk-tip">

Geben Sie jeder Person die kleinste Rolle, mit der sie arbeiten kann. Die meisten Bearbeiter sind **Member**, mit denen die benötigten Profile geteilt werden; Teamleiter sind **Manager**; nur wer das Team selbst verwaltet, braucht **Admin**.

</div>

## Personen einladen

1. Wählen Sie unter **Members** **Invite people** (Personen einladen).
2. Geben Sie die E-Mail-Adresse ein und wählen Sie eine Rolle. Die Rollenauswahl erklärt, was jede Rolle darf.
3. Wählen Sie **Send invitation** (Einladung senden).

„They get an e-mail. They need a PassKeel account to join.“ (Die Person erhält eine E-Mail. Zum Beitreten braucht sie ein PassKeel-Konto.) Die Einladung wird als „Invited as *role*“ (Eingeladen als *Rolle*) angezeigt, bis sie angenommen ist; **Cancel invitation** (Einladung zurückziehen) zieht sie zurück. Einladungen laufen nach 7 Tagen ab.

Die eingeladene Person sieht in PassKeel **Invitations for you** (Einladungen für Sie; „*Alex* invited you as member“, *Alex* hat Sie als Member eingeladen) mit **Accept** (Annehmen) und **Decline** (Ablehnen) und kann **Your name in this team** (Ihren Namen in diesem Team) festlegen.

Owner, Admins und Manager, die beitreten, brauchen den Schlüssel des Teams, den der Computer eines Owners oder Admins innerhalb von etwa einer Minute automatisch weitergibt. Bis dahin zeigt ihre Mitgliedschaft „Waiting for key“ (Wartet auf Schlüssel).

## Mitglieder (Plätze)

Ein **Mitglied** (die App nennt es „seat“, Platz) ist eine Person. Die Mitglieder eines Tarifs decken alle Personen in allen Teams ab, die dem Owner gehören, den Owner eingeschlossen, dazu offene Einladungen an Personen, die noch keine Mitglieder sind. Der Tab **Members** zeigt „*n* of 10 seats used“ (*n* von 10 Plätzen belegt).

| Tarif | Mitglieder |
|---|---|
| Free | 1 (keine Team-Workspaces: Free hat keinen Sync) |
| Solo | 1 |
| Pro | 3 |
| Team | 10 inklusive; weitere Mitglieder je 2 $ pro Monat, bis 100 insgesamt |
| Scale | 30 inklusive; weitere Mitglieder je 2,50 $ pro Monat, bis 200 insgesamt |

Sie brauchen mehr Mitglieder (über 100 in Team, über 200 in Scale)? Schreiben Sie an [sales@passkeel.com](mailto:sales@passkeel.com), für einen individuellen Tarif.

In Team und Scale fügt der Owner des Teams Mitglieder in der App hinzu oder entfernt sie: **Add members** (Mitglieder hinzufügen) auf dem Tab **Members** (oder im Dialog **Invite people**, Personen einladen, wenn das Team voll ist) öffnet den Dialog **Team members** (Teammitglieder). Siehe [Mitglieder hinzufügen oder entfernen](/docs/account/plans#add-or-remove-members). In anderen Tarifen sagt der Dialog, in welchen Tarifen sich Mitglieder hinzufügen lassen, mit **See plans** (Tarife ansehen).

Würde eine Einladung die Grenze überschreiten: „The Team plan has 10 seats and 10 are in use (members and pending invitations); upgrade for more“ (Der Tarif Team hat 10 Plätze, und 10 sind belegt; für mehr wechseln Sie in einen größeren Tarif). Ziehen Sie offene Einladungen zurück, die Sie nicht mehr brauchen, um Plätze freizugeben.

Computer sind nicht begrenzt: Jede Person kann PassKeel auf beliebig vielen ihrer Computer nutzen.

## Rolle ändern oder jemanden entfernen

Ändern Sie unter **Members** die Rolle eines Mitglieds über das Rollenmenü neben seinem Namen.

**Remove** (Entfernen) beendet den Zugriff: „Their access ends now and every key they had is replaced. Copies they already downloaded can't be recalled.“ (Der Zugriff endet sofort, und jeder Schlüssel, den die Person hatte, wird ersetzt. Bereits heruntergeladene Kopien lassen sich nicht zurückholen.) Ihre Computer löschen ihre Kopien der Team-Profile bei der nächsten Rückmeldung, etwa eine Minute später.

<div class="pk-note pk-warning">

Das Entfernen einer Person verhindert, dass sie Team-Profile öffnet und alles liest, was ab dann gespeichert wird. Es macht nicht rückgängig, was sie bereits gesehen hat: Wer ein Profil öffnen konnte, hätte mit etwas Aufwand seine Cookies kopieren können. Kommt es darauf an, melden Sie die betroffenen Konten zusätzlich bei ihren Websites ab und ändern Sie deren Passwörter.

</div>

## Team verlassen

**Leave** (Verlassen) beendet Ihren Zugriff sofort und löscht die Kopien der Team-Profile auf diesem Computer. Der Owner kann das Team nicht verlassen: „As the owner, hand the team over to an admin before leaving.“ (Übergeben Sie das Team als Owner an einen Admin, bevor Sie es verlassen.)

## Team übergeben

Der Owner kann bei einem Admin **Make owner…** (Zum Owner machen …) wählen: „You become an admin. Their plan must have room for the team.“ (Sie werden Admin. Der Tarif der Person muss Platz für das Team haben.) Dann gelten die Profil- und Mitgliedergrenzen ihres Tarifs für das Team.

## Sicherheitsschlüssel

Jedes Konto hat einen Sicherheitsschlüssel, über den die Computer von Teammitgliedern Team-Schlüssel mit ihm teilen. **Your security key…** (Ihr Sicherheitsschlüssel …) zeigt Ihren, und **Verify security key…** (Sicherheitsschlüssel prüfen …) bei einem Mitglied zeigt seinen. So können Sie sie über einen anderen Kanal (einen Anruf, einen Chat) vergleichen, wenn Sie sicher sein möchten, dass niemand dazwischensitzt. Ändert sich der Schlüssel eines Mitglieds, kennzeichnet PassKeel ihn mit **Key changed** (Schlüssel geändert) und wartet, bis jemand, der ihn geprüft hat, **Trust new key** (Neuem Schlüssel vertrauen) wählt.

![Die Team-Seite mit vier Mitgliedern in den Rollen Owner, Admin, Manager und Member, den belegten Plätzen und einer offenen Einladung.](../../../../assets/shots/app/team-members.webp)

## Single Sign-on

<div class="pk-note pk-planned">

Single Sign-on (SAML) für Team-Tarife. Bis es verfügbar ist, schalten Sie für jedes Mitglied die [Anmeldung in zwei Schritten](/docs/account/security#two-step-sign-in) ein.

</div>
