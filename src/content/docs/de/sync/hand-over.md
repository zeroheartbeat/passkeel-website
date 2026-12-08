---
title: 'Übergabe zwischen Computern'
nav: 'Übergabe'
slug: sync/hand-over
description: 'Ein synchronisiertes Profil ist immer nur auf einem Computer geöffnet. Wie Ihre eigenen Computer sofort übergeben, wie Teammitglieder ein Profil nach einer Leerlaufzeit erhalten, „Keep it open“, „Take over“ und das Abmelden von Computern.'
keywords: 'hand-over handover open elsewhere open on another computer ask to close it there take over keep it open idle lock stale another computer teammate sign out computer übergabe anderswo geöffnet auf anderem computer geöffnet übernehmen geöffnet lassen inaktivität teammitglied computer abmelden'
---

Ein synchronisiertes Profil ist **immer nur auf einem Computer** geöffnet. Liefen zwei Kopien gleichzeitig, würden beide Cookies und Speicher ändern, und eine der Änderungen ginge verloren. PassKeel kümmert sich für Sie darum, das Profil zwischen Computern zu verschieben.

## Ein Profil öffnen, das anderswo geöffnet ist

Öffnen Sie ein Profil, das auf einem anderen Computer geöffnet ist, zeigt PassKeel:

> **Shop DE 01 is open on another computer**
> Office desktop (you@example.com) has had it open since 09:12.
>
> (Shop DE 01 ist auf einem anderen Computer geöffnet. „Office desktop“ (you@example.com) hat es seit 09:12 geöffnet.)

![Der Übergabe-Dialog: Das Profil ist auf dem „Travel laptop“ geöffnet, mit einer Schaltfläche, die diesen Computer bittet, es zu schließen.](../../../../assets/shots/app/handover.webp)

Wählen Sie **Ask to close it there** (Dort schließen lassen). PassKeel wartet dann, und „the profile opens here as soon as the other computer closes it“ (das Profil öffnet sich hier, sobald der andere Computer es schließt). Es versucht es bis zu 10 Minuten lang; Sie können währenddessen weiterarbeiten.

Was auf dem anderen Computer passiert, hängt davon ab, wem er gehört.

## Ihre eigenen Computer: sofort

Ist der andere Computer **bei Ihrem Konto angemeldet**, schließt er das Profil **sofort**, speichert es und lädt seine Änderungen hoch. Ihr Profil öffnet sich dann hier mit allem, was Sie dort gerade getan haben. Das dauert höchstens etwa eine Minute: Der andere Computer bemerkt die Anfrage bei seiner nächsten Rückmeldung (alle 60 Sekunden), schließt das Profil und lädt es hoch.

<div class="pk-note pk-tip">

Das ist der Alltagsfall: Lassen Sie das Profil auf Ihrem Desktop-Computer geöffnet, öffnen Sie es später auf Ihrem Laptop, und es wechselt von selbst.

</div>

## Computer von Teammitgliedern: nach einer Leerlaufzeit

Hat ein **Teammitglied** das Profil geöffnet, zieht PassKeel es ihm nicht unter den Händen weg. Sein Computer wartet, bis eine Weile niemand das Profil genutzt hat, schließt es dann, speichert es und übergibt es.

Auf dem Computer des Teammitglieds erscheint eine Meldung „*Your desktop* wants Shop DE 01. It's handed over after 10 min without input here.“ (*Ihr Desktop* möchte Shop DE 01. Es wird nach 10 Min. ohne Eingabe hier übergeben.) mit zwei Möglichkeiten:

- **Keep it open** (Geöffnet lassen) lehnt diese Anfrage ab; Sie müssen später erneut fragen.
- **Close and hand over** (Schließen und übergeben) übergibt es sofort.

Die Wartezeit ist eine Einstellung jedes Computers: **Settings > Sync > Let another computer take a profile** (Einstellungen > Sync > Einem anderen Computer ein Profil überlassen):

