---
title: 'Kontosicherheit'
slug: account/security
description: 'Anmeldung in zwei Schritten und Wiederherstellungscodes, Passwort ändern und zurücksetzen, Computer und Sitzungen, Abmelden und die Konto-PIN.'
keywords: 'two-step sign-in 2fa totp authenticator recovery codes password change reset forgot sessions computers sign out devices security pin zwei-schritt-anmeldung zwei-faktor wiederherstellungscodes passwort ändern zurücksetzen vergessen sitzungen computer abmelden geräte sicherheit'
---

## Anmeldung in zwei Schritten <span id="two-step-sign-in"></span>

Die Anmeldung in zwei Schritten ergänzt die Anmeldung auf einem neuen Computer um einen 6-stelligen Code aus einer Authenticator-App auf Ihrem Telefon. Sie ist der wirksamste Schutz für Ihr Konto, besonders für Team-Owner und -Admins.

### Einschalten

1. Öffnen Sie **Account** (Konto) und suchen Sie unter **Security** (Sicherheit) den Punkt **Two-step sign-in** (Anmeldung in zwei Schritten). Wählen Sie **Set up** (Einrichten).
2. „Scan this QR code with an authenticator app (1Password, Google Authenticator, Microsoft Authenticator…), then enter the 6-digit code it shows.“ (Scannen Sie diesen QR-Code mit einer Authenticator-App und geben Sie dann den 6-stelligen Code ein, den sie anzeigt.) Können Sie nicht scannen, nutzen Sie **Can't scan it? Enter this key instead:** (Scannen klappt nicht? Geben Sie stattdessen diesen Schlüssel ein:).
3. Geben Sie den Code ein und wählen Sie **Turn on** (Einschalten).
4. **Save your recovery codes** (Speichern Sie Ihre Wiederherstellungscodes): PassKeel zeigt einmalig 10 Einmalcodes. Kopieren Sie sie in Ihren Passwortmanager und wählen Sie dann **I've saved them** (Ich habe sie gespeichert).

Ab dann fragt die Anmeldung nach dem **Authentication code** (Bestätigungscode) aus Ihrer App. Derselbe Code ist auch nötig, um Ihr Passwort zu ändern, Ihr Konto zu löschen oder die Anmeldung in zwei Schritten auszuschalten.

Die Codes wechseln alle 30 Sekunden, und jeder funktioniert einmal. „The code doesn't match; check the device's clock“ (Der Code stimmt nicht; prüfen Sie die Uhr des Geräts) bedeutet, dass die Uhr Ihres Telefons falsch geht: Stellen Sie sie auf automatische Zeit.

### Wiederherstellungscodes <span id="recovery-codes"></span>

Jeder Wiederherstellungscode funktioniert einmal, anstelle eines Codes aus Ihrer App, auf der **Seite zum Zurücksetzen des Passworts** (der Seite, auf die die E-Mail zum Zurücksetzen verweist). Wenn Sie Ihr Telefon verlieren:

1. Wählen Sie in PassKeel **Forgot password?** (Passwort vergessen?) und öffnen Sie den Link zum Zurücksetzen.
2. Wählen Sie ein neues Passwort und geben Sie statt eines App-Codes einen Ihrer Wiederherstellungscodes ein.
3. Melden Sie sich mit dem neuen Passwort an.

<div class="pk-note pk-warning">

Derzeit akzeptiert die Anmeldeseite der App nur Codes aus Ihrer Authenticator-App, keine Wiederherstellungscodes; nutzen Sie diese wie oben beschrieben auf der Seite zum Zurücksetzen. Für einen neuen Satz Wiederherstellungscodes schalten Sie die Anmeldung in zwei Schritten aus und wieder ein (dazu brauchen Sie Ihre Authenticator-App). Haben Sie sowohl Ihr Telefon als auch Ihre Wiederherstellungscodes verloren, [wenden Sie sich an den Support](/support).

</div>

### Ausschalten

Wählen Sie **Turn off** (Ausschalten) und geben Sie einen Code aus Ihrer Authenticator-App ein.

## Passwort ändern <span id="change-your-password"></span>

**Account > Security > Password > Change password** (Konto > Sicherheit > Passwort > Passwort ändern): Geben Sie Ihr **Current password** (aktuelles Passwort), ein **New password** (neues Passwort) und, bei Anmeldung in zwei Schritten, einen Code ein.

„Your profiles stay encrypted with the same keys; only the password that unlocks them changes.“ (Ihre Profile bleiben mit denselben Schlüsseln verschlüsselt; nur das Passwort, das sie entsperrt, ändert sich.) Setzen Sie das Häkchen bei **Sign out all other computers** (Alle anderen Computer abmelden), wenn Sie vermuten, dass jemand anderes Ihr altes Passwort kennt. Wir senden Ihnen eine E-Mail über die Änderung.

