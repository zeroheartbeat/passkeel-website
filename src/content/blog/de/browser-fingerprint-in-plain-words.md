---
title: 'Was ein Browser-Fingerprint ist, einfach erklärt, und was getrennte Profile daran ändern können'
description: 'Browser-Fingerprints verständlich erklärt: was Websites sehen, warum das Löschen von Cookies nichts daran ändert und wo getrennte Profile helfen.'
date: 2026-12-14
tags: ['explainer', 'fingerprints']
---

Sie löschen Ihre Cookies, öffnen ein privates Fenster und besuchen eine Website, die Sie kennen. Trotzdem scheint sie Ihren Computer wiederzuerkennen. Ein möglicher Grund ist Ihr **Browser-Fingerprint**.

Dieser Beitrag richtet sich an alle, die den Begriff schon gehört haben und ohne Informatikstudium wissen möchten, was er bedeutet. Er erklärt, was ein Fingerprint ist, was er nicht ist und, genauso wichtig, was getrennte Profile für Ihre Privatsphäre leisten können und was nicht.

## Ein Auto ohne Kennzeichen wiedererkennen

Stellen Sie sich einen Parkwächter vor, der nie Kennzeichen notiert. Ihr Auto erkennt er trotzdem: Es ist der blaue Kombi mit Dachträger, verbeulter Stoßstange und Kindersitz auf der Rückbank. Viele Autos sind blau. Viele haben einen Dachträger. Nur sehr wenige haben alle vier Merkmale zugleich.

Ein Browser-Fingerprint funktioniert genauso. Wenn Sie eine Seite öffnen, beantwortet Ihr Browser viele kleine Fragen, damit die Seite richtig funktioniert:

- Welcher Browser ist das, und in welcher Version?
- Windows oder macOS?
- Wie groß ist der Bildschirm, und wie stark ist er skaliert?
- Welche Grafikkarte zeichnet die Seite?
- Welche Schriftarten sind installiert?
- Welche Sprachen lesen Sie, und in welcher Zeitzone sind Sie?

Jede Antwort für sich ist harmlos und trifft auf Millionen Menschen zu. Zusammen beschreiben sie Ihr Gerät recht genau. Diese Beschreibung ist der Fingerprint.

## Was ihn von einem Cookie unterscheidet

Ein **Cookie** ist ein Zettel, den eine Website in Ihrem Browser hinterlässt. Beim nächsten Besuch gibt der Browser den Zettel zurück, und die Website weiß, dass Sie es sind. Cookies können Sie ansehen, löschen und blockieren.

Ein **Fingerprint** wird gar nicht auf Ihrem Computer gespeichert. Es gibt nichts zu löschen, denn die Website ermittelt ihn bei jedem Besuch neu aus den Antworten Ihres Browsers.

Das erklärt zwei häufige Überraschungen:

- **Cookies zu löschen ändert ihn nicht.** Sie sind überall abgemeldet, aber Bildschirm, Schriftarten und Grafikkarte sind dieselben wie zuvor.
- **Ein privates Fenster ändert meist nicht viel daran.** Private Fenster vergessen Verlauf und Cookies, sobald Sie sie schließen. Sie laufen auf demselben Computer mit demselben Browser. Manche Browser begrenzen, was Websites auslesen können, aber ein privates Fenster ist kein neues Gerät.

Ihre **IP-Adresse** ist wieder etwas anderes. Sie gehört zu Ihrer Internetverbindung, nicht zu Ihrem Browser. Websites sehen sie neben dem Fingerprint, und sie verrät ungefähr, wo Sie sind.

## Er dient nicht nur dem Tracking

Fingerprints haben einen schlechten Ruf, zum Teil zu Recht: Sie können dazu dienen, Menschen für Werbung über Websites hinweg zu verfolgen, ohne sie klar zu fragen. Es gibt aber auch ganz normale Zwecke:

- **Schutz Ihres Kontos.** Wenn Ihre Bank oder Ihr E-Mail-Anbieter eine „Anmeldung von einem unbekannten Gerät“ meldet, wurde oft das Gerät mit denen verglichen, die Sie sonst verwenden.
- **Bots fernhalten**, etwa von Registrierungsformularen und Kommentarbereichen.
- **Seiten passend anzeigen**, denn eine Website braucht Bildschirmgröße und Sprache, um Ihnen die richtige Version zu zeigen.

Das Ziel ist also nicht, keinen Fingerprint zu haben. Jeder Browser hat einen. Die nützliche Frage lautet: **Welche Ihrer Aktivitäten teilen sich denselben?**

## Was getrennte Profile leisten können

Ein PassKeel-Profil ist ein eigener Browser mit eigenen Cookies, eigenem Verlauf, eigenen gespeicherten Anmeldungen, eigenen Erweiterungen und einer eigenen Geräteidentität. Der Fingerprint entsteht zusammen mit dem Profil, als glaubwürdiger Satz zusammenpassender Werte, und bleibt bei jedem Öffnen des Profils gleich.

Für die alltägliche Privatsphäre hat das drei Vorteile.

**Es hält Lebensbereiche getrennt.** Angenommen, Sie nutzen ein Profil für private Konten, eines für die Arbeit und eines für einen kleinen Hobby-Shop. Eine Website, die Sie im Hobby-Profil besuchen, findet dort keine Cookies aus Ihrem Privatleben, und das Gerät, das sie sieht, ist nicht das Ihres privaten Profils.

