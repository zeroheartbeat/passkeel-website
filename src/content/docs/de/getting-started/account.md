---
title: 'Konto anlegen und anmelden'
nav: 'Konto und Anmeldung'
slug: getting-started/account
description: 'Legen Sie Ihr PassKeel-Konto an, bestätigen Sie Ihre E-Mail-Adresse, melden Sie sich an, schalten Sie die Anmeldung in zwei Schritten ein und setzen Sie ein vergessenes Passwort zurück.'
keywords: 'sign up register create account login sign in verification e-mail confirm link two-step 2fa totp authenticator forgot password reset registrieren konto anlegen anmelden bestätigen zwei-schritt-anmeldung passwort vergessen zurücksetzen'
---

Jeder, der PassKeel nutzt, hat ein PassKeel-Konto, auch im Tarif Free. Das Konto enthält Ihren Tarif und ermöglicht in Tarifen mit Sync den Sync von Profilen zwischen Computern und das Teilen mit einem Team. Sie legen es in der App an; auf der Website gibt es weder Anmeldung noch Registrierung.

<div class="pk-note pk-info">

Sie haben unter [Preise](/pricing) einen Tarif gekauft, bevor Sie ein Konto hatten? Legen Sie das Konto in der App mit **derselben E-Mail-Adresse** an, die Sie beim Bezahlen angegeben haben. Der Tarif wird angewendet, sobald Sie diese Adresse bestätigen. Siehe [Tarif kaufen](/docs/account/plans#buy-a-plan).

</div>

## Konto in der App anlegen <span id="create-an-account-in-the-app"></span>

1. Starten Sie PassKeel. Die App öffnet sich mit der Anmeldeseite.
2. Wählen Sie unter „New to PassKeel?“ (Neu bei PassKeel?) **Create a free account** (Kostenloses Konto anlegen). Die Seite trägt den Titel **Create your PassKeel account**. Der Tarif Free braucht keine Karte.
3. Geben Sie Ihre **E-mail**-Adresse und ein **Password** (Passwort) ein.
4. Lesen Sie die Nutzungsrichtlinie (**Read** zeigt sie direkt an) und setzen Sie das Häkchen bei **I agree to the Usage policy** (Ich stimme der Nutzungsrichtlinie zu).
5. Optional: Ändern Sie unter **More options** (Weitere Optionen) den **Computer name** (Computername), den Ihre anderen Computer und Teammitglieder sehen.
6. Wählen Sie **Create account** (Konto anlegen).

Bleibt die Schaltfläche deaktiviert, steht in der Zeile darunter der Grund: „Enter your e-mail address.“ (E-Mail-Adresse eingeben), „Choose a password.“ (Passwort wählen), „Choose a stronger password.“ (Stärkeres Passwort wählen) oder „Agree to the Usage policy to continue.“ (Stimmen Sie der Nutzungsrichtlinie zu, um fortzufahren).

### Passwortregeln

Ihr Passwort braucht mindestens 8 Zeichen und muss schwer zu erraten sein. Eine Anzeige zeigt seine Stärke: **Too short** (zu kurz), **Too weak** (zu schwach), **Weak** (schwach), **Good** (gut), **Strong** (stark). Sie brauchen mindestens **Good**.

<div class="pk-note pk-tip">

Mehrere Wörter ohne Zusammenhang ergeben ein langes, starkes Passwort, das sich leicht merken lässt. Noch besser: Lassen Sie Ihren Passwortmanager eines erzeugen.

</div>

Adressen bei reservierten oder Test-Domains (etwa `example.com` oder `.test`) werden abgelehnt.

## E-Mail-Adresse bestätigen

Nach **Create account** sehen Sie **Check your inbox** (Prüfen Sie Ihren Posteingang): „We sent a confirmation link to *your address*.“ (Wir haben einen Bestätigungslink an *Ihre Adresse* gesendet.)

1. Öffnen Sie die E-Mail von PassKeel, wählen Sie den Link und auf der Seite, die sich öffnet, **Confirm my e-mail address** (Meine E-Mail-Adresse bestätigen). Der Link ist 48 Stunden gültig.
2. Lassen Sie das PassKeel-Fenster offen: Es bemerkt die Bestätigung innerhalb weniger Sekunden, zeigt „E-mail confirmed. Signing you in…“ (E-Mail bestätigt. Sie werden angemeldet …) und meldet Sie an.

Wenn die E-Mail nicht ankommt:

- Sehen Sie in Ihrem Spam-Ordner nach und wählen Sie dann **Resend e-mail** (E-Mail erneut senden). Sie können nach 30 Sekunden erneut senden, danach nach einer Minute.
- Haben Sie sich bei der Adresse vertippt? Wählen Sie **Use a different e-mail** (Andere E-Mail-Adresse verwenden).
- Lesen Sie Ihre E-Mails auf einem anderen Gerät, wählen Sie **Link won't open on this computer?** (Link öffnet sich nicht auf diesem Computer?), fügen Sie den Link aus der E-Mail ein und wählen Sie **Confirm**.

## Anmelden

Geben Sie auf der Anmeldeseite Ihre E-Mail-Adresse und Ihr Passwort ein und wählen Sie **Sign in** (Anmelden). Ist die Anmeldung in zwei Schritten aktiv, fragt PassKeel anschließend nach dem 6-stelligen **Authentication code** (Bestätigungscode) aus Ihrer Authenticator-App.

Wenn Sie sich zum ersten Mal auf einem Computer anmelden:

- PassKeel fügt die Profile hinzu, die Sie von Ihren anderen Computern synchronisiert haben. Sie erscheinen sofort in der Liste; die Dateien jedes Profils werden beim ersten Öffnen heruntergeladen.
- Die Grenzen Ihres Tarifs gelten auch auf diesem Computer.

Sitzungen gelten 30 Tage, danach melden Sie sich erneut an. Unter **Account > Computers** (Konto > Computer) sehen und beenden Sie Sitzungen; siehe [Kontosicherheit](/docs/account/security#computers-and-sessions).

<div class="pk-note pk-info">

PassKeel muss seinen Dienst alle paar Tage erreichen, um Ihren Tarif zu bestätigen. Gelingt das 72 Stunden lang nicht, öffnet und erstellt es keine Profile mehr, bis Sie wieder online sind. Alles andere, auch Ihre Daten, bleibt, wie es ist. Siehe [Offline-Nutzung](/docs/sync/how-it-works#offline-use).

</div>

## Anmeldung in zwei Schritten einschalten

Die Anmeldung in zwei Schritten fragt bei jeder Anmeldung auf einem Computer nach einem Code von Ihrem Telefon. Ein gestohlenes Passwort allein reicht dann nicht. Wir empfehlen sie für jedes Konto, besonders für Team-Owner und -Admins.

1. Öffnen Sie **Account** (Konto) und suchen Sie unter **Security** (Sicherheit) den Punkt **Two-step sign-in** (Anmeldung in zwei Schritten). Wählen Sie **Set up** (Einrichten).
2. Scannen Sie den QR-Code mit einer Authenticator-App (1Password, Google Authenticator, Microsoft Authenticator und andere). Können Sie ihn nicht scannen, wählen Sie **Can't scan it? Enter this key instead:** (Scannen klappt nicht? Geben Sie stattdessen diesen Schlüssel ein:) und tippen Sie den Schlüssel in die App.
3. Geben Sie den **6-digit code** (6-stelligen Code) ein, den die App anzeigt, und wählen Sie **Turn on** (Einschalten).
4. Speichern Sie die 10 **recovery codes** (Wiederherstellungscodes), die PassKeel anzeigt, und wählen Sie dann **I've saved them** (Ich habe sie gespeichert). Sie werden nur einmal angezeigt.

Details, auch dazu, wie Wiederherstellungscodes derzeit funktionieren: [Kontosicherheit](/docs/account/security#two-step-sign-in).

## Passwort vergessen?

1. Wählen Sie auf der Anmeldeseite neben dem Passwortfeld **Forgot password?** (Passwort vergessen?).
2. Geben Sie die Adresse ein, mit der Sie sich registriert haben, und wählen Sie **Send reset link** (Link zum Zurücksetzen senden).
3. Öffnen Sie den Link in der E-Mail (er funktioniert einmal und läuft nach einer Stunde ab), wählen Sie ein neues Passwort und geben Sie Ihren Code für die Anmeldung in zwei Schritten ein, falls diese aktiv ist.
4. Melden Sie sich in der App mit dem neuen Passwort an.

Ihre synchronisierten Profile bleiben erhalten. Jeder Computer wird abgemeldet und braucht das neue Passwort. Details: [Passwort und Zurücksetzen](/docs/account/security#reset-a-forgotten-password).

## Abmelden

Wählen Sie unten im Menü **Sign out** (Abmelden). Ihre Profile bleiben auf diesem Computer, sind aber ausgeblendet, bis Sie sich wieder anmelden, und wer sich hier mit einem anderen Konto anmeldet, sieht sie nicht. Setzen Sie auf einem gemeinsam genutzten Computer das Häkchen bei **Also remove this account's profiles from this computer** (Profile dieses Kontos auch von diesem Computer entfernen); siehe [Von einem Computer abmelden](/docs/account/security#sign-out-of-this-computer).

## Weiter

[Ihr erstes Profil anlegen](/docs/getting-started/first-profile).
