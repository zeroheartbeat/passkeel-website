---
title: 'Absender und Bestätigung'
nav: 'Absender'
slug: outreach/senders
description: 'Welche E-Mail-Konten Outreach-Kampagnen senden können, wie Sie eines in der Liste „From“ auswählen und mit einem 6-stelligen Code bestätigen, und die Tipps zu SPF, DKIM und DMARC, die die Zustellung verbessern.'
keywords: 'outreach sender from own domain verify verification code confirm this address is yours free mailbox gmail outlook yahoo google spf dkim dmarc dns delivery tips daily limit absender eigene domain bestätigen bestätigungscode kostenloses postfach zustellung tageslimit'
---

Ein **sender** (Absender) ist ein E-Mail-Konto in [Mails](/docs/mails) auf Ihrer eigenen Domain. Jede Kampagnen-E-Mail geht von ihm hinaus, über das eigene Netzwerk des Kontos, und Antworten kommen in seinem Postfach an. Name und Adresse des Absenders stehen in jeder E-Mail.

## Einen Absender hinzufügen

Fügen Sie das Postfach zuerst in Mails hinzu ([E-Mail-Konten hinzufügen](/docs/mails/accounts)), zum Beispiel `alex@your-company.com`. Nehmen Sie ein Postfach, auf das Personen antworten können und das Sie lesen.

Diese Konten können keine Kampagnen senden, und die Liste „From“ sagt, warum:

| Konto | Warum |
|---|---|
| Kostenlose Postfächer wie Gmail, Outlook.com oder Yahoo | „It protects your accounts and the people you write to. Use a mailbox on your own domain.“ (Das schützt Ihre Konten und die Menschen, denen Sie schreiben. Nutzen Sie ein Postfach auf Ihrer eigenen Domain.) |
| Konten, die mit Google angemeldet sind | Sie können senden, sobald Google PassKeel freigegeben hat. Bis dahin fügen Sie das Konto mit einem App-Passwort hinzu, um es gleich zu nutzen. |
| Ein mit Ihnen geteiltes E-Mail-Konto, das dieser Computer nicht öffnen kann | Bitten Sie die Person, die es geteilt hat, es Ihnen zum Öffnen freizugeben. |

## Den Absender wählen

In einer neuen Kampagne ist der Absender die Zeile **From** (Von) der E-Mail im Schritt **Email**. Klicken Sie darauf, um die Liste Ihrer E-Mail-Konten zu öffnen, und tippen Sie einen Namen, eine Adresse oder eine Domain ein, um sie einzugrenzen („Type a name, address or domain“). Jedes Konto zeigt seinen Zustand:

- **Verified** (bestätigt): sendebereit.
- **Not verified yet** (noch nicht bestätigt): Wählen Sie es aus und bestätigen Sie einen Code (siehe unten).
- **Can't send** (kann nicht senden): einer der Gründe oben.

Eine neue Kampagne beginnt mit der Adresse, die Sie zuletzt bestätigt haben. Sobald eine Kampagne gestartet ist, lässt sich ihr Absender nicht mehr ändern.

![Die geöffnete Liste „From“ in einer neuen Kampagne mit drei Absendern auf eigener Domain, einer bestätigt und einer noch nicht bestätigt, und einem Suchfeld.](../../../../assets/shots/app/outreach-sender-dropdown.webp)

## Bestätigen, dass die Adresse Ihnen gehört

Wenn Sie eine Adresse zum ersten Mal wählen, bittet PassKeel Sie: **Confirm this address is yours** (Bestätigen Sie, dass diese Adresse Ihnen gehört):

1. Wählen Sie **Send code** (Code senden). PassKeel sendet von der Adresse einen 6-stelligen Code an sie selbst. Der Code gilt 30 Minuten.
2. PassKeel sucht den Code selbst im Postfach (Posteingang, Junk und Gesendet), sodass Sie meist nichts tun müssen: „Found the code in … — verified“ (Code in … gefunden – bestätigt). Sie können ihn auch unter **Code** eintippen und **Confirm** (Bestätigen) wählen.
3. Die Adresse zeigt **Verified**.

Das wird für jede Adresse nur einmal abgefragt. Ein falscher Code lässt weniger Versuche übrig („That code isn’t right. 2 tries left.“ – Dieser Code stimmt nicht. Noch 2 Versuche.); nach zu vielen Versuchen oder nach 30 Minuten wählen Sie **Send a new code** (Neuen Code senden).

## Tipps für eine bessere Zustellung

Ist der Absender gewählt, prüft PassKeel einmal täglich die Einträge **SPF**, **DKIM** und **DMARC** der Domain und zeigt „*n* tips to improve delivery“ (*n* Tipps für eine bessere Zustellung), wenn etwas **Weak** (schwach), **Failing** (fehlerhaft) oder **Missing** (fehlt) ist. Es lohnt sich, sie zu beheben, nötig ist es nicht:

| Eintrag | Was er tut |
|---|---|
| **SPF** | Legt fest, welche Server für die Domain senden dürfen. Die Hilfeseiten Ihres E-Mail-Anbieters nennen den Eintrag. |
| **DKIM** | Signiert Ihre E-Mails. Schalten Sie es in den Administrationseinstellungen Ihres E-Mail-Anbieters ein. |
| **DMARC** | Sagt E-Mail-Anbietern, was mit E-Mails geschehen soll, die SPF und DKIM nicht bestehen. Ein Eintrag wie `v=DMARC1; p=none` ist ein Anfang. |

Schlagen die Prüfungen einer Domain fehl, während eine Kampagne läuft, pausiert sich die Kampagne selbst: „Fix the DNS records, then resume.“ (Korrigieren Sie die DNS-Einträge und setzen Sie dann fort.)

## Wie viel ein Absender sendet

Jedes Absenderkonto sendet standardmäßig bis zu 30 E-Mails am Tag; Sie können den Wert pro Kampagne unter **Pace** (Tempo) im Schritt **Start** senken (höchstens 50). Ein Konto, das neu in PassKeel ist, beginnt bei 10 pro Tag und steigt um 5 pro Woche. Alle Kampagnen eines Workspaces zusammen senden bis zu 200 pro Tag. Kampagnen-E-Mails zählen zum eigenen Versandlimit des Kontos in Mails, und eine Kampagne lässt immer Platz für Ihre gewöhnlichen E-Mails.
