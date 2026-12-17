---
title: 'Grabadora, ejecuciones y programaciones'
nav: 'Grabadora, ejecuciones, programaciones'
slug: automation
description: 'Grabe lo que hace en un perfil, edite los pasos, ejecútelos en muchos perfiles con variables CSV y programe ejecuciones, sin escribir código.'
keywords: 'automation no-code recorder recording steps run runs csv variables schedule cron rpa repeat loop screenshot extract concurrency human-like automatización sin código grabadora grabación pasos ejecución ejecuciones variables programación repetir captura de pantalla simultaneidad humano'
---

La pantalla **Automation** (automatización, <kbd>Ctrl</kbd>+<kbd>4</kbd>) automatiza el trabajo repetitivo en el navegador sin código: grábelo una vez en un perfil y ejecútelo después en muchos. Tiene tres pestañas: **Recordings** (grabaciones), **Runs** (ejecuciones) y **Schedules** (programaciones).

Si prefiere el código, todo lo que hay aquí también está en la [API local](/docs/local-api), y puede controlar los perfiles con [Puppeteer, Playwright o Selenium](/docs/automation/connect).

## Grabar

1. Elija **Record in a profile** (grabar en un perfil).
2. Elija el **Profile** (perfil). Un perfil cerrado se abre primero («PassKeel opens it, then starts recording»: PassKeel lo abre y empieza a grabar).
3. Dé un **Name** (nombre) a la grabación, por ejemplo «Revisión diaria de pedidos».
4. Opcional: marque **Record pauses as waits** (grabar las pausas como esperas) para conservar su tiempo de reflexión como pasos de espera.
5. Elija **Open and record** (abrir y grabar), o **Start recording** (empezar a grabar) si el perfil ya está abierto.
6. Trabaje en la ventana del perfil como siempre: «Clicks, typing, keys, scrolling and tabs become steps.» (Los clics, lo que escribe, las teclas, el desplazamiento y las pestañas se convierten en pasos.) La barra de grabación muestra cada paso a medida que se captura.
7. Elija **Stop and save** (detener y guardar) o **Discard** (descartar).

![La página Automation con una barra de grabación que muestra los pasos capturados en directo en un perfil abierto.](../../../../assets/shots/app/automation-recorder.webp)

## Editar los pasos

Elija **Edit** (editar) en una grabación para abrir el editor de pasos. Cada paso se lee como una frase, por ejemplo *Go to* `shop.example.com/login`, *Type* "{{email}}" in "Email", *Click* "Sign in".

- Cambie los campos de un paso seleccionándolo; mueva los pasos arriba o abajo; elimínelos.
- **Add step** (añadir paso) inserta uno nuevo. Marque un paso como **Optional** (opcional) para que un fallo no detenga la ejecución.
- **Edit as JSON** (editar como JSON) muestra toda la grabación como JSON; PassKeel la comprueba al guardar. **Back to steps** (volver a los pasos) vuelve al formulario.

Pasos disponibles:

| Paso | Qué hace |
|---|---|
| **Go to** | Abre una dirección en la pestaña actual |
| **Open a new tab** | Abre una pestaña, opcionalmente con una dirección |
| **Click** | Hace clic en un elemento (por selector CSS) o en una posición; doble clic con «Clicks: 2» |
| **Type** | Escribe texto en un elemento |
| **Press a key** | Pulsa una tecla, con teclas mantenidas (por ejemplo Ctrl+A) |
| **Wait** | Espera un número de milisegundos |
| **Wait for an element** | Espera hasta que aparece un elemento o hasta que desaparece |
| **Wait for the page** | Espera a que termine una navegación |
| **Scroll** | Desplaza la página o un elemento |
| **Choose an option** | Elige una opción de una lista desplegable |
| **Switch tab** | Cambia de pestaña por número o por parte de su dirección |
| **Close the tab** | Cierra la pestaña actual |
| **Take a screenshot** | Guarda una captura de pantalla en la ejecución |
| **Read text** | Lee el texto de un elemento en una variable |
| **If an element exists** | Ejecuta una lista de pasos si existe y otra si no existe |
| **Repeat** | Repite pasos un número de veces o para cada fila del CSV |

![El editor de pasos con pasos como ir a la página de inicio de sesión, escribir la variable de correo, hacer clic en «Sign in» y tomar una captura de pantalla.](../../../../assets/shots/app/automation-steps.webp)

### Variables

Escriba `{{name}}` en el texto o la dirección de un paso para rellenarlo en el momento de la ejecución, por ejemplo `{{email}}` o `https://shop.example.com/orders/{{orderId}}`. Los valores proceden de un archivo CSV al ejecutar la grabación. Los pasos **Read text** también guardan valores en variables para pasos posteriores.

## Ejecutar en varios perfiles

Elija **Run** (ejecutar) en una grabación. El diálogo tiene dos pasos.

