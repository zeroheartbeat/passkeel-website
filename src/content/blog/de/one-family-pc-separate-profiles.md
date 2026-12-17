---
title: 'Ein Familien-PC: So bleiben die Konten jeder Person ihre eigenen'
description: 'Wie ein Haushalt, der sich einen Windows-PC teilt, mit PassKeel die Anmeldungen aller getrennt hält: eigene Konten, PIN-Sperre, ausgeblendete Profile und Abmelden.'
date: 2026-12-16
tags: ['security', 'guides']
---

In vielen Haushalten gibt es einen Computer, den alle nutzen. Die Partnerin bezahlt darauf die Rechnungen, der erwachsene Sohn prüft sein Bankkonto und seine Uni-E-Mails, ein Mitbewohner betreibt abends einen kleinen Onlineshop. Alle bleiben auf ihren eigenen Websites angemeldet, und früher oder später öffnet jemand den Browser und landet im Posteingang eines anderen.

Dieser Beitrag ist für solche Haushalte. Er zeigt, wie Sie PassKeel einrichten, damit die Anmeldungen jeder Person auf einem gemeinsamen PC ihre eigenen bleiben, welcher Schutz gegen welches Risiko hilft und wo die Grenzen liegen. Es geht nicht darum, andere zu überwachen oder zu kontrollieren, sondern darum, allen einen eigenen Bereich auf einem gemeinsamen Computer zu geben.

## Beginnen Sie, wenn möglich, bei Windows

Die stärkste Trennung auf einem Familien-PC bietet Windows selbst: **ein Windows-Konto pro Person**. PassKeel wird nur für Ihren Windows-Benutzer installiert, braucht keine Administratorrechte und speichert seine Daten im eigenen Ordner dieses Benutzers. Wenn sich also jede Person mit ihrem eigenen Windows-Konto anmeldet und PassKeel aus dem Microsoft Store installiert, hat jede ein vollständig getrenntes PassKeel, mit eigenen Profilen, Einstellungen und eigener Anmeldung.

Wenn Ihr Haushalt das umsetzen kann, tun Sie es. Geben Sie Administratorrechte nur den Personen, die sich um den Computer kümmern, und sperren Sie Windows, wenn Sie weggehen (Windows-Taste + L). Alles Weitere hilft trotzdem, baut aber darauf auf.

Viele Familien teilen sich jedoch eine einzige Windows-Anmeldung. Der Rest dieses Beitrags richtet sich vor allem an sie.

## Ein PassKeel-Konto pro Person

Wer PassKeel nutzt, hat ein PassKeel-Konto, und für den Free-Tarif braucht es keine Karte. Er umfasst bis zu **5 Profile** pro Konto, mit Proxys, Erweiterungen und PIN-Sperren; verschlüsselte Synchronisierung gibt es ab Solo. Für die meisten Menschen zu Hause reichen fünf getrennte Profile (Bank, E-Mail, Einkaufen, Arbeit und eines in Reserve) völlig aus.

Die einfache Regel lautet daher: **Jede Person legt ihr eigenes Konto an**, in der App mit **Create a free account** auf der Anmeldeseite, und meldet sich mit der eigenen E-Mail-Adresse und dem eigenen Passwort an.

Warum getrennte Konten statt eines gemeinsamen? Weil PassKeel Konten für Sie auseinanderhält. Wenn Sie unten im Menü **Sign out** wählen, bleiben Ihre Profile laut App auf diesem Computer, sind aber ausgeblendet, bis Sie sich wieder anmelden. Wer sich hier mit einem anderen Konto anmeldet, kann sie nicht sehen. Jedes Profil gehört zu genau einem Konto. Meldet sich Ihr Partner am selben PC mit seinem Konto an, sieht er seine Profile, nicht Ihre.

Beim Abmelden werden außerdem Ihre geöffneten Profile zuerst gespeichert und geschlossen (**Close and sign out**), sodass Sie keine laufende Sitzung für die nächste Person zurücklassen.

