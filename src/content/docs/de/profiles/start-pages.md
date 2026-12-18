---
title: 'Startseiten und Sitzungen'
nav: 'Startseiten'
slug: profiles/start-pages
description: 'Legen Sie fest, ob ein Profil dort weitermacht, wo Sie aufgehört haben, oder feste Startseiten öffnet, und wie Sitzungen mit dem Sync mitreisen.'
keywords: 'start pages continue where I left off restore session tabs when it opens startup urls startseiten weitermachen sitzung wiederherstellen tabs beim öffnen'
---

Jedes Profil bestimmt selbst, was es beim Öffnen zeigt. Legen Sie das im Editor auf dem Tab **General** (Allgemein) unter **When it opens** (Beim Öffnen) fest.

## Dort weitermachen, wo Sie aufgehört haben (Standard)

**Continue where I left off** (Dort weitermachen, wo ich aufgehört habe) öffnet die Fenster und Tabs vom letzten Mal wieder. Das funktioniert, egal ob Sie das Browserfenster selbst geschlossen oder in PassKeel **Close** gewählt haben, und es ist die Standardeinstellung für jedes Profil.

Da geöffnete Fenster und Tabs zu den synchronisierten Daten des Profils gehören, funktioniert das Weitermachen auch auf Ihren anderen Computern: Öffnen Sie das Profil auf Ihrem Laptop, und Sie erhalten die Tabs, die Sie auf Ihrem Desktop-Computer offen gelassen haben.

## Startseiten öffnen

Wählen Sie **Open start pages** (Startseiten öffnen) und tragen Sie die Adressen unter **Start pages** (Startseiten) ein, eine pro Zeile:

```
https://sellercentral.amazon.de
https://mail.example.com
```

Bei jedem Öffnen öffnet das Profil diese Seiten, unabhängig davon, was vorher geöffnet war.

<div class="pk-note pk-tip">

Mit **Continue where I left off** werden eingetragene Startseiten trotzdem einmal genutzt: beim allerersten Öffnen des Profils, wenn es noch keine Sitzung zum Wiederherstellen gibt. Das ist praktisch für Profile, die aus einer Vorlage oder einem Import entstanden sind.

</div>

## Das erste Öffnen eines neuen Profils <span id="the-first-open-of-a-new-profile"></span>

Ein neues Browserprofil ohne eigene Startseiten öffnet beim ersten Mal den [Fingerprint-Test von PassKeel](/fingerprint-check). So sehen Sie, was Websites sehen (sein Gerät, seinen Standort, seine Zeitzone und Sprachen), bevor Sie sich irgendwo anmelden. Ab dem zweiten Öffnen folgt das Profil wie gewohnt seiner Einstellung **When it opens**. Automatisierungsläufe öffnen den Test nie.

## Tipps

- Importierte Profile behalten die Startseiten aus der Importdatei.
- Vorlagen behalten Startseiten, sodass jedes Profil aus einer Vorlage mit denselben Seiten startet.
- Aus Skripten: Das Feld `onOpen` des Profils ist `restore` oder `startPages`, und `startUrls` enthält die Liste. Siehe die [Endpunkt-Referenz](/docs/reference/api#profiles).
