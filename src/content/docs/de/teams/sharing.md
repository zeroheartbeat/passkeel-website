---
title: 'Teilen, Rechte und Übertragungen'
nav: 'Teilen und Übertragungen'
slug: teams/sharing
description: 'Teilen Sie Profile und Gruppen mit Teammitgliedern oder jedem PassKeel-Konto, wählen Sie Rechte (Open, Edit settings, See proxy password, Export data and automate), beenden Sie die Freigabe, übertragen Sie Profile und verschieben Sie sie zwischen Workspaces.'
keywords: 'share profile permissions open edit settings see proxy password export data and automate group share shared with me outside workspace transfer move workspace stop sharing access tab profil teilen rechte freigabe gruppe teilen mit mir geteilt übertragung workspace verschieben freigabe beenden zugriff'
---

## Profil teilen

Sie können ein Profil von diesen Stellen aus teilen:

- im Zeilenmenü oder per Rechtsklick: **Share…** (Teilen …),
- mit der Schaltfläche **Share** in der Kopfzeile des Profil-Editors,
- im Menü **⋯** der Massenaktionen, für viele Profile auf einmal,
- auf dem Tab **Access** (Zugriff) des Editors („Who can use this profile“, Wer dieses Profil nutzen kann).

Ein Profil muss synchronisiert sein, um geteilt zu werden („Turn on sync for this profile to share it.“, Schalten Sie den Sync für dieses Profil ein, um es zu teilen.).

