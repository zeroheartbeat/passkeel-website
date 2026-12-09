---
title: 'Crear un paquete de diagnóstico'
nav: 'Paquete de diagnóstico'
slug: troubleshooting/support-bundle
description: 'Cree un paquete de diagnóstico (un zip con registros y datos del sistema): qué contiene, qué no se incluye nunca y cómo enviárnoslo.'
keywords: 'support bundle diagnostics logs zip send to support contact help crash report system info paquete de diagnóstico registros enviar a soporte contacto ayuda informe de fallos información del sistema'
---

Un paquete de diagnóstico es un archivo zip con los registros y los datos del sistema que necesitamos para averiguar qué ha fallado. PassKeel lo crea en su computadora y **nunca lo sube**: usted decide si lo envía.

## Crear uno

1. Abra **Settings > Diagnostics** (ajustes > diagnóstico) y busque **Support** (soporte).
2. Opcional: describa el problema en **What happened? (optional)** (¿qué ha ocurrido?, opcional). Se guarda en el paquete.
3. Elija **Create support bundle** (crear paquete de diagnóstico).
4. Elija **Show in folder** (mostrar en la carpeta) para encontrar el archivo.

Los paquetes se guardan en `%LOCALAPPDATA%\PassKeel\support\`, con el nombre `PassKeel-support-YYYYMMDD-HHMMSS.zip`. PassKeel conserva los 5 más recientes y elimina los más antiguos.

![La tarjeta del paquete de diagnóstico con los archivos que contiene un paquete y lo que no se incluye nunca.](../../../../assets/shots/app/support-bundle.webp)

## Qué se incluye

**What's included** (qué se incluye) en la app lista los archivos. En resumen:

- los registros de PassKeel y los registros del navegador de los perfiles usados recientemente,
- `system.json`: la versión de Windows, la memoria, los gráficos, las versiones de PassKeel y del motor,
- el registro de actividad local,
- para hasta 10 perfiles: su estado técnico (estado, versión del motor, estado de sincronización, los últimos errores), identificados por su ID,
- los informes de fallos, solo por nombre y tamaño.

## Lo que nunca se incluye

- Nada de lo que hay dentro de un perfil: cookies, contraseñas guardadas, historial, almacenamiento
- El contenido de los volcados de fallos
- Los nombres, las notas, las etiquetas y las páginas de inicio de los perfiles
- Las direcciones, los nombres de usuario y las contraseñas de los proxies
- Las claves de API, el almacén de credenciales, las claves de la cuenta y los tokens de sesión
- La dirección de correo de su cuenta

## Enviarlo

Envíe el paquete por correo a [support@passkeel.com](mailto:support@passkeel.com) indicando qué estaba haciendo y qué esperaba que ocurriera. Incluya **Settings > About > Copy version details** (ajustes > acerca de > copiar los detalles de la versión) si no puede crear un paquete. Consulte la página de [Soporte](/support) para conocer otras formas de contactarnos.
