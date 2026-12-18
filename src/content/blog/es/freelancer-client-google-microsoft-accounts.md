---
title: 'Freelance para varios clientes: un perfil por cliente para sus cuentas de Google y Microsoft'
description: 'Si sus clientes le dan sus propias cuentas de Google Workspace o Microsoft 365, un perfil de PassKeel por cliente acaba con las confusiones de cuentas.'
date: 2026-12-12
tags: ['guides', 'security']
---

Quien trabaja como freelance colecciona cuentas igual que otros coleccionan tarjetas de fidelidad. Un cliente le incluye en su Google Workspace y usted recibe una dirección con su dominio. Otro le añade a su inquilino de Microsoft 365 para Teams y SharePoint. Un tercero solo comparte una carpeta de Google Drive con su Gmail personal. Y en medio de todo eso están su correo profesional, su herramienta de facturación y sus cuentas personales.

Este artículo es para diseñadores, desarrolladores, redactores, consultores y asistentes virtuales que trabajan así. Muestra una organización sencilla en PassKeel: un perfil de navegador por cliente, para que las cuentas de cada cliente vivan en su propio espacio y nunca se mezclen con las de otros.

## El problema de un navegador con muchas cuentas

Google y Microsoft permiten iniciar sesión en varias cuentas en un mismo navegador. Funciona hasta que deja de funcionar:

- **Se abre la cuenta equivocada.** Hace clic en el enlace a un documento de un cliente y se abre con su otra cuenta, que no tiene acceso. Se pide acceso a sí mismo, cambia de cuenta o abre una ventana privada.
- **«Iniciar sesión con Google» elige la cuenta equivocada.** La herramienta de un cliente le ofrece entrar con la última cuenta que vio, que quizá sea de otro cliente.
- **Los inquilinos de Microsoft se enredan.** Teams, Outlook en la web y SharePoint recuerdan cada uno un inquilino, y pasar de un cliente a otro supone cerrar sesión y volver a entrar, a veces con una nueva petición de 2FA cada vez.
- **Los archivos acaban en el sitio equivocado.** Las descargas, la lista de archivos recientes y el historial mezclan a todos los clientes, igual que lo que pegue o suba por error.

Nada de esto es dramático, pero cuesta unos minutos varias veces al día, y lo último puede costarle la confianza de un cliente.

## Un perfil por cliente

Un **perfil** de PassKeel es un navegador aparte, con sus propias cookies, historial, inicios de sesión guardados, extensiones y proxy. Lo que haga en un perfil nunca aparece en otro. Así que la solución es sencilla: dé a cada cliente un perfil e inicie sesión en sus cuentas solo allí.

Para crear uno, abra **Browser profiles** y elija **New browser profile** (o pulse <kbd>N</kbd>). Solo el nombre es obligatorio. Algunas decisiones merecen la pena desde el principio:

- **Name**: un nombre fácil de buscar, por ejemplo `Cliente – Acme` o `Acme (M365)`.
- **Group**: un grupo por cliente va bien si un cliente necesita más de un perfil, por ejemplo uno para su Workspace y otro para el panel de una tienda al que le dieron acceso. Si no, use un grupo `Clientes` y guarde los perfiles personales en otro.
- **Tags**: tantas como quiera, por ejemplo `google`, `m365`, `iguala`.
- **Proxy**: la mayoría de los freelance no lo necesitan. Sin proxy, un perfil usa su propia conexión, que es la que ya conocen los sistemas de inicio de sesión de sus clientes. Use un proxy solo si un cliente le pide conectarse desde una dirección que le haya dado.

Después elija **Create and open**, inicie sesión en la cuenta de Google o Microsoft del cliente en la ventana que se abre, y listo. La próxima vez, ese perfil se abre con la sesión ya iniciada, y los demás perfiles se quedan al margen.

## Detalles que ahorran tiempo cada día

**Páginas de inicio.** En la pestaña **General** del perfil, bajo **When it opens**, la opción predeterminada es **Continue where I left off**: recupera las pestañas de la última vez. Si prefiere un conjunto fijo, elija **Open start pages** y escríbalas, una por línea: el correo del cliente, el calendario, un tablero de proyecto y una carpeta compartida. Cada vez que abra ese cliente, tendrá las mismas páginas.

