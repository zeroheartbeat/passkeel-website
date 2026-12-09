// Support page strings, Spanish (formal "usted"). Same shape as en.ts; see GLOSSARY.md.
// Links in lists are [label, English path]; the view localises the path. App labels stay in English.
import type { SupportStrings } from './en';

const support: SupportStrings = {
  meta: {
    title: 'Soporte',
    description: 'Obtenga ayuda con PassKeel y el navegador Keel: busque en la documentación, envíe un paquete de diagnóstico o contacte con el equipo.',
  },
  hero: {
    eyebrow: 'Recursos y soporte',
    title: '¿En qué podemos <span class="grad">ayudarle?</span>',
    lead: 'Documentación, guías de primeros pasos, notas de la versión y contactos de soporte de PassKeel y del navegador Keel. Leemos todos los mensajes.',
    searchLabel: 'Buscar en la ayuda de PassKeel',
    searchPlaceholder: 'Buscar en la ayuda, p. ej., proxy, sincronización, Selenium',
    searchButton: 'Buscar',
    mailSubject: 'Soporte%20de%20PassKeel',
    quick: { mail: 'Escribir a soporte', start: 'Primeros pasos', downloads: 'Descargas' },
  },
  docs: {
    eyebrow: 'Documentación',
    title: 'Documentación de ayuda',
    lead: 'Elija un producto para empezar con las guías y la referencia.',
    groups: [
      { title: 'PassKeel', links: [['Primeros pasos', '/docs/getting-started'], ['Referencia de la API local', '/docs/local-api'], ['SDK', '/docs/sdks'], ['Automatización', '/docs/automation'], ['Preguntas frecuentes', '/docs/faq'], ['Todas las funciones', '/products']] },
      { title: 'Keel Browser', links: [['Descripción general', '/products/keel-browser'], ['Requisitos del sistema', '/products/keel-browser#requirements'], ['Descargar Keel', '/download#keel'], ['Notas de la versión', '/release-notes#keel']] },
      { title: 'Cuenta y datos', links: [['Gestionar plan', '/account'], ['Seguridad', '/security'], ['Política de privacidad', '/privacy'], ['Telemetría', '/telemetry']] },
      { title: 'Políticas', links: [['Política de soporte', '/support/policy'], ['Uso aceptable', '/aup'], ['Condiciones de uso', '/terms'], ['Política de cookies', '/cookies']] },
    ],
  },
  bundle: {
    eyebrow: 'La ayuda más rápida',
    title: 'Envíe un <span class="grad">paquete de diagnóstico</span>',
    text: 'En PassKeel, abra la página <b class="text-ink">Logs</b> (o <b class="text-ink">Show log</b> de un perfil) y elija <b class="text-ink">Create a support bundle</b>. Es un archivo zip con datos del sistema, registros de PassKeel y del navegador e informes de fallos, sin claves de API, tokens, contraseñas ni credenciales de proxy.',
    attach: 'Adjúntelo a su correo electrónico a {mail}',
    version: '<b class="text-ink">Settings › About › Copy version details</b> copia cinco líneas: aplicación, servicio en segundo plano, navegador, plan y compilación de Windows',
    abuse: 'Las denuncias de abuso se envían a {abuse}',
    button: 'Escribir a soporte',
    shotTitle: 'PassKeel · Logs',
    shotNote: 'Sin secretos',
  },
  fixes: {
    eyebrow: 'Soluciones habituales',
    title: 'Primero, respuestas rápidas',
    lead: 'Los problemas por los que más se pregunta y qué hacer.',
    items: [
      { q: 'Un perfil no se abre', a: 'Lea el cuadro de diálogo: indica la causa y ofrece una solución («Fix it for me», «Edit proxy», «Retry»). En los detalles figuran el código de salida y el registro del navegador.' },
      { q: '«Open on another computer»', a: 'Solicítelo: su propia computadora lo cede de inmediato; la de un compañero, cuando este lo cierra o tras 10 minutos sin actividad.' },
      { q: 'La verificación del proxy falla', a: 'Revise el formato de la dirección y las credenciales en la pantalla Proxies y vuelva a verificar. Algunos proveedores solo admiten direcciones IP autorizadas.' },
      { q: 'Faltan perfiles en una computadora nueva', a: 'Asegúrese de haber iniciado sesión con la misma cuenta; PassKeel busca perfiles nuevos poco después de iniciarse y cada 5 minutos, o bien use «Check for new profiles».' },
      { q: '¿Dónde descargo PassKeel?', a: 'En Microsoft Store: use la insignia «Descargar desde Microsoft Store» de la <a class="link" href="{download}">página de descarga</a> o ejecute <code>{winget}</code>. La Store instala las actualizaciones automáticamente. ¿Lo instaló con el programa de instalación anterior? Vea <a class="link" href="{moving}">cómo pasar a la versión de la Store</a>.' },
    ],
  },
  resources: {
    eyebrow: 'Recursos',
    title: 'Recursos de <span class="grad">aprendizaje y soporte</span>',
    learn: { title: 'Aprender', links: [['Documentación', '/docs'], ['Blog', '/blog'], ['Notas de la versión', '/release-notes'], ['Preguntas frecuentes', '/docs/faq']] },
    essentials: { title: 'Soporte esencial', links: [['Contáctenos', '/contact'], ['Política de soporte', '/support/policy'], ['Seguridad', '/security'], ['Gestionar plan', '/account']] },
    downloads: { title: 'Descargas', links: [['PassKeel para Windows', '/download'], ['Keel Browser', '/download#keel'], ['Requisitos del sistema', '/download#requirements'], ['Todas las compilaciones', '/release-notes']] },
  },
};

export default support;
