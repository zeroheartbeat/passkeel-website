---
title: 'Fonctionnement de la synchronisation cloud'
nav: 'Fonctionnement de la synchro'
slug: sync/how-it-works
description: 'Ce que PassKeel synchronise, comment c’est chiffré (et le compromis lié à la récupération), quand ont lieu les envois, les limites des formules, la conservation d’un profil sur un seul ordinateur, l’utilisation hors ligne et les libellés de statut de synchronisation.'
keywords: 'synchronisation cloud chiffrée chiffrement de bout en bout séquestre récupération envoi automatique uniquement sur cet ordinateur hors ligne limite de formule stockage taille statut synchronisé deux versions tout synchroniser cloud sync encrypted encryption end-to-end escrow recovery upload automatic only on this computer offline plan limit storage size cap status synced waiting two versions sync all'
---

La synchronisation cloud garde vos profils identiques sur tous vos ordinateurs. Ouvrez un profil sur votre ordinateur fixe le matin et sur votre portable le soir : mêmes cookies, mêmes identifiants, mêmes onglets et mêmes réglages, et même identité d’appareil.

La synchronisation est **activée par défaut** tant que vous êtes connecté, dans chaque formule avec synchronisation (à partir de Solo). La formule Free n’a pas de synchronisation : les profils restent sur l’ordinateur où ils ont été créés, et les réglages de synchronisation indiquent la formule qui l’inclut.

## Ce qui est synchronisé <span id="what-is-synced"></span>

| Synchronisé avec chaque profil | Conservé par ordinateur |
|---|---|
| Nom, notes, étiquettes et nom du groupe | La bibliothèque d’extensions et les extensions qu’utilise chaque profil |
| Chaque réglage d’empreinte, les pages de démarrage et « When it opens » | Les modèles |
| Le proxy (y compris son mot de passe) | Les enregistrements et planifications d’automatisation |
| Cookies, stockage local, IndexedDB, service workers et données de sites en cache | Les clés d’API et les réglages de l’application |
| Identifiants enregistrés | Les versions installées du navigateur |
| Fenêtres et onglets ouverts, pour que « reprendre là où je m’étais arrêté » fonctionne partout | Le journal d’activité local |
| Données d’extension (par exemple les réglages d’une extension) | Les caches du navigateur |
| Verrouillage par PIN et état masqué | |

Le proxy d’un profil synchronisé est ajouté à la bibliothèque de proxys de l’autre ordinateur (ou associé à un proxy existant) lorsque le profil y arrive.

Quelques grosses applications web conservent d’importantes bases de données hors ligne (par exemple Gmail, Slack, Microsoft Teams, WhatsApp Web, Outlook, Google Drive et Docs, Figma et Discord). Leur stockage hors ligne n’est pas synchronisé, afin de garder les envois légers ; leurs cookies et leur stockage local le sont, vous restez donc connecté.

## Comment c’est chiffré

Chaque profil est **chiffré sur votre ordinateur avant d’être envoyé**, en AES-256-GCM, puis transmis via TLS. Les serveurs de PassKeel ne stockent que le résultat chiffré. Votre mot de passe ne quitte jamais votre ordinateur : il déverrouille localement la clé de votre compte, et la connexion prouve que vous le connaissez sans l’envoyer.

<div class="pk-note pk-warning">

**Le compromis lié à la récupération, en clair.** Pour vous permettre de réinitialiser par e-mail un mot de passe oublié *sans perdre vos profils synchronisés*, PassKeel conserve aussi une copie de récupération scellée de la clé de votre compte. La clé qui l’ouvre est conservée à part de notre base de données et de ses sauvegardes, et ne sert qu’aux réinitialisations de mot de passe. Cela signifie que **PassKeel pourrait techniquement déchiffrer les profils synchronisés** : la synchronisation n’est donc pas chiffrée de bout en bout vis-à-vis de nous. Nous avons fait ce choix parce que perdre tous ses profils à cause d’un mot de passe oublié était le risque le plus probable. Si un profil ne doit jamais quitter votre ordinateur, réglez-le sur **Only on this computer** (« Uniquement sur cet ordinateur », voir plus bas). Plus d’informations sur la page [Sécurité](/security).

