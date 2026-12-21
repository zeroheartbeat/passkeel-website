---
title: 'Équipes de support : de nombreuses consoles clients, un profil chacune'
description: 'Pour les équipes de support qui se connectent chaque jour aux consoles d’administration de leurs clients : un profil de navigateur par client, partagé avec les bonnes personnes, sans faire circuler les mots de passe.'
date: 2026-12-21
tags: ['teams', 'sharing', 'guides']
---

Si votre équipe assiste d’autres entreprises, votre journée passe sans doute par les consoles d’administration des autres. Un panneau d’hébergement pour un client, l’arrière-boutique d’un site marchand pour un autre, un helpdesk, un tableau de bord de paiement, un compte cloud. Chaque client vous a donné un accès, et chacun attend que vous l’utilisiez avec soin.

Cet article s’adresse aux responsables support, aux prestataires de services managés et aux helpdesks externalisés qui travaillent dans les consoles de nombreux clients. Il montre comment donner à chaque client son propre profil de navigateur dans PassKeel, comment partager ces profils avec les agents qui en ont besoin, et comment savoir qui peut ouvrir quoi.

## Le problème du quotidien

Le support dans un navigateur ordinaire glisse vite vers l’une de ces habitudes :

- **Un navigateur, beaucoup de connexions.** Les agents se déconnectent de la console d’un client pour se connecter à la suivante. Tôt ou tard, quelqu’un agit dans le mauvais compte client parce que l’onglet se ressemblait.
- **Une liste de mots de passe partagée.** Les identifiants vivent dans un tableur ou un message de chat. Personne ne sait qui en a une copie, et quand quelqu’un part, il faudrait changer chaque mot de passe.
- **Des sessions liées à un poste.** La personne qui s’est connectée la semaine dernière a la session active sur son portable. Si elle est malade, la suivante doit se reconnecter, souvent avec un code de validation envoyé sur un téléphone qu’elle n’a pas.

## Un profil par client

Dans PassKeel, un **profil de navigateur** est un navigateur à part, avec ses propres cookies, identifiants enregistrés, onglets et extensions. Rien ne passe d’un profil à l’autre : une session du client A ne peut pas se retrouver dans la console du client B.

Une organisation simple pour une équipe de support :

- **Un profil par client**, au nom du client : « Client - Northwind », « Client - Bluebird Retail ».
- Un **groupe** par niveau de service ou par région, et des **étiquettes** pour les systèmes du client (« hosting », « shop », « billing »), pour filtrer la liste rapidement.
- Les **notes** du profil pour ce que l’agent doit savoir : le contact d’escalade du client, ses horaires, quelle console sert à quoi. Pas de mots de passe dans les notes : c’est le rôle des identifiants enregistrés dans le profil et des contrôles d’accès du client.

Par défaut, un profil reprend là où vous vous étiez arrêté (**Continue where I left off**). Pour le support, des onglets fixes sont souvent préférables. Dans l’onglet **General** de l’éditeur, sous **When it opens**, choisissez **Open start pages** (ouvrir les pages de démarrage) et listez les consoles du client, une par ligne. Chaque agent commence alors sur les mêmes pages, dans le même ordre. Voir [Pages de démarrage et sessions](/fr/docs/profiles/start-pages).

## Demandez d’abord à chaque client des accès nominatifs

Avant de mettre quoi que ce soit en place, demandez à chaque client comment il souhaite que vous vous connectiez. Beaucoup de consoles permettent au client de créer un utilisateur distinct pour chacun de vos agents, avec son propre rôle et sa propre connexion en deux étapes. C’est généralement la meilleure solution : le client voit qui a fait quoi et peut retirer une personne sans toucher aux autres.

Quand une console le permet, donnez à chaque agent son propre profil pour ce client, ou un profil client commun dans lequel chacun enregistre ses propres identifiants. Quand le client vous confie volontairement un seul accès support, partagez le profil qui le contient, comme décrit plus bas. Dans tous les cas, respectez les règles du client et votre contrat avec lui. PassKeel sépare les sessions ; il ne change rien à ce que le client a autorisé.

## Placez les profils clients dans un espace de travail d’équipe

Les profils clients doivent appartenir à votre entreprise, pas à la personne qui les a créés. Dans PassKeel, cela signifie un **espace de travail d’équipe**. Les profils d’une équipe sont chiffrés avec la clé de l’équipe et restent dans l’équipe quand les personnes arrivent et partent. Les espaces d’équipe demandent une formule avec synchronisation ; le nombre de personnes que vous pouvez inviter dépend des membres inclus dans votre formule. Les détails sont sur la page [Espaces de travail et rôles](/fr/docs/teams/workspaces).

Donnez ensuite à chacun le plus petit rôle qui lui permet de travailler :

| Rôle | Pour qui, dans une équipe de support |
|---|---|
| **Owner** | La personne responsable du compte et de la facturation |
| **Admin** | Les responsables support qui invitent des personnes et changent les rôles |
| **Manager** | Les chefs d’équipe qui créent et partagent les profils clients |
| **Member** | Les agents : ils ne voient que les profils partagés avec eux |
| **Viewer** | Les personnes qui doivent voir qui a ouvert quel profil, sans en ouvrir aucun |

La plupart des agents devraient être **members**. Un member ne voit que les profils clients partagés avec lui : un nouvel agent du support commerce ne voit même pas les clients du secteur financier.

