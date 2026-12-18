# Translation glossary (German, French, Spanish)

Use these terms everywhere (site copy, docs, blog) so the product reads the same on every page. They match the
home page and the shared UI strings (`de.ts`, `fr.ts`). When the app's own UI uses a different word for a button or
menu, quote the app's label exactly.

## Tone

- **German:** formal "Sie" (Ihr, Ihnen), never "du". Natural, plain sentences; split long English sentences.
  Use „…“ quotes, `–` (en dash with spaces) for asides, decimal comma (`0,6 ms`), thousands dot (`1.000`),
  `−75 %` with a space before `%`.
- **French:** "vous" throughout. Natural, not word-for-word. Use «  » with narrow no-break spaces
  (U+202F) inside, and a narrow no-break space before `: ; ? !`. Decimal comma (`0,6 ms`), thousands with a narrow
  no-break space (`1 000`), `−75 %`.
- Short and concrete, like the English. Keep the meaning, not the word order.

## Never translate

PassKeel, Keel, Keel Browser, Keel Engine, Microsoft Store, winget, Chromium, Windows, macOS, Linux, Polar, Memory
Saver, Gemini, Lens, Shopping, Privacy Sandbox Topics, Client Hints, WebGL, WebGPU, CDP, WebDriver, Puppeteer,
Playwright, Selenium, SDK, API names, plan names (**Free, Solo, Pro, Team, Scale**), code, commands, file names,
URLs, e-mail addresses, keyboard keys.

## Banned in every language

"Delta1" (any form), "preview", "trial", and their translations: **de** Vorschau, Testversion, Beta;
**fr** aperçu, version d'essai, essai (also "essai gratuit"); **es** vista previa, versión de prueba, prueba gratuita,
beta. Plain Spanish "prueba" (a test, a proof) is allowed: "QA y pruebas", "nuestra prueba de 12 minutos". Say what is true instead ("kostenlos für 5 Profile",
"gratuit jusqu'à 5 profils", "gratis hasta 5 perfiles"; a call to action is "Empiece gratis"). `npm run check:i18n` flags these.

## Prices

Stay in US dollars, written as in English but with the local number format: German `5 $`, `39 $`; French `5 $`,
`39 $`. Never convert to euros.

## Terms

| English | German | French |
|---|---|---|
| browser profile | Browserprofil (n.) | profil de navigateur (m.) |
| profile | Profil | profil |
| profile manager | Profilmanager | gestionnaire de profils |
| fingerprint | Fingerprint (m.; "Fingerabdruck" only when explaining) | empreinte (f.) (empreinte numérique when explaining) |
| device / device identity | Gerät / Geräteidentität | appareil / identité d'appareil |
| consistent (fingerprint) | stimmig | cohérent(e) |
| isolated | isoliert | isolé |
| proxy / proxies | Proxy / Proxys (Duden plural) | proxy / proxys |
| proxy library | Proxy-Bibliothek | bibliothèque de proxys |
| proxy check | Proxy-Prüfung | vérification du proxy |
| exit location | Ausgangsstandort | localisation de sortie |
| sync (noun) | Sync (m.) / Synchronisierung | synchronisation (synchro in tight space) |
| to sync | synchronisieren | synchroniser |
| encrypted sync | verschlüsselter Sync | synchronisation chiffrée |
| hand-over | Übergabe | passage de relais |
| "Only on this computer" (setting) | „Nur auf diesem Computer“ | «  Uniquement sur cet ordinateur  » |
| version (saved copy) | Version | version |
| team | Team | équipe |
| seat | Platz (Plätze) | siège |
| role (owner, admin, manager, member) | Rolle (role names stay English as in the app) | rôle (role names stay English) |
| workspace (team area) | Workspace / Arbeitsbereich | espace de travail |
| "one calm workspace" (tagline) | ein Arbeitsplatz | un seul espace de travail |
| share / sharing | teilen / Freigabe | partager / partage |
| transfer | Übertragung | transfert |
| permissions | Rechte | droits |
| lock (PIN) | PIN-Sperre, sperren | verrouillage par PIN, verrouiller |
| PIN-locked profile | Profil mit PIN-Sperre | profil verrouillé par PIN |
| hide / hidden | ausblenden / ausgeblendet | masquer / masqué |
| trash | Papierkorb | corbeille |
| template | Vorlage | modèle |
| group / tag | Gruppe / Tag | groupe / étiquette |
| bulk actions | Massenaktionen | actions groupées |
| import / export | Import, importieren / Export, exportieren | import, importer / export, exporter |
| activity log / audit log | Aktivitätsprotokoll / Audit-Protokoll | journal d'activité / journal d'audit |
| support bundle | Support-Paket | paquet de diagnostic |
| automation | Automatisierung | automatisation |
| window synchronizer | Fenster-Synchronizer | synchroniseur de fenêtres |
| recorder (no-code) | Recorder (No-Code-Recorder) | enregistreur (sans code) |
| run (automation) | Ausführung | exécution |
| schedule | Zeitplan | planification |
| local API | lokale API | API locale |
| API key | API-Schlüssel | clé d'API |
| endpoint | Endpunkt | point de terminaison |
| headless | headless | headless |
| account | Konto | compte |
| sign in / sign up | anmelden / registrieren | se connecter / s'inscrire |
| plan (pricing) | Tarif | formule |
| subscription | Abonnement | abonnement |
| manage plan | Tarif verwalten | gérer l'abonnement |
| free (price) | kostenlos | gratuit |
| paid plans | kostenpflichtige Tarife | formules payantes |
| download (button/page) | Download / herunterladen | Télécharger / téléchargement |
| release notes | Versionshinweise | notes de version |
| docs / documentation | Doku / Dokumentation | docs / documentation |
| getting started | Erste Schritte | Bien démarrer |
| sleeping tabs | schlafende Tabs | onglets en veille |
| managed mode | verwalteter Modus | mode géré |
| debugging port | Debugging-Port | port de débogage |
| acceptable use policy | Nutzungsrichtlinie | politique d'utilisation acceptable |
| privacy policy | Datenschutzerklärung | politique de confidentialité |
| terms of service | Nutzungsbedingungen | conditions d'utilisation |
| cookie policy | Cookie-Richtlinie | politique relative aux cookies |
| telemetry | Telemetrie | télémétrie |
| analytics cookies | Analyse-Cookies | cookies de mesure d'audience |

