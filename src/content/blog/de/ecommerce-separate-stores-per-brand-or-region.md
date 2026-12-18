---
title: 'E-Commerce mit mehreren Marken oder Regionen: die Anmeldungen jedes Shops getrennt halten'
description: 'Wie ein Unternehmen mit mehreren Marken oder regionalen Shops Admin-Bereiche, Mitarbeiter-Logins und Shop-Prüfungen trennt und die Regeln jedes Marktplatzes einhält.'
date: 2026-12-17
tags: ['teams', 'sharing', 'guides']
---

Viele Onlinehändler betreiben nicht nur einen Shop. Ein Unternehmen verkauft vielleicht zwei Marken aus zwei Shopify-Shops, betreibt eine WooCommerce-Seite für Deutschland und eine für Frankreich und verkauft zusätzlich auf ein oder zwei Marktplätzen. Jeder davon hat seinen eigenen Admin-Bereich, eigene Logins für Mitarbeiter und Agenturen, eigene Apps und Zahlungseinstellungen.

Dieser Beitrag richtet sich an Gründer, E-Commerce-Verantwortliche und die Agenturen, die ihnen helfen. Er zeigt, wie Sie jeder Marke oder Region in PassKeel ein eigenes Browserprofil geben, damit Anmeldungen, Cookies und Teamzugriffe dort bleiben, wo sie hingehören. Er sagt auch klar, wo die Grenzen liegen, vor allem bei Marktplätzen.

## Das alltägliche Problem

In einem einzigen Browser vermischt sich alles. Sie sind im Admin-Bereich des britischen Shops angemeldet, und ein Link aus dem Support-Postfach öffnet den Admin-Bereich des deutschen Shops mit dem falschen Konto. Eine App, die zu einer Marke gehört, möchte bei der anderen installiert werden, weil sich der Browser an diesen Shop erinnert. Eine Kollegin prüft den französischen Shop und sieht britische Preise, weil ihr Browser in London ist.

Nichts davon ist dramatisch, aber es kostet Zeit und führt zu Fehlern: ein Rabatt im falschen Shop, eine Theme-Änderung bei der falschen Marke, ein Mitarbeiterkonto, das auf einem gemeinsam genutzten Computer angemeldet bleibt.

## Ein Profil pro Shop

Ein PassKeel-Profil ist ein eigener Browser mit eigenen Cookies, eigenem Verlauf, eigenen gespeicherten Logins und eigenen Einstellungen. Was Sie in einem Profil anmelden, ist in einem anderen nicht sichtbar. Ein Aufbau, der zu den meisten Unternehmen mit mehreren Marken passt:

1. **Ein Profil pro Shop-Admin.** Zum Beispiel „Marke A – UK Admin“, „Marke A – DE Admin“ und „Marke B – Admin“. Melden Sie sich beim Admin-Bereich dieses Shops und bei den zugehörigen Apps und Zahlungs-Dashboards nur in diesem Profil an.
2. **Eine Gruppe pro Marke.** Jede Gruppe hat eine Farbe, und die Farbe färbt auch den Rahmen des Browserfensters. Wenn zwei Marken nebeneinander offen sind, unterscheiden Sie sie auf einen Blick.
3. **Tags für alles Übergreifende,** etwa die Region (`uk`, `de`, `fr`), die Plattform (`shopify`, `woocommerce`) oder die Aufgabe (`admin`, `storefront-check`). Die Filter über der Liste kombinieren Gruppen und Tags.
4. **Startseiten für jedes Profil.** Wählen Sie auf dem Tab **General** unter **When it opens** die Option **Open start pages** und tragen Sie die Admin-Seiten ein, die die jeweilige Person täglich nutzt: Bestellungen, Produkte, Helpdesk. Oder behalten Sie die Voreinstellung **Continue where I left off**, um die Tabs vom Vortag wieder zu öffnen. Siehe [Startseiten und Sitzungen](/de/docs/profiles/start-pages).
5. **Notizen für den Kontext.** Wenn Sie in der Liste auf den Namen eines Profils zeigen, sehen Sie seine Notizen. Dort passt etwa: „Verantwortlich: die Markenleitung. Vor Änderungen an Zahlungseinstellungen fragen.“

