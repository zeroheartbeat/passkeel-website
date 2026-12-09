---
title: 'Seguridad de la cuenta'
slug: account/security
description: 'Inicio de sesión en dos pasos y códigos de recuperación, cambiar y restablecer la contraseña, computadoras y sesiones, cerrar sesión y el PIN de la cuenta.'
keywords: 'two-step sign-in 2fa totp authenticator recovery codes password change reset forgot sessions computers sign out devices security pin inicio de sesión en dos pasos autenticador códigos de recuperación contraseña cambiar restablecer olvidé sesiones computadoras cerrar sesión dispositivos seguridad'
---

## Inicio de sesión en dos pasos <span id="two-step-sign-in"></span>

El inicio de sesión en dos pasos añade un código de 6 dígitos de una app de autenticación de su teléfono al iniciar sesión en una computadora nueva. Es la protección más eficaz para su cuenta, sobre todo para los owners y admins de equipos.

### Activarlo

1. Abra **Account** (cuenta) y busque **Two-step sign-in** (inicio de sesión en dos pasos) en **Security** (seguridad). Elija **Set up** (configurar).
2. «Scan this QR code with an authenticator app (1Password, Google Authenticator, Microsoft Authenticator…), then enter the 6-digit code it shows.» (Escanee este código QR con una app de autenticación y luego introduzca el código de 6 dígitos que muestra.) Si no puede escanearlo, use **Can't scan it? Enter this key instead:** (¿no puede escanearlo? Introduzca esta clave).
3. Introduzca el código y elija **Turn on** (activar).
4. **Save your recovery codes** (guarde sus códigos de recuperación): PassKeel muestra 10 códigos de un solo uso, una sola vez. Cópielos en su gestor de contraseñas y elija **I've saved them** (ya los he guardado).

A partir de entonces, al iniciar sesión se le pide el **Authentication code** (código de autenticación) de su app. El mismo código hace falta también para cambiar la contraseña, eliminar la cuenta o desactivar el inicio de sesión en dos pasos.

Los códigos cambian cada 30 segundos y cada uno funciona una vez. «The code doesn't match; check the device's clock» (el código no coincide; compruebe el reloj del dispositivo) significa que el reloj de su teléfono no está en hora: configúrelo con la hora automática.

### Códigos de recuperación <span id="recovery-codes"></span>

Cada código de recuperación funciona una vez, en lugar de un código de su app, en la **página de restablecimiento de contraseña** (la página a la que lleva el correo de restablecimiento). Si pierde su teléfono:

1. Elija **Forgot password?** (¿olvidó su contraseña?) en PassKeel y abra el enlace de restablecimiento.
2. Elija una contraseña nueva e introduzca uno de sus códigos de recuperación en lugar de un código de la app.
3. Inicie sesión con la contraseña nueva.

<div class="pk-note pk-warning">

Hoy, la página de inicio de sesión de la propia app solo acepta códigos de su app de autenticación, no códigos de recuperación; úselos en la página de restablecimiento como se indica arriba. Para obtener un juego nuevo de códigos de recuperación, desactive y vuelva a activar el inicio de sesión en dos pasos (necesita su app de autenticación). Si ha perdido tanto el teléfono como los códigos de recuperación, [contacte con soporte](/support).

</div>

### Desactivarlo

Elija **Turn off** (desactivar) e introduzca un código de su app de autenticación.

## Cambiar su contraseña <span id="change-your-password"></span>

**Account > Security > Password > Change password** (cuenta > seguridad > contraseña > cambiar contraseña): introduzca su **Current password** (contraseña actual), una **New password** (contraseña nueva) y, con el inicio de sesión en dos pasos, un código.

«Your profiles stay encrypted with the same keys; only the password that unlocks them changes.» (Sus perfiles siguen cifrados con las mismas claves; solo cambia la contraseña que los desbloquea.) Marque **Sign out all other computers** (cerrar sesión en todas las demás computadoras) si cree que otra persona puede conocer su contraseña anterior. Le enviamos un correo para avisarle del cambio.

