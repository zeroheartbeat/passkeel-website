// Proxy checker page strings, Spanish (formal "usted"). Same shape as en.ts. Formats and examples are code; PassKeel
// app labels (English only) are quoted as the app shows them; see GLOSSARY.md.
import type { ProxyCheckerStrings } from './en';

const proxyChecker: ProxyCheckerStrings = {
  meta: {
    title: 'Verificador de proxies en bloque: compruebe proxies SOCKS5 y HTTP de forma segura',
    description: 'Cómo verificar proxies de forma segura: compruebe gratis proxies HTTP, HTTPS y SOCKS5 en bloque en su propia computadora con PassKeel (si funcionan, latencia, IP de salida, país y red), y por qué pegar contraseñas de proxy en verificadores en línea es arriesgado.',
  },
  hero: {
    eyebrow: 'Verificador de proxies',
    title: 'Verifique proxies en bloque <span class="grad">sin entregárselos a nadie</span>',
    lead: 'Una forma segura de comprobar proxies HTTP, HTTPS y SOCKS5: en su propia computadora, para que sus contraseñas de proxy nunca acaben en el servidor de un desconocido. Gratis en la aplicación de escritorio PassKeel.',
    download: 'Descargue PassKeel gratis',
    how: 'Cómo verificar proxies',
  },
  risk: {
    eyebrow: 'Antes de pegar nada',
    title: 'Por qué los verificadores de proxies en línea <span class="grad">son arriesgados</span>',
    paras: [
      'Para comprobar un proxy, un sitio web tiene que conectarse a él desde su propio servidor. Eso significa que usted le entrega la dirección completa, el nombre de usuario y la contraseña. Prometa lo que prometa el sitio, esas líneas quedan en sus registros de solicitudes, en su base de datos o en su memoria.',
      'Un acceso de proxy vale tanto como el dinero en efectivo: quien lo tenga puede gastar su tráfico de pago, hacer que bloqueen su proxy o pasar su propio tráfico por una IP vinculada a sus cuentas. Los verificadores gratuitos cuestan dinero, y algunos lo pagan con lo que usted pega.',
      'Verificar desde su propia computadora evita todo eso. Los únicos que ven el proxy son usted, su proveedor de proxies y la página que la verificación consulta a través de él.',
    ],
    safeTitle: 'Una verificación segura, en resumen',
    safe: [
      'Ejecute la verificación en su propia computadora, no en el servidor de otra persona',
      'Compruebe a través del proxy contra una página sencilla que devuelve la IP, y compare la IP de salida con la que esperaba',
      'Consulte el país y la red de la IP de salida en una base de datos local',
      'Guarde las contraseñas cifradas y fuera de registros y capturas de pantalla',
      'Vuelva a verificar antes de usar un proxy: las IP residenciales cambian y los planes caducan',
    ],
  },
  formats: {
    eyebrow: 'Formatos',
    title: 'Formatos de listas de proxies <span class="grad">que lee PassKeel</span>',
    lead: 'Un proxy por línea. Las líneas vacías y las que empiezan por # se omiten, los duplicados se descartan y una línea que no se puede leer se indica con su número de línea.',
    head: ['Formato', 'Ejemplo', 'Notas'],
    notes: [
      'Sin credenciales. El tipo lo marca el ajuste de la lista (HTTP, salvo que elija otro).',
      'El formato más habitual entre los proveedores. La contraseña puede contener dos puntos.',
      'Estilo URL, como lo muestran muchos proveedores.',
      'Primero la dirección, las credenciales después de la @.',
      'Cualquier formato puede empezar por http://, https:// o socks5:// para definir el tipo en cada línea.',
    ],
    types: 'Tipos: <b class="text-ink">HTTP</b>, <b class="text-ink">HTTPS</b> y <b class="text-ink">SOCKS5</b> (socks5h se lee como SOCKS5). Las direcciones IPv6 van entre corchetes: <code class="font-mono text-[14px]">[2001:db8::1]:1080</code>. SOCKS4 no es compatible, porque resuelve los nombres de host en su propia red.',
  },
  terms: {
    eyebrow: 'Cómo leer los resultados',
    title: 'Funcionamiento, latencia, IP de salida <span class="grad">y anonimato</span>',
    items: [
      ['Funciona', 'El proxy aceptó la conexión y las credenciales, y dejó pasar una solicitud hacia internet. «Caído» suele significar una dirección o un puerto incorrectos, una contraseña errónea o un plan caducado.'],
      ['Latencia', 'Cuánto tarda una solicitud a través del proxy, en milisegundos. Por debajo de 300 ms se navega con normalidad; con unos segundos, las páginas se arrastran.'],
      ['IP de salida y país', 'La dirección que ven los sitios web cuando usa el proxy, y dónde está. Puede diferir de la dirección del propio proxy: los proxies rotativos y residenciales salen por otro sitio.'],
      ['Anonimato', 'Si un sitio web puede saber que usa un proxy. Los proxies «transparentes» transmiten su IP real en las cabeceras, los «anónimos» la ocultan pero anuncian un proxy y los «élite» parecen un visitante normal. Para navegar, compruebe también que la IP de salida no sea de un centro de datos conocido.'],
    ],
  },
  how: {
    eyebrow: 'Gratis, en su computadora',
    title: 'Verifique cientos de proxies <span class="grad">en PassKeel</span>',
    lead: 'La biblioteca de proxies de PassKeel verifica sus proxies desde su propia computadora. Pegue una lista entera: comprueba 16 a la vez y muestra cada resultado a medida que llega.',
    steps: [
      ['Descargue', 'Instale PassKeel para Windows desde Microsoft Store y cree una cuenta gratuita en la aplicación.'],
      ['Abra «Proxies»', 'Elija «Proxies» en la barra lateral.'],
      ['Pegue su lista', 'Elija «Add proxy ▾ › Paste a list…», pegue un proxy por línea y elija el tipo para las líneas que no lo indiquen.'],
      ['Verifique', 'Deje marcada la casilla «Check them after adding» o pulse «Check all» en cualquier momento.'],
    ],
    shotTitle: 'Proxies',
    results: [
      ['Si funciona o no, y por qué', 'No se puede conectar, requiere contraseña, contraseña errónea, demasiado lento, dirección no encontrada o tipo incorrecto.'],
      ['Velocidad', 'La latencia de cada proxy en milisegundos.'],
      ['IP de salida y ubicación', 'La dirección que verán los sitios web, con país, región y ciudad.'],
      ['Red', 'La red del proveedor (ISP y ASN) a la que pertenece la IP de salida.'],
      ['En su computadora', 'Las verificaciones pasan por el proxy hacia páginas públicas que devuelven la IP; la ubicación procede de una base de datos en su computadora.'],
      ['Las contraseñas siguen cifradas', 'Guardadas cifradas en su computadora, nunca aparecen en los registros y quedan fuera de las exportaciones CSV.'],
    ],
    more: 'Más sobre los proxies en PassKeel',
    free: 'Gratis hasta 5 perfiles, con todas las funciones incluidas. Windows 10 y 11.',
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Preguntas sobre el verificador de proxies',
    items: [
      { q: '¿Existe algún verificador de proxies en línea gratuito al que pueda confiar mis proxies?', a: 'Un verificador en línea tiene que conectarse a su proxy desde su propio servidor, así que necesita la dirección completa y la contraseña. Incluso un sitio honesto las guarda en sus registros o en su memoria, y quien las tenga puede usar su tráfico de pago. Mejor verifique los proxies desde su propia computadora.' },
      { q: '¿Cómo verifico muchos proxies a la vez?', a: 'En PassKeel, abra <b>Proxies</b>, elija <b>Add proxy ▾ › Paste a list…</b>, pegue un proxy por línea, deje marcada la casilla <b>Check them after adding</b> y añádalos. Más adelante, <b>Check all</b> vuelve a verificar toda la lista; o seleccione filas y elija <b>Check</b>. PassKeel verifica 16 proxies a la vez.' },
      { q: '¿Qué tipos de proxy verifica PassKeel?', a: 'HTTP, HTTPS y SOCKS5 (socks5h se lee como SOCKS5), con o sin nombre de usuario y contraseña. SOCKS4 no es compatible: resuelve los nombres de host en su computadora, lo que revela a su propia red los sitios que visita.' },
      { q: '¿Muestra PassKeel el nivel de anonimato de un proxy?', a: 'No. Muestra si el proxy funciona, su velocidad, la IP de salida que verán los sitios web, dónde está esa IP (país, región, ciudad) y a qué red pertenece. Eso le indica la ubicación y la red que verá un sitio. Los proxies que transmiten su IP real en las cabeceras son poco frecuentes entre los proveedores de pago.' },
      { q: '¿Salen mis contraseñas de proxy de mi computadora?', a: 'No para verificar un proxy: la verificación se ejecuta en su computadora, a través del proxy, hacia páginas públicas que devuelven la IP (ipify, checkip de Amazon, icanhazip), y la ubicación procede de una base de datos guardada en su computadora. Las contraseñas se guardan cifradas en su computadora. Si sincroniza un perfil con su cuenta, sus ajustes de proxy viajan dentro de los datos de sincronización cifrados de ese perfil, como el resto del perfil.' },
      { q: '¿El verificador de proxies de PassKeel es gratis?', a: 'Sí. PassKeel es gratis hasta 5 perfiles con todas las funciones incluidas, entre ellas la verificación de proxies. Funciona en Windows 10 y 11.' },
      { q: '¿Qué significa «Not working»?', a: 'PassKeel le explica el motivo con palabras sencillas: no se puede conectar, requiere contraseña, la contraseña es errónea, es demasiado lento, no se encontró la dirección o el tipo es incorrecto (por ejemplo, un proxy SOCKS5 añadido como HTTP).' },
      { q: '¿Por qué importa la ubicación del proxy para mi navegador?', a: 'Los sitios comparan la ubicación de su IP con la zona horaria y los idiomas de su navegador. En PassKeel, la zona horaria, los idiomas y la ubicación de cada perfil siguen de forma predeterminada la salida de su proxy. <a class="link" href="{fingerprints}">Cómo funcionan las huellas digitales en PassKeel</a>.' },
    ],
  },
};

export default proxyChecker;
