// Fingerprint & leak check page strings, German (formal "Sie"). Same shape as en.ts.
import type { FingerprintCheckStrings } from './en';

const fingerprintCheck: FingerprintCheckStrings = {
  meta: {
    title: 'Browser-Fingerprint- und Leak-Test – kostenlos',
    description: 'Kostenloser Fingerprint- und Leak-Test für Ihren Browser: prüft IP, Zeitzone und Sprache gegen Ihren Standort, WebRTC-Leaks, Canvas und WebGL, Automatisierungsspuren und die Stimmigkeit des User Agents. Läuft in Ihrem Browser; nichts wird gespeichert.',
  },
  hero: {
    eyebrow: 'Kostenloses Werkzeug',
    title: 'Browser-Fingerprint- <span class="grad">&amp; Leak-Test</span>',
    lead: 'Sehen Sie, was Websites sehen: Ihre IP und ihren Standort, Abweichungen bei Zeitzone und Sprache, WebRTC-Leaks, Canvas und WebGL, Automatisierungsspuren und die Stimmigkeit des User Agents. Die Prüfungen laufen in Ihrem Browser.',
  },
  card: {
    title: 'Fingerprint- &amp; Leak-Prüfung',
    running: 'Läuft …',
    pill: 'Ihr Browser wird geprüft …',
    wait: 'Das dauert einige Sekunden (WebRTC wartet auf den STUN-Server).',
    badge: 'Prüfung',
  },
  copy: 'Ergebnisse kopieren',
  rerun: 'Erneut prüfen',
  copied: 'Kopiert',
  privacy: '<b>Ihre Privatsphäre:</b> Jede Browserprüfung läuft lokal in Ihrem Browser. Nichts, was diese Seite über Ihren Fingerprint erfährt, wird an uns gesendet oder gespeichert, und diese Seite lädt keine Analysewerkzeuge. Die einzige Anfrage an unseren Server ist die IP-Abfrage: Sie sieht Ihre IP-Adresse (wie jede Website, die Sie besuchen), und die Adresse wird weder gespeichert noch protokolliert. Die WebRTC-Prüfung fragt außerdem einen öffentlichen STUN-Server (von Google) nach Ihrer Adresse – dieselbe Anfrage, die Videokonferenz-Websites stellen.',
  cta: {
    title: 'Sie betreiben mehrere Konten?',
    text: 'PassKeel gibt jedem Profil eine eigene, zum Proxy passende Zeitzone und Sprache, hält WebRTC beim Proxy, gibt jedem Profil eine eigene Canvas- und GPU-Identität und hält navigator.webdriver auch mit angehängter Automatisierung aus. Kostenlos für 5 Profile, mit allen Funktionen.',
    button: 'PassKeel kostenlos holen',
  },
  explain: {
    eyebrow: 'Was die Prüfungen bedeuten',
    title: 'Jede Prüfung – und <span class="grad">wie Sie das Problem beheben</span>',
    lead: '„Bestanden“ heißt: wirkt wie ein gewöhnlicher Browser. „Info“ ist wissenswert, aber kein Problem. „Warnung“ ist ungewöhnlich, und manche Websites bemerken es vielleicht. „Problem“ ist ein klares Leak oder ein Widerspruch, den echte Geräte nicht haben.',
    fixLabel: 'So beheben Sie es:',
    items: {
      ip: {
        what: 'Die Adresse, die jede Website sieht, wo sie liegt und zu welchem Netz sie gehört. Die Kennzeichnung „Hosting-Netz“ ist ein Hinweis aus einer Liste von Cloud-, Hosting- und CDN-Netzen: Websites behandeln Verkehr aus diesen Netzen als wahrscheinlichen VPN- oder Proxy-Verkehr.',
        fix: 'Für Konten, die wie ein Privatnutzer wirken sollen, nutzen Sie einen Residential- oder Mobil-Proxy statt eines Rechenzentrums-Proxys – und einen Proxy pro Konto.',
      },
      timezone: {
        what: 'Ihr Browser teilt jeder Seite per JavaScript seine Zeitzone mit. Liegt Ihre IP in Deutschland, läuft Ihre Uhr aber nach New Yorker Zeit, ist das eines der am leichtesten erkennbaren Anzeichen für Proxy oder VPN.',
        fix: 'Stellen Sie die Zeitzone des Browserprofils auf den Standort des Proxys ein. Ändern Sie beides zusammen, und ändern Sie die Zeitzone vollständig: Ein Zeitzonenname, der nicht zum Uhrzeitversatz passt, ist selbst ein Erkennungsmerkmal.',
      },
      language: {
        what: 'navigator.languages und der Header Accept-Language nennen Ihre bevorzugten Sprachen. Überall wird auf Englisch gesurft, Englisch allein ist also keine Warnung; eine Sprache, die im Land der IP niemand spricht, ist ein schwaches Signal.',
        fix: 'Geben Sie jedem Profil Sprachen, die zum Land seines Proxys passen – meist die Landessprache, gefolgt von Englisch.',
      },
      webrtc: {
        what: 'WebRTC (genutzt für Videoanrufe) kann Ihre öffentliche Adresse ermitteln, indem es einen STUN-Server direkt fragt – am Proxy vorbei. Findet es eine andere öffentliche Adresse als die, die Websites sehen, ist Ihre echte IP durchgesickert.',
        fix: 'Beschränken Sie WebRTC auf den Proxy (die Chromium-Richtlinie „disable non-proxied UDP“) oder schalten Sie es im Profil ab. Nur verborgene lokale Namen oder gar keine Adressen – das ist das sichere Ergebnis.',
      },
      canvas: {
        what: 'Eine Seite zeichnet Text und Formen auf ein unsichtbares Canvas und bildet einen Hash der Pixel. Grafiktreiber, Schriftarten und Einstellungen lassen das Ergebnis von Gerät zu Gerät abweichen. Ein eindeutiger Hash ist normal und für sich genommen kein Problem.',
        fix: 'Wichtig wird er, wenn mehrere Konten, die nichts miteinander zu tun haben sollen, denselben Hash teilen. Geben Sie jedem Profil eine eigene, stabile Canvas-Identität. Rauschen, das sich bei jedem Auslesen ändert, ist erkennbar – Stabilität zählt also auch.',
      },
      webgl: {
        what: 'WebGL verrät Hersteller und Modell Ihrer GPU (den „unmasked renderer“) samt ihren Grenzwerten und ihrer Zeichenausgabe. Eine Apple-GPU mit Windows-User-Agent oder ein Direct3D-Renderer auf einem Mac kommen auf echten Geräten nicht vor.',
        fix: 'Halten Sie die angegebene GPU stimmig mit dem Betriebssystem, das der Browser angibt, und für ein Profil bei jedem Öffnen gleich.',
      },
      automation: {
        what: 'navigator.webdriver ist true, wenn ein Browser mit Standardeinstellungen von Selenium, Puppeteer oder Playwright gesteuert wird. Treibervariablen (etwa die cdc_-Schlüssel von chromedriver) und ein User Agent „HeadlessChrome“ verraten Automatisierung ebenfalls.',
        fix: 'Nutzen Sie einen Browser, der navigator.webdriver verbirgt und keine Treibervariablen einschleust, und starten Sie nicht headless mit Headless-User-Agent. Hinweis: Diese Prüfung meldet auch unsere eigenen Testwerkzeuge, die einen Headless-Browser nutzen.',
      },
      useragent: {
        what: 'Chromium-Browser beschreiben sich auf drei Arten: mit dem User-Agent-String, mit navigator.platform und mit den User-Agent Client Hints (navigator.userAgentData). Ein User-Agent-Umschalter ändert meist nur die erste.',
        fix: 'Ändern Sie die ganze Identität zusammen, sodass Betriebssystem, Version und Mobil-Kennzeichen überall übereinstimmen.',
      },
      hardware: {
        what: 'Bildschirmgröße, Pixelverhältnis, Farbtiefe, CPU-Threads und Gerätespeicher. Browser melden Speicher nur als 0,25 bis 32 GB in Zweierpotenzen – ein Wert wie 6 GB kann also nicht von einem echten Browser stammen.',
        fix: 'Verwenden Sie realistische Kombinationen: eine gängige Bildschirmgröße für das angegebene Gerät, ein passendes Pixelverhältnis und plausible Werte für CPU und Speicher.',
      },
    },
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Fragen zum Test',
    items: [
      { q: 'Ist dieser Test kostenlos? Brauche ich ein Konto?', a: 'Ja, er ist kostenlos, und Sie müssen sich nirgends registrieren. Öffnen Sie die Seite, und die Prüfungen laufen von selbst.' },
      { q: 'Welche Daten sendet oder speichert diese Seite?', a: 'Jede Browserprüfung läuft lokal in Ihrem Browser, und nichts, was sie misst, wird an uns gesendet oder gespeichert. Diese Seite lädt keine Analysewerkzeuge. Die einzige Anfrage an unseren Server ist die IP-Abfrage: Sie sieht Ihre IP-Adresse, wie jede Website, die Sie besuchen, und die Adresse wird weder gespeichert noch protokolliert. Die WebRTC-Prüfung fragt außerdem einen öffentlichen STUN-Server (von Google) nach Ihrer Adresse – dieselbe Anfrage, die Videokonferenz-Websites stellen.' },
      { q: 'Mein Canvas-Hash ist eindeutig. Werde ich verfolgt?', a: 'Nicht allein deshalb. Fast jedes Gerät erzeugt ein leicht anderes Canvas-Bild, ein eindeutiger Hash ist also normal. Zum Problem wird er, wenn mehrere Konten, die nichts miteinander zu tun haben sollen, denselben Hash teilen – so verknüpfen Websites sie.' },
      { q: 'Warum gibt es für eine Rechenzentrums-IP eine Warnung und kein Problem?', a: 'Viele ehrliche Menschen nutzen VPNs und Cloud-Dienste. Doch viele Websites stufen Hosting-Netze als riskanter ein – für Konten, die wie ein Privatnutzer wirken sollen, ist das also wissenswert. Die Kennzeichnung ist ein Hinweis aus einer Liste von Hosting-Netzen, kein Beweis in die eine oder andere Richtung.' },
      { q: 'Der Test sagt, WebRTC zeigt gar keine Adressen. Ist das schlecht?', a: 'Nein. Es bedeutet, dass WebRTC keine direkten Verbindungen an Ihrer Verbindung vorbei aufbauen und Ihre Adresse daher nicht verraten kann. So sieht ein Browser aus, dessen WebRTC auf den Proxy beschränkt ist.' },
      { q: 'Warum ist navigator.webdriver ein Problem?', a: 'Browser setzen den Wert auf true, wenn Automatisierungssoftware sie steuert, und Websites lesen ihn als Erstes. Normale Browser melden false. Automatisieren Sie einen Browser bewusst, nutzen Sie einen, der den Wert auf false hält.' },
      { q: 'Wie behebe ich eine Abweichung bei Zeitzone oder Sprache?', a: 'Passen Sie beides an den Proxy an: die Zeitzone seines Standorts und die Sprachen, die dort gesprochen werden. Anti-Detect-Browser wie PassKeel setzen beides für jedes Profil aus dem Ausgangsstandort des Proxys.' },
      { q: 'Heißt jede bestandene Prüfung, dass ich nicht erkannt werden kann?', a: 'Das kann kein Test versprechen. Websites achten auch auf Verhalten, Cookies, Kontoverlauf und viele Signale, die eine einzelne Seite nicht sieht. Dieser Test findet die häufigen, leicht erkennbaren Leaks und Widersprüche.' },
    ],
    credits: 'IP-Standort: <a class="link" href="https://db-ip.com">IP Geolocation by DB-IP</a>, lizenziert unter <a class="link" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Die Kennzeichnung „Hosting-Netz“ ist unser Hinweis aus einer Liste von Hosting-, Cloud- und CDN-Netzen.',
  },
};

export default fingerprintCheck;