</div>

Vos données sont stockées dans l’UE (Allemagne, AWS Francfort).

## Quand ont lieu les envois

Vous n’avez rien à faire. PassKeel envoie :

- un nouveau profil quelques secondes après sa création,
- un profil ouvert **lorsqu’il se ferme proprement**,
- tout ce qui n’a pas encore été envoyé, environ une fois par minute, un profil à la fois (les plus récemment utilisés d’abord),
- les modifications du groupe ou du proxy d’un profil fermé, un instant plus tard.

Seules les parties modifiées d’un profil sont envoyées : après le premier envoi, la plupart des synchronisations sont donc légères.

Les profils de vos autres ordinateurs arrivent environ une fois par minute, même lorsque la fenêtre de PassKeel est fermée. Ils apparaissent immédiatement dans la liste ; les fichiers de chaque profil se téléchargent la première fois que vous l’ouvrez ici.

Commandes manuelles, si vous en avez besoin :

- **Sync now** (synchroniser maintenant), dans la boîte de dialogue **Sync…** d’un profil (menu de la ligne), envoie ses modifications ou récupère une version plus récente.
- **⋯ > Sync all** (tout synchroniser) envoie chaque profil qui n’est pas encore dans le cloud, sauf ceux réglés sur « Only on this computer ».
- **⋯ > Check for new profiles** (rechercher de nouveaux profils) récupère immédiatement les profils de vos autres ordinateurs.

Si un profil ne s’est pas fermé normalement (plantage, coupure de courant ou fermeture hors ligne), ses modifications sont envoyées à sa prochaine fermeture propre ou lorsque vous choisissez **Sync now**. Si le serveur de synchronisation est injoignable, les envois sont conservés et retentés d’eux-mêmes.

![La boîte de dialogue de synchronisation pendant l’envoi d’un profil, avec une barre de progression indiquant les fichiers traités.](../../../../assets/shots/app/sync-progress.webp)

## Statut de synchronisation

La colonne **Status** affiche l’état de synchronisation de chaque profil :

