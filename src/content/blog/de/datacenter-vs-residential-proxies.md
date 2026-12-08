---
title: 'Datacenter- oder Residential-Proxys? So sehen Websites Ihre IP-Adresse'
description: 'Proxy-Typen sachlich erklärt: wie Websites und Bot-Schutz IP-Adressen bewerten und wie Sie den passenden Proxy für legitime Arbeit mit mehreren Konten wählen.'
date: 2026-12-01
tags: ['Proxys', 'Hintergrund']
---

Fragen Sie jemanden, der mehrere Konten verwaltet, welchen Proxy man kaufen sollte, und Sie bekommen selbstbewusste, widersprüchliche Antworten. „Datacenter-Proxys sind nutzlos.“ „Nur Residential funktioniert.“ „Mobil ist unerkennbar.“ Das meiste davon ist bestenfalls halb wahr. Dieser Beitrag zeigt, was eine Website aus einer IP-Adresse tatsächlich ablesen kann, wie sich die gängigen Proxy-Typen unterscheiden und wie Sie einen für legitime Arbeit auswählen.

Vorab eine Anmerkung zum Rahmen: PassKeel verkauft keine Proxys, und nichts hier ist eine Anleitung, um die Regeln einer Website zu umgehen. Hat eine Website ein Konto gesperrt oder verbietet sie mehrere Konten, macht ein besserer Proxy das nicht richtig; unsere [Nutzungsrichtlinie](/aup) ist da eindeutig. Es geht darum, jedem Konto, das Sie betreiben dürfen, eine Netzwerkverbindung zu geben, die zu ihm passt.

## Was eine Website aus Ihrer IP-Adresse erfährt

Eine IP-Adresse enthält mehr Informationen, als die meisten erwarten. Eine Website – oder der Bot-Schutzdienst davor – kann nachschlagen:

- **Standort.** Land, Region und oft die Stadt, aus kommerziellen und kostenlosen Geolocation-Datenbanken. Die Genauigkeit schwankt: Das Land stimmt meist, die Stadt oft nicht, besonders bei Mobilfunknetzen.
- **Netzbetreiber.** Jede Adresse gehört zu einem Netz (einem *autonomen System*), das von einer Organisation betrieben wird: einem Breitbandanbieter für Privatkunden, einem Mobilfunkanbieter, einer Universität, einem Cloud- oder Hosting-Unternehmen. Öffentliche Register machen das leicht nachprüfbar.
- **Netztyp.** Anhand des Betreibers erkennt eine Website, ob eine Adresse zu einem Privatanschluss gehört oder in einem Rechenzentrum liegt. Manche Anbieter veröffentlichen Listen ihrer Cloud-Adressbereiche, was das noch einfacher macht.
- **Reputation.** Bot-Schutzdienste sehen Verkehr von vielen Websites. Eine Adresse, die kürzlich anderswo Spam, fehlgeschlagene Anmeldungen oder Scraping-Verkehr verursacht hat, kann diese Vorgeschichte mitbringen.
- **Mehrfachnutzung.** Wie viele Konten oder Sitzungen eine Website von derselben Adresse gesehen hat und wie kürzlich.

Keiner dieser Punkte entscheidet für sich allein. Websites gewichten sie zusammen mit allem anderen, was sie sehen: dem Fingerprint des Browsers, Cookies, Verhalten, der Vorgeschichte des Kontos. Aber sie erklären, warum dasselbe Browserprofil über einen Proxy willkommen ist und über einen anderen geprüft wird.

## Die gängigen Proxy-Typen

**Datacenter-Proxys** laufen auf Servern in Rechenzentren. Sie sind schnell, stabil und günstig, und viele Adressen können sich einen Server teilen. Ihr Netzbetreiber ist ein Hosting-Unternehmen, was leicht zu erkennen ist. Viel legitimer Verkehr kommt aus Rechenzentren (Firmen-VPNs, Cloud-Apps, Monitoring), daher ist eine Rechenzentrumsadresse nicht automatisch verdächtig. Websites für Privatkunden wissen aber, dass ihre gewöhnlichen Nutzer selten von dort aus surfen. Rechnen Sie mit mehr Prüfungen auf Registrierungs-, Anmelde- und Zahlungsseiten.

**ISP-Proxys (statische Residential-Proxys)** sind Adressen, die auf Internetanbieter für Privatkunden registriert sind, aber auf Servern gehostet werden. Bei einer Registerabfrage wirken sie wie Privatanschlüsse, und sie verhalten sich wie Datacenter-Proxys: schnell, stabil und jedes Mal dieselbe Adresse. Diese Stabilität passt zu langlebigen Konten.

**Residential-Proxys** leiten Ihren Verkehr über echte Heimanschlüsse, meist von Menschen, die eine App installiert haben, die ihre Bandbreite teilt. Ihre Adressen sehen aus wie gewöhnliche Haushalte, weil sie es sind. Sie sind langsamer und weniger stabil, und die Pools wechseln oft. Fragen Sie den Anbieter, woher die Bandbreite stammt und ob die Menschen, die sie bereitstellen, zugestimmt haben; seriöse Anbieter geben darüber Auskunft.

