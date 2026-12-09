---
title: 'Instalar PassKeel'
nav: 'Instalación'
slug: getting-started/install
description: 'Requisitos del sistema, instalar PassKeel desde Microsoft Store o con winget, pasar de la versión de instalador, el servicio en segundo plano, las actualizaciones, dónde se guardan sus datos y cómo desinstalarlo.'
keywords: 'install microsoft store winget msstore 9NVJFL3XC41F setup move migrate uninstall update requirements windows 10 11 tray background service startup data folder instalar desinstalar actualizar requisitos bandeja servicio en segundo plano inicio carpeta de datos'
---

## Requisitos del sistema

| | |
|---|---|
| Sistema operativo | Windows 10 (versión 2004 o posterior) o Windows 11, de 64 bits (x64) |
| Memoria | Calcule unos 600 MB por perfil abierto; con 16 GB puede mantener muchos abiertos |
| Disco | Aproximadamente 1 GB para la app y su navegador, más sus perfiles |
| Red | Una conexión a internet para el inicio de sesión, las comprobaciones de licencia y la sincronización |
| Gráficos | Se recomienda un controlador gráfico. Las computadoras sin él (máquinas virtuales, sesiones de Escritorio remoto) funcionan con renderizado por software, más despacio |

Hay versiones para macOS y Linux previstas, aún sin fecha.

## 1. Obtener PassKeel en Microsoft Store <span id="1-get-passkeel-from-the-microsoft-store"></span>

PassKeel está en Microsoft Store. Elija la insignia **Download from the Microsoft Store** en la [página de descarga](/download) y luego **Obtener** (o **Instalar**) en la Store. Microsoft firma la app, así que Windows la instala sin advertencias, y la Store la mantiene actualizada.

También puede buscar **PassKeel** en la app Microsoft Store o instalarlo desde un terminal (PowerShell o Símbolo del sistema) con winget:

```powershell
winget install --id 9NVJFL3XC41F --source msstore
```

La primera vez que use el origen Microsoft Store, winget puede pedirle que acepte sus condiciones y el contrato de la app: responda **Y**.

## 2. Qué se instala

Una sola instalación le da la app, su servicio en segundo plano y el navegador Keel, así que no necesita nada más. PassKeel se instala solo para su usuario de Windows y **no necesita derechos de administrador**. No necesita Visual C++ Redistributable.

La ventana de la app usa WebView2, que viene con Windows 11 y con Windows 10 actualizado. Si la ventana se queda en blanco en un Windows 10 antiguo, instale **WebView2 Runtime** de Microsoft y vuelva a abrir PassKeel.

## 3. Abrir PassKeel

Abra **PassKeel** desde el menú Inicio (o elija **Abrir** en la Store).

## 4. Primer inicio

PassKeel se abre en la página de inicio de sesión. En segundo plano prepara su navegador la primera vez; si ve «Getting the browser ready… You can create profiles in a moment.» (preparando el navegador… podrá crear perfiles en un momento), espere unos segundos.

Continúe con [Crear su cuenta e iniciar sesión](/docs/getting-started/account).

## El servicio en segundo plano y el icono de la bandeja

PassKeel tiene dos partes:

- la **ventana de la app**, donde gestiona los perfiles, y
- el **servicio en segundo plano**, que ejecuta sus perfiles, la [API local](/docs/local-api) y la automatización.

Cerrar la ventana no cierra sus perfiles: PassKeel mantiene un icono en el área de notificación (bandeja del sistema). Haga clic en él, o elija **Open PassKeel** (abrir PassKeel) en su menú, para recuperar la ventana.

- El servicio en segundo plano **se inicia cuando inicia sesión en Windows** (activado de forma predeterminada), así que los scripts pueden usar la API local antes de que abra la ventana. Para desactivarlo o activarlo, use **Configuración > Aplicaciones > Inicio** de Windows y el interruptor de **PassKeel background service**.
- **Quit PassKeel** (salir de PassKeel) en el menú de la bandeja cierra la app y su servicio. Las ventanas del navegador que estén abiertas siguen abiertas.
- **Quit PassKeel completely** (salir de PassKeel por completo; Settings > Diagnostics > Background service) primero cierra todos los perfiles abiertos, guardándolos, y después detiene el servicio.

Si la ventana muestra «PassKeel isn't running. Your profiles are safe.» (PassKeel no está en ejecución. Sus perfiles están a salvo.), elija **Start PassKeel** (iniciar PassKeel).

## Actualizaciones

Microsoft Store actualiza PassKeel automáticamente, en segundo plano. Para obtener una versión nueva de inmediato, abra Microsoft Store, vaya a **Biblioteca** (o **Descargas**) y elija **Obtener actualizaciones**. Con winget: `winget upgrade --id 9NVJFL3XC41F`.

