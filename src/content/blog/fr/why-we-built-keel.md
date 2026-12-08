---
title: "Pourquoi nous avons créé notre propre navigateur"
description: "Pourquoi PassKeel tourne sur Keel, notre propre build de Chromium, plutôt que sur un navigateur standard doté d’une extension ou de correctifs, et ce que Keel change au quotidien."
date: 2026-11-28
tags: ['keel', 'ingénierie']
---

PassKeel aurait pu être une application qui lance Chrome avec un autre dossier de données utilisateur et une extension qui réécrit quelques valeurs. Beaucoup d’outils ont commencé ainsi. Nous avons décidé très tôt que ce ne serait pas le cas, et que chaque profil PassKeel s’exécuterait dans un navigateur que nous construisons nous-mêmes. Ce navigateur, c’est **Keel**, construit à partir de Chromium 160. Cet article explique pourquoi, ce que cela a demandé, et pourquoi nous avons fini par publier Keel aussi comme navigateur à part entière.

## Ce qu’un gestionnaire de profils attend d’un navigateur

Un gestionnaire de profils demande à un navigateur des choses pour lesquelles les navigateurs ne sont pas conçus :

1. **Un appareil différent dans chaque profil.** Chaque profil présente son propre écran, sa carte graphique, son fuseau horaire, ses langues, etc., et tout cela doit tenir partout : dans la page, dans les iframes, dans les workers, dans les en-têtes réseau et dans ce que rapporte le processus GPU.
2. **Avant le premier octet.** Les valeurs doivent être en place avant l’exécution du moindre code de la page. Un script qui réécrit des valeurs après le démarrage d’une page fait la course avec elle, et la perd parfois.
3. **Des secrets qui restent secrets.** Les mots de passe des proxys et la clé qui chiffre les données d’un profil ne doivent pas se trouver dans un fichier ou sur une ligne de commande que n’importe quel processus peut lire.
4. **Une automatisation sans signe révélateur.** Puppeteer, Playwright et Selenium se connectent normalement par un port de débogage à distance, et un navigateur lancé pour l’automatisation se comporte différemment.
5. **Pas d’échecs silencieux.** Si un proxy tombe, le profil ne doit pas basculer sur votre vraie connexion.

On peut approcher une partie de tout cela de l’extérieur, avec des extensions, des scripts injectés et des surcharges DevTools. Chaque approche laisse des failles, et ce sont précisément ces failles que recherche le fingerprinting : une valeur correcte dans la page mais fausse dans un worker est pire que pas de modification du tout.

## Tout faire dans le moteur

Nous avons donc déplacé le travail à l’intérieur. Keel Engine, le build que lance PassKeel, dispose d’un mode géré conçu pour les gestionnaires de profils :

- **Les paramètres sont appliqués nativement.** Les paramètres d’un profil atteignent les processus du navigateur, du réseau, du GPU et des pages avant la première navigation, dans chaque frame, pop-up et worker. Il n’y a ni extension, ni script injecté, ni surcharge DevTools qu’une page pourrait détecter.
- **Les secrets passent par un canal privé.** Les mots de passe des proxys et la clé de stockage du profil parviennent au moteur par un pipe privé, jamais dans un fichier ni sur la ligne de commande.
- **Pas de port de débogage.** En mode géré, le moteur refuse les ports de débogage à distance. Les outils d’automatisation se connectent via la passerelle de PassKeel protégée par jeton, qui communique avec le navigateur par ce même canal privé. Rien ne change dans le lancement lorsqu’un outil se connecte.
- **Routage strict par le proxy.** Quand un proxy est défini, rien ne bascule sur une connexion directe, les noms d’hôte sont résolus via le proxy, et le trafic UDP qui ne peut pas passer par le proxy est bloqué.
- **Contrôles de cohérence.** Des paramètres contradictoires sont refusés avec une erreur claire, au lieu de produire une identité à moitié crédible.
- **Saisie native.** Le synchroniseur de fenêtres utilise la capture et la relecture de saisie propres au moteur, plus rapides et plus fiables que des événements simulés par script.

Keel Engine se présente comme un Chromium ordinaire : un profil peut donc se déclarer Chrome ou Edge de façon cohérente, et le moteur conserve l’ensemble des fonctionnalités habituelles de Chrome. Un profil qui se dit Chrome doit se comporter comme Chrome.

## Un appareil qui voyage

