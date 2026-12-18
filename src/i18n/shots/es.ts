// Spanish alt texts of screenshots (keys of SHOTS in src/shots.ts). Add a key when a translated page uses a shot.
// App labels stay in English, as on screen (the PassKeel app is English-only); see GLOSSARY.md.
import type { ShotAlts } from '../shots';

const es: ShotAlts = {
  // ---- home page
  profilesLight: 'La lista «Browser profiles» de PassKeel con una veintena de perfiles de navegador agrupados en E-commerce, Social, Ads y QA, con etiquetas, estado abierto o cerrado, estado de la sincronización en la nube y la ubicación del proxy de cada perfil.',
  profilesGroupDark: 'La lista «Browser profiles» de PassKeel en tema oscuro, mostrando solo los perfiles del grupo E-commerce, seleccionado en la barra lateral.',
  fingerprintDetail: 'Pestaña Fingerprint del editor de perfiles, con un resumen en una línea de la identidad generada (Windows, versión del navegador, pantalla, tarjeta gráfica, zona horaria) y sus detalles desplegados.',
  editorFingerprint: 'Pestaña Fingerprint del editor de perfiles, con un resumen en una línea de la identidad generada (Windows, versión del navegador, pantalla, tarjeta gráfica, zona horaria) y sus detalles desplegados.',
  proxies: 'Lista de proxies de PassKeel con proxies con nombre en Londres, Fráncfort, Nueva York, París y otras ciudades, cada uno con su país, el resultado de la verificación, su velocidad y el número de perfiles.',
  syncStatus: 'La ventana de sincronización de «Social NL – Amsterdam» durante la subida: una barra de progreso con 7 de 18 archivos completados y el archivo que se está enviando.',
  team: 'Página de equipo de PassKeel para «Growth Team» con cuatro miembros con los roles owner, admin, manager y member, los puestos ocupados y una invitación pendiente.',
  synchronizer: 'La lista «Browser profiles» con la barra del sincronizador arriba, que indica que «Shop EU – Berlin» se replica en tres ventanas, con los botones de pausa, texto por ventana, ajustes y detener.',
  recorder: 'La página Automation con una barra de grabación que captura en directo los pasos en el perfil abierto «Shop EU – Berlin».',
  apiPanel: 'La sección Local API de los ajustes, con la dirección local a la que se conectan los scripts y la lista de claves de API.',
  activity: 'El registro de actividad de PassKeel con eventos recientes, como perfiles abiertos por la aplicación o por un script, cookies exportadas y una clave de API creada, con filtros por área y por periodo.',
  templates: 'La ventana de plantillas con las plantillas guardadas y los ajustes que conserva cada una, y un botón para crear varios perfiles a partir de una plantilla.',
  importDialog: 'La ventana Import profiles mostrando el contenido de una hoja de cálculo: columnas asignadas a nombre, grupo, proxy y notas, y las filas que se van a crear.',
  bulk: 'Cuatro perfiles seleccionados en la lista «Browser profiles» de PassKeel, con una barra que ofrece abrir, cerrar, agrupar, etiquetar, asignar proxy y más acciones para todos a la vez.',
  keelMenu: 'El menú de la aplicación Keel con New tab, Your Keel, History, Downloads, Settings, About Keel y Exit.',
};

export default es;

