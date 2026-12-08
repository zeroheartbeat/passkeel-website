---
title: 'Réglages de l’empreinte'
slug: profiles/fingerprint
description: 'Le rôle de chaque réglage de l’empreinte, les règles de cohérence qu’applique PassKeel, quand modifier un réglage, et le fonctionnement de New fingerprint, Fix it for me et de l’éditeur JSON.'
keywords: 'empreinte empreinte numérique résolution d’écran carte graphique bruit polices cœurs mémoire fuseau horaire langue géolocalisation éditeur JSON nouvelle empreinte fingerprint user agent client hints screen resolution dpr gpu webgl webgpu canvas audio noise fonts hardware concurrency device memory time zone language locale geolocation webrtc dns doh edge chrome json editor regenerate new fingerprint fix it for me'
---

Une empreinte de navigateur, c’est tout ce qu’un site web peut mesurer d’un navigateur et de l’ordinateur sur lequel il tourne : le navigateur et sa version, l’écran, la carte graphique, les polices, le fuseau horaire, les langues et plus encore. Les sites combinent ces éléments pour se faire une image d’un appareil.

PassKeel donne à chaque profil sa propre empreinte, générée de sorte que **toutes les valeurs aillent ensemble**, comme sur un vrai ordinateur. Les valeurs sont appliquées dans le navigateur Keel avant le chargement de la première page, dans chaque page, chaque cadre et chaque worker, et restent les mêmes à chaque ouverture du profil.

<div class="pk-note pk-info">

La plupart des gens ne modifient jamais un réglage d’empreinte. La cohérence compte plus que n’importe quelle valeur isolée : une valeur « rare » qui s’accorde avec le reste de l’appareil se remarque bien moins qu’une valeur « courante » qui le contredit. En cas de doute, laissez les réglages générés tels quels.

</div>

## L’onglet Fingerprint

Ouvrez l’éditeur d’un profil et choisissez **Fingerprint** (empreinte). En haut, un résumé d’une ligne décrit l’appareil, par exemple « Windows · Chrome 160 · 1920×1080 · Intel graphics · Time zone and language follow the proxy » (le fuseau horaire et la langue suivent le proxy).

