---
title: 'Freiberuflich für mehrere Kunden: ein Profil pro Kunde für dessen Google- und Microsoft-Konten'
description: 'Wenn Kunden Ihnen eigene Google-Workspace- oder Microsoft-365-Konten geben, beendet ein eigenes PassKeel-Profil pro Kunde das Durcheinander beim Kontowechsel.'
date: 2026-12-12
tags: ['guides', 'security']
---

Wer freiberuflich arbeitet, sammelt Konten wie andere Leute Kundenkarten. Ein Kunde nimmt Sie in seinen Google Workspace auf, und Sie bekommen eine Adresse unter seiner Domain. Ein anderer fügt Sie für Teams und SharePoint zu seinem Microsoft-365-Mandanten hinzu. Ein dritter teilt nur einen Google-Drive-Ordner mit Ihrem eigenen Gmail. Und irgendwo dazwischen liegen Ihre eigene Geschäftspost, Ihr Rechnungsprogramm und Ihre privaten Konten.

Dieser Beitrag richtet sich an Designerinnen und Designer, Entwickler, Texterinnen, Beraterinnen und virtuelle Assistenzen, die so arbeiten. Er zeigt eine einfache Einrichtung in PassKeel: ein Browserprofil pro Kunde, damit die Konten jedes Kunden in ihrem eigenen Bereich liegen und sich nie mit anderen vermischen.

## Das Problem mit einem Browser und vielen Konten

Google und Microsoft erlauben beide, sich in einem Browser bei mehreren Konten anzumelden. Das funktioniert, bis es nicht mehr funktioniert:

- **Das falsche Konto öffnet sich.** Sie klicken auf einen Link zu einem Kundendokument, und es öffnet sich mit Ihrem anderen Konto, das keinen Zugriff hat. Sie beantragen Zugriff bei sich selbst, wechseln das Konto oder öffnen ein privates Fenster.
- **„Mit Google anmelden“ wählt das falsche Konto.** Das Tool eines Kunden bietet an, Sie mit dem zuletzt gesehenen Konto anzumelden, und das gehört womöglich einem anderen Kunden.
- **Microsoft-Mandanten geraten durcheinander.** Teams, Outlook im Web und SharePoint merken sich jeweils einen Mandanten. Der Wechsel zwischen zwei Kunden bedeutet Abmelden und erneutes Anmelden, manchmal jedes Mal mit einer neuen 2FA-Abfrage.
- **Dateien landen am falschen Ort.** Downloads, die Liste der zuletzt verwendeten Dateien und der Verlauf mischen alle Kunden, ebenso alles, was Sie versehentlich einfügen oder hochladen.

Nichts davon ist dramatisch, aber es kostet mehrmals am Tag ein paar Minuten, und der letzte Punkt kann das Vertrauen eines Kunden kosten.

## Ein Profil pro Kunde

Ein PassKeel-**Profil** ist ein eigener Browser mit eigenen Cookies, eigenem Verlauf, gespeicherten Anmeldungen, Erweiterungen und Proxy. Was Sie in einem Profil tun, taucht nie in einem anderen auf. Die Lösung ist also einfach: Geben Sie jedem Kunden ein Profil und melden Sie sich nur dort bei dessen Konten an.

Um eines anzulegen, öffnen Sie **Browser profiles** und wählen **New browser profile** (oder drücken <kbd>N</kbd>). Nur der Name ist Pflicht. Ein paar Entscheidungen lohnen sich von Anfang an:

- **Name**: so, dass Sie ihn suchen können, zum Beispiel `Kunde – Acme` oder `Acme (M365)`.
- **Group**: Eine Gruppe pro Kunde passt gut, wenn ein Kunde mehr als ein Profil braucht, etwa eines für seinen Workspace und eines für ein Shop-Backend, auf das Sie Zugriff haben. Sonst nutzen Sie eine Gruppe wie `Kunden` und legen private Profile in eine andere.
- **Tags**: so viele Sie möchten, zum Beispiel `google`, `m365`, `retainer`.
- **Proxy**: Die meisten Freiberufler brauchen keinen. Ohne Proxy nutzt ein Profil Ihre eigene Verbindung, und die kennen die Anmeldesysteme Ihrer Kunden bereits. Nutzen Sie einen Proxy nur, wenn ein Kunde Sie bittet, sich über eine Adresse zu verbinden, die er Ihnen gegeben hat.

Wählen Sie dann **Create and open**, melden Sie sich im neuen Fenster beim Google- oder Microsoft-Konto des Kunden an, und das war’s. Beim nächsten Mal öffnet sich das Profil bereits angemeldet, und alle anderen Profile bleiben außen vor.

## Kleinigkeiten, die jeden Tag Zeit sparen

**Startseiten.** Auf dem Tab **General** des Profils, unter **When it opens**, ist **Continue where I left off** voreingestellt: Sie bekommen die Tabs vom letzten Mal zurück. Wenn Sie lieber feste Seiten möchten, wählen Sie **Open start pages** und tragen sie ein, eine pro Zeile: die Post des Kunden, den Kalender, ein Projektboard und einen geteilten Ordner. Jedes Mal, wenn Sie diesen Kunden öffnen, sind dieselben Seiten da.

