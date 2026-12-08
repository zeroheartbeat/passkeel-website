// Proxies product page strings, German (formal "Sie"). Same shape as en.ts.
import type { ProxiesStrings } from './en';

const proxies: ProxiesStrings = {
  meta: {
    title: 'Proxys',
    description: 'Eine Proxy-Bibliothek für HTTP-, HTTPS- und SOCKS5-Proxys: Massenimport, Namen, Prüfungen mit Ausgangs-IP und Standort, ein Proxy pro Profil und kein Rückfall auf die direkte Verbindung, wenn ein Proxy ausfällt.',
  },
  hero: {
    area: 'Proxys',
    title: 'Bringen Sie Ihre Proxys mit.<br class="hidden sm:block" /> <span class="grad">PassKeel hält sie ehrlich.</span>',
    lead: 'Fügen Sie Proxys von beliebigen Anbietern hinzu, prüfen und benennen Sie sie und geben Sie jedem Profil seinen eigenen. PassKeel ist kein Proxy-Anbieter, sondern sorgt dafür, dass jedes Profil wirklich über den gewählten Proxy läuft.',
    checks: ['HTTP, HTTPS und SOCKS5', 'Ganze Listen einfügen', 'Ausgangs-IP und Standort', 'Kein Rückfall auf direkt'],
    tabs: [
      { label: 'Proxy-Liste', title: 'Alle Ihre Proxys', desc: 'Namen, Standort, Status und wie viele Profile jeden Proxy nutzen.', tag: 'Proxies' },
      { label: 'Proxy hinzufügen', title: 'Proxys hinzufügen oder einfügen', desc: 'Einzeln oder als ganze Liste, in den Formaten der Anbieter.', tag: 'Proxies › Add' },
      { label: 'Pro Profil', title: 'Ein Proxy für jedes Profil', desc: 'Standortwerte folgen dem zugewiesenen Proxy.', tag: 'Profile editor › Proxy' },
      { label: 'Dunkles Design', title: 'Proxys im dunklen Design', desc: 'Derselbe Bildschirm im dunklen Design der App.', tag: 'Settings › Appearance' },
    ],
    stats: ['<b class="text-ink">3</b> Proxy-Typen', '<b class="text-ink">4</b> Listenformate', '<b class="text-ink">1</b> Proxy pro Profil', '<b class="text-ink">0</b> Rückfälle auf direkt'],
    first: 'Ersten Proxy hinzufügen',
  },
  why: {
    eyebrow: 'Warum es wichtig ist',
    title: 'Ein Proxy, dem Sie <span class="grad">wirklich vertrauen können</span>',
    lead: 'Ein Profil ist nur so getrennt wie seine Verbindung. PassKeel prüft den Proxy, stimmt das Profil darauf ab und umgeht ihn nie stillschweigend.',
    library: ['Eine Bibliothek', 'Alle Proxys in einer Liste – benannt, mit Tags versehen und durchsuchbar, Passwörter verschlüsselt gespeichert.'],
    check: ['Vor der Nutzung geprüft', 'Erreichbarkeit, Ausgangs-IP, Land, Stadt, Netzbetreiber und Latenz, bevor ein Profil öffnet.'],
    kill: ['Kein Rückfall auf direkt', 'Ein ausgefallener Proxy blockiert den Datenverkehr; er leitet ihn nie über Ihre eigene Verbindung.'],
  },
  library: {
    eyebrow: 'Proxy-Bibliothek',
    title: 'Eine Liste für <span class="grad">alle Ihre Proxys</span>',
    lead: 'HTTP, HTTPS und SOCKS5, bei Bedarf mit Benutzername und Passwort. Fügen Sie einen einzelnen ein oder eine ganze Liste in den Formaten, die Anbieter ausgeben.',
    bullets: [
      'Formate: <code class="font-mono text-[14px]">host:port</code>, <code class="font-mono text-[14px]">host:port:user:pass</code>, <code class="font-mono text-[14px]">user:pass@host:port</code>, optional mit Typ-Präfix wie <code class="font-mono text-[14px]">socks5://</code>',
      'Namen, Tags und Suche; Proxys jederzeit bearbeiten',
      'Sehen, wie viele Profile sich einen Proxy teilen, mit Warnung, wenn es mehrere sind',
      'Passwörter werden verschlüsselt gespeichert und nur mit Berechtigung angezeigt',
    ],
    shotTitle: 'Proxys hinzufügen',
  },
  check: {
    eyebrow: 'Proxy-Prüfung',
    title: 'Prüfung <span class="grad">vor jedem Öffnen</span>',
    lead: 'Eine Proxy-Prüfung zeigt, ob der Proxy erreichbar ist, seine Ausgangs-IP, Land und Stadt, Netzbetreiber und Latenz. Sie läuft auf Wunsch und bevor ein Profil öffnet.',
    items: [
      ['Erreichbar', 'Verfügbar oder nicht, mit verständlicher Begründung'],
      ['Ausgangs-IP', 'Die Adresse, die Websites sehen'],
      ['Standort', 'Land, Stadt und Netzbetreiber aus einer Offline-Datenbank, die sich selbst herunterlädt'],
      ['Latenz', 'Wie lange der Proxy für eine Antwort braucht'],
    ],
    shotTitle: 'Edit proxy',
  },
  location: {
    eyebrow: 'Standortabgleich',
    title: 'Zeitzone, Sprache und Standort <span class="grad">folgen dem Proxy</span>',
    lead: 'Nutzt ein Profil einen Proxy, ergeben sich Zeitzone, Sprachen und Geolokalisierung standardmäßig aus dessen Ausgangsstandort. Wechseln Sie den Proxy, folgen sie ihm. Überschreiben Sie einen Wert, warnt PassKeel, wenn das Ergebnis der IP-Adresse widerspricht.',
    bullets: [
      'Die Standortdaten stammen aus einer Offline-Datenbank, die sich selbst herunterlädt',
      'Eine Warnung, wenn die Geolokalisierung mehr als 50 km vom Ausgang entfernt ist',
      'Eine Warnung, wenn Zeitzone oder Sprachen nicht zum Land passen',
    ],
    link: 'So funktionieren Standortwerte',
    shotTitle: 'Profile editor · Proxy',
  },
  kill: {
    eyebrow: 'Kein Rückfall auf direkt',
    title: 'Ein ausgefallener Proxy blockiert den Verkehr. <span class="grad-cyan">Er lässt nie etwas durch.</span>',
    items: [
      'Schlägt die Proxy-Prüfung beim Start fehl, öffnet sich das Profil nicht – es sei denn, Sie entscheiden sich bewusst dafür',
      'Fällt der Proxy nach dem Start aus, schlägt jede Anfrage fehl, statt direkt zu gehen: Seiten, Worker, Downloads',
      'Mit gesetztem Proxy werden Hostnamen über den Proxy aufgelöst, und UDP, das sich nicht über den Proxy leiten lässt (etwa WebRTC), wird blockiert',
      'Profile mit ausgefallenem Proxy werden in der Liste markiert, solange sie geöffnet sind',
    ],
  },
};

export default proxies;
