---
title: 'Die Profilliste'
slug: getting-started/profile-list
description: 'Spalten, Status, Filter, Gruppen, Tags, Suche, Sortierung, Auswahl und Massenaktionen in der Profilliste von PassKeel.'
keywords: 'profile list columns filter group tag search sort bulk actions select row menu cpu memory status export csv view options density profilliste spalten filter gruppe suche sortieren massenaktionen auswahl zeilenmenü arbeitsspeicher exportieren ansicht'
---

Im Bildschirm **Browser profiles** (Browserprofile) verbringen Sie die meiste Zeit. Er bleibt auch mit Tausenden von Profilen schnell: Die Liste lädt Zeilen beim Scrollen, und die Suche läuft in PassKeels eigener Datenbank.

## Die Kopfzeile

- **Browser profiles** mit der Anzahl der Profile.
- **Import** öffnet den [Import-Assistenten](/docs/profiles/create#import-profiles).
- **New browser profile** (Neues Browserprofil), mit **▾ From template…** (Aus Vorlage …), um viele Profile aus einer [Vorlage](/docs/profiles/create#templates) anzulegen.
- **⋯ More actions** (Weitere Aktionen): **Groups…** (Gruppen …), **Templates…** (Vorlagen …), **Export the list as CSV** (Liste als CSV exportieren), **Check for new profiles** (Nach neuen Profilen suchen) und **Sync all** (Alle synchronisieren; wenn Sie angemeldet sind) sowie **Show hidden profiles…** (Ausgeblendete Profile anzeigen …).
- Summen für geöffnete Profile, zum Beispiel „3 open · 6% CPU · 1.8 GB“, und „Computer: 9.1 GB of 16 GB in use“ (9,1 GB von 16 GB belegt). Wird der Arbeitsspeicher knapp, schlägt ein Hinweisbanner vor, nicht benötigte Profile zu schließen.

## Spalten

| Spalte | Zeigt |
|---|---|
| **Name** | Den Namen, ein Schloss-Symbol für [Profile mit PIN-Sperre](/docs/profiles/protection), ein Warndreieck, wenn der Standort nicht zum Proxy passt, ein Abzeichen **Hidden** (Ausgeblendet), ein Team-Abzeichen und bis zu zwei Tags. Fahren Sie mit der Maus darüber, um die Notizen des Profils zu lesen. |
| **Group** (Gruppe) | Die Gruppe und ihre Farbe. |
| **Status** | **Closed** (Geschlossen), **Opening…** (Wird geöffnet …), **Open · 12 min** (Geöffnet · 12 Min.), **Closing…** (Wird geschlossen …), **Not responding** (Reagiert nicht) oder **Open outside PassKeel** (Außerhalb von PassKeel geöffnet), bei geöffneten Profilen mit Arbeitsspeicher und CPU, dazu der [Sync-Status](/docs/sync/how-it-works#sync-status). Ein rotes Abzeichen **Didn't open** (Nicht geöffnet) zeigt den Grund. |
| **CPU and memory** (CPU und Arbeitsspeicher) | Optional: der Verbrauch des geöffneten Profils. Die CPU ist ein Anteil am gesamten Computer, wie der Task-Manager sie anzeigt. |
| **Proxy** | Land, Name oder Stadt des Proxys und Adresse. Eine rote Markierung bedeutet, dass der Proxy seine letzte Prüfung nicht bestanden hat; „No proxy“ (Kein Proxy) bedeutet, dass das Profil Ihre eigene Verbindung nutzt. |
| **Computer** | Optional: das Gerät, als das sich das Profil ausgibt (Windows- oder macOS-Symbol). Fahren Sie mit der Maus darüber, um Grafik und Browserversion zu sehen. |
| **Changed** (Geändert) | Wann das Profil zuletzt geändert wurde. Im Papierkorb heißt die Spalte **Deleted** (Gelöscht). |

In schmalen Fenstern werden die weniger wichtigen Spalten zuerst ausgeblendet. Unter **View options** (Ansichtsoptionen) legen Sie die **Row height** (Zeilenhöhe: Comfortable oder Compact) fest und welche optionalen **Columns** (Spalten) angezeigt werden.

## Filtern, suchen und sortieren

- **Show profiles** (Profile anzeigen): **All** (Alle), **Open** (Geöffnet) oder **Closed** (Geschlossen), jeweils mit Anzahl.
- **Group** (Gruppe): alle Gruppen, keine Gruppe oder eine bestimmte Gruppe. **Groups…** verwaltet sie.
- **Tags**: jeweils ein Tag.
- **Clear filters** (Filter zurücksetzen) setzt alles zurück.

**Search profiles** (Profile durchsuchen; drücken Sie <kbd>/</kbd> oder <kbd>Ctrl</kbd>+<kbd>F</kbd>) findet Profile während der Eingabe nach Name, Notizen oder Tags. Drücken Sie <kbd>↓</kbd>, um vom Suchfeld in die Ergebnisse zu wechseln.

Sortieren Sie mit dem Sortiermenü: **Newest** (Neueste; Standard, bei einer Suche **Best match**, Beste Übereinstimmung), **Oldest** (Älteste), **Recently changed** (Zuletzt geändert), **Name A–Z**, **Name Z–A** oder **Status (open first)** (Status, geöffnete zuerst).

## Gruppen und Tags

**Gruppen** sortieren Ihre Profile; ein Profil gehört zu einer Gruppe oder zu keiner. Jede Gruppe hat eine Farbe (Blue, Green, Orange, Red, Purple, Teal, Pink, Grey oder eine eigene Farbe). Die Farbe tönt auch den Rahmen des Browserfensters des Profils, sodass Sie Fenster auf einen Blick unterscheiden. Eine Gruppe kann [Erweiterungen](/docs/profiles/extensions) mitbringen, die jedes Profil in ihr lädt. Wenn Sie eine Gruppe löschen, bleiben ihre Profile erhalten; sie gehören dann zu keiner Gruppe.

**Tags** sind freie Kennzeichnungen; ein Profil kann viele haben. Nutzen Sie sie für alles, was quer zu den Gruppen liegt: einen Marktplatz, einen Kunden, einen Status.

<div class="pk-note pk-tip">

Ein bewährtes Muster: eine Gruppe pro Kunde oder Shop und Tags für die Plattform (`amazon`, `ebay`) und den Status (`warming`, `vip`). Die Filter kombinieren dann beides.

</div>

## Profile auswählen

- Klicken Sie auf eine Zeile, um zu ihr zu wechseln; <kbd>Ctrl</kbd>+Klick fügt eine Zeile zur Auswahl hinzu oder entfernt sie; <kbd>Shift</kbd>+Klick wählt einen Bereich aus.
- <kbd>Space</kbd> wählt die aktuelle Zeile aus; <kbd>Ctrl</kbd>+<kbd>A</kbd> wählt jedes Profil aus, das den Filtern entspricht.
- Ein Doppelklick (oder <kbd>Enter</kbd>) öffnet den Editor.
- Klicken Sie mit der rechten Maustaste oder drücken Sie die Menütaste bzw. <kbd>Shift</kbd>+<kbd>F10</kbd>, um das Zeilenmenü zu öffnen.

## Massenaktionen

Sind Profile ausgewählt, wird die Filterleiste zur Leiste für Massenaktionen: „*n* selected“ (*n* ausgewählt) und

- **Open** und **Close** (Öffnen und Schließen),
- **Move to group** (In Gruppe verschieben) oder **New group…** (Neue Gruppe …),
- **Tags**: Tags bei allen hinzufügen oder entfernen,
- **Proxy**: ein Proxy für alle, je einer aus einer Liste oder den Proxy entfernen (siehe [Proxys zuweisen](/docs/proxies/add#assign-proxies-to-profiles)),
- **Extensions** (Erweiterungen): Erweiterungen aus der Bibliothek hinzufügen oder entfernen,
- **⋯ More bulk actions** (Weitere Massenaktionen): **Mirror actions across windows…** (Aktionen in allen Fenstern spiegeln …; der [Fenster-Synchronizer](/docs/automation/synchronizer)), **Arrange windows…** (Fenster anordnen …), **Clone** (Klonen) und **Save as template** (Als Vorlage speichern; bei einem ausgewählten Profil), **Share…** (Teilen …) und **Transfer…** (Übertragen …; soweit Ihre Rolle es erlaubt), **Select all** (Alle auswählen),
- **Move to trash** (In den Papierkorb verschieben),
- **✕**, um die Auswahl aufzuheben.

## Das Zeilenmenü

Die Schaltfläche **⋯** in jeder Zeile (oder ein Rechtsklick) bietet: **Edit** (Bearbeiten), **Share…**, **Transfer…**, **Open**/**Close**, **Sync…**, **Show log** (Protokoll anzeigen), **Tags…**, **Proxy…**, **Clone**, **Save as template** und **Move to trash**. Manche Einträge erscheinen nur, wenn Sie angemeldet sind oder Ihre Rolle sie erlaubt. Bei einem Profil, das jemand mit Ihnen geteilt hat, erscheinen **Share…** und **Transfer…** nicht, und **Sync…** und **Move to trash** sind deaktiviert: Nur der Owner kann sie nutzen.

## Liste exportieren

**⋯ > Export the list as CSV** speichert `passkeel-profiles-<date>.csv` in Ihrem Download-Ordner, mit Name, Gruppe, Tags, Status, Proxy, Gerät, Notizen und Datumsangaben jedes Profils. Die Datei enthält keine Cookies und keine Passwörter.

## Der Papierkorb

Profile, die Sie löschen, landen für 30 Tage im **Trash** (Papierkorb; im Menü unter Profiles). Siehe [Papierkorb und Wiederherstellen](/docs/profiles/trash).
