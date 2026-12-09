import type { AccountStrings } from './en';

// App labels (Account, Forgot password?, delete account) stay as the app shows them.
const account: AccountStrings = {
  meta: {
    title: 'Gestione su plan',
    description: 'Compre un plan de PassKeel con el correo electrónico de su cuenta de PassKeel; el plan queda vinculado a ese correo. Cámbielo o cancélelo en el portal de clientes de Polar.',
  },
  hero: {
    eyebrow: 'Cuenta',
    title: 'Gestione su <span class="grad">plan de PassKeel</span>',
    lead: 'Su plan queda vinculado al correo electrónico con el que paga. Las cuentas se crean en la aplicación PassKeel; las suscripciones se gestionan en el portal de clientes de Polar.',
    crumb: 'Gestionar plan',
  },
  billing: {
    title: 'Gestione su plan',
    steps: [
      '<b class="text-ink">Compre en la <a href="{pricing}" class="link">página de precios</a></b> con el correo electrónico de su cuenta de PassKeel. El correo se indica en el pago de Polar; aquí no hay que iniciar sesión.',
      '<b class="text-ink">El plan queda vinculado al correo electrónico.</b> Si existe una cuenta con ese correo, pasa al nuevo plan en unos segundos y la aplicación lo recibe en su siguiente comprobación.',
      '<b class="text-ink">¿Un correo electrónico nuevo?</b> Obtenga PassKeel en Microsoft Store y cree su cuenta en la aplicación con ese mismo correo; el plan se aplica en cuanto confirme la dirección.',
    ],
    portalButton: 'Gestionar suscripción',
    download: 'Descargar PassKeel',
    note: 'Para cambiar o cancelar una suscripción, escriba a <a href="mailto:support@passkeel.com" class="link">support@passkeel.com</a> desde el correo electrónico con el que pagó.',
    noteWithPortal: 'Gestionar suscripción abre el portal de clientes de Polar: inicie sesión allí con el correo electrónico con el que pagó (con un código de un solo uso) y después cambie o cancele su plan y consulte sus facturas.',
  },
  cards: [
    { title: 'Cambiar o cancelar un plan', text: 'En el portal de clientes de Polar: inicie sesión allí con el correo electrónico con el que pagó (recibirá un código de un solo uso). Si cancela, conserva su plan hasta el final del periodo pagado y después pasa al plan Free. No se elimina nada.' },
    { title: 'Recibos y facturas', text: 'Polar, nuestro proveedor de pagos y vendedor registrado (merchant of record), le envía los recibos por correo electrónico. Las facturas también están en el portal de clientes.' },
    { title: '¿Compró dos veces o con el correo equivocado?', text: 'Escriba a <a href="mailto:support@passkeel.com" class="link">support@passkeel.com</a>. Reembolsamos las compras duplicadas y podemos trasladar un plan a la cuenta correcta.' },
    { title: 'Su cuenta está en la aplicación', text: 'Abra <b>Account</b> desde el menú (o Ctrl+9): correo electrónico y verificación, plan y uso, sus computadoras, sesiones iniciadas, inicio de sesión en dos pasos y eliminación de la cuenta.' },
    { title: '¿Olvidó su contraseña?', text: 'Elija <b>Forgot password?</b> en la pantalla de inicio de sesión de la aplicación. Le enviamos por correo electrónico un enlace de un solo uso; sus perfiles sincronizados siguen siendo utilizables después del restablecimiento.' },
    { title: 'Eliminar su cuenta', text: 'En la aplicación: Account &gt; delete account. Hay un plazo de gracia de 7 días; después, sus datos se borran y los perfiles sincronizados pasan a ser ilegibles. Antes, cancele cualquier suscripción de pago en el portal de clientes.' },
  ],
};

export default account;
