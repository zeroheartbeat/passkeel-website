// Security page strings, Spanish (formal "usted"). Same shape as en.ts; see GLOSSARY.md.
import type { SecurityStrings } from './en';

const security: SecurityStrings = {
  meta: {
    title: 'Seguridad',
    description: 'Cómo protege PassKeel sus perfiles, claves y cuenta: cifrado antes de la subida, secretos bajo la protección de datos de Windows, perfiles bloqueados con PIN y cómo informar de una vulnerabilidad.',
  },
  hero: {
    eyebrow: 'Seguridad',
    title: 'Cómo se <span class="grad">protegen sus datos</span>',
    lead: 'PassKeel guarda sesiones iniciadas, y eso lo convierte en un objetivo atractivo. Esto es lo que hacemos al respecto, dicho con claridad, incluida la concesión que decidimos hacer.',
    crumb: 'Seguridad',
  },
  statements: [
    ['Cifrado antes de la subida', 'Los datos y las claves de los perfiles se cifran en su computadora (AES-GCM) antes de sincronizarse. Nuestros servidores guardan texto cifrado; alguien que solo tuviera una copia de nuestra base de datos no podría leer sus perfiles.'],
    ['Su contraseña nunca se envía', 'Su contraseña genera sus claves en su computadora (Argon2id). El servidor solo recibe un hash de una clave de inicio de sesión derivada de ella.'],
    ['Restablecimiento por correo, dicho con claridad', 'Para que pueda restablecer una contraseña olvidada sin perder sus perfiles, el servicio guarda una copia de recuperación sellada de la clave de su cuenta, bajo una clave que se conserva aparte de la base de datos y de sus copias de seguridad y que solo se usa para los restablecimientos. Cada restablecimiento queda registrado y se le notifica por correo electrónico. Esto significa que PassKeel podría técnicamente descifrar los perfiles sincronizados.'],
    ['Secretos protegidos por Windows', 'Las claves de almacenamiento, las contraseñas de proxy, las claves de API y los tokens de su computadora están cifrados y protegidos por la protección de datos de Windows.'],
    ['Perfiles bloqueados con PIN', 'Bloquee un perfil con el PIN de 6 dígitos de su cuenta, que se pide cada vez que se abre. Oculte perfiles hasta que se introduzca el PIN.'],
    ['Registros de actividad y de auditoría', 'Cada cambio, apertura, exportación e importación en su computadora queda registrado. Los equipos disponen de un registro de auditoría de inicios de sesión, aperturas y cierres, exportaciones y cambios de permisos.'],
  ],
  appTitle: 'En la aplicación',
  app: [
    'La API local solo escucha en 127.0.0.1, exige una clave de API y rechaza las solicitudes de páginas web que no la tengan',
    'El motor del navegador no abre ningún puerto de depuración; la automatización solo se conecta a través del puente de PassKeel, protegido con token',
    'Las contraseñas de proxy y las claves de almacenamiento llegan al navegador solo por una canalización privada, nunca por un archivo ni por la línea de comandos',
    'Las actualizaciones están firmadas y se verifican antes de instalarse, con reversión automática si una actualización falla',
    'Al quitar a un miembro del equipo se renuevan las claves de los perfiles a los que tenía acceso',
    'Inicio de sesión en dos pasos con una aplicación de autenticación (TOTP)',
  ],
  serversTitle: 'En nuestros servidores',
  servers: [
    'Servidores en la Unión Europea (Fráncfort, Alemania)',
    'Cifrado en tránsito y en reposo; copias de seguridad cifradas conservadas hasta 30 días',
    'No se envía al servidor ningún dato de perfil sin cifrar',
    'Los perfiles configurados como «Solo en esta computadora» nunca nos llegan',
    'Por seguridad, para prevenir abusos y atender solicitudes legales, registramos qué computadora y qué dirección de red usa una cuenta, tal como se describe en la política de privacidad; nunca su navegación ni el contenido de sus perfiles',
  ],
  privacyLink: 'Leer la política de privacidad',
  report: {
    title: 'Informe de una <span class="grad">vulnerabilidad</span>',
    text: 'Si cree haber encontrado un problema de seguridad en PassKeel, en el motor Keel o en nuestros servidores, escriba a {mail} con «Security report» en el asunto. Incluya los pasos para reproducirlo y la versión que probó (Settings &gt; About &gt; Copy version details).',
    rules: [
      'Denos un plazo razonable para corregir el problema antes de hacerlo público.',
      'No acceda a datos de otras personas, no degrade el servicio ni haga pruebas con cuentas que no sean suyas.',
      'Acusaremos recibo de su informe y le mantendremos al tanto.',
    ],
    note: 'Tenemos prevista una revisión de seguridad independiente antes de la disponibilidad general. No mostramos certificaciones que no tenemos.',
  },
};

export default security;
