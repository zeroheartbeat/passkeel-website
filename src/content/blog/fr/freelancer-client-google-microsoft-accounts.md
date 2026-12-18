---
title: 'Freelance pour plusieurs clients : un profil par client pour leurs comptes Google et Microsoft'
description: 'Quand vos clients vous donnent leurs propres comptes Google Workspace ou Microsoft 365, un profil PassKeel par client met fin aux confusions de comptes.'
date: 2026-12-12
tags: ['guides', 'security']
---

En freelance, on collectionne les comptes comme d’autres collectionnent les cartes de fidélité. Un client vous ajoute à son Google Workspace, et vous recevez une adresse à son nom de domaine. Un autre vous ajoute à son locataire Microsoft 365 pour Teams et SharePoint. Un troisième partage seulement un dossier Google Drive avec votre propre Gmail. Et quelque part au milieu, il y a votre messagerie pro, votre outil de facturation et vos comptes personnels.

Cet article s’adresse aux graphistes, développeurs, rédacteurs, consultants et assistants virtuels qui travaillent ainsi. Il montre une organisation simple dans PassKeel : un profil de navigateur par client, pour que les comptes de chaque client restent dans leur propre espace et ne se mélangent jamais avec ceux des autres.

## Le problème d’un seul navigateur pour plusieurs comptes

Google et Microsoft permettent tous deux de se connecter à plusieurs comptes dans un même navigateur. Ça marche, jusqu’au jour où ça ne marche plus :

- **Le mauvais compte s’ouvre.** Vous cliquez sur le lien d’un document client et il s’ouvre avec votre autre compte, qui n’y a pas accès. Vous vous demandez l’accès à vous-même, vous changez de compte ou vous ouvrez une fenêtre privée.
- **« Se connecter avec Google » choisit le mauvais compte.** L’outil d’un client propose de vous connecter avec le dernier compte vu, qui appartient peut-être à un autre client.
- **Les locataires Microsoft s’emmêlent.** Teams, Outlook sur le web et SharePoint retiennent chacun un locataire, et passer d’un client à l’autre oblige à se déconnecter et se reconnecter, parfois avec une nouvelle demande 2FA à chaque fois.
- **Les fichiers atterrissent au mauvais endroit.** Les téléchargements, la liste des fichiers récents et l’historique mélangent tous les clients, comme tout ce que vous collez ou envoyez par erreur.

Rien de dramatique, mais cela coûte quelques minutes plusieurs fois par jour, et le dernier point peut coûter la confiance d’un client.

## Un profil par client

Un **profil** PassKeel est un navigateur à part, avec ses propres cookies, son historique, ses connexions enregistrées, ses extensions et son proxy. Ce que vous faites dans un profil n’apparaît jamais dans un autre. La solution est donc simple : donnez un profil à chaque client et connectez-vous à ses comptes uniquement là.

Pour en créer un, ouvrez **Browser profiles** et choisissez **New browser profile** (ou appuyez sur <kbd>N</kbd>). Seul le nom est obligatoire. Quelques choix valent la peine dès le départ :

- **Name** : un nom facile à rechercher, par exemple `Client – Acme` ou `Acme (M365)`.
- **Group** : un groupe par client convient bien si un client a besoin de plusieurs profils, par exemple un pour son Workspace et un pour l’interface d’administration d’une boutique. Sinon, utilisez un groupe `Clients` et rangez vos profils personnels dans un autre.
- **Tags** : autant que vous voulez, par exemple `google`, `m365`, `forfait`.
- **Proxy** : la plupart des freelances n’en ont pas besoin. Sans proxy, un profil utilise votre propre connexion, celle que les systèmes de connexion de vos clients connaissent déjà. N’utilisez un proxy que si un client vous demande de vous connecter depuis une adresse qu’il vous a fournie.

Choisissez ensuite **Create and open**, connectez-vous au compte Google ou Microsoft du client dans la fenêtre qui s’ouvre, et c’est fait. La prochaine fois, ce profil s’ouvre déjà connecté, et tous les autres profils restent à l’écart.

## Des détails qui font gagner du temps chaque jour

**Pages de démarrage.** Dans l’onglet **General** du profil, sous **When it opens**, le réglage par défaut est **Continue where I left off** : vous retrouvez les onglets de la dernière fois. Si vous préférez des pages fixes, choisissez **Open start pages** et listez-les, une par ligne : la messagerie du client, l’agenda, un tableau de projet et un dossier partagé. À chaque ouverture de ce client, les mêmes pages sont là.

