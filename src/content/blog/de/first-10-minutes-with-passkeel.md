---
title: 'Ihre ersten 10 Minuten mit PassKeel: Installation aus dem Store, erstes Profil, erster Proxy'
description: 'Neu bei PassKeel? Eine ruhige Anleitung vom Microsoft Store bis zum ersten geöffneten Profil, mit Proxy, und worauf Sie unterwegs achten sollten.'
date: 2026-12-24
tags: ['proxies', 'guides']
---

Sie haben gehört, dass PassKeel Konten in getrennten Browserprofilen auseinanderhält, und möchten es auf Ihrem eigenen Computer ausprobieren. Dieser Beitrag ist für Privatpersonen, die bei null anfangen: kein Konto, keine Proxys und noch keine Ahnung, welche Schaltflächen wichtig sind. In etwa zehn Minuten haben Sie PassKeel installiert, ein Konto angelegt, einen Proxy in Ihrer Bibliothek und ein erstes Profil in einem eigenen Fenster geöffnet.

Sie brauchen drei Dinge: einen Computer mit Windows 10 (Version 2004 oder neuer) oder Windows 11, 64 Bit; eine E-Mail-Adresse, die Sie jetzt gleich lesen können; und, wenn Sie möchten, einen Proxy von einem Anbieter Ihrer Wahl. Der Proxy ist optional. PassKeel verkauft keine Proxys, und ein Profil funktioniert auch ohne.

## Minute 1-2: Installation aus dem Microsoft Store

Öffnen Sie die [Download-Seite](/de/download) und wählen Sie das Abzeichen **Download from the Microsoft Store**, dann im Store **Get** (bzw. **Install**). Sie können PassKeel auch in der Store-App suchen. Wenn Sie lieber ein Terminal verwenden, geht es so:

```powershell
winget install --id 9NVJFL3XC41F --source msstore
```

Ein paar Dinge, die später Fragen ersparen:

- **Keine Administratorrechte.** PassKeel wird nur für Ihren Windows-Benutzer installiert.
- **Eine Installation enthält alles.** App, Hintergrunddienst und der Keel-Browser kommen zusammen. Sie installieren weder Chrome noch eine Laufzeitumgebung oder sonst etwas.
- **Updates laufen automatisch.** Der Store hält PassKeel im Hintergrund aktuell.

Öffnen Sie **PassKeel** über das Startmenü. Beim ersten Mal bereitet es im Hintergrund seinen Browser vor. Sehen Sie "Getting the browser ready… You can create profiles in a moment.", warten Sie ein paar Sekunden.

## Minute 2-4: Konto anlegen

Jede Person, die PassKeel nutzt, hat ein Konto, auch im Free-Plan. Sie legen es in der App an; auf der Website gibt es keine Registrierung.

1. Wählen Sie auf der Anmeldeseite unter "New to PassKeel?" die Option **Create a free account**.
2. Geben Sie **E-mail** und **Password** ein. Eine Anzeige zeigt die Stärke, Sie brauchen mindestens **Good**. Mehrere zusammenhanglose Wörter oder ein Passwort aus Ihrem Passwort-Manager erreichen das leicht.
3. Setzen Sie das Häkchen bei **I agree to the Usage policy** (**Read** zeigt die Richtlinie direkt an) und wählen Sie **Create account**.

Sie sehen **Check your inbox**. Öffnen Sie die E-Mail von PassKeel, wählen Sie den Link und dann **Confirm my e-mail address**. Lassen Sie das PassKeel-Fenster offen: Es bemerkt die Bestätigung innerhalb weniger Sekunden, zeigt "E-mail confirmed. Signing you in…" und meldet Sie selbst an.

Kommt nichts an, sehen Sie im Spam-Ordner nach und nutzen Sie dann **Resend e-mail**. Lesen Sie Ihre E-Mails auf dem Telefon, können Sie den Link über **Link won't open on this computer?** in die App einfügen.

