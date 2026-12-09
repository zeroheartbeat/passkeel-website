---
title: 'Comprobación de proxies y ajuste a la ubicación'
nav: 'Comprobación y ubicación'
slug: proxies/location
description: 'Qué informa una comprobación de proxy, la base de datos de ubicaciones sin conexión y cómo la zona horaria, los idiomas y la ubicación de un perfil siguen a su proxy, incluidos los avisos de ubicación y el ajuste a través de una extensión VPN.'
keywords: 'proxy check exit ip location database db-ip geolocation time zone timezone language locale match mismatch warning vpn extension browsec ip match comprobación del proxy ip de salida base de datos de ubicaciones geolocalización zona horaria idioma configuración regional ajustar discrepancia aviso extensión vpn'
---

Los sitios web comparan lo que un navegador dice de sí mismo con el lugar donde está su dirección IP. Un navegador que dice «hora de Berlín, alemán primero» mientras se conecta desde una IP neerlandesa llama la atención. Por eso PassKeel define la zona horaria, los idiomas y la ubicación de cada perfil **a partir de la ubicación de su proxy**.

## Comprobar un proxy <span id="check-a-proxy"></span>

Una comprobación se conecta a través del proxy a una página pública de tipo «cuál es mi IP» e informa de:

| Campo | Significado |
|---|---|
| **IP address** (dirección IP) | La IP de salida que ven los sitios web |
| **Location** (ubicación) | País, región y ciudad de esa IP |
| **Network** (red) | El operador de red (ISP o empresa de alojamiento) |
| **Speed** (velocidad) | Tiempo hasta el primer byte de la respuesta, en ms |
| **Last checked** (última comprobación) | Cuándo |

Ejecute una comprobación con **Check** (comprobar) en la fila de un proxy, **Check all** (comprobar todos) para la biblioteca, o **Check now** (comprobar ahora) en la pestaña **Proxy** de un perfil. Los proxies nuevos se comprueban al añadirlos (salvo que desmarque la opción). Las comprobaciones se ejecutan de hasta 16 en 16 en segundo plano.

En su computadora solo se consulta la dirección del propio proxy; el nombre de la página de prueba lo resuelve el proxy, así que la propia comprobación no filtra nada por fuera del proxy.

Una comprobación fallida indica el motivo, por ejemplo «can't connect» (no se puede conectar), «needs a password» (necesita contraseña), «wrong password» (contraseña incorrecta), «too slow» (demasiado lento), «address not found» (dirección no encontrada) o «wrong type» (tipo incorrecto). Consulte [Solución de problemas de proxies](/docs/proxies/troubleshooting).

### Antes de que se abra un perfil

