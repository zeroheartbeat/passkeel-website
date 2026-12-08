---
title: 'Datenschutzeinstellungen und Konto löschen'
nav: 'Datenschutz und Löschen'
slug: account/privacy
description: 'Die Einstellung für anonyme Nutzungsstatistiken und wie Sie sie ausschalten, was PassKeel aus Sicherheitsgründen aufzeichnet und wie Sie Ihr Konto löschen (mit einer Frist von 7 Tagen).'
keywords: 'privacy usage statistics telemetry opt out PASSKEEL_NO_TELEMETRY delete account deletion erase data accountability records gdpr datenschutz nutzungsstatistik telemetrie abschalten konto löschen daten löschen dsgvo'
---

## Anonyme Nutzungsstatistiken

Wenn der Hintergrunddienst von PassKeel startet, sendet er ein einziges anonymes „launch“-Ereignis, damit wir wissen, wie viele Installationen in Gebrauch sind und mit welchen Versionen. In den Worten der App: „When PassKeel starts, it sends only a random install ID, the app version and the Windows version. Never your profiles, sites, proxies, account or anything you type.“ (Beim Start sendet PassKeel nur eine zufällige Installations-ID, die App-Version und die Windows-Version. Niemals Ihre Profile, Websites, Proxys, Ihr Konto oder irgendetwas, das Sie eingeben.)

Das Ereignis enthält außerdem eine zufällige ID für diesen Start, die Uhrzeit und die Angabe, ob PassKeel unter einem automatisierten Testsystem läuft. Alle Details: [Telemetrie](/telemetry).

### Ausschalten

**Settings > Privacy > Send anonymous usage statistics** (Einstellungen > Datenschutz > Anonyme Nutzungsstatistiken senden): Schalten Sie es aus. Standardmäßig ist es eingeschaltet, und PassKeel weist Sie beim ersten Mal einmalig mit einem Hinweisbanner darauf hin.

Wenn Sie es ausschalten, wird sofort nichts mehr gesendet, und jedes noch wartende Ereignis wird gelöscht.

Für verwaltete Installationen setzen Sie die Umgebungsvariable `PASSKEEL_NO_TELEMETRY=1`. Der Schalter zeigt dann „Turned off on this computer (PASSKEEL_NO_TELEMETRY=1)“ (Auf diesem Computer ausgeschaltet) und lässt sich nicht einschalten.

![Der Bereich „Privacy“ der Einstellungen mit dem Schalter für anonyme Nutzungsstatistiken und dem, was erfasst wird und was nicht.](../../../../assets/shots/app/settings-privacy.webp)

## Was PassKeel aus Sicherheitsgründen aufzeichnet

Getrennt von den Nutzungsstatistiken und für den Betrieb des Dienstes nötig, zeichnen die Server von PassKeel auf, „which computer and network address use your account, and when profiles open. Never your browsing or what's in your profiles.“ (welcher Computer und welche Netzwerkadresse Ihr Konto nutzen und wann Profile geöffnet werden. Niemals Ihr Surfverhalten oder den Inhalt Ihrer Profile.) Beim Öffnen eines Profils gehören dazu Typ, Adresse und Port des Proxys (nie sein Benutzername oder Passwort). Das gilt für alle Profile, auch für solche, die nur auf einem Computer liegen.

Diese Aufzeichnungen dienen der Sicherheit und der Verhinderung von Missbrauch des Dienstes und werden 12 Monate aufbewahrt. Die [Datenschutzerklärung](/privacy) erklärt sie vollständig.

Absturzberichte bleiben auf Ihrem Computer: „Kept on this computer; PassKeel never uploads them.“ (Auf diesem Computer aufbewahrt; PassKeel lädt sie nie hoch.) In einem Support-Paket erscheinen sie nur als Namen und Größen.

## Konto löschen <span id="delete-your-account"></span>

**Account > Delete account…** (Konto > Konto löschen …):

> Permanently deletes your PassKeel account, its encryption keys and every profile stored in the cloud, 7 days after you confirm. Profiles on this computer are kept but stop syncing. Until then you can cancel here.
>
> (Löscht Ihr PassKeel-Konto, seine Schlüssel und jedes in der Cloud gespeicherte Profil endgültig, 7 Tage nach Ihrer Bestätigung. Profile auf diesem Computer bleiben erhalten, werden aber nicht mehr synchronisiert. Bis dahin können Sie hier abbrechen.)

1. Geben Sie Ihr Passwort ein und, falls aktiv, einen Code für die Anmeldung in zwei Schritten.
2. Tippen Sie zur Bestätigung **DELETE**.
3. Bestätigen Sie: „Your other computers are signed out now, and in 7 days your account and all cloud profiles are erased for good.“ (Ihre anderen Computer werden jetzt abgemeldet, und in 7 Tagen werden Ihr Konto und alle Cloud-Profile endgültig gelöscht.)

Während der 7 Tage zeigt PassKeel „This account will be deleted on *date*, with every synced profile. Syncing is paused.“ (Dieses Konto wird am *Datum* mit jedem synchronisierten Profil gelöscht. Der Sync ist angehalten.) **Keep my account** (Mein Konto behalten) bricht die Löschung ab. Wir informieren Sie außerdem per E-Mail.

Nach 7 Tagen werden Ihr Konto, seine Schlüssel, die Workspaces, die Ihnen gehören, jedes Cloud-Profil und jede Version, Ihre Computer, Sitzungen und das Audit-Protokoll des Teams gelöscht. Die Adresse kann für ein neues Konto verwendet werden.

**Was nach der Löschung bleibt:** Rechnungen (sobald es kostenpflichtige Tarife gibt) und die oben beschriebenen Sicherheitsaufzeichnungen bis zum Ende ihrer Aufbewahrungsfrist von 12 Monaten (länger nur bei einer gesetzlichen Pflicht). Verschlüsselte Sicherungen werden innerhalb von 30 Tagen überschrieben.

<div class="pk-note pk-warning">

Bevor Sie löschen: Übergeben oder übertragen Sie Team-Workspaces und Profile, von denen andere abhängen. Profile auf Ihren Computern bleiben dort, lassen sich aber nicht mehr öffnen, sobald Ihr Konto gelöscht ist, denn zum Öffnen ist ein angemeldetes Konto nötig. [Übertragen](/docs/teams/sharing#transfer-a-profile) Sie alle, die Sie behalten möchten, vorher an ein anderes Konto.

</div>
