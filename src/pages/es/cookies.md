---
layout: ../../layouts/LegalLayout.astro
title: Política de cookies
description: Cookies y almacenamiento del navegador que utiliza passkeel.com.
updated: 17 de diciembre de 2026
---

Esta política se aplica al **sitio web passkeel.com**. La aplicación PassKeel se rige por la [Política de privacidad](/privacy) y la página de [telemetría](/telemetry).

## Qué almacena este sitio web

| Nombre | Tipo | Finalidad | Duración |
|---|---|---|---|
| `d1_vid` | Cookie propia y almacenamiento local | Un identificador de visitante aleatorio, para distinguir a los visitantes nuevos de los recurrentes y vincular una visita con una descarga. Solo lo establece este sitio. | 1 año |
| `d1_fp`, `d1_fpd`, `d1_fp_ts` | Almacenamiento local | Una etiqueta de dispositivo seudónima calculada en su navegador (a partir de la pantalla, la zona horaria, el idioma, la tarjeta gráfica y valores similares) y su resumen legible, que se envían con los registros de descarga para distinguir dispositivos y detectar abusos. No es su identidad; cambia con el tiempo. | Se recalcula aproximadamente cada mes |
| `pk_consent` | Almacenamiento local | Recuerda su respuesta al aviso de analítica, si se muestra. | Hasta que usted lo borre |
| `pk_ref` | Almacenamiento de sesión | Solo si llega desde un enlace de uno de nuestros correos: la referencia del enlace, para que las páginas que vea durante esa visita se asocien a ese correo. En otras visitas no se guarda nada. No se registra su dirección IP. | Hasta que cierre la pestaña |

Cuando usted hace clic en una insignia **Descargar de Microsoft Store** o en el botón **Copiar** de un comando de winget (para PassKeel o Keel Browser), el sitio web envía un registro de descarga (producto, insignia de la Store o comando de winget, plataforma y los valores anteriores) a nuestro registro de descargas.

## Analítica

Este sitio utiliza **Google Tag Manager** (contenedor `GTM-WNSFJRQ8`) para ejecutar Google Analytics, y **Microsoft Clarity** (proyecto `zoqq7unzxe`) para ver cómo se usan las páginas. Un aviso le pide primero su consentimiento, y **no se carga nada a menos que usted haga clic en Aceptar**: antes de eso no se descarga ningún script de Google ni de Microsoft y no se establece ninguna cookie de analítica. Si usted acepta, estos servicios pueden establecer sus cookies, por ejemplo:

| Nombre | Establecida por | Finalidad | Duración |
|---|---|---|---|
| `_ga`, `_ga_<id>` | Google Analytics (mediante Tag Manager) | Contar las visitas y ver qué páginas resultan útiles | Hasta 2 años |
| `_clck`, `_clsk` | Microsoft Clarity | Reconocer a un visitante recurrente y agrupar las páginas vistas en una sesión, para ver dónde confunden las páginas a los usuarios (clics, desplazamiento y grabaciones de sesión anonimizadas; el texto que se escribe en los formularios se oculta) | Hasta 1 año (`_clsk`: 1 día) |

Si usted acepta, los clics de descarga también se registran como un evento de analítica (el producto y la página en la que hizo clic). Para cambiar de opinión, borre los datos de este sitio en su navegador; el aviso volverá a aparecer.

Clarity nunca se carga en la [comprobación de huella digital](/fingerprint-check), que no carga ninguna analítica, ni en las páginas que muestran los datos de su cuenta (cuenta, gestión de la suscripción, página de agradecimiento y páginas de administración). El tratamiento de los datos de Clarity por parte de Microsoft se describe en la [Declaración de privacidad de Microsoft](https://privacy.microsoft.com/privacystatement).

## Sus opciones

Usted puede eliminar las cookies y los datos del sitio en los ajustes de su navegador en cualquier momento, o bloquearlos. El sitio funciona sin ellos; en ese caso, los registros de descarga se envían sin identificador de visitante ni etiqueta de dispositivo.
