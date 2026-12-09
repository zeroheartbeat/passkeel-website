---
title: 'Perfiles en otras computadoras'
nav: 'En otras computadoras'
slug: profiles/other-computers
description: 'Un perfil conserva su identidad, incluida su tarjeta gráfica, cuando se abre en otra de sus computadoras o en la de un compañero de equipo. Qué cambia, qué no cambia y qué comprobar.'
keywords: 'other computer different hardware gpu graphics card identity laptop desktop vm remote desktop teammate move profile fit this monitor screen operating system otra computadora hardware distinto tarjeta gráfica identidad portátil escritorio remoto compañero monitor pantalla sistema operativo'
---

Con la [sincronización en la nube](/docs/sync/how-it-works), el mismo perfil puede abrirse en su computadora de escritorio, en su portátil o en la computadora de un compañero de equipo. Los sitios deberían ver **el mismo dispositivo** cada vez, así que un perfil conserva su identidad dondequiera que se abra.

## Lo que no cambia

Todo lo que hay en la [huella digital](/docs/profiles/fingerprint) del perfil viaja con él y no cambia en otra computadora: la identidad del navegador, la pantalla, los valores de hardware, las fuentes, la zona horaria, los idiomas, la ubicación y la **tarjeta gráfica** que declara. Sus cookies, inicios de sesión, pestañas y datos de extensiones también le acompañan.

## Otra tarjeta gráfica

Cuando la otra computadora tiene una tarjeta gráfica de otro fabricante (por ejemplo NVIDIA en lugar de Intel), o ningún controlador gráfico (una máquina virtual o una sesión de Escritorio remoto), el perfil se abre igualmente y **sigue declarando su propia tarjeta gráfica**. PassKeel se lo indica:

> This profile was made on a computer with Intel GPU and this one has NVIDIA GPU. The profile still shows its Intel GPU to websites, but canvas, WebGL and WebGPU drawings come from this computer's GPU and come out a little different from before.

(Este perfil se creó en una computadora con GPU Intel y esta tiene GPU NVIDIA. El perfil sigue mostrando su GPU Intel a los sitios web, pero los dibujos de canvas, WebGL y WebGPU proceden de la GPU de esta computadora y salen un poco distintos que antes.)

Lo que significa en la práctica:

- Los nombres y los identificadores no cambian; los sitios que leen el nombre de la tarjeta gráfica ven el de siempre.
- Los píxeles de los dibujos fuera de pantalla proceden del hardware real, así que un sitio que compara el resultado exacto de un dibujo con el de la semana pasada puede ver una pequeña diferencia, como ocurriría tras actualizar un controlador.
- Sin controlador gráfico, las páginas también se dibujan más despacio.

<div class="pk-note pk-tip">

Abra los perfiles más importantes casi siempre en el mismo tipo de computadora, y use otras computadoras solo de vez en cuando. Si trabaja por Escritorio remoto, abra los perfiles en la propia computadora cuando pueda, para que se use la tarjeta gráfica real.

</div>

Esto requiere el navegador Keel r4 o posterior, que incluyen las versiones actuales de PassKeel. Con una versión anterior del navegador, PassKeel se niega a abrir el perfil en un hardware gráfico distinto y le pide que actualice el navegador (**Settings > Browser**, ajustes > navegador).

## Otro sistema operativo

Un perfil solo se abre en una computadora con el sistema para el que se creó: un perfil Windows no puede abrirse en un Mac, donde las fuentes, los gráficos y las barras de desplazamiento lo delatarían. PassKeel indica cuáles de sus computadoras pueden abrirlo: «Computers of yours that can open it: …» (sus computadoras que pueden abrirlo: …).

Los perfiles macOS pueden abrirse en Windows (con las salvedades sobre fuentes y gráficos de [Ajustes de la huella digital](/docs/profiles/fingerprint#operating-system-device)).

## Otro monitor

El perfil conserva su tamaño de pantalla. Si el monitor de la computadora nueva es más pequeño, una ventana maximizada puede no llenar la pantalla que declara el perfil, o llenar más. Si va a usar el perfil sobre todo en la computadora nueva, elija **Fit this monitor** (ajustar a este monitor) en la pestaña Fingerprint: adopta el tamaño y la escala de este monitor y no cambia nada más.

## Computadoras con dos tarjetas gráficas

Los portátiles con gráficos integrados y dedicados pueden elegir cuál usa el navegador: **Settings > Browser > Graphics processor** (procesador gráfico), **High performance** (alto rendimiento) o **Power saving** (ahorro de energía). Se aplica a los perfiles que se abran a partir de entonces. Manténgalo igual que cuando creó sus perfiles.

## Abrir un perfil en otra computadora

Consulte [Traspaso entre computadoras](/docs/sync/hand-over) para saber qué ocurre cuando el perfil sigue abierto en la primera computadora.
