---
title: 'Añadir y gestionar proxies'
nav: 'Añadir y gestionar'
slug: proxies/add
description: 'Añada proxies de uno en uno o pegando una lista, todos los formatos que acepta PassKeel, y cómo poner nombre, editar, comprobar, eliminar y asignar proxies a perfiles.'
keywords: 'proxy add paste list import format host port user pass socks5 http https ipv6 name edit delete export csv assign bulk round robin library añadir proxy pegar lista importar formato puerto usuario contraseña nombre editar eliminar exportar asignar en bloque biblioteca'
---

PassKeel guarda sus proxies en una sola biblioteca en la pantalla **Proxies** (<kbd>Ctrl</kbd>+<kbd>2</kbd>). Un perfil usa un proxy; varios perfiles pueden compartir uno. PassKeel no vende proxies: tráigalos de cualquier proveedor.

## Tipos compatibles

| Tipo | Notas |
|---|---|
| **HTTP** | Proxy HTTP simple (CONNECT para los sitios HTTPS). Nombre de usuario y contraseña mediante autenticación Basic. |
| **HTTPS** | Un proxy HTTP al que se accede por TLS: la conexión con el propio proxy está cifrada. |
| **SOCKS5** | Con o sin nombre de usuario y contraseña. Se acepta `socks5h://`, que se trata de la misma manera. |

**No compatibles:** SOCKS4 y SOCKS4a (resuelven los nombres de los sitios en su computadora, lo que filtraría sus consultas DNS), los túneles SSH y Tor como tipo de proxy.

## Añadir un proxy

1. Elija **Add proxy > One proxy…** (añadir proxy > un proxy).
2. Pegue el proxy en **Paste a proxy (optional)** (pegue un proxy, opcional), por ejemplo `user:pass@203.0.113.7:1080`. Los campos de debajo se rellenan. O rellene usted mismo **Type** (tipo), **Address** (dirección: IP o nombre de host), **Port** (puerto), **User name** (nombre de usuario) y **Password** (contraseña).
3. Dele un **Name (optional)** (nombre, opcional), por ejemplo `London` o `Client A – DE 1`. El nombre se muestra delante de la dirección en todas partes (hasta 64 caracteres).
4. Deje marcado **Check it after adding** (comprobarlo después de añadirlo) y elija **Add proxy**.

## Pegar una lista

1. Elija **Add proxy > Paste a list…** (pegar una lista).
2. Pegue un proxy por línea, en cualquiera de los formatos de abajo. Las líneas que empiezan por `#` se omiten.
3. Defina **Type for lines without one** (tipo para las líneas que no lo indican; HTTP de forma predeterminada). El prefijo propio de una línea, como `socks5://`, siempre prevalece.
4. Revise las líneas reconocidas («40 proxy lines found…»: se han encontrado 40 líneas de proxy) y elija **Add 40 proxies** (añadir 40 proxies).

El resultado dice, por ejemplo, «38 imported, 2 duplicates, 0 errors» (38 importados, 2 duplicados, 0 errores), con el motivo de cada línea que no se añadió. Un proxy que ya está en la biblioteca (mismo tipo, dirección, puerto y nombre de usuario) es un duplicado y no se añade dos veces. Un pegado puede contener hasta 4 MB de texto.

Los proxies pegados no tienen nombre; cambie después el nombre de los que le interesen.

<div class="pk-note pk-info">

La vista de las líneas reconoce los formatos más habituales. Algunas líneas menos habituales pero válidas (contraseñas que contienen `:`, direcciones IPv6, `host:port@user:pass`) pueden aparecer como «Not recognised» (no reconocida) en esa vista; PassKeel vuelve a comprobarlas al importar y las añade si son válidas.

</div>

## Formatos aceptados

| Formato | Ejemplo |
|---|---|
| `host:port` | `203.0.113.7:8080` |
| `host:port:user:password` | `203.0.113.7:8080:alice:s3cret` |
| `user:password@host:port` | `alice:s3cret@203.0.113.7:8080` |
| `host:port@user:password` | `203.0.113.7:8080@alice:s3cret` |
| `user:password:host:port` | `alice:s3cret:203.0.113.7:8080` (cuando no se puede leer de otra forma) |
| Forma de URL | `socks5://alice:s3cret@203.0.113.7:1080`, `https://alice:s3cret@proxy.example.com:443` |
| Prefijo de tipo sin barras | `socks5:203.0.113.7:1080:alice:s3cret` |
| Nombres de usuario de sesión del proveedor | `gate.provider.example:7000:user-country-de-session-abc:pw` |
| IPv6, entre corchetes | `[2001:db8::1]:8080`, `socks5://alice:pw@[2001:db8::1]:1080` |

Reglas:

- El puerto va de 1 a 65535. El nombre de usuario y la contraseña van juntos (ambos o ninguno), cada uno de hasta 255 bytes.
- Una contraseña puede contener `:` (y `@` en la forma `user:password@host:port`).
- En la forma de URL, los caracteres codificados con `%` en el nombre de usuario y la contraseña se decodifican (`u%40x` es `u@x`).
- Un nombre de usuario HTTP o HTTPS no puede contener `:`; uno SOCKS5 sí.

