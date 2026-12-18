---
title: 'Eine Kampagne anlegen'
nav: 'Kampagne anlegen'
slug: outreach/campaigns
description: 'Eine Outreach-Kampagne in drei Schritten anlegen: Who (die Leads), Email (eine Verfassen-Karte mit From, To, Subject, Symbolleiste, Ansicht als Lead, Signatur, Fußzeile und der Checkliste „Before you start“) und Start (Ready to start, Start now oder Schedule, Zeitleiste, Bestätigung).'
keywords: 'outreach new campaign who email start compose from to subject toolbar bold italic link list insert field templates starter write signature footer before you start checklist send me a test ready to start change schedule start now timeline confirmation start campaign schedule campaign tag links fallback broadcast neue kampagne verfassen betreff symbolleiste feld einfügen vorlagen signatur fußzeile checkliste test zeitleiste bestätigung links kennzeichnen ersatzwert rundschreiben'
---

**Outreach › Campaigns › New campaign** (Outreach › Kampagnen › Neue Kampagne) öffnet die neue Kampagne. Die Schritte stehen oben: **Who** (Wer), **Email** (E-Mail), **Start**. Die Kampagne wird unterwegs als Entwurf gespeichert („Draft saved just now“ – Entwurf gerade gespeichert); **Continue** (Fortsetzen) bei einem Entwurf in der Liste nimmt ihn wieder auf.

## Who <span id="who"></span>

Benennen Sie die Kampagne unter **Campaign name** (Kampagnenname), zum Beispiel „Agenturen in UK, USA und Irland“, und wählen Sie dann **Who to email** (Wem schreiben): „Leads that match every rule below. Leads that join later aren’t added by themselves.“ (Leads, die jede Regel unten erfüllen. Leads, die später hinzukommen, werden nicht von selbst aufgenommen.)

- **Add rule** (Regel hinzufügen): ein **Field** (Feld: Country, Company, Role, City, Industry, Tag, Type, Source, Found via, Added, Last active oder Engagement), eine **Condition** (Bedingung: is, is not, is one of, contains, after, before, within the last) und ein **Value** (Wert).
- **Add people by address** (Personen per Adresse hinzufügen): Adressen eintippen oder einfügen, getrennt durch Kommas, Leerzeichen oder Zeilenumbrüche; „Name &lt;name@example.com&gt;“ funktioniert auch. Neue Adressen werden zu Leads.
- **Send order** (Versandreihenfolge): **Newest leads first** (neueste Leads zuerst) oder nach Firma, Land oder Stadt.