## Legal pages

Translations of privacy, terms, cookies, aup and telemetry are for convenience; the English version is binding.
`LegalLayout` shows that notice automatically on `/de` and `/fr`. Do not soften or add obligations; when a legal term
has no exact equivalent, keep the English term in brackets once.

## UI labels (docs-de)

The PassKeel app is English-only, so the docs quote its labels in English, exactly as on screen and in bold:
**Settings → Sync**, **New browser profile**. In German docs the first mention of a label on a page gets a German gloss in
parentheses when it helps the reader, in normal type: **Settings → Sync** (Einstellungen → Sync),
**Proxies from the library, in turn** (Proxys aus der Bibliothek, der Reihe nach). Later mentions on the same page
use the English label alone. Self-explanatory labels (**OK**, **Import**, **Export**, **Sync**) get no gloss.
Messages the app shows are quoted in English in „…“, with a German gloss in parentheses when it helps. Code, API
fields, error codes and endpoint paths are never glossed or translated.

Known clash with the banned-word list: the import dialog's button is labelled **Preview** and the endpoint is
`/v1/import/preview`. Both are kept verbatim (readers must find them on screen or call them); `npm run check:i18n`
reports these lines until the check allows these two exact spellings.

## Terms added by the German docs (docs-de)

German column only; French may add its own. These are the choices used across `src/content/docs/de/`.

