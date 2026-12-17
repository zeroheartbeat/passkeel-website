---
layout: ../../layouts/LegalLayout.astro
title: Datenschutzerklärung
description: Was PassKeel und passkeel.com erheben, wozu, wie lange wir es speichern und welche Rechte Sie haben.
updated: 17. Dezember 2026
---

Diese Erklärung gilt für die PassKeel-Desktop-App, den PassKeel-Cloud-Dienst und diese Website. PassKeel wird von der **Vanguard Systems Group LLC** („wir“, „uns“) bereitgestellt. Kontakt: [%PRIVACY_EMAIL%](%PRIVACY_MAILTO%).

## 1. Was PassKeel ist und worauf wir technisch zugreifen können

PassKeel ist eine Desktop-App, mit der Sie getrennte Browserprofile nutzen. Ihre Profile (deren Cookies, Speicher, Einstellungen, Namen, Notizen und der Fingerprint, den jedes Profil Websites zeigt) werden auf Ihrem Computer verschlüsselt, bevor sie synchronisiert werden, und unsere Server speichern sie nur in verschlüsselter Form.

**Damit Sie ein vergessenes Passwort zurücksetzen können, bewahrt PassKeel eine Kopie des Verschlüsselungsschlüssels Ihres Kontos auf, die ihrerseits mit einem Schlüssel verschlüsselt ist, den nur unser Server besitzt.** Das bedeutet: PassKeel kann technisch auf Ihre synchronisierten Profildaten zugreifen, einschließlich Cookies und gespeicherter Anmeldedaten. Wir verwenden diesen Schlüssel nur, wenn Sie Ihr Passwort über den Link zurücksetzen, den wir Ihnen per E-Mail senden; jedes Zurücksetzen wird protokolliert, und wir benachrichtigen Sie dabei per E-Mail. Wir sehen uns Ihre Profile nicht an, und wer nur eine Kopie unserer Datenbank erlangt, könnte sie nicht lesen. Profile, die Sie nur auf Ihrem Computer behalten (nicht synchronisiert), erreichen uns nie.

## 2. Was wir erheben

**Ihr Konto.** E-Mail-Adresse, ein Hash Ihres Anmeldeschlüssels (niemals Ihr Passwort), Ihr Tarif, Rechnungen und Zahlungsreferenzen (Kartendaten verbleiben beim Zahlungsanbieter), ob und wann Sie die [Nutzungsrichtlinie](/aup) akzeptiert haben, sowie die Einstellungen der Zwei-Schritt-Anmeldung.

**Ihre Geräte.** Der Name, den Sie jedem Computer geben, seine Plattform, Windows-Version und der Grafikhersteller sowie der Zeitpunkt, zu dem er zuletzt gesehen wurde.

**Nachweisdaten (accountability records).** Um den Dienst und seine Nutzer zu schützen und rechtmäßige Anfragen zu beantworten, erfassen wir, welchen realen Computer und welches Netzwerk Ihr Konto verwendet:

- *Netzwerk:* die IP-Adresse, von der aus sich Ihr Computer verbunden hat, die Uhrzeit, Ihr Konto und Gerät sowie die App-Version, und zwar bei Registrierung, Anmeldung (auch bei fehlgeschlagenen Versuchen), Lizenzprüfungen, Sync, Freigaben, Übertragungen sowie Team- und Kontoänderungen. Wir speichern den ungefähren Standort der Adresse (Land, Region, Stadt und Netzbetreiber) aus einer Offline-Datenbank; keine genauen Koordinaten.
- *Die reale Hardware Ihres Computers:* aus Windows ausgelesene Kennungen (die Windows-Maschinen-ID, die System-ID des Mainboards, die Seriennummer des Systemlaufwerks und der Computername, gespeichert nur als Einweg-Hashes), die Hardware-Adressen (MAC-Adressen) der Netzwerkadapter sowie Hersteller und Modell, Prozessor, Grafik, Arbeitsspeicher, Windows-Edition und -Version, Zeitzone, Sprache und Monitore. Dies sind die Merkmale Ihres tatsächlichen Computers, **nicht** der Fingerprint, den Ihre Profile Websites zeigen; diesen verändern wir nicht und zeichnen ihn nicht auf.
- *Profilnutzung:* wann jedes Profil geöffnet und geschlossen wird und welchen Proxy es verwenden soll (Typ, Serveradresse und Port; niemals Benutzername oder Passwort des Proxys).

Wir erfassen **nicht** die Websites, die Sie besuchen, Seitenadressen, Seiteninhalte, Ihren Browserverlauf oder irgendetwas innerhalb Ihrer Profile. Diese Daten werden niemals Websites oder anderen Nutzern gezeigt. Wenn Ihr gesamter Computer über ein VPN oder einen Firmen-Proxy verbunden ist, sehen wir dessen Adresse.

**App-Telemetrie.** Ein Start-Ping von PassKeel mit einer zufälligen Installations-ID, der Version und der Windows-Version. Sie können ihn abschalten. Der Keel aus dem Store sendet keinen Installations-Ping (das frühere Setup-Programm des Keel Browser sendete einen ähnlichen). Siehe [Telemetrie](/telemetry).