<div class="pk-note pk-tip">

Para la dirección del proxy, prefiera una **dirección IP** a un nombre de host. Con un nombre de host, su computadora hace una consulta DNS para el propio nombre del proxy al iniciarse el perfil. Los nombres de los sitios se resuelven siempre a través del proxy en ambos casos.

</div>

## Otros lugares para añadir proxies

- **New browser profile** (nuevo perfil de navegador) y el campo **Proxy** del editor: **Paste a new proxy** (pegar un proxy nuevo). Se añade a la biblioteca y se comprueba; si ya está, simplemente se selecciona.
- **Proxy en bloque** en los perfiles seleccionados: **A pasted list** (una lista pegada) también añade los proxies nuevos a la biblioteca.
- El [asistente de importación](/docs/profiles/create#import-profiles): los proxies del archivo se añaden a la biblioteca.

## La lista de proxies

Columnas: **Location** (ubicación), **Name and address** (nombre y dirección), **Status** (estado: Working, Not working, Not checked, Checking…; funciona, no funciona, sin comprobar, comprobando), **IP address** (la IP de salida que ven los sitios), **Network** (red: el proveedor), **Profiles** (cuántos perfiles lo usan) y **Checked** (comprobado). Un icono de candado significa que el proxy tiene contraseña.

Acciones de fila: **Edit…** (editar), **Check** (comprobar), **Copy address** (copiar dirección) y eliminar. **Check all** (comprobar todos) comprueba toda la biblioteca; consulte [Comprobar un proxy](/docs/proxies/location#check-a-proxy).

## Editar un proxy

Elija **Edit…** (o haga clic en la fila). Se pueden cambiar todos los campos. La contraseña aparece como conservada: déjela vacía para mantenerla. Al quitar el nombre de usuario también se quita la contraseña.

Cuando cambia la dirección o la contraseña, PassKeel vuelve a comprobar el proxy en segundo plano. Si la ubicación cambió, los perfiles que lo usan reciben la nueva zona horaria, los idiomas y la configuración regional (los valores que definió a mano se mantienen).

Los perfiles abiertos conservan el proxy anterior hasta que los cierre y los vuelva a abrir; el diálogo le indica cuántos son.

## Eliminar un proxy

Selecciónelo y elimínelo («Delete this proxy?»: ¿eliminar este proxy?). Un proxy que todavía usan perfiles no se puede eliminar: «Profiles still use this proxy. Choose another proxy for them first.» (Hay perfiles que todavía usan este proxy. Elija antes otro proxy para ellos.) Cuando elimina varios, se conservan los que siguen en uso.

## Exportar

**Export as CSV** (exportar como CSV) guarda la biblioteca en su carpeta Descargas con el nombre, la dirección, el tipo, el nombre de usuario, la ubicación, el último resultado, el número de perfiles y la hora de comprobación. No se incluyen las contraseñas.

## Asignar proxies a perfiles <span id="assign-proxies-to-profiles"></span>

**Un perfil:** la pestaña **General** o **Proxy** del editor, campo **Proxy**. Elija **No proxy (uses your own internet)** (sin proxy, usa su propia conexión a internet) para quitarlo. El campo indica cuando el proxy está «Shared with *n* other profiles» (compartido con otros *n* perfiles).

**Muchos perfiles:** selecciónelos, elija **Proxy** en la barra de acciones en bloque y luego, en **How to assign** (cómo asignar):

| Opción | Qué ocurre |
|---|---|
| **One for all** (uno para todos) | Todos los perfiles seleccionados usan el mismo proxy. |
| **One each from a list** (uno para cada uno a partir de una lista) | Los perfiles toman proxies por turnos de **My proxies** (mis proxies: los que elija, en orden) o de **A pasted list** (una lista pegada). Si hay menos proxies que perfiles, los proxies se reutilizan por turnos. |
| **Remove proxy** (quitar proxy) | Los perfiles usan la propia conexión a internet de esta computadora. |

Cambiar el proxy de un perfil actualiza su zona horaria, sus idiomas, su configuración regional y su ubicación según la ubicación del nuevo proxy, salvo los valores que definió a mano. Los perfiles abiertos reciben el nuevo proxy en su próxima apertura.

## Dónde se guardan las contraseñas de los proxies

Las contraseñas de los proxies se cifran con la protección de datos de Windows, vinculada a su cuenta de Windows, y se entregan directamente al navegador, nunca en una línea de comandos. Se sincronizan con los perfiles que las usan, cifradas como el resto del perfil. En un equipo, un compañero solo ve la contraseña del proxy de un perfil compartido si tiene el permiso **See proxy password** (ver la contraseña del proxy).

## Aún no disponible

<div class="pk-note pk-planned">

**URL de rotación («change IP»)** por proxy, que se puedan llamar desde la app y la API. Hasta entonces, use los nombres de usuario de sesión fija de su proveedor (por ejemplo `user-session-abc`) o su propio panel para rotar.

</div>