**Notas.** Las notas de un perfil se muestran al pasar el ratón sobre su nombre en la lista. Úselas para lo que de otro modo buscaría en su correo: quién es su contacto, en qué proyecto está, cuándo termina el contrato. No ponga contraseñas; el inicio de sesión y la 2FA de sus cuentas siguen como el cliente los configuró.

**Extensiones por cliente.** Algunos clientes le piden usar su gestor de contraseñas o un control de horas. Añádalo una vez a la biblioteca **Extensions** y asígnelo al perfil o al grupo de ese cliente, para que solo se cargue allí. Así, el gestor de contraseñas de un cliente solo ve los sitios de ese cliente.

**Búsqueda.** En la pantalla Browser profiles, pulse <kbd>/</kbd> o <kbd>Ctrl</kbd>+<kbd>F</kbd> y escriba parte de un nombre, una nota o una etiqueta. Con quince clientes, es más rápido que desplazarse.

## Proteger las cuentas de clientes en su ordenador

Sus clientes le confían el acceso a sus sistemas. Algunos hábitos ayudan a merecer esa confianza:

- **Bloquee los perfiles con acceso real.** Active **Lock with PIN** en la pestaña **Security** del perfil. Sus cookies e inicios de sesión guardados se cifran, y abrirlo requiere su PIN. Una vez introducido, PassKeel no lo vuelve a pedir durante 5 minutos, así que no estorba cuando abre varios. Úselo para cuentas de administrador, acceso a facturación y todo lo que tenga dinero detrás.
- **Oculte lo que otros no deben ver.** Si alguien más usa su ordenador de vez en cuando, los perfiles ocultos no aparecen en la lista hasta que introduce su PIN. Consulte [Bloquear y ocultar perfiles en ordenadores compartidos](/es/blog/lock-and-hide-profiles-on-shared-computers).
- **Siga las reglas del cliente.** Si un cliente exige un dispositivo gestionado o una VPN de empresa para acceder a sus sistemas, un perfil de navegador no cambia eso. PassKeel mantiene las cuentas separadas en su ordenador; no sustituye la seguridad del cliente.

## Cuando termina un proyecto

Aquí los perfiles separados vuelven a compensar. Cuando termina un contrato:

1. Cierre sesión en las cuentas del cliente en ese perfil y avise al cliente para que retire su acceso por su parte.
2. Seleccione el perfil y elija **Move to trash**. Se puede restaurar durante 30 días si el cliente vuelve con un pequeño cambio.
3. Cuando esté seguro, elija **Delete forever** en la papelera. Sus cookies, inicios de sesión y datos de navegación se borran de su ordenador y, si usa la sincronización, también de la nube de su cuenta.

Sin cookies perdidas en su navegador de cada día, sin pestañas antiguas de clientes en el historial, sin «¿qué cuenta era esa?» seis meses después.

## Lo que PassKeel no hace

Para que los límites queden claros: PassKeel no guarda ni rellena las contraseñas de sus clientes, no gestiona su 2FA y no es una VPN. No le oculta del sistema de inicio de sesión de un cliente, y no debería quererlo: el cliente debe saber siempre quién usa su cuenta. Simplemente mantiene las sesiones de cada cliente en su propio navegador, para que la cuenta con la que ha iniciado sesión sea siempre la que quería.

## ¿Cuántos perfiles necesita?

Cuente sus clientes, sume uno o dos para usted y compare con los [Precios](/es/pricing). El plan Free admite 5 perfiles, suficiente para un freelance con tres o cuatro clientes habituales; Solo admite 50 y añade la sincronización cifrada. Todos los planes incluyen el navegador antidetección, los proxies, las extensiones y Mails.

Si además quiere separar su navegación profesional y personal en el mismo portátil, [Trabajo y vida personal en un solo portátil](/es/blog/work-and-personal-on-one-laptop) trata esa parte.

## Para empezar

[Descargue PassKeel](/es/download) desde Microsoft Store y siga [Su primer perfil](/es/docs/getting-started/first-profile). Cree un perfil para el cliente cuyo cambio de cuentas le moleste más, y vea cómo va la semana.
