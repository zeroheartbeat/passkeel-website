---
title: 'Audit-Protokoll des Teams und Aktivitätsprotokoll'
nav: 'Audit- und Aktivitätsprotokoll'
slug: teams/activity-log
description: 'Das Audit-Protokoll des Teams zeigt, wer eingeladen, geteilt, übertragen und Rollen geändert hat. Das Aktivitätsprotokoll zeigt, was auf diesem Computer getan wurde, auch durch Skripte.'
keywords: 'audit log activity log history who did what export csv json team events security log audit-protokoll aktivitätsprotokoll verlauf wer hat was getan exportieren team ereignisse sicherheitsprotokoll'
---

PassKeel führt zwei Protokolle.

## Das Audit-Protokoll des Teams

**Team > Audit log** (Audit-Protokoll) listet auf, was in einem Team passiert ist. Nur **Owner und Admins** können es sehen.

Jeder Eintrag nennt, **What** (was) passiert ist, auf welchem **Computer** und **When** (wann). Es zeichnet auf:

- das Anlegen oder Umbenennen des Teams,
- gesendete, zurückgezogene oder abgelehnte Einladungen; Mitglieder, die beitreten, austreten oder entfernt werden; Rollenänderungen,
- Team-Schlüssel, die Mitgliedern übergeben und ersetzt wurden,
- die Übergabe des Teams an einen neuen Owner,
- geteilte oder nicht mehr geteilte Profile und Gruppen sowie Änderungen an Rechten,
- angebotene, empfangene oder gesendete Übertragungen und Profile, die ins Team oder aus dem Team verschoben wurden.

Durchsuchen Sie das Protokoll, oder nutzen Sie **Export as CSV** (Als CSV exportieren), um eine Kopie aufzubewahren oder es anderswo auszuwerten. Die App zeigt die neuesten 200 Einträge.

Unsere Server zeichnen für das Team außerdem auf, welcher Computer und welche Netzwerkadresse die Sperre jedes Profils übernommen und freigegeben haben, damit Owner Fragen wie „Wer hatte es geöffnet?“ mit dem Support klären können.

![Das Audit-Protokoll des Teams listet auf, wer ein Profil geteilt, eine Rolle geändert, jemanden eingeladen und das Team angelegt hat, mit Uhrzeiten und Computern.](../../../../assets/shots/app/team-audit.webp)

## Das Aktivitätsprotokoll auf diesem Computer

**Settings > Activity log** (Einstellungen > Aktivitätsprotokoll) listet auf, „what was done on this computer“ (was auf diesem Computer getan wurde): geöffnete und geschlossene Profile (von Ihnen in der App oder von einem Skript über die API), exportierte Cookies, angelegte oder gelöschte API-Schlüssel, geänderte Einstellungen, erstellte Support-Pakete und mehr. Filtern Sie nach Bereich und Zeitraum.

- Es wird nur auf diesem Computer geführt; es wird weder synchronisiert noch hochgeladen.
- „The list shows the newest 5,000 entries; older ones stay in the log file.“ (Die Liste zeigt die neuesten 5.000 Einträge; ältere bleiben in der Protokolldatei.)
- Exportieren Sie es als CSV oder JSON.

<div class="pk-note pk-tip">

Das Aktivitätsprotokoll zeigt, ob eine Aktion aus der App oder aus einem Skript kam. Nutzen mehrere Skripte die lokale API, geben Sie jedem einen eigenen [API-Schlüssel](/docs/local-api#api-keys) mit einer klaren Bezeichnung, damit Sie ein Werkzeug sperren können, ohne die anderen zu stoppen.

</div>

![Das Aktivitätsprotokoll mit jüngsten Ereignissen wie Profilen, die von der App oder einem Skript geöffnet wurden, exportierten Cookies und einem angelegten API-Schlüssel.](../../../../assets/shots/app/activity-log.webp)
