---
title: 'Häufig gestellte Fragen'
nav: 'FAQ'
slug: faq
description: 'Kurze Antworten dazu, was PassKeel ist, zu Fingerprints, Proxys, Mails, Outreach, Sync und Verschlüsselung, Benachrichtigungen, Teams, Automatisierung, Tarifen und Plattformen.'
keywords: 'faq questions mails outreach cold email notifications last used antidetect browser multiple accounts fingerprint proxy sync encryption mac linux price free automation selenium puppeteer adspower multilogin gologin import häufige fragen mehrere konten verschlüsselung preis kostenlos automatisierung importieren kaltakquise benachrichtigungen zuletzt verwendet'
---

## Allgemein

### Was ist PassKeel?

Ein Arbeitsplatz für Menschen und Teams, die viele Konten, Kunden oder Shops betreuen. Er vereint getrennte Browserprofile, die E-Mails all Ihrer Unternehmen ([Mails](/docs/mails)) und Kaltakquise per E-Mail ([Outreach](/docs/outreach)), mit Ende-zu-Ende-verschlüsseltem Sync. Jedes Browserprofil hat eigene Cookies, eigenen Speicher, eigene Erweiterungen, einen eigenen Proxy und eine eigene Geräteidentität (Fingerprint), sodass die Konten, die Sie darin nutzen, getrennt bleiben. Siehe [Erste Schritte](/docs/getting-started).

### Wofür ist es gedacht?

Für die Verwaltung mehrerer Konten, die Sie nutzen dürfen: Agenturen, die Social-Media- und Werbekonten ihrer Kunden betreuen, E-Commerce-Teams mit mehreren Shops, QA-Tests von verschiedenen Standorten und Geräten aus und die Trennung beruflicher und privater Identitäten. Es darf nicht für Betrug, Spam, das Umgehen von Sperren oder Verstöße gegen die Bedingungen von Websites genutzt werden; siehe die [Nutzungsrichtlinie](/aup).

### Welchen Browser nutzt es?

