---
title: 'Elegir proxies'
slug: proxies/choosing
description: 'Proxies de centro de datos, residenciales y móviles comparados con objetividad, sesiones fijas frente a rotativas y cuántos perfiles deberían compartir un proxy.'
keywords: 'datacenter residential mobile isp proxy choose which proxy sticky rotating session shared dedicated provider centro de datos residencial móvil elegir proxy sesión fija rotativa compartido dedicado proveedor'
---

PassKeel funciona con cualquier proxy HTTP, HTTPS o SOCKS5. El tipo que necesita depende de los sitios que usa y de lo que esperan de sus visitantes. Esta página explica las diferencias con objetividad; no recomienda proveedores.

## Los tipos principales

| Tipo | De dónde proceden las direcciones IP | Puntos fuertes habituales | Inconvenientes habituales |
|---|---|---|---|
| **De centro de datos** (datacenter) | Empresas de alojamiento y proveedores de nube | Rápidos, estables, baratos, la misma IP durante meses | Muchos sitios saben que esos rangos pertenecen a centros de datos, no a hogares, y los tratan con más sospecha o los bloquean |
| **Residenciales** | Conexiones a internet domésticas, a través de redes de proveedores | Parecen usuarios domésticos corrientes; amplia elección de países y ciudades | Más lentos y menos estables; se cobran por GB; la IP puede cambiar o desaparecer |
| **ISP («residencial estático»)** | Direcciones registradas a proveedores de internet para consumidores, alojadas en centros de datos | Parecen residenciales y son estables durante largos períodos | Menos ubicaciones; más caros que los de centro de datos |
| **Móviles** | Redes de operadores móviles | Muchos usuarios reales comparten cada dirección, así que los sitios son reacios a bloquearlas | Los más caros; las IP cambian a menudo; la velocidad varía |

La comprobación del proxy muestra la **Network** (red, el operador) de cada proxy, lo que le indica qué tipo ha obtenido realmente.

## Elegir el tipo según la tarea

Preguntas que conviene hacerse:

- **¿El sitio espera usuarios domésticos?** Los marketplaces de consumo y las redes sociales ven sobre todo direcciones residenciales y móviles; una IP de centro de datos es poco habitual allí. La verificación de anuncios, el seguimiento de precios en páginas públicas, el QA y las pruebas suelen funcionar bien desde IP de centro de datos.
- **¿La cuenta necesita una dirección estable?** Las cuentas en las que inicia sesión a diario parecen más naturales desde la misma dirección, o al menos desde la misma ciudad y la misma red. Prefiera proxies estáticos (ISP o de centro de datos) o sesiones residenciales fijas.
- **¿Necesita una ubicación concreta?** Las redes residenciales y móviles cubren más países y ciudades.
- **¿Cuánto tráfico?** Los residenciales y móviles suelen cobrarse por GB; las páginas pesadas y el vídeo suman rápido.

## Sesiones fijas y rotativas

Los proveedores residenciales suelen ofrecer dos modos:

- **Rotativa** (rotating): una IP nueva para cada conexión o cada pocos minutos. Útil para recopilar datos públicos; poco adecuada para todo aquello en lo que tenga la sesión iniciada, porque la cuenta parece saltar de una dirección a otra.
- **Fija** (sticky): la misma IP durante una sesión (a menudo de 10 a 30 minutos, a veces más), normalmente elegida mediante un ID de sesión en el nombre de usuario, por ejemplo `user-country-de-session-abc123`. PassKeel acepta estos nombres de usuario tal cual.

Para las cuentas con sesión iniciada, use sesiones fijas y mantenga el mismo ID de sesión para el mismo perfil.

<div class="pk-note pk-warning">

Si un proxy rotativo sale por países distintos con el tiempo, la zona horaria y el idioma del perfil pueden dejar de coincidir. PassKeel le avisa en el editor; consulte [Ajuste a la ubicación](/docs/proxies/location#location-warnings).

</div>

## ¿Cuántos perfiles por proxy?

PassKeel permite que varios perfiles compartan un proxy, pero piense en lo que ven los sitios: varias cuentas desde una misma dirección IP. Para las cuentas que no deben vincularse, dé a cada perfil su propio proxy. **Proxy > One each from a list** (uno para cada uno a partir de una lista) en la barra de acciones en bloque los asigna en un solo paso.

## El proxy es solo una parte

Una dirección IP es una señal entre muchas. Un perfil cuya zona horaria, idioma y ubicación coinciden con su proxy, cuya huella digital es coherente y cuyo comportamiento parece el de una persona funcionará mejor que uno con un proxy caro y ajustes contradictorios. PassKeel se ocupa de la coherencia; el resto depende de cómo se use la cuenta.

<div class="pk-note pk-info">

Ningún proxy, y ningún ajuste de PassKeel, garantiza que un sitio no vaya a vincular o bloquear cuentas. Los sitios fijan sus propias reglas sobre las cuentas múltiples, y nuestra [política de uso aceptable](/aup) prohíbe el fraude, la apropiación de cuentas, el spam y eludir bloqueos con esos fines. Use PassKeel para trabajo legítimo con varias cuentas.

</div>
