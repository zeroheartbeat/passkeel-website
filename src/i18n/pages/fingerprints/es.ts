// Fingerprints product page strings, Spanish (formal "usted"). Same shape as en.ts; see GLOSSARY.md.
// App labels in `tag` and screenshot titles stay in English, as on screen.
import type { FingerprintsStrings } from './en';

const fingerprints: FingerprintsStrings = {
  meta: {
    title: 'Huellas digitales',
    description: 'PassKeel genera un dispositivo corriente y coherente por perfil y lo aplica dentro del motor del navegador, estable en cada inicio y en cada computadora.',
  },
  hero: {
    area: 'Huellas digitales',
    title: 'Cada perfil es un <br class="hidden sm:block" /><span class="grad">dispositivo corriente y coherente</span>',
    lead: 'Los sitios web comparan decenas de valores del navegador entre sí y con su dirección IP. PassKeel los genera como un conjunto coherente y los mantiene estables, de modo que un perfil se ve igual hoy, mañana y en su otra computadora.',
    checks: ['Aplicada dentro del motor', 'Semilla estable por perfil', 'Acorde con el proxy', 'Igual en cada computadora'],
    tabs: [
      { label: 'Huella digital', title: 'Ajustes generados', desc: 'El dispositivo que presenta un perfil, generado a partir de reglas de dispositivos reales.', tag: 'Profile editor › Fingerprint' },
      { label: 'General', title: 'Lo básico del perfil', desc: 'Nombre, grupo, etiquetas, notas y páginas de inicio.', tag: 'Profile editor › General' },
      { label: 'Proxy y ubicación', title: 'Proxy y ubicación', desc: 'La zona horaria, los idiomas y la ubicación siguen al proxy.', tag: 'Profile editor › Proxy' },
      { label: 'Avanzado', title: 'Ajustes en JSON', desc: 'El documento completo de ajustes, comprobado mientras escribe.', tag: 'Profile editor › Advanced' },
    ],
    stats: ['<b class="text-ink">10</b> superficies controladas', '<b class="text-ink">1</b> semilla por perfil', 'Aviso de ubicación a <b class="text-ink">50 km</b>', 'Identidad de <b class="text-ink">Chrome</b> o <b class="text-ink">Edge</b>'],
    start: 'Primeros pasos',
  },
  rules: {
    eyebrow: 'Por qué resiste',
    title: 'Tres reglas que <span class="grad">cumple cada perfil</span>',
    lead: 'Las contradicciones delatan a los perfiles. PassKeel las evita por diseño y le avisa de las que no puede ocultar.',
    cards: [
      ['Generada, no aleatoria', 'Los valores proceden de reglas versionadas de dispositivos reales: fuentes que trae el sistema, cadenas de GPU que existen para él, tamaños de pantalla habituales.'],
      ['Acorde con el proxy', 'La zona horaria, los idiomas y la geolocalización proceden de la ubicación de salida del proxy, con un aviso antes de guardar una discrepancia.'],
      ['Igual en cada computadora', 'Un perfil conserva su identidad, incluida su GPU, cuando se sincroniza con otra computadora o lo abre un compañero de equipo.'],
    ],
  },
  generated: {
    eyebrow: 'Generada, no aleatoria',
    title: 'Combinaciones que existen <span class="grad">en dispositivos reales</span>',
    lead: 'Al crear un perfil, PassKeel genera un conjunto completo de ajustes a partir de reglas versionadas de dispositivos reales y lo mantiene estable con una semilla propia.',
    bullets: [
      'Una semilla por perfil mantiene estables todos los valores derivados de un inicio a otro',
      'La versión del navegador en el user agent y los Client Hints coincide siempre con la versión del motor, porque las huellas de red del motor solo son auténticas para esa versión',
      'Cada valor puede <b>generarse</b>, tomarse de <b>esta computadora</b> o definirse <b>a mano</b>',
      'Los valores manuales contradictorios se señalan antes de guardar y el motor los rechaza',
    ],
    shotTitle: 'Fingerprint',
    callout: ['Con semilla', 'estable en cada inicio'],
  },
  coverage: {
    eyebrow: 'Cobertura',
    title: 'Lo que <span class="grad">controla</span> un perfil',
    lead: 'Se aplica dentro del motor Keel antes de que cargue la primera página, en cada marco, ventana emergente y worker.',
    surfaces: [
      ['User agent y Client Hints', 'Siempre iguales a la versión del navegador en la que se ejecuta el perfil; identidad de Google Chrome o Microsoft Edge'],
      ['Plataforma y dispositivo', 'Identidad de dispositivo Windows o macOS; valores de navigator que concuerdan con el user agent'],
      ['Pantalla', 'Tamaño, área disponible y factor de escala de Windows, ajustados al monitor real para que las ventanas maximizadas lo llenen'],
      ['Hardware', 'Núcleos de CPU y memoria del dispositivo con los valores que indican los dispositivos reales'],
      ['GPU', 'Fabricante y renderizador de WebGL y WebGPU, de una lista seleccionada de dispositivos reales'],
      ['Lecturas de canvas y WebGL', 'Con ruido o reales, definidas a la vez, derivadas de la semilla del perfil'],
      ['Fuentes', 'Listas de fuentes de Windows que incluye el sistema declarado y que están instaladas aquí'],
      ['Voces y dispositivos multimedia', 'Listas de voces de síntesis, cámaras y micrófonos por perfil'],
      ['Zona horaria, idiomas, geolocalización', 'Derivados de la ubicación de salida del proxy, o definidos a mano'],
      ['WebRTC y DNS', 'Nada de UDP sin proxy cuando hay un proxy definido; DNS sobre HTTPS opcional por perfil, a través del proxy'],
    ],
  },
  location: {
    eyebrow: 'Acorde con el proxy',
    title: 'Valores de ubicación que <span class="grad">concuerdan con su IP</span>',
    lead: 'La zona horaria, los idiomas y la geolocalización siguen de forma predeterminada la ubicación de salida del proxy. Si cambia uno de modo que ya no encaje, PassKeel se lo indica antes de guardar.',
    bullets: [
      'Avisa cuando la geolocalización está a más de 50 km de la salida del proxy (umbral configurable)',
      'Avisa cuando la zona horaria no encaja con el país o la región del proxy, o ningún idioma es habitual allí',
      'De forma opcional, se ajusta a la IP de salida vista desde dentro del perfil en ejecución, para extensiones de VPN o de proxy',
      'Puede mantener una discrepancia a propósito, para hacer pruebas; la decisión queda registrada en el perfil',
    ],
    link: 'Sobre los proxies',
    shotTitle: 'Profile editor · Proxy',
  },
  anyHardware: {
    eyebrow: 'Cualquier computadora',
    title: 'Un perfil conserva su identidad <span class="grad">en cada computadora</span>',
    lead: 'Sincronice un perfil con otra de sus computadoras o páselo a un compañero de equipo, y allí presentará los mismos valores, incluida su propia identidad de GPU, aunque esa computadora tenga otra tarjeta gráfica.',
    bullets: [
      'Los perfiles nuevos declaran el fabricante de GPU de esta computadora; un perfil creado en otra conserva el que tenía al crearse',
      'Cuando un perfil se abre con otra GPU, PassKeel lo indica: los dibujos (lecturas de canvas, WebGL y WebGPU) proceden de la GPU de esta computadora y difieren de los anteriores',
      'En computadoras con dos GPU, el navegador se fija en una para que cada inicio se renderice igual',
      'Los perfiles están ligados a una familia de sistema operativo, salvo que decida abrir un perfil de macOS en Windows',
    ],
    link: 'Dentro de Keel Engine',
    shotTitle: 'Profile editor · Advanced',
  },
  honest: {
    quote: '«Ningún navegador puede prometer que los sitios nunca detectarán ni bloquearán un perfil, y PassKeel no lo hace».',
    text: 'Lo que sí hace es evitar las contradicciones que delatan a los perfiles y avisarle de las que no puede ocultar. Con cada versión del motor, el equipo de Keel mantiene una lista de las diferencias conocidas con Google Chrome y de cómo podría notarlas un sitio.',
  },
};

export default fingerprints;