Der Free-Plan braucht keine Karte. Er umfasst 5 Browserprofile, mit dem Anti-Detect-Browser, Proxys, Erweiterungen und Mails. Für einen ersten Eindruck reicht das gut.

<div class="pk-note pk-tip">

Wo Sie schon im Kontobereich sind: Die Zwei-Schritt-Anmeldung lohnt sich gleich jetzt. Öffnen Sie **Account**, suchen Sie **Two-step sign-in** unter **Security**, wählen Sie **Set up** und scannen Sie den QR-Code mit Ihrer Authenticator-App. Bewahren Sie die 10 Wiederherstellungscodes auf, die angezeigt werden; sie erscheinen nur einmal.

</div>

## Minute 4-6: den ersten Proxy hinzufügen

Ein Proxy gibt einem Profil eine eigene IP-Adresse. Die Websites, die Sie in diesem Profil besuchen, sehen dann die Adresse des Proxys statt Ihres Heimanschlusses. Wenn Sie zum Beispiel nur private Konten und Hobby-Konten in Ihrem eigenen Netz trennen möchten, können Sie diesen Schritt überspringen und später nachholen.

So fügen Sie einen hinzu:

1. Öffnen Sie **Proxies** (<kbd>Ctrl</kbd>+<kbd>2</kbd>) und wählen Sie **Add proxy**, dann **One proxy…**.
2. Fügen Sie den Proxy in **Paste a proxy (optional)** ein. Die meisten gängigen Formen funktionieren, zum Beispiel `203.0.113.7:1080:user:pass` oder `socks5://user:pass@203.0.113.7:1080`. Die Felder darunter füllen sich von selbst.
3. Geben Sie ihm einen **Name (optional)**, den Sie wiedererkennen, etwa `Heimatland` oder `London`.
4. Lassen Sie **Check it after adding** angehakt und wählen Sie **Add proxy**.

Die Prüfung verbindet sich über den Proxy und zeigt **IP address**, **Location**, **Network** und **Speed**. Der Standort stammt aus einer Datenbank auf Ihrem Computer; beim Nachschlagen wird also nichts verschickt. Lädt die Datenbank noch, erscheint der Standort eine Weile als Unknown.

Schlägt die Prüfung fehl, nennt sie den Grund in einfachen Worten, etwa "wrong password", "can't connect" oder "wrong type". Die meisten Probleme beim ersten Mal sind ein vertipptes Passwort oder der falsche Typ (HTTP statt SOCKS5). PassKeel unterstützt HTTP, HTTPS und SOCKS5.

Unsicher, welche Art Proxy Sie kaufen sollen? [Proxys auswählen](/de/docs/proxies/choosing) vergleicht Rechenzentrums-, Residential-, ISP- und Mobil-Proxys, ohne einen Anbieter zu empfehlen. Für Konten, bei denen Sie sich täglich anmelden, eignet sich meist eine stabile Adresse (oder eine Sticky-Sitzung) am besten.

## Minute 6-8: das erste Profil anlegen

Gehen Sie zurück zu **Browser profiles** (<kbd>Ctrl</kbd>+<kbd>1</kbd>) und wählen Sie **New browser profile** oder drücken Sie <kbd>N</kbd>. Nur der Name ist Pflicht.

- **Name**: etwas, das Sie später suchen können, etwa `Privat einkaufen` oder `Hobby-Forum`.
- **Device**: **Windows** oder **macOS**, das System, das Websites sehen. Voreingestellt ist das System Ihres Computers, und es lässt sich später nicht ändern. Auf einem Windows-PC lassen Sie es für das stimmigste Ergebnis auf Windows.
- **Proxy**: Wählen Sie den eben hinzugefügten. Der Dialog erinnert daran: "Time zone, language and location follow the proxy." Haben Sie den Proxy-Schritt übersprungen, lassen Sie das Feld leer; das Profil nutzt dann Ihre eigene Verbindung. Sie können auch direkt hier **Paste a new proxy** wählen.
- **Group** und **Tags** sind optional. Lassen Sie sie vorerst weg.

