---
title: 'Erweiterungen'
slug: profiles/extensions
description: 'Fügen Sie der Bibliothek Erweiterungen aus dem Chrome Web Store, einer .crx-Datei oder einem Ordner hinzu, weisen Sie sie Profilen, Gruppen und Vorlagen gesammelt zu und legen Sie Browser-Richtlinien fest.'
keywords: 'extensions chrome web store crx unpacked folder library assign bulk group template policies metamask erweiterungen entpackt ordner bibliothek zuweisen gruppe vorlage richtlinien'
---

Sie können Erweiterungen wie in Chrome im Fenster eines Profils installieren. Um Erweiterungen über viele Profile hinweg zu verwalten, nutzen Sie stattdessen die Bibliothek **Extensions** (Erweiterungen): Fügen Sie eine Erweiterung einmal hinzu und weisen Sie sie dann Profilen, Gruppen oder Vorlagen zu.

## Erweiterung zur Bibliothek hinzufügen

Öffnen Sie **Extensions** (<kbd>Ctrl</kbd>+<kbd>3</kbd>) und wählen Sie **Add extension** (Erweiterung hinzufügen):

| Option | Wofür |
|---|---|
| **From Chrome Web Store…** (Aus dem Chrome Web Store …) | Fügen Sie den Store-Link oder die ID der Erweiterung ein. Sie wird beim Öffnen eines Profils aus dem Store installiert; dazu ist eine Internetverbindung nötig. |
| **From a file (.crx)…** (Aus einer Datei …) | Eine gepackte Erweiterung, die Sie heruntergeladen oder selbst erstellt haben. |
| **From a folder…** (Aus einem Ordner …) | Eine entpackte Erweiterung (ein Ordner mit `manifest.json`). |
| **From a path on this computer…** (Aus einem Pfad auf diesem Computer …) | Eine entpackte Erweiterung, die bleibt, wo sie ist, zum Beispiel eine, die Sie gerade entwickeln. |

Erweiterungen, die jede Website lesen wollen, sind mit **Can read all sites** (Kann alle Websites lesen) gekennzeichnet, und PassKeel bittet Sie um Bestätigung.

Bei Erweiterungen, die Sie aus einer Datei hinzugefügt haben, können Sie mit **Add a new version (.crx)…** (Neue Version hinzufügen …) neuere Versionen ergänzen und mit **Use this version** (Diese Version verwenden) festlegen, welche die Profile laden. Erweiterungen aus dem Chrome Web Store nutzen immer die aktuelle Version des Stores.

Die Bibliothek wird pro Computer geführt. Fügen Sie die Erweiterungen auf einem anderen Computer dort ebenfalls hinzu; die *Daten* der Erweiterungen eines synchronisierten Profils (zum Beispiel die Einstellungen einer Wallet) reisen mit dem Profil.

## Erweiterungen zuweisen

- **Ein Profil**: Der Tab **Extensions** im Editor zeigt „What this profile loads the next time it opens: its own extensions and its group's.“ (Was dieses Profil beim nächsten Öffnen lädt: seine eigenen Erweiterungen und die seiner Gruppe.)
- **Viele Profile**: Wählen Sie sie aus, wählen Sie in der Leiste für Massenaktionen **Extensions** und dann **Add to selected** (Zu ausgewählten hinzufügen) oder **Remove from selected** (Aus ausgewählten entfernen).
- **Eine Gruppe**: **Groups… > Extensions…**. Jedes Profil der Gruppe lädt sie, auch Profile, die später zur Gruppe hinzukommen.
- **Eine Vorlage**: **Templates… > Extensions and policies…** (Vorlagen … > Erweiterungen und Richtlinien …). Profile, die aus der Vorlage entstehen, erhalten Kopien.

Änderungen gelten beim nächsten Öffnen des jeweiligen Profils. Ein Profil kann höchstens 100 Erweiterungen laden.

<div class="pk-note pk-tip">

Legen Sie die Erweiterungen, die jedes Profil eines Kunden braucht, in die Gruppe dieses Kunden. Neue Profile in der Gruppe erhalten sie automatisch, und wenn Sie eine aus der Gruppe entfernen, verschwindet sie beim nächsten Öffnen überall.

</div>

## Browser-Richtlinien

Der Tab **Extensions** enthält außerdem **Advanced: browser policies** (Erweitert: Browser-Richtlinien): Chrome-Unternehmensrichtlinien für dieses Profil, etwa eine Startseite oder deaktivierte Funktionen. PassKeel prüft sie vor dem Speichern anhand der Richtlinien, die der Browser unterstützt. Auch Vorlagen können Richtlinien enthalten.

## Gut zu wissen

- Der Code von Erweiterungen wird nicht synchronisiert, ihre Daten schon. Siehe [Was synchronisiert wird](/docs/sync/how-it-works#what-is-synced).
- Erweiterungen gehören zu dem, was eine Website bemerken kann. Installieren Sie in jedem Profil, was Sie brauchen, nicht alles überall.
- Aus Skripten: `/v1/extensions`, `/v1/extensions/assign` und `/v1/{kind}/{id}/extensions`. Siehe die [Endpunkt-Referenz](/docs/reference/api#extensions-and-policies).
