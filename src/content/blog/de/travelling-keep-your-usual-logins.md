---
title: 'Auf Reisen: Ihre gewohnten Anmeldungen funktionieren weiter, ohne tägliche Warnungen vor neuen Geräten'
description: 'Mit dem Laptop unterwegs? Wie PassKeel Ihre Profile als dasselbe Gerät erscheinen lässt, was ein Proxy im Heimatland ändert und wo die Grenzen liegen.'
date: 2026-12-22
tags: ['guides', 'sync', 'multiple computers']
---

Sie landen in einem anderen Land, öffnen im Hotel den Laptop und melden sich bei Ihrer E-Mail an. Eine Minute später vibriert Ihr Telefon: „Neue Anmeldung bei Ihrem Konto“. Am nächsten Tag ist es die Verwaltung Ihres Shops, dann das Projekt-Tool Ihres Kunden. Manche Seiten wollen eine Bestätigung per E-Mail, andere einen Code.

Diese Prüfungen haben gute Gründe, und Sie sollten nicht versuchen, sie abzuschalten. Viele davon schlagen aber an, weil *Sie* aus Sicht der Website wie ein neues Gerät an einem neuen Ort aussehen. Dieser Beitrag richtet sich an Einzelpersonen, die beruflich oder privat mit dem Laptop reisen und möchten, dass ihre eigenen Konten sie weiterhin wiedererkennen. Er erklärt, worauf Websites üblicherweise achten, was PassKeel stabil halten kann und was nicht.

## Warum Websites ein neues Gerät vermuten

Websites verraten nicht genau, wie sie entscheiden, aber einige Signale sind verbreitet:

- **Cookies.** Eine Website erkennt Ihren Browser an einem Cookie wieder. Kein Cookie, keine Erinnerung: Sie sind ein neues Gerät.
- **Browser und Computer.** Websites können viel über den Browser auslesen: Version, Bildschirm, Grafikkarte, Schriften, Zeitzone und Sprachen. Zusammen ergibt das den [Browser-Fingerabdruck](/de/blog/browser-fingerprint-in-plain-words).
- **Die IP-Adresse und ihr Standort.** Ein Hotel-, Café- oder Flughafennetz hat eine IP-Adresse in einer neuen Stadt oder einem neuen Land.

Ändert sich alles drei auf einmal, hat eine Website allen Grund nachzufragen, wer Sie sind. Ändert sich nur eines davon, reagieren viele Websites gelassener.

## Das Gerät: PassKeel hält es stabil

Jedes PassKeel-Profil ist ein eigener Browser mit eigenen Cookies, gespeicherten Anmeldungen und eigenem Fingerabdruck. Dieser Fingerabdruck bleibt bei jedem Öffnen gleich. Unterwegs ist die Geräteseite also bereits erledigt, solange Sie dieselben Profile wie zu Hause verwenden.

Das gilt auch, wenn Sie mit einem anderen Computer reisen. Mit der Cloud-Synchronisierung (in jedem Tarif ab Solo) melden Sie sich auf dem Reise-Laptop an, und Ihre Profile erscheinen in der Liste. Jedes wird beim ersten Öffnen heruntergeladen, mit Cookies, gespeicherten Anmeldungen, offenen Tabs, Fingerabdruck und Proxy. Ein Profil [behält seine Identität auf einem anderen Computer](/de/docs/profiles/other-computers), einschließlich der Grafikkarte, die es meldet. Stammt die Grafikkarte des Reise-Laptops von einem anderen Hersteller, weist PassKeel Sie darauf hin, und Zeichnungen fallen etwas anders aus, ähnlich wie nach einem Treiber-Update.

Zwei Dinge sollten Sie mit einem anderen Laptop prüfen:

