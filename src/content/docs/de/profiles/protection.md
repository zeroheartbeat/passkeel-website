---
title: 'Profile mit PIN-Sperre und ausgeblendete Profile'
nav: 'PIN, Ausblenden, Auto-Schließen'
slug: profiles/protection
description: 'Schützen Sie sensible Profile mit Ihrer Konto-PIN, blenden Sie Profile in der Liste aus, schließen Sie inaktive Profile automatisch und setzen Sie eine vergessene PIN zurück.'
keywords: 'pin lock protect password hidden hide show close when idle auto close forgot pin security tab pin-sperre sperren schützen passwort ausblenden ausgeblendet anzeigen bei inaktivität schließen pin vergessen sicherheit'
---

Der Tab **Security** (Sicherheit) im Editor bietet drei Schutzfunktionen: **Lock with PIN** (Mit PIN sperren), **Hide** (Ausblenden) und **Close when idle** (Bei Inaktivität schließen).

## Ihre Konto-PIN

Eine **6-stellige PIN** für Ihr ganzes Konto „opens every locked profile and shows hidden ones, on all your computers. You only need to set it once.“ (öffnet jedes gesperrte Profil und zeigt ausgeblendete an, auf all Ihren Computern. Sie müssen sie nur einmal festlegen.)

PassKeel bittet Sie, Ihre PIN anzulegen (**Create your PIN**), wenn Sie zum ersten Mal ein Profil sperren oder ausblenden. Sie können sie auch unter **Settings > Security** (Einstellungen > Sicherheit) anlegen oder ändern.

Die PIN wird auf Ihrem Computer geprüft. Sie wird nie an die Server von PassKeel gesendet; diese speichern nur einen verschlüsselten Datensatz, den sie weder lesen noch prüfen können.

## Profil mit Ihrer PIN sperren <span id="lock-a-profile-with-your-pin"></span>

Schalten Sie auf dem Tab **Security** des Profils **Lock with PIN** ein. Seine Cookies und gespeicherten Anmeldungen werden verschlüsselt, und zum Öffnen ist Ihre PIN nötig, auf jedem Computer.

- Nachdem Sie Ihre PIN eingegeben haben, fragt PassKeel **5 Minuten** lang nicht erneut danach (ab PassKeel 2.1.4): Gesperrte Profile öffnen sich und Sperren lassen sich ohne Nachfrage ändern. Die 5 Minuten zählen ab Ihrer PIN und verlängern sich nicht durch Nutzung. Sie enden vorzeitig, wenn Sie **Hide hidden profiles now** wählen, Windows sperren, sich abmelden oder das PassKeel-Fenster schließen, und wenn die PIN geändert oder zurückgesetzt wird. Die PIN wird nie auf der Festplatte gespeichert.
- Ab PassKeel 2.3 gilt: Sobald kein Profil mehr geöffnet ist (nach **Close all** oder wenn das letzte geschlossen wird), fragt das nächste gesperrte Profil wieder nach der PIN, auch innerhalb der 5 Minuten. Das Anzeigen ausgeblendeter Profile fragt immer nach der PIN. Für [E-Mail-Konten](/docs/mails/accounts#lock-and-hide) gelten die 5 Minuten weiterhin.
- Öffnen Sie mehrere gesperrte Profile auf einmal, wird die PIN einmal abgefragt; die übrigen öffnen sich dann innerhalb der 5 Minuten. **Cancel** (Abbrechen) überspringt ein Profil.
- Skripte müssen die PIN bei jedem Öffnen mitsenden (`"pin": "123456"` in der [Anfrage zum Öffnen](/docs/local-api#open-options)).
- Zum Entfernen der Sperre ist die PIN nötig.
- Gesperrte Profile zeigen in der Liste ein Schloss-Symbol.

<div class="pk-note pk-info">

Nutzen Sie Sperren für Profile, bei denen ein Fremder an Ihrer Tastatur Schaden anrichten könnte: Zahlungskonten, Admin-Konten, Kundenkonten mit Guthaben.

</div>

## Profil ausblenden

Schalten Sie **Hide** ein: „It leaves the list, search and the API until you show hidden profiles.“ (Es verschwindet aus der Liste, der Suche und der API, bis Sie ausgeblendete Profile anzeigen.) Ausgeblendete Profile verschwinden auch aus Gruppen, Zählungen und der Automatisierung.

- Um sie zu sehen, wählen Sie **⋯ > Show hidden profiles…** (Ausgeblendete Profile anzeigen …) und geben Sie Ihre PIN ein.
- Sie werden wieder ausgeblendet, wenn Ihr Computer gesperrt wird, nach 10 Minuten Inaktivität, beim Abmelden und beim Schließen von PassKeel, oder sofort mit **Hide hidden profiles now** (Ausgeblendete Profile jetzt ausblenden; unter Settings > Security).

<div class="pk-note pk-warning">

„Hiding isn't encryption: it only keeps the profile out of sight. Lock it with your PIN to protect its data.“ (Ausblenden ist keine Verschlüsselung: Es hält das Profil nur aus dem Blickfeld. Sperren Sie es mit Ihrer PIN, um seine Daten zu schützen.) Nutzen Sie beides für Profile, die privat bleiben müssen.

</div>

## Falsche PINs

- Die ersten vier falschen Versuche in Folge haben keine Folgen.
- Nach der 5. bis 9. falschen PIN warten Sie vor dem nächsten Versuch: 30 Sekunden, dann länger, bis zu 5 Minuten.
- Nach 10 falschen Versuchen gilt: „Your PIN is turned off on this computer after 10 wrong tries. Reset it with your account password.“ (Ihre PIN ist auf diesem Computer nach 10 Fehlversuchen deaktiviert. Setzen Sie sie mit Ihrem Kontopasswort zurück.)

## PIN vergessen?

Wählen Sie **Forgot PIN?** (PIN vergessen?) und geben Sie Ihr Kontopasswort ein, um eine neue PIN zu wählen. Nichts wird neu verschlüsselt und nichts geht verloren: Ihre gesperrten Profile öffnen sich mit der neuen PIN.

Haben Sie auch Ihr Kontopasswort vergessen: Melden Sie sich ab, nutzen Sie auf der Anmeldeseite **Forgot password?**, melden Sie sich mit dem neuen Passwort an und setzen Sie dann die PIN zurück.

## Profile mit eigenem Passwort

Frühe Versionen von PassKeel sperrten Profile mit jeweils eigenem Passwort. Diese Profile öffnen sich weiterhin mit ihrem Passwort. **Settings > Security** listet sie unter „Profiles that still have their own password“ (Profile, die noch ein eigenes Passwort haben) mit **Move to PIN** (Auf PIN umstellen) auf, was sie auf Ihre PIN umstellt.

## Bei Inaktivität schließen

Schalten Sie **Close when idle** ein, um ein Profil zu schließen, das niemand nutzt. Das gibt Arbeitsspeicher frei und sperrt es, falls es eine Sperre hat, wieder:

- **Close after** (Schließen nach): 5, 15 (Standard), 30 oder 60 Minuten oder **Custom…** (Eigener Wert …; 1 bis 1.440 Minuten).
- PassKeel zählt Maus- und Tastaturnutzung im Fenster des Profils. Profile, in denen eine Automatisierung läuft, bleiben geöffnet.
- Eine Minute vorher sagt eine Meldung, dass das Profil „closes in a minute“ (in einer Minute geschlossen wird), mit **Keep open** (Geöffnet lassen).
