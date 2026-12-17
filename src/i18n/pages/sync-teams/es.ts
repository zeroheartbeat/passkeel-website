// Sync & teams product page strings, Spanish (formal "usted"). Same shape as en.ts; see GLOSSARY.md.
// Role names (Owner, Admin, Manager, Member), app labels in `tag` and screenshot titles stay English as in the app.
import type { SyncTeamsStrings } from './en';

const syncTeams: SyncTeamsStrings = {
  meta: {
    title: 'Sincronización y equipos',
    description: 'Sincronización cifrada en la nube entre sus computadoras, traspaso automático, espacios de trabajo de equipo con roles y permisos por perfil, uso compartido con otras cuentas y transferencias.',
  },
  hero: {
    area: 'Sincronización y equipos',
    title: 'Sus perfiles en cada computadora,<br class="hidden sm:block" /> <span class="grad">y con su equipo</span>',
    lead: 'Los perfiles se sincronizan cifrados entre sus computadoras mientras tenga la sesión iniciada. Los equipos disponen de espacios de trabajo, roles, permisos por perfil y un registro de auditoría.',
    checks: ['Cifrado antes de la subida', 'Traspaso automático', 'Roles y permisos', 'Compartir sin contraseñas'],
    tabs: [
      { label: 'Sincronización', title: 'Estado de la sincronización', desc: 'Los perfiles se suben tras un cierre limpio y se descargan antes de abrirse.', tag: 'Sync' },
      { label: 'Versiones', title: 'Versiones de los perfiles', desc: 'Los planes de pago guardan las últimas 5 versiones de cada perfil.', tag: 'Profile › Versions' },
      { label: 'Equipo', title: 'Miembros y roles del equipo', desc: 'Owner, Admin, Manager y Member, con puestos según el plan.', tag: 'Team' },
      { label: 'Uso compartido', title: 'Compartir un perfil', desc: 'Dé acceso a un perfil, no a sus contraseñas.', tag: 'Profile › Share' },
    ],
    stats: ['Cifrado <b class="text-ink">AES-GCM</b>', '<b class="text-ink">5</b> versiones guardadas', '<b class="text-ink">10</b> miembros con Team', '<b class="text-ink">1</b> computadora a la vez'],
    compare: 'Comparar planes',
  },
  sync: {
    eyebrow: 'Sincronización cifrada',
    title: 'Inicie sesión en otra computadora <span class="grad">y allí estarán sus perfiles</span>',
    lead: 'Cada perfil se sincroniza de forma predeterminada mientras tenga la sesión iniciada, después de que el navegador confirme un cierre limpio, y se descarga antes de abrirse en otro lugar. Los perfiles nuevos de sus otras computadoras aparecen solos.',
    bullets: [
      'Cifrado en su computadora (AES-GCM) antes de la subida; el servidor guarda texto cifrado y nunca recibe su contraseña',
      'Solo se sincronizan los archivos que necesita un perfil, por fragmentos, enviando únicamente lo que ha cambiado',
      'Un tamaño máximo por perfil (200 MB en Solo, 500 MB en Pro y superiores) y un aviso que indica los sitios que más ocupan',
      'Los planes de pago guardan las últimas 5 versiones de cada perfil, para restaurar cualquiera de ellas',
      'Marque un perfil como «Solo en esta computadora» y nunca se subirá',
    ],
    shotTitle: 'Versiones de los perfiles',
    callout: ['Solo texto cifrado', 'en el servidor'],
  },
  handover: {
    eyebrow: 'Traspaso automático',
    title: 'Un perfil, abierto <span class="grad">en un solo lugar a la vez</span>',
    lead: 'Al abrir un perfil se toma un bloqueo, para que dos computadoras nunca escriban en él a la vez. Si está abierto en otro sitio, PassKeel le dice dónde y desde cuándo, y lo solicita.',
    bullets: [
      '<b>Sus propias computadoras:</b> la otra computadora guarda el perfil, lo sube y lo cierra de inmediato; después se abre aquí con sus pestañas y sus sesiones iniciadas',
      '<b>La computadora de un compañero:</b> se le pide que lo ceda; de forma predeterminada, se cede solo tras 10 minutos sin actividad',
      '<b>Una computadora que ya no responde:</b> tras 10 minutos sin respuesta, un administrador puede liberar su bloqueo, con un aviso de que se perderán los cambios no sincronizados',
    ],
    shotTitle: 'Open on this computer',
  },
  conflicts: {
    eyebrow: 'Seguro de forma predeterminada',
    title: 'Cuando dos copias difieren, <span class="grad">usted decide</span>',
    lead: 'Si un perfil cambió en dos lugares, PassKeel nunca sobrescribe uno con otro sin avisar. Muestra ambas copias y le deja elegir, y una copia vacía nunca sustituye a los datos de la nube.',
    bullets: [
      'Las dos copias aparecen con dónde y cuándo cambiaron',
      'Quédese con cualquiera; la otra se guarda como versión en conflicto en todos los planes',
      'La importación y exportación de cookies en un perfil cerrado esperan a que termine su sincronización',
    ],
    shotTitle: 'Sync conflict',
  },
  teams: {
    eyebrow: 'Equipos',
    title: 'Espacios de trabajo con <span class="grad">roles y puestos</span>',
    lead: 'Cree un equipo, invite a personas por correo electrónico y dé a cada una exactamente el acceso que necesita. Los miembros vienen con su plan (Pro: 3, Team: 10, Scale: 30), y Team y Scale pueden añadir más.',
    bullets: [
      'Permisos por grupo y por perfil: ver, abrir, editar ajustes, editar el proxy, exportar cookies, eliminar, compartir',
      'Las acciones sensibles tienen permisos propios: exportar cookies, ver contraseñas de proxy',
      'Registro de auditoría de inicios de sesión, aperturas y cierres (quién, cuándo, desde qué computadora), cambios de ajustes, exportaciones y cambios de permisos',
      'Al quitar a un miembro, su acceso termina al instante, se cierran los perfiles que tenga abiertos y se renuevan las claves que podía usar',
    ],
    shotTitle: 'Profile editor · Access',
  },
  roles: {
    title: 'Los roles <span class="grad">de un vistazo</span>',
    items: [
      ['Owner', 'Todo, incluida la facturación, el traspaso del equipo y el nombramiento de administradores.'],
      ['Admin', 'Todos los perfiles; invita a personas; cambia el rol de managers y members, y los quita.'],
      ['Manager', 'Trabaja con los grupos y perfiles que se le asignan; ve el registro de auditoría.'],
      ['Member', 'Abre y edita lo que se le asigna, dentro de sus permisos.'],
    ],
  },
  share: {
    eyebrow: 'Compartir y transferir',
    title: 'Comparta o transfiera, <span class="grad">sin contraseñas</span>',
    lead: 'Entregue a alguien un perfil con su sesión guardada: lo abre y ya ha iniciado sesión, sin ver nunca la contraseña.',
    share: { file: 'Share profile', eyebrow: 'Compartir', title: 'Acceso revocable', text: 'Comparta un perfil con un compañero de equipo o con cualquier otra cuenta de PassKeel ajena a su espacio de trabajo. El uso compartido se puede revocar en cualquier momento; cuando termina el acceso, se elimina su copia.' },
    transfer: { file: 'Transfer profile', eyebrow: 'Transferir', title: 'Cédalo para siempre', text: 'Ceda un perfil a otra cuenta, con cualquier plan con sincronización. El destinatario lo acepta y la clave del perfil queda sellada para su cuenta. Share y Transfer están en la propia lista de perfiles.' },
  },
  plain: {
    title: 'Dicho con claridad: quién puede leer los datos sincronizados',
    text: 'Los datos y las claves de los perfiles se cifran en su computadora y el servidor solo guarda texto cifrado. Para que una contraseña olvidada pueda restablecerse por correo electrónico sin perder sus perfiles, el servicio guarda además una copia de recuperación sellada de la clave de su cuenta, bajo una clave que se conserva aparte de la base de datos y de sus copias de seguridad y que solo se usa para los restablecimientos. Eso significa que PassKeel podría técnicamente descifrar los perfiles sincronizados; se lo decimos desde el principio. Los perfiles guardados «Solo en esta computadora» nunca nos llegan. <a href="{security}" class="link">Detalles de seguridad</a>.',
  },
};

export default syncTeams;