| English | German |
|---|---|
| endpoint reference | Endpunkt-Referenz |
| request body / response shape | Anfragetext / Form der Antwort |
| required (field) | erforderlich |
| base URL | Basis-URL |
| event / event stream | Ereignis / Ereignisstrom |
| rate limit | Ratenbegrenzung |
| background service | Hintergrunddienst |
| tray icon | Tray-Symbol |
| data folder | Datenordner |
| two-step sign-in | Anmeldung in zwei Schritten |
| authentication code | Bestätigungscode |
| recovery codes | Wiederherstellungscodes |
| account PIN / account password | Konto-PIN / Kontopasswort |
| account key | Kontoschlüssel |
| security key (team) | Sicherheitsschlüssel |
| session | Sitzung |
| sign out (a computer) | abmelden |
| check-in (computer to service) | Rückmeldung |
| offline grace | Offline-Kulanzzeit |
| checkout | Bezahlvorgang |
| merchant of record | Verkäufer im eigenen Namen (Merchant of Record) |
| customer portal | Kundenportal |
| launch prices | Einführungspreise |
| conflict version | Konfliktversion |
| "Two versions" (status) | „Two versions“ (Zwei Versionen) |
| take over | übernehmen |
| idle / idle time | Inaktivität / Leerlaufzeit |
| hidden profiles shown | angezeigt |
| exit IP | Ausgangs-IP |
| location warning | Standortwarnung |
| location matching | Standortabgleich |
| location database | Standortdatenbank |
| locale (browser) | Gebietsschema |
| screen scale / device pixel ratio | Skalierung / Gerätepixelverhältnis |
| work area (monitor) | Arbeitsbereich |
| graphics card | Grafikkarte |
| noise (canvas, audio) | noise (Rauschen) |
| seed (fingerprint) | Seed |
| major version | Hauptversion |
| user agent | User-Agent |
| datacenter / residential / mobile proxy | Datacenter- (Rechenzentrums-) / Residential- / Mobilfunk-Proxy |
| sticky / rotating session | feste / rotierende Sitzung |
| proxy library | Proxy-Bibliothek |
| paste a list (preview of the lines) | Liste einfügen (Vorabanzeige) |
| import wizard | Import-Assistent |
| import "preview" step (the screen) | Prüfansicht (the button stays **Preview**, see UI labels) |
| extension library | Erweiterungsbibliothek |
| browser policies | Browser-Richtlinien |
| start pages | Startseiten |
| "continue where I left off" | dort weitermachen, wo Sie aufgehört haben |
| main window / follower (synchronizer) | Hauptfenster / Folgefenster |
| tile / cascade | kacheln / überlappend |
| recording / steps | Aufzeichnung / Schritte |
| no-code recorder | No-Code-Recorder |
| crash report / crash dump | Absturzbericht / Absturzabbild |
| banner (in-app notice) | Hinweisbanner |
| bulk bar | Leiste für Massenaktionen |
| row menu | Zeilenmenü |
| command palette | Befehlspalette |
| badge (store / status) | Abzeichen |

Anchors: German docs keep the English heading ids so links from any page keep working. A translated heading that
is the target of a `#fragment` link anywhere on the site ends with an empty span carrying the English id, e.g.
`## Konto löschen <span id="delete-your-account"></span>`. Headings that are code (`### GET /v1/profiles`) stay
untranslated and need no span.

<!-- docs-fr -->
## French docs: UI labels and added terms (docs-fr)

**UI labels.** App labels stay in English and in bold, as the app shows them (**Settings**, **New browser profile**, **Sync now**).
The first time a label appears on a page, add a French gloss in parentheses: **Sync now** (synchroniser maintenant).
Later mentions on the same page carry no gloss. Quoted app messages stay in English, followed by a French gloss in
parentheses. Team role names (owner, admin, member, viewer) stay in English. Windows and Microsoft Store labels use
the French Windows wording: **Paramètres > Applications > Démarrage**, **Obtenir**, **Bibliothèque**,
**Obtenir les mises à jour**, **Désinstaller**. The import button "Preview" is described in French
(« lancez la prévisualisation ») because "preview" and « aperçu » are banned words.

**Typography.** Narrow no-break space (U+202F) before `: ; ! ?` and inside « », and as the thousands separator
(3 000). Prices as `5 $ / mois`. Code, commands, paths, URLs and API identifiers are never translated.

| English | Français |
|---|---|
| preview (of an import, a bundle, settings) | prévisualisation / prévisualiser |
| support bundle | paquet de diagnostic |
| hand-over | passage de relais |
| sticky / rotating (proxy session) | synchronisation persistante / rotative |
| leader / followers (synchronizer) | fenêtre principale / fenêtres suiveuses |
| window synchronizer | synchroniseur de fenêtres |
| fingerprint settings | réglages de l’empreinte |
| location match | accord avec la localisation |
| seed | graine |
| exit IP | IP de sortie |
| lease (sync) | bail |
| heartbeat | signal de présence |
| key rotation | renouvellement de clé |
| key holder | détenteur de la clé |
| recording / run / schedule | enregistrement / exécution / planification |
| policies (Chrome) | stratégies |
| trash | corbeille |
| hidden profiles | profils masqués |
| entitlement | droit d’utilisation |
| offline grace | délai de grâce hors ligne |
| engine (Keel Engine) | moteur |
| pin (an engine) | épingler |
| retry (on its own) | retenter (never « réessayer », which contains a banned string) |
<!-- /docs-fr -->

<!-- es -->
## Spanish (es)

Neutral international Spanish that reads naturally in Spain and in Latin America. The terms below are the ones
used in `es.ts`, `pages/home/es.ts` and `shots/es.ts`; follow them in every Spanish page, doc and post.

