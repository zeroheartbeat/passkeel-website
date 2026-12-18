---
title: 'La lista de perfiles'
slug: getting-started/profile-list
description: 'Columnas (incluida Last used), estado, filtros, grupos, etiquetas, búsqueda, orden, selección y acciones en bloque en la lista de perfiles de navegador de PassKeel.'
keywords: 'last used recently used usado por última vez usados recientemente close all open close every profile one click cerrar todo abrir cerrar todos los perfiles un clic profile list columns filter group tag search sort bulk actions select row menu cpu memory status export csv view options density lista de perfiles columnas filtro grupo etiqueta buscar ordenar acciones en bloque seleccionar menú de fila memoria estado exportar densidad'
---

La pantalla **Browser profiles** (perfiles de navegador) es donde pasará la mayor parte del tiempo. Sigue siendo rápida con miles de perfiles: la lista carga las filas a medida que se desplaza, y la búsqueda se ejecuta dentro de la propia base de datos de PassKeel.

## El encabezado

- **Browser profiles** con el número de perfiles.
- **Import** abre el [asistente de importación](/docs/profiles/create#import-profiles).
- **New browser profile** (nuevo perfil de navegador), con **▾ From template…** (a partir de una plantilla) para crear muchos perfiles a partir de una [plantilla](/docs/profiles/create#templates).
- **⋯ More actions** (más acciones): **Groups…** (grupos), **Templates…** (plantillas), **Export the list as CSV** (exportar la lista como CSV), **Check for new profiles** (buscar perfiles nuevos) y **Sync all** (sincronizar todo), cuando tiene la sesión iniciada, y **Show hidden profiles…** (mostrar perfiles ocultos).
- Totales de los perfiles abiertos, por ejemplo «3 open · 6% CPU · 1.8 GB» (3 abiertos · 6 % de CPU · 1,8 GB), y «Computer: 9.1 GB of 16 GB in use» (computadora: 9,1 GB de 16 GB en uso). Cuando queda poca memoria, un aviso sugiere cerrar los perfiles que no necesita.

## Abrir, cerrar y Close all

Cada fila de perfil tiene un botón **Open** (abrir) o **Close** (cerrar) siempre visible, así que no hace falta pasar el puntero por encima ni abrir un menú.

Mientras haya algún perfil abierto, la barra lateral muestra «*n* profiles open» (*n* perfiles abiertos) con **Close all** (cerrar todo) debajo. **Close all** cierra todos los perfiles abiertos a la vez; cada uno se guarda (y se sube, si se sincroniza) al cerrarse. Después, el siguiente perfil bloqueado vuelve a pedir su PIN (consulte [Bloquear y ocultar](/docs/profiles/protection#lock-a-profile-with-your-pin)).

## Columnas

| Columna | Muestra |
|---|---|
| **Name** (nombre) | El nombre, un icono de candado para los perfiles [bloqueados con PIN](/docs/profiles/protection), un triángulo de advertencia cuando la ubicación no coincide con el proxy, una insignia **Hidden** (oculto), una insignia de equipo y hasta dos etiquetas. Pase el puntero por encima para leer las notas del perfil. |
| **Group** (grupo) | El grupo y su color. |
| **Status** (estado) | **Closed** (cerrado), **Opening…** (abriendo), **Open · 12 min** (abierto · 12 min), **Closing…** (cerrando), **Not responding** (no responde) u **Open outside PassKeel** (abierto fuera de PassKeel), con la memoria y la CPU mientras está abierto, además del [estado de sincronización](/docs/sync/how-it-works#sync-status). Una insignia roja **Didn't open** (no se abrió) muestra el motivo. |
| **CPU and memory** (CPU y memoria) | Opcional: el uso del perfil abierto. La CPU es una parte del total de la computadora, como la muestra el Administrador de tareas. |
| **Location and proxy** (ubicación y proxy) | País, nombre del proxy o ciudad, y dirección. Una marca roja significa que el proxy falló su última comprobación; «Direct connection» (conexión directa) significa que el perfil usa su propia conexión. |
| **Mail** (correo) | Opcional: el correo no leído de las [cuentas de correo](/docs/mails/accounts#network-and-time-zone) que usan la conexión de este perfil. |
| **Computer** (computadora) | Opcional: el dispositivo que presenta el perfil (icono de Windows o macOS). Pase el puntero por encima para ver sus gráficos y la versión del navegador. |
| **Last used** (usado por última vez) | Cuándo estuvo abierto el perfil por última vez en esta computadora, por ejemplo «2 h ago» (hace 2 h). Un perfil que nunca se abrió aquí muestra cuándo cambiaron sus ajustes por última vez. Pase el puntero por encima para ver ambos: «Last used …» y «Settings changed …» (ajustes modificados). En la papelera, la columna pasa a ser **Deleted** (eliminado). |

Las ventanas estrechas ocultan primero las columnas menos importantes. Elija **View options** (opciones de vista) para definir la **Row height** (altura de fila: Comfortable o Compact, cómoda o compacta) y qué **Columns** (columnas) opcionales mostrar.

## Filtrar, buscar y ordenar

- **Show profiles** (mostrar perfiles): **All** (todos), **Open** (abiertos) o **Closed** (cerrados), cada uno con un recuento.
- **Group**: todos los grupos, sin grupo o un grupo. **Groups…** los gestiona.
- **Tags** (etiquetas): una etiqueta cada vez.
- **Clear filters** (borrar filtros) lo restablece todo.

**Search profiles** (buscar perfiles; pulse <kbd>/</kbd> o <kbd>Ctrl</kbd>+<kbd>F</kbd>) encuentra perfiles por nombre, notas o etiquetas mientras escribe. Pulse <kbd>↓</kbd> para pasar del cuadro de búsqueda a los resultados.

Ordene con el menú de orden: **Newest** (más recientes; el predeterminado, **Best match**, mejor coincidencia, mientras busca), **Oldest** (más antiguos), **Recently used** (usados recientemente), **Name A–Z**, **Name Z–A** o **Status (open first)** (estado, abiertos primero). También puede hacer clic en el encabezado de la columna **Name** o **Last used**; haga clic de nuevo para invertir el orden.

**Recently used** pone arriba los perfiles con los que trabajó por última vez. Cuándo se usó un perfil por última vez se guarda en cada computadora y no se sincroniza, así que un perfil que usa en su portátil sube en la lista del portátil, no en la de su computadora de escritorio.

## Grupos y etiquetas

Los **grupos** ordenan sus perfiles; un perfil está en un grupo o en ninguno. Cada grupo tiene un color (Blue, Green, Orange, Red, Purple, Teal, Pink, Grey o un color personalizado). El color también tiñe el marco de la ventana del navegador del perfil, para que pueda distinguir las ventanas de un vistazo. Un grupo puede llevar [extensiones](/docs/profiles/extensions) que cargan todos sus perfiles. Al eliminar un grupo se conservan sus perfiles; quedan sin grupo.

Las **etiquetas** son marcas libres; un perfil puede tener muchas. Úselas para todo lo que atraviesa los grupos: un marketplace, un cliente, un estado.

<div class="pk-note pk-tip">

Un esquema habitual: un grupo por cliente o tienda, y etiquetas para la plataforma (`amazon`, `ebay`) y el estado (`warming`, `vip`). Así los filtros combinan ambos.

</div>

## Seleccionar perfiles

- Haga clic en una fila para ir a ella; <kbd>Ctrl</kbd>+clic añade o quita una fila de la selección; <kbd>Shift</kbd>+clic selecciona un intervalo.
- <kbd>Space</kbd> selecciona la fila actual; <kbd>Ctrl</kbd>+<kbd>A</kbd> selecciona todos los perfiles que coinciden con los filtros.
- Doble clic (o <kbd>Enter</kbd>) abre el editor.
- Haga clic con el botón derecho, o pulse la tecla de menú o <kbd>Shift</kbd>+<kbd>F10</kbd>, para el menú de fila.

## Acciones en bloque

Con perfiles seleccionados, la barra de filtros se convierte en la barra de acciones en bloque: «*n* selected» (*n* seleccionados) y

- **Open** y **Close** (abrir y cerrar),
- **Move to group** (mover a un grupo) o **New group…** (nuevo grupo),
- **Tags**: añadir o quitar etiquetas en todos ellos,
- **Proxy**: un proxy para todos, uno para cada uno a partir de una lista, o quitar el proxy (consulte [Asignar proxies](/docs/proxies/add#assign-proxies-to-profiles)),
- **Extensions** (extensiones): añadir o quitar extensiones de la biblioteca,
- **⋯ More bulk actions** (más acciones en bloque): **Mirror actions across windows…** ([sincronizador de ventanas](/docs/automation/synchronizer)), **Arrange windows…** (organizar ventanas), **Clone** (clonar) y **Save as template** (guardar como plantilla), con un solo perfil seleccionado, **Share…** (compartir) y **Transfer…** (transferir), si su rol lo permite, **Select all** (seleccionar todo),
- **Move to trash** (mover a la papelera),
- **✕** para borrar la selección.

## El menú de fila

El botón **⋯** de cada fila (o el clic con el botón derecho) ofrece: **Edit**, **Share…**, **Transfer…**, **Open**/**Close**, **Sync…**, **Show log**, **Tags…**, **Proxy…**, **Clone**, **Save as template** y **Move to trash**. Algunos elementos solo aparecen cuando tiene la sesión iniciada o si su rol los permite. En un perfil que alguien ha compartido con usted, **Share…** y **Transfer…** no aparecen, y **Sync…** y **Move to trash** están desactivados: solo el propietario puede usarlos.

## Exportar la lista

**⋯ > Export the list as CSV** guarda `passkeel-profiles-<date>.csv` en su carpeta Descargas, con el nombre, el grupo, las etiquetas, el estado, el proxy, el dispositivo, las notas y las fechas de cada perfil. No contiene cookies ni contraseñas.

## La papelera

Los perfiles que elimina van a la **Trash** (papelera, en Profiles en el menú) durante 30 días. Consulte [Papelera y restauración](/docs/profiles/trash).
