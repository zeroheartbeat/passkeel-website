---
title: 'Ordinateur portable perdu ou remplacé : retrouver tous vos profils sur un nouvel ordinateur'
description: 'Votre portable a été perdu, volé ou ne démarre plus. Que faire d’abord, comment vos profils PassKeel reviennent sur un nouvel ordinateur, et comment vous y préparer.'
date: 2026-12-20
tags: ['sync', 'security', 'guides']
---

Un portable reste oublié dans un train. Ou il tombe d’un bureau, ou il refuse simplement de démarrer un matin. Vos profils de navigateur étaient dessus : la petite boutique que vous tenez à côté, les comptes de vos clients en freelance, votre messagerie personnelle et votre banque. Et maintenant ?

Cet article s’adresse aux particuliers qui utilisent PassKeel sur leur propre portable. Il traite trois points : ce qu’il faut faire dans la première heure si le portable a été perdu ou volé, comment retrouver tous vos profils sur un nouvel ordinateur, et ce qu’il faut mettre en place dès aujourd’hui pour qu’un portable perdu soit un désagrément, pas une catastrophe.

Une précision honnête d’abord. Retrouver ses profils dépend de la **synchronisation cloud**, incluse dans toutes les formules à partir de Solo. La formule Free n’a pas de synchronisation : ses profils restent sur l’ordinateur où ils ont été créés, et si cet ordinateur disparaît, eux aussi. Nous y revenons plus bas.

## Portable perdu ou volé : la première heure

Commencez par le compte, pas par les profils. Utilisez un autre ordinateur équipé de PassKeel, ou le nouveau une fois PassKeel installé.

1. **Déconnectez le portable perdu.** Ouvrez **Account > Computers** (compte > ordinateurs). Chaque ordinateur y figure avec son nom, son système, sa carte graphique et la dernière fois qu’il a été vu. Choisissez **Sign out** (déconnecter) à côté du portable manquant. Cela met fin à ses sessions et libère les profils qu’il avait ouverts, pour qu’ils puissent s’ouvrir ailleurs.
2. **Changez votre mot de passe.** Sous **Account > Security**, choisissez **Change password** (modifier le mot de passe) et cochez **Sign out all other computers** (déconnecter tous les autres ordinateurs). Vos profils restent chiffrés avec les mêmes clés ; seul le mot de passe qui les déverrouille change.
3. **Activez la connexion en deux étapes** si ce n’est pas déjà fait. Elle demande un code à 6 chiffres d’une application d’authentification quand quelqu’un se connecte sur un nouvel ordinateur.

Déconnecter un ordinateur n’efface rien à distance. Les fichiers déjà présents sur le disque du portable y restent. Ce qui les protège, c’est ce que vous avez mis en place avant : le chiffrement du disque et la connexion de Windows, et le verrouillage par PIN de PassKeel. Pour un profil où **Lock with PIN** (verrouiller avec le PIN) est activé, les cookies et les identifiants enregistrés sont chiffrés : une copie de ses fichiers ne sert à rien sans votre PIN.

Si un profil contenait quelque chose de sensible sans être verrouillé, partez du principe que quelqu’un pourrait utiliser ses sessions. Déconnectez-vous de ce site depuis un autre appareil, si le site le permet, et changez le mot de passe du site.

## Retrouver vos profils sur le nouvel ordinateur

Cette partie est courte, car la synchronisation fait le travail.

1. Installez PassKeel depuis le Microsoft Store sur le nouvel ordinateur. Une seule installation comprend le navigateur ; vous n’avez besoin de rien d’autre.
2. Connectez-vous avec votre adresse e-mail et votre mot de passe (et le code de votre application d’authentification, si la connexion en deux étapes est activée).
3. PassKeel ajoute les profils que vous avez synchronisés, et le dit : « Signed in. 12 profiles from your other computers were added. » (connecté, 12 profils de vos autres ordinateurs ont été ajoutés ; avec votre propre nombre).

