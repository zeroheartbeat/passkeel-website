// Fingerprint & leak check page strings, Spanish (formal "usted"). Same shape as en.ts; see GLOSSARY.md.
// The check titles and the live results are in client-es.ts (they run in the browser).
import type { FingerprintCheckStrings } from './en';

const fingerprintCheck: FingerprintCheckStrings = {
  meta: {
    title: 'Test de huella digital y fugas del navegador — gratis',
    description: 'Test gratuito de huella digital y fugas del navegador: IP, zona horaria e idioma frente a su ubicación, fugas de WebRTC, canvas, WebGL, audio, fuentes, WebGPU, señales de automatización y coherencia del user agent, más un ID de huella. Se ejecuta en su navegador; no se guarda nada.',
  },
  hero: {
    eyebrow: 'Herramienta gratuita',
    title: 'Test de huella digital <span class="grad">y fugas del navegador</span>',
    lead: 'Vea lo que ven los sitios web: su IP y su ubicación, discrepancias de zona horaria e idioma, fugas de WebRTC, canvas, WebGL, audio y fuentes, señales de automatización y la coherencia del user agent. Cada comprobación se ejecuta en su navegador.',
  },
  /** Con ?welcome=1: PassKeel abre esta página en la primera ventana de cada nuevo perfil de navegador. */
  welcome: {
    h1: 'Test de huella digital y fugas del navegador',
    title: 'Su nuevo perfil de navegador está listo',
    text: 'Esta página muestra lo que los sitios web ven de este perfil. Antes de iniciar sesión en cualquier sitio:',
    steps: [
      'Asigne un proxy al perfil en PassKeel si debe navegar desde otro lugar.',
      'Compruebe abajo que la ubicación, la zona horaria y el idioma encajan con ese lugar.',
      'Después abra sus sitios. Este test sigue disponible en passkeel.com/es/fingerprint-check.',
    ],
    dismiss: 'Cerrar',
  },
  privacyShort: 'Todas las comprobaciones se ejecutan en su navegador. La única petición a nuestro servidor es la consulta de la IP, y no se guarda nada.',
  privacyMore: 'Más sobre privacidad',
  jumpTo: 'Secciones',
  card: {
    title: 'Comprobación de huella digital y fugas',
    running: 'En curso…',
    pill: 'Comprobando su navegador…',
    wait: 'Tarda unos segundos (WebRTC espera al servidor STUN).',
    badge: 'Comprobando',
  },
  copy: 'Copiar resultados',
  rerun: 'Volver a ejecutar',
  copied: 'Copiado',
  privacy: '<b>Su privacidad:</b> todas las comprobaciones del navegador se ejecutan localmente, en su navegador. Nada de lo que esta página averigua sobre su huella digital se nos envía ni se guarda, y esta página no carga ninguna analítica. La única solicitud a nuestro servidor es la consulta de la IP: ve su dirección IP (como cualquier sitio web que visite) y la dirección no se guarda ni se registra. La comprobación de WebRTC también pregunta su dirección a un servidor STUN público (el de Google), la misma solicitud que hacen los sitios de videollamadas.',
  cta: {
    title: '¿Gestiona varias cuentas?',
    text: 'PassKeel da a cada perfil su propia zona horaria y sus idiomas acordes con el proxy, mantiene WebRTC dentro del proxy, da a cada perfil su propia identidad de canvas y de GPU, y mantiene navigator.webdriver desactivado incluso con automatización conectada. Gratis hasta 5 perfiles.',
    button: 'Obtenga PassKeel gratis',
  },
  explain: {
    eyebrow: 'Qué significan las comprobaciones',
    title: 'Cada comprobación y <span class="grad">cómo corregirla</span>',
    lead: 'Correcto significa que parece un navegador corriente. Información es algo que conviene saber, pero no es un problema. Advertencia es algo inusual que algunos sitios pueden notar. Problema es una fuga clara o una incoherencia que los dispositivos reales no tienen. La puntuación empieza en 100 y pierde puntos por cada advertencia y cada problema.',
    fixLabel: 'Cómo corregirlo:',
    items: {
      ip: {
        what: 'La dirección que ve cada sitio web, dónde está y a qué red pertenece. La etiqueta «red de alojamiento» es un indicio basado en una lista de redes de nube, alojamiento y CDN: los sitios tratan el tráfico de esas redes como probable tráfico de VPN o proxy.',
        fix: 'Para cuentas que deban parecer de un usuario doméstico, use un proxy residencial o móvil en lugar de uno de centro de datos, y mantenga un proxy por cuenta.',
      },
      timezone: {
        what: 'Su navegador comunica su zona horaria a cada página mediante JavaScript. Si su IP está en Alemania pero su reloj va con la hora de Nueva York, es una de las señales de proxy o VPN más fáciles de detectar.',
        fix: 'Configure la zona horaria del perfil de navegador según la ubicación del proxy. Cambie ambas cosas a la vez, y cambie la zona horaria por completo: un nombre de zona horaria que no concuerda con el desfase del reloj es una señal en sí misma.',
      },
      language: {
        what: 'navigator.languages y la cabecera Accept-Language indican sus idiomas preferidos. En todas partes hay quien navega en inglés, así que el inglés por sí solo no es motivo de advertencia; un idioma que nadie usa en el país de la IP es una señal débil.',
        fix: 'Dé a cada perfil idiomas acordes con el país de su proxy; normalmente, el idioma local seguido del inglés.',
      },
      webrtc: {
        what: 'WebRTC (que se usa para las videollamadas) puede averiguar su dirección pública preguntando directamente a un servidor STUN, fuera del proxy. Si encuentra una dirección pública distinta de la que ven los sitios web, su IP real se ha filtrado.',
        fix: 'Limite WebRTC al proxy (la directiva de Chromium que desactiva el UDP sin proxy) o desactívelo en el perfil. Ver solo nombres locales ocultos o ninguna dirección es el resultado seguro.',
      },
      canvas: {
        what: 'Una página dibuja texto y formas en un canvas oculto y calcula un hash de los píxeles. Los controladores gráficos, las fuentes y los ajustes hacen que el resultado varíe de un dispositivo a otro. Un hash único es normal y no supone un problema por sí solo.',
        fix: 'Importa cuando varias cuentas que deberían parecer independientes comparten el mismo hash. Dé a cada perfil su propia identidad de canvas, estable. El ruido que cambia en cada lectura es detectable, así que la estabilidad también importa.',
      },
      webgl: {
        what: 'WebGL revela el fabricante y el modelo de su GPU (el «unmasked renderer»), junto con sus límites y su resultado de dibujo. Una GPU de Apple con un user agent de Windows, o un renderizador Direct3D en un Mac, no puede darse en un dispositivo real.',
        fix: 'Mantenga la GPU declarada coherente con el sistema operativo que el navegador dice usar, y que sea la misma en un perfil cada vez que se abra.',
      },
      automation: {
        what: 'navigator.webdriver vale true cuando un navegador está controlado por Selenium, Puppeteer o Playwright con la configuración predeterminada. Las variables del controlador (como las claves cdc_ de chromedriver) y un user agent «HeadlessChrome» también delatan la automatización.',
        fix: 'Use un navegador que oculte navigator.webdriver y no inyecte variables del controlador, y no ejecute en modo headless con un user agent headless. Nota: esta comprobación también señala nuestras propias herramientas de prueba, que usan un navegador headless.',
      },
      useragent: {
        what: 'Los navegadores Chromium se describen de tres maneras: la cadena User-Agent, navigator.platform y los User-Agent Client Hints (navigator.userAgentData). Un cambiador de user agent normalmente solo modifica la primera.',
        fix: 'Cambie toda la identidad a la vez, para que el sistema operativo, la versión y el indicador de móvil coincidan en todas partes.',
      },
      hardware: {
        what: 'Tamaño de pantalla, proporción de píxeles, profundidad de color, hilos de CPU y memoria del dispositivo. Los navegadores solo indican la memoria entre 0,25 y 32 GB en potencias de dos, así que un valor como 6 GB no puede venir de un navegador real.',
        fix: 'Use combinaciones reales: un tamaño de pantalla habitual para el dispositivo declarado, una proporción de píxeles acorde y valores de CPU y memoria verosímiles.',
      },
      media: {
        what: 'Cualquier página puede contar sus cámaras, micrófonos y altavoces. Sus nombres quedan ocultos hasta que usted permite el acceso. Esta página solo muestra el número.',
        fix: 'Casi nunca hay nada que hacer. Dé permiso de cámara o micrófono solo a los sitios que lo necesiten, para que los demás no lean los nombres de los dispositivos.',
      },
      webglx: {
        what: 'Además del nombre de la GPU, WebGL expone decenas de límites (tamaños de textura, precisión de shaders) y una lista de extensiones. Juntos acotan la GPU y su controlador.',
        fix: 'Nada que corregir por sí solo. Lo importante es que estos valores encajen con la GPU declarada y no cambien para un perfil.',
      },
      audio: {
        what: 'Una página calcula un sonido breve sin reproducirlo y convierte el resultado en hash. Pequeñas diferencias en el procesamiento de audio lo hacen distinto en cada dispositivo.',
        fix: 'Manténgalo estable para un perfil. El ruido que cambia en cada lectura es más fácil de detectar que un valor estable.',
      },
      fonts: {
        what: 'Las páginas pueden averiguar qué fuentes están instaladas midiendo texto. Una lista de fuentes que no encaja con el sistema (por ejemplo, sin Segoe UI en Windows) llama la atención.',
        fix: 'Mantenga la lista de fuentes coherente con el sistema declarado; evite instalar fuentes inusuales en un navegador que usa para cuentas separadas.',
      },
      webgpu: {
        what: 'WebGPU es la interfaz gráfica más reciente. También indica el fabricante y la arquitectura de la GPU, que los sitios pueden comparar con WebGL.',
        fix: 'Si WebGPU y WebGL indican fabricantes distintos, cambie ambos a la vez o desactive WebGPU en ese perfil.',
      },
      voices: {
        what: 'La lista de voces de síntesis depende del sistema operativo y de los idiomas instalados. Esta página las cuenta.',
        fix: 'Normalmente nada. Un navegador de Windows o macOS sin ninguna voz es inusual.',
      },
      plugins: {
        what: 'Los navegadores Chromium actuales listan cinco entradas fijas de PDF en navigator.plugins cuando el visor de PDF integrado está activado. Los navegadores headless antiguos no listaban ninguna.',
        fix: 'Mantenga la lista de plugins y el ajuste del visor de PDF coherentes con un navegador normal.',
      },
      headless: {
        what: 'Los navegadores headless muestran otros rasgos: permisos de notificación contradictorios, una ventana sin tamaño, una lista de idiomas vacía o un cliente del protocolo DevTools que lee la consola.',
        fix: 'Ejecute la automatización en un perfil de navegador completo y visible. Es normal ver un lector de consola si usted tiene DevTools abierto.',
      },
      display: {
        what: 'Mediante CSS, las páginas pueden leer su gama de color, la compatibilidad con HDR y preferencias como el modo oscuro o el movimiento reducido.',
        fix: 'Nada que corregir. Son ajustes normales.',
      },
      input: {
        what: 'Los puntos táctiles y el tipo de puntero distinguen un teléfono de un equipo de sobremesa. Un teléfono sin pantalla táctil es una incoherencia clara.',
        fix: 'Si cambia el tipo de dispositivo, cambie también la compatibilidad táctil.',
      },
      battery: {
        what: 'Los navegadores Chromium ofrecen la Battery API; Firefox y Safari no. Su presencia debe encajar con el navegador que indica el user agent.',
        fix: 'Casi nunca hay nada que hacer.',
      },
      dnt: {
        what: 'Do Not Track y Global Privacy Control piden a los sitios que no le rastreen ni vendan sus datos. La mayoría de navegadores no envía ninguna de las dos.',
        fix: 'Usted decide. Activarlas es razonable, pero hacen su navegador algo más raro.',
      },
      cookies: {
        what: 'Si el navegador permite cookies. Esta página solo lee el ajuste y no guarda ninguna cookie.',
        fix: 'Permita las cookies en un perfil que use para cuentas; muchos sitios no le dejan iniciar sesión sin ellas.',
      },
      storage: {
        what: 'El almacenamiento que el navegador ofrece a los sitios. Las ventanas privadas y de invitado ofrecen mucho menos, y los sitios lo usan para detectarlas.',
        fix: 'Use una ventana normal (no privada) para las cuentas que quiera conservar.',
      },
    },
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Preguntas sobre el test',
    items: [
      { q: '¿Este test es gratis? ¿Necesito una cuenta?', a: 'Sí, es gratis y no hay que registrarse. Abra la página y las comprobaciones se ejecutan solas.' },
      { q: '¿Qué datos envía o guarda esta página?', a: 'Todas las comprobaciones del navegador se ejecutan localmente, en su navegador, y nada de lo que miden se nos envía ni se guarda. Esta página no carga ninguna analítica. La única solicitud a nuestro servidor es la consulta de la IP: ve su dirección IP, como cualquier sitio web que visite, y la dirección no se guarda ni se registra. La comprobación de WebRTC también pregunta su dirección a un servidor STUN público (el de Google), la misma solicitud que hacen los sitios de videollamadas.' },
      { q: 'Mi hash de canvas es único. ¿Me están rastreando?', a: 'No solo por eso. Casi todos los dispositivos producen una imagen de canvas ligeramente distinta, así que un hash único es normal. Se convierte en un problema cuando varias cuentas que deberían parecer independientes comparten el mismo hash, porque así es como los sitios las vinculan.' },
      { q: '¿Por qué una IP de centro de datos recibe una advertencia y no un problema?', a: 'Mucha gente honrada usa VPN y servicios en la nube. Pero muchos sitios consideran más arriesgadas las redes de alojamiento, así que conviene saberlo para cuentas que deban parecer de un usuario doméstico. La etiqueta es un indicio basado en una lista de redes de alojamiento, no una prueba en ningún sentido.' },
      { q: 'El test dice que WebRTC no muestra ninguna dirección. ¿Es malo?', a: 'No. Significa que WebRTC no puede establecer conexiones directas que esquiven su conexión, así que no puede filtrar su dirección. Así se ve un navegador cuando WebRTC está limitado al proxy.' },
      { q: '¿Por qué navigator.webdriver es un problema?', a: 'Los navegadores lo ponen en true cuando un software de automatización los controla, y los sitios lo leen lo primero. Los navegadores normales devuelven false. Si automatiza un navegador a propósito, use uno que lo mantenga en false.' },
      { q: '¿Cómo corrijo una discrepancia de zona horaria o de idioma?', a: 'Ajústelas al proxy: la zona horaria de la ubicación del proxy y los idiomas que se usan allí. Los navegadores antidetección como PassKeel definen ambas cosas a partir de la ubicación de salida del proxy de cada perfil.' },
      { q: '¿Qué es el ID de huella?', a: 'Un hash corto de los elementos que mide esta página: canvas, WebGL, audio, fuentes, pantalla, user agent, zona horaria, idiomas y más, pero no su IP. Si abre la página dos veces en el mismo perfil de navegador, debe ser el mismo; dos perfiles deben mostrar ID distintos. No se guarda nada, así que anótelo o cópielo para comparar.' },
      { q: '¿Por qué se abrió esta página en mi nuevo perfil de PassKeel?', a: 'PassKeel la abre una vez en cada nuevo perfil de navegador, para que vea lo que ven los sitios web antes de iniciar sesión en ningún sitio. Ciérrela cuando quiera; el perfil está listo de todos modos.' },
      { q: '¿Superar todas las comprobaciones significa que no me pueden detectar?', a: 'Ningún test puede prometer eso. Los sitios también se fijan en el comportamiento, las cookies, el historial de la cuenta y muchas señales que una sola página no puede ver. Este test detecta las fugas e incoherencias más comunes y fáciles de ver.' },
    ],
    credits: 'Ubicación de la IP: <a class="link" href="https://db-ip.com">IP Geolocation by DB-IP</a>, con licencia <a class="link" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. La etiqueta de red de alojamiento es un indicio nuestro basado en una lista de redes de alojamiento, nube y CDN.',
  },
};

export default fingerprintCheck;