**1. Perfiles.** Filtre por grupo o etiqueta, busque y seleccione los perfiles (**Select all shown**, seleccionar todos los mostrados, ayuda). O deje que el CSV los elija (vea más abajo).

**2. Datos y opciones.**

- **Variables (CSV)**: pegue o use **Load a file** (cargar un archivo). «First line: column names. Row 1 goes to the first profile, row 2 to the second…» (Primera línea: nombres de columna. La fila 1 va al primer perfil, la fila 2 al segundo…) **Match rows** (asignar filas): **In order** (en orden) o **By the "profile" column (name or id)** (por la columna «profile», nombre o id). PassKeel avisa si la grabación usa una variable que el CSV no tiene.
- **At the same time** (a la vez): cuántos perfiles se ejecutan en paralelo (su plan fija el máximo; vea más abajo).
- **Waits** (esperas): un tiempo aleatorio entre dos valores, **Wait between profiles** (espera entre perfiles), **Wait between steps** (espera entre pasos) y **Wait between keys** (espera entre teclas), en milisegundos.
- **Move the mouse like a person** (mover el ratón como una persona), **Open closed profiles** (abrir perfiles cerrados), **Close the profiles it opened** (cerrar los perfiles que abrió), **Screenshot when a step fails** (captura de pantalla cuando falla un paso).

Elija **Start run** (iniciar ejecución). Las ejecuciones usan una entrada del navegador real y de confianza, con tiempos similares a los humanos, en una pestaña por perfil.

## Ejecuciones

La pestaña **Runs** muestra las ejecuciones con su **Status** (estado: Waiting, Running, Finished, Failed, Cancelled; en espera, en curso, terminada, fallida, cancelada) y su resultado («4 done, 1 failed, 0 skipped of 5»: 4 hechos, 1 fallido, 0 omitidos de 5). Abra una ejecución para ver el resultado de cada perfil, el paso en el que falló y el error, **Show log** (mostrar registro) para su registro de pasos y **Screenshots** (capturas de pantalla). **Cancel run** (cancelar ejecución) detiene los perfiles en su siguiente paso; **Delete run** (eliminar ejecución) quita una ejecución terminada con sus registros y capturas.

![Detalle de una ejecución: cuatro perfiles terminados y uno fallido, con el error del paso fallido y un registro.](../../../../assets/shots/app/automation-run-result.webp)

## Programaciones

Una programación ejecuta una grabación a horas fijas «while PassKeel is running» (mientras PassKeel está en ejecución). Elija **New schedule** (nueva programación) y después:

- **When** (cuándo): **At an interval** (a intervalos: cada *n* minutos, horas o días) o **Custom times** (horas personalizadas: una expresión cron, minuto hora día mes día-de-la-semana, en hora local).
- Los perfiles y las opciones, como en una ejecución.
- **If PassKeel wasn't running** (si PassKeel no estaba en ejecución) a la hora programada: **Run once when it starts (within a day)** (ejecutar una vez al iniciarse, dentro del mismo día) o **Skip the missed time** (omitir la hora perdida).

La pestaña **Schedules** muestra la próxima y la última ejecución de cada programación, un interruptor **On** (activado), **Run now** (ejecutar ahora; la próxima hora se mantiene como estaba prevista), **Edit…** y eliminar. Al eliminar una grabación se eliminan sus programaciones; sus ejecuciones anteriores se quedan en la lista.

<div class="pk-note pk-tip">

Las programaciones se ejecutan en el servicio en segundo plano de PassKeel, que sigue funcionando cuando cierra la ventana. Mantenga el servicio en segundo plano iniciándose con Windows (en Windows, **Configuración > Aplicaciones > Inicio**, **PassKeel background service**, activado de forma predeterminada) para que las programaciones sobrevivan a un reinicio.

</div>

## Límites del plan

La grabadora, las ejecuciones y las programaciones están en Pro, Team y Scale (en Free y Solo, PassKeel muestra qué hacen y qué plan las incluye). Los límites son los mismos en esos planes:

| | Pro, Team y Scale |
|---|---|
| Perfiles a la vez en una ejecución | Hasta 50 |
| Programaciones | Hasta 200 |

Las programaciones creadas siguen guardadas tras pasar a un plan sin ellas, pero no se ejecutan, e indican por qué. La API local con una clave de API (y, con ella, Puppeteer, Playwright, Selenium y los SDK) está desde Solo; el sincronizador de ventanas, en todos los planes.

Los perfiles de una ejecución siguen contando para el límite de perfiles de su plan como cualquier otro. Consulte [Planes y límites](/docs/account/plans).

## Buenas prácticas

- Empiece con una ejecución en dos o tres perfiles antes de ejecutarla en cientos.
- Prefiera **Wait for an element** a las esperas fijas: las páginas cargan a velocidades distintas a través de proxies distintos.
- La automatización debe respetar las reglas de cada sitio y nuestra [política de uso aceptable](/aup). PassKeel no resuelve CAPTCHA ni incluye scripts para crear cuentas en masa.