Les profils apparaissent tout de suite dans la liste, avec le statut **In the cloud** (dans le cloud). Les fichiers de chaque profil se téléchargent la première fois que vous l’ouvrez sur cet ordinateur : vous n’attendez donc pas que tout arrive d’un coup.

Chaque profil revient avec :

- ses cookies, son stockage local et ses identifiants enregistrés, pour que vous restiez connecté à la plupart des sites,
- ses fenêtres et onglets ouverts,
- tous les réglages de l’empreinte, ses notes, ses étiquettes et son groupe,
- son proxy, mot de passe compris (ajouté à la bibliothèque de proxys de cet ordinateur),
- son verrouillage par PIN et son état masqué.

La liste complète se trouve dans [Fonctionnement de la synchronisation cloud](/fr/docs/sync/how-it-works).

### Le même appareil, sur un autre matériel

Votre nouveau portable a sans doute une autre carte graphique ou un autre écran. Un profil garde sa propre identité partout où il s’ouvre, y compris la carte graphique qu’il annonce : les sites voient le même appareil qu’avant. Si la nouvelle carte graphique vient d’un autre fabricant, PassKeel vous le signale : le profil montre toujours son ancienne carte graphique aux sites, mais les dessins viennent du nouveau matériel et sortent un peu différents, un peu comme après une mise à jour de pilote.

Si le nouvel écran n’a pas la même taille, choisissez **Fit this monitor** (adapter à cet écran) dans l’onglet **Fingerprint** du profil. Il reprend la taille et l’échelle de cet écran, sans rien changer d’autre. Les détails sont dans [Profils sur d’autres ordinateurs](/fr/docs/profiles/other-computers).

### Ce qu’il faut reconfigurer

Certaines choses appartiennent à un ordinateur, pas à un profil, et ne suivent donc pas :

- **Les extensions.** La bibliothèque d’extensions et le choix des extensions de chaque profil sont propres à chaque ordinateur. Les données d’une extension (ses réglages) sont synchronisées : dès que vous ajoutez à nouveau l’extension, ses réglages reviennent.
- **Les modèles**, **les enregistrements et planifications d’automatisation**, **les clés d’API** et les réglages de l’application.
- **Les données hors ligne de quelques grandes applications web.** Pour garder des envois légers, les grosses bases de données hors ligne d’applications comme Gmail, Slack ou WhatsApp Web ne sont pas synchronisées. Leurs cookies le sont, donc vous restez en général connecté, mais certains sites gardent la connexion dans ces données, et il faudra peut-être vous y reconnecter.

### Votre messagerie revient aussi

Si vous utilisez **Mails**, les réglages de chaque compte de messagerie, connexion et proxy compris, se synchronisent comme les profils : les comptes fonctionnent tout de suite sur le nouvel ordinateur. Les messages eux-mêmes viennent du serveur de messagerie, donc le premier téléchargement peut prendre du temps avec plusieurs grosses boîtes. Depuis PassKeel 2.5.1, vos profils de navigateur s’ouvrent tout de suite pendant le téléchargement du courrier, et l’entrée **Mails** du menu affiche **Syncing** (synchronisation en cours) jusqu’à la fin.

Les comptes réglés sur **Only on this computer** (« Uniquement sur cet ordinateur ») ne suivent pas ; ajoutez-les à nouveau.

## Ce que vous pouvez perdre

La synchronisation envoie un profil quand il se ferme normalement, et tout ce qui n’est pas encore envoyé environ une fois par minute. Un portable perdu vous coûte donc les changements faits depuis le dernier envoi d’un profil. En pratique, c’est en général la session ouverte au moment où le portable a disparu.

Deux cas méritent réflexion :

- **Les profils « Uniquement sur cet ordinateur ».** Ils n’ont jamais atteint le cloud, par votre choix. Si le portable disparaît, eux aussi. Voyez ce réglage comme « j’accepte de perdre ceci ».
- **Les profils de la formule Free.** Sans synchronisation, il n’existe aucune copie ailleurs. Un export chiffré d’un profil complet est prévu, mais aujourd’hui il n’y a pas de moyen de sauvegarder un profil en dehors de la synchronisation.

