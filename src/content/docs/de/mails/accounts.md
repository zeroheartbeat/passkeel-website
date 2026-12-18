---
title: 'E-Mail-Konten hinzufügen'
nav: 'E-Mail-Konten'
slug: mails/accounts
description: 'Fügen Sie Postfächer von Gmail, Yahoo, iCloud, Zoho, Outlook.com, Microsoft 365 und eigenen Domains einzeln oder viele auf einmal zu PassKeel hinzu, leiten Sie jedes über seinen eigenen Proxy und seine eigene Zeitzone, sperren Sie es mit Ihrer PIN und halten Sie seine Einstellungen auf Ihren anderen Computern synchron.'
keywords: 'mail email mailbox add account add many import csv list imap smtp presets gmail app password yahoo icloud zoho fastmail gmx web.de custom domain proxy same proxy as a profile time zone sync push idle notifications plan limit sign in with microsoft outlook.com hotmail live microsoft 365 pin lock hide groups tags health sending limits e-mail postfach e-mail-konto hinzufügen viele hinzufügen liste vorlagen app-passwort eigene domain zeitzone synchronisieren benachrichtigungen tarif grenze anmeldung mit microsoft sperren ausblenden gruppen versandlimits'
---

Jedes **mail account** (E-Mail-Konto) in [Mails](/docs/mails) funktioniert wie ein Profil: Es hat seinen eigenen Namen, seine eigene Farbe, sein eigenes Netzwerk und seine eigene Zeitzone, und Sie können es mit Ihrer PIN sperren oder ausblenden.

## Ein Konto hinzufügen

