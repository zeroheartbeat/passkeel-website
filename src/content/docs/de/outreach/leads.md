---
title: 'Leads und „Do not contact“'
nav: 'Leads'
slug: outreach/leads
description: 'Leads aus einer CSV-Datei in Outreach importieren, Spalten zuordnen, festhalten, wo Sie sie gefunden haben, filtern und exportieren und die Liste „Do not contact“ pflegen. Länderregeln, Einwilligung und automatische Sicherungen.'
keywords: 'outreach leads import csv paste columns found via source custom fields tags consent do not contact unsubscribe bounce country rules export delete backup restore engagement importieren spalten quelle eigene felder einwilligung nicht kontaktieren abmelden länderregeln exportieren löschen sicherung wiederherstellen'
---

**Outreach › Leads** enthält die Personen, die Sie kontaktieren dürfen. Leads bleiben verschlüsselt auf Ihren Computern. Jeder Tarif speichert eine bestimmte Zahl von Leads (10.000 in Pro, 50.000 in Team, 200.000 in Scale); die Liste zeigt „*n* of *max* leads“ (*n* von *max* Leads).

![Die Registerkarte „Leads“ in Outreach mit Leads samt Firma, Land, Status, Fundort und letzter Aktivität, darüber Filter-Chips.](../../../../assets/shots/app/outreach-leads.webp)

## Leads importieren

**Import leads** (Leads importieren) hat drei Schritte: **File** (Datei), **Columns** (Spalten), **Import**.

1. **File.** **Choose a CSV file** (CSV-Datei wählen), oder fügen Sie die Zeilen in das Feld ein, mit einer ersten Zeile aus Spaltennamen.
2. **Columns.** **Match the columns** (Spalten zuordnen): Jede Spalte Ihrer Datei wird zu einem Lead-Feld (Email, First name, Last name, Company, Role, Website, City, Country, Tags), zu einem **Custom field** (eigenes Feld) oder zu **Don’t import** (nicht importieren). Die Spalte mit der E-Mail-Adresse ist erforderlich. Dann:
   - **Found via: where did you find these leads?** (Gefunden über: Wo haben Sie diese Leads gefunden?) **Company website** (Firmenwebsite), **Event** (Veranstaltung), **Referral** (Empfehlung), **Existing customer** (bestehender Kunde) oder **Business directory** (Branchenverzeichnis), mit einer Angabe wie der Veranstaltung. „It goes into the first line of every email’s footer, and EU and UK leads without it can’t be emailed.“ (Das steht in der ersten Zeile der Fußzeile jeder E-Mail, und Leads aus der EU und dem Vereinigten Königreich ohne diese Angabe können nicht angeschrieben werden.)
   - **Source for these leads** (Quelle dieser Leads): Ihre eigenen Worte, zum Beispiel das Produkt, für das sich die Leads registriert haben, um später danach zu filtern.
3. **Import.** **What will happen** (Was passiert) listet die neuen Leads, die Leads, die aktualisiert werden (schon in Ihrer Liste; neue Angaben kommen hinzu), Adressen auf „Do not contact“ (als nicht zu kontaktieren importiert), Adressen, die keine E-Mails empfangen können (ausgelassen), und Leads über dem Limit Ihres Tarifs. Wählen Sie **Import *n* leads** (*n* Leads importieren).

Adressen werden sofort auf ihre Schreibweise geprüft; ihre Mailserver werden über das Netzwerk eines bestätigten Absenders geprüft, sobald Sie einen haben.

