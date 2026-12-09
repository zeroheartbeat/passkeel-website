// Keel Browser product page strings, Spanish (formal "usted"). Same shape as en.ts; see GLOSSARY.md.
// Keel's own settings use Chromium's Spanish labels (Configuración › Rendimiento); Memory Saver keeps its name.
import type { KeelBrowserStrings } from './en';

const keelBrowser: KeelBrowserStrings = {
  meta: {
    title: 'Keel Browser',
    description: 'Keel es nuestro navegador para Windows basado en Chromium 160: Memory Saver activado de forma predeterminada; Gemini, Lens, Shopping y Topics desactivados; y el motor dentro de PassKeel. Gratis en Microsoft Store, versión {version}.',
  },
  hero: {
    area: 'Navegador',
    crumb: 'Keel Browser',
    title: 'Un Chromium más discreto,<br class="hidden sm:block" /> <span class="grad">hecho para muchas pestañas</span>',
    lead: 'Keel es nuestro propio navegador, creado a partir de Chromium 160. Las pestañas inactivas pasan a reposo de forma predeterminada; Gemini, Lens, Shopping y Privacy Sandbox Topics están desactivados; y es el motor en el que se ejecuta cada perfil de PassKeel.',
    checks: ['Chromium 160', 'Windows 10 y 11, 64 bits', 'Gratis', 'Microsoft Store'],
    tabs: [
      { label: 'Nueva pestaña', title: 'Página Nueva pestaña', desc: 'Un perfil recién creado, con el botón «Personalizar Keel».' },
      { label: 'Navegación', title: 'Navegación diaria', desc: 'Pestañas, la barra de herramientas y una página web normal.' },
      { label: 'Memory Saver', title: 'Ajustes de Memory Saver', desc: 'Activado de forma predeterminada; elija con qué rapidez pasan las pestañas a reposo.', tag: 'Configuración › Rendimiento' },
      { label: 'Información', title: 'Información de Keel', desc: 'La versión que está utilizando.', tag: 'Configuración › Información de Keel' },
    ],
    stats: ['<b class="text-ink">Chromium</b> 160.0.8180.0', '<b class="text-ink">Microsoft</b> Store', 'Actualizaciones <b class="text-ink">automáticas</b>', '<b class="text-ink">Sin</b> servicios'],
    requirements: 'Requisitos del sistema',
  },
  why: {
    eyebrow: 'Por qué Keel',
    title: 'Tres cosas que <span class="grad">Keel hace de otra manera</span>',
    lead: 'Por debajo es Chromium, así que los sitios funcionan como en Chrome. Lo que cambia es lo que se ejecuta de forma predeterminada.',
    sleep: ['Pestañas que descansan', 'Memory Saver está activado desde el primer inicio. Las pestañas inactivas se descartan y vuelven cuando hace clic en ellas; aparecen atenuadas en la barra de pestañas para que las distinga.'],
    quiet: ['Más discreto de forma predeterminada', 'Gemini, el servicio de modelos de IA en el dispositivo de Google, las compras, Lens y Privacy Sandbox Topics se han eliminado o desactivado. Sin estadísticas de uso ni informes de fallos de forma predeterminada.'],
    fixes: ['Correcciones que importan', 'Los menús, burbujas y ventanas emergentes se abren en el monitor correcto en modo extendido: un error de Chromium que encontramos y corregimos para nuestros propios usuarios.'],
  },
  memory: {
    eyebrow: 'Memory Saver',
    title: 'Las pestañas inactivas <span class="grad">pasan a reposo</span>',
    lead: 'Keel viene con Memory Saver activado. Las pestañas que lleva un tiempo sin usar se descartan, liberan su memoria y se vuelven a cargar cuando regresa a ellas.',
    bullets: [
      'Las pestañas en reposo se reconocen fácilmente: un título atenuado y un icono gris y desvaído',
      'Los sitios de contenido continuo (YouTube, Reddit, X, Facebook, Instagram, LinkedIn, TikTok) esperan cinco veces más antes de pasar a reposo',
      'Cuando una pestaña en reposo vuelve, Keel restaura en la mayoría de los sitios el punto hasta el que se había desplazado',
      'Cambie con qué rapidez pasan las pestañas a reposo, o desactívelo, en Configuración › Rendimiento',
    ],
    shotTitle: 'Keel · pestañas en reposo',
    shotNote: 'Memory Saver',
    callout: ['−75 % de memoria', 'pestañas en segundo plano, prueba de 12 minutos*'],
    footnote: '*Nuestra prueba con pestañas en segundo plano: la memoria privada bajó de unos 2,6 GB a unos 590 MB en 12 minutos a medida que se descartaban pestañas, con el tiempo de descarte reducido a 5 minutos para la prueba. Con 10 sitios abiertos y nada descartado, Keel usó algo menos de memoria que Chrome y Edge (2,27 GB, 2,33 GB, 2,64 GB); en reposo con una sola pestaña, Edge usó menos.',
  },
  privacy: {
    eyebrow: 'Más discreto de forma predeterminada',
    title: 'Menos procesos <span class="grad">en segundo plano</span>',
    lead: 'Keel conserva la plataforma web de Chromium y deja fuera o desactiva las funciones de Google que la mayoría nunca pidió.',
    bullets: [
      'Eliminado de la compilación: los recursos de Gemini, el servicio de modelos de IA en el dispositivo, VR y AR, el host de Chrome Remote Desktop, Cast y Live Caption',
      'Desactivado: Gemini en Chrome, Privacy Sandbox Topics y los informes de atribución, las sugerencias y descargas de modelos de Optimization Guide, Shopping y Lens',
      'Inicio de sesión de Google desactivado de forma predeterminada; sin estadísticas de uso ni informes de fallos salvo que usted los active',
      'Reproducción de H.264, AAC y MP3 incluida; Widevine se descarga solo tras el primer inicio',
    ],
    shotTitle: 'Keel · menú',
  },
  monitors: {
    eyebrow: 'Varios monitores',
    title: 'Los menús se abren en <span class="grad">la pantalla correcta</span>',
    lead: 'Con los monitores en modo extendido, Chromium podía abrir menús, burbujas y ventanas emergentes en el monitor equivocado cuando la escala de pantalla estaba forzada. Keel lo corrige en el origen.',
    bullets: [
      'En nuestra comprobación con tres monitores, 12 de 12 menús aparecieron en su sitio, frente a 2 de 12 antes',
      'Corregido en el código de pantalla, así que abarca por igual menús, burbujas, ventanas emergentes y posiciones de ventana',
      'La fila de perfil del menú de la aplicación muestra el nombre propio del perfil',
    ],
    link: 'Notas de la versión de Keel',
    shotTitle: 'Keel',
  },
  engine: {
    eyebrow: 'Dentro de PassKeel',
    title: 'Keel Engine: <span class="grad">la compilación que ejecuta PassKeel</span>',
    lead: 'Cada perfil de PassKeel se ejecuta en Keel Engine, una compilación del mismo código con un modo gestionado pensado para gestores de perfiles. Se presenta como Chromium sin más, de modo que un perfil puede declararse Chrome o Edge de forma coherente.',
    cards: [
      ['Ajustes aplicados de forma nativa', 'Los ajustes de un perfil llegan a los procesos del navegador, de red, de GPU y de página antes de la primera navegación, en cada marco, ventana emergente y worker. Sin extensiones, scripts inyectados ni modificaciones de DevTools.'],
      ['Secretos solo por una canalización', 'Las contraseñas de proxy y la clave de almacenamiento del perfil llegan al motor por una canalización privada, nunca en un archivo ni en la línea de comandos.'],
      ['Sin puerto de depuración', 'En modo gestionado, el motor rechaza los puertos de depuración remota. Sus herramientas se conectan a través del puente de PassKeel, protegido con token.'],
      ['Enrutamiento estricto por proxy', 'Con un proxy definido, nada recurre a una conexión directa, los nombres de host se resuelven a través del proxy y se bloquea el UDP que no puede pasar por él.'],
      ['Comprobaciones de coherencia', 'Los ajustes que se contradicen se rechazan con un error claro, en lugar de producir una identidad a medias.'],
      ['Difusión nativa de entradas', 'El sincronizador de ventanas usa la captura y reproducción de entradas del propio motor, más rápida y fiable que la entrada simulada por script.'],
    ],
    anyTitle: 'Un perfil conserva su dispositivo en cualquier computadora',
    anyText: 'Desde el motor r4, un perfil conserva la GPU que declara cuando se abre en una computadora con otro hardware gráfico, y PassKeel puede abrir un perfil de macOS en Windows si usted lo permite. El dibujo sigue procediendo de la GPU de esta computadora, y las fuentes, los emojis y los controles de formulario siguen siendo los del sistema anfitrión.',
    stats: [['r4', 'su propia GPU en todas partes'], ['r3', 'otro sistema, si lo permite'], ['160', 'versión de Chromium'], ['0', 'puertos de depuración']],
    link: 'Cómo usa PassKeel el motor para las huellas digitales',
  },
  req: {
    eyebrow: 'Requisitos del sistema',
    title: 'Funciona en <span class="grad">Windows 10 y 11</span>',
    items: ['Windows 10 (versión 2004 o posterior) o Windows 11, 64 bits (x64)', 'Se instala desde Microsoft Store para su cuenta de Windows; sin permisos de administrador', 'No se convierte en el navegador predeterminado ni añade servicios o tareas programadas', 'Microsoft Store lo mantiene actualizado', 'Desinstálelo en Configuración › Aplicaciones'],
    goodTitle: 'Conviene saber',
    good: [
      '¿Quiere Keel como navegador predeterminado? Elíjalo en Configuración de Windows › Aplicaciones › Aplicaciones predeterminadas.',
      'Las funciones que necesitan las claves de API de Google (inicio de sesión, Traductor, reconocimiento de voz en el servidor, ubicación por red) no funcionan.',
      'Las actualizaciones llegan solas a través de Microsoft Store.',
    ],
  },
  get: {
    title: 'Obtenga <span class="grad-cyan">Keel {version}</span>',
    sub: 'Versión {version} · Windows 10 y 11, 64 bits · gratis en Microsoft Store',
    releaseNotes: 'Notas de la versión',
  },
  faq: {
    title: 'Preguntas frecuentes',
    lead: 'Keel, Keel Engine y PassKeel, explicados con claridad.',
    items: [
      { q: '¿Keel es el mismo navegador que usa PassKeel?', a: 'El mismo código, dos compilaciones. <b>Keel</b> es el navegador con marca que puede instalar por sí solo. <b>Keel Engine</b> es la compilación que PassKeel inicia para los perfiles; se presenta como Chromium sin más y añade el modo gestionado que PassKeel necesita. PassKeel instala su propio motor, así que no necesita Keel para usar PassKeel.' },
      { q: '¿Qué versión de Chromium es?', a: 'Chromium 160.0.8180.0. La compilación actual del navegador es la {version}.' },
      { q: '¿Dónde consigo Keel?', a: 'En Microsoft Store: use la insignia «Descargar desde Microsoft Store» de esta página o busque Keel Browser en la aplicación Store. Desde un terminal: <code>{winget}</code>. La Store mantiene Keel actualizado.' },
      { q: '¿Se sincroniza con una cuenta de Google?', a: 'No. El inicio de sesión de Google está desactivado de forma predeterminada, y los servicios de Google que necesitan sus claves de API (inicio de sesión, Traductor, reconocimiento de voz en el servidor, ubicación por red) no funcionan en Keel.' },
      { q: '¿Puedo ver vídeo protegido?', a: 'Widevine está habilitado y se descarga solo unos minutos después del primer inicio. La protección a nivel de hardware (que algunos servicios usan para sus resoluciones más altas) no está disponible.' },
      { q: '¿Y macOS y Linux?', a: 'Por ahora, solo Windows 10 y 11 (64 bits). Hay versiones para macOS y Linux previstas.' },
    ],
  },
  cta: {
    title: 'Descubra <span class="grad">Keel</span> en Windows',
    lead: 'Gratis en Microsoft Store. Instálelo junto a su navegador actual; no cambiará sus valores predeterminados.',
  },
};

export default keelBrowser;