Jedes Profil läuft in der Keel Engine, unserem eigenen Build von Chromium 160. Siehe [Keel Browser](/docs/keel-browser#the-engine-inside-passkeel).

### Auf welchen Systemen läuft es?

Windows 10 und 11, 64 Bit. PassKeel wird aus dem Microsoft Store installiert (oder mit winget; siehe [PassKeel installieren](/docs/getting-started/install)), der es aktuell hält. macOS und Linux sind geplant.

### Ist es kostenlos?

Ja, mit 5 Profilen, dem Anti-Detect-Browser, Proxys, Erweiterungen und Mails, ohne tägliche Startgrenzen. Kostenpflichtige Tarife (Solo 7 $, Pro 19 $, Team 49 $ und Scale 129 $ im Monat, bei jährlicher Abrechnung etwa 30 % weniger) bieten mehr Profile, Mitglieder und verschlüsselten Sync, dazu die lokale API (Solo), Recorder, Zeitpläne und Outreach (Pro); der Bezahlvorgang startet in Kürze. Siehe [Tarife und Grenzen](/docs/account/plans).

### Kann ich mein Konto auf der Website anlegen?

Nein. Sie legen Ihr Konto in der PassKeel-App an; auf der Website gibt es weder Anmeldung noch Registrierung. Sie können zuerst einen Tarif unter [Preise](/pricing) kaufen: Geben Sie beim Bezahlen die E-Mail-Adresse ein, die Sie für PassKeel nutzen (oder nutzen werden). Der Tarif folgt dieser E-Mail-Adresse; gibt es noch kein Konto damit, legen Sie in der App eines mit derselben Adresse an, und der Tarif wird angewendet, sobald Sie sie bestätigen. Siehe [Konto anlegen](/docs/getting-started/account) und [Tarif kaufen](/docs/account/plans#buy-a-plan).

### Was ist Outreach?

Kaltakquise per E-Mail in PassKeel, in Pro, Team und Scale. Sie schreiben eine E-Mail; PassKeel sendet jedem Lead eine persönliche Kopie von Ihrem E-Mail-Konto auf Ihrer eigenen Domain, in ruhigem Tempo zu seinen Arbeitszeiten, und hört bei jedem auf, der antwortet oder sich abmeldet. Antworten kommen zu Outreach zurück. Siehe [Outreach](/docs/outreach).

### Wo sehe ich, was meine Aufmerksamkeit braucht?

In der Benachrichtigungszentrale hinter der Glocke in der oberen Leiste: Sync-Probleme, Browserprofile, die sich nicht geöffnet haben, fehlgeschlagene Zeitpläne, E-Mail-Konten, die eine neue Anmeldung brauchen, Tarif- und Zahlungsänderungen, neue Teammitglieder und Anmeldungen auf einem neuen Computer. Auf einem Computer gelesen, auf allen gelesen. Siehe [Die Benachrichtigungszentrale](/docs/account/notifications).

## Profile und Fingerprints

### Bekommt jedes Profil einen anderen Fingerprint?

Ja. Ein neues Profil erhält ein vollständiges, stimmiges Gerät: Browserversion, Betriebssystem, Bildschirm, Grafikkarte, Schriften, Sprachen, Zeitzone und den Rest, gemeinsam gewählt, damit alles zusammenpasst. Sie können jede Einstellung ändern. Siehe [Fingerprint-Einstellungen](/docs/profiles/fingerprint).

### Kann eine Website erkennen, dass ich PassKeel nutze?

Die Einstellungen werden in der Browser-Engine angewendet, bevor Seiten laden, nicht durch eine Erweiterung oder ein eingeschleustes Skript, und `navigator.webdriver` bleibt auch mit angebundenen Automatisierungswerkzeugen false. Wir versprechen nicht, dass keine Website es je erkennen kann; Websites kombinieren viele Signale, auch Ihr Verhalten und den Ruf Ihrer IP-Adresse. Halten Sie jedes Profil stimmig und nutzen Sie einen geeigneten Proxy.

### Kann ich ein Profil auf einem Computer mit einer anderen Grafikkarte öffnen?

Ja. Ein Profil behält auf jedem Computer die Grafikkarte, die es angibt. Siehe [Ein Profil auf anderen Computern nutzen](/docs/profiles/other-computers).

### Kann ich Profile aus einer anderen App importieren?

Ja, aus einer Tabelle mit Profilen und Proxys sowie Cookies in gängigen Formaten. Siehe [Profile anlegen](/docs/profiles/create) und [Cookies](/docs/profiles/cookies).

### Warum öffnet ein neues Browserprofil den Fingerprint-Test?

Damit Sie sehen, was Websites sehen (Gerät, Standort, Zeitzone und Sprachen, die das Profil zeigt), bevor Sie sich irgendwo anmelden. Das geschieht nur beim ersten Öffnen eines neuen Profils und nur, wenn Sie ihm keine Startseiten gegeben haben. Siehe [Startseiten](/docs/profiles/start-pages#the-first-open-of-a-new-profile).

## Proxys

### Brauche ich einen Proxy?

Nicht, um PassKeel zu nutzen. Ohne Proxy teilen sich aber alle Profile die IP-Adresse Ihres Computers. Um Konten getrennt zu halten, geben Sie jedem Profil einen eigenen Proxy am richtigen Standort. Siehe [Proxys auswählen](/docs/proxies/choosing).

### Welche Proxys funktionieren?

HTTP-, HTTPS- und SOCKS5-Proxys, mit oder ohne Anmeldung. PassKeel verkauft keine Proxys. Siehe [Proxys hinzufügen](/docs/proxies/add).

### Passt PassKeel Zeitzone und Sprache an den Proxy an?

Ja. Zeitzone, Sprachen, Geolocation und WebRTC folgen dem Ausgangsstandort des Proxys, sofern Sie sie nicht von Hand festlegen. Siehe [Standort aus dem Proxy](/docs/proxies/location).

## Sync und Sicherheit

### Ist der Sync verschlüsselt?

Ja: Jedes Profil wird vor dem Upload auf Ihrem Computer verschlüsselt (AES-256-GCM). PassKeel bewahrt außerdem eine versiegelte Wiederherstellungskopie Ihres Kontoschlüssels auf, damit Sie ein vergessenes Passwort zurücksetzen können, ohne Profile zu verlieren. Das bedeutet, dass wir synchronisierte Profile technisch entschlüsseln könnten. Profile mit **Only on this computer** („Nur auf diesem Computer“) verlassen ihn nie. Siehe [So wird verschlüsselt](/docs/sync/how-it-works#how-its-encrypted).

### Kann ich dasselbe Profil gleichzeitig auf zwei Computern nutzen?

Nein: Ein synchronisiertes Profil ist immer nur auf einem Computer geöffnet, und PassKeel übergibt es. Siehe [Übergabe](/docs/sync/hand-over).

### Wo werden meine Daten gespeichert?

In der EU (Deutschland). Siehe die [Datenschutzerklärung](/privacy).

### Was, wenn ich mein Passwort vergesse?

Setzen Sie es per E-Mail zurück; Ihre synchronisierten Profile bleiben erhalten. Siehe [Vergessenes Passwort zurücksetzen](/docs/account/security#reset-a-forgotten-password).

## Teams

### Wie funktionieren Teams?

Ein Team-Workspace hat eigene Profile und Mitglieder mit Rollen (owner, admin, manager, member, viewer). Teilen Sie Profile mit Rechten oder übertragen Sie sie. Siehe [Workspaces und Rollen](/docs/teams/workspaces).

### Kann jemand, mit dem ich ein Profil teile, dessen Cookies kopieren?

Mit etwas Aufwand ja: Beim Öffnen hat die Person die Daten des Profils auf ihrem Computer. Teilen Sie nur mit Personen, denen Sie vertrauen. Siehe [Rechte](/docs/teams/sharing#permissions).

## Automatisierung

### Kann ich Profile automatisieren?

Ja, auf drei Wegen: mit dem No-Code-[Recorder](/docs/automation), dem [Fenster-Synchronizer](/docs/automation/synchronizer) und der [lokalen API](/docs/local-api) mit Puppeteer, Playwright oder Selenium.

### Sind die SDKs auf npm und PyPI?

Noch nicht. Wie Sie sie installieren, lesen Sie unter [SDKs](/docs/sdks).

### Löst PassKeel CAPTCHAs?

Nein.

## Hilfe

### Etwas funktioniert nicht. Was soll ich Ihnen senden?

Ein [Support-Paket](/docs/troubleshooting/support-bundle). Beginnen Sie mit der [Fehlerbehebung](/docs/troubleshooting).