Aktivieren Sie auch **Two-step sign-in** (unter **Account**, Abschnitt **Security**). Dann kann sich selbst jemand, der Ihnen beim Eintippen des Passworts zugesehen hat, ohne den Code von Ihrem Telefon nicht auf einem anderen Computer in Ihr Konto einloggen.

## Warum ein gemeinsames Konto Personen nicht trennt

Es ist verlockend, ein PassKeel-Konto für die ganze Familie einzurichten und jeder Person ein Profil zu geben. Das ist bequem, hält die Personen aber nicht voneinander getrennt.

Die Schutzfunktionen von PassKeel nutzen **eine Konto-PIN**: eine 6-stellige PIN, die – so die App – jedes gesperrte Profil öffnet und ausgeblendete Profile anzeigt, auf all Ihren Computern. Innerhalb eines Kontos kann jeder, der diese PIN kennt, jedes gesperrte Profil öffnen. Es gibt keine eigene PIN für Mama und eine für Papa. Wenn die Konten jeder Person ihre eigenen bleiben sollen, braucht jede Person ein eigenes PassKeel-Konto und eine eigene PIN.

Ein gemeinsames Haushaltskonto kann trotzdem sinnvoll sein, für Dinge, die wirklich geteilt werden, etwa einen gemeinsamen Streamingdienst. Lassen Sie diese dort, und halten Sie persönliche Anmeldungen in persönlichen Konten.

## Lock with PIN für die wichtigen Profile

Auch im eigenen Konto sind manche Profile wichtiger als andere. Ihre Bank oder die Verwaltung Ihres Shops sollte sich nicht einfach öffnen, nur weil jemand darauf geklickt hat.

Öffnen Sie den Editor des Profils, gehen Sie zum Tab **Security** und aktivieren Sie **Lock with PIN**. Cookies und gespeicherte Anmeldungen des Profils werden verschlüsselt, und zum Öffnen ist Ihre PIN nötig. PassKeel fordert Sie beim ersten Mal mit **Create your PIN** dazu auf; Sie können sie auch unter **Settings > Security** festlegen oder ändern. Die PIN wird auf Ihrem Computer geprüft und nie an die Server von PassKeel gesendet.

Nach der Eingabe fragt PassKeel **5 Minuten** lang nicht erneut, sodass Sie mehrere gesperrte Profile nacheinander öffnen können. Dieses Zeitfenster endet vorzeitig, wenn Sie Windows sperren, sich abmelden oder das PassKeel-Fenster schließen.

Auch Raten bringt wenig. Ab der 5. falschen PIN in Folge gibt es eine Wartezeit vor dem nächsten Versuch, die bis auf 5 Minuten steigt, und nach 10 Fehlversuchen ist die PIN auf diesem Computer abgeschaltet, bis sie mit Ihrem Kontopasswort zurückgesetzt wird. Haben Sie sie selbst vergessen, legen Sie mit **Forgot PIN?** und Ihrem Kontopasswort eine neue fest, und nichts geht verloren.

## Hide für Profile mit privaten Namen

Manchmal verrät schon der Name eines Profils mehr, als Ihnen lieb ist: eine Jobsuche, ein Gesundheitsportal, eine geplante Überraschung. Aktivieren Sie im selben Tab **Security** die Option **Hide**. Das Profil verschwindet dann aus der Liste, der Suche und der API, bis Sie ausgeblendete Profile anzeigen.

Um ausgeblendete Profile zu sehen, wählen Sie **⋯ > Show hidden profiles…** und geben Ihre PIN ein. Sie verschwinden von selbst wieder, wenn Windows gesperrt wird, nach 10 Minuten ohne Nutzung, beim Abmelden und wenn PassKeel geschlossen wird. Wenn Sie den Computer gleich weitergeben, erledigt **Hide hidden profiles now** unter **Settings > Security** das sofort.

Die App ist ehrlich, was die Grenze angeht, und wir auch: Ausblenden ist keine Verschlüsselung, es hält das Profil nur aus dem Blickfeld. Sperren Sie es mit Ihrer PIN, um seine Daten zu schützen. Für alles Private nutzen Sie beides.

