---
title: 'Profil und Proxy aufeinander abstimmen'
description: 'Warum Zeitzone, Sprache und Standort zur IP-Adresse passen sollten, wie PassKeel den Ausgangsstandort eines Proxys ermittelt und was bei Abweichungen hilft.'
date: 2026-11-14
tags: ['Proxys', 'Anleitungen']
---

Ein Browserprofil erzählt einer Website zwei Geschichten darüber, wo es sich befindet. Die eine kommt aus dem Netzwerk: die IP-Adresse, von der die Anfrage eintrifft, und was öffentliche Datenbanken über Land und Stadt dieser Adresse sagen. Die andere kommt aus dem Browser: die Zeitzone hinter jeder Uhr und jedem Datum auf der Seite, die Sprachen im Header `Accept-Language`, das Gebietsschema und – wenn Sie es erlauben – die Position aus der Geolocation-API.

Auf einem echten Computer stimmen beide Geschichten fast immer überein. Wer über einen Heimanschluss in Paris surft, hat eine Pariser Zeitzone und vermutlich Französisch an erster Stelle seiner Sprachen. Sagt die IP-Adresse eines Profils Paris und seine Uhr Chicago, fällt der Widerspruch sofort auf – und er ist einer der häufigsten Gründe, warum ein sorgfältig angelegtes Profil trotzdem seltsam wirkt.

Dieser Beitrag erklärt, wie PassKeel die beiden Geschichten im Einklang hält und was Sie tun können, wenn sie nicht zusammenpassen.

## Wo der Proxy wirklich ins Netz geht

Die erste Frage ist leicht gestellt und überraschend leicht falsch beantwortet: Wo hat dieser Proxy tatsächlich seinen Ausgang?

Der Hostname eines Proxys sagt wenig. Ein Gateway eines Anbieters in Amsterdam kann Ihnen einen Ausgang in Frankfurt geben. Ein „US“-Residential-Pool kann in jedem beliebigen Bundesstaat herauskommen, und manche rotieren weiträumig. Deshalb verlässt sich PassKeel nicht auf das Etikett. Wenn Sie einen Proxy hinzufügen oder bearbeiten, **prüft** PassKeel ihn: Es verbindet sich über den Proxy, fragt einen öffentlichen Dienst, von welcher IP-Adresse die Anfrage kam, und schlägt diese Adresse in einer Standortdatenbank nach, um Land, Region, Stadt und Zeitzone zu ermitteln.

Die Standortdatenbank (die kostenlosen City- und Netzwerkdatenbanken von DB-IP, etwa 140 MB, monatlich aktualisiert) wird einmal heruntergeladen und auf Ihrem Computer gespeichert. Die Abfrage selbst schickt die Adressen Ihrer Proxys also an niemanden. Die Seite **Proxies** zeigt für jeden Proxy Ausgangs-IP-Adresse, Standort, Netzbetreiber und Geschwindigkeit sowie den Zeitpunkt der letzten Prüfung; **Check** startet jederzeit eine neue Prüfung, und PassKeel prüft vor dem Öffnen eines Profils erneut, wenn die letzte Prüfung älter als fünf Minuten ist.

## Was sich nach dem Proxy richtet

Sobald der Ausgangsstandort eines Proxys bekannt ist, übernimmt ein Profil, das ihn nutzt, seine Standorteinstellungen von diesem Ort:

- **Zeitzone**: die Zeitzone der Region, sodass `Date`, `Intl` und jede Uhr auf der Seite zur IP-Adresse passen.
- **Sprachen**: die Sprache des Landes an erster Stelle in `Accept-Language` und `navigator.languages`.
- **Browser-Gebietsschema**: die erste Sprache, sofern Chrome sie unterstützt.
- **Geoposition**: ein Punkt im Umkreis von etwa 5 km um die Stadt des Proxys, nur für Websites, denen Sie es erlauben – wie in Chrome.
- **WebRTC**: auf den Proxy beschränkt, damit Videoanruf-Code Ihre eigenen Adressen nicht preisgeben kann.
- **DNS-over-HTTPS**: ein in diesem Land gängiger Anbieter, genutzt über den Proxy.

Das geschieht, wenn Sie ein Profil anlegen, wenn Sie seinen Proxy zuweisen oder ändern und wenn sich die Adresse eines Proxys ändert und die neue Prüfung einen Standort findet. Der Browser liest seine Einstellungen beim Start; eine Änderung wirkt also beim nächsten Öffnen. Werte, die Sie von Hand gesetzt haben, werden nie überschrieben.

Ohne Proxy oder solange kein Standort bekannt ist, nutzt das Profil Zeitzone, Sprachen und Position Ihres eigenen Computers. Auch das ist stimmig: Es ist schlicht Ihr echter Standort.

## Wenn die Geschichten auseinanderlaufen

Manchmal driften die beiden doch auseinander. Der Editor zeigt dann eine **Standortwarnung**, die nennt, was nicht passt – etwa eine Zeitzone aus einem anderen Land als der Proxy. Häufige Ursachen:

