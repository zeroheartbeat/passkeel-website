// Fingerprints product page strings, German (formal "Sie"). Same shape as en.ts.
import type { FingerprintsStrings } from './en';

const fingerprints: FingerprintsStrings = {
  meta: {
    title: 'Fingerprints',
    description: 'PassKeel erzeugt pro Profil ein stimmiges, gewöhnliches Gerät und wendet es in der Browser-Engine an – stabil bei jedem Start und auf jedem Computer.',
  },
  hero: {
    area: 'Fingerprints',
    title: 'Jedes Profil ist ein <br class="hidden sm:block" /><span class="grad">stimmiges, gewöhnliches Gerät</span>',
    lead: 'Websites vergleichen Dutzende Browserwerte miteinander und mit Ihrer IP-Adresse. PassKeel erzeugt sie als einen zusammenhängenden Satz und hält sie stabil – so sieht ein Profil heute, morgen und auf Ihrem anderen Computer gleich aus.',
    checks: ['In der Engine angewendet', 'Fester Seed pro Profil', 'Passend zum Proxy', 'Auf jedem Computer gleich'],
    tabs: [
      { label: 'Fingerprint', title: 'Erzeugte Einstellungen', desc: 'Das Gerät, das ein Profil darstellt, erzeugt nach Regeln echter Geräte.', tag: 'Profile editor › Fingerprint' },
      { label: 'Allgemein', title: 'Profil-Grundlagen', desc: 'Name, Gruppe, Tags, Notizen und Startseiten.', tag: 'Profile editor › General' },
      { label: 'Proxy & Standort', title: 'Proxy und Standort', desc: 'Zeitzone, Sprachen und Standort folgen dem Proxy.', tag: 'Profile editor › Proxy' },
      { label: 'Erweitert', title: 'Einstellungen als JSON', desc: 'Das vollständige Einstellungsdokument, geprüft während der Eingabe.', tag: 'Profile editor › Advanced' },
    ],
    stats: ['<b class="text-ink">10</b> kontrollierte Bereiche', '<b class="text-ink">1</b> Seed pro Profil', '<b class="text-ink">50 km</b> Standortwarnung', 'Identität als <b class="text-ink">Chrome</b> oder <b class="text-ink">Edge</b>'],
    start: 'Erste Schritte',
  },
  rules: {
    eyebrow: 'Warum es hält',
    title: 'Drei Regeln, die jedes Profil <span class="grad">befolgt</span>',
    lead: 'Widersprüche verraten Profile. PassKeel vermeidet sie von Grund auf und sagt Ihnen Bescheid, wo sie sich nicht verbergen lassen.',
    cards: [
      ['Erzeugt, nicht zufällig', 'Die Werte stammen aus versionierten Regeln echter Geräte: Schriftarten, die mit dem System ausgeliefert werden, GPU-Bezeichnungen, die es dafür gibt, gängige Bildschirmgrößen.'],
      ['Passend zum Proxy', 'Zeitzone, Sprachen und Geolokalisierung ergeben sich aus dem Ausgangsstandort des Proxys – mit einer Warnung, bevor Sie eine Abweichung speichern.'],
      ['Auf jedem Computer gleich', 'Ein Profil behält seine Identität einschließlich seiner GPU, wenn es auf einen anderen Computer synchronisiert wird oder ein Teammitglied es öffnet.'],
    ],
  },
  generated: {
    eyebrow: 'Erzeugt, nicht zufällig',
    title: 'Kombinationen, die es <span class="grad">auf echten Geräten gibt</span>',
    lead: 'Beim Anlegen erzeugt PassKeel einen vollständigen Satz Einstellungen nach versionierten Regeln echter Geräte und hält ihn mit einem eigenen Seed stabil.',
    bullets: [
      'Ein Seed pro Profil hält jeden abgeleiteten Wert über alle Starts hinweg stabil',
      'Die Browserversion in User Agent und Client Hints entspricht immer der Engine-Version, denn die Netzwerk-Fingerprints der Engine sind nur für diese Version echt',
      'Jeder Wert kann <b>erzeugt</b>, von <b>diesem Computer</b> übernommen oder <b>von Hand</b> gesetzt werden',
      'Widersprüchliche manuelle Werte werden vor dem Speichern markiert und von der Engine abgelehnt',
    ],
    shotTitle: 'Fingerprint',
    callout: ['Mit Seed', 'stabil bei jedem Start'],
  },
  coverage: {
    eyebrow: 'Abdeckung',
    title: 'Was ein Profil <span class="grad">steuert</span>',
    lead: 'In der Keel Engine angewendet, bevor die erste Seite lädt – in jedem Frame, Pop-up und Worker.',
    surfaces: [
      ['User Agent und Client Hints', 'Immer gleich der Browserversion, auf der das Profil läuft; Identität als Google Chrome oder Microsoft Edge'],
      ['Plattform und Gerät', 'Geräteidentität als Windows oder macOS; navigator-Werte, die zum User Agent passen'],
      ['Bildschirm', 'Größe, verfügbarer Bereich und Windows-Skalierung, passend zum echten Monitor, damit maximierte Fenster ihn ausfüllen'],
      ['Hardware', 'CPU-Kerne und Gerätespeicher mit Werten, wie echte Geräte sie melden'],
      ['GPU', 'Hersteller und Renderer für WebGL und WebGPU aus einer kuratierten Liste echter Geräte'],
      ['Canvas- und WebGL-Auslesungen', 'Rauschen oder echt, gemeinsam festgelegt, abgeleitet aus dem Seed des Profils'],
      ['Schriftarten', 'Windows-Schriftlisten, die mit dem angegebenen System ausgeliefert werden und hier installiert sind'],
      ['Stimmen und Mediengeräte', 'Sprachausgabe-Stimmen sowie Listen von Kameras und Mikrofonen pro Profil'],
      ['Zeitzone, Sprachen, Geolokalisierung', 'Abgeleitet aus dem Ausgangsstandort des Proxys oder von Hand gesetzt'],
      ['WebRTC und DNS', 'Kein UDP am Proxy vorbei, wenn ein Proxy gesetzt ist; optional DNS-over-HTTPS pro Profil über den Proxy'],
    ],
  },
  location: {
    eyebrow: 'Passend zum Proxy',
    title: 'Standortwerte, die <span class="grad">zu Ihrer IP passen</span>',
    lead: 'Zeitzone, Sprachen und Geolokalisierung folgen standardmäßig dem Ausgangsstandort des Proxys. Ändern Sie einen Wert so, dass er nicht mehr passt, sagt PassKeel es Ihnen vor dem Speichern.',
    bullets: [
      'Warnt, wenn die Geolokalisierung mehr als 50 km vom Ausgang des Proxys entfernt ist (Schwelle einstellbar)',
      'Warnt, wenn die Zeitzone nicht zum Land oder zur Region des Proxys passt oder dort keine der Sprachen verbreitet ist',
      'Gleicht auf Wunsch die Ausgangs-IP ab, die im laufenden Profil sichtbar ist – für VPN- oder Proxy-Erweiterungen',
      'Sie können eine Abweichung bewusst beibehalten, etwa für Tests; die Entscheidung wird am Profil vermerkt',
    ],
    link: 'Über Proxys',
    shotTitle: 'Profile editor · Proxy',
  },
  anyHardware: {
    eyebrow: 'Jeder Computer',
    title: 'Ein Profil behält seine Identität <span class="grad">auf jedem Computer</span>',
    lead: 'Synchronisieren Sie ein Profil auf einen anderen Ihrer Computer oder geben Sie es an ein Teammitglied weiter: Es zeigt dort dieselben Werte, einschließlich seiner eigenen GPU-Identität – auch wenn der Computer eine andere Grafikkarte hat.',
    bullets: [
      'Neue Profile geben den GPU-Hersteller dieses Computers an; ein anderswo erstelltes Profil behält den, mit dem es erstellt wurde',
      'Öffnet sich ein Profil auf einer anderen GPU, sagt PassKeel es Ihnen: Zeichnungen (Canvas-, WebGL- und WebGPU-Auslesungen) stammen von der GPU dieses Computers und weichen von vorher ab',
      'Auf Computern mit zwei GPUs wird der Browser an eine gebunden, damit jeder Start gleich rendert',
      'Profile sind an eine Betriebssystemfamilie gebunden, es sei denn, Sie erlauben ausdrücklich, ein macOS-Profil unter Windows zu öffnen',
    ],
    link: 'Ein Blick in die Keel Engine',
    shotTitle: 'Profile editor · Advanced',
  },
  honest: {
    quote: '„Kein Browser kann versprechen, dass Websites ein Profil nie erkennen oder sperren – und PassKeel verspricht es auch nicht.“',
    text: 'Was PassKeel tut: Es vermeidet die Widersprüche, die Profile verraten, und sagt Ihnen Bescheid, wo sie sich nicht verbergen lassen. Das Keel-Team führt mit jeder Engine-Version eine Liste der bekannten Unterschiede zu Google Chrome und wie eine Website sie bemerken könnte.',
  },
};

export default fingerprints;
