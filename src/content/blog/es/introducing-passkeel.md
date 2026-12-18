---
title: 'Le presentamos PassKeel: muchos perfiles de navegador, cada uno su propio dispositivo'
description: 'PassKeel es una app para Windows que ejecuta muchos perfiles de navegador aislados sobre Keel, nuestro motor basado en Chromium. Qué hace hoy y qué no promete.'
date: 2026-11-05
tags: ['anuncios', 'producto']
---

Hoy abrimos PassKeel a todo el mundo: una aplicación para Windows con la que puede usar muchos perfiles de navegador en paralelo. Si gestiona varias tiendas en línea, cuentas de redes sociales de clientes, revisiones de anuncios en distintas regiones o matrices de pruebas, ya conoce el problema: los inicios de sesión y las cookies se cruzan entre cuentas, y cambiar a mano de navegador, contenedor y proxy es lento y propenso a errores.

PassKeel da a cada cuenta su propio **perfil**: su almacenamiento, sus cookies, su caché, sus extensiones y su proxy, además de una identidad de dispositivo propia y coherente. Abre un perfil con un clic, y se ejecuta en su propia ventana de navegador.

## Construido sobre nuestro propio motor

Cada perfil se ejecuta en **Keel**, un navegador basado en Chromium que compilamos nosotros mismos (actualmente sobre Chromium 160). Esto importa por una razón: los ajustes que presenta un perfil (user agent, Client Hints, pantalla, GPU, fuentes, zona horaria, idiomas y más) se aplican *dentro del motor*, antes de que cargue la primera página, en cada frame y en cada worker. No los inyecta después una extensión ni las sobrescrituras de DevTools, y conectar sus scripts de automatización no los cambia.

## Lo que obtiene hoy

- **Perfiles de navegador** con grupos, etiquetas, notas, plantillas, acciones en bloque, una papelera de 30 días e importación desde CSV, Excel o la exportación de otra aplicación.
- **Huellas digitales** generadas como un único dispositivo coherente, acordes con la versión del navegador y estables en cada inicio y en cada computadora.
- **Proxies**: HTTP, HTTPS y SOCKS5, con nombres, verificaciones (IP de salida, ubicación, ISP, latencia) y una zona horaria, un idioma y una geolocalización que siguen al proxy.
- **Sincronización cifrada** entre sus computadoras, activada de forma predeterminada mientras tenga la sesión iniciada, con traspaso automático: si abre un perfil en su portátil, primero se guarda y se cierra en su computadora de escritorio.
- **Equipos**: roles, puestos, permisos por perfil, uso compartido con otras cuentas y transferencias.
- **Automatización**: una API local con SDK para Python y Node.js, conexión con Puppeteer, Playwright y Selenium, una grabadora sin código con programaciones y un sincronizador de ventanas.

El plan Free incluye 5 perfiles con el navegador antidetección, proxies, extensiones y Mails. Los planes de pago empiezan en 7 US$ al mes por 50 perfiles, con sincronización cifrada y API local; consulte los [precios](/pricing).

## Lo que no prometemos

No afirmamos que PassKeel vuelva a nadie «indetectable», ni prometemos que los sitios no vayan a bloquear sus perfiles. Lo que hacemos es mantener los perfiles separados y hacer que cada uno presente un único dispositivo, normal y coherente. Cómo use varias cuentas depende de las normas de cada sitio y de nuestra [política de uso aceptable](/aup), que prohíbe el fraude, el robo de cuentas, el spam, el acoso y la evasión de bloqueos con esos fines.

## Empiece gratis

[Descargue PassKeel para Windows](/download) desde Microsoft Store, cree una cuenta gratuita en la aplicación y siga la [guía de primeros pasos](/docs/getting-started). ¿Preguntas o problemas? [Escríbanos](/contact). Lo leemos todo.
