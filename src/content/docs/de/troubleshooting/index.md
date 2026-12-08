---
title: 'Fehlerbehebung'
slug: troubleshooting
description: 'Was die Meldungen von PassKeel bedeuten und wie Sie die Probleme beheben: Profile, die sich nicht öffnen, Proxys, Anmelde- und Lizenzprobleme, der Hintergrunddienst und der Sync.'
keywords: 'troubleshooting error didn''t open proxy failed sign-in licence offline not responding crash exit code vcruntime140.dll missing background service not running sync problem fix fehlerbehebung fehler nicht geöffnet proxy fehlgeschlagen anmeldung lizenz reagiert nicht absturz hintergrunddienst läuft nicht sync-problem lösung'
---

Beginnen Sie mit der Meldung, die PassKeel anzeigt: Die meisten haben eine Schaltfläche, die das Problem behebt oder Ihnen sagt, wo Sie nachsehen sollten. Hilft hier nichts, [erstellen Sie ein Support-Paket](/docs/troubleshooting/support-bundle) und senden Sie es uns.

## Ein Profil öffnet sich nicht

Schlägt das Öffnen eines Profils fehl, zeigt PassKeel „*name* didn't open“ (*Name* wurde nicht geöffnet) mit dem Grund und dem nächsten Schritt. Jede Variante hat **Show log** (Protokoll anzeigen) und **Details**.