Si la última comprobación correcta de un proxy tiene más de cinco minutos, PassKeel lo vuelve a comprobar antes de abrir un perfil que lo usa. Si la comprobación falla, el perfil no se abre. Consulte [El proxy no funciona](/docs/proxies/troubleshooting#the-proxy-isnt-working).

## La base de datos de ubicaciones

Las ubicaciones proceden de una base de datos en su computadora: las bases de datos gratuitas «IP to City Lite» e «IP to ASN Lite» de DB-IP. Las consultas nunca salen de su computadora: «The country and city of each proxy come from a database on this computer. Nothing is sent anywhere.» (El país y la ciudad de cada proxy proceden de una base de datos de esta computadora. No se envía nada a ninguna parte.)

- Se descarga sola (unos 140 MB) en cuanto tiene un proxy, y se actualiza sola cada mes.
- Mientras se descarga, la pantalla Proxies muestra «Getting the location database. Locations appear when it's ready.» (obteniendo la base de datos de ubicaciones; las ubicaciones aparecerán cuando esté lista). Hasta entonces, las ubicaciones aparecen como Unknown (desconocida).
- Para actualizarla a mano: **Settings > Data and storage > Proxy locations > Download update** (ajustes > datos y almacenamiento > ubicaciones de proxies > descargar actualización).

IP Geolocation by [DB-IP](https://db-ip.com), con licencia CC BY 4.0.

<div class="pk-note pk-info">

Ninguna base de datos de IP es perfecta. Sobre todo las IP móviles y algunas residenciales se sitúan a veces en la ciudad o la región equivocadas. Si sabe algo mejor, conserve sus propios valores (consulte [Avisos de ubicación](#location-warnings)).

</div>

## Lo que sigue al proxy

| Ajuste | Tomado de la ubicación de salida |
|---|---|
| Zona horaria | La zona horaria de la región |
| Idiomas | El idioma del país en primer lugar |
| Configuración regional del navegador | El primer idioma, si Chrome lo admite |
| Geolocalización | Un punto a menos de unos 5 km de la ciudad |
| WebRTC | Limitado al proxy |
| DNS-over-HTTPS | Un proveedor habitual en ese país, a través del proxy |

Sin proxy, o mientras no se conoce la ubicación, el perfil usa la zona horaria, los idiomas y la posición de esta computadora.

### Cuándo se aplica

- Al crear un perfil y al asignar o cambiar su proxy.
- Cuando se editan la dirección o la contraseña de un proxy y la nueva comprobación encuentra una ubicación.
- En los perfiles que nunca tuvieron ubicación, en cuanto una comprobación o la descarga de la base de datos proporciona una.

El navegador lee sus ajustes al iniciarse, así que los cambios se aplican en la siguiente apertura.

Estas actualizaciones nunca sobrescriben los valores que definió a mano.

<div class="pk-note pk-warning">

Si el **mismo** proxy sale más tarde por otro país (algunos proveedores rotan ampliamente), los perfiles que lo usan no se actualizan solos. El editor muestra entonces un aviso de ubicación: use **Match the proxy** (ajustar al proxy).

</div>

## Avisos de ubicación <span id="location-warnings"></span>

Cuando los ajustes de un perfil no coinciden con su proxy, su fila muestra un triángulo de advertencia («Location doesn't match the proxy»: la ubicación no coincide con el proxy) y el editor muestra **Location warnings** (avisos de ubicación) en la parte superior de cada pestaña: «Websites compare these with the proxy's IP. Keep a setting only on purpose.» (Los sitios web los comparan con la IP del proxy. Conserve un ajuste solo a propósito.)

| Aviso | Ejemplo |
|---|---|
| «Time zone doesn't match the proxy.» (la zona horaria no coincide con el proxy) | «The proxy is in Netherlands, but the profile says Europe/Berlin.» (el proxy está en los Países Bajos, pero el perfil dice Europe/Berlin) |
| «Language doesn't match the proxy.» (el idioma no coincide con el proxy) | «The proxy is in France, but the profile's languages are de-DE, en.» (el proxy está en Francia, pero los idiomas del perfil son de-DE, en) |
| «Location is far from the proxy.» (la ubicación está lejos del proxy) | La posición declarada está a más de 50 km de la ciudad del proxy. |

Cada uno tiene dos botones:

- **Match the proxy**: para una zona horaria, cambia solo la zona horaria. Para los demás avisos, vuelve a crear la huella digital para la ubicación del proxy (se sustituyen los ajustes que cambió a mano; PassKeel pregunta antes).
- **Keep *value*** (conservar *valor*): registra que quiere ese valor («Kept on purpose»: conservado a propósito), y el aviso desaparece.

<div class="pk-note pk-tip">

Conserve un valor a propósito cuando refleje a la persona real que hay detrás de la cuenta: una persona hispanohablante que trabaja desde Alemania mantiene el español primero, con la zona horaria alemana.

</div>

## Ajustar a la dirección IP desde dentro del perfil <span id="match-to-the-ip-address-from-inside-the-profile"></span>

Algunas configuraciones cambian la dirección IP *dentro* del navegador, por ejemplo una extensión VPN. La comprobación del proxy no puede verlo. Para estos perfiles, active **Match time zone, language and location to the IP address** (ajustar la zona horaria, el idioma y la ubicación a la dirección IP) en la pestaña **Proxy** del editor.

- PassKeel comprueba la dirección IP que ven los sitios desde dentro del perfil en ejecución, 8 segundos después de abrirse y luego cada 3 minutos.
- Cuando cambia, PassKeel ajusta la zona horaria, los idiomas, la configuración regional y (si el perfil la tiene) la ubicación para que coincidan. La pestaña muestra **IP address sites see** (la dirección IP que ven los sitios) y si los valores están **Applied to this session** (aplicados a esta sesión) o **Applies at the next open** (se aplican en la siguiente apertura); **Reopen to apply** (volver a abrir para aplicar) reinicia el perfil.
- «VPN extensions start after the browser: the first pages may load before the VPN connects.» (Las extensiones VPN se inician después del navegador: las primeras páginas pueden cargarse antes de que se conecte la VPN.) Abra primero una página neutra y espere a la comprobación antes de visitar los sitios importantes.

## Desde scripts

`POST /v1/proxies/{id}/check` comprueba un proxy, `POST /v1/proxies/check` muchos (el progreso llega como eventos `proxyCheck`), y `GET /v1/profiles/{id}` devuelve los `locationWarnings` de un perfil. `GET /v1/geo` muestra el estado de la base de datos.
