// Automation & API product page strings, Spanish (formal "usted"). Same shape as en.ts; see GLOSSARY.md.
// Code stays code; only its two comments are words. App labels in `tag` stay in English.
import type { AutomationStrings } from './en';

const automation: AutomationStrings = {
  meta: {
    title: 'Automatización y API',
    description: 'Sincronizador de ventanas, una grabadora sin código con programaciones, una API HTTP local con SDK para Python y Node.js, y conexiones de Puppeteer, Playwright y Selenium a los perfiles de PassKeel.',
  },
  hero: {
    area: 'Automatización y API',
    title: 'Controle muchos perfiles,<br class="hidden sm:block" /> <span class="grad">a mano o con scripts</span>',
    lead: 'Repita sus acciones en varias ventanas con el sincronizador, grabe y programe tareas sin código o conecte sus propios scripts a través de la API local.',
    checks: ['Sincronizador de ventanas', 'Grabadora sin código', 'API HTTP local', 'Puppeteer, Playwright, Selenium'],
    tabs: [
      { label: 'Sincronizador', title: 'Sincronizador de ventanas', desc: 'Una ventana principal y ventanas seguidoras; las acciones se repiten en cada ventana.', tag: 'Synchronizer' },
      { label: 'Grabadora', title: 'Grabadora', desc: 'Pasos grabados, editables por su nombre.', tag: 'Automation › Recorder' },
      { label: 'Programaciones', title: 'Programaciones', desc: 'Ejecuciones por intervalo o por expresión cron.', tag: 'Automation › Schedules' },
      { label: 'API', title: 'API local', desc: 'Claves de API y datos de conexión.', tag: 'Settings › API' },
    ],
    stats: ['<b class="text-ink">0,6 ms</b> de retardo mediano del sincronizador', '<b class="text-ink">127.0.0.1</b>:50325', '<b class="text-ink">2</b> SDK', '<b class="text-ink">0</b> puertos de depuración'],
    apiRef: 'Referencia de la API local',
  },
  ways: {
    eyebrow: 'Tres formas de automatizar',
    title: 'Elija el nivel <span class="grad">que pide cada tarea</span>',
    synchronizer: ['Sincronizador', 'Hágalo una vez a mano y cada ventana seguidora hará lo mismo, gracias a la difusión nativa de entradas de Keel.'],
    recorder: ['Grabadora', 'Grabe los pasos una vez, edítelos por su nombre y ejecútelos en muchos perfiles con variables de un CSV y programaciones.'],
    api: ['API local', 'SDK para Python y Node.js, OpenAPI y conexiones CDP o WebDriver para las herramientas que ya utiliza.'],
  },
  sync: {
    eyebrow: 'Sincronizador de ventanas',
    title: 'Hágalo una vez, <span class="grad">en muchas ventanas</span>',
    lead: 'Elija una ventana principal y ventanas seguidoras. Los clics, lo que escribe, el desplazamiento, las pestañas y la navegación en la ventana principal se repiten en cada seguidora, gracias a la difusión nativa de entradas de Keel.',
    bullets: [
      'Retardo añadido medido: 0,6 ms de mediana y 3 ms en el percentil 95 con 5 ventanas seguidoras',
      'Un texto distinto por ventana, escrito en el campo activo, para formularios que requieren valores únicos',
      'Retardo entre teclas, pausa y reanudación; las seguidoras adoptan el tamaño de la ventana principal al empezar',
      'Organice las ventanas en cuadrícula en el monitor que elija, en cascada, o cambie el tamaño de todas a la vez',
      'Incluido en todos los planes, también en Free',
    ],
    shotTitle: 'Sincronizador',
    callout: ['0,6 ms', 'retardo mediano, 5 seguidoras'],
  },
  recorder: {
    eyebrow: 'Automatización sin código',
    title: 'Grábelo, edítelo <span class="grad">y ejecútelo en todas partes</span>',
    lead: 'Grabe clics, texto, navegación y esperas en un perfil. Edite los pasos por su nombre. Después, ejecute la grabación en muchos perfiles.',
    bullets: [
      'Se ejecuta en varios perfiles con un límite de simultaneidad, retardos y variables de un archivo CSV (una fila por perfil)',
      'Los perfiles cerrados se abren para la ejecución y se cierran al terminar',
      'Registros y capturas de pantalla de cada perfil en cada ejecución',
      'Programaciones por intervalo o por expresión cron, mientras PassKeel está en marcha',
      'Todos los planes, Free incluido, ejecutan en muchos perfiles y tienen programaciones',
    ],
    shotTitle: 'Programaciones',
  },
  api: {
    eyebrow: 'API local y SDK',
    title: 'Una API HTTP <span class="grad">en su propia computadora</span>',
    lead: 'El servicio en segundo plano de PassKeel ofrece una API en 127.0.0.1 (puerto 50325 de forma predeterminada). Lista, crea, edita, abre y cierra perfiles, gestiona proxies y grupos, y transmite eventos por un WebSocket.',
    bullets: [
      'Claves de API por usuario, enviadas como <code>X-Api-Key</code>; con límite de frecuencia; las solicitudes desde páginas web se rechazan sin una clave válida',
      'Descrita con OpenAPI, que la aplicación sirve en <code>/openapi.json</code>',
      'SDK para Python (3.9+, solo la biblioteca estándar) y Node.js (18+, sin dependencias en tiempo de ejecución) que cubren todas las operaciones',
      'Los perfiles abiertos en modo headless presentan la misma identidad que con ventana',
    ],
    link: 'Leer la referencia de la API',
    codeComments: ['// lee PASSKEEL_API_KEY', '// se cierra y se guarda al terminar'],
  },
  tools: {
    title: 'Sus herramientas habituales <span class="grad">se conectan como siempre</span>',
    lead: 'Keel nunca abre un puerto de depuración. En su lugar, al abrir un perfil a través de la API se obtienen los datos de conexión con un token de sesión imposible de adivinar, servidos por el puente de PassKeel.',
    items: [
      ['Puppeteer', '<code>puppeteer.connect({ browserWSEndpoint })</code> con el endpoint que devuelve la API'],
      ['Playwright', '<code>chromium.connectOverCDP(endpoint)</code>, desde Node.js o Python'],
      ['Selenium', 'Una URL de WebDriver remoto para el controlador estándar <code>Remote</code> de Selenium; PassKeel ejecuta por usted el chromedriver correspondiente'],
      ['Cualquier cliente CDP', 'Endpoints <code>/json/version</code>, <code>/json/list</code>, <code>/json/new</code> y WebSocket compatibles con Chrome'],
    ],
    shotTitle: 'Settings · API',
    note: 'El puente bloquea los comandos que cambiarían los ajustes de inicio de un perfil o cerrarían el navegador a espaldas de PassKeel; todo lo demás es el Chrome DevTools Protocol estándar. Conectar la automatización no cambia ningún valor que pueda ver un sitio web, y las pestañas bajo automatización no se descartan para ahorrar memoria.',
  },
};

export default automation;