- **Ein rotierender Proxy ist umgezogen.** Manche Anbieter ändern das Ausgangsland derselben Adresse von Sitzung zu Sitzung. PassKeel schreibt ein Profil nicht stillschweigend um, nur weil sein Proxy einmal umgezogen ist; es warnt Sie. Wählen Sie **Match the proxy**, um das Profil anzugleichen, oder nehmen Sie einen Proxy, der an seinem Ort bleibt.
- **Sie haben einen Wert von Hand geändert.** Manchmal mit Absicht; siehe unten.
- **Sie haben zu einem Proxy in einem anderen Land gewechselt**, während das Profil von Hand gesetzte Werte hatte.

Manche Setups ändern die IP-Adresse *innerhalb* des Browsers, etwa eine VPN-Erweiterung, die die Proxy-Prüfung nicht sehen kann. Für solche Profile aktivieren Sie auf dem Tab „Proxy“ im Editor **Match time zone, language and location to the IP address**: PassKeel prüft dann die Adresse, die Websites im laufenden Profil sehen, und richtet sich danach.

## Wenn ein Widerspruch richtig ist

Eine perfekte Übereinstimmung ist nicht immer die Wahrheit. Eine Französin, die in Deutschland lebt, hat eine deutsche Zeitzone und Französisch an erster Stelle ihrer Sprachen. Der Laptop eines Reisenden behält im Ausland seine Heimatsprache. Wenn Sie die echte Person hinter einem Konto kennen, richten Sie das Profil nach *ihr* aus, nicht nach einer Tabelle von Durchschnittswerten.

Die Faustregel:

- **Die Zeitzone bleibt bei der IP-Adresse.** Eine Uhr, die dem Netzwerkstandort widerspricht, ist der deutlichste Widerspruch, und echte Menschen haben so etwas selten lange.
- **Die Sprachen richten sich nach der Person.** Sprachlisten sind persönlich: Viele Menschen haben zwei oder drei, in einer Reihenfolge, die etwas über sie aussagt.
- **Bewusste Werte bleiben.** Ist ein Widerspruch gewollt, wählen Sie in der Warnung **Keep**: Der Wert wird als „Kept on purpose“ markiert, und die Warnung verschwindet.

## Ein Konto, ein Ort

Die Abstimmung erfolgt automatisch, die Wahl des Proxys nicht. Ein paar Gewohnheiten machen den Unterschied:

1. **Geben Sie jedem Konto einen eigenen Proxy**, im Land (und idealerweise in der Region), in das das Konto gehört. Zwei Konten hinter einer IP-Adresse wirken verbunden, egal wie unterschiedlich ihre Geräte sind.
2. **Bleiben Sie beim Proxy.** Ein Konto, das alle paar Tage aus einem neuen Land auftaucht, ist ungewöhnlich. Sticky- oder statische Proxys passen besser zu langlebigen Konten als Adressen, die bei jeder Anfrage wechseln.
3. **Wählen Sie die richtige Art von Netzwerk.** Viele Websites behandeln Rechenzentrumsadressen anders als Heim- und Mobilfunkanschlüsse. Über [Datacenter- und Residential-Proxys](/blog/datacenter-vs-residential-proxies) haben wir einen eigenen Beitrag geschrieben.
4. **Prüfen Sie, bevor Sie sich darauf verlassen.** Fügen Sie den Proxy hinzu, lassen Sie PassKeel ihn prüfen und sehen Sie sich den Ausgangsstandort an, bevor Sie ihn zuweisen.

## Proxys, die keine Verbindung herstellen

Besteht ein Proxy die Prüfung nicht, sagt PassKeel Ihnen, warum: Der Host hat nicht geantwortet, der Port hat abgelehnt, die Anmeldung wurde zurückgewiesen, oder der Proxy hat geantwortet, aber es kam kein Verkehr zurück. Beim Öffnen eines Profils, dessen Proxy ausfällt, bietet PassKeel **Edit proxy** oder **Open anyway** an. Ist ein Proxy gesetzt, fällt das Profil nie auf eine direkte Verbindung zurück; Seiten laden dann schlicht nicht, bis der Proxy funktioniert. Das ist Absicht: Ein Profil, das bei einem Proxy-Ausfall stillschweigend Ihre echte IP-Adresse nutzt, würde alles oben Beschriebene zunichtemachen.

## Selbst ausprobieren

Fügen Sie unter **Proxies > Add proxy** einen Proxy hinzu: Fügen Sie ihn in einer beliebigen gängigen Form ein (`host:port:user:pass`, eine URL usw.), und PassKeel füllt die Felder aus. Weisen Sie ihn nach der Prüfung einem Profil zu und öffnen Sie dessen Tab „Fingerprint“: Die Zusammenfassungszeile endet mit „Time zone and language follow the proxy“.

Die Details stehen in der Dokumentation: [Proxys hinzufügen](/docs/proxies/add), [Standort aus dem Proxy](/docs/proxies/location), [einen Proxy auswählen](/docs/proxies/choosing) und [Proxy-Probleme](/docs/proxies/troubleshooting).
