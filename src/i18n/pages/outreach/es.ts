// Outreach product page strings, Spanish (formal "usted"). Same shape as en.ts; see GLOSSARY.md.
// App labels in `tag`, in bold and in screenshot titles stay in English, as on screen. Icon names (first item of each
// tuple) are unchanged. "Outreach" is the product name and is not translated.
import type { OutreachStrings } from './en';

const outreach: OutreachStrings = {
  meta: {
    title: 'Outreach',
    description: 'Outreach en PassKeel: correos en frío personales desde sus cuentas de correo de dominio propio, a un ritmo constante en el horario laboral de cada lead, que se detienen con quien responda o se dé de baja, con las respuestas dentro de PassKeel. Pro y superiores.',
  },
  hero: {
    area: 'Outreach',
    title: 'Correo en frío, persona a persona.<br class="hidden sm:block" /> <span class="grad">Desde su propio dominio.</span>',
    lead: 'Escriba a los leads que usted elija desde sus propias cuentas de correo, como en una aplicación de correo. PassKeel envía <b class="font-semibold text-ink">un correo personal a cada uno, a un ritmo constante en su horario laboral</b>, se detiene con quien responda o se dé de baja, y guarda las respuestas junto a la campaña.',
    checks: ['Su propio dominio y buzón', 'La zona horaria de cada lead', 'Se detiene al recibir respuesta', 'Enlace de baja en cada correo'],
    tabs: [
      { label: 'Campañas', title: 'Todas las campañas de un vistazo', desc: 'Estado, remitente, progreso, respuestas y próximo correo de cada campaña.', tag: 'Outreach › Campaigns' },
      { label: 'Redactar', title: 'Escríbalo como un correo', desc: 'Una sola tarjeta de redacción: From, To, Subject, una barra de herramientas y su firma.', tag: 'New campaign › Email' },
      { label: 'Inicio', title: 'Sepa cuándo sale', desc: 'Un resumen con enlaces Change y una línea de tiempo en la hora local de cada lead.', tag: 'New campaign › Start' },
      { label: 'Respuestas', title: 'Responda en el mismo lugar', desc: 'Las respuestas se abren como conversaciones y se contestan desde la misma cuenta.', tag: 'Outreach › Replies' },
    ],
    stats: ['<b class="text-ink">Pro</b> y superiores', '<b class="text-ink">10.000</b> leads en Pro', '<b class="text-ink">2–7 min</b> entre correos', '<b class="text-ink">0</b> seguimiento de aperturas'],
    guide: 'Leer la guía de Outreach',
  },
  why: {
    eyebrow: 'Por qué Outreach en PassKeel',
    title: 'Correo en frío que se lee <span class="grad">como si lo hubiera escrito usted</span>',
    lead: 'Outreach envía desde las mismas cuentas de correo que ya lee en Mails, a través de su propia red, un correo cada vez. Sin servidores de envío compartidos, sin listas de direcciones en un mismo mensaje.',
    own: ['Su propio buzón', 'Las campañas salen desde una cuenta de correo de su propio dominio, verificada una sola vez con un código. Las respuestas llegan a ese buzón.'],
    pace: ['Un ritmo humano', 'Días y horas laborables en la zona horaria de cada lead, con unos minutos de separación, dentro de un pequeño límite diario por cuenta.'],
    stop: ['Se detiene sola', 'Una respuesta, una baja o un rebote sacan al lead de inmediato. Demasiados rebotes o bajas ponen la campaña en pausa.'],
  },
  senders: {
    eyebrow: 'Remitentes',
    title: 'Envíe desde <span class="grad">un dominio que es suyo</span>',
    lead: 'Un remitente es una cuenta de correo de Mails con su propio dominio. Elíjala en la lista From de una campaña nueva y confirme un código de 6 dígitos que PassKeel envía desde esa dirección a sí misma.',
    bullets: [
      'La lista <b>From</b> permite buscar por nombre, dirección o dominio, y marca los remitentes como <b>Verified</b> (verificado), <b>Not verified yet</b> (aún sin verificar) o <b>Can’t send</b> (no puede enviar)',
      'PassKeel encuentra el código en el propio buzón (bandeja de entrada, correo no deseado o enviados), así que rara vez tendrá que escribirlo',
      'Los buzones gratuitos como Gmail, Outlook.com o Yahoo no pueden enviar campañas: así se protegen sus cuentas y las personas a las que escribe',
      'SPF, DKIM y DMARC de su dominio se comprueban una vez al día, con consejos cuando algo es débil',
      'Cada cuenta envía de forma predeterminada hasta 30 correos al día (como máximo 50); las cuentas nuevas empiezan con 10 y suben 5 por semana',
    ],
    link: 'Remitentes y verificación',
    shotTitle: 'New campaign · From',
  },
  leads: {
    eyebrow: 'Leads',
    title: 'Sus leads siguen siendo <span class="grad">suyos, y cifrados</span>',
    lead: 'Importe leads desde un archivo CSV o péguelos, asigne las columnas e indique dónde los encontró. Se guardan en sus computadoras, cifrados.',
    bullets: [
      'Campos para nombre, empresa, cargo, ciudad, país, etiquetas y sus propios campos personalizados, que se usan en el correo',
      '<b>Found via</b> (encontrado en) registra dónde encontró a cada lead; figura en el pie de cada correo',
      'Una lista <b>Do not contact</b> (no contactar) que nada puede anular: las bajas, las solicitudes de eliminación y los rebotes definitivos se añaden solos',
      'Las normas por país excluyen a los leads que necesitan consentimiento previo, las direcciones personales cuando la ley lo exige y a cualquiera que haya recibido un correo en los últimos 90 días',
      'Filtre por interacción: respondió, hizo clic, sin respuesta, rebotado o dado de baja',
    ],
    link: 'Importar y gestionar leads',
    shotTitle: 'Outreach · Leads',
  },
  email: {
    eyebrow: 'El paso Email',
    title: 'Escríbalo <span class="grad">como en una aplicación de correo</span>',
    lead: 'El paso Email de una campaña nueva es una sola tarjeta de redacción. Lo que escriba es el correo que recibe cada lead, con sus propios datos completados.',
    items: [
      ['mail', 'From y To', 'From es una lista con búsqueda de sus remitentes; To muestra quién lo recibe, con Change para volver a los leads.'],
      ['file', 'Una barra de herramientas conocida', 'Bold, Italic, Link, List, Insert field para los datos del lead, y Templates con un correo de partida.'],
      ['eye', 'Véalo como un lead', 'Cambie de la redacción a la vista como un lead y elija uno para ver exactamente lo que recibe.'],
      ['zap', 'Partes por completar', 'Las partes [entre corchetes] del correo de partida aparecen resaltadas hasta que las sustituya por sus propias palabras.'],
      ['lock', 'Firma y pie', 'Su firma bajo el mensaje y un pie fijo con su empresa, su dirección, una línea de privacidad y el enlace para darse de baja.'],
      ['check', 'Before you start', 'Una lista de comprobación junto a la tarjeta: qué está bien, qué hay que corregir y Show me para ir directamente. Después, Send me a test.'],
    ] as [string, string, string][],
    shotTitle: 'New campaign · Email',
  },
  start: {
    eyebrow: 'El paso Start',
    title: 'Vea exactamente <span class="grad">cuándo salen los primeros correos</span>',
    lead: 'Antes de enviar nada, el paso Start resume la campaña y muestra cuándo salen los primeros correos, en la hora local de cada lead.',
    bullets: [
      '<b>Ready to start</b> (listo para empezar): a quién, desde qué cuenta, el correo, el seguimiento de enlaces y el ritmo, cada uno con un enlace <b>Change</b> (cambiar)',
      '<b>When</b> (cuándo): <b>Start now</b> (empezar ahora) o <b>Schedule…</b> (programar) una fecha y hora, con una línea de tiempo de los primeros correos en la hora local de cada lead',
      'Una breve confirmación de que son contactos profesionales a los que puede escribir legalmente; <b>What this means</b> (qué significa) lo explica',
      '<b>Sends from this computer while PassKeel is open</b> (envía desde esta computadora mientras PassKeel está abierto): si se cierra, el envío se pausa y se reanuda más tarde',
      'Mientras haya algo por corregir, <b>Start campaign</b> (iniciar campaña) no está disponible y el motivo aparece en rojo a su lado, con un enlace a la solución',
    ],
    link: 'Crear una campaña',
    shotTitle: 'New campaign · Start',
  },
  replies: {
    eyebrow: 'Respuestas',
    title: 'Las respuestas vuelven <span class="grad-cyan">a la campaña</span>',
    lead: 'Cada respuesta es una conversación que puede leer y contestar en Outreach, desde la misma cuenta y en el mismo hilo, como una respuesta en Mails.',
    items: [
      'Un lead que responde sale de la campaña de inmediato, sea cual sea la respuesta',
      'Las respuestas como «unsubscribe» o «remove me» añaden la dirección a Do not contact',
      'Etiquete las respuestas como Interested, Meeting booked, Not now o Wrong person',
      'Filtre por New, Waiting for your answer o All',
      'Cada campaña muestra los contactados, los enviados hoy, las respuestas, las bajas, los rebotes y, si etiqueta los enlaces, las visitas a su sitio web',
      'El centro de notificaciones le avisa cuando una campaña termina o se pone en pausa sola',
    ],
    link: 'Ejecutar una campaña y contestar respuestas',
    shotTitle: 'Outreach · Replies',
  },
  rules: {
    eyebrow: 'Integradas y siempre activas',
    title: 'Las normas que mantienen <span class="grad">la confianza en su dominio</span>',
    cards: [
      ['shield', 'Baja en cada correo', 'Un enlace y un encabezado de baja con un clic, el nombre y la dirección postal de su empresa, y una línea de privacidad que explica por qué lo recibió.'],
      ['clock', 'Constante, no masivo', 'Entre 2 y 7 minutos al azar entre correos, solo en horario laboral, y como máximo 200 al día para todo el espacio de trabajo.'],
      ['zap', 'Se pausa sola', 'Con un 3 % de rebotes o un 5 % de bajas, o cuando el proveedor de correo rechaza un envío o las comprobaciones del dominio empiezan a fallar.'],
      ['eye', 'Sin seguimiento de aperturas', 'Sin imágenes de seguimiento y sin confirmaciones de lectura, nunca. Las respuestas son la medida; etiquetar los enlaces es opcional.'],
    ] as [string, string, string][],
  },
  broadcasts: {
    title: 'También envíos a varios leads',
    text: 'Un mensaje a los leads que elija por reglas o etiquetas, enviado al ritmo de una campaña. Cada persona recibe su propio correo, nunca una lista de direcciones.',
  },
  plans: {
    eyebrow: 'Outreach en Pro y superiores',
    title: 'Los planes se diferencian en <span class="grad">cuántos leads guarda</span>',
    lead: 'Pro, Team y Scale incluyen Outreach con los mismos límites de envío. Free y Solo lo muestran, para que vea lo que hace antes de cambiar de plan.',
    items: [['Pro', '10.000'], ['Team', '50.000'], ['Scale', '200.000']] as [string, string][],
    unit: 'leads guardados',
    link: 'Comparar planes',
  },
  faq: {
    title: 'Preguntas sobre Outreach',
    items: [
      { q: '¿Qué planes incluyen Outreach?', a: 'Pro, Team y Scale. Guardan hasta 10.000, 50.000 y 200.000 leads, y los límites de envío son los mismos en los tres. En Free y Solo, Outreach muestra lo que hace y ofrece «See plans» (ver planes). <a class="link" href="{pricing}">Comparar planes</a>.' },
      { q: '¿Qué direcciones pueden enviar?', a: 'Una cuenta de correo de Mails con su propio dominio, confirmada una sola vez con un código de 6 dígitos. Los buzones gratuitos como Gmail, Outlook.com o Yahoo no pueden enviar campañas. Las cuentas con inicio de sesión de Google podrán enviar cuando Google haya aprobado PassKeel; hasta entonces, añada la cuenta con una contraseña de aplicación.' },
      { q: '¿Se envía desde los servidores de PassKeel?', a: 'No. Los correos de las campañas salen por su propia cuenta de correo, a través de su propia red, desde su computadora mientras PassKeel está abierto. También cuentan para el límite de envío de esa cuenta, y una campaña siempre deja margen para su correo habitual.' },
      { q: '¿Puedo enviar correos de seguimiento?', a: 'Todavía no. Una campaña envía un correo personal a cada lead y se detiene con quien responda. Las respuestas se contestan en Outreach.' },
      { q: '¿A quién puedo escribir?', a: 'A contactos profesionales a los que puede escribir legalmente, en su dirección de trabajo. PassKeel excluye a los leads de países que exigen consentimiento previo, salvo que usted lo haya registrado, las direcciones personales cuando la ley pide consentimiento, a cualquiera que esté en Do not contact y a cualquiera que haya recibido un correo en los últimos 90 días. No se permiten listas de consumidores compradas ni direcciones personales extraídas de la web. Consulte la <a class="link" href="{aup}">política de uso aceptable</a>.' },
      { q: '¿Hacen seguimiento de aperturas?', a: 'No. No hay imágenes de seguimiento ni confirmaciones de lectura. Si activa Tag links, PassKeel añade una referencia corta a cada enlace web, para que vea qué páginas de su sitio visitó un lead desde él.' },
    ],
  },
};

export default outreach;
