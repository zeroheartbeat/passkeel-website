---
title: 'Papierkorb, Delete forever und Delete from the cloud: ein Profil überall entfernen'
description: 'Mit Profilen auf mehreren Computern kann „löschen“ Verschiedenes bedeuten. Was Papierkorb, Delete forever, Delete from the cloud und Only on this computer jeweils bewirken.'
date: 2026-12-06
tags: ['Sync', 'Sicherheit', 'Anleitungen']
---

Wenn Ihre Profile auf einem [Büro-PC und einem Heim-PC](/blog/office-and-home-profiles-everywhere) liegen, stellt sich beim Löschen eine berechtigte Frage: gelöscht – *wo*? Auf diesem Computer, auf dem anderen, in der Cloud? PassKeel hat dafür vier verschiedene Aktionen, jede für einen anderen Zweck. Dieser Beitrag stellt sie nebeneinander.

## In den Papierkorb: später umentscheiden

Markieren Sie ein Profil und wählen Sie **Move to trash** (oder drücken Sie <kbd>Delete</kbd>). Es verschwindet aus Ihrer Liste und wartet 30 Tage lang samt Inhalt im **Trash**, sodass **Restore** es unverändert zurückholt. Der anschließende Hinweis bietet **Undo** an.

Der Papierkorb gehört zu dem Computer, auf dem er liegt. Wenn Sie ein Profil auf einem Computer in den Papierkorb verschieben, wird es weder aus der Cloud noch von Ihren anderen Computern gelöscht. Profile im Papierkorb zählen weiterhin zum Profillimit Ihres Tarifs.

## Delete forever: aus Ihrem Konto entfernt

Im Papierkorb löscht **Delete forever** ein Profil sofort, und **Empty trash** tut dasselbe für alles darin. Profile, die 30 Tage im Papierkorb lagen, werden auf dieselbe Weise gelöscht.

Seit Version 2.1.3 erreicht das auch die Cloud. Die Bestätigung sagt es klar: Cookies, Anmeldungen und Browserdaten des Profils werden von diesem Computer und aus der Cloud Ihres Kontos gelöscht, damit es auf Ihren anderen Computern nicht wieder auftaucht; das lässt sich nicht rückgängig machen. Die Cloud-Kopie verschwindet mit all ihren Versionen.

Was Ihre anderen Computer tun, etwa eine Minute nachdem sie es bemerken:

- Ein Profil, das dort nur aufgelistet war (seine Dateien wurden nie heruntergeladen), verschwindet.
- Ein Profil, dessen Dateien dort heruntergeladen wurden, wandert in den Papierkorb dieses Computers, mit ausgeschaltetem Sync, damit es nie wieder von selbst hochgeladen wird.

Der zweite Punkt ist für den Datenschutz wichtig. Löschen Sie zu Hause ein sensibles Profil, liegt die Kopie des Büro-PCs in dessen Papierkorb – und könnte dort noch wiederhergestellt werden. Soll sie auch von diesem Computer verschwinden, leeren Sie dort ebenfalls den Papierkorb.

Ist das Profil in diesem Moment auf einem anderen Computer geöffnet oder sind Sie offline, merkt sich PassKeel die Löschung und schließt sie bei nächster Gelegenheit ab. Einige Fälle funktionieren bewusst anders:

- **Team-Profile und für Sie freigegebene Profile** werden durch Ihr Delete forever nicht für alle gelöscht. Sie verschwinden nur von Ihrem Computer; das Team behält sie. Um ein Team-Profil für das ganze Team zu löschen, gibt es ausdrücklich **Delete from the cloud** (siehe unten).
- **Jemand, für den Sie ein Profil freigegeben haben**, behält die lokale Kopie, die er bereits hat, auch wenn sie nicht mehr synchronisiert wird. Das ist die Grenze der [Freigabe](/blog/teams-roles-sharing-transfers): Daten, die einen anderen Computer erreicht haben, lassen sich nicht zurückholen.

## Delete from the cloud: hier behalten, überall sonst entfernen

Manchmal wollen Sie das Gegenteil: ein Profil nur auf diesem Computer behalten und es aus der Cloud und von Ihren anderen Computern entfernen. Schließen Sie es überall, öffnen Sie seinen Dialog **Sync…** und wählen Sie **⋯ > Delete from the cloud…**.

Dieser Computer behält seine Kopie mit ausgeschaltetem Sync. Die Cloud-Kopie und ihre Versionen werden gelöscht, und Ihre anderen Computer verwerfen ihre Kopien, sobald sie das nächste Mal die Cloud prüfen: Kopien mit Dateien landen in deren Papierkorb und lassen sich 30 Tage lang wiederherstellen. Schalten Sie den Sync später wieder ein, wird das Profil neu hochgeladen.

## Only on this computer: nie hochladen

Soll ein Profil einen Computer schlicht nie verlassen, schalten Sie im Dialog **Sync…** die Option **Sync this profile** aus. Sein Status wird **Only on this computer**, und nichts schaltet den Sync von selbst wieder ein. Eine Kopie, die bereits in der Cloud liegt, bleibt dort, bis Sie **Delete from the cloud…** verwenden.

## Abmelden mit „entfernen“ ist kein Löschen

**Also remove this account's profiles from this computer** beim Abmelden an einem gemeinsam genutzten PC entfernt Ihre Profile nur von diesem Computer. Synchronisierte Profile bleiben in Ihrem Konto und kommen zurück, wo immer Sie sich als Nächstes anmelden. Das ist so gewollt: Die Option dient dazu, einen Computer sauber zu hinterlassen, nicht dazu, etwas zu löschen. Mehr dazu in [Sperren, ausblenden, abmelden](/blog/lock-and-hide-profiles-on-shared-computers).

## Was brauche ich?

| Sie möchten … | Verwenden Sie |
|---|---|
| Aufräumen, mit Weg zurück | **Move to trash** |
| Ein Profil endgültig aus Ihrem Konto löschen | **Delete forever** (dann den Papierkorb auf Ihren anderen Computern leeren) |
| Hier behalten, aus der Cloud und von anderen Computern entfernen | **Sync… > Delete from the cloud…** |
| Gar nicht erst hochladen | **Sync this profile** ausschalten |
| Einen gemeinsam genutzten Computer sauber hinterlassen | **Sign out** mit **Also remove this account's profiles from this computer** |

Die Dokumentation beschreibt jede Aktion: [Papierkorb und Wiederherstellen](/docs/profiles/trash) sowie [Versionen und Löschen aus der Cloud](/docs/sync/versions#delete-a-profile-from-the-cloud).
