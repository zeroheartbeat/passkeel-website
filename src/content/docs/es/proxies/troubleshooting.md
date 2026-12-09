---
title: 'Solución de problemas de proxies'
slug: proxies/troubleshooting
description: 'Qué hacer cuando falla la comprobación de un proxy o un perfil no se abre por culpa de su proxy: todos los motivos de fallo explicados, además de Open anyway y la regla de no recurrir nunca a la conexión directa.'
keywords: 'proxy not working check failed can''t connect needs a password wrong password too slow address not found wrong type tunnel failed 407 open anyway kill switch proxy error el proxy no funciona comprobación fallida no se puede conectar contraseña incorrecta demasiado lento error de proxy'
---

## El proxy no funciona <span id="the-proxy-isnt-working"></span>

Cuando el proxy de un perfil falla su comprobación antes de abrirse, el perfil **no se abre**. El diálogo dice:

> **Shop DE 01 didn't open**
> The proxy isn't working (can't connect), so the profile wasn't opened, to keep your real IP address hidden.

(Shop DE 01 no se abrió. El proxy no funciona —no se puede conectar—, así que el perfil no se abrió, para mantener oculta su dirección IP real.)

Tiene tres opciones:

- **Edit proxy** (editar proxy) abre el editor del perfil para que elija o corrija el proxy.
- **Open anyway** (abrir de todos modos) abre el perfil sin la comprobación. «The browser then stays offline if the proxy is down» (el navegador se queda entonces sin conexión si el proxy no funciona): nunca recurre a su propia conexión.
- **Close** (cerrar).

**Details** (detalles) muestra el proxy (`type://host:port`) y el mensaje exacto; **Show log** (mostrar registro) abre el registro del perfil.

<div class="pk-note pk-info">

PassKeel nunca envía el tráfico de un perfil por fuera de su proxy. Si el proxy falla mientras el perfil está abierto, las páginas dejan de cargarse; no pasan a su propia conexión.

</div>

## Motivos de fallo

| Motivo mostrado | Qué significa | Qué probar |
|---|---|---|
| **can't connect** (no se puede conectar) | Nada respondió en esa dirección y ese puerto. | Compruebe la dirección y el puerto. ¿Está el proxy en línea? ¿Exige su proveedor que añada su propia IP a una lista de permitidas? ¿Un firewall o un antivirus está bloqueando PassKeel? |
| **address not found** (dirección no encontrada) | El nombre de host del proxy no se resolvió. | Compruebe cómo está escrito, o use en su lugar la dirección IP del proxy. |
| **too slow** (demasiado lento) | Sin respuesta en 20 segundos (o sin conexión en 8). | El proxy o su conexión de salida están sobrecargados. Inténtelo de nuevo, o use otro proxy u otra región. |
| **needs a password** (necesita contraseña) | El proxy pide un nombre de usuario y una contraseña, y no hay ninguno definido. | Añádalos en **Edit proxy**. |
| **wrong password** (contraseña incorrecta) | El proxy rechazó el nombre de usuario o la contraseña. | Vuelva a copiarlos de su proveedor. Muchos proveedores tienen contraseñas distintas para los proxies y para el panel. |
| **wrong type** (tipo incorrecto) | El proxy habla un protocolo distinto del definido, por ejemplo un proxy HTTP guardado como SOCKS5. | Cambie **Type** (tipo) en **Edit proxy**. |
| tunnel failed (túnel fallido) | El proxy le aceptó, pero se negó a conectarse al sitio de prueba (por ejemplo «not allowed by the proxy's rules»: no permitido por las reglas del proxy). | Puede que su plan con el proveedor no permita los sitios HTTPS o ese destino. Pregunte al proveedor. |
| tls | Falló la conexión TLS con un proxy **HTTPS**, por ejemplo por un certificado que no es de confianza. | Compruebe si el proxy es realmente HTTPS, o use HTTP o SOCKS5. |
| echo failed (eco fallido) | La conexión funcionó, pero la página de prueba no devolvió ninguna dirección IP. | Suele ser temporal; vuelva a comprobarlo. |
| auth unsupported (autenticación no compatible) | El proxy pide autenticación Digest o NTLM, que la comprobación no puede hacer. | Nada: esto no impide abrir el perfil, porque el propio navegador sí las admite. |

## «The proxy rejected its credentials at start-up»

(El proxy rechazó sus credenciales al iniciarse.) El navegador terminó con el código 108: el proxy rechazó el nombre de usuario o la contraseña al iniciarse el perfil. Corríjalos en **Proxies > Edit…**.

## Un proxy funciona en la comprobación, pero los sitios no cargan

- El proxy puede bloquear algunos sitios o puertos. Pruebe con otro sitio y luego pregunte a su proveedor.
- Si el proxy se editó mientras el perfil estaba abierto, el perfil sigue usando el anterior hasta que lo cierre y lo vuelva a abrir.
- Si hay una extensión VPN instalada en el perfil, puede estar enviando el tráfico a otra parte. Consulte [Ajustar a la dirección IP desde dentro del perfil](/docs/proxies/location#match-to-the-ip-address-from-inside-the-profile).

## La ubicación es incorrecta o aparece como Unknown

- **Unknown** (desconocida) mientras se descarga la base de datos de ubicaciones es normal; la ubicación aparece cuando termina la descarga. Si ve «Locations are unknown: the location database couldn't be downloaded.» (las ubicaciones son desconocidas: no se pudo descargar la base de datos de ubicaciones), elija **Retry** (reintentar) y compruebe que su firewall permite que PassKeel acceda a `download.db-ip.com`.
- Una **ciudad o un país incorrectos** proceden de la base de datos. Conserve sus propios valores a propósito con **Keep *value*** (conservar *valor*) en los [avisos de ubicación](/docs/proxies/location#location-warnings) del perfil.

## Errores de importación

Al pegar o importar, cada línea rechazada muestra su motivo, por ejemplo:

- «port must be a number from 1 to 65535» (el puerto debe ser un número de 1 a 65535)
- «user name and password go together» (el nombre de usuario y la contraseña van juntos)
- «socks4 is not supported … use socks5» (socks4 no es compatible… use socks5)
- «put an IPv6 address in brackets: [2001:db8::1]:8080» (ponga la dirección IPv6 entre corchetes)
- «unrecognised format; use host:port, host:port:user:password or user:password@host:port» (formato no reconocido)
- «already in the list» (ya está en la lista)

Los mensajes de error nunca repiten la contraseña. Corrija las líneas y vuelva a pegarlas; las líneas ya añadidas se indican como duplicadas.

## ¿Sigue sin resolverse?

Compruebe el mismo proxy fuera de PassKeel, por ejemplo con `curl -x socks5://user:pass@203.0.113.7:1080 https://api.ipify.org`. Si también falla ahí, el problema está en el proxy; contacte con su proveedor. Si ahí funciona pero en PassKeel no, [envíenos un paquete de diagnóstico](/docs/troubleshooting/support-bundle). Las direcciones y contraseñas de los proxies nunca se incluyen en él.
