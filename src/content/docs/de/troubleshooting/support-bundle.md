---
title: 'Support-Paket erstellen'
nav: 'Support-Paket'
slug: troubleshooting/support-bundle
description: 'Erstellen Sie ein Support-Paket (ein ZIP-Archiv mit Protokollen und Systemdetails): was es enthält, was nie enthalten ist und wie Sie es uns senden.'
keywords: 'support bundle diagnostics logs zip send to support contact help crash report system info support-paket diagnose protokolle an den support senden kontakt hilfe absturzbericht systeminformationen'
---

Ein Support-Paket ist eine ZIP-Datei mit den Protokollen und Systemdetails, die wir brauchen, um herauszufinden, was schiefgelaufen ist. PassKeel erstellt es auf Ihrem Computer und **lädt es nie hoch**: Sie entscheiden, ob Sie es senden.

## Paket erstellen

1. Öffnen Sie **Settings > Diagnostics** (Einstellungen > Diagnose) und suchen Sie **Support**.
2. Optional: Beschreiben Sie das Problem unter **What happened? (optional)** (Was ist passiert?). Die Beschreibung wird im Paket gespeichert.
3. Wählen Sie **Create support bundle** (Support-Paket erstellen).
4. Wählen Sie **Show in folder** (Im Ordner anzeigen), um die Datei zu finden.

Pakete werden in `%LOCALAPPDATA%\PassKeel\support\` gespeichert, mit dem Namen `PassKeel-support-YYYYMMDD-HHMMSS.zip`. PassKeel behält die neuesten 5 und löscht ältere.

![Die Karte für das Support-Paket mit den Dateien, die ein Paket enthält, und dem, was nie enthalten ist.](../../../../assets/shots/app/support-bundle.webp)

## Was enthalten ist

**What's included** (Was enthalten ist) in der App listet die Dateien auf. Kurz gesagt:

- die Protokolle von PassKeel und die Browserprotokolle kürzlich genutzter Profile,
- `system.json`: Windows-Version, Arbeitsspeicher, Grafik, die Versionen von PassKeel und der Engine,
- das lokale Aktivitätsprotokoll,
- für bis zu 10 Profile: ihr technischer Zustand (Status, Engine-Version, Sync-Zustand, die letzten Fehler), gekennzeichnet nur über die ID,
- Absturzberichte, nur mit Namen und Größe.

## Nie enthalten

- Inhalte eines Profils: Cookies, gespeicherte Passwörter, Verlauf, Speicher
- Der Inhalt von Absturzabbildern
- Profilnamen, Notizen, Tags und Startseiten
- Proxy-Adressen, Benutzernamen und Passwörter
- API-Schlüssel, der Tresor, Kontoschlüssel und Sitzungstoken
- Die E-Mail-Adresse Ihres Kontos

## Paket senden

Senden Sie das Paket per E-Mail an [support@passkeel.com](mailto:support@passkeel.com), zusammen mit dem, was Sie gerade getan haben und was Sie erwartet hatten. Können Sie kein Paket erstellen, fügen Sie **Settings > About > Copy version details** (Einstellungen > Info > Versionsdetails kopieren) bei. Weitere Wege, uns zu erreichen, finden Sie auf der Seite [Support](/support).