Si quelque chose s’est mal passé après le changement, par exemple un profil revenu déconnecté, ouvrez sa fenêtre **Sync…**. Sous **Versions**, PassKeel garde 5 versions antérieures de chaque profil synchronisé, et **Restore** (restaurer) en fait la version actuelle sur tous les ordinateurs. Voir [Versions et conflits](/fr/docs/sync/versions).

## Un portable remplacé, c’est plus simple

Si vous passez à un nouveau portable et que l’ancien fonctionne encore, procédez dans cet ordre :

1. Sur l’ancien portable, fermez vos profils, puis choisissez **⋯ > Sync all** (tout synchroniser) pour envoyer tout ce qui n’est pas encore dans le cloud. Vérifiez la colonne **Status** : vous voulez **Synced** (synchronisé) partout, sauf pour les profils que vous gardez volontairement « Uniquement sur cet ordinateur ».
2. Décidez pour ceux-là. Si vous en voulez un sur le nouveau portable, ouvrez sa fenêtre **Sync…**, activez **Sync this profile** (synchroniser ce profil) et laissez-le s’envoyer.
3. Connectez-vous sur le nouveau portable et ouvrez quelques profils pour vérifier qu’ils sont comme vous les avez laissés.
4. Sur l’ancien portable, choisissez **Sign out** et cochez **Also remove this account's profiles from this computer** (retirer aussi les profils de ce compte de cet ordinateur). PassKeel vous avertit si un profil n’a jamais été synchronisé, car il serait perdu. Confirmez avec **Remove and sign out**.

Notre [check-list pour un nouvel ordinateur de travail](/fr/blog/new-work-computer-checklist) détaille le même changement.

## Se préparer dès aujourd’hui, en dix minutes

Le bon moment pour penser à un portable perdu, c’est avant de le perdre :

- **Gardez la synchronisation activée** pour chaque profil que vous ne voudriez pas reconstruire. Elle est activée par défaut tant que vous êtes connecté, à partir de Solo.
- **Activez la connexion en deux étapes** et enregistrez les 10 codes de récupération dans votre gestionnaire de mots de passe, pas seulement sur le portable. Si vous perdez votre téléphone, un code de récupération fonctionne sur la page de réinitialisation du mot de passe.
- **Verrouillez les profils importants** avec votre PIN : banque, paiements et comptes clients où il y a de l’argent en jeu. Voir [Profils verrouillés par PIN et masqués](/fr/docs/profiles/protection).
- **Activez le chiffrement de disque de Windows** et une connexion Windows. PassKeel protège ses propres secrets, mais ce n’est pas un chiffrement complet du disque.
- **Jetez de temps en temps un œil à Account > Computers** et déconnectez les ordinateurs que vous n’utilisez plus.

## Ce que PassKeel ne peut pas faire

PassKeel ne peut ni retrouver votre portable ni l’effacer à distance. Ce n’est ni un VPN ni une sauvegarde de tout votre ordinateur : vos documents et photos ont besoin de leur propre sauvegarde. Et il ne peut pas vous déconnecter d’un site à votre place ; c’est le rôle de la page de sécurité de chaque site. Ce qu’il peut faire : ramener vos profils de navigateur, connectés et vus comme le même appareil.

## Pour commencer

Téléchargez PassKeel depuis le Microsoft Store sur la [page de téléchargement](/fr/download), connectez-vous et vérifiez que vos profils importants affichent **Synced**. Si vous êtes en formule Free et voulez ce filet de sécurité, la [page des tarifs](/fr/pricing) indique quelles formules incluent la synchronisation. Pour comprendre la synchronisation et le passage de relais en détail, lisez [Comment fonctionnent la synchronisation chiffrée et le passage de relais](/fr/blog/encrypted-sync-and-hand-over).
