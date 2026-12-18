---
title: 'Browserprofile, Chrome-Profile und Firefox-Container: was wirklich getrennt ist'
description: 'Chrome-Profile, Firefox-Container und PassKeel-Profile versprechen alle Trennung. Was jedes davon wirklich trennt und was es teilt.'
date: 2026-12-13
tags: ['explainer', 'fingerprints']
---

Wenn Sie schon einmal zwei Google-Konten, Beruf und Privates oder Ihr eigenes Surfen und das eines Familienmitglieds in einem Browser auseinanderhalten wollten, kennen Sie wahrscheinlich mindestens eines davon: **Chrome-Profile**, **Firefox-Container** oder einen Profilmanager wie PassKeel. Alle drei heißen „getrennt“. Sie trennen aber nicht dasselbe.

Dieser Beitrag richtet sich an alle, die zwischen ihnen wählen. Er erklärt in einfachen Worten, was jedes Werkzeug trennt, was es weiterhin teilt und welches zu welcher Aufgabe passt. Oft reicht das kostenlose Werkzeug, das Sie schon haben. Manchmal nicht, und dann hilft es zu wissen, warum.

## Die Ebenen, die ein Browser trennen kann

Stellen Sie sich Ihr Surfen als Ebenen vor, von der sichtbarsten bis zur unauffälligsten:

1. **Anmeldungen und Cookies**: für wen eine Website Sie gerade hält.
2. **Website-Speicher und Cache**: die Daten, die Websites in Ihrem Browser ablegen (Local Storage, IndexedDB, zwischengespeicherte Dateien).
3. **Verlauf, Lesezeichen und gespeicherte Passwörter**: Ihre eigenen Aufzeichnungen.
4. **Erweiterungen und Einstellungen**: die Werkzeuge, die auf jeder besuchten Seite laufen.
5. **Geräteidentität (der Fingerprint)**: was Ihr Browser Websites über den Computer verrät: Browserversion, Betriebssystem, Bildschirm, Grafikkarte, Schriftarten, Sprachen, Zeitzone und mehr.
6. **Netzwerkidentität**: die IP-Adresse, die Websites sehen, und der Ort, auf den sie hinweist.

Jedes der folgenden Werkzeuge trennt einige dieser Ebenen und teilt den Rest. Das ist der ganze Unterschied.

## Chrome-Profile

Ein Chrome-Profil ist ein eigener Ordner in den Chrome-Daten. Jedes Profil hat eigene:

- Cookies und Anmeldungen,
- Website-Speicher und Cache,
- Verlauf, Lesezeichen und gespeicherte Passwörter,
- Erweiterungen und Einstellungen.

Das deckt die Ebenen 1 bis 4 ab und ist für den Alltag eine gute Trennung. Sie können in jedem Profil mit einem anderen Google-Konto angemeldet sein, und eine Erweiterung aus einem Profil läuft nicht in den anderen.

Was Chrome-Profile **teilen**:

- **Die Geräteidentität.** Jedes Profil ist dasselbe Chrome auf demselben Computer und meldet daher dieselbe Browserversion, denselben Bildschirm, dieselbe Grafikkarte, dieselben Schriftarten und dieselbe Zeitzone. Für eine Website sehen zwei Profile wie derselbe Computer aus.
- **Das Netzwerk.** Alle Profile nutzen dieselbe Internetverbindung und dieselbe Proxy-Einstellung, also sehen Websites bei allen dieselbe IP-Adresse.

Chrome-Profile sind also gut für „meine Konten sollen sich nicht vermischen“. Für „diese sollen wie zwei verschiedene Personen oder Geräte aussehen“ sind sie nicht gebaut.

## Firefox-Container

Die Container in Firefox stammen aus Mozillas Add-on **Multi-Account Containers**. Ein Container ist eine farbige Tab-Art innerhalb eines Firefox-Profils. Jeder Container hat eigene:

- Cookies und Anmeldungen,
- Website-Speicher und Cache.

Das sind die Ebenen 1 und 2. Sie können einen „Arbeit“- und einen „Privat“-Tab nebeneinander im selben Fenster haben, jeweils mit einem anderen Konto angemeldet. Um auf derselben Website schnell zwischen zwei Anmeldungen zu wechseln, ist das sehr bequem.

Was Container **teilen**, weil sie alle in einem Firefox-Profil liegen:

- **Verlauf, Lesezeichen und gespeicherte Passwörter.** Ihr Verlauf mischt alle Container.
- **Erweiterungen und Einstellungen.** Jede Erweiterung sieht jeden Container.
- **Die Geräteidentität.** Derselbe Browser, derselbe Computer, derselbe Fingerprint.
- **Das Netzwerk**, standardmäßig. Das Add-on kann einen Container über Mozilla VPN leiten, wenn Sie es abonnieren; sonst nutzt jeder Container dieselbe Verbindung.

Container sind die leichteste der drei Lösungen: ideal, um ein paar Anmeldungen zu trennen, aber sie trennen weniger als ein Chrome-Profil. (Firefox hat auch vollständige Profile unter `about:profiles`, die ungefähr das trennen, was Chrome-Profile trennen.)

## PassKeel-Profile

Ein PassKeel-Profil ist ein eigener Browser. Jedes öffnet sich in einem eigenen Fenster von Keel Engine, unserem Build von Chromium 160, und hat eigene:

- Cookies und Anmeldungen,
- Website-Speicher und Cache,
- Verlauf und gespeicherte Passwörter,
- Erweiterungen,
- **Geräteidentität**: einen vollständigen, stimmigen Fingerprint (Browserversion, Betriebssystem, Bildschirm, Grafikkarte, Schriftarten, Sprachen, Zeitzone und der Rest, zusammen gewählt, damit sie zueinander passen),
- **Proxy**, wenn Sie einen zuweisen, mit Zeitzone, Sprachen, Standort und WebRTC passend zum Standort des Proxys.

