---
title: 'Lista de comprobación para configurar PassKeel en una nueva computadora de trabajo'
description: '¿Estrena computadora en la oficina, añade una en casa o retira un portátil? Qué llega solo con PassKeel, qué configurar de nuevo y cómo dejar limpia la antigua.'
date: 2026-12-06
tags: ['guías', 'sincronización', 'varias computadoras']
---

Las computadoras nuevas llegan en momentos poco oportunos: una computadora de oficina de reemplazo, un portátil para trabajar desde casa, un segundo puesto en las oficinas de un cliente. Con la sincronización en la nube, casi toda su configuración de PassKeel llega por sí sola. Algunas cosas se guardan a propósito por computadora, y la computadora antigua debe quedar limpia. Esta es la lista de comprobación que seguiríamos nosotros.

## En la computadora nueva

**1. Instale PassKeel.** [Descárguelo desde Microsoft Store](/download) (o con winget). Incluye el motor del navegador Keel, así que no hay que descargar nada más. La [guía de instalación](/docs/getting-started/install) explica los detalles.

**2. Inicie sesión con su cuenta de siempre.** No con una nueva: cada perfil pertenece a una sola cuenta, y solo llegan los perfiles de esa cuenta. Si activó el inicio de sesión en dos pasos, tenga a mano su aplicación de autenticación.

**3. Deje que lleguen sus perfiles.** La sincronización está activada de forma predeterminada mientras tenga la sesión iniciada. En aproximadamente un minuto aparecen sus perfiles; si no quiere esperar, **⋯ > Check for new profiles** los trae en ese momento. Cada uno muestra **In the cloud** hasta que lo abre por primera vez, y entonces se descarga, de modo que solo descarga los perfiles que realmente usa en esta computadora.

**4. Compruebe que su PIN funciona.** El PIN de su cuenta es el mismo en todas las computadoras, y los perfiles bloqueados y ocultos también siguen bloqueados y ocultos aquí. Abra un perfil bloqueado para confirmarlo y use **⋯ > Show hidden profiles…** si necesita los ocultos. Consulte [perfiles bloqueados con PIN y ocultos](/docs/profiles/protection).

**5. Vuelva a añadir sus extensiones.** La biblioteca de extensiones, y qué extensiones usa cada perfil, se guardan por computadora, así que instálelas aquí y asígnelas a los perfiles que las necesiten. Los datos propios de las extensiones (sus ajustes dentro de cada perfil) sí se sincronizan. Consulte [extensiones](/docs/profiles/extensions).

**6. Vuelva a crear lo que es propio de cada computadora.** Las plantillas, las grabaciones y programaciones de automatización, las claves de la API local y los ajustes de la aplicación no se sincronizan. Si usa la API local desde scripts en esta computadora, cree aquí una clave de API nueva en lugar de copiar una.

**7. Revise la pantalla y la tarjeta gráfica.** Un perfil conserva su tamaño de pantalla y la tarjeta gráfica que declara, se abra donde se abra. Si va a usar un perfil sobre todo en esta computadora y su monitor tiene otro tamaño, **Fit this monitor**, en la pestaña Fingerprint del perfil, adopta este monitor sin cambiar nada más. En un portátil con dos tarjetas gráficas, configure **Settings > Browser > Graphics processor** igual que en su otra computadora. [Perfiles en otras computadoras](/docs/profiles/other-computers) explica por qué.

**8. Active Close when idle en los perfiles delicados** que vaya a usar en este puesto, para que un perfil abierto en un puesto vacío se cierre y, si está bloqueado, vuelva a bloquearse. Más detalles en [bloquear, ocultar y cerrar sesión](/blog/lock-and-hide-profiles-on-shared-computers).

## Su primer día con dos computadoras

Si abre un perfil en la computadora nueva mientras sigue abierto en la antigua, PassKeel se lo indica y le ofrece **Ask to close it there**. Entre computadoras de su misma cuenta, la otra guarda, sube y entrega el perfil de inmediato. A partir de ahí, la rutina es sencilla: cierre los perfiles al dejar una computadora y ábralos en la otra. La [guía de oficina y casa](/blog/office-and-home-profiles-everywhere) lo explica paso a paso, incluido lo que pasa si un perfil acaba con dos versiones.

## Dejar limpia la computadora antigua

Si la computadora antigua vuelve al departamento de TI, pasa a un compañero o va al reciclaje:

**1. Cierre sus perfiles** en ella, para que se suban sus últimos cambios.

**2. Compruebe que todo está sincronizado.** Los perfiles que dejó en **Only on this computer** («Solo en esta computadora») no están en la nube. Active **Sync this profile** en su cuadro de diálogo **Sync…** si quiere conservarlos.

**3. Cierre sesión y quite sus perfiles.** Elija **Sign out** y marque **Also remove this account's profiles from this computer**. PassKeel le avisa si algún perfil no se ha sincronizado nunca, porque ese se perdería, y completa las subidas pendientes antes de cerrar la sesión. Los perfiles sincronizados vuelven en cualquier computadora en la que inicie sesión.

**4. ¿Ya la entregó?** Desde cualquier otra computadora, **Account > Computers** muestra las computadoras con sesión iniciada en su cuenta. **Sign out** junto a la antigua cierra sus sesiones y libera los perfiles que tenía abiertos.

## Mantenimiento

- Conviene echar un vistazo de vez en cuando a **Account > Computers**; cierre la sesión de cualquier computadora que no reconozca o que ya no use, y cambie su contraseña si tiene dudas.
- Las computadoras no cuentan para su plan, así que no hace falta retirar una para añadir otra.
- Revise el tamaño de sus sincronizaciones si la computadora nueva tiene una conexión lenta: [cómo mantener ligera la sincronización de perfiles](/blog/keeping-profile-sync-small) explica qué se deja fuera y cómo elegir qué más excluir.
