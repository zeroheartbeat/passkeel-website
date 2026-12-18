// Products (features overview, /es/products) strings, Spanish (formal "usted"). Same shape as en.ts; see GLOSSARY.md.
// App labels in `tag` stay in English, as on screen.
import type { ProductsStrings } from './en';

const products: ProductsStrings = {
  meta: {
    title: 'Funciones',
    description: 'Todo lo que hace PassKeel: perfiles de navegador aislados con huellas digitales coherentes, Mails con un proxy por cuenta de correo, Outreach desde su propio dominio, una biblioteca de proxies, sincronización cifrada de extremo a extremo, equipos, automatización y una API local.',
  },
  crumbProducts: 'Productos',
  tabsLabel: 'Pantallas',
  hero: {
    area: 'Funciones',
    title: 'Todo lo que necesita para gestionar <br class="hidden sm:block" /><span class="grad">muchas cuentas en una sola aplicación</span>',
    lead: 'PassKeel es un espacio de trabajo para personas y equipos que gestionan muchas cuentas, clientes o tiendas. Cada perfil de navegador tiene su propio almacenamiento, proxy, cookies, extensiones e identidad de dispositivo coherente, y se ejecuta en Keel, nuestro navegador basado en Chromium. Cada cuenta de correo se conecta a través de su propio proxy o de la red de su perfil, y Outreach escribe a sus leads desde su propio dominio.',
    checks: ['Perfiles aislados', 'Huellas digitales coherentes', 'Sincronización cifrada', 'Gratis hasta 5 perfiles'],
    tabs: [
      { label: 'Perfiles de navegador', title: 'Sus perfiles de navegador', desc: 'Grupos, etiquetas, estado, proxy y dispositivo de un vistazo.', tag: 'Browser profiles' },
      { label: 'Nuevo perfil de navegador', title: 'Crear un perfil de navegador', desc: 'Un dispositivo completo y coherente en un solo paso.', tag: 'New browser profile' },
      { label: 'Extensiones', title: 'Extensiones por perfil', desc: 'Desde Chrome Web Store, un archivo .crx o una carpeta.', tag: 'Profile editor › Extensions' },
      { label: 'Tema oscuro', title: 'Tema oscuro', desc: 'Claro, oscuro o el mismo que Windows.', tag: 'Settings › Appearance' },
    ],
    pricing: 'Ver precios',
  },
  explore: {
    title: 'Explore <span class="grad">por área</span>',
    mails: {
      badge: 'Todos los planes',
      title: 'Mails',
      text: 'Un cliente de correo completo dentro de PassKeel. Cada cuenta de correo pasa por su propio proxy o por la red de su perfil; todas las bandejas de entrada en una sola lista, los códigos de inicio de sesión en un solo lugar, vistas de alias, reglas, un filtro de remitentes nuevos y correo en equipo.',
      link: 'Descubrir Mails',
    },
    outreach: {
      badge: 'Pro y superiores',
      title: 'Outreach',
      text: 'Correos en frío personales desde sus cuentas de correo de dominio propio, a un ritmo constante en el horario laboral de cada lead. Se detiene con quien responda o se dé de baja; las respuestas quedan junto a la campaña.',
      link: 'Descubrir Outreach',
    },
    cards: {
      fingerprints: ['Huellas digitales', 'Un dispositivo coherente por perfil, generado a partir de reglas de dispositivos reales y estable en todas sus computadoras.'],
      proxies: ['Proxies', 'Proxies HTTP, HTTPS y SOCKS5 con nombres, verificaciones, localización y una regla estricta: nunca hay conexión directa de reserva.'],
      sync: ['Sincronización y equipos', 'Sincronización cifrada, traspaso automático, roles, permisos por perfil, uso compartido y transferencias.'],
      automation: ['Automatización y API', 'Sincronizador de ventanas, grabadora y programador sin código, API local, SDK, Puppeteer, Playwright y Selenium.'],
      keel: ['Keel Browser', 'Nuestro propio navegador basado en Chromium: el motor dentro de PassKeel y un navegador que puede instalar por separado.'],
      security: ['Seguridad', 'Cifrado antes de la subida, secretos protegidos por Windows, perfiles bloqueados con PIN y un registro de actividad.'],
    },
  },
  groups: {
    organise: {
      title: 'Perfiles de navegador',
      items: [
        'Cree, edite, clone, elimine y restaure perfiles; los perfiles eliminados permanecen 30 días en la papelera',
        'Nombre, grupo, etiquetas, notas, proxy, páginas de inicio y extensiones por perfil',
        'Plantillas: guarde la configuración de un perfil y cree muchos perfiles a partir de ella',
        'Acciones en bloque: crear desde una plantilla, editar campos, mover a un grupo, asignar proxies, abrir, cerrar, exportar',
        'Busque, filtre, ordene y elija columnas; una paleta de comandos (Ctrl+K) para ir a cualquier sitio',
        '«Last used» muestra cuándo se abrió cada perfil por última vez en esta computadora; ordene por «Recently used» (usados recientemente)',
        'Un perfil de navegador nuevo abre primero la comprobación de huella digital de PassKeel, para que vea lo que ven los sitios web',
        'Open y Close en cada fila de perfil, y Close all para cerrar todos los perfiles abiertos con un clic',
        'Los perfiles continúan donde se quedaron, con sus pestañas restauradas',
        'Cierre un perfil automáticamente tras un tiempo sin actividad',
        'Uso de memoria y CPU de cada perfil abierto, en la propia lista',
      ],
    },
    cookies: {
      title: 'Cookies, extensiones e importación',
      items: [
        'Importe cookies en un perfil abierto o cerrado como archivos JSON o Netscape; expórtelas (con permiso y quedando registrado)',
        'Biblioteca de extensiones: añádalas desde Chrome Web Store por enlace o ID, o como archivo .crx o carpeta descomprimida',
        'Asigne extensiones a perfiles o a grupos enteros; se instalan al iniciar el perfil',
        'Importe perfiles desde archivos CSV o Excel, o desde la exportación de otra aplicación de perfiles múltiples (nombre, proxy, cookies, páginas de inicio, notas)',
        'Exporte la lista de perfiles como CSV o JSON',
      ],
    },
    privacy: {
      title: 'Privacidad y control',
      items: [
        'Bloquee los perfiles sensibles con el PIN de 6 dígitos de su cuenta, que se pide cada vez que se abren',
        'Oculte perfiles de la lista hasta que se introduzca el PIN',
        'Mantenga cualquier perfil «Solo en esta computadora» para que nunca se suba',
        'Registro de actividad de cada cambio, apertura, importación y exportación en esta computadora',
        'Inicio de sesión en dos pasos (TOTP) para su cuenta',
        'Un centro de notificaciones tras la campana: problemas de sincronización, perfiles que no se abrieron, programaciones fallidas, problemas de inicio de sesión del correo, cambios de plan e inicios de sesión nuevos; lo leído en una computadora queda leído en todas',
      ],
    },
    diagnostics: {
      title: 'Diagnóstico',
      items: [
        'Un perfil que no se abre explica el motivo y ofrece una solución, como «Fix it for me» para ajustes no válidos',
        'Registros por perfil de PassKeel y del navegador, visibles en la aplicación',
        'Un paquete de diagnóstico con un solo clic, sin secretos',
        'Microsoft Store mantiene la aplicación actualizada; las versiones del navegador se actualizan por separado y se instalan unas junto a otras',
      ],
    },
  },
  platforms: {
    title: 'Plataformas',
    items: [
      ['Windows 10 y 11 (64 bits)', 'Disponible ya en Microsoft Store. Instalación por usuario, sin necesidad de permisos de administrador.'],
      ['macOS', 'Prevista, en cuanto el motor Keel esté disponible para macOS. Todavía sin fecha.'],
      ['Linux de escritorio', 'Prevista. Todavía sin fecha.'],
    ],
  },
};

export default products;