Wählen Sie **Create and open** oder drücken Sie <kbd>Enter</kbd>.

Sie haben keinen Fingerprint eingerichtet, und das müssen Sie auch nicht. PassKeel erzeugt für jedes neue Profil einen stimmigen Satz Einstellungen, der wie ein echter Computer aussieht: eine Browser-Kennung, die zu seiner Keel-Version passt, Größe und Skalierung Ihres Bildschirms, eine Grafikkarte derselben Familie wie Ihre, Schriften, die die angegebene Windows-Version mitbringt, sowie Zeitzone, Sprachen und Standort vom Proxy. Was ein Fingerprint überhaupt ist, erklärt [Was ein Browser-Fingerprint ist, einfach erklärt](/de/blog/browser-fingerprint-in-plain-words).

## Minute 8-10: darin arbeiten, dann schließen

Bevor sich das Fenster öffnet, prüft PassKeel den Proxy, wenn er in den letzten fünf Minuten nicht geprüft wurde. Funktioniert der Proxy nicht, **öffnet sich das Profil nicht**, damit Ihre echte IP-Adresse nicht versehentlich sichtbar wird. Die Zeile zeigt dann ein rotes Abzeichen **Didn't open**; ein Klick darauf nennt Grund und Lösung.

Öffnet sich das Fenster, zeigt sein Titel den Profilnamen in Klammern. Es ist ein gewöhnliches Chromium-Fenster: Melden Sie sich bei Ihren Websites an, öffnen Sie Tabs, fügen Sie Erweiterungen aus dem Chrome Web Store hinzu. Alles bleibt in diesem Profil. Legen Sie ein zweites Profil an und melden Sie sich dort bei einem anderen Konto an, sehen die beiden nie die Cookies des anderen.

Wenn Sie fertig sind, schließen Sie das Fenster oder wählen Sie **Close** in der Zeile. PassKeel speichert das Profil, und beim nächsten Mal machen Sie dort weiter, wo Sie aufgehört haben, mit denselben Tabs.

## Was PassKeel nicht tut

Die Grenzen kennt man besser vom ersten Tag an:

- **Es ist kein VPN.** Ihre anderen Apps und Ihr normaler Browser nutzen weiter Ihre eigene Verbindung. Nur Profile mit Proxy nutzen diesen Proxy.
- **Es macht Sie nicht anonym.** Ein stimmiger Fingerprint und eine eigene IP halten Profile auseinander, aber sobald Sie sich bei einem Konto anmelden, weiß die Website, dass Sie es sind.
- **Es ändert nicht die Regeln einer Website.** Begrenzt eine Website, wie viele Konten eine Person haben darf, halten Sie sich an diese Regeln. PassKeel ist für Konten, die Ihnen zustehen.

## Wie es weitergeht

Ein paar nächste Schritte, sobald sich das erste Profil normal anfühlt:

- Nutzen Sie mehr als einen Computer, verschlüsselt ein Plan mit Synchronisierung (ab Solo) jedes Profil und stellt es auf Ihren anderen Computern bereit. Im Free-Plan bleiben die Profile auf diesem Computer.
- Beruf und Privates zu trennen ist der häufigste erste Einsatz: siehe [Beruflich und privat auf einem Laptop, ohne dass sich beides vermischt](/de/blog/work-and-personal-on-one-laptop).
- Stimmen Zeitzone oder Sprache nicht, erklärt [Profil und Proxy aufeinander abstimmen](/de/blog/matching-profile-to-proxy) die **Location warning** und **Match the proxy**.
- Die vollständige Schritt-für-Schritt-Fassung dieses Beitrags finden Sie im [Schnellstart](/de/docs/getting-started).

## Erste Schritte

Holen Sie sich PassKeel über die [Download-Seite](/de/download) aus dem Microsoft Store, legen Sie in der App Ihr kostenloses Konto an und öffnen Sie Ihr erstes Profil. In zehn Minuten haben Sie Ihren ersten getrennten Browser.