Maîtriser le moteur nous a aussi permis de résoudre un problème hors de portée des approches extérieures. Les profils se synchronisent entre ordinateurs, et les ordinateurs n’ont pas le même matériel graphique. Un profil créé sur un ordinateur de bureau équipé d’un fabricant de cartes graphiques devrait, sur un portable équipé d’un autre fabricant, soit changer d’identité, soit refuser de s’ouvrir. Depuis la version r4 du moteur, un profil conserve le GPU qu’il annonce sur n’importe quel ordinateur. L’affichage utilise toujours la vraie puce graphique de l’ordinateur, et les polices, les emoji et les contrôles de formulaire restent ceux de l’ordinateur, mais l’identité présentée par le profil est celle avec laquelle il a été créé.

## Ce que cela coûte

Maintenir un fork de Chromium représente un vrai travail. Chromium est énorme, il évolue vite, et un fork qui prend du retard devient un problème de sécurité. Notre approche : garder des modifications petites et bien délimitées, les maintenir sous forme de correctifs que nous reportons sur chaque nouvelle version de Chromium, et tester chaque build sur les sites et les vérifications dont nos utilisateurs dépendent. La version du navigateur d’un profil correspond toujours au Keel qui tourne réellement, car un navigateur qui annonce une version tout en prenant en charge les fonctionnalités d’une autre se repère facilement.

Nous disons aussi clairement ce qui ne fonctionne pas. Les fonctionnalités qui exigent des clés d’API Google, comme la connexion et la synchronisation Google, la traduction, la reconnaissance vocale côté serveur et la localisation par le réseau, ne fonctionnent pas dans Keel. Et pour l’instant, Keel fonctionne uniquement sous Windows 10 et 11 ; macOS et Linux sont prévus.

## Pourquoi le proposer aussi comme navigateur

Une fois que nous avions un navigateur en qui nous avions confiance, l’utiliser tous les jours était le test naturel, et certaines modifications faites pour les profils se sont révélées être ce que nous attendions aussi d’un navigateur du quotidien. Keel existe donc aussi sous le nom de **Keel Browser**, un navigateur gratuit que vous pouvez installer seul.

Les différences portent sur ce qui tourne par défaut :

- **Memory Saver est activé d’emblée.** Les onglets inactifs sont libérés et se rechargent quand vous cliquez dessus. Les onglets en veille sont grisés dans la barre d’onglets, les sites de fils d’actualité attendent plus longtemps avant de se mettre en veille, et Keel restaure votre position de défilement sur la plupart des sites. Dans notre propre test d’onglets en arrière-plan, la mémoire privée est passée d’environ 2,6 Go à environ 590 Mo en 12 minutes à mesure que les onglets étaient libérés, avec un délai de libération raccourci pour le test.
- **Moins de choses en arrière-plan.** Les ressources Gemini, le service de modèles d’IA sur l’appareil, la VR et l’AR, l’hôte Bureau à distance, Cast et Live Caption sont retirés du build. Gemini dans Chrome, Privacy Sandbox Topics et les rapports d’attribution, les téléchargements de modèles d’Optimization Guide, les fonctionnalités Shopping et Lens sont désactivés. La connexion Google est désactivée par défaut, et aucune statistique d’utilisation ni aucun rapport de plantage n’est envoyé sauf si vous les activez.
- **Des menus sur le bon écran.** Avec des écrans en mode étendu et une mise à l’échelle forcée, Chromium pouvait ouvrir les menus, les bulles et les pop-ups sur le mauvais écran. Nous avons trouvé la cause dans le code d’affichage et l’avons corrigée à la source : menus, bulles, pop-ups et positions de fenêtres s’affichent désormais au bon endroit.

Tout le reste, c’est Chromium : les extensions du Chrome Web Store, DevTools, le lecteur PDF, l’impression, le correcteur orthographique et Safe Browsing fonctionnent, et la lecture H.264, AAC et MP3 est incluse. Widevine, pour les vidéos protégées, se télécharge tout seul quelques minutes après le premier démarrage.

Keel Browser s’obtient sur le Microsoft Store, s’installe par utilisateur sans droits d’administrateur, ne se définit pas comme navigateur par défaut et n’ajoute ni service ni tâche planifiée ; le Store se charge de ses mises à jour.

## Deux builds, une seule base de code

En résumé : Keel est une seule base de code avec deux builds. **Keel Engine** exécute chaque profil PassKeel, conserve les fonctionnalités de Chrome et ajoute le mode géré. **Keel Browser** est le navigateur du quotidien, plus discret par défaut. Installer l’un n’affecte pas l’autre, et PassKeel apporte toujours son propre moteur.

Pour en savoir plus : la [page Keel Browser](/products/keel-browser), la [documentation de Keel](/docs/keel-browser) et les [notes de version](/release-notes#keel), qui listent chaque build du moteur et du navigateur.