- **Der Bildschirm.** Ein Profil behält seine Bildschirmgröße. Wenn Sie es länger auf dem Reise-Laptop nutzen, wählen Sie **Fit this monitor** im Tab **Fingerprint** des Profils. Es übernimmt Größe und Skalierung dieses Monitors und ändert sonst nichts.
- **Profile, die zu Hause noch offen sind.** Ein synchronisiertes Profil ist immer nur auf einem Computer geöffnet. Haben Sie es auf dem Desktop offen gelassen, meldet PassKeel das und bietet **Ask to close it there** an. Ihre eigenen Computer übergeben es innerhalb von etwa einer Minute, mit allem, was Sie dort getan haben. Die [Anleitung zur Übergabe](/de/docs/sync/hand-over) beschreibt auch den Fall, dass der Desktop ausgeschaltet ist.

Schließen Sie vor der Abreise Ihre Profile zu Hause und prüfen Sie, dass die benötigten in der Spalte **Status** **Synced** zeigen. Profile mit **Only on this computer** bleiben, wo sie sind.

## Der Standort: Ihre Entscheidung

Hier ändert die Reise etwas. Ihr Laptop verbindet sich jetzt über ein Hotelnetz, und der Standort dieser IP-Adresse ist dort, wo Sie gerade sind.

Was PassKeel mit dem Standort macht, hängt davon ab, ob das Profil einen Proxy hat.

### Ohne Proxy

Ein Profil ohne Proxy verwendet Zeitzone, Sprachen und Position dieses Computers. Stellt Windows Ihre Uhr auf die Ortszeit um, geht auch die Uhr des Profils mit, und Websites sehen Ihren tatsächlichen, aktuellen Standort. Das ist ehrlich und oft die einfachste Wahl: Die Website sieht dasselbe Gerät und dieselben Cookies, nur von einem neuen Ort. Viele Websites fragen einmal nach und merken es sich dann.

Hat eine Website eine Reiseeinstellung, etwa eine Reisemeldung bei Ihrer Bank, nutzen Sie sie. Damit weiß die Website besser Bescheid als durch alles, was Sie auf Ihrer Seite tun können.

### Mit einem Proxy in Ihrem Heimatland

Manche Menschen möchten, dass ihre Alltagskonten auch unterwegs einen vertrauten Standort sehen, etwa bei einem Profil, das sie sonst immer von zu Hause nutzen. Ein Proxy kann das leisten: Die Website sieht die IP-Adresse des Proxys, nicht die des Hotels.

Mit Proxy setzt PassKeel Zeitzone, Sprachen und Standort des Profils **nach dem Standort des Proxys**, nicht nach Ihrem Laptop. Wechseln Sie die Zeitzone, behält ein Profil mit Proxy im Heimatland die heimische Uhrzeit und die heimischen Sprachen, und sein Standort bleibt in der Nähe der Stadt des Proxys. Unterwegs müssen Sie nichts ändern. Eine Nebenwirkung: Web-Apps in diesem Profil zeigen die Heimatzeit, ein Kalender zeigt Termine also womöglich in Ihrer heimischen Zeitzone.

Einige Tipps, wenn Sie diesen Weg wählen:

- **Wählen Sie eine stabile Adresse.** Für angemeldete Konten eignet sich ein statischer oder „sticky“ Proxy besser als ein rotierender, weil das Konto nicht zwischen Adressen springt. Siehe [Proxys auswählen](/de/docs/proxies/choosing).
- **Richten Sie es vor der Abreise ein.** Fügen Sie den Proxy hinzu, weisen Sie ihn dem Profil zu und öffnen Sie das Profil einmal zu Hause, damit es ihn schon vor der Reise nutzt.
- **Achten Sie auf Standortwarnungen.** Passen Zeitzone oder Sprache eines Profils nicht mehr zu seinem Proxy, zeigt seine Zeile ein Warndreieck, und der Editor bietet **Match the proxy** oder **Keep** für den aktuellen Wert an. [Standortabgleich](/de/docs/proxies/location) erklärt jede Warnung.
- **Hotel-WLAN kann langsam sein.** Ist die letzte erfolgreiche Prüfung eines Proxys älter als fünf Minuten, prüft PassKeel ihn vor dem Öffnen des Profils erneut und öffnet es nicht, wenn die Prüfung fehlschlägt. Bei einem WLAN mit Anmeldeseite melden Sie sich zuerst im Netz an und öffnen dann Ihre Profile.

