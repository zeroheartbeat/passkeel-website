---
title: 'PassKeel installieren'
nav: 'Installation'
slug: getting-started/install
description: 'Systemvoraussetzungen, Installation von PassKeel aus dem Microsoft Store oder mit winget, Umstieg von der Setup-Version, der Hintergrunddienst, Updates, wo Ihre Daten liegen und wie Sie deinstallieren.'
keywords: 'install microsoft store winget msstore 9NVJFL3XC41F setup move migrate uninstall update requirements windows 10 11 tray background service startup data folder installieren deinstallieren aktualisieren systemvoraussetzungen hintergrunddienst autostart datenordner umstieg'
---

## Systemvoraussetzungen

| | |
|---|---|
| Betriebssystem | Windows 10 (Version 2004 oder neuer) oder Windows 11, 64 Bit (x64) |
| Arbeitsspeicher | Rechnen Sie mit etwa 600 MB pro geöffnetem Profil; mit 16 GB können Sie viele offen halten |
| Festplatte | Etwa 1 GB für die App und ihren Browser, dazu Ihre Profile |
| Netzwerk | Eine Internetverbindung für Anmeldung, Lizenzprüfungen und Sync |
| Grafik | Ein Grafiktreiber wird empfohlen. Computer ohne Grafiktreiber (virtuelle Maschinen, Remotedesktop-Sitzungen) funktionieren mit Software-Rendering, nur langsamer |

Versionen für macOS und Linux sind geplant, noch ohne Termin.

## 1. PassKeel aus dem Microsoft Store laden <span id="1-get-passkeel-from-the-microsoft-store"></span>

PassKeel ist im Microsoft Store erhältlich. Wählen Sie auf der [Download-Seite](/download) das Abzeichen **Download from the Microsoft Store** und im Store dann **Get** (Herunterladen) oder **Install** (Installieren). Microsoft signiert die App, daher installiert Windows sie ohne Warnungen, und der Store hält sie aktuell.

Sie können auch in der Store-App nach **PassKeel** suchen oder die App in einem Terminal (PowerShell oder Eingabeaufforderung) mit winget installieren:

```powershell
winget install --id 9NVJFL3XC41F --source msstore
```

Wenn Sie die Quelle Microsoft Store zum ersten Mal nutzen, bittet winget Sie eventuell, seinen Bedingungen und der Vereinbarung der App zuzustimmen: Antworten Sie mit **Y**.

## 2. Was installiert wird

Eine einzige Installation liefert die App, ihren Hintergrunddienst und den Keel-Browser; Sie brauchen also nichts weiter. PassKeel wird nur für Ihren Windows-Benutzer installiert und braucht **keine Administratorrechte**. Das Visual C++ Redistributable ist nicht nötig.

Das Fenster der App nutzt WebView2, das in Windows 11 und aktuellen Windows-10-Versionen enthalten ist. Bleibt das Fenster unter einem älteren Windows 10 leer, installieren Sie die **WebView2 Runtime** von Microsoft und öffnen Sie PassKeel erneut.

## 3. PassKeel öffnen

Öffnen Sie **PassKeel** über das Startmenü (oder wählen Sie im Store **Open** bzw. „Öffnen“).

## 4. Erster Start

PassKeel öffnet sich mit der Anmeldeseite. Im Hintergrund bereitet es beim ersten Mal seinen Browser vor. Sehen Sie „Getting the browser ready… You can create profiles in a moment.“ (Der Browser wird vorbereitet … Gleich können Sie Profile anlegen.), warten Sie ein paar Sekunden.

Weiter geht es mit [Konto anlegen und anmelden](/docs/getting-started/account).

## Der Hintergrunddienst und das Tray-Symbol

PassKeel besteht aus zwei Teilen:

- dem **App-Fenster**, in dem Sie Profile verwalten, und
- dem **Hintergrunddienst**, der Ihre Profile, die [lokale API](/docs/local-api) und die Automatisierung ausführt.

Wenn Sie das Fenster schließen, bleiben Ihre Profile offen: PassKeel behält ein Symbol im Infobereich der Taskleiste (Tray). Klicken Sie darauf oder wählen Sie in seinem Menü **Open PassKeel** (PassKeel öffnen), um das Fenster zurückzuholen.

- Der Hintergrunddienst **startet, wenn Sie sich bei Windows anmelden** (standardmäßig aktiv), damit Skripte die lokale API nutzen können, bevor Sie das Fenster öffnen. Zum Aus- oder Einschalten nutzen Sie in Windows **Einstellungen > Apps > Autostart** und den Schalter für **PassKeel background service**.
- **Quit PassKeel** (PassKeel beenden) im Tray-Menü schließt die App und ihren Dienst. Geöffnete Browserfenster bleiben offen.
- **Quit PassKeel completely** (PassKeel vollständig beenden, unter Settings > Diagnostics > Background service) schließt zuerst jedes geöffnete Profil und speichert es, dann wird der Dienst beendet.

Zeigt das Fenster „PassKeel isn't running. Your profiles are safe.“ (PassKeel läuft nicht. Ihre Profile sind sicher.), wählen Sie **Start PassKeel**.

## Updates

Der Microsoft Store aktualisiert PassKeel automatisch im Hintergrund. Um eine neue Version sofort zu bekommen, öffnen Sie den Microsoft Store, gehen Sie zu **Bibliothek** (oder **Downloads**) und wählen Sie **Updates abrufen**. Mit winget: `winget upgrade --id 9NVJFL3XC41F`.

