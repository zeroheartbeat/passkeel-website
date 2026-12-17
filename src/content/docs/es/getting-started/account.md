---
title: 'Crear su cuenta e iniciar sesión'
nav: 'Cuenta e inicio de sesión'
slug: getting-started/account
description: 'Cree su cuenta de PassKeel, confirme su dirección de correo, inicie sesión, active el inicio de sesión en dos pasos y restablezca una contraseña olvidada.'
keywords: 'sign up register create account login sign in verification e-mail confirm link two-step 2fa totp authenticator forgot password reset registrarse crear cuenta iniciar sesión verificación correo confirmar enlace dos pasos autenticador olvidé contraseña restablecer'
---

Todas las personas que usan PassKeel tienen una cuenta de PassKeel, también en el plan Free. La cuenta guarda su plan y, en los planes con sincronización, le permite sincronizar perfiles entre computadoras y compartirlos con un equipo. Se crea dentro de la app; en el sitio web no hay inicio de sesión ni registro.

<div class="pk-note pk-info">

¿Compró un plan en [Precios](/pricing) antes de tener una cuenta? Cree la cuenta en la app con la **misma dirección de correo** que introdujo en el proceso de pago. El plan se aplica en cuanto confirme esa dirección. Consulte [Comprar un plan](/docs/account/plans#buy-a-plan).

</div>

## Crear una cuenta en la app <span id="create-an-account-in-the-app"></span>

1. Inicie PassKeel. Se abre en la página de inicio de sesión.
2. En «New to PassKeel?» (¿es nuevo en PassKeel?), elija **Create a free account** (crear una cuenta gratuita). La página se titula **Create your PassKeel account** (cree su cuenta de PassKeel). El plan Free no requiere tarjeta.
3. Introduzca su dirección de **E-mail** (correo electrónico) y una **Password** (contraseña).
4. Lea la política de uso (**Read**, leer, la muestra en el mismo lugar) y marque **I agree to the Usage policy** (acepto la política de uso).
5. Opcional: en **More options** (más opciones), cambie el **Computer name** (nombre de la computadora) que verán sus otras computadoras y sus compañeros de equipo.
6. Elija **Create account** (crear cuenta).

Si el botón sigue desactivado, la línea de debajo indica por qué: «Enter your e-mail address.» (introduzca su dirección de correo), «Choose a password.» (elija una contraseña), «Choose a stronger password.» (elija una contraseña más segura) o «Agree to the Usage policy to continue.» (acepte la política de uso para continuar).

### Reglas de la contraseña

Su contraseña necesita al menos 8 caracteres y debe ser difícil de adivinar. Un indicador muestra su seguridad: **Too short** (demasiado corta), **Too weak** (demasiado débil), **Weak** (débil), **Good** (buena), **Strong** (fuerte). Necesita al menos **Good**.

<div class="pk-note pk-tip">

Varias palabras sin relación entre sí forman una contraseña larga y segura que es fácil de recordar. Mejor aún: deje que su gestor de contraseñas cree una.

</div>

Se rechazan las direcciones de dominios reservados o de prueba (como `example.com` o `.test`).

## Confirmar su dirección de correo

Después de **Create account** verá **Check your inbox** (revise su bandeja de entrada): «We sent a confirmation link to *your address*.» (Hemos enviado un enlace de confirmación a *su dirección*.)

1. Abra el correo de PassKeel, elija el enlace y luego **Confirm my e-mail address** (confirmar mi dirección de correo) en la página que se abre. El enlace es válido durante 48 horas.
2. Mantenga abierta la ventana de PassKeel: detecta la confirmación en pocos segundos, muestra «E-mail confirmed. Signing you in…» (correo confirmado; iniciando sesión…) e inicia su sesión.

Si el correo no llega:

- Revise su carpeta de spam y luego elija **Resend e-mail** (reenviar correo). Puede reenviarlo pasados 30 segundos y después pasado un minuto.
- ¿Escribió mal la dirección? Elija **Use a different e-mail** (usar otro correo).
- Si lee el correo en otro dispositivo, elija **Link won't open on this computer?** (¿el enlace no se abre en esta computadora?), pegue el enlace del correo y elija **Confirm** (confirmar).

## Iniciar sesión

En la página de inicio de sesión, introduzca su dirección de correo y su contraseña y elija **Sign in** (iniciar sesión). Si el inicio de sesión en dos pasos está activado, PassKeel le pide a continuación el **Authentication code** (código de autenticación) de 6 dígitos de su app de autenticación.

Cuando inicia sesión por primera vez en una computadora:

- PassKeel añade los perfiles que sincronizó desde sus otras computadoras. Aparecen en la lista de inmediato; los archivos de cada uno se descargan la primera vez que lo abre.
- Los límites de su plan también se aplican en esta computadora.

Las sesiones duran 30 días; después vuelve a iniciar sesión. Puede ver y terminar sesiones en **Account > Computers** (cuenta > computadoras); consulte [Seguridad de la cuenta](/docs/account/security#computers-and-sessions).

<div class="pk-note pk-info">

PassKeel necesita contactar con su servicio cada pocos días para confirmar su plan. Si no puede hacerlo durante 72 horas, deja de abrir y crear perfiles hasta que vuelva a estar en línea. Todo lo demás, incluidos sus datos, se queda como está. Consulte [Uso sin conexión](/docs/sync/how-it-works#offline-use).

</div>

## Activar el inicio de sesión en dos pasos

El inicio de sesión en dos pasos pide un código de su teléfono cada vez que inicia sesión en una computadora, así que una contraseña robada no basta por sí sola. Lo recomendamos para todas las cuentas, y en especial para los owners y admins de equipos.

1. Abra **Account** (cuenta) y busque **Two-step sign-in** (inicio de sesión en dos pasos) en **Security** (seguridad). Elija **Set up** (configurar).
2. Escanee el código QR con una app de autenticación (1Password, Google Authenticator, Microsoft Authenticator y otras). Si no puede escanearlo, elija **Can't scan it? Enter this key instead:** (¿no puede escanearlo? Introduzca esta clave) y escriba la clave en la app.
3. Introduzca el **código de 6 dígitos** que muestra la app y elija **Turn on** (activar).
4. Guarde los 10 **códigos de recuperación** que muestra PassKeel y elija **I've saved them** (ya los he guardado). Solo se muestran una vez.

Detalles, incluido cómo funcionan hoy los códigos de recuperación: [Seguridad de la cuenta](/docs/account/security#two-step-sign-in).

## ¿Olvidó su contraseña?

1. En la página de inicio de sesión, elija **Forgot password?** (¿olvidó su contraseña?) junto al campo de la contraseña.
2. Introduzca la dirección con la que se registró y elija **Send reset link** (enviar enlace de restablecimiento).
3. Abra el enlace del correo (funciona una vez y caduca en una hora), elija una contraseña nueva e introduzca su código de dos pasos si lo tiene activado.
4. Inicie sesión en la app con la contraseña nueva.

Sus perfiles sincronizados se conservan. Todas las computadoras cierran sesión y necesitan la contraseña nueva. Detalles: [Contraseña y restablecimiento](/docs/account/security#reset-a-forgotten-password).

## Cerrar sesión

Elija **Sign out** (cerrar sesión) en la parte inferior del menú. Sus perfiles se quedan en esta computadora, pero ocultos hasta que vuelva a iniciar sesión, y nadie que inicie sesión aquí con otra cuenta puede verlos. En una computadora compartida, marque **Also remove this account's profiles from this computer** (quitar también de esta computadora los perfiles de esta cuenta); consulte [Cerrar sesión en una computadora](/docs/account/security#sign-out-of-this-computer).

## Siguiente paso

[Cree su primer perfil](/docs/getting-started/first-profile).