**Diese Website.** Eine zufällige Besucher-ID (`d1_vid`) und eine pseudonyme Gerätekennung, die in Ihrem Browser berechnet wird, gesendet mit Download-Einträgen an unser Download-Protokoll; keine Analyse ohne Ihre Einwilligung. Siehe die [Cookie-Richtlinie](/cookies). Wenn Sie uns eine E-Mail schreiben, bewahren wir die Nachricht und Ihre Adresse auf, um sie zu beantworten. Wenn Sie über einen Link in einer unserer E-Mails kommen, erfassen wir, welche Seiten Sie bei diesem Besuch ansehen (die Kennung des Links und den Seitenpfad, ohne IP-Adresse und ohne Cookie), damit wir wissen, ob die E-Mail nützlich war; wir bewahren dies 90 Tage auf.

## 3. Zwecke und Rechtsgrundlagen

| Zweck | Daten | Rechtsgrundlage (Art. 6 DSGVO) |
|---|---|---|
| Bereitstellung von Konto, Sync, Teams und Lizenzen | Konto, Geräte, verschlüsselte Profile | Vertrag, Art. 6 Abs. 1 lit. b |
| Abrechnung und Steuern | Konto, Rechnungen | Vertrag und rechtliche Verpflichtung, Art. 6 Abs. 1 lit. b, c |
| Sicherheit, Verhinderung von Betrug und Missbrauch des Dienstes, Durchsetzung der Nutzungsrichtlinie | Nachweisdaten | berechtigte Interessen, Art. 6 Abs. 1 lit. f |
| Beantwortung rechtmäßiger Anfragen von Behörden sowie Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen | Nachweisdaten | rechtliche Verpflichtung, Art. 6 Abs. 1 lit. c, soweit eine besteht; andernfalls berechtigte Interessen, Art. 6 Abs. 1 lit. f |
| Zählen von Installationen und Downloads, Verbesserung des Produkts | Start-Ping, Download-Einträge der Website | berechtigte Interessen, Art. 6 Abs. 1 lit. f |

## 4. Wie lange wir Daten speichern

- **Konto- und Gerätedaten:** solange Sie das Konto haben. Nachdem Sie das Konto gelöscht haben (7 Tage Karenzzeit), werden sie gelöscht, und Ihre synchronisierten Profile werden unlesbar.
- **Nachweisdaten:** 12 Monate ab Erstellung des jeweiligen Eintrags, auch nach Löschung Ihres Kontos, da die Löschung eines Kontos nicht die Spuren beseitigen darf, die eine rechtmäßige Anfrage benötigen kann. Einträge werden nur dann länger aufbewahrt, wenn eine Behörde uns auffordert, sie zu sichern, und zwar so lange, wie diese Aufforderung es verlangt.
- **Rechnungen:** so lange, wie das Steuerrecht es vorschreibt.
- **Backups:** verschlüsselt, bis zu 30 Tage aufbewahrt, dann überschrieben; gelöschte Daten können bis dahin darin verbleiben.

## 5. Wo die Daten verarbeitet werden und wer sie erhält

Der PassKeel-Dienst läuft in der Europäischen Union (Amazon Web Services, Frankfurt, Deutschland).

- Unsere Hosting- und Infrastrukturanbieter als vertraglich gebundene Auftragsverarbeiter: Amazon Web Services (Server, Speicher, E-Mail) und unser Zahlungsanbieter, sobald kostenpflichtige Tarife starten.
- Download-Einträge der Website gehen an unser eigenes Download-Protokoll.
- Behörden, nur wenn das Gesetz es verlangt (zum Beispiel ein Gerichtsbeschluss), und nur die Einträge, die die Anfrage betrifft. Jede Abfrage wird intern protokolliert.
- Sonst niemand. Wir verkaufen keine Daten und nutzen sie nicht für Werbung.

## 6. Ihre Rechte

Sie können Auskunft über Ihre personenbezogenen Daten, deren Berichtigung oder Löschung, die Einschränkung ihrer Verarbeitung oder den Widerspruch dagegen sowie eine Kopie in einem übertragbaren Format verlangen: E-Mail an [%PRIVACY_EMAIL%](%PRIVACY_MAILTO%). Manche Anfragen können abgelehnt werden, soweit das Gesetz dies zulässt (zum Beispiel bei Nachweisdaten, die für Rechtsansprüche oder aufgrund einer rechtmäßigen Sicherungsanordnung aufbewahrt werden). Sie können sich bei einer Datenschutzaufsichtsbehörde beschweren, insbesondere in Ihrem Wohnsitzland.

## 7. Quellenangaben

IP-Geolokalisierung von DB-IP (db-ip.com), lizenziert unter CC BY 4.0.

## 8. Änderungen

Wir informieren Sie in der App und per E-Mail, bevor wesentliche Änderungen wirksam werden.