## Close when idle, für die Momente, in denen man es vergisst

Jeder verlässt den Computer einmal in Eile. Ein gesperrtes Profil, das noch geöffnet ist, ist offen. **Close when idle**, ebenfalls im Tab **Security**, schließt ein Profil, das niemand nutzt, nach 5, 15 (Standard), 30 oder 60 Minuten oder einer selbst gewählten Zeit. Eine Minute vorher bietet ein Hinweis **Keep open** an. Zusammen mit einer Sperre heißt das: Beim nächsten Mal braucht das Profil wieder Ihre PIN.

## Bewusst etwas teilen

Manchmal soll ein Familienmitglied tatsächlich eines Ihrer Profile nutzen, zum Beispiel das Konto beim Stromanbieter des Haushalts. Statt das Passwort weiterzugeben, können Sie das Profil mit dessen PassKeel-Konto teilen: Wählen Sie **Share…**, fügen Sie die E-Mail-Adresse hinzu und belassen Sie die Berechtigung bei **Open**. Das Profil muss synchronisiert sein, damit es geteilt werden kann; dafür brauchen Sie Solo oder einen höheren Tarif. Die andere Person öffnet es dann aus ihrem eigenen Konto, und Sie können die Freigabe später beenden.

Die App warnt hier zu Recht: Wer ein Profil öffnen kann, kann mit etwas Aufwand seine Cookies kopieren. Teilen Sie nur mit Menschen, denen Sie vertrauen. In einer Familie ist das meist kein Problem, aber gut zu wissen. Die [Anleitung zum Teilen](/docs/teams/sharing) enthält die Einzelheiten.

## Was diese Einrichtung nicht leisten kann

Um die Grenzen klar zu benennen:

- **Sie ist keine Kindersicherung.** PassKeel filtert keine Websites und begrenzt keine Bildschirmzeit. Nutzen Sie dafür die Werkzeuge von Windows und Ihrem Router.
- **Dieselbe Windows-Anmeldung ist eine schwächere Wand.** Wenn alle ein Windows-Konto nutzen, kann alles, was unter diesem Benutzer läuft, dieselben Dateien und Schlüssel erreichen. Sperren schützen vor einer Person an der Tastatur, nicht vor Schadsoftware. Getrennte Windows-Konten sind besser.
- **Ein offenes Profil an einem leeren Schreibtisch ist offen.** Sperren Sie Windows, wenn Sie weggehen.
- **Es ist kein VPN** und macht niemanden anonym. Es hält Cookies und Anmeldungen getrennt.

## Eine Einrichtung für einen gemeinsamen Familien-PC

1. Geben Sie, wenn möglich, jeder Person ein eigenes Windows-Konto. Andernfalls teilen Sie eines und folgen den Schritten unten.
2. Jede Person legt ihr eigenes PassKeel-Konto an und aktiviert die Zwei-Schritt-Anmeldung.
3. Jede Person legt ihre PIN unter **Settings > Security** fest.
4. Sperren Sie die Profile mit Geld oder privater Post; blenden Sie die mit privaten Namen aus und sperren Sie diese ebenfalls.
5. Aktivieren Sie **Close when idle** für gesperrte Profile.
6. Wenn Sie fertig sind, wählen Sie **Sign out** oder sperren zumindest Windows.

Mehr zu denselben Schutzfunktionen finden Sie unter [Sperren, ausblenden und abmelden an gemeinsam genutzten Computern](/blog/lock-and-hide-profiles-on-shared-computers), [Arbeit und Privates auf einem Laptop trennen](/blog/work-and-personal-on-one-laptop) und in der Dokumentation zu [PIN-gesperrten und ausgeblendeten Profilen](/docs/profiles/protection).

## Erste Schritte

PassKeel ist kostenlos nutzbar, und der Free-Tarif enthält 5 Profile. [Holen Sie es aus dem Microsoft Store](/download), legen Sie Ihr Konto an und erstellen Sie Ihr erstes Profil. Zeigen Sie dann den anderen im Haushalt, wie es geht, damit jede Person einen eigenen Bereich hat.