**Mobile Proxys** nutzen die Netze von Mobilfunkanbietern. Diese setzen viele Kunden hinter eine kleine Zahl gemeinsamer Adressen (Carrier-Grade NAT). Websites sind es also gewohnt, viele verschiedene Menschen auf einer Mobilfunkadresse zu sehen, und behandeln sie meist vorsichtig. Mobile Proxys sind zugleich die teuersten und beim Standort am wenigsten vorhersehbar.

## Sticky oder rotierend

Unabhängig vom Typ kann ein Proxy **statisch** sein (jedes Mal dieselbe Adresse), **sticky** (dieselbe Adresse für eine Sitzung von Minuten oder Stunden) oder **rotierend** (eine neue Adresse bei jeder Anfrage oder Verbindung).

Rotation passt zu Aufgaben, bei denen jede Anfrage unabhängig ist, etwa das Prüfen öffentlicher Preise. Für angemeldete Konten eignet sie sich schlecht. Das Konto eines echten Menschen taucht nicht alle paar Minuten aus einer neuen Stadt auf, und ein Sitzungs-Cookie, das zwischen Netzen springt, ist genau das, worauf Anmeldeschutz achtet. Für Konten sind statische oder Sticky-Proxys mit langen Sitzungen besser – und jedes Konto bleibt bei seinem Proxy.

## Zum Rest des Profils passend

Eine IP-Adresse ist nur die Hälfte dessen, wo ein Profil zu sein scheint; Zeitzone, Sprachen und Position des Browsers sind die andere. Eine deutsche Residential-Adresse mit einem Browser in US-Pazifikzeit ist weniger stimmig als eine Rechenzentrumsadresse, bei der alles andere passt. PassKeel prüft den Ausgangsstandort jedes Proxys und stellt Zeitzone, Sprachen, Geoposition und WebRTC des Profils passend ein. Mehr dazu in [Profil und Proxy aufeinander abstimmen](/blog/matching-profile-to-proxy).

PassKeel sorgt außerdem dafür, dass ein Profil nie an seinem Proxy vorbei Daten preisgibt: Ist ein Proxy gesetzt, gibt es keinen Rückfall auf eine direkte Verbindung, Hostnamen werden über den Proxy aufgelöst, und UDP-Verkehr, der sich nicht über den Proxy leiten lässt, wird blockiert.

## Die Wahl in der Praxis

Den einen besten Typ gibt es nicht. Ein vernünftiger Ansatz:

- **Angemeldete Konten, die Sie über Monate behalten** (Shops, Social-Media- und Werbekonten, die Sie für Kunden verwalten): pro Konto ein statischer ISP-Proxy oder ein Residential-Proxy mit langen Sitzungen, im Land, in das das Konto gehört.
- **QA und Prüfen, wie eine Website aus einer Region aussieht**: Datacenter-Proxys reichen oft und sind viel günstiger. Behandelt eine Website sie anders, ist das für Ihren Test ohnehin wissenswert.
- **Öffentliche Datenerfassung ohne Anmeldung, die die Website erlaubt**: Datacenter- oder rotierende Proxys, in maßvollem Tempo, unter Beachtung der Bedingungen der Website und ihrer `robots.txt`.
- **Mobile-First-Dienste**: Ein mobiler Proxy ist hier vielleicht am natürlichsten – zu einem entsprechenden Preis.

Was Sie auch wählen:

1. **Ein Konto, eine Adresse.** Mehrere Konten hinter einer Adresse wirken verbunden, egal wie unterschiedlich ihre Profile sind.
2. **Prüfen, bevor Sie zuweisen.** Fügen Sie den Proxy in PassKeel hinzu und sehen Sie sich Ausgangsland, Stadt und Netzbetreiber an. Das Etikett Ihres Anbieters verrät nicht immer, wo der Proxy tatsächlich herauskommt.
3. **Auf Geschwindigkeit und Ausfälle achten.** Ein Proxy, der oft langsam ist oder Verbindungen abbricht, lässt ein Profil unzuverlässig wirken und kostet Sie Zeit. PassKeel zeigt die Antwortzeit jedes Proxys und warum eine Prüfung fehlgeschlagen ist.
4. **Bei Anbietern kaufen, die Adressen ethisch beschaffen** und Ihnen sagen können, wie.

## Was ein Proxy nicht reparieren kann

Ein guter Proxy entfernt eine Art von Verbindung zwischen Konten. Er ändert nicht, wie die Konten genutzt werden. Viele Konten, die im selben Moment dasselbe tun, Konten mit gemeinsamen Zahlungs- oder Kontaktdaten oder Verhalten, das gegen die Regeln einer Website verstößt, fallen auf, egal aus welchem Netz sie kommen – und das sollen sie auch.

Die Aufgabe von PassKeel ist es, getrennte Konten wirklich getrennt zu halten: mit eigenem Gerät, eigenem Speicher und eigenem Netzwerk, stimmig. Wie Sie sie nutzen, liegt bei Ihnen – innerhalb der Regeln jeder Website und [unserer eigenen](/aup).

Die praktische Seite steht in der Dokumentation: [Proxys hinzufügen](/docs/proxies/add), [einen Proxy auswählen](/docs/proxies/choosing) und [Proxy-Probleme](/docs/proxies/troubleshooting).
