---
title: 'Profile auf anderen Computern'
nav: 'Auf anderen Computern'
slug: profiles/other-computers
description: 'Ein Profil behält seine Identität, auch seine Grafikkarte, wenn es auf einem anderen Ihrer Computer oder dem eines Teammitglieds geöffnet wird. Was sich ändert, was nicht und was Sie prüfen sollten.'
keywords: 'other computer different hardware gpu graphics card identity laptop desktop vm remote desktop teammate move profile fit this monitor screen operating system anderer computer andere hardware grafikkarte identität teammitglied monitor bildschirm betriebssystem'
---

Mit dem [Cloud-Sync](/docs/sync/how-it-works) kann dasselbe Profil auf Ihrem Desktop-Computer, Ihrem Laptop oder dem Computer eines Teammitglieds geöffnet werden. Websites sollten jedes Mal **dasselbe Gerät** sehen; deshalb behält ein Profil seine Identität, wo immer es geöffnet wird.

## Was gleich bleibt

Alles im [Fingerprint](/docs/profiles/fingerprint) des Profils reist mit und ändert sich auf einem anderen Computer nicht: die Browseridentität, der Bildschirm, die Hardwarewerte, Schriften, Zeitzone, Sprachen, Standort und die **Grafikkarte**, die es meldet. Auch Cookies, Anmeldungen, Tabs und Erweiterungsdaten kommen mit.

## Eine andere Grafikkarte

Hat der andere Computer eine Grafikkarte eines anderen Herstellers (zum Beispiel NVIDIA statt Intel) oder gar keinen Grafiktreiber (eine virtuelle Maschine oder eine Remotedesktop-Sitzung), öffnet sich das Profil trotzdem und **meldet weiterhin seine eigene Grafikkarte**. PassKeel teilt Ihnen mit:

> This profile was made on a computer with Intel GPU and this one has NVIDIA GPU. The profile still shows its Intel GPU to websites, but canvas, WebGL and WebGPU drawings come from this computer's GPU and come out a little different from before.
>
> (Dieses Profil wurde auf einem Computer mit Intel-GPU erstellt, dieser hat eine NVIDIA-GPU. Das Profil zeigt Websites weiterhin seine Intel-GPU, aber Canvas-, WebGL- und WebGPU-Zeichnungen stammen von der GPU dieses Computers und fallen etwas anders aus als bisher.)

Was das in der Praxis bedeutet:

- Namen und Kennungen bleiben gleich; Websites, die den Namen der Grafikkarte lesen, sehen den gewohnten.
- Die Pixel von Zeichnungen außerhalb des Bildschirms stammen von der echten Hardware. Eine Website, die das genaue Ergebnis einer Zeichnung mit dem der Vorwoche vergleicht, sieht daher eventuell einen kleinen Unterschied, wie nach einem Treiberupdate.
- Ohne Grafiktreiber zeichnen Seiten außerdem langsamer.

<div class="pk-note pk-tip">

Öffnen Sie die wichtigsten Profile meist auf derselben Art von Computer und nutzen Sie andere Computer nur gelegentlich. Arbeiten Sie über Remotedesktop, öffnen Sie Profile nach Möglichkeit direkt am Computer, damit die echte Grafikkarte genutzt wird.

</div>

Dafür ist der Keel-Browser r4 oder neuer nötig, den aktuelle PassKeel-Versionen enthalten. Mit einer älteren Browserversion verweigert PassKeel das Öffnen des Profils auf anderer Grafikhardware und bittet Sie, den Browser zu aktualisieren (**Settings > Browser**, Einstellungen > Browser).

## Ein anderes Betriebssystem

Ein Profil öffnet sich nur auf einem Computer mit dem System, für das es erstellt wurde: Ein Windows-Profil kann nicht auf einem Mac geöffnet werden, wo Schriften, Grafik und Scrollleisten es verraten würden. PassKeel nennt die Computer, die es öffnen können: „Computers of yours that can open it: …“ (Ihre Computer, die es öffnen können: …).

macOS-Profile können unter Windows geöffnet werden (mit den Einschränkungen bei Schriften und Grafik, die unter [Fingerprint-Einstellungen](/docs/profiles/fingerprint#operating-system-device) beschrieben sind).

## Ein anderer Monitor

Das Profil behält seine Bildschirmgröße. Ist der Monitor des neuen Computers kleiner, füllt ein maximiertes Fenster den Bildschirm, den das Profil angibt, eventuell nicht aus oder geht darüber hinaus. Nutzen Sie das Profil künftig vor allem auf dem neuen Computer, wählen Sie auf dem Tab „Fingerprint“ **Fit this monitor** (An diesen Monitor anpassen): Es übernimmt Größe und Skalierung dieses Monitors und ändert sonst nichts.

## Computer mit zwei Grafikkarten

Bei Laptops mit integrierter und dedizierter Grafik können Sie wählen, welche der Browser nutzt: **Settings > Browser > Graphics processor** (Grafikprozessor), **High performance** (Höchstleistung) oder **Power saving** (Energiesparen). Das gilt für Profile, die ab dann geöffnet werden. Behalten Sie dieselbe Einstellung bei wie beim Anlegen Ihrer Profile.

## Ein Profil auf einem anderen Computer öffnen

Was passiert, wenn das Profil auf dem ersten Computer noch geöffnet ist, lesen Sie unter [Übergabe zwischen Computern](/docs/sync/hand-over).