Das deckt alle sechs Ebenen ab. Zwei PassKeel-Profile auf einem Laptop sehen für Websites wie zwei verschiedene Computer aus. Die Fingerprint-Einstellungen werden in der Browser-Engine angewendet, bevor die erste Seite lädt, nicht durch eine Erweiterung oder ein eingeschleustes Skript. Alle Optionen finden Sie unter [Fingerprint-Einstellungen](/de/docs/profiles/fingerprint).

PassKeel bietet außerdem, was die beiden anderen nicht haben:

- **Lock with PIN** und **Hide**: Ein Profil auf einem gemeinsam genutzten Computer braucht Ihre PIN zum Öffnen oder erscheint gar nicht in der Liste. Siehe [Profile sperren und ausblenden](/de/blog/lock-and-hide-profiles-on-shared-computers).
- **Synchronisierung zwischen Ihren Computern**, auf Ihrem Computer vor dem Hochladen verschlüsselt, wobei jedes Profil auf jeweils einem Computer geöffnet ist. Ein Profil kann auch **Only on this computer** bleiben.
- **Teilen mit einem Team**, ohne Passwörter weiterzugeben.

## Im direkten Vergleich

| Ebene | Chrome-Profile | Firefox-Container | PassKeel-Profile |
|---|---|---|---|
| Anmeldungen und Cookies | Getrennt | Getrennt | Getrennt |
| Website-Speicher und Cache | Getrennt | Getrennt | Getrennt |
| Verlauf und gespeicherte Passwörter | Getrennt | Geteilt | Getrennt |
| Erweiterungen | Getrennt | Geteilt | Getrennt |
| Geräteidentität (Fingerprint) | Geteilt | Geteilt | Getrennt |
| IP-Adresse / Proxy | Geteilt | Geteilt (VPN-Option) | Pro Profil, wenn Sie einen Proxy zuweisen |

## Was brauchen Sie?

**Sie möchten nur zwei Google-Konten, ohne dass die Kontoauswahl durcheinanderkommt.** Ein Chrome-Profil oder ein Firefox-Container reicht. Nutzen Sie, was Sie schon haben.

**Sie möchten Beruf und Privates vollständig trennen, einschließlich Erweiterungen und Verlauf.** Chrome-Profile oder PassKeel. PassKeel ergänzt eine PIN-Sperre und das Ausblenden, was auf einem Computer hilft, den auch andere nutzen. Unser Beitrag zu [Beruf und Privatem auf einem Laptop](/de/blog/work-and-personal-on-one-laptop) zeigt diese Einrichtung Schritt für Schritt.

**Sie verwalten Konten für verschiedene Kunden oder testen eine Website aus verschiedenen Ländern und mit verschiedenen Geräten.** Hier zählen der geteilte Fingerprint und die geteilte IP der kostenlosen Werkzeuge. Websites sehen einen Computer, der sich bei vielen Konten anmeldet, und bei Kundenarbeit kann das Sicherheitsprüfungen oder Hinweise auf ein „neues Gerät“ auslösen. Geben Sie jedem Konto ein PassKeel-Profil mit eigenem Fingerprint und, wo es sinnvoll ist, einem Proxy am passenden Ort. Siehe [Ein Profil zu seinem Proxy passend machen](/de/blog/matching-profile-to-proxy).

Was Sie auch wählen: Nutzen Sie es für Konten, die Ihnen zustehen. Getrennte Profile halten Ihre eigenen Konten ordentlich und voneinander abgeschirmt. Sie sind kein Weg, die Regeln einer Website zu umgehen, wie viele Konten eine Person haben darf; halten Sie sich an diese Regeln.

## Was keines davon leistet

Ein paar ehrliche Grenzen, damit Sie nichts überrascht:

- **Keines davon ist ein VPN.** Ohne Proxy oder VPN nutzt jedes Profil in jedem Werkzeug Ihre eigene Internetverbindung und IP-Adresse. PassKeel verkauft keine Proxys.
- **Keines davon macht Sie anonym.** Websites kombinieren viele Signale, darunter Ihr Verhalten und den Ruf Ihrer IP-Adresse. Ein eigener Fingerprint hält Profile auseinander; er verbirgt nicht, wer Sie sind, wenn Sie sich mit Ihrem Namen anmelden. Mehr dazu in [Browser-Fingerprints: warum Stimmigkeit besser ist als Zufall](/de/blog/fingerprint-consistency).
- **Anmelden verbindet.** Wenn Sie sich in zwei Profilen beim selben Konto anmelden, weiß die Website, dass sie zusammengehören, egal mit welchem Werkzeug.

## Erste Schritte

PassKeel ist für 5 Profile kostenlos, mit Proxys und Erweiterungen. Installieren Sie es über die [Download-Seite](/de/download) aus dem Microsoft Store, wählen Sie **New browser profile**, geben Sie einen Namen ein und öffnen Sie es. Um das Gerät zu sehen, das ein Profil angibt, öffnen Sie seinen Editor und wählen **Fingerprint**; einen Proxy fügen Sie wie unter [Proxys hinzufügen](/de/docs/proxies/add) beschrieben hinzu.

Wenn Sie schon Chrome-Profile nutzen, müssen Sie sie nicht aufgeben. Viele behalten ihr alltägliches Surfen in Chrome und nutzen PassKeel nur für die Konten, die wirklich getrennt bleiben müssen.
