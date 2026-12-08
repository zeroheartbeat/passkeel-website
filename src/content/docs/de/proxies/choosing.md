---
title: 'Proxys auswählen'
slug: proxies/choosing
description: 'Rechenzentrums-, Residential- und Mobil-Proxys sachlich verglichen, feste und rotierende Sitzungen und wie viele Profile sich einen Proxy teilen sollten.'
keywords: 'datacenter residential mobile isp proxy choose which proxy sticky rotating session shared dedicated provider rechenzentrum privatanschluss mobilfunk proxy auswählen welcher proxy feste sitzung rotierend geteilt dediziert anbieter'
---

PassKeel funktioniert mit jedem HTTP-, HTTPS- oder SOCKS5-Proxy. Welche Art Sie brauchen, hängt von den Websites ab, die Sie nutzen, und davon, was diese von ihren Besuchern erwarten. Diese Seite erklärt die Unterschiede sachlich; sie empfiehlt keine Anbieter.

## Die wichtigsten Arten

| Art | Woher die IP-Adressen stammen | Typische Stärken | Typische Nachteile |
|---|---|---|---|
| **Datacenter** (Rechenzentrum) | Hosting-Firmen und Cloud-Anbieter | Schnell, stabil, günstig, monatelang dieselbe IP | Viele Websites wissen, dass diese Adressbereiche zu Rechenzentren gehören, nicht zu Privathaushalten, und behandeln sie misstrauischer oder sperren sie |
| **Residential** (Privatanschluss) | Private Internetanschlüsse, über die Netze der Anbieter | Wirken wie gewöhnliche Heimnutzer; große Auswahl an Ländern und Städten | Langsamer und weniger stabil; Abrechnung pro GB; die IP kann wechseln oder wegfallen |
| **ISP** („statisch residential“) | Adressen, die auf Internetanbieter für Privatkunden registriert sind, aber in Rechenzentren betrieben werden | Wirken wie Privatanschlüsse und bleiben lange stabil | Weniger Standorte; teurer als Datacenter |
| **Mobile** (Mobilfunk) | Netze von Mobilfunkanbietern | Viele echte Nutzer teilen sich jede Adresse, daher sperren Websites sie nur ungern | Am teuersten; IPs wechseln häufig; schwankende Geschwindigkeit |

Die Proxy-Prüfung zeigt das **Network** (Netz, den Betreiber) jedes Proxys. Daran erkennen Sie, welche Art Sie tatsächlich bekommen haben.

## Die passende Art für die Aufgabe

Fragen, die sich lohnen:

- **Erwartet die Website Heimnutzer?** Marktplätze für Endkunden und soziale Netzwerke sehen überwiegend Privat- und Mobilfunkadressen; eine Rechenzentrums-IP ist dort ungewöhnlich. Anzeigenprüfung, Preisbeobachtung öffentlicher Seiten, QA und Tests funktionieren oft problemlos mit Rechenzentrums-IPs.
- **Braucht das Konto eine stabile Adresse?** Konten, bei denen Sie sich täglich anmelden, wirken am natürlichsten von derselben Adresse aus, oder zumindest aus derselben Stadt und demselben Netz. Bevorzugen Sie statische Proxys (ISP oder Datacenter) oder feste Residential-Sitzungen.
- **Brauchen Sie einen bestimmten Standort?** Residential- und Mobilfunknetze decken mehr Länder und Städte ab.
- **Wie viel Datenverkehr?** Residential und Mobile werden meist pro GB abgerechnet; aufwendige Seiten und Videos summieren sich schnell.

## Feste und rotierende Sitzungen

Residential-Anbieter bieten meist zwei Modi:

- **Rotating** (rotierend): eine neue IP für jede Verbindung oder alle paar Minuten. Nützlich zum Sammeln öffentlicher Daten; schlecht für alles, wobei Sie angemeldet sind, denn das Konto scheint zwischen Adressen zu springen.
- **Sticky** (fest): dieselbe IP für eine Sitzung (oft 10 bis 30 Minuten, manchmal länger), meist über eine Sitzungs-ID im Benutzernamen gewählt, zum Beispiel `user-country-de-session-abc123`. PassKeel übernimmt solche Benutzernamen unverändert.

Nutzen Sie für Konten, bei denen Sie angemeldet sind, feste Sitzungen und behalten Sie für dasselbe Profil dieselbe Sitzungs-ID.

<div class="pk-note pk-warning">

Wechselt ein rotierender Proxy mit der Zeit in verschiedene Länder, passen Zeitzone und Sprache des Profils eventuell nicht mehr. PassKeel warnt Sie im Editor; siehe [Standortabgleich](/docs/proxies/location#location-warnings).

</div>

## Wie viele Profile pro Proxy?

PassKeel erlaubt, dass sich mehrere Profile einen Proxy teilen. Bedenken Sie aber, was Websites sehen: mehrere Konten von einer IP-Adresse. Geben Sie Konten, die nicht miteinander verknüpft werden sollen, jeweils einen eigenen Proxy. **Proxy > One each from a list** (Je einer aus einer Liste) in der Leiste für Massenaktionen weist sie in einem Schritt zu.

## Der Proxy ist nur ein Teil des Bildes

Eine IP-Adresse ist ein Signal unter vielen. Ein Profil, dessen Zeitzone, Sprache und Standort zum Proxy passen, dessen Fingerprint stimmig ist und dessen Verhalten wie das eines Menschen wirkt, schneidet besser ab als eines mit teurem Proxy und widersprüchlichen Einstellungen. PassKeel kümmert sich um die Stimmigkeit; der Rest hängt davon ab, wie das Konto genutzt wird.

<div class="pk-note pk-info">

Kein Proxy und keine PassKeel-Einstellung garantiert, dass eine Website Konten nicht verknüpft oder sperrt. Websites legen ihre eigenen Regeln für mehrere Konten fest, und unsere [Nutzungsrichtlinie](/aup) verbietet Betrug, Kontoübernahme, Spam und das Umgehen von Sperren zu diesen Zwecken. Nutzen Sie PassKeel für legitime Arbeit mit mehreren Konten.

</div>