- **New fingerprint** (nouvelle empreinte) génère de nouveau les réglages (voir [plus bas](#new-fingerprint-et-fix-it-for-me)).
- **Fit this monitor** (s’adapter à ce moniteur) règle l’écran du profil sur la taille et l’échelle du moniteur de cet ordinateur, pour qu’une fenêtre agrandie le remplisse. Les autres réglages restent inchangés. (Non disponible pour les profils macOS.)
- **Browser** (navigateur) : **Google Chrome** (par défaut) ou **Microsoft Edge**.
- **Show details** (afficher les détails) liste les valeurs actuelles. Chacune est générée, reprise de cet ordinateur (indiquée « This computer's ») ou définie par vous.

Toutes les autres valeurs se modifient dans l’éditeur JSON : **⋯ > Edit as JSON…** (modifier en JSON) dans l’en-tête de l’éditeur.

Les modifications s’appliquent à la prochaine ouverture du profil.

## Les réglages, un par un

### Système d’exploitation (Device)

**De quoi il s’agit :** le système que voient les sites web : Windows ou macOS. Il est choisi à la création du profil et **ne peut plus être modifié** ensuite, car trop d’autres valeurs en dépendent (polices, graphismes, barres de défilement, chaînes de plateforme).

Un profil ne s’ouvre que sur un ordinateur de la même famille de système. Exception : les profils macOS peuvent s’ouvrir sur des ordinateurs Windows, même si certains sites peuvent encore remarquer les polices et les graphismes de Windows.

### Navigateur et version

**De quoi il s’agit :** le nom et la version du navigateur dans le user agent et les Client Hints (marques, version complète, plateforme, architecture).

- **Browser** : Google Chrome ou Microsoft Edge. Avec Edge, les sites voient le nom et la version d’Edge. Quelques éléments ressemblent encore à Chrome : la liste des voix de synthèse vocale, les DRM (pas de PlayReady), les fonctions propres à Edge et la négociation réseau. C’est normal pour la plupart des sites.
- **Version** : toujours la version du navigateur Keel sur lequel tourne le profil. Un profil ne peut pas annoncer une autre version que celle qu’il exécute réellement, car les sites peuvent tester des fonctions par rapport à la version qui leur est annoncée.
- **Browser version** (version du navigateur, dans Show details) : **Always the newest (recommended)** (toujours la plus récente, recommandé), ou une build installée précise de la même version majeure, lorsqu’un site en a besoin.

Les mises à jour correctives au sein d’une version majeure s’appliquent d’elles-mêmes. Une nouvelle version majeure n’est jamais appliquée automatiquement aux profils existants.

### Plateforme

`navigator.platform` vaut `Win32` pour les profils Windows et `MacIntel` pour les profils macOS, toujours en accord avec le système d’exploitation.

### Écran et échelle

**De quoi il s’agit :** la largeur et la hauteur de l’écran, la zone disponible (sans la barre des tâches), la profondeur de couleur et le rapport de pixels de l’appareil (la mise à l’échelle de l’affichage de Windows).

**Généré à partir de :** le moniteur principal de cet ordinateur, à sa propre échelle, avec sa véritable zone de travail. Ainsi, une fenêtre agrandie remplit l’écran annoncé, comme sur un vrai ordinateur.

**Règles :** l’échelle doit être l’une de celles que propose Windows (100 %, 125 %, 150 %, etc.) ; la zone disponible doit tenir dans l’écran. Un écran plus grand que votre moniteur est autorisé, mais signalé par un avertissement.

**Quand le modifier :** lorsque vous déplacez un profil vers un ordinateur doté d’un autre moniteur, utilisez **Fit this monitor**.

### Fuseau horaire, langues et paramètres régionaux

**De quoi il s’agit :** le fuseau horaire (et donc l’heure que voient les sites), la liste `Accept-Language` et `navigator.languages`, ainsi que la langue de l’interface du navigateur.

**Généré à partir de :** la localisation de sortie du proxy. Un proxy allemand donne un fuseau horaire allemand et place l’allemand en tête de la liste des langues. Sans proxy, ou tant que la localisation n’est pas encore connue, ce sont les valeurs de cet ordinateur.

**Règles :** la langue de l’interface doit être une langue prise en charge par Chrome ; une langue d’interface absente de la liste des langues fait l’objet d’un avertissement.

**Quand le modifier :** lorsque vous savez que le véritable utilisateur du compte se trouve ailleurs, par exemple un francophone vivant en Allemagne. Modifiez l’ordre des langues et gardez le fuseau horaire. Voir [Accord avec la localisation](/docs/proxies/location).

### Géolocalisation

**De quoi il s’agit :** la position qu’un site reçoit lorsqu’il demande votre localisation et que vous l’y autorisez.

**Générée comme :** un point situé à environ 5 km au plus de la ville du proxy, avec une précision de 20 à 99 m. Vous pouvez aussi choisir la position réelle de cet ordinateur, ou refuser les demandes de localisation.

Les sites n’obtiennent une position qu’après votre autorisation, comme dans Chrome. Vous pouvez pré-autoriser des sites sous **Location permission** dans l’[onglet Cookies](/docs/profiles/cookies#autorisation-de-localisation). PassKeel n’interroge jamais le service de localisation de Google.

### WebRTC

**De quoi il s’agit :** la façon dont WebRTC (utilisé par les appels vidéo et certains traceurs) traite vos adresses IP.

**Généré comme :** **proxy only** (proxy uniquement) lorsque le profil a un proxy dont la localisation est connue : le trafic WebRTC passe par le proxy et vos adresses locale et publique ne sont pas révélées. Les autres options sont **disabled** (désactivé) et **real** (réel).

**Quand le modifier :** presque jamais. **Disabled** peut casser les appels vidéo ; **real** révèle votre propre adresse IP.

### Carte graphique (GPU)

**De quoi il s’agit :** la carte graphique que voient les sites via WebGL et WebGPU (chaînes du fabricant et du moteur de rendu).

**Générée comme :** une carte de la même famille que celle de cet ordinateur (NVIDIA, AMD, Intel, etc.), telle que Chrome la décrit sous Windows. Seuls les noms changent ; le rendu lui-même est effectué par votre véritable carte graphique, de sorte que ce que mesurent les sites concorde avec ce qui leur est annoncé.

Sur les ordinateurs sans pilote graphique (machines virtuelles, Bureau à distance), le profil est configuré comme une petite machine virtuelle avec rendu logiciel.

Un profil conserve son identité graphique sur un autre ordinateur. Voir [Profils sur d’autres ordinateurs](/docs/profiles/other-computers).

### Canvas, WebGL et audio

**De quoi il s’agit :** les sites peuvent dessiner une image ou produire un son hors écran et en relire le résultat ; d’infimes différences permettent d’identifier un appareil.

**Généré comme :** du **bruit** (noise) : une variation invisible et stable, propre au profil, identique à chaque fois et dans chaque contexte. Vous pouvez choisir **real** (réel) à la place pour chacun. Canvas et WebGL doivent utiliser le même mode ; un mélange est signalé.

### Matériel : cœurs de processeur et mémoire

**De quoi il s’agit :** `navigator.hardwareConcurrency` (processeurs logiques) et `navigator.deviceMemory`.

**Générés comme :** des valeurs courantes, pondérées selon ce que déclarent les vrais ordinateurs : par exemple 8, 12 ou 16 cœurs et 8 ou 16 Go. La mémoire de l’appareil est toujours l’une des valeurs que déclare Chrome : 2, 4, 8, 16 ou 32 Go.

### Polices

**De quoi il s’agit :** la liste des polices que les sites peuvent détecter.

**Générées comme :** les polices fournies avec la version de Windows annoncée et installées sur cet ordinateur. Un profil ne peut pas annoncer une police qui n’est pas installée, car les sites peuvent mesurer si le texte s’affiche réellement dans cette police. Les profils macOS sous Windows sont limités aux polices communes aux deux systèmes.

### DNS-over-HTTPS

**Généré comme :** un fournisseur DNS-over-HTTPS courant dans le pays du proxy (par exemple Cloudflare, Google ou Quad9), joint via le proxy. En cas d’échec, les noms sont toujours résolus via le proxy, jamais par votre DNS local.

### Toujours définis

- `navigator.webdriver` vaut toujours `false`, y compris lorsque des outils d’automatisation sont connectés.
- La gestion d’IPv6 peut être réglée en JSON (automatique, désactivée, ou uniquement via le proxy).

## Règles de cohérence

PassKeel vérifie chaque modification des réglages :

- Les **erreurs** empêchent l’enregistrement, et le navigateur refuse de démarrer avec un ensemble non valide. Exemples : un user agent dont la version ne correspond pas au navigateur, une plateforme qui ne correspond pas au système, un facteur d’échelle que Windows ne propose pas, une police qui n’est pas installée.
- Les **avertissements** peuvent être conservés délibérément : un fuseau horaire ou une langue qui ne correspond pas au proxy, une position éloignée de celui-ci, un écran plus grand que votre moniteur.

Les avertissements de localisation apparaissent en haut de l’éditeur avec **Match the proxy** (s’aligner sur le proxy) et **Keep *value*** (conserver la valeur). Voir [Accord avec la localisation](/docs/proxies/location#avertissements-de-localisation).

## New fingerprint et Fix it for me

**New fingerprint** (onglet Fingerprint) génère de nouveau les réglages : « It is made again to match its proxy's location, and settings you changed by hand are replaced. » (elle est recréée pour correspondre à la localisation de son proxy, et les réglages modifiés à la main sont remplacés). Utilisez cette fonction après de gros changements, par exemple un proxy dans un autre pays, ou lorsque vous avez modifié des réglages et voulez revenir à un ensemble propre et cohérent. Le résultat est généré à partir de la graine propre au profil : l’appareil reste donc reconnaissable comme le même profil ; ce n’est pas un moyen de transformer un profil en un autre appareil. Pour obtenir un appareil vraiment nouveau, créez un nouveau profil ou clonez-en un.

**Fix it for me** (le corriger pour moi) apparaît lorsqu’un profil ne s’est pas ouvert parce que « one of its fingerprint settings isn't valid » (l’un de ses réglages d’empreinte n’est pas valide). Il reconstruit les réglages et ouvre le profil. Les cookies, le proxy et les pages de démarrage restent inchangés.

## L’éditeur JSON

**⋯ > Edit as JSON…** affiche chaque réglage d’empreinte du profil (les mots de passe ne sont pas inclus) et le vérifie au fil de la saisie : « Valid » (valide), ou le nombre d’erreurs et d’avertissements avec leurs messages. **Save** (enregistrer) est bloqué tant qu’il y a des erreurs.

Utilisez-le pour les réglages sans formulaire, comme les modes WebRTC, canvas et audio, ou IPv6. L’[API locale](/docs/local-api) accepte le même document (`POST /v1/settings/validate` en vérifie un sans l’enregistrer).

<div class="pk-note pk-warning">

Les réglages qui ne figurent pas ici (batterie, voix de synthèse vocale, périphériques multimédias, Do Not Track) ne sont pas modifiés par PassKeel : ce sont les valeurs que déclare le navigateur Keel, comme le fait Chrome.

</div>