## Restablecer una contraseña olvidada <span id="reset-a-forgotten-password"></span>

1. En la página de inicio de sesión, elija **Forgot password?**, introduzca su dirección y elija **Send reset link** (enviar enlace de restablecimiento).
2. «If an account exists for *address*, a reset link is on its way. It works once and expires in an hour.» (Si existe una cuenta para *dirección*, el enlace de restablecimiento va en camino. Funciona una vez y caduca en una hora.) Por su privacidad, la página nunca dice si existe una cuenta.
3. Abra el enlace, elija una contraseña nueva (dos veces) e introduzca un código de dos pasos o un código de recuperación si tiene activado el inicio de sesión en dos pasos.
4. Inicie sesión en PassKeel con la contraseña nueva.

Tras un restablecimiento, sus perfiles sincronizados y los datos del equipo se conservan, todas las computadoras cierran sesión y necesitan la contraseña nueva, y le enviamos un correo para avisarle de que la contraseña ha cambiado. El inicio de sesión en dos pasos sigue activado. Puede solicitar como máximo 3 correos de restablecimiento por hora.

Los restablecimientos conservan sus perfiles porque PassKeel guarda una copia de recuperación sellada de la clave de su cuenta; consulte [Cómo se cifra](/docs/sync/how-it-works#how-its-encrypted) para saber qué significa.

## Computadoras y sesiones <span id="computers-and-sessions"></span>

**Account > Computers** (cuenta > computadoras) muestra las computadoras con sesión iniciada en su cuenta, con el sistema, la tarjeta gráfica y cuándo se vio cada una por última vez.

- **Sign out** (cerrar sesión) junto a una computadora «ends its sessions and releases the profiles it has open» (termina sus sesiones y libera los perfiles que tiene abiertos). Úselo para una computadora que ya no usa o que ha perdido.
- **Sessions** (sesiones) muestra cada inicio de sesión («Since 2 Dec», **This session**: desde el 2 de dic., esta sesión). **Sign out** en una de ellas la termina: «It has to sign in again.» (tiene que volver a iniciar sesión).

Las sesiones duran 30 días.

## Cerrar sesión en esta computadora <span id="sign-out-of-this-computer"></span>

Elija **Sign out** en la parte inferior del menú. «Your profiles stay on this computer but are hidden until you sign in again. Anyone who signs in here with another account can't see them.» (Sus perfiles se quedan en esta computadora, pero ocultos hasta que vuelva a iniciar sesión. Nadie que inicie sesión aquí con otra cuenta puede verlos.) Los perfiles abiertos se cierran y se guardan antes (**Close and sign out**: cerrar y cerrar sesión).

En una computadora compartida o prestada, marque **Also remove this account's profiles from this computer** (quitar también de esta computadora los perfiles de esta cuenta): «For a shared computer. Synced profiles stay in your account and come back when you sign in on any computer.» (Para una computadora compartida. Los perfiles sincronizados se quedan en su cuenta y vuelven cuando inicie sesión en cualquier computadora.) PassKeel le avisa si algún perfil no se ha sincronizado nunca, ya que esos se perderían; confirme con **Remove and sign out** (quitar y cerrar sesión).

## El PIN de la cuenta

El PIN de 6 dígitos de su cuenta bloquea los perfiles sensibles y muestra los ocultos, en todas sus computadoras. Se define y se cambia en **Settings > Security** (ajustes > seguridad). Consulte [Perfiles bloqueados con PIN y ocultos](/docs/profiles/protection).

## Qué se guarda y dónde

- En su computadora, su inicio de sesión y las contraseñas de los proxies están protegidos con la protección de datos de Windows, vinculada a su cuenta de Windows.
- Su contraseña nunca sale de su computadora; los servidores de PassKeel solo guardan un hash de una clave derivada de ella (Argon2id).
- Los perfiles se cifran en su computadora antes de subirse.

Más información en la página de [Seguridad](/security), incluido cómo informar de una vulnerabilidad.