## Partager par groupe de clients, pas par mot de passe

Au lieu de partager les profils un par un, partagez un **groupe** avec un agent. Chaque profil d’équipe du groupe est partagé avec lui, y compris les profils clients ajoutés plus tard ; un profil qui quitte le groupe n’est plus partagé. Quand vous prenez un nouveau client, ajoutez son profil au bon groupe et toute l’équipe concernée l’a.

Les partages de groupe proposent trois préréglages : **Can open**, **Can edit** et **Full access**. Pour la plupart des agents, **Can open** (peut ouvrir) suffit. L’agent ouvre le profil et travaille dans la console du client, rien de plus :

- Il ne peut pas modifier les réglages ni le proxy du profil (c’est **Edit settings**).
- Il ne voit pas le mot de passe du proxy (**See proxy password**).
- Il ne peut ni exporter les cookies ni connecter d’outils d’automatisation, et le profil s’ouvre sans outils de développement (**Export data and automate**).

L’agent ne voit jamais le mot de passe du client : la console est déjà connectée.

Soyez lucide sur les limites. Selon les mots de l’application : « Anyone who can open a profile can, with effort, copy its cookies. Share only with people you trust. » (Toute personne qui peut ouvrir un profil peut, avec un peu d’effort, copier ses cookies. Ne partagez qu’avec des personnes de confiance.) Les droits évitent les erreurs aux personnes honnêtes. Ils ne remplacent pas la confiance dans votre équipe. La liste complète est sur [Partage, droits et transferts](/fr/docs/teams/sharing).

## Une seule personne par console client

Un profil synchronisé n’est ouvert que sur un ordinateur à la fois. Cela convient bien au support : deux agents ne peuvent pas travailler sans le savoir dans la même session client.

Quand un agent ouvre un profil qu’un collègue a ouvert, PassKeel indique sur quel ordinateur il est ouvert et depuis quand. L’agent choisit **Ask to close it there** (demander de le fermer là-bas). Sur l’ordinateur du collègue, un message propose **Keep it open** ou **Close and hand over**. Si personne ne répond et que le profil n’est pas utilisé, il est transmis après le temps d’inactivité réglé dans **Settings > Sync > Let another computer take a profile** (10 minutes par défaut). Personne ne perd sa session en plein appel. Voir [Passage de relais entre ordinateurs](/fr/docs/sync/hand-over).

Au changement d’équipe, l’équipe du soir reprend donc la même session connectée que celle du matin, sur son propre ordinateur, généralement sans se reconnecter ni attendre de code de validation.

## Protéger les consoles sensibles

Certaines consoles clients peuvent causer de vrais dégâts : facturation, réglages de domaine, tableaux de bord de paiement. Dans l’onglet **Security** du profil :

- **Lock with PIN** : les cookies et les identifiants enregistrés du profil sont chiffrés, et l’ouvrir demande votre PIN, sur chaque ordinateur.
- **Close when idle** : le profil se ferme après un délai sans souris ni clavier dans sa fenêtre (15 minutes par défaut). Avec un verrouillage, il est de nouveau verrouillé. Pratique quand un agent quitte un poste partagé.

Les détails sont sur [Profils verrouillés par PIN et profils masqués](/fr/docs/profiles/protection). Demandez aussi à chaque agent d’activer la connexion en deux étapes sur son propre compte PassKeel.

## Savoir qui a fait quoi

Les clients demandent souvent : « Qui était dans notre compte mardi ? » Vos propres journaux doivent aider à répondre.

- **Team > Audit log** (owners et admins) liste les invitations, les changements de rôle, les partages, les modifications de droits et les transferts. Vous pouvez y chercher et utiliser **Export as CSV**.
- **Settings > Activity log** liste, sur chaque ordinateur, les profils ouverts et fermés, par une personne ou par un script. Il reste sur cet ordinateur.

Les journaux de la console du client restent la référence principale pour ce qui se passe dans son compte.

## Quand un agent part, ou quand un client part

Quand un agent quitte l’équipe, un admin choisit **Remove** dans l’onglet **Members**. Son accès prend fin, chaque clé qu’il avait est remplacée, et ses ordinateurs suppriment leurs copies des profils de l’équipe lors de leur prochaine vérification. Les copies déjà téléchargées ne peuvent pas être récupérées : pour les clients où cela compte, demandez aussi au client de fermer cette session et de changer le mot de passe. Notre article [Quand un employé s’en va](/fr/blog/when-an-employee-leaves) reprend toute la liste.

Quand une relation client se termine, retirez son profil de vos groupes pour que personne ne l’ouvre par habitude, demandez au client de supprimer votre accès de son côté, puis placez le profil dans la corbeille.

## Ce que PassKeel ne fait pas

PassKeel sépare les sessions de chaque client et vous permet de les partager sans partager de mots de passe. Il ne gère pas les utilisateurs du client, n’enregistre pas ce que font les agents dans une console, et ce n’est pas un VPN. Si un client n’autorise l’accès que depuis certaines adresses IP, donnez à son profil un proxy à adresse fixe que le client a approuvée.

## Bien démarrer

Installez PassKeel depuis le Microsoft Store via la [page de téléchargement](/fr/download). Créez un espace de travail d’équipe, créez un profil pour votre plus gros client avec ses consoles comme pages de démarrage, et partagez-le avec deux agents avec le seul droit **Open**. Ajoutez ensuite vos autres clients de la même façon.
