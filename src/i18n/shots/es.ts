// Spanish alt texts of screenshots (keys of SHOTS in src/shots.ts). Add a key when a translated page uses a shot.
// App labels stay in English, as on screen (the PassKeel app is English-only); see GLOSSARY.md.
import type { ShotAlts } from '../shots';

const es: ShotAlts = {
  // ---- home page
  profilesLight: 'Lista de perfiles de PassKeel con una veintena de perfiles de navegador agrupados en E-commerce, Social, Ads y QA, con etiquetas, estado abierto o cerrado, estado de la sincronización en la nube y la ubicación del proxy de cada perfil.',
  profilesGroupDark: 'PassKeel en tema oscuro, mostrando solo los perfiles del grupo E-commerce, seleccionado en la barra lateral.',
  fingerprintDetail: 'Pestaña Fingerprint del editor de perfiles, con un resumen en una línea de la identidad generada (Windows, versión del navegador, pantalla, tarjeta gráfica, zona horaria) y sus detalles desplegados.',
  editorFingerprint: 'Pestaña Fingerprint del editor de perfiles, con un resumen en una línea de la identidad generada (Windows, versión del navegador, pantalla, tarjeta gráfica, zona horaria) y sus detalles desplegados.',
  proxies: 'Lista de proxies de PassKeel con proxies con nombre en Londres, Fráncfort, Nueva York, París y otras ciudades, cada uno con su país, el resultado de la verificación, su velocidad y el número de perfiles.',
  syncStatus: 'La ventana de sincronización de «Social NL – Amsterdam» durante la subida: una barra de progreso con 7 de 18 archivos completados y el archivo que se está enviando.',
  team: 'Página de equipo de PassKeel para «Growth Team» con cuatro miembros con los roles owner, admin, manager y member, los puestos ocupados y una invitación pendiente.',
  synchronizer: 'La lista de perfiles con la barra del sincronizador arriba, que indica que «Shop EU – Berlin» se replica en tres ventanas, con los botones de pausa, texto por ventana, ajustes y detener.',
  recorder: 'La página Automation con una barra de grabación que captura en directo los pasos en el perfil abierto «Shop EU – Berlin».',
  apiPanel: 'La sección Local API de los ajustes, con la dirección local a la que se conectan los scripts y la lista de claves de API.',
  activity: 'El registro de actividad de PassKeel con eventos recientes, como perfiles abiertos por la aplicación o por un script, cookies exportadas y una clave de API creada, con filtros por área y por periodo.',
  templates: 'La ventana de plantillas con las plantillas guardadas y los ajustes que conserva cada una, y un botón para crear varios perfiles a partir de una plantilla.',
  importDialog: 'La ventana Import profiles mostrando el contenido de una hoja de cálculo: columnas asignadas a nombre, grupo, proxy y notas, y las filas que se van a crear.',
  bulk: 'Cuatro perfiles seleccionados en la lista de PassKeel, con una barra que ofrece abrir, cerrar, agrupar, etiquetar, asignar proxy y más acciones para todos a la vez.',
  keelMenu: 'El menú de la aplicación Keel con New tab, Your Keel, History, Downloads, Settings, About Keel y Exit.',
};

export default es;