**Tone.** Formal **"usted"** throughout (instale, su perfil, le acompaña), never "tú"/"vosotros". Plain, short
sentences; keep the meaning, not the English word order. Avoid regionalisms: no "vosotros", no "ordenador"
(Spain only), no "computador" (Chile/Colombia), no voseo, no "coger".

**Computer → "computadora".** Decided for the whole site. "Equipo" would be the neutral word, but PassKeel also
has teams ("equipo"), and "sincronizar entre sus equipos" would be ambiguous, so "equipo" means **team only**.
"Computadora" is understood everywhere and standard in Latin America. Laptop = "portátil"; desktop =
"computadora de escritorio". Device = "dispositivo".

**Typography.**
- Opening ¿ and ¡ always: "¿Qué es PassKeel?", "¡Listo!".
- Quotes: angle quotes « » with no spaces inside («Solo en esta computadora»); “ ” only for a quote inside a quote.
- Decimal comma (`0,6 ms`); thousands with a dot from five digits (`10.000`), four-digit numbers without a
  separator (`1000`), as the RAE and `Intl` es-ES do. Percent with a space: `−75 %`.
- Dash for asides: en dash with spaces ( – ), as in the other languages; em dash only where the English has one.
- Dates come from `formatDate` (es-ES: "4 de diciembre de 2026").
- Prices stay in US dollars, written `5 US$`, `39 US$` (a bare "$" means pesos in much of Latin America). Never
  convert to euros or local currencies.

**UI labels.** The PassKeel app is English-only: quote its labels in English, as on screen and in bold
(**Settings → Sync**, **New browser profile**). In docs, the first mention on a page may get a Spanish gloss in
parentheses: **Sync now** (sincronizar ahora). Role names (owner, admin, manager, member) stay in English.
Exception kept from German and French: the "Only on this computer" setting is written «Solo en esta computadora».

| English | Español |
|---|---|
| browser profile / profile | perfil de navegador (m.) / perfil |
| profile manager | gestor de perfiles |
| fingerprint | huella digital (f.) ("huella" alone once the context is clear; "fingerprint" only in keywords) |
| device / device identity | dispositivo / identidad del dispositivo |
| consistent (fingerprint) | coherente |
| isolated | aislado |
| proxy / proxies | proxy / proxies (m.) |
| proxy library | biblioteca de proxies |
| proxy check / proxy checker | verificación del proxy / verificador de proxies |
| exit location | ubicación de salida |
| sync (noun) / to sync | sincronización / sincronizar |
| encrypted sync | sincronización cifrada (encrypt = cifrar, never "encriptar") |
| cloud sync | sincronización en la nube |
| hand-over | traspaso |
| version (saved copy) | versión |
| team / seat | equipo / puesto |
| role / permissions | rol / permisos |
| workspace, "one workspace" | espacio de trabajo, "un solo espacio de trabajo" |
| share / sharing | compartir / uso compartido |
| transfer | transferencia |
| PIN-locked profile | perfil bloqueado con PIN |
| hide / hidden | ocultar / oculto |
| trash | papelera |
| template | plantilla |
| group / tag | grupo / etiqueta |
| bulk actions | acciones en bloque |
| import / export | importación, importar / exportación, exportar |
| activity log / audit log | registro de actividad / registro de auditoría |
| support bundle | paquete de diagnóstico |
| automation | automatización |
| window synchronizer | sincronizador de ventanas |
| main window / followers | ventana principal / ventanas seguidoras |
| recorder (no-code) | grabadora (sin código) |
| run / schedule | ejecución / programación |
| local API / API key | API local / clave de API |
| endpoint | endpoint (m.) |
| headless | headless |
| account | cuenta |
| sign in / sign up / sign out | iniciar sesión / registrarse / cerrar sesión |
| plan (pricing) / paid plans | plan / planes de pago |
| subscription / manage plan | suscripción / gestionar plan |
| free (price) | gratis (adj. "gratuito/a": "cuenta gratuita") |
| download | Descargar (button) / descarga (noun) |
| release notes | notas de la versión |
| docs / documentation | docs / documentación |
| getting started | primeros pasos |
| FAQ | preguntas frecuentes |
| settings (in Keel/PassKeel prose) | ajustes |
| sleeping tabs | pestañas en reposo |
| managed mode | modo gestionado |
| debugging port | puerto de depuración |
| engine (Keel Engine) | motor |
| delay (synchronizer) | retardo |
| privacy policy | Política de privacidad |
| terms of service | Condiciones de uso |
| cookie policy | Política de cookies |
| acceptable use policy | Política de uso aceptable |
| telemetry | telemetría |
| analytics cookies | cookies de analítica |
| legal (section) | aviso legal |

