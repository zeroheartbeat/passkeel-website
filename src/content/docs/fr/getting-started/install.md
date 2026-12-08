---
title: 'Installer PassKeel'
nav: 'Installation'
slug: getting-started/install
description: 'Configuration requise, installation de PassKeel depuis le Microsoft Store ou avec winget, passage depuis la version setup, service d’arrière-plan, mises à jour, emplacement de vos données et désinstallation.'
keywords: 'installer installation désinstaller mise à jour configuration requise service arrière-plan démarrage dossier données install microsoft store winget msstore 9NVJFL3XC41F setup move migrate uninstall update requirements windows 10 11 tray background service startup data folder'
---

## Configuration requise

| | |
|---|---|
| Système d’exploitation | Windows 10 (version 2004 ou ultérieure) ou Windows 11, 64 bits (x64) |
| Mémoire | Prévoyez environ 600 Mo par profil ouvert ; 16 Go permettent d’en garder beaucoup ouverts |
| Disque | Environ 1 Go pour l’application et son navigateur, plus vos profils |
| Réseau | Une connexion internet pour la connexion au compte, les vérifications de licence et la synchronisation |
| Graphismes | Un pilote graphique est recommandé. Les ordinateurs qui n’en ont pas (machines virtuelles, sessions Bureau à distance) fonctionnent avec le rendu logiciel, plus lentement |

Des versions macOS et Linux sont prévues, sans date pour l’instant.

## 1. Obtenir PassKeel dans le Microsoft Store

PassKeel est disponible dans le Microsoft Store. Choisissez le badge **Download from the Microsoft Store** sur la [page de téléchargement](/download), puis **Obtenir** (ou **Installer**) dans le Store. Microsoft signe l’application : Windows l’installe donc sans avertissement, et le Store la tient à jour.

Vous pouvez aussi chercher **PassKeel** dans l’application Store, ou l’installer depuis un terminal (PowerShell ou Invite de commandes) avec winget :

```powershell
winget install --id 9NVJFL3XC41F --source msstore
```

La première fois que vous utilisez la source Microsoft Store, winget peut vous demander d’accepter ses conditions et le contrat de l’application : répondez **Y**.

## 2. Ce qui est installé

Une seule installation vous donne l’application, son service d’arrière-plan et le navigateur Keel : vous n’avez besoin de rien d’autre. PassKeel s’installe pour votre seul utilisateur Windows et ne demande **aucun droit d’administrateur**. Vous n’avez pas besoin du Visual C++ Redistributable.

La fenêtre de l’application utilise WebView2, fourni avec Windows 11 et avec Windows 10 à jour. Si la fenêtre reste vide sur un Windows 10 plus ancien, installez le **WebView2 Runtime** de Microsoft, puis rouvrez PassKeel.

## 3. Ouvrir PassKeel

Ouvrez **PassKeel** depuis le menu Démarrer (ou choisissez **Ouvrir** dans le Store).

## 4. Premier démarrage

PassKeel s’ouvre sur la page de connexion. En arrière-plan, il prépare son navigateur la première fois ; si vous voyez « Getting the browser ready… You can create profiles in a moment. » (préparation du navigateur, vous pourrez créer des profils dans un instant), patientez quelques secondes.

Poursuivez avec [Créer votre compte et vous connecter](/docs/getting-started/account).

## Le service d’arrière-plan et l’icône de la zone de notification

PassKeel comporte deux parties :

- la **fenêtre de l’application**, où vous gérez les profils, et
- le **service d’arrière-plan**, qui exécute vos profils, l’[API locale](/docs/local-api) et l’automatisation.

Fermer la fenêtre ne ferme pas vos profils : PassKeel garde une icône dans la zone de notification. Cliquez dessus, ou choisissez **Open PassKeel** dans son menu, pour faire revenir la fenêtre.

- Le service d’arrière-plan **démarre à l’ouverture de votre session Windows** (activé par défaut) : les scripts peuvent donc utiliser l’API locale avant même que vous ouvriez la fenêtre. Pour le désactiver ou l’activer, utilisez **Paramètres > Applications > Démarrage** dans Windows et l’interrupteur **PassKeel background service**.
- **Quit PassKeel** (quitter PassKeel), dans le menu de la zone de notification, ferme l’application et son service. Les fenêtres de navigateur ouvertes restent ouvertes.
- **Quit PassKeel completely** (quitter complètement PassKeel), sous **Settings > Diagnostics > Background service**, ferme d’abord chaque profil ouvert en l’enregistrant, puis arrête le service.

Si la fenêtre affiche « PassKeel isn't running. Your profiles are safe. » (PassKeel n’est pas en cours d’exécution, vos profils sont en sécurité), choisissez **Start PassKeel**.

## Mises à jour