Ein Update behält Ihre Profile, Einstellungen und Anmeldung. Läuft PassKeel, wenn ein Update eintrifft, schließt Windows es ab, sobald PassKeel nicht mehr läuft, zum Beispiel nachdem Sie im Tray-Menü **Quit PassKeel** gewählt haben, oder bei Ihrer nächsten Windows-Anmeldung.

Der Browser hat eigene Updates unter **Settings > Browser** (Einstellungen > Browser). Siehe [Keel Browser und die Engine](/docs/keel-browser#the-engine-inside-passkeel).

## Wo Ihre Daten liegen

Alles, was PassKeel auf Ihrem Computer speichert, liegt in `%LOCALAPPDATA%\PassKeel`: die Profildatenbank, die Browserdaten jedes Profils, die installierten Browserversionen, Protokolle und Einstellungen. **Settings > Data and storage** (Einstellungen > Daten und Speicher) zeigt **Data folder**, **Profiles folder** und **Logs folder** (Daten-, Profil- und Protokollordner), jeweils mit **Show folder** (Ordner anzeigen).

Passwörter und Schlüssel auf Ihrem Computer (Proxy-Passwörter, Ihre Anmeldung) sind mit dem Windows-Datenschutz geschützt und an Ihr Windows-Konto gebunden.

<div class="pk-note pk-tip">

Für Fortgeschrittene: Setzen Sie vor dem Start von PassKeel die Umgebungsvariable `PASSKEEL_DATA_DIR`, um die Daten in einem anderen Ordner zu halten, zum Beispiel auf einem größeren Laufwerk.

</div>

## Deinstallieren

Nutzen Sie in Windows **Einstellungen > Apps > Installierte Apps > PassKeel > Deinstallieren**, oder klicken Sie im Startmenü mit der rechten Maustaste auf PassKeel und wählen Sie **Deinstallieren**. Mit winget: `winget uninstall --id 9NVJFL3XC41F`.

<div class="pk-note pk-warning">

Stellen Sie vor dem Deinstallieren sicher, dass jedes Profil, das Sie behalten möchten, mit Ihrem Konto synchronisiert ist. Beim Deinstallieren können die PassKeel-Daten auf diesem Computer entfernt werden, auch Profile mit der Einstellung **Only on this computer** („Nur auf diesem Computer“).

</div>

- Synchronisierte Profile bleiben in Ihrem Konto. Installieren Sie PassKeel erneut, melden Sie sich an, und sie sind wieder da.
- Wie Sie synchronisierte Profile auch aus der Cloud entfernen, lesen Sie unter [Konto löschen](/docs/account/privacy#delete-your-account).
- Ein Ordner, den Sie mit `PASSKEEL_DATA_DIR` festgelegt haben, gehört Ihnen: Eine Deinstallation löscht ihn nie.

## Umstieg von der Setup-Version <span id="moving-from-the-setup-version"></span>

Bevor PassKeel im Microsoft Store erhältlich war, gab es ein Setup-Programm (`PassKeel-<version>-setup.exe`). Diese Version aktualisiert sich nicht selbst auf die Store-Version. So steigen Sie um und behalten Ihre Profile:

1. **Öffnen Sie die Setup-Version und melden Sie sich bei Ihrem eigenen Konto an.** Nutzen mehrere PassKeel-Konten diesen Windows-Benutzer, melden Sie sich zuerst bei Ihrem an: Profile auf dem Computer, die noch mit keinem Konto verknüpft sind, gehen an das angemeldete Konto.
2. **Lassen Sie den Sync abschließen.** Der Sync ist standardmäßig aktiv, solange Sie angemeldet sind. Warten Sie, bis kein Profil mehr hochgeladen wird. Profile mit **Only on this computer** werden nicht hochgeladen; sie bleiben im Datenordner (nächster Schritt). Möchten Sie trotzdem eine Kopie in Ihrem Konto, schalten Sie den Sync für diese Profile jetzt ein und lassen Sie ihn abschließen.
3. **Beenden Sie PassKeel**: Klicken Sie mit der rechten Maustaste auf das Tray-Symbol und wählen Sie **Quit PassKeel**.
4. **Deinstallieren Sie die Setup-Version**: **Einstellungen > Apps > Installierte Apps > PassKeel > Deinstallieren**. Lassen Sie **Delete the application data** (Anwendungsdaten löschen) **ausgeschaltet** (standardmäßig ist es aus). Die Store-Version ist eine eigene App, liest aber denselben Datenordner, `%LOCALAPPDATA%\PassKeel`, und findet so die Profile, die die Setup-Version dort hinterlassen hat.
5. **Installieren Sie PassKeel aus dem Microsoft Store** (siehe [Schritt 1](#1-get-passkeel-from-the-microsoft-store)).
6. **Öffnen Sie PassKeel und melden Sie sich** mit demselben Konto an. Ihre Profile stehen in der Liste, und Ihre synchronisierten Profile kommen in jedem Fall zurück: Profile, die nicht auf diesem Computer liegen, werden beim Öffnen heruntergeladen.

<div class="pk-note pk-info">

Behalten Sie nicht beide Versionen installiert. Sie teilen sich einen Datenordner, und es kann immer nur ein Hintergrunddienst laufen. Die zweite Version würde also den Dienst der ersten nutzen oder gar nicht starten.

</div>