Legal pages: `LegalLayout` adds "Esta traducción se ofrece por comodidad; la versión en inglés es la vinculante."
The same rules as for German and French apply (do not soften or add obligations; keep an English legal term in
brackets once when Spanish has no exact equivalent).
<!-- /es -->

<!-- docs-es -->
## Spanish docs: added terms (docs-es)

Used across `src/content/docs/es/`. UI labels follow the Spanish section above: English in bold, Spanish gloss in
parentheses on first use per page (**Sync now** (sincronizar ahora)); quoted app messages in English in « », then a
Spanish gloss in parentheses. Windows and Microsoft Store labels use the Spanish Windows wording:
**Configuración > Aplicaciones > Inicio**, **Aplicaciones instaladas**, **Desinstalar**, **Obtener**, **Biblioteca**,
**Descargas**, **Obtener actualizaciones**. The import button stays `**Preview**`; the screen it opens is
"la pantalla de revisión" / "la revisión" (never "vista previa"). Anchors: as in the German docs, a translated heading
that is a link target ends with `<span id="english-id"></span>`; endpoint headings in `reference/api.md` stay English.

| English | Español |
|---|---|
| endpoint reference | referencia de endpoints |
| request body / response shape | cuerpo de la solicitud / forma de la respuesta |
| required (field) | obligatorio |
| base URL | URL base |
| event / event stream | evento / flujo de eventos |
| rate limit | límite de frecuencia |
| background service | servicio en segundo plano |
| tray icon / notification area | icono de la bandeja / área de notificación (bandeja del sistema) |
| data folder | carpeta de datos |
| two-step sign-in | inicio de sesión en dos pasos |
| authentication code / authenticator app | código de autenticación / app de autenticación |
| recovery codes | códigos de recuperación |
| account PIN / account password | PIN de la cuenta / contraseña de la cuenta |
| account key / security key (team) | clave de la cuenta / clave de seguridad |
| session | sesión |
| check-in (computer to service) | comprobación periódica |
| offline grace | período de gracia sin conexión |
| checkout | proceso de pago |
| merchant of record | vendedor registrado (merchant of record) |
| customer portal | portal del cliente |
| launch prices | precios de lanzamiento |
| conflict version | versión en conflicto |
| "Two versions" (status) | **Two versions** (dos versiones) |
| take over | tomar el control |
| idle / idle time | inactividad / tiempo de inactividad |
| exit IP | IP de salida |
| location warning / location matching | aviso de ubicación / ajuste a la ubicación |
| location database | base de datos de ubicaciones |
| locale (browser) | configuración regional |
| device pixel ratio / screen scale | relación de píxeles del dispositivo / escala de pantalla |
| work area (monitor) | área de trabajo |
| graphics card | tarjeta gráfica |
| noise (canvas, audio) | noise (ruido) |
| seed (fingerprint) | semilla (seed) |
| major version | versión principal |
| user agent | user agent |
| datacenter / residential / mobile proxy | proxy de centro de datos / residencial / móvil |
| sticky / rotating session | sesión fija / rotativa |
| paste a list (the recognised lines) | pegar una lista (las líneas reconocidas) |
| import wizard | asistente de importación |
| import "preview" step (the screen) | pantalla de revisión (the button stays **Preview**) |
| extension library | biblioteca de extensiones |
| browser policies (Chrome) | directivas del navegador |
| start pages | páginas de inicio |
| "continue where I left off" | continuar donde lo dejó |
| tile / cascade | mosaico / cascada |
| recording / steps | grabación / pasos |
| crash report / crash dump | informe de fallos / volcado de fallos |
| banner (in-app notice) | aviso |
| bulk bar | barra de acciones en bloque |
| row menu | menú de fila |
| command palette | paleta de comandos |
| badge (store / status) | insignia |
| lease (sync) | concesión |
| heartbeat | señal de actividad |
| key rotation / key holder | rotación de claves / poseedor de la clave |
| entitlement | derecho de uso |
| pin (an engine) | fijar |
| retry | reintentar |
| setup version (old installer) | versión de instalador |
| desktop computer / laptop | computadora de escritorio / portátil |
<!-- /docs-es -->
