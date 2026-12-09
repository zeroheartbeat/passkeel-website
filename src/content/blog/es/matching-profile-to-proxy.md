---
title: 'Cómo hacer que un perfil concuerde con su proxy'
description: 'Por qué la zona horaria, el idioma y la ubicación deben concordar con la IP, cómo lee PassKeel la ubicación de salida de un proxy y qué hacer si no coinciden.'
date: 2026-11-14
tags: ['proxies', 'guías']
---

Un perfil de navegador le cuenta a un sitio web dos versiones sobre dónde está. Una viene de la red: la dirección IP desde la que llega la petición y lo que dicen las bases de datos públicas sobre el país y la ciudad de esa dirección. La otra viene del navegador: la zona horaria que hay detrás de cada reloj y cada fecha de la página, los idiomas de la cabecera `Accept-Language`, la configuración regional y, si usted lo permite, la posición que da la API de geolocalización.

En una computadora real, las dos versiones coinciden casi siempre. Quien navega desde una conexión doméstica en París tiene la zona horaria de París y, probablemente, el francés como primer idioma. Cuando la dirección IP de un perfil dice París y su reloj dice Chicago, la discrepancia salta a la vista, y es uno de los motivos más habituales por los que un perfil hecho con cuidado sigue pareciendo extraño.

Este artículo explica cómo PassKeel mantiene ambas versiones en sintonía y qué puede hacer usted cuando no cuadran.

## Dónde sale realmente el proxy

La primera pregunta es fácil de plantear y sorprendentemente fácil de responder mal: ¿por dónde sale realmente este proxy?

El nombre de host de un proxy dice poco. La pasarela de un proveedor en Ámsterdam puede darle una salida en Fráncfort. Un grupo residencial «de EE. UU.» puede salir por cualquier estado, y algunos rotan mucho. Por eso PassKeel no se fía de la etiqueta. Cuando añade o edita un proxy, PassKeel lo **verifica**: se conecta a través de él, pregunta a un servicio público desde qué dirección IP llegó la petición y busca esa dirección en una base de datos de ubicaciones para obtener el país, la región, la ciudad y la zona horaria.

La base de datos de ubicaciones (las bases de datos gratuitas de ciudades y redes de DB-IP, unos 140 MB, actualizadas cada mes) se descarga una vez y se guarda en su computadora, así que la consulta en sí no envía a nadie las direcciones de sus proxies. La página **Proxies** muestra la dirección IP de salida, la ubicación, el operador de red y la velocidad de cada proxy, y cuándo se verificó por última vez; **Check** lanza una verificación nueva en cualquier momento, y PassKeel vuelve a verificar antes de abrir un perfil si la última verificación tiene más de cinco minutos.

## Lo que sigue al proxy

Una vez que se conoce la ubicación de salida de un proxy, el perfil que lo usa toma sus ajustes de ubicación de ese lugar:

- **Zona horaria**: la de la región, para que `Date`, `Intl` y todos los relojes de la página concuerden con la dirección IP.
- **Idiomas**: el idioma del país en primer lugar en `Accept-Language` y `navigator.languages`.
- **Configuración regional del navegador**: el primer idioma, cuando Chrome lo admite.
- **Geolocalización**: un punto a unos 5 km de la ciudad del proxy, que solo se da a los sitios que usted autoriza, como en Chrome.
- **WebRTC**: limitado al proxy, para que el código de videollamadas no pueda revelar sus propias direcciones.
- **DNS-over-HTTPS**: un proveedor habitual en ese país, usado a través del proxy.

Esto ocurre cuando crea un perfil, cuando le asigna o cambia el proxy y cuando la dirección de un proxy cambia y la nueva verificación encuentra una ubicación. El navegador lee sus ajustes al arrancar, así que un cambio se aplica la próxima vez que abra el perfil. Los valores que usted haya fijado a mano nunca se sobrescriben.

Sin proxy, o mientras no se conozca la ubicación, el perfil usa la zona horaria, los idiomas y la posición de su propia computadora. Eso también es coherente: es simplemente su ubicación real.

## Cuando las versiones no coinciden

