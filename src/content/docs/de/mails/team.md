---
title: 'E-Mail im Team'
nav: 'E-Mail im Team'
slug: mails/team
description: 'Ein E-Mail-Konto mit Teammitgliedern oder einem beliebigen PassKeel-Konto teilen, ohne sein Passwort zu teilen, festlegen, was jede Person darf, Unterhaltungen zuweisen, interne Notizen mit @-Erwähnungen schreiben, sehen, wer gerade antwortet, und Entwürfe und Vorlagen teilen.'
keywords: 'team mail shared inbox shared mailbox share mail account without password their own sign-in can open can edit full access assign conversation assigned to me internal notes mention is replying collision shared drafts templates transfer give to someone else e-mail im team gemeinsamer posteingang gemeinsames postfach e-mail-konto teilen ohne passwort eigene anmeldung zuweisen mir zugewiesen interne notizen erwähnung antwortet gerade geteilte entwürfe vorlagen übertragen'
---

Ein E-Mail-Konto lässt sich wie ein [Profil](/docs/teams/sharing) teilen: mit Personen in Ihrem Team-Workspace oder per E-Mail-Adresse mit einem beliebigen PassKeel-Konto. Sie lesen und senden seine E-Mails in PassKeel, über das eigene Netzwerk und den eigenen Proxy des Kontos.

Gelesene, markierte und verschobene Nachrichten sind für alle gleich, weil sie auf dem Mailserver liegen. Benachrichtigungen, Sync und die PIN-Sperre hat jede Person für sich.

## Ein E-Mail-Konto teilen

Wählen Sie in Mails **Share** (Teilen) neben dem Konto, wählen Sie ein Teammitglied (oder geben Sie die E-Mail-Adresse eines beliebigen PassKeel-Kontos ein), und legen Sie fest, was die Person darf:

| Stufe | Was die Person darf |
|---|---|
| **Their own sign-in** (Eigene Anmeldung) | E-Mails lesen und senden und sich dabei mit ihrem eigenen Passwort für dieses Postfach anmelden (zum Beispiel einem App-Passwort, das für sie erstellt wurde). Ihr Passwort wird nicht geteilt, und das Beenden der Freigabe beendet ihren Zugang wirklich. |
| **Can open** (Darf öffnen) | E-Mails mit dem Passwort des Kontos lesen und senden. Sie sieht es nie, aber das Beenden der Freigabe ändert es nicht. |
| **Can edit** (Darf bearbeiten) | Zusätzlich die Einstellungen, Regeln, automatische Antwort, Server und Ordner des Kontos ändern. |
| **Full access** (Voller Zugriff) | Zusätzlich sein Netzwerk und seinen Proxy ändern. |

Team-**viewers** sehen das Konto nur in der Liste und können es nicht öffnen.

**Stop sharing** (Freigabe beenden) entfernt das Konto bei der nächsten Synchronisierung von deren Computern. Konnten sie das Passwort des Kontos nutzen, erinnert PassKeel Sie daran, es beim E-Mail-Anbieter zu ändern und das neue einzugeben.

Mit Ihnen geteilte E-Mail-Konten erscheinen in der Seitenleiste von Mails unter **Shared with me** (Mit mir geteilt), mit dem Namen der Person, die sie geteilt hat. Ihre Einstellungen öffnen sich schreibgeschützt, bis auf die dieses Computers: Benachrichtigungen, Sync, Ausblenden und die PIN-Sperre.

### In einem Team

In den Einstellungen des Kontos verschiebt **Belongs to** (Gehört zu) es in einen Team-Workspace. Die owners, admins und managers des Teams haben es dann ebenfalls, und Sie können es mit Teammitgliedern teilen. **Team › Mail accounts** (Team › E-Mail-Konten) listet die Konten des Teams, und das Aktivitätsprotokoll des Teams hält fest, wer eines hinzugefügt, geteilt, verschoben oder entfernt hat.

### An jemand anderen übergeben

**Give to someone else** (An jemand anderen übergeben) bietet das Konto einem anderen PassKeel-Konto an. Es geht mit seinen Einstellungen und seinem Passwort an diese Person über, sobald sie annimmt; es verlässt Ihr Konto, und seine Freigaben enden.

Regeln und automatische Antworten eines geteilten Kontos laufen auf den Computern einer einzigen Person (denen des owners, sofern nicht anders eingestellt), damit nichts doppelt weitergeleitet oder beantwortet wird.

## Zusammenarbeiten

Bei E-Mail-Konten in einem Team-Workspace kann jeder, der das Konto öffnen darf:

- **Eine Unterhaltung zuweisen**, einem Mitglied oder **Me** (Mir). Die Person erhält einen Hinweis und eine E-Mail (ohne den Inhalt der E-Mail) und findet die Unterhaltung unter **Assigned to me** (Mir zugewiesen). Die Liste zeigt, wem jede Unterhaltung zugewiesen ist.
- **Internal notes** (Interne Notizen) neben einer Unterhaltung schreiben. Tippen Sie **@**, um jemanden zu erwähnen; die Person wird einmal benachrichtigt. Notizen zeigen ihren Verfasser und die Uhrzeit und werden nie mit der E-Mail gesendet.
- Sehen, wer antwortet: **Anna is replying** (Anna antwortet gerade), während jemand schreibt, und danach **Anna replied 3 min ago** (Anna hat vor 3 Min. geantwortet). Drücken Sie **Send**, während jemand anderes antwortet, fragt PassKeel zuerst nach.
- **Einen Entwurf teilen**, damit ein Teammitglied ihn mit **Take over** (Übernehmen) übernehmen und fertigstellen kann. Anhänge bleiben auf dem Computer, auf dem sie hinzugefügt wurden.
- **Vorlagen** für das Team speichern. Schreiben Sie `{name}` dorthin, wo der Name des Empfängers stehen soll.

Interne Notizen, geteilte Entwürfe und Vorlagen sind mit dem Schlüssel des E-Mail-Kontos Ende-zu-Ende-verschlüsselt: Der Server von PassKeel speichert sie, kann sie aber nicht lesen.

## Teilen und Alias-Ansichten

Teilen gibt das ganze Postfach weiter, mit all seinen [Ansichten](/docs/mails/aliases). Um nur einen Alias zu teilen, machen Sie daraus ein eigenes Postfach oder eine Gruppe, die an das eigene Konto Ihres Teammitglieds zustellt.