**Notizen.** Die Notizen eines Profils erscheinen, wenn Sie in der Liste mit der Maus über den Namen fahren. Nutzen Sie sie für das, wonach Sie sonst in Ihren Mails suchen würden: wer Ihr Ansprechpartner ist, an welchem Projekt Sie arbeiten, wann der Vertrag endet. Passwörter gehören nicht hinein; Anmeldung und 2FA Ihrer Konten bleiben so, wie der Kunde sie eingerichtet hat.

**Erweiterungen pro Kunde.** Manche Kunden bitten Sie, ihren Passwortmanager oder eine Zeiterfassung zu nutzen. Fügen Sie sie einmal zur **Extensions**-Bibliothek hinzu und weisen Sie sie dem Profil oder der Gruppe dieses Kunden zu, damit sie nur dort geladen wird. Der Passwortmanager eines Kunden sieht dann nur die Websites dieses Kunden.

**Suche.** Drücken Sie auf dem Bildschirm Browser profiles <kbd>/</kbd> oder <kbd>Strg</kbd>+<kbd>F</kbd> und tippen Sie einen Teil eines Namens, einer Notiz oder eines Tags. Bei fünfzehn Kunden ist das schneller als Scrollen.

## Kundenkonten auf Ihrem Computer schützen

Kunden vertrauen Ihnen den Zugang zu ihren Systemen an. Ein paar Gewohnheiten helfen, dieses Vertrauen zu verdienen:

- **Profile mit echtem Zugriff sperren.** Schalten Sie **Lock with PIN** auf dem Tab **Security** des Profils ein. Seine Cookies und gespeicherten Anmeldungen werden verschlüsselt, und zum Öffnen ist Ihre PIN nötig. Nach der Eingabe fragt PassKeel 5 Minuten lang nicht erneut, sodass es nicht stört, wenn Sie mehrere öffnen. Nutzen Sie das für Admin-Konten, Zugriff auf Abrechnungen und alles, wo Geld dahintersteht.
- **Ausblenden, was andere nicht sehen sollen.** Wenn gelegentlich jemand anderes Ihren Computer nutzt, erscheinen ausgeblendete Profile erst nach Eingabe Ihrer PIN in der Liste. Siehe [Profile auf gemeinsam genutzten Computern sperren und ausblenden](/de/blog/lock-and-hide-profiles-on-shared-computers).
- **Die Regeln des Kunden einhalten.** Verlangt ein Kunde ein verwaltetes Gerät oder ein Firmen-VPN für seine Systeme, ändert ein Browserprofil daran nichts. PassKeel hält Konten auf Ihrem Computer getrennt; es ersetzt nicht die Sicherheit des Kunden.

## Wenn ein Projekt endet

Hier zahlen sich getrennte Profile ein zweites Mal aus. Wenn ein Vertrag endet:

1. Melden Sie sich in diesem Profil von den Konten des Kunden ab und sagen Sie dem Kunden Bescheid, damit er Ihren Zugang auf seiner Seite entfernen kann.
2. Wählen Sie das Profil aus und dann **Move to trash**. 30 Tage lang lässt es sich wiederherstellen, falls der Kunde mit einer kleinen Änderung zurückkommt.
3. Wenn Sie sicher sind, wählen Sie im Papierkorb **Delete forever**. Cookies, Anmeldungen und Browserdaten werden von Ihrem Computer gelöscht und, wenn Sie Sync nutzen, auch aus der Cloud Ihres Kontos.

Keine verirrten Cookies in Ihrem Alltagsbrowser, keine alten Kunden-Tabs im Verlauf, kein „welches Konto war das noch“ sechs Monate später.

## Was PassKeel nicht tut

Damit die Grenzen klar sind: PassKeel speichert keine Passwörter Ihrer Kunden und füllt sie nicht aus, verwaltet keine 2FA und ist kein VPN. Es verbirgt Sie nicht vor dem Anmeldesystem eines Kunden, und das sollten Sie auch nicht wollen: Der Kunde soll immer wissen, wer sein Konto nutzt. Es hält einfach die Sitzungen jedes Kunden in einem eigenen Browser, sodass Sie immer in dem Konto angemeldet sind, das Sie meinen.

## Wie viele Profile brauchen Sie?

Zählen Sie Ihre Kunden, rechnen Sie ein oder zwei Profile für sich selbst dazu und vergleichen Sie mit den [Preisen](/de/pricing). Der Free-Tarif fasst 5 Profile, das reicht bereits für Freiberufler mit drei oder vier festen Kunden; Solo fasst 50 und bringt verschlüsselte Synchronisierung mit. Jeder Tarif enthält den Anti-Detect-Browser, Proxys, Erweiterungen und Mails.

Wenn Sie auch Ihr eigenes berufliches und privates Surfen auf demselben Laptop trennen möchten, zeigt [Beruflich und privat auf einem Laptop](/de/blog/work-and-personal-on-one-laptop) diese Seite.

## Erste Schritte

[Laden Sie PassKeel](/de/download) aus dem Microsoft Store herunter und folgen Sie dann [Ihr erstes Profil](/de/docs/getting-started/first-profile). Legen Sie ein Profil für den Kunden an, bei dem Sie der Kontowechsel am meisten nervt, und schauen Sie, wie die Woche läuft.
