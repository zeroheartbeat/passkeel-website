---
title: "Alléger la synchronisation des profils : données hors ligne, limites de taille et « Don’t sync »"
description: "Pourquoi un profil dépasse la limite de synchronisation, ce que PassKeel exclut déjà, et comment garder les données hors ligne d’un site sur un seul ordinateur."
date: 2026-12-06
tags: ['synchronisation', 'guides']
---

Si vous emportez vos profils [entre un ordinateur de bureau et celui de la maison](/blog/office-and-home-profiles-everywhere), la taille de synchronisation compte. Un petit profil s’envoie en quelques secondes à la fermeture et se télécharge vite à l’autre bout. Un profil qui a discrètement grossi jusqu’à plusieurs centaines de mégaoctets prend plus de temps, consomme davantage de l’espace de votre formule et, au-delà d’un certain seuil, n’est plus envoyé du tout.

Cet article explique d’où vient cette taille, ce que PassKeel exclut de lui-même, et le choix site par site qui vous est proposé quand un profil dépasse la limite de votre formule.

## D’où viennent les mégaoctets

Les cookies et les connexions ne pèsent presque rien. Ce qui alourdit un profil, ce sont généralement les **données hors ligne** : certaines applications web stockent de grosses bases de données et des caches dans le navigateur pour fonctionner sans connexion et se charger plus vite. Une application web de messagerie ou de courrier peut en conserver plusieurs centaines de mégaoctets dans un seul profil.

Ces données sont utiles sur l’ordinateur qui les possède, mais ce ne sont pas elles qui font d’un profil *le vôtre*. Si elles manquent sur un autre ordinateur, le site retélécharge ce dont il a besoin. Votre connexion, en revanche, se trouve dans les cookies et le stockage local, qui sont toujours synchronisés.

## Ce que PassKeel exclut déjà

Par défaut, la synchronisation ignore les caches du navigateur, les rapports de plantage et autres fichiers temporaires, ainsi que le stockage hors ligne de quelques grosses applications web : Gmail, Slack, Microsoft Teams, WhatsApp Web, Outlook, Google Drive et Docs, Figma et Discord. Leurs cookies et leur stockage local restent synchronisés, vous restez donc connecté ; seules les grosses bases de données hors ligne restent sur chaque ordinateur.

Les envois sont en outre incrémentiels : après le premier envoi d’un profil, seules les parties modifiées sont transmises.

## La limite par profil

Chaque profil synchronisé a une limite de taille fixée par votre formule : 200 Mo pour Solo, 500 Mo à partir de Pro (Free n’a pas de synchronisation) (consultez [formules et limites](/docs/account/plans) pour le tableau à jour, stockage total compris). Si un profil dépasse légèrement, les données de navigation facultatives sont exclues en premier. S’il dépasse encore, rien n’est envoyé et le statut du profil passe à **Sync problem**.

## Choisir ce qui ne se synchronise pas

Depuis la version 2.1.3, quand un profil dépasse la limite, PassKeel vous explique pourquoi, en toutes lettres. La boîte de dialogue **Sync…** du profil indique sa taille, ce que permet votre formule et « Nothing was uploaded » (rien n’a été envoyé), puis liste chaque site ayant des données hors ligne dans le profil, du plus lourd au plus léger, avec la quantité à exclure. Le cas échéant, elle indique aussi la formule dans laquelle le profil tiendrait. Si la boîte de dialogue est fermée, une notification propose **Choose…** pour l’ouvrir.

À côté de chaque site se trouve un bouton **Don't sync**. L’application explique le compromis : les données hors ligne d’un site que vous ne synchronisez pas restent uniquement sur cet ordinateur ; sur les autres ordinateurs, le site devra peut-être les retélécharger. Ses cookies et connexions restent synchronisés. Choisissez-le pour le site le plus lourd dont vous n’avez pas besoin hors ligne partout, et PassKeel resynchronise aussitôt le profil. Recommencez jusqu’à ce qu’il tienne dans la limite.

Ce choix appartient au profil et le suit partout : tous vos ordinateurs excluent donc le même site. Il est réversible : la liste **Offline data not synced** de la boîte de dialogue affiche chaque site exclu, y compris ceux exclus par défaut (marqués **Not synced by default**), chacun avec **Sync again**. Si resynchroniser un site devait refaire dépasser la limite au profil, PassKeel vous prévient d’abord.

Certains dossiers ne peuvent être rattachés à aucun site. Ils apparaissent sous leur nom de dossier, sans bouton ; pour faire de la place, effacez les données du site concerné dans le navigateur.

## D’autres façons de rester léger

- **Effacez les données d’un site** dans le navigateur quand vous n’avez plus besoin de sa copie hors ligne.
- **Gardez un profil lourd sur un seul ordinateur** si vous ne l’utilisez que là : désactivez **Sync this profile** dans sa boîte de dialogue **Sync…** (statut **Only on this computer**). Il compte toujours dans la limite de profils de votre formule.
- **Supprimez les copies cloud inutiles** si le stockage de votre espace de travail est plein : **Sync… > ⋯ > Delete from the cloud…** supprime la copie cloud d’un profil et ses versions, mais le conserve sur cet ordinateur.
- **Passez à la formule supérieure** si vos profils ont réellement besoin de plus de 200 Mo chacun.

## Pour aller plus loin

[Fonctionnement de la synchronisation cloud](/docs/sync/how-it-works) détaille ce qui est synchronisé, les limites des formules et les statuts. Côté chiffrement, lisez [comment fonctionnent la synchronisation chiffrée et le passage de relais](/blog/encrypted-sync-and-hand-over).