Sie können auch einen einzelnen Lead mit **Add lead** (Lead hinzufügen) anlegen oder Personen per Adresse hinzufügen, während Sie [eine Kampagne anlegen](/docs/outreach/campaigns#who).

## Angaben zu einem Lead

Klicken Sie auf einen Lead, um seine Angaben zu sehen und zu ändern: **Email**, **First name** (Vorname), **Last name** (Nachname), **Company** (Firma), **Role** (Funktion), **Website**, **City** (Stadt), **Country** (Land), **Tags**, **Source** (Quelle), **Found via** (Gefunden über), Ihre **Custom fields** (eigenen Felder), **Consent** (Einwilligung: **None**, **Given** oder **Existing customer**, mit Art und Zeitpunkt der Einwilligung) und **Type** (Art: **Business** oder **Personal**, aus der Adresse geschätzt; setzen Sie Personal, wenn Sie es wissen). **History** (Verlauf) zeigt, was geschehen ist: importiert, von einer Kampagne angeschrieben, geantwortet, abgemeldet, gebounct, mit Label versehen.

Die Felder füllen die E-Mail aus: **Insert field** (Feld einfügen) in einer Kampagne fügt Vorname, Firma, Funktion, Stadt usw. des Leads ein.

## Leads finden und sortieren

- **Search leads** (Leads suchen), um einen schnell zu finden.
- Chips: **All**, **Active in last 90 days** (aktiv in den letzten 90 Tagen), **Replied** (geantwortet), **Clicked** (geklickt), **No response** (keine Reaktion), **Bounced** (gebounct), **Unsubscribed** (abgemeldet). Aktiv heißt: eine Antwort oder andere E-Mail von ihnen oder ein Besuch über einen gekennzeichneten Link.
- **Filter by source** (nach Quelle filtern).
- Wählen Sie Leads aus, um **Set source** (Quelle festlegen), **Export**, **Add to do not contact** (zu „Do not contact“ hinzufügen) oder **Delete** (Löschen) auszuführen. Beim Löschen können Sie zusätzlich **Also never contact these addresses again** (Diese Adressen auch nie wieder kontaktieren) wählen.

## Do not contact

„Nobody on this list is ever emailed, by any campaign or mail account in this workspace. Nothing overrides it.“ (Niemand auf dieser Liste erhält je eine E-Mail, von keiner Kampagne und keinem E-Mail-Konto in diesem Workspace. Nichts übergeht sie.) Personen kommen von selbst auf die Liste, wenn sie auf den Abmeldelink klicken, in einer Antwort um Entfernung bitten oder ihre Adresse hart bounct. **Add addresses** (Adressen hinzufügen) fügt Adressen oder ganze Domains hinzu (`company.com` umfasst jede Adresse dort).

**Remove** (Entfernen) nimmt einen Eintrag von der Liste, nachdem Sie den Grund angegeben haben („For example: they asked us in writing to get in touch again.“ – Zum Beispiel: Die Person hat uns schriftlich gebeten, uns wieder zu melden.); Ihr Name und der Grund werden festgehalten.

## Wer automatisch ausgelassen wird <span id="who-is-left-out-automatically"></span>

Wenn Sie in einer Kampagne auswählen, wem Sie schreiben, lässt PassKeel Leads aus, die es nicht anschreiben darf, und zeigt den Grund unter **Left out automatically** (automatisch ausgelassen):

- auf der Liste „Do not contact“,
- in einem Land, dessen Regeln eine vorherige Einwilligung verlangen (zum Beispiel Deutschland, Österreich und Kanada), sofern Sie keine Einwilligung erfasst haben,
- private Adressen in Ländern, die dafür eine Einwilligung verlangen (zum Beispiel die EU und das Vereinigte Königreich),
- in der EU oder im Vereinigten Königreich ohne **Found via**,
- in den letzten 90 Tagen angeschrieben,
- in einer anderen Kampagne aktiv,
- früher gebounct,
- bereits beantwortet: geantwortet, interessiert, jetzt nicht oder falsche Person.

„Nobody can be forced back in; recording consent on a lead is the only way.“ (Niemand lässt sich zwangsweise wieder aufnehmen; der einzige Weg ist, beim Lead eine Einwilligung zu erfassen.) Die Standardwerte pro Land stehen unter **Settings › Outreach › Country rules** (Einstellungen › Outreach › Länderregeln): Sie können eine Regel strenger machen; wer eine lockert, wird zuerst gefragt, und die Änderung wird festgehalten.

## Sicherungen

PassKeel bewahrt auf diesem Computer Kopien Ihrer Outreach-Daten auf: eine pro Tag und eine vor jedem Import. **Settings › Outreach › Backup** zeigt sie. **Export backup** (Sicherung exportieren) speichert eine Datei mit allen Ihren Leads, Kampagnen, Rundschreiben und der Liste „Do not contact“, versiegelt mit einem Passwort, das Sie wählen (mindestens 8 Zeichen; PassKeel kann es nicht wiederherstellen). **Restore backup** (Sicherung wiederherstellen) setzt eine Sicherung an die Stelle der aktuellen Daten, nachdem eine Kopie davon aufbewahrt wurde.