Wenn das erste Profil passt, behält **Save as template** seine Gruppe, Tags, Notizen, den Proxy und die Startseiten. Mit **New browser profile ▾ > From template…** ist das nächste Profil dann in Sekunden angelegt.

## Regionale Shops prüfen

Shops ändern sich je nach Standort des Besuchers: Währung, Sprache, Steueranzeige, Versandoptionen, Cookie-Banner und Weiterleitungen in den Shop eines anderen Landes. Um zu sehen, was ein Kunde in einer Region sieht, geben Sie einem Prüfprofil einen Proxy in dieser Region.

Hat ein Profil einen Proxy, setzt PassKeel Zeitzone, Sprachen, Browser-Gebietsschema und Standort anhand des Proxy-Standorts. Ein Profil mit französischem Proxy meldet also Pariser Zeit und Französisch zuerst. Passt etwas nicht, zeigt die Liste ein Warndreieck, und der Editor listet **Location warnings** auf. [Profil und Proxy aufeinander abstimmen](/de/blog/matching-profile-to-proxy) erklärt, warum das wichtig ist und wann Sie einen Wert bewusst behalten.

Ein paar Gewohnheiten machen diese Prüfungen nützlich:

- **Shop-Prüfungen nicht in Admin-Profilen machen.** Ein Prüfprofil, das nie im Admin-Bereich angemeldet ist, sieht den Shop wie ein neuer Besucher.
- **Unveröffentlichte Änderungen im Admin-Bereich des Shops prüfen.** Eine Shop-Prüfung zeigt, was live ist, nicht was im Entwurf steckt.
- **Nur Proxys nutzen, die Sie nutzen dürfen.** PassKeel verkauft keine Proxys. Wählen Sie einen Anbieter, der die Zustimmung der Menschen einholt, über deren Verbindungen er Verkehr leitet.

## Zugriff für Mitarbeiter und Agenturen ohne geteilte Passwörter

Die meisten Shop-Plattformen lassen Sie Mitarbeiter und Partner mit eigenen Logins und Rechten einladen. Nutzen Sie das zuerst. Jede Person sollte ihren eigenen Login für den Shop haben, damit die Protokolle des Shops zeigen, wer was geändert hat.

PassKeel hilft auf der Browserseite. In einem Team-Workspace können Sie die Gruppe einer Marke mit den Personen teilen, die daran arbeiten:

- **Can open** erlaubt, die Profile zu öffnen und darin zu arbeiten.
- **Can edit** erlaubt zusätzlich, Einstellungen, Proxy-Wahl, Tags und Notizen zu ändern.
- **Full access** erlaubt außerdem, Proxy-Passwörter zu sehen, Daten zu exportieren und zu automatisieren.

Eine Gruppenfreigabe umfasst jedes Teamprofil in der Gruppe, auch Profile, die später dazukommen. Den meisten genügt **Can open**. Auch Rollen helfen: Eine Markenleitung kann **Manager** sein, sieht jedes Profil und teilt Profile; eine Assistenz kann **Member** sein und sieht nur, was mit ihr geteilt ist. [Freigaben, Berechtigungen und Übertragungen](/de/docs/teams/sharing) enthält die vollständigen Tabellen.

Eines sollten Sie wissen: Wer ein Profil öffnen kann, kann mit etwas Aufwand seine Cookies kopieren. Teilen Sie nur mit Personen, denen Sie vertrauen, und geben Sie jeder Person ihren eigenen Shop-Login statt eines gemeinsamen Admin-Kontos.

Endet die Arbeit einer Agentur, beenden Sie die Freigabe der Gruppe. Der Schlüssel des Profils wird ersetzt, sodass sie nichts mehr lesen kann, was danach gespeichert wird. Bereits heruntergeladene Kopien lassen sich nicht zurückholen; entfernen Sie den Zugang deshalb auch in der Shop-Plattform selbst. [Wenn ein Mitarbeiter geht](/de/blog/when-an-employee-leaves) beschreibt dieselben Schritte für Mitarbeiter.