**Notes.** Les notes d’un profil s’affichent quand vous survolez son nom dans la liste. Servez-vous-en pour ce que vous chercheriez sinon dans vos e-mails : votre interlocuteur, le projet en cours, la date de fin du contrat. N’y mettez pas de mots de passe ; la connexion et la 2FA de vos comptes restent telles que le client les a configurées.

**Des extensions par client.** Certains clients vous demandent d’utiliser leur gestionnaire de mots de passe ou un outil de suivi du temps. Ajoutez-le une fois à la bibliothèque **Extensions** et attribuez-le au profil ou au groupe de ce client : il ne se charge que là. Le gestionnaire de mots de passe d’un client ne voit alors que les sites de ce client.

**Recherche.** Sur l’écran Browser profiles, appuyez sur <kbd>/</kbd> ou <kbd>Ctrl</kbd>+<kbd>F</kbd> et tapez une partie d’un nom, d’une note ou d’un tag. Avec quinze clients, c’est plus rapide que de faire défiler.

## Protéger les comptes clients sur votre ordinateur

Vos clients vous confient l’accès à leurs systèmes. Quelques habitudes aident à mériter cette confiance :

- **Verrouillez les profils qui donnent un vrai accès.** Activez **Lock with PIN** dans l’onglet **Security** du profil. Ses cookies et connexions enregistrées sont chiffrés, et l’ouvrir demande votre code PIN. Une fois saisi, PassKeel ne le redemande pas pendant 5 minutes, ce qui ne gêne pas quand vous en ouvrez plusieurs. Utilisez-le pour les comptes administrateur, l’accès à la facturation et tout ce qui touche à l’argent.
- **Masquez ce que d’autres ne doivent pas voir.** Si quelqu’un d’autre utilise parfois votre ordinateur, les profils masqués n’apparaissent dans la liste qu’après la saisie de votre PIN. Voir [Verrouiller et masquer des profils sur un ordinateur partagé](/fr/blog/lock-and-hide-profiles-on-shared-computers).
- **Respectez les règles du client.** Si un client exige un appareil géré ou un VPN d’entreprise pour accéder à ses systèmes, un profil de navigateur n’y change rien. PassKeel sépare les comptes sur votre ordinateur ; il ne remplace pas la sécurité du client.

## Quand un projet se termine

C’est là que des profils séparés servent une seconde fois. Quand un contrat prend fin :

1. Déconnectez-vous des comptes du client dans ce profil, et prévenez le client pour qu’il retire votre accès de son côté.
2. Sélectionnez le profil et choisissez **Move to trash**. Il peut être restauré pendant 30 jours si le client revient pour une petite correction.
3. Quand vous êtes sûr, choisissez **Delete forever** dans la corbeille. Ses cookies, connexions et données de navigation sont effacés de votre ordinateur et, si vous utilisez la synchronisation, du cloud de votre compte.

Pas de cookies égarés dans votre navigateur de tous les jours, pas de vieux onglets clients dans l’historique, pas de « c’était quel compte, déjà ? » six mois plus tard.

## Ce que PassKeel ne fait pas

Soyons clairs sur les limites : PassKeel ne stocke ni ne remplit les mots de passe de vos clients, ne gère pas leur 2FA et n’est pas un VPN. Il ne vous cache pas du système de connexion d’un client, et vous ne devriez pas le vouloir : le client doit toujours savoir qui utilise son compte. Il garde simplement les sessions de chaque client dans leur propre navigateur, pour que le compte connecté soit toujours celui que vous vouliez.

## Combien de profils vous faut-il ?

Comptez vos clients, ajoutez-en un ou deux pour vous, et comparez avec les [Tarifs](/fr/pricing). L’offre Free contient 5 profils, ce qui suffit déjà à un freelance avec trois ou quatre clients réguliers ; Solo en contient 50 et ajoute la synchronisation chiffrée. Chaque offre comprend le navigateur anti-détection, les proxys, les extensions et Mails.

Si vous voulez aussi séparer votre navigation pro et perso sur le même ordinateur, [Travail et vie privée sur un seul ordinateur portable](/fr/blog/work-and-personal-on-one-laptop) traite ce côté-là.

## Pour commencer

[Téléchargez PassKeel](/fr/download) depuis le Microsoft Store, puis suivez [Votre premier profil](/fr/docs/getting-started/first-profile). Créez un profil pour le client dont les changements de compte vous agacent le plus, et voyez comment se passe la semaine.