Una actualización conserva sus perfiles, sus ajustes y su inicio de sesión. Si PassKeel está en ejecución cuando llega una actualización, Windows la termina en cuanto PassKeel deja de ejecutarse, por ejemplo después de elegir **Quit PassKeel** en el menú de la bandeja, o en su próximo inicio de sesión en Windows.

El navegador tiene sus propias actualizaciones en **Settings > Browser** (ajustes > navegador). Consulte [Keel Browser y el motor](/docs/keel-browser#the-engine-inside-passkeel).

## Dónde se guardan sus datos

Todo lo que PassKeel guarda en su computadora está en `%LOCALAPPDATA%\PassKeel`: la base de datos de perfiles, los datos de navegación de cada perfil, las versiones instaladas del navegador, los registros y los ajustes. **Settings > Data and storage** (ajustes > datos y almacenamiento) muestra **Data folder** (carpeta de datos), **Profiles folder** (carpeta de perfiles) y **Logs folder** (carpeta de registros), cada una con **Show folder** (mostrar carpeta).

Las contraseñas y claves de su computadora (contraseñas de proxies, su inicio de sesión) están protegidas con la protección de datos de Windows, vinculada a su cuenta de Windows.

<div class="pk-note pk-tip">

Avanzado: defina la variable de entorno `PASSKEEL_DATA_DIR` antes de que se inicie PassKeel para guardar sus datos en otra carpeta, por ejemplo en una unidad más grande.

</div>

## Desinstalar

Use **Configuración > Aplicaciones > Aplicaciones instaladas > PassKeel > Desinstalar** en Windows, o haga clic con el botón derecho en PassKeel en el menú Inicio y elija **Desinstalar**. Con winget: `winget uninstall --id 9NVJFL3XC41F`.

<div class="pk-note pk-warning">

Antes de desinstalar, asegúrese de que todos los perfiles que quiere conservar están sincronizados con su cuenta. Desinstalar puede eliminar los datos de PassKeel en esta computadora, incluidos los perfiles guardados «Solo en esta computadora» (**Only on this computer**).

</div>

- Los perfiles sincronizados se quedan en su cuenta. Vuelva a instalar PassKeel, inicie sesión y volverán.
- Para eliminar también de la nube los perfiles sincronizados, consulte [Eliminar su cuenta](/docs/account/privacy#delete-your-account).
- Una carpeta definida con `PASSKEEL_DATA_DIR` es suya: desinstalar nunca la elimina.

## Pasar de la versión de instalador <span id="moving-from-the-setup-version"></span>

Antes de que PassKeel estuviera en Microsoft Store, se distribuía como un programa de instalación (`PassKeel-<version>-setup.exe`). Esa versión no se actualiza por sí sola a la versión de la Store. Para pasarse conservando sus perfiles:

1. **Abra la versión de instalador e inicie sesión en su propia cuenta.** Si varias cuentas de PassKeel usan este usuario de Windows, inicie sesión primero en la suya: los perfiles de la computadora que aún no están vinculados a una cuenta van a la cuenta que tiene la sesión iniciada.
2. **Deje que termine la sincronización.** La sincronización está activada de forma predeterminada mientras tiene la sesión iniciada. Espere hasta que ningún perfil siga subiéndose. Los perfiles guardados «Solo en esta computadora» no se suben; se quedan en la carpeta de datos (siguiente paso), pero si quiere una copia en su cuenta, active ahora su sincronización y deje que termine.
3. **Salga de PassKeel**: haga clic con el botón derecho en el icono de la bandeja y elija **Quit PassKeel**.
4. **Desinstale la versión de instalador**: **Configuración > Aplicaciones > Aplicaciones instaladas > PassKeel > Desinstalar**. Deje **Delete the application data** (eliminar los datos de la aplicación) **desactivado** (lo está de forma predeterminada). La versión de la Store es una app distinta, pero lee la misma carpeta de datos, `%LOCALAPPDATA%\PassKeel`, así que encuentra los perfiles que dejó allí la versión de instalador.
5. **Instale PassKeel desde Microsoft Store** (consulte el [paso 1](#1-get-passkeel-from-the-microsoft-store)).
6. **Abra PassKeel e inicie sesión** con la misma cuenta. Sus perfiles están en la lista, y los sincronizados vuelven en cualquier caso: los que no están en esta computadora se descargan al abrirlos.

<div class="pk-note pk-info">

No mantenga ambas versiones instaladas. Comparten una carpeta de datos y solo puede ejecutarse un servicio en segundo plano a la vez, así que la segunda usaría el servicio de la primera, o no se iniciaría.

</div>