**Es entfernt versehentliche Verbindungen.** Mit einem Browser für alles verknüpfen gemeinsame Cookies und ein gemeinsames Gerät unbemerkt Dinge, die Sie nie verknüpfen wollten. Getrennte Profile beseitigen diese Verbindungen.

**Es bleibt beständig.** Manche Werkzeuge ändern den Fingerprint bei jedem Besuch. Das klingt nach Privatsphäre, doch ein Gerät, das jedes Mal anders ist, fällt auf, und Websites, die Ihr Konto schützen, bitten Sie womöglich immer wieder um eine Bestätigung. Ein beständiges Profil wirkt wie das, was es sein soll: dasselbe Gerät, das wiederkommt. Die Gründe erklären wir in [Browser-Fingerprints: warum Stimmigkeit mehr bringt als Zufall](/de/blog/fingerprint-consistency).

## Was getrennte Profile nicht leisten können

Dieser Teil ist wichtiger als die Werbung jedes Datenschutz-Werkzeugs, unsere eingeschlossen.

- **Sie machen Sie nicht anonym.** Wenn Sie sich mit Ihrem Namen anmelden, kennt die Website Ihren Namen. Keine Fingerprint-Einstellung ändert das.
- **Sie verbergen allein nicht Ihre IP-Adresse.** Ohne Proxy oder VPN nutzt jedes Profil Ihre eigene Internetverbindung, und Websites sehen bei allen dieselbe IP-Adresse. PassKeel ist kein VPN und verkauft keine Proxys. Sie können einem Profil einen Proxy geben, den Sie bereits haben.
- **Sie trennen nicht, was Sie selbst verbinden.** Wenn Sie dieselbe E-Mail-Adresse, Telefonnummer oder Zahlungskarte in zwei Profilen verwenden oder sich in beiden beim selben Konto anmelden, kann die Website sie verknüpfen.
- **Sie machen nichts ungeschehen.** Was eine Website bereits über Sie weiß, bleibt bei dieser Website.
- **Sie blockieren keine Werbung und keine Tracker.** Ein Profil hält seine Tracker von Ihren anderen Profilen fern. Zum Blockieren fügen Sie dem Profil einen Inhaltsblocker als Erweiterung hinzu.
- **Sie sind kein Weg, Regeln zu umgehen.** Erlaubt eine Website nur ein Konto pro Person, gilt das auch weiterhin für Sie. Profile sind für Konten gedacht, zu denen Sie berechtigt sind.

Seien Sie vorsichtig bei Produkten, die „100 % unerkennbar“ oder „völlig anonym“ versprechen. Das kann niemand ehrlich versprechen.

## Kleine Gewohnheiten, die mehr helfen als Einstellungen

Sie müssen keine einzige Fingerprint-Einstellung ändern, um davon zu profitieren. Die meisten tun es nie. Wichtiger sind diese Gewohnheiten:

1. **Entscheiden Sie, was zusammengehört**, und geben Sie jeder Gruppe ein Profil. Zwei oder drei genügen den meisten.
2. **Bleiben Sie im richtigen Profil.** Öffnen Sie private E-Mails immer im privaten Profil. Eine einzige Anmeldung am falschen Ort verbindet zwei Gruppen wieder.
3. **Installieren Sie nur die Erweiterungen, die Sie brauchen**, und zwar je Profil. Eine Erweiterung kann oft die Seiten lesen, die Sie besuchen.
4. **Lassen Sie den erzeugten Fingerprint, wie er ist.** Die Werte wurden passend zueinander gewählt; eine Änderung von Hand kann Widersprüche erzeugen.
5. **Nutzen Sie starke Passwörter und die Anmeldung in zwei Schritten.** Sie schützen Ihre Konten weit besser als jeder Fingerprint.

Wenn Sie Ihren eigenen Fingerprint sehen möchten: Die kostenlose Seite „Cover Your Tracks“ der Electronic Frontier Foundation zeigt, was Ihr alltäglicher Browser verrät.

## Wann Sie das nicht brauchen

Wenn Sie nur eine Gruppe von Konten haben und einfach weniger verfolgende Werbung möchten, sind ein guter Inhaltsblocker und der Tracking-Schutz Ihres Browsers der bessere erste Schritt. Wenn Sie nur zwei Anmeldungen nebeneinander möchten, reichen vielleicht die kostenlosen Profile Ihres jetzigen Browsers. Unser Vergleich von [Browserprofilen, Chrome-Profilen und Firefox-Containern](/de/blog/profiles-vs-chrome-profiles-vs-firefox-containers) zeigt, was jedes davon wirklich trennt.

Eine eigene Geräteidentität lohnt sich, wenn Ihre Konten zu verschiedenen Lebensbereichen oder zu verschiedenen Menschen gehören und das auch so bleiben soll.

## Erste Schritte

PassKeel ist für 5 Profile kostenlos, mit Proxys und Erweiterungen. Installieren Sie es über die [Download-Seite](/de/download) aus dem Microsoft Store, wählen Sie **New browser profile**, geben Sie einen Namen ein und öffnen Sie das Profil. Für den Fingerprint müssen Sie nichts einrichten.

Wenn Sie neugierig sind, öffnen Sie den Editor des Profils und wählen **Fingerprint**. Die Zeile ganz oben beschreibt das Gerät, das dieses Profil Websites zeigt. Was die einzelnen Werte bedeuten, steht unter [Fingerprint-Einstellungen](/de/docs/profiles/fingerprint); durch den Rest führt Sie [Ihr erstes Profil](/de/docs/getting-started/first-profile).