## Vergessenes Passwort zurücksetzen <span id="reset-a-forgotten-password"></span>

1. Wählen Sie auf der Anmeldeseite **Forgot password?**, geben Sie Ihre Adresse ein und wählen Sie **Send reset link** (Link zum Zurücksetzen senden).
2. „If an account exists for *address*, a reset link is on its way. It works once and expires in an hour.“ (Wenn es ein Konto für *Adresse* gibt, ist ein Link zum Zurücksetzen unterwegs. Er funktioniert einmal und läuft nach einer Stunde ab.) Zum Schutz Ihrer Privatsphäre verrät die Seite nie, ob ein Konto existiert.
3. Öffnen Sie den Link, wählen Sie ein neues Passwort (zweimal) und geben Sie einen Code für die Anmeldung in zwei Schritten oder einen Wiederherstellungscode ein, falls die Anmeldung in zwei Schritten aktiv ist.
4. Melden Sie sich in PassKeel mit dem neuen Passwort an.

Nach dem Zurücksetzen bleiben Ihre synchronisierten Profile und Teamdaten erhalten, jeder Computer wird abgemeldet und braucht das neue Passwort, und wir teilen Ihnen per E-Mail mit, dass das Passwort geändert wurde. Die Anmeldung in zwei Schritten bleibt aktiv. Sie können höchstens 3 E-Mails zum Zurücksetzen pro Stunde anfordern.

Das Zurücksetzen behält Ihre Profile, weil PassKeel eine versiegelte Wiederherstellungskopie Ihres Kontoschlüssels aufbewahrt; was das bedeutet, lesen Sie unter [So wird verschlüsselt](/docs/sync/how-it-works#how-its-encrypted).

## Computer und Sitzungen <span id="computers-and-sessions"></span>

**Account > Computers** (Konto > Computer) listet die Computer auf, die bei Ihrem Konto angemeldet sind, mit System, Grafik und dem Zeitpunkt, zu dem jeder zuletzt gesehen wurde.

- **Sign out** (Abmelden) neben einem Computer „ends its sessions and releases the profiles it has open“ (beendet seine Sitzungen und gibt die Profile frei, die er geöffnet hat). Nutzen Sie es für einen Computer, den Sie nicht mehr verwenden oder verloren haben.
- **Sessions** (Sitzungen) listet jede Anmeldung auf („Since 2 Dec“, seit 2. Dez.; **This session**, diese Sitzung). **Sign out** bei einer Sitzung beendet sie: „It has to sign in again.“ (Sie muss sich erneut anmelden.)

Sitzungen gelten 30 Tage.

## Von diesem Computer abmelden <span id="sign-out-of-this-computer"></span>

Wählen Sie unten im Menü **Sign out** (Abmelden). „Your profiles stay on this computer but are hidden until you sign in again. Anyone who signs in here with another account can't see them.“ (Ihre Profile bleiben auf diesem Computer, sind aber ausgeblendet, bis Sie sich wieder anmelden. Wer sich hier mit einem anderen Konto anmeldet, sieht sie nicht.) Geöffnete Profile werden zuerst geschlossen und gespeichert (**Close and sign out**, Schließen und abmelden).

Setzen Sie auf einem gemeinsam genutzten oder geliehenen Computer das Häkchen bei **Also remove this account's profiles from this computer** (Profile dieses Kontos auch von diesem Computer entfernen): „For a shared computer. Synced profiles stay in your account and come back when you sign in on any computer.“ (Für einen gemeinsam genutzten Computer. Synchronisierte Profile bleiben in Ihrem Konto und kommen zurück, wenn Sie sich auf einem beliebigen Computer anmelden.) PassKeel warnt Sie, wenn ein Profil noch nie synchronisiert wurde, da es sonst verloren ginge; bestätigen Sie mit **Remove and sign out** (Entfernen und abmelden).

## Die Konto-PIN

Ihre 6-stellige Konto-PIN sperrt sensible Profile und zeigt ausgeblendete an, auf all Ihren Computern. Sie wird unter **Settings > Security** (Einstellungen > Sicherheit) festgelegt und geändert. Siehe [Profile mit PIN-Sperre und ausgeblendete Profile](/docs/profiles/protection).

## Was wo gespeichert ist

- Auf Ihrem Computer sind Ihre Anmeldung und Proxy-Passwörter mit dem Windows-Datenschutz geschützt und an Ihr Windows-Konto gebunden.
- Ihr Passwort verlässt Ihren Computer nie; die Server von PassKeel speichern nur einen Hash eines daraus abgeleiteten Schlüssels (Argon2id).
- Profile werden vor dem Hochladen auf Ihrem Computer verschlüsselt.

Mehr dazu auf der Seite [Sicherheit](/security), auch wie Sie eine Schwachstelle melden.
