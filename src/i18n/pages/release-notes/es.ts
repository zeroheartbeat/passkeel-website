// Release notes page strings, Spanish (formal "usted"). Same shape as en.ts. `notes` translates every release in
// src/releases.ts, keyed by noteKey(tag); a release added there later shows in English with `untranslated` under it
// until it is added here. PassKeel app labels (English only) are quoted as the app shows them; see GLOSSARY.md.
import type { ReleaseNotesStrings } from './en';

const releaseNotes: ReleaseNotesStrings = {
  meta: {
    title: 'Notas de la versión',
    description: 'Qué cambió en cada compilación de PassKeel y del navegador Keel.',
  },
  hero: {
    eyebrow: 'Recursos',
    title: 'Notas de la <span class="grad">versión</span>',
    crumb: 'Notas de la versión',
    lead: 'PassKeel {latest} y Keel {keel} son las versiones más recientes. Ambas se obtienen en Microsoft Store, que instala las actualizaciones por usted en cuanto están disponibles allí (hoy, PassKeel {store} y Keel {keel}).',
  },
  tablist: 'Producto',
  latest: 'Más reciente',
  earlier: 'Compilaciones de prueba anteriores',
  earlierCount: '{n} compilaciones antes de la primera versión pública',
  keelIntro: 'Las compilaciones de navegador son versiones de Keel Browser, que se obtiene en Microsoft Store. Las compilaciones de motor solo se distribuyen dentro de PassKeel. Todas se basan en Chromium 160.0.8180.0.',
  kindBrowser: 'Navegador',
  kindEngine: 'Motor (en PassKeel)',
  buildLabel: 'compilación de prueba',
  untranslated: 'Por ahora, estas notas solo están disponibles en inglés.',
  notes: {
    'v2.5.0': [
      'Un centro de notificaciones tras la campana: problemas de sincronización, perfiles de navegador que no se abrieron, programaciones fallidas, cuentas de correo en las que hay que volver a iniciar sesión, cambios de plan y de pago, miembros nuevos del equipo e inicios de sesión en una computadora nueva, todo en un solo lugar, cada uno con un botón para resolverlo. Lo leído en una computadora queda leído en todas. Los mensajes de PassKeel también aparecen allí.',
      'Los perfiles ahora se llaman perfiles de navegador («Browser profiles»).',
      'La lista de perfiles de navegador muestra cuándo se usó cada uno por última vez en esta computadora («Last used»; pase el puntero por encima para ver cuándo cambiaron sus ajustes por última vez) y se puede ordenar así con «Recently used».',
      'Un perfil de navegador nuevo sin páginas de inicio propias abre primero la comprobación de huella digital de PassKeel, para que vea lo que ven los sitios web antes de iniciar sesión en ninguna parte.',
      '«Account › Plan and billing» (cuenta › plan y facturación): en Team y Scale, añada o quite miembros del equipo (2 US$ en Team y 2,50 US$ en Scale al mes por cada miembro adicional), y «Manage subscription» abre la página del proveedor de pagos para las facturas, el método de pago y la cancelación.',
      'Los planes nuevos: Free (5 perfiles de navegador, 2 cuentas de correo), Solo (7 US$ al mes: 50 perfiles, 10 cuentas de correo, sincronización y la API local), Pro (19 US$: 200 perfiles, 50 cuentas de correo, 3 miembros, la grabadora y las programaciones, y Outreach), Team (49 US$: 1000 perfiles, 200 cuentas de correo, 10 miembros) y Scale (129 US$: 5000 perfiles, 1000 cuentas de correo, 30 miembros). Alrededor de un 30 % menos con facturación anual.',
      'Outreach (Pro y superiores): correos en frío personales y envíos a sus leads desde sus cuentas de correo de dominio propio, a un ritmo constante en el horario laboral de cada lead, que se detienen con quien responda o se dé de baja, con las respuestas dentro de PassKeel.',
      'Una campaña nueva más clara. El paso «Email» es una sola tarjeta de redacción, como en una aplicación de correo: una lista «From» con búsqueda de sus remitentes, «To», «Subject», una barra de herramientas («Bold», «Italic», «Link», «List», «Insert field», «Templates»), «Write» y la vista del correo como lo recibe un lead, las partes por completar resaltadas, su firma y el pie que lleva cada correo, una lista «Before you start» y «Send me a test».',
      'El paso «Start» muestra un resumen «Ready to start» con enlaces «Change», «Start now» o «Schedule…» con una línea de tiempo de cuándo salen los primeros correos en la hora local de cada lead, una confirmación más breve y el aviso de que la campaña se envía desde esta computadora mientras PassKeel está abierto. Mientras haya algo por corregir, el motivo aparece en rojo junto a «Start campaign».',
    ],
    'v2.4.1': [
      'Un aspecto nuevo: un nuevo icono y logotipo de PassKeel; la barra de título forma parte de la aplicación y cada pantalla está en su propio panel redondeado. Los diseños de ajuste (Snap Layouts) de Windows 11 siguen abriéndose desde el botón Maximizar.',
      'Una barra superior con la búsqueda (Ctrl+K), el estado de su sincronización y una campana para elementos compartidos, transferencias y menciones.',
      'La navegación se agrupa en «Workspace» y «Setup», con su cuenta, su plan y los ajustes abajo.',
      'Mails: el correo nuevo aparece como un pequeño punto rojo en el icono de PassKeel de la barra de tareas (desactívelo en «Settings › Notifications › Taskbar badge»). Los enlaces de los correos vuelven a abrirse en su navegador, y las direcciones web de los correos de solo texto se pueden pulsar.',
      'Si el servicio en segundo plano de PassKeel deja de responder, un botón «Restart PassKeel» le permite seguir.',
    ],
    'v2.4.0': [
      'Mails: los mensajes sin leer se cuentan en rojo en cada carpeta, alias y vista; el icono de la barra de tareas avisa cuando llega correo nuevo; una vista nueva «Unread» reúne todos los mensajes sin leer de todas sus cuentas; un menú «More» mantiene corta la barra lateral (estado de las cuentas, contactos, boletines, archivos y rastreadores); un mensaje que está en varias carpetas aparece una sola vez.',
      'Los perfiles ocultos y bloqueados con PIN se pueden compartir. La persona con quien los comparte los ve y los abre con normalidad. Un perfil que se compartió estando bloqueado debe compartirse de nuevo una vez.',
      'Un perfil compartido se abre aunque use una fuente que no está en la otra computadora.',
      'Las pestañas de equipo («Team») muestran una insignia donde hay algo nuevo, como un perfil compartido con usted.',
      'La pantalla de inicio muestra la versión correcta.',
    ],
    'v2.3.0': [
      'Nuevo: Mails. Lea y escriba el correo de todos sus negocios dentro de PassKeel. Cada cuenta de correo se conecta a través de su propio proxy o del proxy de su perfil; las imágenes se cargan por la misma vía y los rastreadores se bloquean.',
      'Añada cuentas de correo de una en una o muchas a la vez, con ajustes listos para Gmail, Yahoo, iCloud, Zoho y otros, e inicio de sesión con Microsoft («Sign in with Microsoft») para Outlook.com y Microsoft 365.',
      'Todas las bandejas de entrada en una sola lista, conversaciones, búsqueda, códigos de inicio de sesión en un solo lugar, responder más tarde, deshacer el envío y enviar más tarde.',
      'Reglas, también con un clic derecho en cualquier mensaje, como en Outlook. Los remitentes bloqueados van a Junk.',
      'Alias: vea en vistas propias el correo enviado a sales@ o support@, responda desde esa dirección y dé a cada alias su propia firma.',
      'Para concentrarse: un filtro de remitentes nuevos, correo fijado y apartado, y vistas de boletines y de archivos.',
      'Correo en equipo: comparta una cuenta de correo sin compartir su contraseña, asigne conversaciones, deje notas internas y vea quién está respondiendo.',
      'Las cuentas de correo se sincronizan, cifradas, en todas sus computadoras, y pueden bloquearse con su PIN u ocultarse. Los planes incluyen 2 (Free), 10 (Solo), 50 (Pro), 200 (Team) o 1000 (Scale) cuentas de correo.',
      'También nuevo: cerrar todos los perfiles abiertos con un clic («Close all»), el navegador Keel actualizado (Chromium 160), una pantalla de inicio con la versión, «Open» y «Close» siempre visibles en las filas de perfiles, y un aspecto más limpio.',
      'Corregido: PassKeel se inicia aunque Windows haya reservado su puerto. Las programaciones de automatización pueden usar horas fijas.',
    ],
    'v2.1.4': [
      'Después de introducir su PIN, PassKeel no vuelve a pedirlo durante 5 minutos: los perfiles bloqueados se abren, los bloqueos se cambian y los perfiles ocultos se muestran sin preguntar. Bloquear Windows, «Hide hidden profiles now» y cerrar PassKeel terminan esos 5 minutos antes. La automatización y la API siguen enviando el PIN en cada solicitud.',
      'Versión de Microsoft Store: Windows guarda los archivos que crea PassKeel en el almacenamiento propio de la aplicación de la Store, así que desinstalar o restablecer la aplicación de la Store los elimina. Los perfiles sincronizados vuelven desde su cuenta cuando inicia sesión de nuevo.',
      'Use la versión del instalador o la de la Store, no las dos. Instalar sobre una versión anterior conserva sus perfiles y ajustes; el motor Keel (Chromium 160.0.8180.0) sigue incluido.',
    ],
    'v2.1.3': [
      'Cuando un perfil es demasiado grande para el tamaño de sincronización de su plan, el mensaje indica qué plan le serviría, y puede optar por no sincronizar los datos sin conexión de un sitio (por ejemplo, la caché de una aplicación web). Esos datos se quedan en esta computadora.',
      '¿Viene de GoLogin, Dolphin Anty u Octo Browser? Sus listas de perfiles obtenidas de la API y sus formatos de proxy se importan sin retoques manuales. Para los archivos de exportación cifrados propios de Multilogin y Octo, un mensaje claro indica qué importar en su lugar.',
      'Un perfil que elimina para siempre también se borra de la nube de su cuenta, de modo que no vuelve a aparecer en sus otras computadoras.',
      'Un perfil que usó por última vez en esta computadora se abre de inmediato en lugar de volver a descargarse.',
      'Al abrir un perfil bloqueado, la solicitud del PIN se cierra en cuanto se acepta su PIN y la fila del perfil muestra la descarga.',
      'Al cerrar sesión, primero se termina de subir los perfiles que acaba de cerrar.',
    ],
    'v2.1.2': [
      'Se le avisa cuando alguien le comparte o le transfiere un perfil: un contador en «Team», un aviso en «Profiles», una notificación de Windows y un correo electrónico. Desactívelos en Settings › Notifications › Shares and transfers.',
      'Los perfiles compartidos se distinguen: una insignia «Shared · Can edit» (o «Can open») en la lista y en el encabezado del perfil, y solo el propietario puede eliminarlo o cambiar su sincronización. El nuevo filtro «Shared with me» muestra solo esos perfiles.',
      '«Team › Transfers» tiene dos partes, «Waiting for you» y «Sent by you». Tras aceptarlo, el perfil aparece de inmediato en su lista.',
      'Correcciones: los perfiles compartidos con usted aparecen en su lista aunque no pertenezca a ningún equipo; aceptar la transferencia de un perfil grande ya no agota el tiempo de espera.',
      'Este build incluía un cambio para la versión de Microsoft Store que mantenía todos los datos en la carpeta PassKeel dentro de %LOCALAPPDATA%, pero la Store nunca distribuyó la 2.1.2 ni la 2.1.3. Vea la 2.1.4.',
      'Use la versión del instalador o la de la Store, no las dos. Instalar sobre la 2.1.1 conserva sus perfiles y ajustes; el motor Keel (Chromium 160.0.8180.0) sigue incluido.',
    ],
    'v2.1.1': [
      'Correcciones: en una computadora compartida por varias cuentas de PassKeel, los perfiles marcados como «Only on this computer» podían aparecer en otra cuenta. Ahora siempre se quedan con la cuenta a la que pertenecen.',
      'Un perfil bloqueado con el PIN o la contraseña de una cuenta siempre se queda con esa cuenta.',
      'Si varias cuentas de PassKeel usan la misma computadora, inicie sesión en su propia cuenta antes de instalar la 2.1.1: en el primer inicio, los perfiles de la computadora que aún no están vinculados a ninguna cuenta pasan a la cuenta con la sesión iniciada.',
      'Instalar sobre la 2.1.0 conserva sus perfiles y ajustes. El motor Keel (Chromium 160.0.8180.0) sigue incluido, así que PassKeel funciona nada más instalarlo.',
      'Esta fue la primera versión en Microsoft Store; la Store instala por usted las versiones posteriores en cuanto están disponibles allí.',
    ],
    'v2.1.0': [
      'La primera versión pública. Windows 10 y 11 (64 bits), instalación por usuario; el motor Keel (Chromium 160.0.8180.0) viene incluido, así que PassKeel funciona nada más instalarlo.',
      'Nuevos planes: Free (5 perfiles), Solo (5 US$ al mes, 50 perfiles), Pro (15 US$, 200 perfiles, 3 puestos), Team (39 US$, 1000 perfiles, 10 puestos) y Scale (99 US$, 5000 perfiles, puestos ilimitados), con precios más bajos en facturación anual.',
      'Todos los planes tienen todas las funciones: la API local y la automatización, el sincronizador de ventanas, la grabadora y las programaciones, la sincronización en la nube, los espacios de trabajo y el uso compartido fuera de su espacio de trabajo. «Account › Plan» muestra sus límites y compara los planes.',
      'Un nuevo logotipo de PassKeel en la aplicación, la barra de tareas, el área de notificación y el instalador.',
      'La página «About» indica el soporte (support@passkeel.com) y la empresa, Vanguard Systems Group LLC.',
    ],
    'test-18': [
      'Un aviso de instalación anónimo al iniciar PassKeel: un identificador de instalación aleatorio, la versión de la aplicación y la de Windows. Desactívelo en Settings › Privacy o con PASSKEEL_NO_TELEMETRY=1.',
      'Incluye todo lo que aparece a continuación.',
    ],
    'test-17': [
      '«Share…» y «Transfer…» desde la lista de perfiles y el panel del perfil, también para varios perfiles a la vez.',
      'Errores de uso compartido explicados en lenguaje claro.',
    ],
    'test-16': [
      'Los proxies tienen nombre y se pueden editar.',
      'La base de datos de ubicaciones se descarga sola, así que los perfiles se ajustan a la zona horaria y al idioma de su proxy desde la primera verificación.',
      'Incluye las correcciones de la compilación de prueba 15 y el motor Keel r4.',
    ],
    'test-15': [
      'Un perfil abierto en otra de sus computadoras se cierra allí de inmediato cuando lo solicita, después de guardarse y subirse.',
      'La importación y exportación de cookies en un perfil cerrado esperan a que termine su sincronización.',
      'Incluye el motor Keel r4.',
    ],
    'test-14': [
      'Los perfiles de una computadora cuya copia nunca llegó a descargarse vuelven a vincularse con la nube y se descargan.',
      'Una copia vacía nunca sustituye a los datos de la nube.',
    ],
    'test-13': [
      'Los perfiles se abren en cualquier computadora y conservan su identidad de GPU.',
      'Las cuentas se mantienen separadas en una computadora compartida.',
      'Uso de CPU y memoria de cada perfil abierto.',
    ],
    'test-12': ['Corrige el error «VCRUNTIME140.dll was not found» en una instalación nueva de Windows.'],
    'keel-160.0.8180.0': [
      'La primera versión pública de Keel Browser para Windows (64 bits). Se instala solo para su cuenta de Windows y no necesita permisos de administrador.',
      'Compilación de producción: Keel se compila ahora con las mismas optimizaciones que las versiones oficiales de Google Chrome, así que las páginas y los scripts se ejecutan más rápido que en las compilaciones de prueba anteriores.',
      'El nombre de Keel en todas partes: la configuración, la página de información, el mensaje de que el navegador no se cerró correctamente y otras pantallas dicen Keel en lugar de Chromium.',
      'Menos extras de IA: la sección «Innovaciones de IA» de la configuración y el botón «Modo IA» de la barra de direcciones han desaparecido, y Keel ya no consulta a Google si el Modo IA está disponible.',
      'La ayuda del menú, F1 y «Obtener ayuda» en la configuración abren la página de Keel en passkeel.com.',
      'Los menús y las ventanas emergentes se abren en el mismo monitor que la ventana; ya no aparece la barra de «marca de línea de comandos no compatible» al iniciar ni un falso «Se requiere una acción» junto a la foto de perfil.',
      'Ya está en Microsoft Store como Keel Browser: la Store lo instala y lo mantiene actualizado.',
    ],
    'keel-r4': [
      'Solo Keel Engine (dentro de PassKeel 0.2.0 compilación de prueba 15 y posteriores): un perfil conserva la GPU que declara cuando se abre en una computadora con otro hardware gráfico.',
    ],
    'keel-r3.1': [
      'Con los monitores en modo extendido, los menús, burbujas y ventanas emergentes vuelven a abrirse en el monitor correcto (12 de 12 en nuestra comprobación con tres monitores, frente a 2 de 12 antes).',
      'La fila de perfil del menú de la aplicación muestra el nombre del perfil en lugar de «Your Chromium».',
      'Instalador de Windows para el navegador Keel (por usuario, sin permisos de administrador).',
    ],
    'keel-r3': ['Solo Keel Engine: una opción permite a PassKeel abrir un perfil de macOS en Windows.'],
    'keel-r2.1': [
      'Se acabó la barra de «marca de línea de comandos no compatible» en cada inicio.',
      'Se acabó el falso «Se requiere una acción» junto al icono del perfil, causado por la entrada de registro de una extensión de otro fabricante.',
    ],
    'keel-r2': [
      'Primer instalador de Windows: instala en su carpeta de usuario, añade accesos directos al menú Inicio y no registra navegador predeterminado, servicios ni actualizador. Al desinstalar se conservan sus datos de navegación.',
    ],
  },
};

export default releaseNotes;
