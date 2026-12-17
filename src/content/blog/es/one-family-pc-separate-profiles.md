---
title: 'Un PC familiar: que las cuentas de cada persona sigan siendo suyas'
description: 'Cómo un hogar que comparte un PC con Windows mantiene separados los inicios de sesión de cada uno con PassKeel: cuentas propias, bloqueo con PIN, perfiles ocultos y cierre de sesión.'
date: 2026-12-16
tags: ['security', 'guides']
---

En muchas casas hay un ordenador que usa todo el mundo. Una pareja paga las facturas en él, un hijo ya adulto consulta su banco y el correo de la universidad, un compañero de piso lleva por las tardes una pequeña tienda online. Cada uno sigue con la sesión iniciada en sus propios sitios y, tarde o temprano, alguien abre el navegador y aparece en la bandeja de entrada de otra persona.

Este artículo es para hogares así. Explica cómo configurar PassKeel para que los inicios de sesión de cada persona sigan siendo suyos en un PC compartido, qué protección usar ante cada riesgo y dónde están los límites. No se trata de vigilar ni de controlar a nadie, sino de dar a cada uno su propio espacio en un ordenador que se comparte.

## Empiece por Windows, si puede

La separación más sólida en un PC familiar la da el propio Windows: **una cuenta de Windows por persona**. PassKeel se instala solo para su usuario de Windows, no necesita permisos de administrador y guarda sus datos en la carpeta propia de ese usuario. Así que, si cada persona inicia sesión en Windows con su cuenta e instala PassKeel desde Microsoft Store, cada una tiene un PassKeel totalmente separado, con sus propios perfiles, ajustes e inicio de sesión.

Si su hogar puede hacerlo, hágalo. Dé permisos de administrador solo a quienes se ocupan del ordenador y bloquee Windows cuando se aleje (tecla Windows + L). Todo lo que sigue ayuda igualmente, pero se apoya en esto.

Aun así, muchas familias comparten un único inicio de sesión de Windows. El resto del artículo está pensado sobre todo para ellas.

## Una cuenta de PassKeel por persona

Todo el que usa PassKeel tiene una cuenta de PassKeel, y el plan Free no pide tarjeta. Incluye hasta **5 perfiles** por cuenta, con proxies, extensiones y bloqueo con PIN; la sincronización cifrada empieza con Solo. Para la mayoría de las personas en casa, cinco perfiles separados (banco, correo, compras, trabajo y uno de reserva) son más que suficientes.

Así que la regla es sencilla: **cada persona crea su propia cuenta** en la aplicación, con **Create a free account** en la página de inicio de sesión, y entra con su propio correo electrónico y su propia contraseña.

¿Por qué cuentas separadas en lugar de una compartida? Porque PassKeel mantiene las cuentas aparte por usted. Cuando elige **Sign out** al final del menú, la aplicación lo explica así: sus perfiles se quedan en este ordenador, pero ocultos hasta que vuelva a iniciar sesión, y quien entre aquí con otra cuenta no puede verlos. Cada perfil pertenece a una sola cuenta. Cuando su pareja inicia sesión con su cuenta en el mismo PC, ve sus perfiles, no los suyos.

Cerrar la sesión también guarda y cierra antes sus perfiles abiertos (**Close and sign out**), para que no deje ninguna sesión en marcha a la siguiente persona.

Active también **Two-step sign-in** (en **Account**, dentro de **Security**). Así, incluso alguien que le haya visto escribir la contraseña no podrá entrar en su cuenta desde otro ordenador sin el código de su teléfono.

## Por qué una cuenta compartida no separa a las personas

Es tentador crear una sola cuenta de PassKeel para toda la familia y dar un perfil a cada uno. Es cómodo, pero no mantiene a las personas separadas.

Las protecciones de PassKeel usan **un único PIN de cuenta**: un PIN de 6 dígitos que, según la aplicación, abre todos los perfiles bloqueados y muestra los ocultos, en todos sus ordenadores. Dentro de una cuenta, cualquiera que conozca ese PIN puede abrir todos los perfiles bloqueados. No hay un PIN para mamá y otro para papá. Si las cuentas de cada persona deben seguir siendo suyas, cada una necesita su propia cuenta de PassKeel y su propio PIN.

Una cuenta compartida del hogar puede tener sentido para lo que de verdad es común, como un servicio de streaming compartido. Déjelo ahí y guarde los inicios de sesión personales en cuentas personales.

## Lock with PIN para los perfiles importantes

Dentro de su propia cuenta, algunos perfiles importan más que otros. Su banco o la administración de su tienda no deberían abrirse solo porque alguien hizo clic en ellos.

Abra el editor del perfil, vaya a la pestaña **Security** y active **Lock with PIN**. Sus cookies e inicios de sesión guardados se cifran, y para abrirlo hace falta su PIN. PassKeel le pide **Create your PIN** la primera vez; también puede definirlo o cambiarlo en **Settings > Security**. El PIN se comprueba en su ordenador y nunca se envía a los servidores de PassKeel.

