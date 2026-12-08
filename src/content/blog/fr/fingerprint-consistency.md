---
title: "Empreintes de navigateur : pourquoi la cohérence l’emporte sur l’aléatoire"
description: "Ce qu’est une empreinte de navigateur, pourquoi des valeurs aléatoires font remarquer un profil, et comment PassKeel en fait un seul appareil crédible."
date: 2026-11-10
tags: ['empreintes', 'explications']
---

À chaque chargement, une page peut poser au navigateur une longue liste de questions. Quel navigateur êtes-vous, et dans quelle version ? Quelle est la taille de l’écran, et quelle part en est libre ? Quelle carte graphique dessine la page ? Quelles polices sont installées ? Quelle heure est-il chez vous, et quelles langues lisez-vous ? Aucune de ces réponses n’identifie une personne à elle seule. Ensemble, elles décrivent un appareil, et cette description s’appelle une **empreinte de navigateur** (ou empreinte numérique).

Les empreintes servent à beaucoup de choses ordinaires : repérer une session volée quand une connexion provient soudain d’un appareil très différent, tenir les bots à l’écart des formulaires d’inscription, mesurer l’audience des publicités. Si vous gérez plusieurs comptes pour des raisons légitimes, par exemple quelques boutiques, ou les comptes sociaux de clients dans une agence, elles comptent pour une raison plus simple : deux comptes ouverts depuis le même appareil paraissent liés, parce qu’ils le sont.

Cet article explique notre façon d’aborder les empreintes dans PassKeel, et pourquoi la qualité essentielle d’un bon profil n’est pas le caractère *inhabituel* de ses valeurs, mais la façon dont elles *s’accordent* entre elles.

## Ce qu’un site peut voir

Grosso modo, les signaux se répartissent en quelques groupes :

- **Le navigateur lui-même.** La chaîne user agent, les Client Hints (marque, version complète, plateforme, architecture) et les fonctionnalités web prises en charge. C’est à cause de ces fonctionnalités qu’un navigateur ne peut pas annoncer n’importe quelle version : un site peut tester une fonctionnalité apparue dans la version 160 et comparer la réponse à la version annoncée.
- **L’écran et la fenêtre.** La largeur et la hauteur de l’écran, la zone disponible sans la barre des tâches, la profondeur de couleur et le ratio de pixels de l’appareil, qui découle de la mise à l’échelle de l’affichage de Windows.
- **Le graphisme.** Les noms du fabricant et du moteur de rendu de la carte graphique via WebGL et WebGPU, et les petites différences dans la façon dont une carte donnée dessine une image.
- **Les polices et le texte.** Les polices installées et la façon dont le texte est mesuré.
- **La localisation et la langue.** Le fuseau horaire, l’en-tête `Accept-Language` et `navigator.languages`, les paramètres régionaux de l’interface et, si vous l’autorisez, la position fournie par l’API de géolocalisation.
- **Le réseau.** L’adresse IP et ce qu’elle révèle de l’endroit où vous êtes et du type de réseau utilisé ; la façon dont WebRTC dévoile les adresses locales et publiques.
- **Les indices matériels.** Le nombre de cœurs du processeur, la mémoire approximative, la présence d’un écran tactile, etc.

Un script de fingerprinting en collecte des dizaines et les combine. Il en découle deux conséquences importantes.

## Les valeurs aléatoires se remarquent

L’idée la plus évidente pour séparer deux comptes est de rendre leurs empreintes différentes, et la façon la plus simple de rendre les choses différentes est de les rendre aléatoires. Modifier légèrement le rendu canvas à chaque chargement de page, piocher une taille d’écran dans une liste, annoncer un nombre de cœurs au hasard, ajouter quelques polices aléatoires.

Le problème, c’est que les vrais appareils ne sont pas aléatoires. Un portable doté d’une puce graphique Intel n’annonce généralement pas une carte NVIDIA de bureau. Un ordinateur à Berlin avec un clavier allemand a généralement un fuseau horaire allemand. Un écran Windows mis à l’échelle à 125 % a un ratio de pixels de 1,25, pas de 1,3. Un navigateur qui se dit en version 160 prend en charge ce que prend en charge la version 160. Quand les valeurs sont choisies indépendamment, ces relations se rompent, et une relation rompue se remarque bien plus facilement qu’une valeur isolée inhabituelle.

Autrement dit : une valeur rare qui s’accorde avec tout le reste attire bien moins l’attention qu’une valeur courante qui contredit le reste. Un profil dont le rendu canvas change à chaque chargement de page est inhabituel d’une manière qu’aucun vrai ordinateur ne l’est.

## Un appareil, pas une liste de valeurs

PassKeel ne génère donc pas les valeurs une par une. Il génère un **appareil** : un ensemble complet de paramètres choisis ensemble, tels qu’on les trouverait sur un vrai ordinateur, puis il le conserve.

Lorsque vous créez un profil :