Die Karte **Leads** daneben zählt, wer passt, zum Beispiel „214 of 1,280 leads match · 38 left out“ (214 von 1.280 Leads passen · 38 ausgelassen), und **Left out automatically** (automatisch ausgelassen) nennt die Gründe, mit **Show who** (Zeigen, wer). Siehe [Wer automatisch ausgelassen wird](/docs/outreach/leads#who-is-left-out-automatically).

Wählen Sie **Next: Email** (Weiter: E-Mail).

## Email

Der Schritt **Email** ist eine einzige Verfassen-Karte, wie eine neue Nachricht in einem E-Mail-Programm. Was Sie schreiben, erhält jeder Lead – mit seinen Angaben ausgefüllt.

![Der Schritt „Email“ einer neuen Kampagne: eine Verfassen-Karte mit den Zeilen „From“, „To“ und „Subject“, einer Symbolleiste, der Nachricht mit einer hervorgehobenen Stelle zum Ausfüllen, der Signatur und der gesperrten Fußzeile, daneben die Checkliste „Before you start“.](../../../../assets/shots/app/outreach-new-email.webp)

### From, To und Subject

- **From** (Von): der Absender. Klicken Sie darauf, um aus Ihren E-Mail-Konten zu wählen; tippen Sie, um die Liste einzugrenzen. Siehe [Absender und Bestätigung](/docs/outreach/senders). Eine noch nicht bestätigte Adresse fragt beim Auswählen nach ihrem Code.
- **To** (An): wer die E-Mail erhält, zum Beispiel „214 leads · Country is one of UK, US, IE“. **Change** (Ändern) geht zurück zu **Who**.
- **Subject** (Betreff): die Betreffzeile. Felder funktionieren auch hier, zum Beispiel „Eine kurze Idee für {{company}}“.

### Die Symbolleiste

| Schaltfläche | Was sie tut |
|---|---|
| **B** (Bold, <kbd>Ctrl</kbd>+<kbd>B</kbd>), *I* (Italic, <kbd>Ctrl</kbd>+<kbd>I</kbd>) | Formatiert die ausgewählten Wörter fett oder kursiv. |
| **Link** (<kbd>Ctrl</kbd>+<kbd>K</kbd>) | **Add a link** (Link hinzufügen): die **Words shown** (angezeigte Wörter) und der **Link** (er muss mit https:// beginnen). Ein Link in der Nachricht erscheint als Chip, etwa „example.com · change link“, um ihn zu ändern oder zu entfernen. |
| **List** | Beginnt oder beendet eine Aufzählung. |
| **Insert field** (Feld einfügen) | Fügt an der Cursorposition eine Angabe des Leads ein: First name, Last name, Company, Role, City, Domain sowie Ihre eigenen My name, My title, My company und My website. Fahren Sie über ein Feld, um ein Beispiel aus Ihren Leads zu sehen und was Leads ohne diese Angabe erhalten. |
| **Templates** (Vorlagen) | **Use the starter email** (Start-E-Mail verwenden) ersetzt Betreff und Nachricht durch eine Beispiel-E-Mail, deren Stellen zum Ausfüllen hervorgehoben sind. „Saved templates come later.“ (Gespeicherte Vorlagen folgen später.) |

Eine neue Kampagne mit leerer Nachricht bietet **Start from the example** (Mit dem Beispiel beginnen) an, dieselbe Start-E-Mail.

### Stellen zum Ausfüllen

Die Start-E-Mail enthält Stellen in [eckigen Klammern], etwa „[what you offer, in one sentence]“. Sie bleiben in der Nachricht hervorgehoben, bis Sie sie mit eigenen Worten überschreiben, und **Before you start** meldet „Fill in the 2 highlighted parts.“ (Füllen Sie die 2 hervorgehobenen Stellen aus.) Dasselbe gilt für den Beispiel-Link (example.com): „Change the example link to your own page.“ (Ersetzen Sie den Beispiel-Link durch Ihre eigene Seite.)

### Write und die Ansicht als Lead

Die beiden Schaltflächen rechts in der Symbolleiste schalten die Karte zwischen **Write** (Schreiben) und **Preview as** (Ansicht als) um. Die Ansicht als Lead zeigt die E-Mail genau so, wie ein Lead sie erhält, mit seinen Angaben ausgefüllt; wählen Sie den Lead in der Liste daneben. **Back to editing** (Zurück zum Bearbeiten) kehrt zu **Write** zurück. **Show the plain-text version** (Nur-Text-Version zeigen) zeigt die Fassung ohne Formatierung, die jede E-Mail zusätzlich enthält, für E-Mail-Programme, die nur Text anzeigen.

![Dieselbe Kampagne in der Ansicht als Lead: die E-Mail so, wie ein Lead sie erhält, mit Vorname und Firma ausgefüllt, Signatur und Fußzeile.](../../../../assets/shots/app/outreach-new-email-as-lead.webp)

### Signatur

Ihre Signatur steht unter der Nachricht: Ihr Name, dann Ihre Funktion und Firma, dann Ihre Website. Ihr Name kommt vom sendenden Konto, Firma und Website kommen aus **Settings › Outreach** (Einstellungen › Outreach). **Edit signature** (Signatur bearbeiten) legt **Your title** (Ihre Funktion; optional, fehlt, wenn leer) fest oder lässt die Signatur mit **Leave the signature out** (Signatur weglassen) in dieser E-Mail weg (**Add the signature** fügt sie wieder ein).

### Die Fußzeile

Die Fußzeile am Ende der Karte ist **Added to every email** (in jeder E-Mail enthalten) und lässt sich nicht entfernen: Ihr Firmenname und Ihre Postanschrift, dann „Privacy and link analytics · Unsubscribe“ (und „Sent with PassKeel“ in Pro). Fehlen Ihre Firmenangaben, sagt die Fußzeile „Your company details are missing from the footer.“ (In der Fußzeile fehlen Ihre Firmenangaben.) mit **Add them** (Hinzufügen).

### Before you start <span id="before-you-start"></span>

Die Karte **Before you start** (Bevor Sie starten) neben der E-Mail prüft sie, während Sie schreiben, mit „*n* to fix“ (*n* zu beheben) oben oder **All good** (alles in Ordnung). Rote Punkte halten die Kampagne auf; die anderen sind Ratschläge. Zum Beispiel:

- **Unsubscribe link, header and privacy line**; **Simple text, no tracking images**; **Subject is clear about what you offer** (abgehakt, wenn alles passt).
- „A first email can’t start with “Re:” or “Fwd:”; it would mislead.“ (Eine erste E-Mail darf nicht mit „Re:“ oder „Fwd:“ beginnen; das wäre irreführend.)
- „The subject is in capitals; it reads as shouting and as spam.“ (Der Betreff steht in Großbuchstaben; das wirkt wie Schreien und wie Spam.)
- „Words that spam filters dislike: …“, „Links through URL shorteners look like spam; use the full address.“ (Wörter, die Spamfilter nicht mögen: …; Links über URL-Kürzer wirken wie Spam, verwenden Sie die vollständige Adresse.)
- „Replace the [bracketed] placeholders with your own words.“ und „Replace the example link (example.com) with your own.“ (Ersetzen Sie die Platzhalter in eckigen Klammern und den Beispiel-Link durch Ihre eigenen.)
- „3 leads have no company: they get “your team”.“ (3 Leads haben keine Firma: Sie erhalten „your team“.) mit **Show them** (Anzeigen).
- „The subject has 72 characters; past 60 it’s often cut off in the inbox.“, „3 links. Cold emails with one link, or none, reach the inbox more often.“ (Betreffzeilen über 60 Zeichen werden im Posteingang oft abgeschnitten; Kaltakquise-E-Mails mit einem oder keinem Link erreichen den Posteingang öfter.)

**Show me** (Zeig es mir) springt zu der Stelle der Nachricht, um die es bei einer Prüfung geht.

Darunter:

- **Who gets it** (Wer sie erhält): wie viele angeschrieben werden und was Leads ohne einen Wert erhalten, zum Beispiel „Leads without a first name get “Hi there”.“ **Change what they get** (Ändern, was sie erhalten) legt die Wörter fest, die statt eines fehlenden Vornamens, einer Firma, einer Funktion oder einer Stadt verwendet werden. Ein Lead, dem ein Wert ohne Ersatzwert fehlt, wird nicht angeschrieben.
- **See which pages leads visit** (Sehen, welche Seiten Leads besuchen): der Schalter [Tag links](#tag-links).
- **Send me a test** (Mir einen Test senden): sendet Ihnen die E-Mail, ausgefüllt wie für einen Lead, damit Sie sie in einem echten Posteingang sehen.

Unten geht es mit **Next: Start** (Weiter: Start) weiter. Solange etwas zu beheben ist, ist die Schaltfläche nicht verfügbar, und **Fix *n* things to continue** (*n* Dinge beheben, um fortzufahren) daneben führt Sie zum ersten Punkt.

### Links kennzeichnen <span id="tag-links"></span>

**Tag links** (Links kennzeichnen): „Adds a short ref to each web link in the message, so you see who came to your website and which pages they looked at. Off: links go out exactly as written.“ (Hängt an jeden Weblink der Nachricht einen kurzen Verweis an, damit Sie sehen, wer auf Ihre Website kam und welche Seiten er angesehen hat. Aus: Links gehen genau so hinaus, wie sie geschrieben sind.) Dafür ist eine einmalige Einrichtung auf Ihrer Website nötig (**Set it up** – Einrichten): Fügen Sie das **Website snippet** (Website-Snippet) in die Seiten Ihrer Website ein. Es erfasst nur Besuche, die über einen gekennzeichneten Link kamen; es speichert einen kurzen Verweis im Browser des Besuchers (Session Storage), sodass die Cookie-Regeln Ihrer Website die Einwilligung des Besuchers verlangen können. Verwenden Sie eine eigene Datenschutzerklärung, muss sie die Link-Analyse abdecken.

Es gibt kein Öffnungs-Tracking und keine Lesebestätigungen, ob mit oder ohne gekennzeichnete Links.

## Start

Der Schritt **Start** fasst die Kampagne zusammen und zeigt, wann die ersten E-Mails hinausgehen.

![Der Schritt „Start“: „Ready to start“ mit den Zeilen „Who“, „From“, „Email“, „Link tracking“ und „Pace“ samt „Change“-Links, die Karte „When“ auf „Schedule“ mit einer Zeitleiste der ersten E-Mails in der Ortszeit jedes Leads, die Bestätigung und daneben „How it looks“.](../../../../assets/shots/app/outreach-new-start.webp)

### Ready to start <span id="ready-to-start"></span>

| Zeile | Zeigt | Link |
|---|---|---|
| **Who** | Wie viele Leads angeschrieben werden und die Regeln, zum Beispiel „214 leads · Country is one of UK, US, IE“, und was Leads ohne Vornamen erhalten | **Change** (zurück zu **Who**) |
| **From** | Name und Adresse des Absenders, mit **Verified** | **Change** (zu **From** im Schritt **Email**) |
| **Email** | Der Betreff und die ersten Zeilen, dazu „*n* to fix“ in Rot, wenn eine Prüfung fehlschlägt | **Edit** (Bearbeiten) |
| **Link tracking** (Link-Tracking) | „On · see which pages leads visit“ oder „Off · links go out exactly as written“ | **Change** |
| **Pace** (Tempo) | Zum Beispiel „Mon to Fri, 9:00 to 17:00 in each lead’s time zone“ und „Up to 30 emails a day · stops for a lead as soon as they reply“ | **Change** öffnet die Tempo-Einstellungen |

**Change** bei **Pace** öffnet:

- **Daily limit** (Tageslimit): E-Mails pro Tag („Up to 50 emails a day. Fewer is kinder to your domain.“ – Bis zu 50 E-Mails am Tag. Weniger schont Ihre Domain.). Alle Kampagnen des Workspaces zusammen senden bis zu 200 pro Tag.
- **When** (Wann): die Arbeitstage und die Uhrzeiten (**From**, **To**), „in each lead’s time zone, worked out from their city or country (or the sender’s, if unknown)“ (in der Zeitzone jedes Leads, ermittelt aus seiner Stadt oder seinem Land – oder der des Absenders, wenn unbekannt). Tage und Uhrzeiten bleiben innerhalb des Versandfensters des Workspaces aus **Settings › Outreach**.
- „Emails go a few minutes apart at random, 2 to 7 minutes.“ (E-Mails gehen in zufälligen Abständen von 2 bis 7 Minuten hinaus.) und eine Schätzung wie „First emails finish in about 3 working days.“ (Die ersten E-Mails sind in etwa 3 Arbeitstagen fertig.)

### When

Wählen Sie **Start now** (Jetzt starten) oder **Schedule…** (Planen). Mit **Schedule…** wählen Sie Datum und Uhrzeit unter **Start on** (Starten am; in Ihrer eigenen Zeit, unter dem Feld angezeigt); PassKeel sagt dann, wann die erste E-Mail in der Zeit des Leads hinausgeht, zum Beispiel „First email: Mon 9:00 Daniel’s time“.

Die Zeitleiste darunter zeigt, wann die E-Mails hinausgehen, ermittelt aus dem Tempo und der Zeitzone jedes Leads: „First email to“ (erste E-Mail an) den ersten Lead um „Mon, 9:04 Daniel’s time“, dann zum Beispiel „11 more today, a few minutes apart“, „the next ones on Tuesday“ und „Last 12 on Thursday, all 214 by 21 Dec“. Ein Lead in einer anderen Zeitzone erhält die E-Mail zu seinen eigenen Arbeitszeiten, nicht zu Ihren.

### Bestätigen und starten

Setzen Sie das Häkchen bei der Bestätigung: „These are business contacts I may lawfully email, and the sender’s name and company are real.“ (Dies sind Geschäftskontakte, denen ich rechtmäßig schreiben darf, und Name und Firma des Absenders sind echt.) **What this means** (Was das bedeutet) erklärt es: Sie schreiben Menschen in ihrer beruflichen Rolle an ihre geschäftliche Adresse; die Länderregeln erlauben es; keine gekauften Verbraucherlisten oder gesammelten privaten Adressen; Absender, Firma und Postanschrift sind echt; jede E-Mail hat einen Abmeldelink und einen Datenschutzhinweis. Ihre Bestätigung wird mit der Kampagne aufbewahrt.

Sind Ihr Firmenname und Ihre Postanschrift noch nicht hinterlegt, fragt die Karte hier einmal danach (**Your company**: **Company name**, **Postal address** – Ihre Firma: Firmenname, Postanschrift).

Darunter: „Sends from **this computer** while PassKeel is open. If it’s closed, sending pauses and picks up later. You can pause any time.“ (Sendet von diesem Computer, solange PassKeel geöffnet ist. Ist es geschlossen, pausiert der Versand und setzt später fort. Sie können jederzeit pausieren.) Schalten Sie **Start PassKeel when Windows starts** (PassKeel mit Windows starten) ein, damit nach einem Neustart weiter gesendet wird.

**How it looks** (So sieht es aus) rechts zeigt die E-Mail für jeden beliebigen Lead (wählen Sie einen aus oder blättern Sie mit den Pfeilen), mit **See the full email** (Ganze E-Mail ansehen) und **Send me a test**.

Wählen Sie dann **Start campaign** (Kampagne starten) oder mit **Schedule…** **Schedule campaign** (Kampagne planen). Eine geplante Kampagne zeigt „Starts …“ (Startet …) neben der Schaltfläche.

### Wenn Start nicht verfügbar ist

**Start campaign** ist nicht verfügbar, solange etwas zu beheben ist, und der Grund steht rot daneben, mit einem Link zur Lösung:

- „Fix 2 things in the email first“ (Zuerst 2 Dinge in der E-Mail beheben) mit **Go to Email** (Zur E-Mail),
- **Tick the confirmation to start** (Zum Starten die Bestätigung abhaken),
- „To start, still needed:“ (Zum Starten fehlt noch:), gefolgt von dem, was fehlt, etwa ein bestätigter Absender, Firmenname, Postanschrift oder eine Startzeit.

![Die untere Leiste des Schritts „Start“ mit nicht verfügbarem „Schedule campaign“ und dem Grund in Rot: „To start, still needed: start time, the tick that you may email them“ (Startzeit und Häkchen fehlen noch).](../../../../assets/shots/app/outreach-start-blocked.webp)

## Nach dem Start

Die Kampagne öffnet sich mit ihren Zahlen und ihren Leads. Siehe [Eine Kampagne ausführen und Antworten beantworten](/docs/outreach/replies).

## Eine laufende Kampagne ändern

**Edit campaign** (Kampagne bearbeiten) öffnet dieselben Schritte mit **Save and go back** (Speichern und zurück). „Changes affect only emails not sent yet. Changing who to email adds or removes leads not contacted yet.“ (Änderungen betreffen nur noch nicht gesendete E-Mails. Wer die Empfänger ändert, fügt noch nicht kontaktierte Leads hinzu oder entfernt sie.) Der Absender lässt sich nicht mehr ändern, sobald eine Kampagne gestartet ist.

## Rundschreiben <span id="broadcasts"></span>

Ein Rundschreiben (Broadcast) sendet eine Nachricht an viele Leads, etwa Neuigkeiten für Ihre Kunden. **Outreach › Broadcasts › New broadcast** hat zwei Schritte, **Message** (Nachricht) und **Send** (Senden). Der Schritt **Message** ist dieselbe Verfassen-Karte, mit **Choose recipients** (Empfänger wählen) in der Zeile **To**, um die Leads nach Regeln oder Tags auszuwählen oder Personen per Adresse hinzuzufügen. Der Schritt **Send** hat **Ready to send**, **Start now** oder **Schedule…** und eine eigene Bestätigung („I may lawfully email these recipients, and the sender’s name and company are real.“ – Ich darf diesen Empfängern rechtmäßig schreiben, und Name und Firma des Absenders sind echt.), dann **Start broadcast** (Rundschreiben starten) oder **Schedule broadcast** (Rundschreiben planen). Ein Rundschreiben sendet im Kampagnentempo: zu Arbeitszeiten, bis zum Tageslimit, im Abstand von einigen Minuten. Jede Person erhält ihre eigene E-Mail.
