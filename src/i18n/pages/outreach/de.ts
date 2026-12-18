// Outreach product page strings, German (formal "Sie"). Same shape as en.ts. PassKeel app labels (English only) are
// quoted as the app shows them.
import type { OutreachStrings } from './en';

const outreach: OutreachStrings = {
  meta: {
    title: 'Outreach',
    description: 'Outreach in PassKeel: persönliche Kaltakquise-E-Mails von E-Mail-Konten auf Ihrer eigenen Domain, in ruhigem Tempo zu den Arbeitszeiten jedes Leads, mit Stopp bei jedem, der antwortet oder sich abmeldet – und mit den Antworten direkt in PassKeel. Ab Pro.',
  },
  hero: {
    area: 'Outreach',
    title: 'Kaltakquise per E-Mail, Person für Person.<br class="hidden sm:block" /> <span class="grad">Von Ihrer eigenen Domain.</span>',
    lead: 'Schreiben Sie den Leads, die Sie auswählen, von Ihren eigenen E-Mail-Konten, wie in einem E-Mail-Programm. PassKeel sendet <b class="font-semibold text-ink">jedem eine persönliche E-Mail, in ruhigem Tempo zu seinen Arbeitszeiten</b>, hört bei jedem auf, der antwortet oder sich abmeldet, und hält die Antworten direkt bei der Kampagne.',
    checks: ['Ihre eigene Domain und Ihr Postfach', 'Die Zeitzone jedes Leads', 'Stopp bei Antwort', 'Abmeldelink in jeder E-Mail'],
    tabs: [
      { label: 'Kampagnen', title: 'Jede Kampagne auf einen Blick', desc: 'Status, Absender, Fortschritt, Antworten und die nächste E-Mail jeder Kampagne.', tag: 'Outreach › Campaigns' },
      { label: 'Schreiben', title: 'Schreiben wie eine E-Mail', desc: 'Eine Verfassen-Karte: From, To, Subject, eine Symbolleiste und Ihre Signatur.', tag: 'New campaign › Email' },
      { label: 'Start', title: 'Wissen, wann es losgeht', desc: 'Eine Zusammenfassung mit Change-Links und eine Zeitleiste in der Ortszeit jedes Leads.', tag: 'New campaign › Start' },
      { label: 'Antworten', title: 'Direkt antworten', desc: 'Antworten öffnen sich als Unterhaltungen und werden vom selben Konto beantwortet.', tag: 'Outreach › Replies' },
    ],
    stats: ['Ab <b class="text-ink">Pro</b>', '<b class="text-ink">10.000</b> Leads in Pro', '<b class="text-ink">2–7 Min.</b> zwischen E-Mails', '<b class="text-ink">0</b> Öffnungs-Tracking'],
    guide: 'Zur Outreach-Anleitung',
  },
  why: {
    eyebrow: 'Warum Outreach in PassKeel',
    title: 'Kaltakquise, die sich liest, <span class="grad">als hätten Sie sie selbst geschrieben</span>',
    lead: 'Outreach sendet von denselben E-Mail-Konten, die Sie schon in Mails lesen, über deren eigenes Netzwerk, eine E-Mail nach der anderen. Keine geteilten Versandserver, keine Adresslisten in einer Nachricht.',
    own: ['Ihr eigenes Postfach', 'Kampagnen gehen von einem E-Mail-Konto auf Ihrer eigenen Domain hinaus, einmalig mit einem Code bestätigt. Antworten landen in diesem Postfach.'],
    pace: ['Ein menschliches Tempo', 'Arbeitstage und Arbeitszeiten in der Zeitzone jedes Leads, einige Minuten Abstand, innerhalb eines kleinen Tageslimits pro Konto.'],
    stop: ['Hört von selbst auf', 'Eine Antwort, eine Abmeldung oder ein Bounce nimmt den Lead sofort heraus. Zu viele Bounces oder Abmeldungen pausieren die Kampagne.'],
  },
  senders: {
    eyebrow: 'Absender',
    title: 'Senden von <span class="grad">einer Domain, die Ihnen gehört</span>',
    lead: 'Ein Absender ist ein E-Mail-Konto in Mails auf Ihrer eigenen Domain. Wählen Sie es in der Liste „From“ einer neuen Kampagne und bestätigen Sie einen 6-stelligen Code, den PassKeel von dieser Adresse an sie selbst sendet.',
    bullets: [
      'Die Liste <b>From</b> lässt sich nach Name, Adresse oder Domain durchsuchen und markiert Absender als <b>Verified</b> (bestätigt), <b>Not verified yet</b> (noch nicht bestätigt) oder <b>Can’t send</b> (kann nicht senden)',
      'PassKeel findet den Code selbst im Postfach (Posteingang, Junk oder Gesendet), sodass Sie ihn selten eintippen',
      'Kostenlose Postfächer wie Gmail, Outlook.com oder Yahoo können keine Kampagnen senden: Das schützt Ihre Konten und die Menschen, denen Sie schreiben',
      'SPF, DKIM und DMARC Ihrer Domain werden einmal täglich geprüft, mit Tipps, wenn etwas schwach ist',
      'Jedes Konto sendet standardmäßig bis zu 30 E-Mails am Tag (höchstens 50); neue Konten beginnen bei 10 und steigen um 5 pro Woche',
    ],
    link: 'Absender und Bestätigung',
    shotTitle: 'Neue Kampagne · From',
  },
  leads: {
    eyebrow: 'Leads',
    title: 'Ihre Leads bleiben <span class="grad">Ihre – und verschlüsselt</span>',
    lead: 'Importieren Sie Leads aus einer CSV-Datei oder fügen Sie sie ein, ordnen Sie die Spalten zu und geben Sie an, wo Sie sie gefunden haben. Sie werden verschlüsselt auf Ihren Computern aufbewahrt.',
    bullets: [
      'Felder für Name, Firma, Funktion, Stadt, Land, Tags und Ihre eigenen Felder, die Sie in der E-Mail verwenden',
      '<b>Found via</b> hält fest, wo Sie jeden Lead gefunden haben; das steht in der Fußzeile jeder E-Mail',
      'Eine Liste <b>Do not contact</b>, die nichts übergeht: Abmeldungen, Löschanfragen und harte Bounces kommen von selbst hinzu',
      'Länderregeln lassen Leads aus, die eine vorherige Einwilligung brauchen, private Adressen, wo das Gesetz es verlangt, und alle, die in den letzten 90 Tagen eine E-Mail erhalten haben',
      'Nach Reaktion filtern: geantwortet, geklickt, keine Reaktion, gebounct oder abgemeldet',
    ],
    link: 'Leads importieren und verwalten',
    shotTitle: 'Outreach · Leads',
  },
  email: {
    eyebrow: 'Der Schritt „Email“',
    title: 'Schreiben Sie <span class="grad">wie in einem E-Mail-Programm</span>',
    lead: 'Der Schritt „Email“ einer neuen Kampagne ist eine einzige Verfassen-Karte. Was Sie schreiben, ist die E-Mail, die jeder Lead erhält – mit seinen eigenen Angaben ausgefüllt.',
    items: [
      ['mail', 'From und To', 'From ist eine durchsuchbare Liste Ihrer Absender; To zeigt, wer die E-Mail erhält, mit Change, um zu den Leads zurückzugehen.'],
      ['file', 'Eine vertraute Symbolleiste', 'Bold, Italic, Link, List, Insert field für die Angaben des Leads und Templates mit einer Start-E-Mail.'],
      ['eye', 'Ansicht als Lead', 'Wechseln Sie von Write zur Ansicht als Lead und wählen Sie einen Lead, um genau zu sehen, was er erhält.'],
      ['zap', 'Stellen zum Ausfüllen', 'Die [eingeklammerten] Stellen der Start-E-Mail bleiben hervorgehoben, bis Sie sie durch eigene Worte ersetzen.'],
      ['lock', 'Signatur und Fußzeile', 'Ihre Signatur unter der Nachricht und eine gesperrte Fußzeile mit Ihrer Firma, Anschrift, Datenschutzhinweis und Abmeldelink.'],
      ['check', 'Before you start', 'Eine Checkliste neben der Karte: was passt, was zu beheben ist, und Show me, um direkt hinzuspringen. Dann Send me a test.'],
    ] as [string, string, string][],
    shotTitle: 'Neue Kampagne · Email',
  },
  start: {
    eyebrow: 'Der Schritt „Start“',
    title: 'Sehen Sie genau, <span class="grad">wann die ersten E-Mails hinausgehen</span>',
    lead: 'Bevor etwas gesendet wird, fasst der Schritt „Start“ die Kampagne zusammen und zeigt, wann die ersten E-Mails hinausgehen – in der Ortszeit jedes Leads.',
    bullets: [
      '<b>Ready to start</b> (startbereit): wer, von wem, die E-Mail, Link-Tracking und das Tempo, jeweils mit einem Link <b>Change</b> (ändern)',
      '<b>When</b> (wann): <b>Start now</b> (jetzt starten) oder <b>Schedule…</b> (planen) mit Datum und Uhrzeit, mit einer Zeitleiste der ersten E-Mails in der Ortszeit jedes Leads',
      'Eine kurze Bestätigung, dass es sich um Geschäftskontakte handelt, denen Sie rechtmäßig schreiben dürfen; <b>What this means</b> erklärt sie',
      '<b>Sends from this computer while PassKeel is open</b> (sendet von diesem Computer, solange PassKeel geöffnet ist): Ist PassKeel geschlossen, pausiert der Versand und setzt später fort',
      'Solange etwas zu beheben ist, bleibt <b>Start campaign</b> nicht verfügbar, und der Grund steht rot daneben, mit einem Link zur Lösung',
    ],
    link: 'Eine Kampagne anlegen',
    shotTitle: 'Neue Kampagne · Start',
  },
  replies: {
    eyebrow: 'Antworten',
    title: 'Antworten kommen <span class="grad-cyan">zur Kampagne zurück</span>',
    lead: 'Jede Antwort ist eine Unterhaltung, die Sie in Outreach lesen und beantworten – vom selben Konto, im selben Verlauf, wie eine Antwort in Mails.',
    items: [
      'Ein Lead, der antwortet, wird sofort aus der Kampagne genommen, bei jeder Antwort',
      'Antworten wie „unsubscribe“ oder „remove me“ setzen die Adresse auf „Do not contact“',
      'Antworten mit Labels versehen: Interested, Meeting booked, Not now oder Wrong person',
      'Nach New, Waiting for your answer oder All filtern',
      'Jede Kampagne zeigt Kontaktierte, heute Gesendete, Antworten, Abmeldungen, Bounces und – wenn Sie Links kennzeichnen – Besuche auf Ihrer Website',
      'Die Benachrichtigungszentrale meldet, wenn eine Kampagne fertig ist oder sich selbst pausiert',
    ],
    link: 'Eine Kampagne ausführen und Antworten beantworten',
    shotTitle: 'Outreach · Replies',
  },
  rules: {
    eyebrow: 'Eingebaut, nicht abschaltbar',
    title: 'Die Regeln, die <span class="grad">Ihre Domain vertrauenswürdig halten</span>',
    cards: [
      ['shield', 'Abmeldung in jeder E-Mail', 'Ein Abmeldelink mit einem Klick samt Header, Ihr Firmenname und Ihre Postanschrift sowie ein Datenschutzhinweis, warum die Person die E-Mail erhalten hat.'],
      ['clock', 'Stetig statt massenhaft', 'Zufällig 2 bis 7 Minuten zwischen E-Mails, nur zu Arbeitszeiten und höchstens 200 am Tag für den gesamten Workspace.'],
      ['zap', 'Pausiert sich selbst', 'Bei 3 % Bounces, 5 % Abmeldungen oder wenn der E-Mail-Anbieter einen Versand ablehnt oder die Prüfungen der Domain fehlschlagen.'],
      ['eye', 'Kein Öffnungs-Tracking', 'Keine Tracking-Pixel und keine Lesebestätigungen, niemals. Antworten sind der Maßstab; das Kennzeichnen von Links ist freiwillig.'],
    ] as [string, string, string][],
  },
  broadcasts: {
    title: 'Auch Rundschreiben',
    text: 'Eine Nachricht an die Leads, die Sie nach Regeln oder Tags auswählen, gesendet im Kampagnentempo. Jede Person erhält ihre eigene E-Mail, nie eine Liste von Adressen.',
  },
  plans: {
    eyebrow: 'Outreach ab Pro',
    title: 'Die Tarife unterscheiden sich darin, <span class="grad">wie viele Leads Sie speichern</span>',
    lead: 'Pro, Team und Scale enthalten Outreach mit denselben Versandlimits. Free und Solo zeigen es an, damit Sie sehen, was es kann, bevor Sie upgraden.',
    items: [['Pro', '10.000'], ['Team', '50.000'], ['Scale', '200.000']] as [string, string][],
    unit: 'gespeicherte Leads',
    link: 'Tarife vergleichen',
  },
  faq: {
    title: 'Fragen zu Outreach',
    items: [
      { q: 'Welche Tarife enthalten Outreach?', a: 'Pro, Team und Scale. Sie speichern bis zu 10.000, 50.000 und 200.000 Leads, und die Versandlimits sind in allen dreien gleich. In Free und Solo zeigt Outreach, was es kann, und bietet „See plans“ an. <a class="link" href="{pricing}">Tarife vergleichen</a>.' },
      { q: 'Welche Adressen können senden?', a: 'Ein E-Mail-Konto in Mails auf Ihrer eigenen Domain, einmalig mit einem 6-stelligen Code bestätigt. Kostenlose Postfächer wie Gmail, Outlook.com oder Yahoo können keine Kampagnen senden. Konten, die mit Google angemeldet sind, können senden, sobald Google PassKeel freigegeben hat; bis dahin fügen Sie das Konto mit einem App-Passwort hinzu.' },
      { q: 'Wird über die Server von PassKeel gesendet?', a: 'Nein. Kampagnen-E-Mails gehen über Ihr eigenes E-Mail-Konto hinaus, über dessen eigenes Netzwerk, von Ihrem Computer, solange PassKeel geöffnet ist. Sie zählen auch zum Versandlimit dieses Kontos, und eine Kampagne lässt immer Platz für Ihre gewöhnlichen E-Mails.' },
      { q: 'Kann ich Nachfass-E-Mails senden?', a: 'Noch nicht. Eine Kampagne sendet jedem Lead eine persönliche E-Mail und hört bei jedem auf, der antwortet. Antworten beantworten Sie in Outreach.' },
      { q: 'Wem darf ich schreiben?', a: 'Geschäftskontakten, denen Sie rechtmäßig schreiben dürfen, an ihre geschäftliche Adresse. PassKeel lässt Leads in Ländern aus, die eine vorherige Einwilligung verlangen, sofern Sie diese nicht erfasst haben, außerdem private Adressen, wo das Gesetz eine Einwilligung verlangt, alle auf „Do not contact“ und alle, die in den letzten 90 Tagen eine E-Mail erhalten haben. Gekaufte Verbraucherlisten und gesammelte private Adressen sind nicht erlaubt. Siehe die <a class="link" href="{aup}">Nutzungsrichtlinie</a>.' },
      { q: 'Verfolgen Sie Öffnungen?', a: 'Nein. Es gibt keine Tracking-Pixel und keine Lesebestätigungen. Wenn Sie „Tag links“ einschalten, hängt PassKeel an jeden Weblink einen kurzen Verweis an, damit Sie sehen, welche Seiten Ihrer Website ein Lead darüber besucht hat.' },
    ],
  },
};

export default outreach;