- **Le système d’exploitation** est choisi en premier et ne peut plus être modifié ensuite. Trop de choses en dépendent, des polices et de la largeur des barres de défilement jusqu’aux chaînes de plateforme.
- **La version du navigateur** est toujours celle de Keel que le profil exécute réellement. Le nom du navigateur peut être Google Chrome ou Microsoft Edge ; la version, elle, ne peut pas être falsifiée, car les fonctionnalités la trahiraient.
- **L’écran** est au départ l’écran de votre ordinateur, à sa propre échelle, avec sa vraie zone de travail : une fenêtre agrandie remplit donc l’écran qu’elle annonce, comme sur un vrai ordinateur.
- **La carte graphique** est une carte de la même famille que la vôtre. Seuls les noms changent ; le dessin est toujours effectué par votre vraie carte, de sorte que ce que mesurent les sites concorde avec ce qu’on leur annonce.
- **Le fuseau horaire, les langues et la géolocalisation** suivent la localisation de sortie du proxy : un proxy allemand donne un fuseau horaire allemand, l’allemand en tête de la liste des langues et une position proche de la ville du proxy.
- **WebRTC** est limité au proxy et ne révèle donc pas vos propres adresses.

Ces valeurs **restent ensuite identiques** à chaque ouverture du profil, sur n’importe lequel de vos ordinateurs, jusqu’à ce que vous les changiez. Un visiteur régulier dont l’appareil change à chaque visite est plus étrange qu’un visiteur dont l’appareil ne change jamais.

## Appliquées dans le moteur

La façon dont les valeurs sont appliquées compte autant que leur choix. Les extensions et les scripts injectés peuvent modifier ce que voit JavaScript sur la page principale, mais ils ont tendance à oublier des endroits : un worker, une iframe créée tôt, une pop-up, les en-têtes réseau, les valeurs rapportées par le processus GPU. Un site qui pose la même question à deux endroits et obtient deux réponses a appris quelque chose.

Chaque profil PassKeel s’exécute dans Keel Engine, notre propre build de Chromium. Les paramètres d’un profil atteignent les processus du navigateur, du réseau, du GPU et des pages **avant le chargement de la première page**, et s’appliquent dans chaque frame, pop-up et worker. Il n’y a aucune extension à détecter ni aucun script qui fait la course avec la page. Quand vous connectez Puppeteer, Playwright ou Selenium via PassKeel, le profil se présente de la même façon ; `navigator.webdriver` reste à false.

Le moteur refuse aussi les paramètres contradictoires. Si un profil modifié à la main annonce un ratio de pixels que Windows ne propose pas, ou une zone d’écran disponible plus grande que l’écran, le profil ne s’ouvre pas avec une identité à moitié crédible : il s’arrête sur une erreur claire, et **Fix it for me** dans PassKeel corrige le problème.

## Passer d’un ordinateur à l’autre

Les profils se synchronisent entre vos ordinateurs : un profil créé sur un ordinateur de bureau équipé d’une carte NVIDIA pourra donc s’ouvrir plus tard sur un portable doté d’une puce graphique Intel. Un vrai appareil ne change pas de carte graphique quand vous vous connectez ailleurs ; le profil continue donc d’annoncer la carte avec laquelle il a été créé, sur n’importe quel ordinateur. Le dessin est effectué par la puce du portable, et les polices, les emoji et les contrôles de formulaire sont ceux du portable ; pour la plupart des sites, c’est une différence banale, et bien moins suspecte qu’un appareil qui change d’identité.

L’écran est la seule valeur que vous voudrez peut-être modifier en changeant d’ordinateur : si l’écran du portable est plus petit que celui du profil, **Fit this monitor** dans l’onglet Fingerprint règle l’écran sur le moniteur actuel sans toucher au reste.

## Ce que nous ne promettons pas

Nous tenons à être clairs sur les limites. Aucun outil ne peut garantir qu’aucun site ne reliera jamais deux comptes. Les sites examinent bien plus que l’empreinte : votre comportement, la réputation de votre adresse IP, vos informations de paiement, vos listes de contacts, vos horaires d’activité. Un appareil parfaitement cohérent utilisé via un proxy à la mauvaise réputation, ou par une personne qui fait tourner vingt comptes exactement au même rythme, reste reconnaissable.

Ce que fait PassKeel, c’est supprimer les liens accidentels : cookies et stockage partagés, appareil partagé, adresse IP partagée, fuseaux horaires incohérents. Le reste dépend de l’usage que vous faites des comptes, et notre [politique d’utilisation acceptable](/aup) est sans ambiguïté : PassKeel est destiné aux comptes que vous êtes en droit d’utiliser, pas à la fraude, au spam, au contournement de bannissements ou à la violation des conditions d’un site.

## Conseils pratiques

- **Ne touchez pas aux paramètres générés** sans raison. La plupart des gens n’en modifient jamais aucun.
- **Donnez à chaque profil son propre proxy**, situé là où le compte a sa place, et laissez le fuseau horaire et les langues le suivre.
- **Modifiez une valeur pour une raison précise**, par exemple pour une francophone installée en Allemagne : changez l’ordre des langues, gardez le fuseau horaire.
- **Ne régénérez pas sans raison l’empreinte d’un profil qui fonctionne.** Un appareil qui change soudainement est exactement ce que vous voulez éviter.
- **Réservez chaque profil à un seul compte** ou à un ensemble de comptes étroitement liés.

La liste complète des paramètres, avec le rôle de chacun et le moment opportun pour le modifier, se trouve dans le [guide des paramètres d’empreinte](/docs/profiles/fingerprint). Si vous partez de zéro, [créez votre premier profil](/docs/getting-started/first-profile) et regardez le résumé d’une ligne en haut de son onglet Fingerprint : c’est l’appareil que le profil présentera, à chaque fois.