// --- es-pages-a: alt texts for the screenshots on the download, support, product and pricing pages ---
Object.assign(es, {
  newProfile: 'La ventana «New browser profile» de PassKeel, con los campos de nombre, grupo, dispositivo y proxy.',
  newProfileDetail: 'La ventana «New browser profile» de PassKeel, con los campos de nombre, grupo, dispositivo y proxy.',
  editorExtensions: 'La pestaña «Extensions» del editor de perfiles, con las extensiones que carga este perfil, procedentes del propio perfil y de su grupo.',
  profilesDark: 'La lista «Browser profiles» de PassKeel en tema oscuro, con perfiles agrupados, etiquetas, estado, sincronización y ubicación de los proxies.',
  editorCookies: 'La pestaña «Cookies» del editor de perfiles, con la exportación de cookies en formato Netscape y cookies de shop.example.org pegadas para importarlas.',
  editorSecurity: 'La pestaña «Security» del editor de perfiles, con interruptores para bloquear el perfil con PIN, cerrarlo tras un tiempo de inactividad, ajustar la zona horaria a la IP del proxy y ocultarlo.',
  supportBundle: 'La tarjeta del paquete de diagnóstico, con los archivos que contiene y lo que nunca incluye, como cookies, contraseñas guardadas y credenciales de proxy.',
  schedules: 'La pestaña «Schedules» con una ejecución diaria por la mañana, una actualización semanal y una verificación cada dos horas en pausa, con las próximas ejecuciones e interruptores.',
  synchronizerDetail: 'La ventana del sincronizador de ventanas con tres perfiles seleccionados, uno de ellos como ventana principal, y opciones para replicar la navegación, las pestañas y el tamaño de las ventanas con un retardo entre teclas.',
  editorGeneral: 'El editor de perfiles de «Shop EU – Berlin» en la pestaña «General», con nombre, grupo, etiquetas, apertura al iniciar y notas.',
  editorProxy: 'La pestaña «Proxy» del editor de perfiles, con el proxy de Berlín asignado al perfil, su tipo, su dirección IP, su ubicación, su red y su velocidad.',
  editorProxyDetail: 'La pestaña «Proxy» del editor de perfiles, con el proxy de Berlín asignado al perfil, su tipo, su dirección IP, su ubicación, su red y su velocidad.',
  editorJson: 'La ventana «Edit as JSON» con el documento completo de ajustes de un perfil y una línea de validación debajo.',
  proxyDialog: 'La ventana «Add proxy» tras pegar una línea de proxy, con el nombre Amsterdam, el host, el puerto y las credenciales ya rellenados.',
  proxyDialogDetail: 'La ventana «Add proxy» tras pegar una línea de proxy, con el nombre Amsterdam, el host, el puerto y las credenciales ya rellenados.',
  proxiesDark: 'La lista de proxies de PassKeel en tema oscuro, con proxies con nombre, su ubicación, el resultado de las verificaciones y su velocidad.',
  proxyEdit: 'La ventana «Edit proxy» con el nombre London, el tipo SOCKS5, el host 203.0.113.24, el puerto 1080 y un nombre de usuario.',
  versions: 'La ventana de sincronización en la nube de un perfil: la sincronización está activa, el perfil está al día y se pueden restaurar versiones anteriores procedentes de dos computadoras.',
  versionsDetail: 'La ventana de sincronización en la nube de un perfil: la sincronización está activa, el perfil está al día y se pueden restaurar versiones anteriores procedentes de dos computadoras.',
  share: 'La ventana «Share» de «Shop EU – Berlin», con dos compañeros de equipo y sus permisos para abrir, editar, cambiar el proxy y exportar, y un campo para añadir a alguien por correo electrónico.',
  shareDetail: 'La ventana «Share» de «Shop EU – Berlin», con dos compañeros de equipo y sus permisos para abrir, editar, cambiar el proxy y exportar, y un campo para añadir a alguien por correo electrónico.',
  handover: 'La ventana de traspaso que indica que el perfil está abierto en el «Travel laptop», con un botón para pedir a esa computadora que lo cierre y lo ceda.',
  conflict: 'La ventana de sincronización que explica que el perfil cambió en dos computadoras y qué versión se está usando, con un botón para usar en su lugar la versión de esta computadora.',
  editorAccess: 'La pestaña «Access» del editor de perfiles, con el perfil compartido con dos compañeros de equipo, cada uno con permisos para abrir, editar, cambiar el proxy y exportar.',
  transfer: 'La ventana «Transfer» para ceder un perfil a otra cuenta, con el correo electrónico del destinatario ya escrito.',
  keelNewTab: 'La página Nueva pestaña del navegador Keel, con la barra de pestañas y la barra de herramientas en tono verde azulado, un cuadro de búsqueda y un botón «Personalizar Keel»',
  keelTabs: 'El navegador Keel con cuatro pestañas abiertas, mostrando la página de inicio de PassKeel',
  keelMemorySaver: 'Los ajustes de Rendimiento de Keel, con Memory Saver activado y configurado en «Máximo»',
  keelAbout: 'La página «Información de Keel» con la versión 160.0.8180.0',
  keelSleeping: 'La barra de pestañas del navegador Keel, donde dos pestañas en reposo aparecen atenuadas junto a las pestañas activas',
} satisfies ShotAlts);