1. Wählen Sie **Share…**.
2. Fügen Sie ein Teammitglied oder eine E-Mail-Adresse hinzu (siehe [Teilen außerhalb des Teams](#sharing-outside-the-team)).
3. Haken Sie die Rechte an (siehe unten) und speichern Sie.

Teilen Sie erneut mit derselben Person, ändern sich ihre Rechte.

![Der Dialog „Share“ mit zwei Teammitgliedern und ihren Rechten zum Öffnen, Bearbeiten, für den Proxy und den Export sowie einem Feld, um jemanden per E-Mail hinzuzufügen.](../../../../assets/shots/app/share.webp)

## Rechte <span id="permissions"></span>

| Recht | Erlaubt |
|---|---|
| **Open** (Öffnen) | Das Profil öffnen und nutzen. Neue Freigaben haben nur dieses Recht. |
| **Edit settings** (Einstellungen bearbeiten) | Die Einstellungen, die Proxy-Wahl, Tags und Notizen des Profils ändern. |
| **See proxy password** (Proxy-Passwort sehen) | Das Passwort des Proxys sehen (und einen Proxy mit Passwort ändern). |
| **Export data and automate** (Daten exportieren und automatisieren) | Cookies exportieren und Automatisierungswerkzeuge verbinden (Puppeteer, Playwright, Selenium). Ohne dieses Recht hat das Profil keine Automatisierungsverbindung und öffnet sich ohne Entwicklertools. |

Wie sie durchgesetzt werden, in den Worten der App: „PassKeel checks 'Open' on its server. 'Edit settings', 'See proxy password' and 'Export data and automate' are checked by the member's PassKeel app: someone who opens a profile has its data on their computer.“ (PassKeel prüft „Open“ auf seinem Server. „Edit settings“, „See proxy password“ und „Export data and automate“ prüft die PassKeel-App des Mitglieds: Wer ein Profil öffnet, hat seine Daten auf seinem Computer.)

<div class="pk-note pk-warning">

„Anyone who can open a profile can, with effort, copy its cookies. Share only with people you trust.“ (Wer ein Profil öffnen kann, kann mit etwas Aufwand seine Cookies kopieren. Teilen Sie nur mit Personen, denen Sie vertrauen.) Rechte bewahren ehrliche Personen vor Fehlern und halten die Export- und Automatisierungsfunktionen der App verschlossen; eine entschlossene Person, die die Daten bereits auf ihrem Computer hat, können sie nicht aufhalten.

</div>

## Gruppe teilen

Statt Profile einzeln zu teilen, teilen Sie eine **Gruppe** mit einem Teammitglied: „Every team profile in the group is shared with the teammate, including profiles that join the group later; a profile that leaves the group stops being shared.“ (Jedes Team-Profil in der Gruppe wird mit dem Teammitglied geteilt, auch Profile, die später zur Gruppe kommen; ein Profil, das die Gruppe verlässt, wird nicht mehr geteilt.)

Gruppenfreigaben nutzen Voreinstellungen:

| Voreinstellung | Rechte |
|---|---|
| **Can open** (Darf öffnen) | Open |
| **Can edit** (Darf bearbeiten) | Open und Edit settings |
| **Full access** (Vollzugriff) | „Everything: also see proxy passwords, export data and automate.“ (Alles: auch Proxy-Passwörter sehen, Daten exportieren und automatisieren.) |

Gruppenfreigaben gibt es nur für Teammitglieder. Viewer erhalten immer keine Rechte.

## Mit mir geteilt

Profile, die andere mit Ihnen geteilt haben, erscheinen in Ihrer Profilliste, auch unter **My profiles** und auch dann, wenn Sie in keinem Team sind. Sie stehen außerdem unter **Team > Shared with me** (Mit mir geteilt). Um nur diese zu sehen, nutzen Sie den Filter **Shared with me** über der Liste.

Ein geteiltes Profil trägt in der Liste und in der Kopfzeile des Profils ein Abzeichen **Shared · *permission*** (Geteilt · *Recht*, zum Beispiel „Shared · Can edit“). Zeigen Sie auf das Abzeichen, um „Shared by *e-mail* · *permission*“ (Geteilt von *E-Mail* · *Recht*) zu sehen. Sie sind nicht der Owner, daher erscheinen **Share…** und **Transfer…** nicht, und **Sync…** und **Move to trash** sind deaktiviert („Only the owner can …“, Nur der Owner kann …).

## Benachrichtigungen <span id="notifications"></span>

Wenn ein Profil mit Ihnen geteilt wird oder Ihnen jemand eines übertragen möchte, informiert PassKeel Sie:

- **In der App:** eine Zahl bei **Team** in der Seitenleiste und ein Hinweisbanner unter **Browser profiles**: „*e-mail* shared “*name*” with you — **Open**“ (*E-Mail* hat „*Name*“ mit Ihnen geteilt – Öffnen) oder „*e-mail* wants to transfer a profile (*size*) to you — **Review**“ (*E-Mail* möchte Ihnen ein Profil (*Größe*) übertragen – Ansehen).
- **Windows-Benachrichtigung:** eine Benachrichtigung pro Freigabe oder Angebot, solange PassKeel geöffnet ist. Klicken Sie darauf, um zum Profil oder zu **Team > Transfers** zu gelangen.
- **Per E-Mail:** eine Nachricht an die E-Mail-Adresse Ihres PassKeel-Kontos.

Schalten Sie diese unter **Settings > Notifications > Shares and transfers** (Einstellungen > Benachrichtigungen > Freigaben und Übertragungen) ein oder aus: **In the app** (in der App: das Abzeichen, Hinweisbanner und Windows-Benachrichtigungen) und **By e-mail** (per E-Mail). Beide sind standardmäßig aktiv.

## Freigabe beenden

Entfernen Sie die Person auf dem Tab **Access** des Profils oder unter **Share…**: „Stop sharing with *name*? The profile's key is replaced, so they can't read anything saved from now on. Copies they already downloaded can't be recalled.“ (Freigabe für *Name* beenden? Der Schlüssel des Profils wird ersetzt, sodass die Person nichts lesen kann, was ab jetzt gespeichert wird. Bereits heruntergeladene Kopien lassen sich nicht zurückholen.)

## Teilen außerhalb des Teams <span id="sharing-outside-the-team"></span>

**Share with any PassKeel account** (Mit jedem PassKeel-Konto teilen) erlaubt es, ein Profil mit jemandem zu teilen, der nicht in Ihrem Team ist, zum Beispiel einem Kunden oder einem Auftragnehmer. Die Person braucht ein PassKeel-Konto; das Profil zählt nur zu Ihrem Tarif.

- Verfügbar in jedem Tarif mit Sync (ab Solo).
- Der Empfänger kann jeden Tarif haben, auch Free.
- Ein Profil aus **My profiles** (Ihrem persönlichen Workspace) mit irgendjemandem zu teilen, gilt als Teilen außerhalb des Teams, da niemand sonst in Ihrem persönlichen Workspace ist.

## Profil übertragen <span id="transfer-a-profile"></span>

Eine **Übertragung** gibt ein Profil endgültig an ein anderes Konto: „Permanent: the profile moves to their account and counts against their plan. You lose access once they accept.“ (Endgültig: Das Profil wechselt in das Konto der Person und zählt zu deren Tarif. Sie verlieren den Zugriff, sobald sie annimmt.)

1. Wählen Sie **Transfer…** (Übertragen …) im Zeilenmenü (oder für mehrere im Menü **⋯** der Massenaktionen).
2. Geben Sie unter **Their PassKeel e-mail** die PassKeel-E-Mail-Adresse der Person ein und senden Sie.
3. Die Person sieht unter **Team > Transfers > Waiting for you** (Warten auf Sie) „*your e-mail* wants to transfer a profile (*size*) to you“ (*Ihre E-Mail* möchte Ihnen ein Profil (*Größe*) übertragen) mit **Accept** (Annehmen) und **Decline** (Ablehnen) und erhält eine Benachrichtigung (siehe [Benachrichtigungen](#notifications)). Ihre Angebote stehen unter **Sent by you** (Von Ihnen gesendet).
4. Nimmt sie an, sieht sie „“*name*” is now in your profiles“ („*Name*“ ist jetzt in Ihren Profilen), und das Profil erscheint in ihrer Liste.

Bis die Person antwortet, zieht **Cancel transfer** (Übertragung abbrechen) das Angebot zurück; Angebote laufen nach 14 Tagen ab. Nimmt sie an, wechselt das Profil mit allen Versionen und Daten, und seine Freigaben, Sperren und anderen Angebote enden. Ihre Kopien werden von Ihren Computern gelöscht. Der Tarif der Person muss Platz dafür haben.

Übertragungen sind in jedem Tarif mit Sync verfügbar (ab Solo). In einem Team können Owner und Admins die Profile des Teams übertragen.

![Der Dialog „Transfer“, um ein Profil an ein anderes Konto zu übertragen.](../../../../assets/shots/app/transfer.webp)

## Profile zwischen Workspaces verschieben <span id="move-profiles-between-workspaces"></span>

**Move to another workspace** (In einen anderen Workspace verschieben) verschiebt Profile zwischen Ihrem persönlichen Workspace und einem Team oder zwischen Teams: „The profile gets a new key in the workspace you choose and counts against that workspace's plan. It must be closed everywhere; its shares end.“ (Das Profil erhält im gewählten Workspace einen neuen Schlüssel und zählt zum Tarif dieses Workspaces. Es muss überall geschlossen sein; seine Freigaben enden.)

Sie können Profile aus Ihrem persönlichen Workspace oder aus einem Team, in dem Sie Owner oder Admin sind, in Ihren persönlichen Workspace oder in ein Team verschieben, in dem Sie Owner, Admin oder Manager sind.

## Aus Skripten

`POST /v1/profiles/{id}/shares` teilt ein Profil (`accountId` für ein Teammitglied oder `email` für ein beliebiges Konto), `POST /v1/groups/{id}/share` teilt eine Gruppe, `POST /v1/profiles/{id}/transfer` bietet eine Übertragung an, und `PUT /v1/profiles/{id}/workspace` verschiebt ein Profil. Siehe die [Endpunkt-Referenz](/docs/reference/api#teams-and-sharing).
