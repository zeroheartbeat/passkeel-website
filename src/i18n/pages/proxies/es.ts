// Proxies product page strings, Spanish (formal "usted"). Same shape as en.ts; see GLOSSARY.md.
// App labels in `tag` and screenshot titles stay in English, as on screen.
import type { ProxiesStrings } from './en';

const proxies: ProxiesStrings = {
  meta: {
    title: 'Proxies',
    description: 'Una biblioteca para proxies HTTP, HTTPS y SOCKS5: importación masiva, nombres, verificaciones con IP de salida y ubicación, un proxy por perfil y ninguna conexión directa de reserva si un proxy falla.',
  },
  hero: {
    area: 'Proxies',
    title: 'Traiga sus proxies.<br class="hidden sm:block" /> <span class="grad">PassKeel los mantiene a raya.</span>',
    lead: 'Añada proxies de cualquier proveedor, verifíquelos, póngales nombre y asigne a cada perfil el suyo. PassKeel no es un proveedor de proxies; se asegura de que cada perfil pase de verdad por el proxy que usted eligió.',
    checks: ['HTTP, HTTPS y SOCKS5', 'Pegue listas completas', 'IP de salida y ubicación', 'Sin conexión directa de reserva'],
    tabs: [
      { label: 'Lista de proxies', title: 'Todos sus proxies', desc: 'Nombres, ubicación, estado y cuántos perfiles usan cada uno.', tag: 'Proxies' },
      { label: 'Añadir un proxy', title: 'Añadir o pegar proxies', desc: 'De uno en uno o una lista entera, en los formatos que usan los proveedores.', tag: 'Proxies › Add' },
      { label: 'Por perfil', title: 'Un proxy para cada perfil', desc: 'Los valores de ubicación siguen al proxy que asigne.', tag: 'Profile editor › Proxy' },
      { label: 'Tema oscuro', title: 'Proxies, tema oscuro', desc: 'La misma pantalla con el tema oscuro de la aplicación.', tag: 'Settings › Appearance' },
    ],
    stats: ['<b class="text-ink">3</b> tipos de proxy', '<b class="text-ink">4</b> formatos de lista', '<b class="text-ink">1</b> proxy por perfil', '<b class="text-ink">0</b> conexiones directas de reserva'],
    first: 'Añada su primer proxy',
  },
  why: {
    eyebrow: 'Por qué importa',
    title: 'Un proxy en el que <span class="grad">de verdad puede confiar</span>',
    lead: 'Un perfil está tan separado como lo esté su conexión. PassKeel verifica el proxy, ajusta el perfil a él y nunca lo esquiva sin avisar.',
    library: ['Una sola biblioteca', 'Todos los proxies en una lista, con nombre, etiquetas y búsqueda, y las contraseñas guardadas cifradas.'],
    check: ['Verificado antes de usarlo', 'Accesibilidad, IP de salida, país, ciudad, operador y latencia, antes de que se abra un perfil.'],
    kill: ['Sin conexión directa de reserva', 'Un proxy que falla bloquea el tráfico; nunca lo deja salir por su propia conexión.'],
  },
  library: {
    eyebrow: 'Biblioteca de proxies',
    title: 'Una lista para <span class="grad">todos sus proxies</span>',
    lead: 'HTTP, HTTPS y SOCKS5, con nombre de usuario y contraseña cuando hace falta. Pegue uno, o una lista entera en los formatos que entregan los proveedores.',
    bullets: [
      'Formatos: <code class="font-mono text-[14px]">host:port</code>, <code class="font-mono text-[14px]">host:port:user:pass</code>, <code class="font-mono text-[14px]">user:pass@host:port</code>, con un prefijo de tipo opcional como <code class="font-mono text-[14px]">socks5://</code>',
      'Nombres, etiquetas y búsqueda; edite un proxy en cualquier momento',
      'Vea cuántos perfiles comparten cada proxy, con un aviso cuando lo hacen varios',
      'Las contraseñas se guardan cifradas y solo se muestran con permiso',
    ],
    shotTitle: 'Add proxies',
  },
  check: {
    eyebrow: 'Verificación de proxies',
    title: 'Verificaciones <span class="grad">antes de cada apertura</span>',
    lead: 'La verificación de un proxy muestra si está accesible, su IP de salida, país y ciudad, el operador de red y la latencia. Se ejecuta cuando usted lo pide y antes de que se abra un perfil.',
    items: [
      ['Accesible', 'Activo o caído, con el motivo en lenguaje claro'],
      ['IP de salida', 'La dirección que verán los sitios web'],
      ['Ubicación', 'País, ciudad y operador de red, según una base de datos sin conexión que se descarga sola'],
      ['Latencia', 'Cuánto tarda el proxy en responder'],
    ],
    shotTitle: 'Edit proxy',
  },
  location: {
    eyebrow: 'Ajuste a la ubicación',
    title: 'La zona horaria, el idioma y la ubicación <span class="grad">siguen al proxy</span>',
    lead: 'Cuando un perfil usa un proxy, su zona horaria, sus idiomas y su geolocalización proceden de forma predeterminada de la ubicación de salida del proxy. Cambie el proxy y le seguirán. Si modifica alguno, PassKeel le avisa cuando el resultado contradiga la dirección IP.',
    bullets: [
      'Los datos de ubicación proceden de una base de datos sin conexión que se descarga sola',
      'Un aviso cuando la geolocalización está a más de 50 km de la salida',
      'Un aviso cuando la zona horaria o los idiomas no encajan con el país',
    ],
    link: 'Cómo funcionan los valores de ubicación',
    shotTitle: 'Profile editor · Proxy',
  },
  kill: {
    eyebrow: 'Sin conexión directa de reserva',
    title: 'Un proxy que falla bloquea el tráfico. <span class="grad-cyan">Nunca lo deja escapar.</span>',
    items: [
      'Si la verificación del proxy falla al iniciar, el perfil no se abre salvo que usted decida ignorarlo',
      'Tras el inicio, si el proxy deja de funcionar, cada solicitud falla en lugar de salir directa: páginas, workers, descargas',
      'Con un proxy definido, los nombres de host se resuelven a través del proxy, y el UDP que no puede pasar por él (como WebRTC) se bloquea',
      'Los perfiles con un proxy que falla se señalan en la lista mientras están abiertos',
    ],
  },
};

export default proxies;
