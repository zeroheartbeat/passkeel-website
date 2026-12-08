// Proxy checker page strings, German (formal "Sie"). Same shape as en.ts. Formats and examples are code; PassKeel
// app labels (English only) are quoted as the app shows them.
import type { ProxyCheckerStrings } from './en';

const proxyChecker: ProxyCheckerStrings = {
  meta: {
    title: 'Proxy-Checker für viele Proxys: SOCKS5- und HTTP-Proxys sicher prüfen',
    description: 'So prüfen Sie Proxys sicher: HTTP-, HTTPS- und SOCKS5-Proxys kostenlos und in großer Zahl mit PassKeel auf Ihrem eigenen Computer testen – Erreichbarkeit, Latenz, Ausgangs-IP, Land und Netz – und warum es riskant ist, Proxy-Passwörter in Online-Checker einzufügen.',
  },
  hero: {
    eyebrow: 'Proxy-Checker',
    title: 'Viele Proxys auf einmal prüfen – <span class="grad">ohne sie aus der Hand zu geben</span>',
    lead: 'Ein sicherer Weg, HTTP-, HTTPS- und SOCKS5-Proxys zu testen: auf Ihrem eigenen Computer, sodass Ihre Proxy-Passwörter nie auf dem Server eines Fremden landen. Kostenlos in der Desktop-App PassKeel.',
    download: 'PassKeel kostenlos herunterladen',
    how: 'So prüfen Sie Proxys',
  },
  risk: {
    eyebrow: 'Bevor Sie etwas einfügen',
    title: 'Warum Online-Proxy-Checker <span class="grad">riskant sind</span>',
    paras: [
      'Um einen Proxy zu testen, muss sich eine Website von ihrem eigenen Server aus mit ihm verbinden. Sie geben ihr also die vollständige Adresse, den Benutzernamen und das Passwort. Was die Website auch verspricht: Diese Zeilen stehen jetzt in ihren Anfrageprotokollen, ihrer Datenbank oder ihrem Speicher.',
      'Proxy-Zugangsdaten sind bares Geld: Wer sie hat, kann Ihren bezahlten Datenverkehr verbrauchen, Ihren Proxy sperren lassen oder eigenen Verkehr über eine IP leiten, die mit Ihren Konten verknüpft ist. Kostenlose Checker kosten Geld im Betrieb – und manche bezahlen ihn mit dem, was Sie einfügen.',
      'Wer vom eigenen Computer aus prüft, vermeidet all das. Den Proxy sehen dann nur Sie, Ihr Proxy-Anbieter und die Seite, die die Prüfung über ihn abruft.',
    ],
    safeTitle: 'Sicher prüfen – kurz gesagt',
    safe: [
      'Führen Sie die Prüfung auf Ihrem eigenen Computer aus, nicht auf dem Server eines anderen',
      'Testen Sie über den Proxy gegen eine einfache IP-Echo-Seite und vergleichen Sie die Ausgangs-IP mit der erwarteten',
      'Ermitteln Sie Land und Netz der Ausgangs-IP aus einer lokalen Datenbank',
      'Speichern Sie die Passwörter verschlüsselt und halten Sie sie aus Protokollen und Screenshots heraus',
      'Prüfen Sie vor der Nutzung erneut: Residential-IPs wechseln, und Tarife laufen ab',
    ],
  },
  formats: {
    eyebrow: 'Formate',
    title: 'Proxy-Listenformate, <span class="grad">die PassKeel liest</span>',
    lead: 'Ein Proxy pro Zeile. Leere Zeilen und Zeilen, die mit # beginnen, werden übersprungen, Duplikate weggelassen, und eine Zeile, die sich nicht lesen lässt, wird mit ihrer Zeilennummer gemeldet.',
    head: ['Format', 'Beispiel', 'Hinweise'],
    notes: [
      'Ohne Zugangsdaten. Der Typ kommt aus der Listeneinstellung (HTTP, sofern Sie nichts anderes wählen).',
      'Das häufigste Anbieterformat. Das Passwort darf Doppelpunkte enthalten.',
      'URL-Schreibweise, wie viele Anbieter sie anzeigen.',
      'Zuerst die Adresse, die Zugangsdaten nach dem @.',
      'Jedes Format kann mit http://, https:// oder socks5:// beginnen, um den Typ pro Zeile festzulegen.',
    ],
    types: 'Typen: <b class="text-ink">HTTP</b>, <b class="text-ink">HTTPS</b> und <b class="text-ink">SOCKS5</b> (socks5h wird als SOCKS5 gelesen). IPv6-Adressen stehen in eckigen Klammern: <code class="font-mono text-[14px]">[2001:db8::1]:1080</code>. SOCKS4 wird nicht unterstützt, weil es Hostnamen in Ihrem eigenen Netzwerk auflöst.',
  },
  terms: {
    eyebrow: 'Die Ergebnisse lesen',
    title: 'Erreichbarkeit, Latenz, Ausgangs-IP <span class="grad">und Anonymität</span>',
    items: [
      ['Erreichbar', 'Der Proxy hat die Verbindung und die Anmeldung angenommen und eine Anfrage ins Internet weitergeleitet. „Nicht erreichbar“ bedeutet meist eine falsche Adresse oder einen falschen Port, ein falsches Passwort oder einen abgelaufenen Tarif.'],
      ['Latenz', 'Wie lange eine Anfrage über den Proxy dauert, in Millisekunden. Unter 300 ms fühlt sich Surfen normal an; bei einigen Sekunden kriechen die Seiten.'],
      ['Ausgangs-IP und Land', 'Die Adresse, die Websites sehen, wenn Sie den Proxy nutzen, und wo sie liegt. Sie kann von der eigenen Adresse des Proxys abweichen: Rotierende und Residential-Proxys gehen an anderer Stelle ins Netz.'],
      ['Anonymität', 'Ob eine Website erkennen kann, dass Sie einen Proxy nutzen. „Transparente“ Proxys geben Ihre echte IP in Headern weiter, „anonyme“ verbergen sie, geben sich aber als Proxy zu erkennen, „Elite“-Proxys wirken wie ein normaler Besucher. Prüfen Sie fürs Surfen außerdem, dass die Ausgangs-IP kein bekanntes Rechenzentrum ist.'],
    ],
  },
  how: {
    eyebrow: 'Kostenlos, auf Ihrem Computer',
    title: 'Hunderte Proxys prüfen – <span class="grad">in PassKeel</span>',
    lead: 'Die Proxy-Bibliothek von PassKeel prüft Ihre Proxys von Ihrem eigenen Computer aus. Fügen Sie eine ganze Liste ein: PassKeel prüft 16 gleichzeitig und zeigt jedes Ergebnis, sobald es vorliegt.',
    steps: [
      ['Herunterladen', 'Installieren Sie PassKeel für Windows aus dem Microsoft Store und legen Sie in der App ein kostenloses Konto an.'],
      ['„Proxies“ öffnen', 'Wählen Sie in der Seitenleiste „Proxies“.'],
      ['Liste einfügen', 'Wählen Sie „Add proxy ▾ › Paste a list…“, fügen Sie einen Proxy pro Zeile ein und wählen Sie den Typ für Zeilen ohne Typangabe.'],
      ['Prüfen', 'Lassen Sie „Check them after adding“ angehakt, oder wählen Sie jederzeit „Check all“.'],
    ],
    shotTitle: 'Proxies',
    results: [
      ['Funktioniert oder nicht – und warum', 'Keine Verbindung, Passwort erforderlich, falsches Passwort, zu langsam, Adresse nicht gefunden oder falscher Typ.'],
      ['Geschwindigkeit', 'Die Latenz jedes Proxys in Millisekunden.'],
      ['Ausgangs-IP und Standort', 'Die Adresse, die Websites sehen werden, mit Land, Region und Stadt.'],
      ['Netz', 'Das Anbieternetz (ISP und ASN), zu dem die Ausgangs-IP gehört.'],
      ['Auf Ihrem Computer', 'Die Prüfungen laufen über den Proxy zu öffentlichen IP-Echo-Seiten; der Standort stammt aus einer Datenbank auf Ihrem Computer.'],
      ['Passwörter bleiben verschlüsselt', 'Verschlüsselt auf Ihrem Computer gespeichert, nie in Protokollen angezeigt und aus CSV-Exporten herausgehalten.'],
    ],
    more: 'Mehr über Proxys in PassKeel',
    free: 'Kostenlos für 5 Profile, mit allen Funktionen. Windows 10 und 11.',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Fragen zum Proxy-Checker',
    items: [
      { q: 'Gibt es einen kostenlosen Online-Proxy-Checker, dem ich meine Proxys anvertrauen kann?', a: 'Ein Online-Checker muss sich von seinem eigenen Server aus mit Ihrem Proxy verbinden und braucht dafür die vollständige Adresse und das Passwort. Selbst eine ehrliche Website hält sie in ihren Protokollen oder ihrem Speicher, und wer sie hat, kann Ihren bezahlten Datenverkehr nutzen. Prüfen Sie Proxys stattdessen von Ihrem eigenen Computer aus.' },
      { q: 'Wie prüfe ich viele Proxys auf einmal?', a: 'Öffnen Sie in PassKeel <b>Proxies</b>, wählen Sie <b>Add proxy ▾ › Paste a list…</b>, fügen Sie einen Proxy pro Zeile ein, lassen Sie <b>Check them after adding</b> angehakt und fügen Sie sie hinzu. Später prüft <b>Check all</b> die ganze Liste erneut, oder Sie markieren Zeilen und wählen <b>Check</b>. PassKeel prüft 16 Proxys gleichzeitig.' },
      { q: 'Welche Proxy-Typen prüft PassKeel?', a: 'HTTP, HTTPS und SOCKS5 (socks5h wird als SOCKS5 gelesen), mit oder ohne Benutzername und Passwort. SOCKS4 wird nicht unterstützt: Es löst Hostnamen auf Ihrem Computer auf und verrät Ihrem eigenen Netzwerk so die besuchten Websites.' },
      { q: 'Zeigt PassKeel die Anonymitätsstufe eines Proxys?', a: 'Nein. PassKeel zeigt, ob der Proxy funktioniert, wie schnell er ist, welche Ausgangs-IP Websites sehen werden, wo diese IP liegt (Land, Region, Stadt) und zu welchem Netz sie gehört. So wissen Sie, welchen Standort und welches Netz eine Website sieht. Proxys, die Ihre echte IP in Headern weitergeben, sind bei kostenpflichtigen Anbietern selten.' },
      { q: 'Verlassen meine Proxy-Passwörter meinen Computer?', a: 'Nicht für die Prüfung: Sie läuft auf Ihrem Computer, über den Proxy, zu öffentlichen IP-Echo-Seiten (ipify, checkip von Amazon, icanhazip), und der Standort stammt aus einer Datenbank auf Ihrem Computer. Passwörter werden verschlüsselt auf Ihrem Computer gespeichert. Synchronisieren Sie ein Profil mit Ihrem Konto, reisen seine Proxy-Einstellungen in den verschlüsselten Sync-Daten des Profils mit – wie der Rest des Profils.' },
      { q: 'Ist der Proxy-Checker von PassKeel kostenlos?', a: 'Ja. PassKeel ist für 5 Profile kostenlos, mit allen Funktionen, Proxy-Prüfungen eingeschlossen. Es läuft unter Windows 10 und 11.' },
      { q: 'Was bedeutet „Not working“?', a: 'PassKeel sagt Ihnen den Grund in klaren Worten: keine Verbindung, Passwort erforderlich, Passwort falsch, zu langsam, Adresse nicht gefunden oder falscher Typ (etwa ein SOCKS5-Proxy, der als HTTP hinzugefügt wurde).' },
      { q: 'Warum ist der Standort des Proxys für meinen Browser wichtig?', a: 'Websites vergleichen den Standort Ihrer IP mit der Zeitzone und den Sprachen Ihres Browsers. In PassKeel folgen Zeitzone, Sprachen und Standort jedes Profils standardmäßig dem Ausgang seines Proxys. <a class="link" href="{fingerprints}">So funktionieren Fingerprints in PassKeel</a>.' },
    ],
  },
};

export default proxyChecker;
