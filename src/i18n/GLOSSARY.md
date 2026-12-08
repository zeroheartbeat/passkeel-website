# Translation glossary (German, French)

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
**fr** aperçu, version d'essai, essai (also "essai gratuit"). Say what is true instead ("kostenlos für 5 Profile",
"gratuit jusqu'à 5 profils"). `npm run check:i18n` flags these.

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

<!-- docs-fr -->
## French docs: UI labels and added terms (docs-fr)

**UI labels.** App labels stay in English and in bold, as the app shows them (**Settings**, **New profile**, **Sync now**).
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
