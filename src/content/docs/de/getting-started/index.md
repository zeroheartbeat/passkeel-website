---
title: 'Schnellstart'
slug: getting-started
description: 'Vom Download bis zum ersten geöffneten Profil in etwa zehn Minuten. Installieren Sie PassKeel, legen Sie Ihr Konto an, fügen Sie einen Proxy hinzu und öffnen Sie ein Profil.'
keywords: 'quick start install sign up first profile proxy setup begin tutorial schnellstart installieren registrieren erstes profil proxy einrichten anleitung erste schritte'
---

PassKeel betreibt unter Windows viele getrennte Browserprofile nebeneinander. Jedes Profil hat eigene Cookies, eigenen Speicher, eigene Erweiterungen, einen eigenen Proxy und eine stimmige Geräteidentität (seinen *Fingerprint*). Es öffnet sich in einem eigenen Fenster von Keel, unserem Chromium-basierten Browser. Neben Ihren Browserprofilen liest [Mails](/docs/mails) die E-Mails all Ihrer Unternehmen, jedes Konto über sein eigenes Netzwerk, und [Outreach](/docs/outreach) (ab Pro) schreibt Ihren Leads von Ihrer eigenen Domain.

Diese Seite ist die Kurzfassung. Jeder Schritt verweist auf eine Seite mit den Details.

## Bevor Sie beginnen

- Ein Computer mit **Windows 10 oder 11, 64 Bit**.
- Eine E-Mail-Adresse, die Sie gleich abrufen können: Sie bestätigen Ihr Konto per E-Mail.
- Optional: ein oder mehrere **Proxys** (HTTP, HTTPS oder SOCKS5) von einem Anbieter Ihrer Wahl. PassKeel verkauft keine Proxys. Ein Profil funktioniert auch ohne Proxy, nutzt dann aber Ihre eigene Internetverbindung und IP-Adresse.

## 1. PassKeel installieren

Laden Sie PassKeel aus dem Microsoft Store: Nutzen Sie das Abzeichen **Download from the Microsoft Store** auf der [Download-Seite](/download), oder führen Sie `winget install --id 9NVJFL3XC41F --source msstore` aus. PassKeel wird nur für Ihren Windows-Benutzer installiert, fragt daher nicht nach Administratorrechten, und der Browser ist gleich dabei. Der Store hält PassKeel aktuell.

Details: [PassKeel installieren](/docs/getting-started/install).

## 2. Konto anlegen

PassKeel öffnet sich mit der Anmeldeseite. Wählen Sie **Create a free account** (Kostenloses Konto anlegen), geben Sie Ihre E-Mail-Adresse und ein Passwort ein, setzen Sie das Häkchen bei **I agree to the Usage policy** (Ich stimme der Nutzungsrichtlinie zu) und wählen Sie **Create account**. Öffnen Sie den Bestätigungslink, den wir Ihnen per E-Mail senden; die App meldet Sie dann von selbst an. Sie haben zuerst einen Tarif unter [Preise](/pricing) gekauft? Legen Sie das Konto mit derselben E-Mail-Adresse an, die Sie beim Bezahlen angegeben haben; der Tarif wird angewendet, sobald Sie die Adresse bestätigen.

Jeder Benutzer hat ein Konto, auch im Tarif Free. Free umfasst 5 Profile mit dem Anti-Detect-Browser, Proxys, Erweiterungen und Mails und braucht keine Karte.

Details: [Konto anlegen und anmelden](/docs/getting-started/account).

## 3. Proxys hinzufügen <span id="3-add-proxies"></span>

Dieser Schritt ist optional, aber jedes Konto sollte seine eigene IP-Adresse haben. Öffnen Sie **Proxies**, wählen Sie **Add proxy** (Proxy hinzufügen) und dann **One proxy…** (Ein Proxy…). Fügen Sie den Proxy in einer beliebigen gängigen Form ein, zum Beispiel:

```
203.0.113.7:1080:user:pass
socks5://user:pass@203.0.113.7:1080
```

Die Felder füllen sich von selbst. Geben Sie dem Proxy einen Namen, den Sie wiedererkennen, lassen Sie **Check it after adding** (Nach dem Hinzufügen prüfen) angehakt und wählen Sie **Add proxy**. Die Prüfung zeigt, ob der Proxy funktioniert, und nennt seine IP-Adresse, seinen Standort, sein Netz und seine Geschwindigkeit.

Details: [Proxys hinzufügen und verwalten](/docs/proxies/add).

## 4. Profil anlegen und öffnen

Gehen Sie zurück zu **Browser profiles** und wählen Sie **New browser profile** (Neues Browserprofil) oder drücken Sie <kbd>N</kbd>. Nur der Name ist Pflicht. Wählen Sie den Proxy, den Sie gerade hinzugefügt haben, und dann **Create and open** (Anlegen und öffnen) oder drücken Sie <kbd>Enter</kbd>.

PassKeel erzeugt für das Profil einen vollständigen, stimmigen Fingerprint und stellt Zeitzone, Sprache und Standort passend zum Standort des Proxys ein. Das Profil öffnet sich in einem eigenen Fenster, das den Namen des Profils trägt.

Details: [Ihr erstes Profil](/docs/getting-started/first-profile).

## 5. Arbeiten, dann schließen

Nutzen Sie das Fenster wie jedes Chrome-Fenster: Melden Sie sich bei Ihren Websites an, installieren Sie Erweiterungen, öffnen Sie Tabs. Wenn Sie fertig sind, schließen Sie das Fenster oder wählen Sie in der Liste **Close** (Schließen). Beim nächsten Mal macht das Profil dort weiter, wo Sie aufgehört haben, mit seinen Tabs.

Solange Sie angemeldet sind, wird das Profil verschlüsselt und hochgeladen, damit es auch auf Ihren anderen Computern verfügbar ist. Siehe [So funktioniert der Cloud-Sync](/docs/sync/how-it-works).

## Wie es weitergeht

- Lernen Sie die [Profilliste](/docs/getting-started/profile-list) und ihre [Tastenkürzel](/docs/getting-started/keyboard-shortcuts) kennen.
- Legen Sie viele Profile auf einmal aus einer [Vorlage oder einem Import](/docs/profiles/create) an.
- Verstehen Sie jede [Fingerprint-Einstellung](/docs/profiles/fingerprint) und wie ein Profil [zu seinem Proxy passt](/docs/proxies/location).
- Teilen Sie Profile mit Ihrem Team: [Workspaces und Rollen](/docs/teams/workspaces).
- Automatisieren Sie: die [lokale API](/docs/local-api) und [Puppeteer, Playwright und Selenium](/docs/automation/connect).

<div class="pk-note pk-info">

PassKeel hält Profile getrennt und lässt jedes wie einen gewöhnlichen, stimmigen Computer aussehen. Es macht niemanden „unerkennbar“, und Websites legen ihre eigenen Regeln für mehrere Konten fest. Nutzen Sie PassKeel für legitime Arbeit, im Rahmen der Bedingungen jeder Website und unserer [Nutzungsrichtlinie](/aup).

</div>
