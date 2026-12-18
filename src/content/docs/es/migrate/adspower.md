---
title: 'Pasarse de AdsPower a PassKeel'
nav: 'Desde AdsPower'
slug: migrate/adspower
description: 'Cómo migrar de AdsPower a PassKeel: exporte sus perfiles de AdsPower como archivo TXT o Excel, impórtelos en PassKeel con sus grupos, notas, proxies y cookies, y revise el resultado.'
keywords: 'migrate from adspower adspower alternative switch from adspower export adspower profiles import adspower txt excel cookies proxies migrar desde adspower alternativa a adspower exportar perfiles importar'
---

PassKeel lee el formato de archivo masivo propio de AdsPower, así que pasarse se reduce a una exportación y una importación. Los nombres de sus perfiles, las notas, los proxies, las cookies y las páginas de inicio se trasladan. Las huellas digitales no: cada perfil recibe una identidad de PassKeel nueva y coherente (consulte [por qué](/docs/migrate#why-fingerprints-arent-copied)).

## 1. Exportar desde AdsPower

1. En AdsPower, abra la lista de perfiles y marque los perfiles que quiere trasladar.
2. En la barra de herramientas, elija **Export** y luego **Export selected**. AdsPower exporta hasta 200 perfiles seleccionados cada vez; para exportar en su lugar una lista filtrada, AdsPower ofrece en el mismo menú sus 2000 perfiles más recientes.
3. Elija el formato. Elija **Text (TXT)** cuando sus perfiles llevan muchas cookies: el propio AdsPower lo recomienda cuando las cookies son demasiado largas para una celda de Excel. Excel también funciona.

AdsPower lo describe en su centro de ayuda: [Update profiles in bulk](https://help.adspower.com/docs/Update-Profile-in-bulk).

¿Tiene muchos más perfiles? Expórtelos en lotes de 200 (por ejemplo, un grupo cada vez) e importe cada archivo. También puede importar los archivos TXT o Excel que usó en su día para **Bulk Create** de AdsPower: PassKeel lee el mismo formato.

## 2. Importar en PassKeel

1. Abra PassKeel, vaya a **Browser profiles** (perfiles de navegador) y elija **Import**.
2. En **Import profiles** (importar perfiles), elija **From a file** (desde un archivo) y seleccione el archivo exportado.
3. Elija **Preview**. PassKeel indica el formato (por ejemplo «AdsPower TXT») y lista cada columna con cómo se importa (**Imported as**, importado como).
4. En **Groups** (grupos), elija **From the file (missing groups are created)** (del archivo; se crean los grupos que falten) para conservar la agrupación, o ponga todo en un grupo.
5. En **Proxies**, mantenga **From the file (added to the proxy library)** (del archivo; se añaden a la biblioteca de proxies). Cada proxy se añade una vez y lo comparten los perfiles que lo usaban.
6. Opcionalmente, rellene **Add a tag to every profile** (añadir una etiqueta a cada perfil), por ejemplo `from-adspower`, para encontrar este lote más adelante.
7. Elija **Import**. El progreso se muestra mientras se ejecuta; el resultado lista lo que haya fallado y por qué.

## Qué se traslada

| Campo de AdsPower | En PassKeel |
|---|---|
| `name` | Nombre del perfil |
| `remark` | Notas |
| Group | Grupo (se crea si falta) |
| `proxytype`, `proxy` (`host:port:user:pass` y las demás formas habituales) | Proxy, añadido a su biblioteca de proxies. `noproxy` significa sin proxy. |
| `cookie` (JSON, Netscape o el formato `name=value; ...` de AdsPower para la plataforma del perfil) | Cookies, para que siga con la sesión iniciada donde las cookies lo permitan |
| `tab` | Páginas de inicio |
| `platform` (por ejemplo `facebook.com`) | Se usa como dominio de las cookies `name=value` y como página de inicio cuando `tab` está vacío, igual que hace AdsPower |

## Qué se queda atrás y por qué

- **Ajustes de la huella digital** (`ua`, la resolución y el resto): PassKeel crea la huella digital de cada perfil para su computadora y para la versión real del navegador de Keel, con la zona horaria y el idioma del propio proxy del perfil. Los valores de AdsPower se crearon para su motor y su versión; copiados, no concordarían con lo que el navegador es en realidad.
- **Cuentas de sitios** (`username`, `password`, `fakey`): PassKeel no guarda contraseñas de sitios ni secretos de 2FA. Inicie sesión una vez en el perfil nuevo o use su gestor de contraseñas.
- **Los ID propios de AdsPower y los extras de los proxies**: `acc_id`, `id`, la URL de cambio de IP (`proxyurl`), el verificador de IP y los códigos de ubicación se omiten.
- **Tipos de proxy que PassKeel no ejecuta**: las filas SOCKS4, SSH y Tor aparecen como errores en la revisión. Elija **Proxies from the library, in turn** (proxies de la biblioteca, por turnos) o **No proxy** (sin proxy) para importarlas de todos modos, y defina un proxy más tarde.

Si una columna no se reconoció (la exportación de Excel de AdsPower puede nombrar las columnas de forma distinta a las claves de su TXT), elija el campo correcto en la lista **Imported as**; la revisión se actualiza al instante.

## 3. Revisar el resultado

- Abra algunos perfiles. La lista de perfiles muestra el país de cada proxy; una marca roja significa que el proxy falló su comprobación.
- Visite sus sitios habituales: con las cookies importadas, la mayoría de las sesiones continúan. Donde un sitio le pida volver a iniciar sesión, hágalo una vez y siga usando el perfil desde el mismo proxy.
- Revise la huella digital de sus perfiles en un sitio de pruebas de huellas: el user agent debe indicar la versión de Chromium de Keel, y la zona horaria debe coincidir con la ubicación del proxy.
- Cuando todo esté bien, elimine el archivo de exportación. Contiene contraseñas de proxies y cookies en texto plano.

## Planes

Free admite 5 perfiles, Solo 50 y Pro 200, y la importación está en todos los planes. Si el archivo tiene más filas de las que caben en su plan, el asistente lo indica y ofrece importar solo las primeras. Consulte [Precios](/pricing) o compare en [PassKeel frente a AdsPower](/blog/passkeel-vs-adspower).

[Descargar PassKeel](/download) · [Todas las guías de migración](/docs/migrate)
