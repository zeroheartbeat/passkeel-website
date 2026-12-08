---
title: 'Keel Browser'
slug: keel-browser
description: 'Keel est notre navigateur basé sur Chromium : l’installer seul, ce qu’il change par rapport à Chromium, Memory Saver, et comment Keel Engine exécute chaque profil PassKeel.'
keywords: 'navigateur keel installer mise à jour désinstaller onglets en veille moteur mode géré keel browser chromium 160 install microsoft store winget 9NKLMVT3PPZK update uninstall memory saver sleeping tabs widevine engine keel engine managed mode'
---

Keel est notre propre navigateur, construit à partir de Chromium 160. Il existe en deux builds issues du même code :

- **Keel Browser**, un navigateur que vous pouvez installer et utiliser seul, gratuitement.
- **Keel Engine**, la build que PassKeel lance pour chaque profil. Vous ne l’installez pas séparément : il est fourni avec PassKeel.

![La page Nouvel onglet de Keel avec sa barre d’onglets, sa barre d’outils, un champ de recherche et un bouton Customize Keel.](../../../assets/shots/keel/keel-new-tab.webp)

## Installer Keel Browser

Keel Browser est disponible dans le Microsoft Store (Windows 10 version 2004 ou ultérieure, ou Windows 11, 64 bits). Choisissez le badge **Download from the Microsoft Store** sur la [page de téléchargement](/download#keel), puis **Obtenir** (ou **Installer**) dans le Store, ou cherchez **Keel Browser** dans l’application Store. Depuis un terminal (PowerShell ou Invite de commandes), utilisez winget :

```powershell
winget install --id 9NKLMVT3PPZK --source msstore
```

Il s’installe pour votre utilisateur Windows sans droits d’administrateur et ajoute Keel au menu Démarrer. Microsoft le signe : Windows l’installe donc sans avertissement.

Keel ne se définit pas lui-même comme navigateur par défaut et n’ajoute ni service ni tâche planifiée. Pour en faire votre navigateur par défaut, choisissez-le dans **Paramètres > Applications > Applications par défaut** de Windows.

### Mises à jour

Le Microsoft Store met Keel à jour automatiquement. Pour le mettre à jour tout de suite, ouvrez le Store, allez dans **Bibliothèque** (ou **Téléchargements**) et choisissez **Obtenir les mises à jour**, ou exécutez `winget upgrade --id 9NKLMVT3PPZK`.

### Désinstaller

Utilisez **Paramètres > Applications > Applications installées > Keel Browser > Désinstaller**, ou `winget uninstall --id 9NKLMVT3PPZK`. Comme pour les autres applications du Store, la désinstallation supprime aussi les données de navigation de Keel sur cet ordinateur (favoris, historique, mots de passe enregistrés, réglages). Pour conserver vos favoris, exportez-les d’abord : **Bookmarks > Bookmark manager > Export bookmarks** (favoris > gestionnaire de favoris > exporter les favoris).

### Passer de la version setup à la version Store <span id="moving-from-the-setup-version"></span>

Avant d’être disponible dans le Microsoft Store, Keel Browser était distribué sous forme de programme d’installation. Cette version ne se met pas à jour d’elle-même vers la version Store. Pour passer de l’une à l’autre :

1. Fermez toutes les fenêtres Keel.
2. Désinstallez la version setup dans **Paramètres > Applications > Applications installées > Keel**. Vos données de navigation sont conservées dans `%LOCALAPPDATA%\Keel\User Data`.
3. Installez Keel Browser depuis le Microsoft Store (voir ci-dessus). Il s’ouvre avec les données de navigation laissées par la version setup.

Ne gardez pas les deux installés : ils ne partagent pas les modifications que vous effectuez après le passage.

## Ce que Keel change

Sous le capot, c’est Chromium : les sites fonctionnent donc comme dans Chrome, et les extensions du Chrome Web Store, les DevTools, la visionneuse PDF, l’impression, le correcteur orthographique et Safe Browsing sont tous présents. Ce qui change, c’est ce qui s’exécute par défaut :

- **Retirés de la build :** les ressources Gemini et le service de modèle d’IA embarqué, la VR et l’AR, l’hôte Chrome Remote Desktop, Cast, Live Caption, Lens, le mode arrière-plan et Family Link.
- **Désactivés :** Gemini dans Chrome, Privacy Sandbox Topics et les rapports d’attribution, les indications et téléchargements de modèles d’Optimization Guide, Journeys et les fonctions Shopping.
- **La connexion Google** est désactivée par défaut, et il n’y a ni statistiques d’utilisation ni rapports de plantage, sauf si vous les activez.
- **Médias :** la lecture H.264, AAC et MP3 est incluse. Widevine (pour les vidéos protégées) se télécharge de lui-même quelques minutes après le premier démarrage ; la protection au niveau matériel n’est pas disponible.

Les fonctions qui nécessitent les clés d’API de Google (connexion et synchronisation Google, Traduction, reconnaissance vocale côté serveur, localisation réseau) ne fonctionnent pas dans Keel.

## Memory Saver

Memory Saver est **activé dès le premier démarrage**, réglé sur **Maximum** : les onglets que vous n’avez pas utilisés depuis un moment (environ deux heures) sont déchargés pour libérer leur mémoire, et se rechargent lorsque vous cliquez dessus.

- Les onglets en veille se repèrent facilement : un titre atténué et une icône grise et pâlie.
- Les sites à fil d’actualité (YouTube, Reddit, X, Facebook, Instagram, LinkedIn, TikTok) attendent plus longtemps avant de se mettre en veille.
- Lorsqu’un onglet se réveille, Keel restaure la position de défilement sur la plupart des sites.
- Modifiez ce réglage dans **Settings > Performance**, ou désactivez-le.

![La barre d’onglets de Keel avec deux onglets en veille atténués à côté d’onglets actifs.](../../../assets/shots/keel/keel-sleeping-tabs.webp)

![Les réglages Performance de Keel avec Memory Saver activé et réglé sur Maximum.](../../../assets/shots/keel/keel-settings-performance.webp)

## Plusieurs moniteurs

Avec des moniteurs en mode étendu, Chromium pouvait ouvrir les menus, les bulles et les fenêtres contextuelles sur le mauvais moniteur lorsque l’échelle d’affichage était forcée. Keel corrige ce problème dans le code d’affichage : les menus, les bulles, les fenêtres contextuelles et les positions des fenêtres arrivent tous sur le bon écran.

## Le moteur de PassKeel

Chaque profil PassKeel s’exécute dans **Keel Engine**. Il se présente comme un Chromium ordinaire, de sorte qu’un profil peut annoncer de façon cohérente Chrome ou Edge, et ajoute un mode géré conçu pour les gestionnaires de profils :

- Les réglages d’un profil atteignent les processus du navigateur, du réseau, du GPU et des pages **avant le chargement de la première page**, dans chaque cadre, chaque fenêtre contextuelle et chaque worker. Aucune extension, aucun script injecté, aucune surcharge par les DevTools. Voir [Réglages de l’empreinte](/docs/profiles/fingerprint).
- Les mots de passe des proxys et la clé de stockage du profil parviennent au moteur par un canal privé, jamais dans un fichier ni sur la ligne de commande.
- Le moteur refuse les ports de débogage à distance ; vos outils se connectent via le pont protégé par jeton de PassKeel (voir [Connecter Puppeteer, Playwright ou Selenium](/docs/automation/connect)).
- Lorsqu’un proxy est défini, rien ne se rabat sur une connexion directe, les noms d’hôte sont résolus via le proxy, et l’UDP qui ne peut pas passer par le proxy est bloqué.
- Les réglages contradictoires sont refusés avec une erreur claire, au lieu de produire une identité à moitié réelle.
- Le [synchroniseur de fenêtres](/docs/automation/synchronizer) utilise la capture et la relecture des saisies propres au moteur.
- Un profil conserve la carte graphique qu’il annonce lorsqu’il s’ouvre sur un ordinateur doté d’un autre matériel. Le rendu utilise toujours le GPU de cet ordinateur, et les polices, les emoji et les contrôles de formulaire restent ceux de l’ordinateur.

Keel Engine conserve les fonctions habituelles de Chrome (il ne retire pas les fonctions Google, car un profil qui annonce Chrome doit se comporter comme Chrome). Son Memory Saver est réglé sur **Balanced** (équilibré, environ quatre heures).

PassKeel installe et met à jour le moteur lui-même ; installer Keel Browser n’est pas nécessaire et n’a aucun effet sur lui.

## Plateformes

Windows 10 et 11 (64 bits) uniquement pour l’instant. macOS et Linux sont prévus.

<div class="pk-note pk-planned">

Les mises à jour automatiques du navigateur autonome, et des builds macOS et Linux.

</div>

Voir la [page produit de Keel Browser](/products/keel-browser) et les [notes de version](/release-notes#keel).
