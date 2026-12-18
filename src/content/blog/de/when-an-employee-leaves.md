---
title: 'Wenn jemand das Unternehmen verlässt: die Konten behalten, nicht das Risiko'
description: 'Wie die Browserprofile, in denen jemand gearbeitet hat, beim Ausscheiden im Unternehmen bleiben, und wie Sie den Zugriff in PassKeel sauber beenden.'
date: 2026-12-13
tags: ['teams', 'sharing', 'guides']
---

Jemand in Ihrem Team kündigt. Diese Person hat zwei Jahre lang Ihre Marktplatz-Shops betreut, die Social-Media-Konten Ihrer Kunden oder Ihre Werbekonten. Jedes dieser Konten lebt in einem Browserprofil, das sie jeden Tag öffnet. Die Frage, die beim Eintritt niemand gestellt hat, wird plötzlich wichtig: **Wem gehören diese Profile?**

Dieser Beitrag richtet sich an Inhaberinnen und Inhaber, Teamleitungen und Verantwortliche im Betrieb, die PassKeel im Team nutzen. Er zeigt, wie Sie alles so einrichten, dass ein Abschied Routine ist, und was am letzten Tag zu tun ist.

## Das Problem: Konten im Browser einer einzelnen Person

Wenn Menschen in ihrem eigenen Browser arbeiten, landen die Konten des Unternehmens an Orten, die das Unternehmen nicht kontrolliert: in einem privaten Chrome-Profil, auf einem Laptop, der mit nach Hause geht, in einem Passwortmanager mit privater E-Mail-Adresse. Beim Ausscheiden gibt es dann zwei Möglichkeiten. Entweder wird alles sorgfältig übergeben und nichts geht verloren, oder ein Shop oder Werbekonto hängt an einer Sitzung, die es nicht mehr gibt, und an einem 2FA-Gerät, das gerade zur Tür hinausgegangen ist.

Keines von beidem sollte davon abhängen, wie der Abschied verläuft. Die Lösung: Legen Sie vom ersten Tag an fest, wo Arbeitsprofile liegen.

## Schritt eins: Arbeitsprofile liegen in einem Team-Arbeitsbereich

PassKeel ordnet Profile in **Arbeitsbereichen** (Workspaces). Jedes Konto hat **My profiles**, seinen persönlichen Arbeitsbereich. Ein **Team-Arbeitsbereich** wird mit den Menschen geteilt, mit denen Sie arbeiten, und ist in jedem Tarif mit Synchronisierung enthalten; wie viele Personen Sie einladen können, hängt von den Plätzen Ihres Tarifs ab (Pro hat 3, Team 10, Scale 30, mit weiteren Plätzen in Team und Scale).

Beim Ausscheiden macht das den Unterschied:

- Profile in einem **Team** gehören dem Team. Sie sind mit dem Schlüssel des Teams verschlüsselt, nicht mit dem einer einzelnen Person. Wenn jemand geht, bleiben die Profile; nur der Zugriff dieser Person endet.
- Profile in **My profiles** gehören dem Konto dieser Person.

Die nützlichste Regel ist also einfach: **Geschäftskonten werden in Team-Profilen geöffnet.** Hat jemand Profile im persönlichen Arbeitsbereich angelegt, bevor Sie das Team eingerichtet haben, kann die Person sie auswählen und mit **Move to another workspace** in ein Team bringen, in dem sie Owner, Admin oder Manager ist. Das Profil muss überall geschlossen sein, und bestehende Freigaben enden; Sie geben es dann aus dem Team neu frei. Ein Member kann keine Profile ins Team verschieben, sie aber an eine Kollegin oder einen Kollegen übertragen (siehe unten).

## Schritt zwei: die kleinste Rolle, die zur Arbeit passt

Rollen bestimmen, was jemand beim Ausscheiden mitnehmen könnte. PassKeel hat fünf:

| Rolle | Was sie darf |
|---|---|
| **Owner** | Alles, einschließlich Abrechnung und Übergabe des Teams |
| **Admin** | Jedes Profil; Einladungen, Rollen und Entfernen (nicht andere Admins) |
| **Manager** | Jedes Profil; erstellt und teilt Profile |
| **Member** | Nur mit ihm geteilte Profile, mit den vergebenen Berechtigungen |
| **Viewer** | Sieht Namen und wer ein Profil geöffnet hat; kann keine Profile öffnen |

Die meisten Mitarbeitenden im operativen Geschäft können **Member** sein, mit genau den Profilen, die sie brauchen. Beim Teilen legen Sie fest, was sie tun dürfen: **Open**, **Edit settings**, **See proxy password**, **Export data and automate**. Wer nie Cookies exportieren oder ein Proxy-Passwort sehen konnte, kann auch viel weniger mitnehmen. Eine ganze **Gruppe** zu teilen statt einzelner Profile hält das übersichtlich: Neue Profile in der Gruppe werden automatisch geteilt, und ein Profil, das die Gruppe verlässt, wird nicht mehr geteilt.

## Am letzten Tag

### 1. Prüfen, worauf die Person Zugriff hatte

