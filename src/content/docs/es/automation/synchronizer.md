---
title: 'Sincronizador de ventanas'
slug: automation/synchronizer
description: 'Refleje lo que hace en la ventana de un perfil en muchas otras: clics, escritura, desplazamiento, páginas y pestañas. Configuración, opciones, texto distinto por ventana y organización de ventanas.'
keywords: 'window synchronizer mirror actions across windows leader main window follower broadcast input sync windows arrange tile cascade type text per window sincronizador de ventanas reflejar acciones ventana principal ventanas seguidoras organizar mosaico cascada texto por ventana'
---

El sincronizador de ventanas repite lo que hace en la ventana de un perfil en las ventanas de otros perfiles. En la app se llama **Mirror actions across windows** (reflejar acciones en varias ventanas): «Do something in one window and it happens in the others.» (Haga algo en una ventana y ocurrirá en las demás.)

Usa la captura y reproducción de entrada del propio navegador Keel, así que las ventanas seguidoras reciben entrada real con poco retardo, no eventos generados por script.

## Empezar a reflejar

1. Seleccione dos o más perfiles en la lista.
2. Elija **⋯ > Mirror actions across windows…** en la barra de acciones en bloque.
3. Elija la **Main window** (ventana principal); las demás la siguen (**Follow**). Los perfiles cerrados se abren primero.
4. Configure las opciones (vea más abajo) y elija **Start mirroring** (empezar a reflejar).

Hasta 50 ventanas pueden seguir a una ventana principal.

![El diálogo del sincronizador con tres perfiles seleccionados, uno elegido como ventana principal, y las opciones de reflejo.](../../../../assets/shots/app/synchronizer-setup-detail.webp)

«What you do in the main window (clicks, scrolling, typing, pages and tabs) happens in the other windows too. The address bar, menus and pop-ups stay in the main window.» (Lo que hace en la ventana principal —clics, desplazamiento, escritura, páginas y pestañas— ocurre también en las demás ventanas. La barra de direcciones, los menús y las ventanas emergentes se quedan en la ventana principal.) Para ir a una dirección en todas las ventanas, use un enlace o el cuadro de búsqueda de la propia página, o active el reflejo de páginas y navegue en la ventana principal.

## Opciones

| Opción | Efecto |
|---|---|
| **Make the other windows the same size as the main one** (dar a las demás ventanas el mismo tamaño que la principal) | Cambia el tamaño de las ventanas seguidoras al empezar a reflejar, para que las posiciones coincidan |
| **Adjust clicks to each window's size (when sizes differ)** (ajustar los clics al tamaño de cada ventana cuando los tamaños difieren) | Escala las posiciones de los clics a cada ventana |
| **Go to the same pages as the main window** (ir a las mismas páginas que la ventana principal) | Las ventanas seguidoras navegan cuando lo hace la principal |
| **Open, close and switch tabs like the main window** (abrir, cerrar y cambiar de pestaña como la ventana principal) | Refleja las acciones con pestañas |
| **Typing delay per window** (retardo de escritura por ventana) | Cada tecla llega a cada ventana un tiempo aleatorio después, entre el retardo mínimo y el máximo (de 0 a 5000 ms) |

Cámbielas durante la ejecución con **Settings** (ajustes) en la barra de reflejo y luego **Save settings** (guardar ajustes).

## Mientras se refleja

Una barra en la parte superior indica «Mirroring *Shop DE 01* to 3 windows» (reflejando *Shop DE 01* en 3 ventanas), con el retardo entre la ventana principal y las demás, y:

- **Pause** (pausar) y **Resume** (reanudar): mientras está en pausa, lo que hace se queda en la ventana principal.
- **Type text…** (escribir texto): un texto distinto en cada ventana (vea más abajo).
- **Settings** y **Stop** (detener).

El reflejo se detiene cuando elige **Stop**, cuando se cierra la ventana principal o cuando no queda ninguna ventana seguidora. Una ventana seguidora que se cierra abandona la sesión («*name* stopped mirroring (closed)»: *nombre* dejó de reflejar, cerrada).

![La lista «Browser profiles» con una barra del sincronizador: un perfil reflejado en tres ventanas, con pausa, texto por ventana, ajustes y detener.](../../../../assets/shots/app/synchronizer-running.webp)

## Un texto distinto en cada ventana

La escritura reflejada pone el mismo texto en todas partes. Para rellenar valores distintos (nombres, direcciones, comentarios), haga clic en el campo de cada ventana y elija **Type text…**:

- Introduzca un texto por línea. «Each window types one into its selected field: the main window the first, the others the next ones, in order or at random.» (Cada ventana escribe uno en su campo seleccionado: la ventana principal el primero, las demás los siguientes, en orden o al azar.)
- **Order** (orden): **In order** (en orden) o **At random** (al azar). Marque **The main window types one too** (la ventana principal también escribe uno) si debe hacerlo.
- **Delay between characters (ms)** (retardo entre caracteres) escribe un carácter cada vez.
- Elija **Type in windows** (escribir en las ventanas).

## Organizar ventanas

Seleccione perfiles y elija **⋯ > Arrange windows…** (organizar ventanas) para ordenar sus ventanas en un monitor:

- **Tile** (mosaico): una cuadrícula en el área de trabajo del monitor (elija columnas, filas y separación),
- **Cascade** (cascada): apiladas con un desplazamiento,
- **Resize** (cambiar tamaño): el mismo tamaño para todas, conservando las posiciones.

PassKeel avisa cuando una ventana quedaría fuera de la pantalla que informa su perfil, algo que los sitios pueden notar, y mantiene las ventanas normales dentro de ella.

## Consejos

- Las ventanas totalmente tapadas por otras pueden perder entrada si se abrieron antes de empezar a reflejar; PassKeel le indica cuáles. Ciérrelas y empiece de nuevo, para que PassKeel las abra preparadas para el reflejo.
- Los sitios ven entrada real en cada ventana. Aun así, muchas acciones idénticas en varias cuentas en el mismo instante forman un patrón; añada un retardo de escritura y varíe lo que hace.

## Planes

El sincronizador está incluido en todos los planes, también en Free, con hasta 50 ventanas seguidoras.

Desde scripts: `/v1/synchronizer/start`, `/pause`, `/resume`, `/text` y `/stop`, y `POST /v1/windows/arrange`. Consulte la [referencia de endpoints](/docs/reference/api#window-synchronizer).