| Option | Bedeutung |
|---|---|
| **Off** (Aus) | Nie von selbst an ein Teammitglied übergeben; es muss Sie fragen |
| **After 5 min unused** (Nach 5 Min. ohne Nutzung) | |
| **After 10 min unused** | Die Standardeinstellung |
| **After 30 min unused** | |
| **After 60 min unused** | |

PassKeel zählt Maus- und Tastaturnutzung im Fenster des Profils (bei älteren Browserversionen auf dem ganzen Computer). Ein verbundenes Automatisierungsskript zählt als Nutzung, sodass ein laufendes Skript nie unterbrochen wird.

## Übernehmen: wenn der andere Computer offline ist

**Reagiert** der Computer, auf dem das Profil geöffnet ist, mehr als 10 Minuten lang **nicht mehr** (weil er ausgeschaltet wurde, seine Verbindung verloren hat oder abgestürzt ist), sagt der Dialog:

> That computer isn't responding, so you can take the profile over. Changes it hasn't synced yet won't be in your copy. They are kept as a second version when it comes back.
>
> (Dieser Computer reagiert nicht, daher können Sie das Profil übernehmen. Änderungen, die er noch nicht synchronisiert hat, sind nicht in Ihrer Kopie. Sie werden als zweite Version aufbewahrt, wenn er zurückkommt.)

Wählen Sie **Take over…** (Übernehmen …) und dann **Take the profile over** (Profil übernehmen). Das Profil öffnet sich hier aus seiner zuletzt hochgeladenen Version. Kommt der andere Computer zurück, werden seine nicht synchronisierten Änderungen als [Konfliktversion](/docs/sync/versions#conflicts-two-versions) aufbewahrt, sodass nichts unbemerkt verloren geht.

<div class="pk-note pk-info">

In einem Team-Workspace können nur die **Owner und Admins** des Teams ein Profil von einem Computer übernehmen, der nicht reagiert. In Ihrem persönlichen Workspace sind Sie der Owner und können es daher immer.

</div>

Auf dem Computer, der das Profil verloren hat, meldet PassKeel „*name* was taken over by another computer. Your changes will be kept as a conflict version when you close it.“ (*Name* wurde von einem anderen Computer übernommen. Ihre Änderungen werden als Konfliktversion aufbewahrt, wenn Sie es schließen.)

## Einen Computer abmelden

Um alles freizugeben, was ein Computer hält, zum Beispiel bei einem verlorenen Laptop, öffnen Sie auf einem Ihrer Computer **Account > Computers** (Konto > Computer):

- Jeder Computer zeigt seinen Namen, sein System, seine Grafik und wann er zuletzt gesehen wurde. **This computer** (Dieser Computer) ist gekennzeichnet.
- **Sign out** (Abmelden) neben einem anderen Computer meldet ihn von Ihrem Konto ab, beendet seine Sitzungen und gibt die Profile frei, die er geöffnet hat.

Die Liste **Sessions** (Sitzungen) darunter zeigt jede Anmeldung; **Sign out** bei einer Sitzung beendet nur diese („It has to sign in again“, sie muss sich erneut anmelden).

<div class="pk-note pk-warning">

Wurde ein Computer verloren oder gestohlen, [ändern Sie außerdem Ihr Passwort](/docs/account/security#change-your-password) mit angehaktem **Sign out all other computers** (Alle anderen Computer abmelden) und schalten Sie die Anmeldung in zwei Schritten ein.

</div>

## Aus Skripten

Das Öffnen eines Profils, das anderswo geöffnet ist, antwortet mit `409 sync_locked` samt Computername, E-Mail-Adresse und letzter Rückmeldung des Inhabers. `POST /v1/profiles/{id}/sync/takeover` fordert eine Übergabe an (oder erzwingt sie, wenn der Inhaber nicht mehr reagiert), und `PUT /v1/sync/settings` legt die Leerlaufzeit für Übergaben auf diesem Computer fest. Siehe die [Endpunkt-Referenz](/docs/reference/api#account-and-cloud-sync).