A veces las dos versiones se separan. El editor muestra entonces un **aviso de ubicación** que indica qué no coincide, por ejemplo una zona horaria de un país distinto al del proxy. Causas habituales:

- **Un proxy rotativo ha cambiado de sitio.** Algunos proveedores cambian el país de salida de una misma dirección de una sesión a otra. PassKeel no reescribe un perfil en silencio porque su proxy se haya movido una vez; se lo advierte. Elija **Match the proxy** para ajustar el perfil, o escoja un proxy que no se mueva.
- **Ha cambiado un valor a mano.** A veces a propósito; vea más abajo.
- **Ha cambiado a un proxy de otro país** cuando el perfil tenía valores fijados a mano.

Algunas configuraciones cambian la dirección IP *dentro* del navegador, por ejemplo una extensión de VPN, donde la verificación del proxy no puede verla. Para esos perfiles, active **Match time zone, language and location to the IP address** en la pestaña Proxy del editor: PassKeel comprueba la dirección que ven los sitios desde dentro del perfil en ejecución y la sigue.

## Cuando una discrepancia es lo correcto

Una coincidencia perfecta no siempre es la verdad. Una persona francófona que vive en Alemania tiene la zona horaria alemana y el francés como primer idioma. El portátil de alguien que viaja conserva su idioma de casa en otro país. Si conoce a la persona real que hay detrás de una cuenta, haga que el perfil se parezca a *ella*, no a una tabla de promedios.

La regla práctica:

- **Mantenga la zona horaria acorde con la dirección IP.** Un reloj que no concuerda con la ubicación de red es la discrepancia más evidente, y las personas reales rara vez la tienen durante mucho tiempo.
- **Ajuste los idiomas a la persona.** Las listas de idiomas son personales: mucha gente tiene dos o tres, en un orden que dice algo de ella.
- **Conserve un valor deliberado.** Cuando una discrepancia es intencionada, elija **Keep** en el aviso: el valor queda marcado como «Kept on purpose» (conservado a propósito) y el aviso desaparece.

## Una cuenta, un lugar

La concordancia es automática; la elección del proxy, no. Unos cuantos hábitos marcan la diferencia:

1. **Dé a cada cuenta su propio proxy**, en el país (e idealmente en la región) al que pertenece la cuenta. Dos cuentas detrás de una misma dirección IP parecen relacionadas por muy distintos que sean sus dispositivos.
2. **No cambie de proxy.** Una cuenta que aparece desde un país nuevo cada pocos días es inusual. Los proxies fijos o estáticos encajan mejor con cuentas de larga duración que las direcciones que rotan en cada petición.
3. **Elija el tipo de red adecuado.** Muchos sitios tratan las direcciones de centros de datos de forma distinta a las conexiones domésticas y móviles. Hemos escrito aparte sobre [proxies de centro de datos y residenciales](/blog/datacenter-vs-residential-proxies).
4. **Verifique antes de confiar.** Añada el proxy, deje que PassKeel lo verifique y revise la ubicación de salida antes de asignarlo.

## Proxies que no conectan

Cuando un proxy no supera la verificación, PassKeel le dice por qué: el host no respondió, el puerto rechazó la conexión, se rechazó el inicio de sesión o el proxy respondió pero no volvió ningún tráfico. Al abrir un perfil cuyo proxy falla, se ofrece **Edit proxy** u **Open anyway**; con un proxy configurado, el perfil nunca recurre a una conexión directa, así que las páginas simplemente no cargarán hasta que el proxy funcione. Es intencionado: un perfil que usara en silencio su dirección IP real cuando falla su proxy echaría por tierra todo lo anterior.

## Pruébelo

Añada un proxy en **Proxies > Add proxy**: péguelo en cualquier formato habitual (`host:port:user:pass`, una URL, etc.) y PassKeel rellena los campos. Tras la verificación, asígnelo a un perfil y abra la pestaña Fingerprint del perfil: la línea de resumen termina con «Time zone and language follow the proxy» (la zona horaria y el idioma siguen al proxy).

Los detalles están en la documentación: [añadir proxies](/docs/proxies/add), [ubicación a partir del proxy](/docs/proxies/location), [elegir un proxy](/docs/proxies/choosing) y [problemas con proxies](/docs/proxies/troubleshooting).