## Marktplätze: ihre Kontoregeln einhalten

Marktplätze wie Amazon, eBay und Etsy haben eigene Regeln dazu, wie viele Verkäuferkonten ein Unternehmen haben darf und wann. Diese Regeln unterscheiden sich von Marktplatz zu Marktplatz und können sich ändern. Manche erlauben gar kein zweites Konto; andere erlauben mehrere nur mit einem klaren geschäftlichen Grund, und manche verlangen, dass Sie vorher fragen und eine Genehmigung erhalten.

Die Regel für diesen Beitrag ist deshalb einfach:

- **Lesen und befolgen Sie die Regeln jedes Marktplatzes** zu Verkäuferkonten.
- **Eröffnen Sie ein weiteres Verkäuferkonto nur, wo der Marktplatz es erlaubt,** und nur mit seiner Genehmigung, wo er eine verlangt.
- **Sperrt oder schließt ein Marktplatz ein Konto, nutzen Sie sein Einspruchsverfahren.** Eröffnen Sie kein anderes Konto, um das zu umgehen.

Innerhalb dieser Regeln ist PassKeel genauso nützlich wie bei Ihren eigenen Shops. Haben Sie ein Verkäuferkonto, das der Marktplatz für eine Marke oder Region genehmigt hat, hält ein eigenes Profil dessen Anmeldung von Ihrer übrigen Arbeit getrennt. Viele Marktplätze lassen Sie außerdem Benutzer mit eigenen Logins und Rechten zu einem Verkäuferkonto hinzufügen; nutzen Sie das, statt ein Passwort zu teilen.

PassKeel ist kein Weg um die Grenzen eines Marktplatzes herum, und nichts darin ist dafür gedacht.

## Sensible Profile schützen

Shop-Admins und Auszahlungs-Dashboards verdienen mehr Sorgfalt als eine Shop-Prüfung. Auf dem Tab **Security** eines Profils können Sie **Lock with PIN** einschalten: Cookies und gespeicherte Logins werden verschlüsselt, und das Öffnen verlangt auf jedem Computer Ihre 6-stellige Konto-PIN. **Hide** nimmt ein Profil aus der Liste, bis Sie ausgeblendete Profile anzeigen, und **Close when idle** schließt ein Profil, das niemand benutzt. Siehe [PIN-gesperrte und ausgeblendete Profile](/de/docs/profiles/protection).

Die Anmeldung in zwei Schritten für Ihr PassKeel-Konto und für jedes Shop- und Marktplatzkonto lohnt sich ebenfalls.

## Ehrliche Grenzen

- **PassKeel macht ein verbotenes Konto nicht erlaubt.** Erlauben die Regeln eines Marktplatzes ein Konto nicht, ändert ein eigenes Profil daran nichts.
- **Es ist kein VPN.** Nur der Browser des Profils nutzt dessen Proxy, der Rest Ihres Computers nicht.
- **Ein Proxy ändert nur den Netzwerkstandort.** Er ändert, woher der Besuch zu kommen scheint. Er ändert nicht, wer Sie sind, welche Konten Sie haben oder was die Regeln einer Plattform dazu sagen.
- **Berechtigungen machen nicht rückgängig, was jemand schon gesehen hat.** Freigaben bewahren ehrliche Menschen vor Fehlern; sie schützen nicht vor jemandem, dem Sie nicht hätten vertrauen sollen.
- **Es ersetzt nicht die Mitarbeiterkonten der Shop-Plattform.** Nutzen Sie diese dafür, wer im Shop was darf, und PassKeel, um die Browser getrennt zu halten.

## Erste Schritte

1. Holen Sie sich PassKeel aus dem Microsoft Store: [Download](/de/download).
2. Legen Sie eine Gruppe pro Marke und ein Profil pro Shop-Admin an.
3. Fügen Sie ein Prüfprofil mit einem Proxy in einer Ihrer Regionen hinzu und vergleichen Sie es mit dem, was Sie zu Hause sehen.
4. Braucht eine Kollegin oder Agentur Zugriff, legen Sie ein Team an, laden Sie sie ein und teilen Sie die Gruppe der Marke mit **Can open**.
