---
title: 'Páginas de inicio y sesiones'
nav: 'Páginas de inicio'
slug: profiles/start-pages
description: 'Elija si un perfil continúa donde lo dejó o abre páginas de inicio fijas, y cómo viajan las sesiones con la sincronización.'
keywords: 'start pages continue where I left off restore session tabs when it opens startup urls páginas de inicio continuar donde lo dejé restaurar sesión pestañas al abrir'
---

Cada perfil decide qué muestra al abrirse. Configúrelo en la pestaña **General** del editor, en **When it opens** (al abrirse).

## Continuar donde lo dejó (predeterminado)

**Continue where I left off** (continuar donde lo dejé) vuelve a abrir las ventanas y pestañas de la última vez. Funciona tanto si cerró usted mismo la ventana del navegador como si usó **Close** (cerrar) en PassKeel, y es el valor predeterminado de todos los perfiles.

Como las ventanas y pestañas abiertas forman parte de los datos sincronizados del perfil, «continuar» también funciona en sus otras computadoras: abra el perfil en su portátil y tendrá las pestañas que dejó en su computadora de escritorio.

## Abrir páginas de inicio

Elija **Open start pages** (abrir páginas de inicio) y escriba las direcciones en **Start pages** (páginas de inicio), una por línea:

```
https://sellercentral.amazon.de
https://mail.example.com
```

Cada vez que se abre el perfil, abre estas páginas, independientemente de lo que estuviera abierto antes.

<div class="pk-note pk-tip">

Con **Continue where I left off**, las páginas de inicio que haya introducido se usan igualmente una vez: en la primerísima apertura del perfil, cuando aún no hay ninguna sesión que restaurar. Resulta práctico para los perfiles creados a partir de una plantilla o de una importación.

</div>

## La primera apertura de un perfil nuevo <span id="the-first-open-of-a-new-profile"></span>

Un perfil de navegador nuevo sin páginas de inicio propias abre la primera vez la [comprobación de huella digital de PassKeel](/fingerprint-check), para que vea lo que ven los sitios web (su dispositivo, ubicación, zona horaria e idiomas) antes de iniciar sesión en ninguna parte. A partir de la segunda apertura, el perfil sigue su ajuste **When it opens** (al abrirse) como de costumbre. Las ejecuciones de automatización nunca abren la comprobación.

## Consejos

- Los perfiles importados conservan las páginas de inicio del archivo de importación.
- Las plantillas conservan las páginas de inicio, así que todos los perfiles creados a partir de una plantilla empiezan en las mismas páginas.
- Desde scripts: el campo `onOpen` del perfil es `restore` o `startPages`, y `startUrls` contiene la lista. Consulte la [referencia de endpoints](/docs/reference/api#profiles).