| Libellé | Signification |
|---|---|
| **Waiting to sync** (en attente de synchronisation) | Pas encore envoyé ; il le sera sous peu |
| **Syncing…** (synchronisation en cours) | Envoi ou téléchargement en cours |
| **Synced** (synchronisé) | À jour |
| **Open here** (ouvert ici) | Ouvert sur cet ordinateur (il s’envoie à sa fermeture) |
| **Open elsewhere** (ouvert ailleurs) | Ouvert sur un autre ordinateur ; voir [Passage de relais](/docs/sync/hand-over) |
| **In the cloud** (dans le cloud) | Ses fichiers n’ont pas encore été téléchargés sur cet ordinateur ; ils se téléchargent à la première ouverture |
| **Two versions** (deux versions) | Il a été modifié sur deux ordinateurs ; voir [Conflits](/docs/sync/versions#conflits-two-versions) |
| **Taken over** (repris) | Un autre ordinateur l’a repris alors qu’il était ouvert ici |
| **Sync problem** (problème de synchronisation) | La dernière synchronisation a échoué ; ouvrez **Sync…** pour en connaître la raison |
| **Only on this computer** (uniquement sur cet ordinateur) | La synchronisation est désactivée pour ce profil |
| **Not synced: plan full** (non synchronisé : formule pleine) | Votre formule n’a plus de place pour lui dans le cloud |

## Garder un profil sur un seul ordinateur

Ouvrez la boîte de dialogue **Sync…** du profil et désactivez **Sync this profile** (synchroniser ce profil). Son statut devient **Only on this computer** : « PassKeel won't upload it by itself. » (PassKeel ne l’enverra pas de lui-même). Rien ne réactive la synchronisation de soi-même. Une copie déjà présente dans le cloud y reste jusqu’à ce que vous la supprimiez ([Supprimer du cloud](/docs/sync/versions#supprimer-un-profil-du-cloud)).

Les profils présents sur un seul ordinateur comptent toujours dans la limite de profils de votre formule.

## Limites des formules

| | Free | Solo | Pro | Team | Scale |
|---|---|---|---|---|---|
| Profils par compte (synchronisés et locaux confondus) | 5 | 50 | 200 | 1 000 | 5 000 |
| Taille maximale par profil synchronisé | Pas de synchronisation | 200 Mo | 500 Mo | 500 Mo | 500 Mo |
| Stockage de synchronisation chiffrée (total du compte) | Pas de synchronisation | 2 Go | 10 Go | 50 Go | 200 Go |
| Versions antérieures conservées par profil | Pas de synchronisation | 5 | 5 | 5 | 5 |

- **Taille du profil :** si un profil dépasse la limite de votre formule, les données facultatives du navigateur (comme le cache des favicons) sont d’abord exclues, en commençant par les plus volumineuses : « Other computers rebuild it. » (les autres ordinateurs les reconstruisent). Si les données essentielles à elles seules sont trop volumineuses, le profil n’est pas envoyé.
- **Formule pleine :** les profils qui ne tiennent pas affichent **Not synced: plan full** et restent sur cet ordinateur. « It uploads by itself when there's room. » (il s’envoie de lui-même dès qu’il y a de la place).
- **Stockage plein :** les envois s’arrêtent avec « The workspace's storage is full » (le stockage de l’espace de travail est plein) jusqu’à ce que vous libériez de la place (en supprimant les copies cloud inutiles) ou que vous passiez à une formule supérieure.

Voir [Formules et limites](/docs/account/plans).

## Utilisation hors ligne

- PassKeel fonctionne hors ligne avec les profils déjà présents sur votre ordinateur, tant qu’il a joint son service au cours des **72 dernières heures**. Pendant les 24 dernières heures de ce délai, il vous avertit ; ensuite, il cesse d’ouvrir et de créer des profils jusqu’à ce que vous soyez de nouveau en ligne (« PassKeel couldn't reach the PassKeel service for 72 hours… », PassKeel n’a pas pu joindre son service depuis 72 heures). L’affichage de la liste, la modification, la fermeture et l’export fonctionnent toujours.
- L’ouverture d’un profil **synchronisé** vérifie normalement auprès du serveur de synchronisation qu’aucun autre ordinateur ne l’a ouvert. Si le serveur est injoignable, PassKeel indique « Can't reach the sync server to open *name* » (impossible de joindre le serveur de synchronisation pour ouvrir *nom*) et propose **Open offline** (ouvrir hors ligne). Ne le faites que si aucun autre ordinateur n’utilise le profil ; sinon, vous vous retrouverez avec [deux versions](/docs/sync/versions#conflits-two-versions). Les modifications s’envoient à la fermeture suivante, une fois en ligne.

## Déconnexion et autres comptes

Chaque profil appartient à un seul compte. Si quelqu’un d’autre se connecte à PassKeel sur le même ordinateur, il ne voit pas vos profils, ne peut ni les ouvrir ni les envoyer. Lorsque vous vous déconnectez, vos profils restent sur l’ordinateur, masqués, jusqu’à votre prochaine connexion ; voir [Se déconnecter de cet ordinateur](/docs/account/security#se-déconnecter-de-cet-ordinateur).

## Depuis des scripts

`GET /v1/sync/profiles` liste l’état de synchronisation de chaque profil, `POST /v1/profiles/{id}/sync/now` en synchronise un, `PUT /v1/profiles/{id}/sync` active ou désactive la synchronisation, et `POST /v1/sync/all` exécute **Sync all**. Voir la [référence des points de terminaison](/docs/reference/api#compte-et-synchronisation-cloud).