Nutzen Sie statt eines Proxys eine VPN-Erweiterung im Profil, schalten Sie im Tab **Proxy** des Profils **Match time zone, language and location to the IP address** ein. PassKeel prüft dann die IP-Adresse, die Websites aus dem Profil heraus sehen, und passt Zeitzone, Sprachen und Standort daran an.

### Halten Sie sich an die Regeln jeder Website

Ein Proxy dient dazu, Ihre eigenen Konten stimmig zu halten, nicht dazu, die Regeln eines Dienstes zu umgehen. Manche Dienste dürfen Sie nur in bestimmten Ländern bedienen, und manche, etwa Banken oder Behörden, bitten Sie, Reisen zu melden. Legen die Bedingungen einer Website fest, von wo aus Sie sie nutzen dürfen, halten Sie sich daran und verwenden Sie deren eigene Reiseeinstellungen, wo es sie gibt. Unsere [Richtlinie zur zulässigen Nutzung](/de/aup) schließt aus, PassKeel zum Umgehen der Einschränkungen einer Website zu verwenden.

## Lange Flüge und lückenhafte Verbindungen

PassKeel funktioniert offline mit den Profilen, die schon auf Ihrem Laptop sind, solange es seinen Dienst in den letzten 72 Stunden erreicht hat. In den letzten 24 Stunden dieser Frist warnt es Sie. Nach 72 Stunden ohne Verbindung öffnet und erstellt es keine Profile mehr, bis Sie wieder online sind; gelöscht wird nichts. Für eine Woche in einer Hütte ohne Empfang öffnen Sie PassKeel unterwegs einmal mit Verbindung.

Kann PassKeel beim Öffnen eines synchronisierten Profils den Sync-Server nicht erreichen, sagt es das und bietet **Open offline** an. Tun Sie das nur, wenn kein anderer Computer das Profil verwendet, sonst haben Sie später zwei Versionen zur Auswahl.

## Schützen Sie den Laptop selbst

Ein Laptop geht unterwegs leichter verloren. Zehn Minuten vor der Reise:

- **Sperren Sie die wichtigen Profile** mit Ihrer PIN: Bank, Zahlungen, Kundenkonten. Bei einem mit PIN gesperrten Profil sind Cookies und gespeicherte Anmeldungen verschlüsselt. Siehe [Mit PIN gesperrte und ausgeblendete Profile](/de/docs/profiles/protection).
- **Schalten Sie die Anmeldung in zwei Schritten ein** für Ihr PassKeel-Konto und bewahren Sie die Wiederherstellungscodes in Ihrem Passwort-Manager auf, nicht nur auf dem Laptop.
- **Wissen Sie, wo Sie abmelden.** Geht der Laptop verloren, können Sie ihn unter **Account > Computers** auf jedem anderen Computer mit **Sign out** abmelden. Unser Beitrag zu einem [verlorenen oder ersetzten Laptop](/de/blog/lost-or-replaced-laptop) führt durch die erste Stunde.

## Was PassKeel nicht kann

PassKeel ist kein VPN. Es leitet den Verkehr eines Profils über den Proxy, den Sie angeben, schützt aber nicht den übrigen Verkehr Ihres Laptops im öffentlichen WLAN. Es kann nicht versprechen, dass eine Website keine Bestätigung der Anmeldung verlangt: Das entscheiden die Websites, und manche prüfen jeden neuen Standort, so stabil das Gerät auch aussieht. Und es kann keine Warnungen von Konten verhindern, die Sie außerhalb von PassKeel nutzen. Was es kann: verhindern, dass *Ihr Gerät* jeden Tag neu aussieht.

## Erste Schritte

Holen Sie sich PassKeel aus dem Microsoft Store über die [Download-Seite](/de/download), legen Sie ein Profil für Ihre meistgenutzten Konten an und melden Sie sich einmal zu Hause darin an. Reisen Sie mit einem zweiten Laptop, zeigt die [Preisseite](/de/pricing), welche Tarife die Cloud-Synchronisierung enthalten. Wie ein Profil seinem Proxy folgt, lesen Sie in [Ein Profil auf seinen Proxy abstimmen](/de/blog/matching-profile-to-proxy).