1. Öffnen Sie **Mails** und wählen Sie **Add mail account** (E-Mail-Konto hinzufügen).
2. Geben Sie die **e-mail address** (E-Mail-Adresse) ein. PassKeel findet die Mailserver selbst: Es hat Vorlagen für Gmail, Yahoo, iCloud, Zoho und andere bekannte Anbieter und sucht die Einstellungen anderer Domains nach.
3. Geben Sie das **password** (Passwort) ein. Die meisten Anbieter verlangen hier ein **app password** (App-Passwort, siehe unten), nicht das Passwort, mit dem Sie sich auf deren Website anmelden. Konten bei Outlook.com und Microsoft 365 fragen nicht nach einem Passwort; siehe [Anmeldung mit Microsoft](#sign-in-with-microsoft).
4. Um einen Proxy oder das Netzwerk eines Profils zu nutzen, öffnen Sie **More options** (Weitere Optionen) und wählen das **network** (Netzwerk) und die **time zone** (Zeitzone, siehe unten). Fügen Sie das Konto dann hinzu.

PassKeel meldet sich an, bevor es etwas speichert. Lehnt der Anbieter ab, sagt die Meldung, warum, und es wird nichts gespeichert.

### App-Passwörter

Gmail, Yahoo, AOL, iCloud, Zoho, Fastmail, GMX und andere akzeptieren Ihr normales Passwort nicht von einem E-Mail-Programm. Erstellen Sie in den Sicherheitseinstellungen des Anbieters ein App-Passwort und fügen Sie es in PassKeel ein:

| Anbieter | Wo |
|---|---|
| Gmail | Google-Konto › Sicherheit › Bestätigung in zwei Schritten › App-Passwörter (die Bestätigung in zwei Schritten muss eingeschaltet sein) |
| Yahoo, AOL | Kontosicherheit › App-Passwort generieren |
| iCloud | appleid.apple.com › Anmeldung und Sicherheit › App-spezifische Passwörter |
| Zoho, Fastmail | Sicherheitseinstellungen › App-Passwörter |
| GMX, WEB.DE | Einstellungen › POP3/IMAP: Zugriff erlauben; nutzen Sie Ihr Passwort oder ein App-Passwort |

### Anmeldung mit Microsoft <span id="sign-in-with-microsoft"></span>

**Outlook.com und Microsoft 365** erlauben E-Mail-Programmen keine Anmeldung mit Passwort. Für sie meldet sich PassKeel stattdessen auf der eigenen Seite von Microsoft an, und in PassKeel wird kein Passwort gespeichert.

- **Adresse von Outlook.com, Hotmail oder Live:** Die Anmeldung mit Microsoft wird automatisch gewählt.
- **Adresse mit eigener Domain** bei Microsoft 365: Schalten Sie **Sign in with Microsoft (Outlook.com, Microsoft 365)** (Mit Microsoft anmelden) ein.

1. Wählen Sie Netzwerk und Zeitzone, und fügen Sie das Konto dann hinzu.
2. Die Anmeldeseite von Microsoft öffnet sich in einem Browser im Netzwerk des Kontos. Melden Sie sich dort an.

Welcher Browser sich öffnet:

- **The same proxy as a profile** (derselbe Proxy wie ein Profil): dieses Profil.
- **A proxy** (ein Proxy): ein Profil, das denselben Proxy nutzt. Nutzt kein Profil diesen Proxy, sagt PassKeel Bescheid. Geben Sie dann einem Profil denselben Proxy, oder wählen Sie im Tab **Network** (Netzwerk) des Kontos **The same proxy as a profile**.
- **Direct** (Direkt): Ihr normaler Browser.

Nach der Anmeldung funktionieren die E-Mails. Die Kontoeinstellungen zeigen **Signed in with Microsoft** (Mit Microsoft angemeldet) und eine Schaltfläche, um sich erneut anzumelden, falls das einmal nötig ist. Manche Microsoft-365-Organisationen schalten E-Mail-Programme (IMAP) ab; PassKeel sagt Ihnen das dann.

### Andere Server

Für einen Anbieter, den PassKeel nicht kennt, öffnen Sie **Server settings** (Servereinstellungen) und geben Host, Port und Verschlüsselung (SSL/TLS oder STARTTLS) für IMAP und SMTP ein. Die Hilfeseiten Ihres Anbieters nennen sie. Unverschlüsselte Verbindungen sind nur zu diesem Computer erlaubt (zum Beispiel Proton Mail Bridge).

## Viele Konten auf einmal hinzufügen

Wählen Sie **Add many** (Viele hinzufügen) neben **Add mail account**:

1. Fügen Sie ein Konto pro Zeile ein: **Adresse, Passwort** und auf Wunsch einen **Namen** und einen **Proxy**. Oder wählen Sie **Open a CSV or text file** (CSV- oder Textdatei öffnen).
2. PassKeel prüft die Zeilen und zeigt, wie viele Konten bereit sind und welche Zeilen es ausgelassen hat, und warum (keine E-Mail-Adresse, kein Passwort, schon vorhanden).
3. Wählen Sie **Add** (Hinzufügen). Die Konten werden nacheinander hinzugefügt, und jedes zeigt **Added** (Hinzugefügt) oder was schiefging. **Stop** (Anhalten) beendet das Hinzufügen; **Try the others again** (Die übrigen erneut versuchen) versucht die Konten noch einmal, bei denen es nicht geklappt hat.

PassKeel findet die Mailserver jedes Kontos wie oben beschrieben. Konten ohne Proxy verbinden sich direkt von diesem Computer. Konten bei Microsoft brauchen die Anmeldung mit Microsoft; fügen Sie diese daher einzeln hinzu. Für einen Anbieter, dessen Server PassKeel nicht kennt, fügen Sie das Konto einzeln hinzu, wo Sie die Server eingeben können.

## Netzwerk und Zeitzone <span id="network-and-time-zone"></span>

Wie ein Profil kann jedes E-Mail-Konto so aussehen, als befände es sich anderswo. Auf dem Tab **Network** (Netzwerk) des Kontos:

- **Connect through** (Verbinden über): **Direct (this computer's connection)** (Direkt, die Verbindung dieses Computers), **A proxy** (ein Proxy aus Ihrer Proxy-Bibliothek) oder **The same proxy as a profile** (derselbe Proxy wie ein Profil). Jede Verbindung des Kontos nimmt diesen Weg: Lesen, Senden, das Finden der Server, die Anmeldung mit Microsoft und die Bilder in Nachrichten. Fällt der Proxy aus, weicht PassKeel nicht auf Ihre eigene Verbindung aus; das Konto wartet und sagt, warum.
- **Check this account's IP** (IP dieses Kontos prüfen) zeigt die Adresse und den Standort, die der Mailserver sieht.
- **Time zone for sent mail** (Zeitzone für gesendete E-Mails): die Uhrzeit in der Zeile *Date* der E-Mails, die Sie senden. Stimmen Sie sie auf den Standort des Proxys ab.

PassKeel fügt den E-Mails, die Sie senden, nicht seinen eigenen Namen hinzu, und es meldet sich beim Mailserver mit einem neutralen Namen statt dem Namen Ihres Computers.

Einen Proxy, den ein E-Mail-Konto nutzt, können Sie nicht aus der Proxy-Bibliothek löschen; PassKeel nennt die Konten, die ihn nutzen.

## Synchronisierung und Datenschutz

Auf dem Tab **Sync and privacy** (Synchronisierung und Datenschutz) eines Kontos:

| Einstellung | Was sie bewirkt |
|---|---|
| **Get new mail right away** (Neue E-Mails sofort abrufen) | Hält eine Verbindung offen, sodass neue E-Mails innerhalb von Sekunden erscheinen, wo der Server das erlaubt. Standardmäßig eingeschaltet. |
| **Check for new mail every** (Auf neue E-Mails prüfen alle) | Wie oft PassKeel die anderen Ordner prüft, und den Posteingang, wenn der Server das Obige nicht erlaubt. |
| **Keep mail on this computer for** (E-Mails auf diesem Computer behalten für) | Wie viele neuere E-Mails offline gespeichert werden (30 Tage bis alle). Ältere E-Mails bleiben auf dem Server. |
| **Remote images** (Externe Bilder) | **Ask first** (Erst fragen, empfohlen) oder **Always show** (Immer anzeigen), und die Absender, deren Bilder immer angezeigt werden. |
| **Read receipts** (Lesebestätigungen) | **Ask me** (Fragen, empfohlen), **Never send** (Nie senden) oder **Always send** (Immer senden). Siehe [Lesebestätigungen](/docs/mails/reading-writing#read-receipts). |
| **Blocked senders** (Blockierte Absender) | Adressen oder Domains, deren neue E-Mails im Junk-Ordner landen. Siehe [Blockierte Absender](/docs/mails/rules-contacts#blocked-senders). |
| **Mark messages as read when opened** (Nachrichten beim Öffnen als gelesen markieren) | Standardmäßig eingeschaltet. |
| **Notify me about** (Benachrichtigen bei) | **All new mail** (Allen neuen E-Mails), **Only from people I write to** (Nur von Personen, denen ich schreibe) oder **Nothing** (Nichts), mit Ruhezeiten. |
| **Only on this computer** (Nur auf diesem Computer) | Dieses Konto und sein Passwort nicht mit Ihren anderen Computern synchronisieren. |

## Sperren und ausblenden <span id="lock-and-hide"></span>

In den Einstellungen des Kontos sperrt **Lock with PIN** (Mit PIN sperren) ein E-Mail-Konto mit Ihrer Konto-PIN, wie bei [Profilen](/docs/profiles/protection). Ein gesperrtes Konto zeigt **This mail account is locked** (Dieses E-Mail-Konto ist gesperrt), bis Sie die PIN eingeben, und bis dahin erscheinen seine E-Mails weder in **All inboxes** (Alle Posteingänge) noch bei **Sign-in codes** (Anmeldecodes). Nach einer richtigen PIN fragt PassKeel 5 Minuten lang nicht erneut.

**Hide this mail account** (Dieses E-Mail-Konto ausblenden) blendet es so aus wie ein [ausgeblendetes Profil](/docs/profiles/protection), bis Ihre PIN eingegeben ist.

## Viele Konten ordnen

- Tab **Organize** (Ordnen): Geben Sie einem Konto eine **group** (Gruppe; dieselben Gruppen wie bei Ihren Profilen) und **tags** (Tags). Ein Konto, das den Proxy eines Profils nutzt, gehört auch zur Gruppe dieses Profils und trägt dessen Tags, es sei denn, Sie geben ihm eigene.
- **Groups and tags** (Gruppen und Tags) in der Seitenleiste von Mails: Jede Gruppe und jedes Tag öffnet ein „All inboxes“ nur mit diesen Konten.
- **Saved views** (Gespeicherte Ansichten): Das **+** in der Seitenleiste oder **Save this view…** (Diese Ansicht speichern…) im Menü der Liste speichert eine Liste über die Konten, Gruppen oder Tags Ihrer Wahl (mit Ordner, ungelesen, markiert, Anhänge, von, gesendet an und Wörtern). Gespeicherte Ansichten bleiben auf diesem Computer.
- **Account health** (Kontostatus) listet die Konten, die Aufmerksamkeit brauchen (eine abgelehnte Anmeldung, eine E-Mail, die nicht gesendet werden konnte, ein Konto nahe an seinem Versandlimit), mit **Open settings** (Einstellungen öffnen) und **Check all now** (Alle jetzt prüfen).
- **Remind me if I haven't opened it in…** (Erinnern, wenn ich es nicht geöffnet habe seit…, Tab Organize): Manche Anbieter schließen Konten, die niemand öffnet. PassKeel erinnert Sie mit einer Windows-Benachrichtigung, und **Open now** (Jetzt öffnen) öffnet das Konto und sein Profil.
- **Plus-Adressen und Aliasse:** Geben Sie jeder Website ihre eigene Adresse (`name+shop@…`), wo der Anbieter sie zustellt; **Show its mail** (Ihre E-Mails anzeigen) listet die E-Mails, die an sie gingen.

Die Befehlspalette (<kbd>Ctrl</kbd>+<kbd>K</kbd>) findet auch E-Mail-Konten, Ordner, gespeicherte Ansichten und Befehle von Mails.

## Auf Ihren anderen Computern

Solange Sie bei PassKeel angemeldet sind, werden die Einstellungen jedes E-Mail-Kontos mit Ihren anderen Computern synchronisiert, auf diesem Computer mit Ihrem Kontoschlüssel verschlüsselt, wie Profile. Dazu gehören das Anmeldepasswort (oder die Anmeldung mit Microsoft) und der Proxy des Kontos, sodass das Konto dort sofort funktioniert. Die E-Mails selbst werden nicht über PassKeel synchronisiert: Jeder Computer liest sie vom Mailserver.

Wenn Sie ein E-Mail-Konto entfernen, wird es auch von Ihren anderen Computern entfernt, und die Kopie seiner E-Mails auf diesem Computer wird gelöscht. Die E-Mails auf dem Server bleiben unberührt.

## Grenzen der Tarife

E-Mail-Konten zählen getrennt von Profilen: Free 2, Solo 10, Pro 50, Team 200, Scale 1.000. **Account › Plan and billing** (Konto › Tarif und Abrechnung) zeigt, wie viele Sie nutzen.

## Versandlimits <span id="sending-limits"></span>

Mails ist für Postfächer gedacht, die Sie nutzen dürfen, und es gibt keinen Serienbrief. Damit es nicht für Massen-E-Mails genutzt wird, kann jedes E-Mail-Konto senden:

| Limit | |
|---|---|
| Nachrichten pro Stunde | 200 |
| Empfänger pro Nachricht | 100 |
| Empfänger in 24 Stunden | 500 (100 im Free-Tarif) |

Die Limits zählen über alle Ihre Computer hinweg und über die Personen, mit denen ein E-Mail-Konto geteilt ist. Erreichen Sie eines, sagt PassKeel, wann Sie wieder senden können. Ihr E-Mail-Anbieter hat ebenfalls eigene Limits. Siehe die [Nutzungsrichtlinie](/aup).