Le Microsoft Store met PassKeel à jour automatiquement, en arrière-plan. Pour obtenir une nouvelle version tout de suite, ouvrez le Microsoft Store, allez dans **Bibliothèque** (ou **Téléchargements**) et choisissez **Obtenir les mises à jour**. Avec winget : `winget upgrade --id 9NVJFL3XC41F`.

Une mise à jour conserve vos profils, vos réglages et votre connexion. Si PassKeel est en cours d’exécution quand une mise à jour arrive, Windows la termine une fois PassKeel arrêté, par exemple après que vous avez choisi **Quit PassKeel** dans le menu de la zone de notification, ou à votre prochaine ouverture de session Windows.

Le navigateur a ses propres mises à jour sous **Settings > Browser**. Voir [Keel Browser et le moteur](/docs/keel-browser#le-moteur-de-passkeel).

## Emplacement de vos données

Tout ce que PassKeel stocke sur votre ordinateur se trouve dans `%LOCALAPPDATA%\PassKeel` : la base de données des profils, les données de navigateur de chaque profil, les versions installées du navigateur, les journaux et les réglages. **Settings > Data and storage** affiche le **Data folder** (dossier des données), le **Profiles folder** (dossier des profils) et le **Logs folder** (dossier des journaux), chacun avec **Show folder** (afficher le dossier).

Les mots de passe et les clés stockés sur votre ordinateur (mots de passe des proxys, votre connexion) sont protégés par la protection des données de Windows, liée à votre compte Windows.

<div class="pk-note pk-tip">

Utilisation avancée : définissez la variable d’environnement `PASSKEEL_DATA_DIR` avant le démarrage de PassKeel pour conserver ses données dans un autre dossier, par exemple sur un disque plus grand.

</div>

## Désinstaller

Dans Windows, utilisez **Paramètres > Applications > Applications installées > PassKeel > Désinstaller**, ou faites un clic droit sur PassKeel dans le menu Démarrer et choisissez **Désinstaller**. Avec winget : `winget uninstall --id 9NVJFL3XC41F`.

<div class="pk-note pk-warning">

Avant de désinstaller, vérifiez que chaque profil que vous voulez garder est synchronisé avec votre compte. La désinstallation peut supprimer les données de PassKeel sur cet ordinateur, y compris les profils conservés **Only on this computer** (« Uniquement sur cet ordinateur »).

</div>

- Les profils synchronisés restent dans votre compte. Réinstallez PassKeel, connectez-vous, et ils reviennent.
- Pour supprimer aussi du cloud les profils synchronisés, voir [Supprimer votre compte](/docs/account/privacy#supprimer-votre-compte).
- Un dossier défini avec `PASSKEEL_DATA_DIR` vous appartient : la désinstallation ne le supprime jamais.

## Passer de la version setup à la version Store <span id="moving-from-the-setup-version"></span>

Avant d’être disponible dans le Microsoft Store, PassKeel était distribué sous forme de programme d’installation (`PassKeel-<version>-setup.exe`). Cette version ne se met pas à jour d’elle-même vers la version Store. Pour passer de l’une à l’autre en conservant vos profils :

1. **Ouvrez la version setup et connectez-vous à votre propre compte.** Si plusieurs comptes PassKeel utilisent cet utilisateur Windows, connectez-vous d’abord au vôtre : les profils de l’ordinateur qui ne sont encore liés à aucun compte vont au compte connecté.
2. **Laissez la synchronisation se terminer.** La synchronisation est activée par défaut tant que vous êtes connecté. Attendez qu’aucun profil ne soit plus en cours d’envoi. Les profils conservés **Only on this computer** ne sont pas envoyés ; ils restent dans le dossier des données (étape suivante), mais si vous voulez en garder une copie dans votre compte, activez maintenant la synchronisation pour eux et laissez-la se terminer.
3. **Quittez PassKeel** : faites un clic droit sur l’icône de la zone de notification et choisissez **Quit PassKeel**.
4. **Désinstallez la version setup** : **Paramètres > Applications > Applications installées > PassKeel > Désinstaller**. Laissez **Delete the application data** (supprimer les données de l’application) **désactivé** (c’est le cas par défaut). La version Store est une application distincte, mais elle lit le même dossier de données, `%LOCALAPPDATA%\PassKeel`, et retrouve donc les profils que la version setup y a laissés.
5. **Installez PassKeel depuis le Microsoft Store** (voir l’[étape 1](#1-obtenir-passkeel-dans-le-microsoft-store)).
6. **Ouvrez PassKeel et connectez-vous** avec le même compte. Vos profils figurent dans la liste, et vos profils synchronisés reviennent dans tous les cas : ceux qui ne sont pas sur cet ordinateur se téléchargent quand vous les ouvrez.

<div class="pk-note pk-info">

Ne gardez pas les deux versions installées. Elles partagent un même dossier de données et un seul service d’arrière-plan peut fonctionner à la fois : la seconde utiliserait le service de la première, ou ne démarrerait pas du tout.

</div>
