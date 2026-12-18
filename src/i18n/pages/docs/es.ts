import type { DocsHomeStrings } from './en';

const docsHome: DocsHomeStrings = {
  meta: {
    title: 'Documentación',
    description: 'Documentación de PassKeel: instalación, perfiles y huellas digitales, proxies, sincronización en la nube, equipos, automatización, la API local, solución de problemas y preguntas frecuentes.',
  },
  hero: {
    eyebrow: 'Docs',
    title: '<span class="grad">Documentación</span> de PassKeel',
    lead: 'Instale PassKeel, configure perfiles y proxies, sincronícelos y compártalos, y automatícelos desde sus propios scripts.',
    crumb: 'Docs',
  },
  search: { label: 'Buscar en la documentación', placeholder: 'Buscar en la documentación…', button: 'Buscar' },
  start: {
    eyebrow: 'Empiece aquí',
    title: 'Su primer perfil <span class="grad">en diez minutos</span>',
    shotTitle: 'Nuevo perfil de navegador',
  },
  guides: {
    eyebrow: 'Guías',
    title: 'Todo lo que hace PassKeel, <span class="grad">paso a paso</span>',
  },
  dev: {
    eyebrow: 'Para desarrolladores',
    title: 'Automatice con <span class="grad">la API local</span>',
    text: 'Cree una clave de API en la aplicación y después use el SDK de Python o de Node.js, o conecte Puppeteer, Playwright o Selenium a cualquier perfil. Todos los endpoints figuran en la referencia.',
    shotTitle: 'Ajustes · API',
    guide: 'Guía de la API local',
    reference: 'Referencia de endpoints',
    sdks: 'SDK',
  },
  help: {
    troubleshooting: { title: 'Solución de problemas', text: 'Los mensajes que muestra PassKeel, qué significan y cómo resolverlos.' },
    faq: { title: 'Preguntas frecuentes', text: 'Respuestas breves sobre sincronización, huellas digitales, proxies, planes y plataformas.' },
    releaseNotes: { title: 'Notas de la versión', text: 'Qué cambió en cada compilación de PassKeel y Keel.' },
  },
};

export default docsHome;
