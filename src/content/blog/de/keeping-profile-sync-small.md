---
title: 'Profil-Sync schlank halten: Offlinedaten, Größenlimits und „Don''t sync“'
description: 'Warum Browserprofile über das Sync-Limit wachsen, was PassKeel ohnehin auslässt und wie Sie Offlinedaten einzelner Websites auf nur einem Computer belassen.'
date: 2026-12-06
tags: ['Sync', 'Anleitungen']
---

Wenn Sie Ihre Profile [zwischen Büro- und Heimcomputer](/blog/office-and-home-profiles-everywhere) mitnehmen, spielt die Sync-Größe eine Rolle. Kleine Profile sind beim Schließen in Sekunden hochgeladen und am anderen Ende schnell heruntergeladen. Ein Profil, das unbemerkt auf Hunderte Megabyte angewachsen ist, braucht länger, belegt mehr vom Speicher Ihres Tarifs und wird ab einem bestimmten Punkt gar nicht mehr hochgeladen.

Dieser Beitrag erklärt, woher die Größe kommt, was PassKeel von sich aus auslässt und welche Auswahl pro Website Sie bekommen, wenn ein Profil das Limit Ihres Tarifs überschreitet.

## Woher die Megabytes kommen

Cookies und Anmeldungen sind winzig. Groß wird ein Profil meist durch **Offlinedaten**: Manche Web-Apps legen große Datenbanken und Caches im Browser ab, damit sie ohne Verbindung funktionieren und schneller laden. Eine Messenger- oder Mail-Web-App kann davon in einem einzigen Profil Hunderte Megabyte speichern.

Auf dem Computer, der diese Daten hat, sind sie nützlich – aber sie machen ein Profil nicht zu *Ihrem* Profil. Fehlen sie auf einem anderen Computer, lädt die Website einfach erneut herunter, was sie braucht. Ihre Anmeldung dagegen steckt in Cookies und im lokalen Speicher, und die werden immer synchronisiert.

## Was PassKeel ohnehin auslässt

Standardmäßig überspringt der Sync Browser-Caches, Absturzberichte und ähnliche temporäre Dateien sowie den Offlinespeicher einiger großer Web-Apps: Gmail, Slack, Microsoft Teams, WhatsApp Web, Outlook, Google Drive und Docs, Figma und Discord. Deren Cookies und lokaler Speicher werden weiterhin synchronisiert, sodass Sie angemeldet bleiben; nur die großen Offlinedatenbanken bleiben auf dem jeweiligen Computer.

Uploads sind außerdem inkrementell: Nach dem ersten Upload eines Profils werden nur noch die geänderten Teile übertragen.

## Das Limit pro Profil

Jedes synchronisierte Profil hat ein Größenlimit, das von Ihrem Tarif abhängt: 200 MB in Solo, 500 MB ab Pro (Free hat keine Synchronisierung) (die aktuelle Tabelle samt Gesamtspeicher finden Sie unter [Tarife und Limits](/docs/account/plans)). Liegt ein Profil knapp darüber, werden zuerst optionale Browserdaten weggelassen. Ist es dann immer noch zu groß, wird nichts hochgeladen, und der Status des Profils wechselt zu **Sync problem**.

## Auswählen, was nicht synchronisiert wird

Seit Version 2.1.3 sagt Ihnen PassKeel in klaren Worten, warum ein Profil über dem Limit liegt. Der Dialog **Sync…** des Profils nennt die Größe des Profils, was Ihr Tarif erlaubt, und „Nothing was uploaded“ (es wurde nichts hochgeladen). Darunter listet er jede Website mit Offlinedaten im Profil auf, die größte zuerst, und zeigt, wie viel Sie weglassen müssen. Wenn es passt, nennt er auch den Tarif, in den das Profil hineinpassen würde. Ist der Dialog geschlossen, bietet ein Hinweis **Choose…** an, um ihn zu öffnen.

Neben jeder Website steht die Schaltfläche **Don't sync**. Die App erklärt, was das bedeutet: Offlinedaten einer Website, die Sie nicht synchronisieren, bleiben nur auf diesem Computer; auf anderen Computern muss die Website sie unter Umständen erneut herunterladen. Cookies und Anmeldungen werden weiterhin synchronisiert. Wählen Sie die Option für die größte Website, die Sie nicht überall offline brauchen – PassKeel synchronisiert das Profil sofort erneut. Wiederholen Sie das, bis es passt.

Die Auswahl gehört zum Profil und reist mit ihm, sodass alle Ihre Computer dieselbe Website auslassen. Sie lässt sich rückgängig machen: Die Liste **Offline data not synced** im Dialog zeigt jede ausgelassene Website, auch die standardmäßig ausgelassenen (markiert mit **Not synced by default**), jeweils mit **Sync again**. Würde das erneute Synchronisieren einer Website das Profil wieder über Ihr Limit bringen, warnt PassKeel Sie vorher.

Manche Ordner lassen sich keiner Website zuordnen. Sie erscheinen mit ihrem Ordnernamen und ohne Schaltfläche; um Platz zu schaffen, löschen Sie in diesem Fall die Daten der betreffenden Website im Browser.

## Weitere Wege, Profile klein zu halten

- **Löschen Sie die Daten einer Website** im Browser, wenn Sie ihre Offlinekopie nicht mehr brauchen.
- **Behalten Sie ein schweres Profil auf einem Computer**, wenn Sie es ohnehin nur dort nutzen: Schalten Sie im Dialog **Sync…** die Option **Sync this profile** aus (Status **Only on this computer**). Es zählt weiterhin zum Profillimit Ihres Tarifs.
- **Löschen Sie Cloud-Kopien, die Sie nicht brauchen**, wenn der Speicher Ihres Workspace voll wird: **Sync… > ⋯ > Delete from the cloud…** entfernt die Cloud-Kopie eines Profils samt Versionen, behält es aber auf diesem Computer.
- **Wechseln Sie in einen höheren Tarif**, wenn Ihre Profile tatsächlich mehr als 200 MB pro Stück brauchen.

## Weiterlesen

[So funktioniert der Cloud-Sync](/docs/sync/how-it-works) erklärt, was synchronisiert wird, die Tariflimits und die Statusanzeigen. Zur Verschlüsselung lesen Sie [wie verschlüsselter Sync und Übergabe funktionieren](/blog/encrypted-sync-and-hand-over).