Owner und Admins können **Team > Audit log** öffnen. Dort stehen Freigaben und Berechtigungsänderungen, Übertragungen, Profile, die ins Team oder aus ihm heraus verschoben wurden, Rollenänderungen sowie Beitritte und Austritte, jeweils mit Computer und Zeitpunkt. Mit **Export as CSV** erhalten Sie eine Kopie für Ihre Unterlagen. Der Tab **Browser profiles** des Teams und der Tab **Access** jedes Profils zeigen, wer worauf Zugriff hat.

### 2. Arbeitsprofile aus dem persönlichen Arbeitsbereich herüberholen

Hat die Person Arbeitsprofile in **My profiles** abgelegt, bitten Sie sie vor ihrem Weggang, diese entweder mit **Move to another workspace** ins Team zu verschieben (sofern ihre Rolle das erlaubt) oder per **Übertragung** an eine Kollegin oder einen Kollegen zu geben: **Transfer…** im Zeilenmenü, dann die PassKeel-E-Mail-Adresse der Person. Eine Übertragung ist endgültig: Das Profil geht mit allen Versionen und Daten an das andere Konto und zählt zu dessen Tarif. Die Kollegin oder der Kollege nimmt sie in PassKeel an.

Für diesen Schritt braucht es die Mitwirkung der ausscheidenden Person, und genau deshalb ist Schritt eins so wichtig: Profile, die von Anfang an im Team lagen, brauchen ihn nicht.

### 3. Schließen, was noch geöffnet ist

Ist ein Profil auf dem Computer der Person noch geöffnet, gelten die Übergaberegeln von PassKeel. Reagiert dieser Computer seit mehr als 10 Minuten nicht mehr, kann ein **Owner oder Admin** des Teams **Take over…** wählen und das Profil aus seiner zuletzt hochgeladenen Version öffnen. Änderungen, die der andere Computer noch nicht synchronisiert hatte, bleiben als Konfliktversion erhalten, falls er zurückkommt; nichts geht stillschweigend verloren.

### 4. Die Person aus dem Team entfernen

Wählen Sie unter **Members** die Option **Remove**. Der Zugriff endet sofort, und jeder Schlüssel, den die Person hatte, wird ersetzt; Kopien, die sie bereits heruntergeladen hat, lassen sich nicht zurückholen. Ihre Computer löschen ihre Kopien der Team-Profile beim nächsten Abgleich, etwa eine Minute später.

Ist die Person Admin, kann nur der Owner sie entfernen. Ist sie Owner, übergibt sie das Team zuerst mit **Make owner…** an einen Admin.

### 5. Auf den Websites selbst abschließen

Das Entfernen verhindert, dass die Person Team-Profile öffnet und alles liest, was ab jetzt gespeichert wird. Es macht nicht rückgängig, was sie bereits gesehen hat. Wer ein Profil öffnen konnte, hätte mit etwas Aufwand dessen Cookies kopieren können. Für wichtige Konten gilt deshalb:

- melden Sie auf der Website selbst die anderen Sitzungen des Kontos ab, sofern die Website das anbietet,
- ändern Sie das Passwort und ziehen Sie eine 2FA um, die auf dem Telefon der Person lag,
- prüfen Sie die Benutzer- oder Admin-Liste der Website und entfernen Sie den Eintrag der Person.

Diese Teile kann PassKeel nicht für Sie erledigen, weil sie auf der Website eines anderen Unternehmens liegen.

## Warum das besser ist als eine Passwort-Tabelle

Die übliche Alternative ist ein geteiltes Dokument mit Zugangsdaten. Geht jemand, ändern Sie jedes Passwort darin, hoffen, dass niemand eine Kopie gespeichert hat, und melden jedes Konto neu an. Mit Team-Profilen arbeiten Kolleginnen und Kollegen in denselben angemeldeten Profilen weiter, die ausscheidende Person verliert den Zugriff mit einem Schritt, und das Audit-Log zeigt, was passiert ist. Passwörter ändern Sie dort, wo es nötig ist, trotzdem, aber nach Ihrem Zeitplan und nicht in Eile.

## Was PassKeel nicht tut

Damit die Grenzen klar sind: PassKeel ist weder ein Passwortmanager noch ein HR-System. Es holt keine Daten zurück, die jemand bereits heruntergeladen hat, und es ändert nicht die Regeln der Websites, die Ihr Team nutzt. Verlangt eine Plattform, dass jede Person ein eigenes Login hat statt eines gemeinsamen, halten Sie sich daran; PassKeel funktioniert genauso gut mit einem Profil pro Person und Konto.

## Erste Schritte

Wenn Ihr Team PassKeel bereits nutzt, öffnen Sie **Team** (<kbd>Strg</kbd>+<kbd>5</kbd>) und prüfen Sie, wo Ihre Geschäftsprofile heute liegen. Falls nicht, [laden Sie PassKeel](/de/download) aus dem Microsoft Store herunter und lesen Sie [Arbeitsbereiche, Rollen und Einladungen](/de/docs/teams/workspaces) sowie [Teilen, Berechtigungen und Übertragungen](/de/docs/teams/sharing). Den Gesamtüberblick über Teams gibt [Teams in PassKeel: Rollen, Freigabe und Übertragungen](/de/blog/teams-roles-sharing-transfers).