Después de introducirlo, PassKeel no vuelve a pedirlo durante **5 minutos**, así que puede abrir varios perfiles bloqueados seguidos. Ese plazo termina antes si bloquea Windows, cierra la sesión o cierra la ventana de PassKeel.

Adivinar tampoco lleva lejos. A partir del 5.º PIN incorrecto seguido hay que esperar antes del siguiente intento, hasta 5 minutos, y tras 10 intentos fallidos el PIN se desactiva en ese ordenador hasta que se restablezca con la contraseña de la cuenta. Si lo olvida usted, **Forgot PIN?** y la contraseña de su cuenta le permiten definir uno nuevo, sin perder nada.

## Hide para los perfiles con nombres privados

A veces el nombre de un perfil dice más de lo que le gustaría: una búsqueda de empleo, un portal médico, una sorpresa que está preparando. En la misma pestaña **Security**, active **Hide**. El perfil desaparece de la lista, de la búsqueda y de la API hasta que muestre los perfiles ocultos.

Para verlos, elija **⋯ > Show hidden profiles…** e introduzca su PIN. Vuelven a ocultarse solos cuando Windows se bloquea, tras 10 minutos sin uso, al cerrar la sesión y al cerrar PassKeel. Si va a dejarle el ordenador a otra persona, **Hide hidden profiles now** en **Settings > Security** los oculta al momento.

La aplicación es honesta con el límite, y nosotros también: ocultar no es cifrar, solo mantiene el perfil fuera de la vista. Bloquéelo con su PIN para proteger sus datos. Para todo lo privado, use las dos cosas.

## Close when idle, para cuando se le olvide

Todo el mundo deja el ordenador con prisas alguna vez. Un perfil bloqueado que sigue abierto está abierto. **Close when idle**, también en la pestaña **Security**, cierra un perfil que nadie usa tras 5, 15 (el valor predeterminado), 30 o 60 minutos, o el tiempo que usted elija. Un minuto antes, un aviso ofrece **Keep open**. Con un bloqueo, el perfil volverá a pedir su PIN la próxima vez.

## Compartir algo a propósito

A veces sí quiere que un familiar use uno de sus perfiles, por ejemplo la cuenta de la compañía eléctrica de la casa. En lugar de darle la contraseña, puede compartir el perfil con su cuenta de PassKeel: elija **Share…**, añada su correo electrónico y deje el permiso en **Open**. El perfil tiene que estar sincronizado para poder compartirlo, así que hace falta Solo o un plan superior. La otra persona lo abre entonces desde su propia cuenta, y usted puede dejar de compartirlo más adelante.

La aplicación avisa con razón: cualquiera que pueda abrir un perfil puede, con algo de esfuerzo, copiar sus cookies. Comparta solo con personas de confianza. En una familia suele ser así, pero conviene saberlo. La [guía de uso compartido](/docs/teams/sharing) tiene los detalles.

## Lo que esta configuración no hace

Para dejar claros los límites:

- **No es un control parental.** PassKeel no filtra sitios ni limita el tiempo de pantalla. Para eso, use las herramientas de Windows y de su router.
- **Un mismo inicio de sesión de Windows es un muro más débil.** Si todos usan una sola cuenta de Windows, cualquier cosa que se ejecute como ese usuario puede llegar a los mismos archivos y claves. Los bloqueos protegen frente a una persona en el teclado, no frente a malware. Es mejor tener cuentas de Windows separadas.
- **Un perfil abierto ante un escritorio vacío está abierto.** Bloquee Windows cuando se aleje.
- **No es una VPN** y no hace anónimo a nadie. Mantiene separadas las cookies y los inicios de sesión.

## Una configuración para un PC familiar compartido

1. Si puede, dé a cada persona su propia cuenta de Windows. Si no, compartan una y sigan los pasos de abajo.
2. Cada persona crea su propia cuenta de PassKeel y activa el inicio de sesión en dos pasos.
3. Cada persona define su PIN en **Settings > Security**.
4. Bloquee los perfiles con dinero o correo privado; oculte los que tienen nombres privados y bloquéelos también.
5. Active **Close when idle** para los perfiles bloqueados.
6. Cuando termine, elija **Sign out** o, al menos, bloquee Windows.

Para saber más sobre estas protecciones, consulte [bloquear, ocultar y cerrar sesión en ordenadores compartidos](/blog/lock-and-hide-profiles-on-shared-computers), [separar el trabajo y lo personal en un mismo portátil](/blog/work-and-personal-on-one-laptop) y la documentación sobre [perfiles bloqueados con PIN y ocultos](/docs/profiles/protection).

## Primeros pasos

PassKeel es gratis para empezar, y el plan Free incluye 5 perfiles. [Descárguelo desde Microsoft Store](/download), cree su cuenta y su primer perfil. Después, enseñe a los demás de la casa a hacer lo mismo, para que cada uno tenga su propio espacio.
