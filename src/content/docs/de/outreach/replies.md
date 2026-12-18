---
title: 'Eine Kampagne ausführen und Antworten beantworten'
nav: 'Ausführung und Antworten'
slug: outreach/replies
description: 'Eine laufende Outreach-Kampagne verfolgen: ihre Zahlen, den Stand jedes Leads, Pausieren und Fortsetzen, automatische Pausen sowie das Lesen, Kennzeichnen und Beantworten von Antworten direkt in Outreach.'
keywords: 'outreach running campaign contacted sent today replies unsubscribed bounces clicked visits lead status pause resume paused automatically reply answer label interested meeting booked not now wrong person waiting for your answer notification laufende kampagne kontaktiert heute gesendet antworten abgemeldet geklickt besuche pausieren fortsetzen automatisch pausiert label benachrichtigung'
---

Öffnen Sie eine Kampagne unter **Outreach › Campaigns** (Outreach › Kampagnen), um sie zu verfolgen.

![Eine laufende Kampagne: die Zahlen für Kontaktierte, heute Gesendete, Antworten, Abmeldungen und Bounces, die Tempo-Zeile und die Liste der Leads mit ihrem Stand und der nächsten E-Mail.](../../../../assets/shots/app/outreach-campaign.webp)

## Die Zahlen

| Zahl | Bedeutet |
|---|---|
| **Contacted** (Kontaktiert) | Bisher angeschriebene Leads, „of *n* leads“ (von *n* Leads) |
| **Sent today** (Heute gesendet) | Heute gesendete E-Mails, mit „*n* more today“ (heute noch *n*) oder „Done for today“ (für heute fertig) |
| **Replies** (Antworten) | Leads, die geantwortet haben, mit dem Anteil an den Kontaktierten |
| **Unsubscribed** (Abgemeldet) | Zu „Do not contact“ hinzugefügt |
| **Bounces** | Adressen, die gebounct sind; die Kampagne „Pauses at 3%“ (pausiert bei 3 %) |
| **Clicked** (Geklickt) | Mit [gekennzeichneten Links](/docs/outreach/campaigns#tag-links): Leads, die Ihre Website über einen Link besucht haben, und die angesehenen Seiten |

Die Zeile unter den Zahlen wiederholt das Tempo, zum Beispiel „Mon to Fri, 9 to 17 in each lead’s time zone · up to 30 emails a day · stops when a lead replies“.

## Die Leads

Die Liste zeigt jeden Lead mit **Country** (Land), **Status** und **Next email** (nächste E-Mail, in seiner Zeit, etwa „Today 10:12 their time“). Registerkarten: **All** (Alle), **Replied** (Geantwortet), **Needs attention** (Braucht Aufmerksamkeit) und **Waiting for your answer** (Wartet auf Ihre Antwort).

| Status | Bedeutet |
|---|---|
| **Scheduled** | Wird zur angezeigten Zeit angeschrieben |
| **Sending** | Geht gerade hinaus |
| **Waiting for reply** | Angeschrieben |
| **Replied, stopped** | Hat geantwortet; es wird nichts mehr an ihn gesendet |
| **Unsubscribed** | Hat auf den Abmeldelink geklickt oder in einer Antwort darum gebeten |
| **Bounced** | Die Adresse existiert nicht (oder das Postfach blieb voll) |
| **Paused for this lead** | Sie haben den Versand für diesen Lead angehalten |
| **Not sent** | Der Versand wurde abgebrochen; er wird nicht von selbst wiederholt |

Klicken Sie auf einen Lead, um die E-Mail zu sehen, die er erhalten hat (**First email sent** – erste E-Mail gesendet), und, falls er geantwortet hat, die Antwort.

## Pausieren, fortsetzen und automatische Pausen

**Pause** (Pausieren) hält den Versand an: „Nothing more is sent until you resume it.“ (Bis Sie fortsetzen, wird nichts mehr gesendet.) **Resume** (Fortsetzen) macht dort weiter, wo der Versand angehalten wurde.

Eine Kampagne pausiert sich auch selbst, zeigt **Paused automatically** (automatisch pausiert) mit dem Grund und meldet es in der [Benachrichtigungszentrale](/docs/account/notifications):

- mehr als 3 % der E-Mails sind gebounct („Check the lead list for old or mistyped addresses, then resume“ – Prüfen Sie die Lead-Liste auf alte oder falsch geschriebene Adressen und setzen Sie dann fort),
- mehr als 5 % der Personen haben sich abgemeldet,
- der E-Mail-Anbieter hat einen Versand als Verstoß gegen seine Richtlinien abgelehnt oder immer wieder gebeten, es später erneut zu versuchen,
- das Absenderkonto kann sich nicht anmelden („Fix it in Mails, then resume“ – Beheben Sie es in Mails und setzen Sie dann fort),
- die SPF-, DKIM- oder DMARC-Prüfung der Domain schlägt neuerdings fehl.

Wer nach Bounces oder Ablehnungen fortsetzt, halbiert das Tageslimit des Kontos für eine Woche, „to win back the mail providers’ trust“ (um das Vertrauen der E-Mail-Anbieter zurückzugewinnen).

Eine fertige Kampagne meldet „Every lead in this campaign has been emailed.“ (Jeder Lead dieser Kampagne wurde angeschrieben.) Eine Kampagne, die E-Mails gesendet hat, lässt sich nicht löschen: Sie bleibt für Ihre Unterlagen erhalten (wer wann angeschrieben wurde und wer geantwortet oder sich abgemeldet hat).

## Antworten

Jede Antwort kommt im Postfach des Absenders in Mails an, und Outreach zeigt sie ebenfalls, unter **Replies** der Kampagne und in der Liste **Replies** (eine Zahl bei **Outreach** im linken Menü zeigt, wie viele neu sind). Filtern Sie nach **New** (Neu), **Waiting for your answer** oder **All**.

![Eine Antwort auf eine Kampagne, geöffnet als Unterhaltung: die Kampagnen-E-Mail, die Antwort des Leads, ein Label-Menü und ein Feld für Ihre Antwort.](../../../../assets/shots/app/outreach-replies.webp)

Öffnen Sie eine Antwort, um die **Conversation with** (Unterhaltung mit) dem Lead zu sehen: Ihre Kampagnen-E-Mail und seine Antwort. Dann:

- Schreiben Sie **Your answer** (Ihre Antwort) und wählen Sie **Send answer** (Antwort senden). Sie wird „Sent from the same account, in the same conversation, like a reply in Mails.“ (vom selben Konto gesendet, in derselben Unterhaltung, wie eine Antwort in Mails). **Include their message** (Nachricht zitieren) fügt seine Nachricht als Zitat ein. Eine Antwort ist eine persönliche E-Mail, ohne die Outreach-Fußzeile.
- Versehen Sie die Antwort mit einem **Label**: **Interested** (interessiert), **Not now** (jetzt nicht) oder **Wrong person** (falsche Person). Das Label erscheint auch beim Lead.
- **Open in Mails** (In Mails öffnen) öffnet dieselbe Unterhaltung in Mails.

Jede Antwort stoppt die Kampagne für diesen Lead. Eine Antwort, die um Entfernung bittet („unsubscribe“, „remove me“), setzt die Adresse auf „Do not contact“.
