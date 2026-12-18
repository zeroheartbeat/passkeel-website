// Download page strings, Spanish (formal "usted"). Same shape as en.ts; see GLOSSARY.md.
import type { DownloadStrings } from './en';

const download: DownloadStrings = {
  meta: {
    title: 'Descarga',
    description: 'Obtenga PassKeel para Windows 10 y 11 (64 bits) en Microsoft Store o con winget, y Keel Browser {keel} de la misma forma.',
  },
  hero: {
    eyebrow: 'Descargas',
    title: 'Descargue <span class="grad">PassKeel y Keel</span>',
    lead: 'Dos productos para Windows de Vanguard Systems Group LLC: PassKeel, el espacio de trabajo para perfiles de navegador, correo y prospección, y Keel, el navegador basado en Chromium sobre el que funciona. Ambos son gratis y ambos se obtienen en Microsoft Store, que los instala y los mantiene actualizados.',
    crumb: 'Descarga',
  },
  passkeel: {
    chip: 'Perfiles, correo, prospección',
    blurb: 'Perfiles de navegador separados, el correo de todos sus negocios y la prospección por correo en frío, en una sola aplicación con sincronización cifrada de extremo a extremo. Una sola instalación desde Microsoft Store le da la aplicación, Mails, Outreach, su servicio en segundo plano y el motor Keel.',
    facts: ['Gratis hasta 5 perfiles de navegador y 2 cuentas de correo, con proxies, extensiones y Mails; la cuenta se crea en la aplicación', 'Desde Microsoft Store: firmado por Microsoft, las actualizaciones llegan solas', 'Incluye su propia copia del motor Keel'],
  },
  keel: {
    chip: 'Navegador',
    blurb: 'Nuestro navegador basado en Chromium 160, por sí solo: Memory Saver activado de forma predeterminada; Gemini, Lens, Shopping y Topics desactivados.',
    facts: ['Gratis, sin necesidad de cuenta', 'Desde Microsoft Store: firmado por Microsoft, las actualizaciones llegan solas', 'No cambia el navegador predeterminado ni instala servicios o tareas programadas'],
  },
  card: {
    title: '{app} para Windows',
    version: 'Versión {version} en Microsoft Store · Windows 10 y 11, 64 bits',
    releaseNotes: 'Notas de la versión',
    inStore: 'En la Store:',
  },
  notSure: '¿No sabe cuál necesita? PassKeel ya incluye Keel; instale el navegador Keel solo si quiere usarlo como navegador de todos los días.',
  install: {
    eyebrow: 'Instalación',
    title: 'De la descarga al <span class="grad">primer perfil</span>',
    steps: [
      ['Obténgalo en Microsoft Store', 'Elija «Descargar desde Microsoft Store» arriba y luego «Obtener» (o «Instalar») en la Store, o ejecute el comando winget. Se instala para su usuario de Windows y la Store lo mantiene actualizado.'],
      ['Cree una cuenta gratuita', 'Regístrese en la aplicación y acepte la política de uso. ¿Ya compró un plan? Use el correo electrónico con el que pagó; el plan se aplica en cuanto lo confirme.'],
      ['Cree su primer perfil', 'Añada un proxy, cree un perfil y ábralo. La guía de primeros pasos le acompaña en el proceso.'],
    ],
    moving: '¿Instaló PassKeel o Keel con un programa de instalación anterior? Vea cómo pasar a la versión de Microsoft Store de <a href="{pkMove}" class="link">PassKeel</a> o de <a href="{keelMove}" class="link">Keel Browser</a>.',
    guide: 'Guía de primeros pasos',
    shotTitle: 'PassKeel · New browser profile',
  },
  req: {
    eyebrow: 'Requisitos del sistema',
    title: 'Qué necesita',
    caption: 'Requisitos del sistema de PassKeel y Keel Browser',
    requirement: 'Requisito',
    rows: [
      ['Sistema operativo', 'Windows 10 (versión 2004 o posterior) o Windows 11, 64 bits (x64)', 'Windows 10 (versión 2004 o posterior) o Windows 11, 64 bits (x64)'],
      ['Instalación desde', 'Microsoft Store o winget', 'Microsoft Store o winget'],
      ['Memoria', 'Calcule unos 600 MB por perfil abierto; con 16 GB puede tener muchos abiertos', 'Como Chrome; Memory Saver pone en reposo las pestañas inactivas'],
      ['Disco', 'Alrededor de 1 GB para la aplicación y el motor, más sus perfiles', 'El tamaño de descarga que indica Microsoft Store; algo más una vez instalado'],
      ['Red', 'Internet para iniciar sesión, comprobar la licencia y sincronizar', 'Internet para navegar'],
      ['Gráficos', 'Se recomienda un controlador gráfico; las máquinas virtuales y los escritorios remotos funcionan con renderizado por software', 'Se recomienda un controlador gráfico'],
      ['Cuenta', 'Cuenta gratuita de PassKeel, creada en la aplicación', 'Ninguna'],
    ],
    planned: 'Hay versiones para macOS y Linux previstas, todavía sin fecha. <a href="{contact}" class="link">Díganos</a> si las necesita.',
  },
};

export default download;