| Grund | Was zu tun ist |
|---|---|
| Der Proxy hat nicht geantwortet oder die Anmeldung abgelehnt | **Edit proxy** (Proxy bearbeiten), um Adresse oder Anmeldedaten zu korrigieren, oder **Open anyway** (Trotzdem öffnen), um ohne Prüfung zu öffnen (Seiten laden erst, wenn der Proxy funktioniert). Siehe [Proxy-Probleme](/docs/proxies/troubleshooting). |
| Eine Einstellung ist ungültig | **Fix it for me** (Für mich beheben) korrigiert sie, oder **Edit profile** (Profil bearbeiten), um sie selbst zu ändern. |
| Der Browser wurde beim Start geschlossen | **Try again** (Erneut versuchen). Passiert es immer wieder, senden Sie ein Support-Paket. |
| Es ist auf einem anderen Computer geöffnet | Siehe [Übergabe](/docs/sync/hand-over). |
| „Can't reach the sync server to open *name*“ (Sync-Server zum Öffnen von *Name* nicht erreichbar) | Prüfen Sie Ihre Verbindung, oder nutzen Sie **Open offline** (Offline öffnen), wenn kein anderer Computer das Profil nutzt. Siehe [Offline-Nutzung](/docs/sync/how-it-works#offline-use). |
| Es ist mit einer PIN gesperrt | Geben Sie Ihre Konto-PIN ein. Siehe [Profile mit PIN-Sperre und ausgeblendete Profile](/docs/profiles/protection). |
| Die Grenze Ihres Tarifs ist erreicht | Siehe [Tarife und Grenzen](/docs/account/plans#what-happens-at-a-limit). |

### Wenn der Browser stoppt

Schließt sich der Browser von selbst, nennt **Details** den Grund:

| Grund | Bedeutung und Lösung |
|---|---|
| The browser stopped unexpectedly (Der Browser wurde unerwartet beendet) | Ein Absturz. Öffnen Sie das Profil erneut; passiert es immer wieder, senden Sie ein Support-Paket (es listet den Absturzbericht auf). |
| PassKeel ended the browser (PassKeel hat den Browser beendet) | Er wurde nicht rechtzeitig geschlossen, oder Sie haben **End** (Beenden) gewählt. Jüngste Änderungen wurden eventuell nicht gespeichert; öffnen Sie das Profil erneut. |
| This profile is already open in another Keel window (Dieses Profil ist bereits in einem anderen Keel-Fenster geöffnet) | Wechseln Sie zu diesem Fenster oder schließen Sie es. Ist keines sichtbar, beenden Sie den Keel-Prozess des Profils im Task-Manager. |
| Keel rejected the profile's settings (Keel hat die Einstellungen des Profils abgelehnt) | Korrigieren Sie die im Fehler genannte Einstellung. Haben Sie die Einstellungen nicht von Hand bearbeitet, senden Sie ein Support-Paket. |
| The proxy rejected its credentials at start-up (Der Proxy hat seine Zugangsdaten beim Start abgelehnt) | Prüfen Sie Benutzername und Passwort des Proxys unter **Proxies**. |
| The storage key doesn't match (Der Speicherschlüssel stimmt nicht) | Der Ordner des Profils gehört zu einem anderen Profil oder Computer. Nichts wurde geändert. Senden Sie ein Support-Paket. |
| This Keel build can't run PassKeel profiles (Dieser Keel-Build kann keine PassKeel-Profile ausführen) | PassKeel verweist auf den eigenständigen Keel-Browser statt auf die Keel Engine. Installieren Sie PassKeel neu. |

### „Not responding“

Antwortet der Browser eines Profils etwa 15 Sekunden lang nicht, zeigt sein Status **Not responding** (Reagiert nicht) mit einer Schaltfläche **End** (Beenden). Warten Sie einen Moment (eine aufwendige Seite kann das verursachen), oder wählen Sie **End** und öffnen Sie das Profil erneut.

## Anmeldeprobleme

| Meldung | Lösung |
|---|---|
| „Wrong e-mail address or password, or the address isn't confirmed yet…“ (Falsche E-Mail-Adresse oder falsches Passwort, oder die Adresse ist noch nicht bestätigt …) | Prüfen Sie beides; bestätigen Sie Ihre Adresse über die E-Mail, die wir gesendet haben; oder [setzen Sie Ihr Passwort zurück](/docs/account/security#reset-a-forgotten-password). |
| „The two-factor code is wrong or was already used“ (Der Zwei-Faktor-Code ist falsch oder wurde bereits verwendet) | Warten Sie auf den nächsten Code in Ihrer Authenticator-App. |
| „The code doesn't match; check the device's clock“ (Der Code stimmt nicht; prüfen Sie die Uhr des Geräts) | Stellen Sie die Uhr Ihres Telefons (und Ihres Computers) auf automatische Zeit. |
| Telefon verloren | Nutzen Sie einen Wiederherstellungscode auf der Seite zum Zurücksetzen des Passworts; siehe [Wiederherstellungscodes](/docs/account/security#recovery-codes). |

## Lizenzstatus

Die Karte **Plan and licence** (Tarif und Lizenz) auf der Account-Seite und bei Bedarf ein Hinweisbanner zeigen den Lizenzstatus:

| Status | Bedeutung und Lösung |
|---|---|
| **Not signed in** (Nicht angemeldet) | Melden Sie sich an, um Profile zu öffnen und anzulegen. |
| **Offline: grace running out** (Offline: Kulanzzeit läuft ab) | PassKeel hat seinen Dienst seit über 48 Stunden nicht erreicht. Gehen Sie innerhalb des nächsten Tages online. |
| **Sign-in required** (Anmeldung erforderlich) | „PassKeel couldn't reach the PassKeel service for 72 hours.“ (PassKeel konnte den PassKeel-Dienst 72 Stunden lang nicht erreichen.) Gehen Sie online; nichts wurde gelöscht. |
| **Clock problem** (Uhrproblem) | Die Uhr Ihres Computers geht deutlich falsch. Stellen Sie sie auf automatische Zeit. |
| **Licence not valid** (Lizenz ungültig) | Melden Sie sich ab und wieder an; bleibt es so, wenden Sie sich an den Support. |
| **Account suspended** (Konto gesperrt) | Ihr Konto wurde gemäß unseren Bedingungen gesperrt. „Contact support to appeal.“ (Wenden Sie sich an den Support, um Einspruch einzulegen.) |

## Der Hintergrunddienst

Das Fenster von PassKeel spricht mit einem Hintergrunddienst, der die Profile, die API und den Sync ausführt.

- **„PassKeel isn't running.“** (PassKeel läuft nicht.) Der Dienst ist nicht gestartet. Wählen Sie **Start PassKeel**.
- **„…background service isn't responding“** (… Hintergrunddienst reagiert nicht) Wählen Sie **Retry now** (Jetzt erneut versuchen). Erholt er sich nicht, beenden Sie PassKeel über das Tray-Symbol und starten Sie es erneut.
- **Skripte können sich nicht verbinden** (Verbindung auf Port 50325 abgelehnt): Der Dienst läuft nicht, oder ein anderes Programm nutzt den Port. Prüfen Sie **Settings > API**.

## Wenig Arbeitsspeicher

Wird der Arbeitsspeicher des Computers knapp, zeigt PassKeel ein Hinweisbanner, das vorschlägt, nicht genutzte Profile zu schließen. Jedes geöffnete Profil ist ein vollständiger Browser; rechnen Sie mit etwa 600 MB pro Profil.

## Installation und Start

- **„VCRUNTIME140.dll was not found“** (VCRUNTIME140.dll wurde nicht gefunden) beim Start: Sie haben einen frühen Build. Installieren Sie die [aktuelle Version](/download) aus dem Microsoft Store, die sie nicht braucht.
- **Wo ist das Setup-Programm?** PassKeel kommt jetzt aus dem Microsoft Store, der es signiert und aktuell hält; es gibt keine separate Setup-Datei mehr, die Sie prüfen müssten. Siehe [PassKeel installieren](/docs/getting-started/install) und, falls Sie die frühere Version genutzt haben, [Umstieg von der Setup-Version](/docs/getting-started/install#moving-from-the-setup-version).

## Sync-Probleme

Ein Profil mit dem Status **Sync problem** (Sync-Problem): Öffnen Sie seinen Dialog **Sync…**, um den Grund zu sehen. Häufige Ursachen:

- Keine Verbindung: Es versucht es von selbst erneut (nach 1, 2, 4, 8 und danach alle 15 Minuten), oder wählen Sie **Sync now** (Jetzt synchronisieren).
- **Not synced: plan full** (Nicht synchronisiert: Tarif voll) oder Speicher voll: siehe [Tarifgrenzen](/docs/sync/how-it-works#plan-limits).
- **Two versions** (Zwei Versionen): siehe [Konflikte](/docs/sync/versions#conflicts-two-versions).

## Protokolle

**Settings > Diagnostics > Logs** (Einstellungen > Diagnose > Protokolle) zeigt das eigene Protokoll von PassKeel; **Show log** bei einem Profil zeigt dessen Browserprotokoll. **Settings > About > Copy version details** (Einstellungen > Info > Versionsdetails kopieren) kopiert die Versionen, damit Sie sie in eine Nachricht an uns einfügen können.
