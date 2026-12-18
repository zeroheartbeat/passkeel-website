---
title: "Voici PassKeel : de nombreux profils de navigateur, chacun son propre appareil"
description: "PassKeel exécute de nombreux profils de navigateur isolés sous Windows, sur Keel, notre moteur Chromium. Ce qu’il fait aujourd’hui et ce qu’il ne promet pas."
date: 2026-11-05
tags: ['annonces', 'produit']
---

Nous ouvrons aujourd’hui PassKeel à tous : une application Windows qui fait fonctionner de nombreux profils de navigateur côte à côte. Si vous gérez plusieurs boutiques en ligne, les comptes sociaux de vos clients, des vérifications publicitaires dans différentes régions ou des matrices de tests, vous connaissez le problème : les connexions et les cookies se mélangent d’un compte à l’autre, et jongler à la main entre navigateurs, conteneurs et proxys est lent et source d’erreurs.

PassKeel donne à chaque compte son propre **profil** : son stockage, ses cookies, son cache, ses extensions et son proxy, ainsi que sa propre identité d’appareil cohérente. Un clic suffit pour ouvrir un profil, qui s’exécute dans sa propre fenêtre de navigateur.

## Construit sur notre propre moteur

Chaque profil s’exécute dans **Keel**, un navigateur basé sur Chromium que nous développons nous-mêmes (actuellement sur Chromium 160). C’est important pour une raison précise : les paramètres qu’un profil présente (user agent, Client Hints, écran, GPU, polices, fuseau horaire, langues, etc.) sont appliqués *dans le moteur lui-même*, avant le chargement de la première page, dans chaque frame et chaque worker. Ils ne sont pas injectés après coup par une extension ou par des surcharges DevTools, et brancher vos scripts d’automatisation n’y change rien.

## Ce que vous obtenez dès aujourd’hui

- **Des profils de navigateur** avec groupes, étiquettes, notes, modèles, actions groupées, une corbeille de 30 jours et l’import depuis un fichier CSV, Excel ou l’export d’une autre application.
- **Des empreintes** générées comme un seul appareil cohérent, adaptées à la version du navigateur et stables à chaque lancement et sur chaque ordinateur.
- **Des proxys** : HTTP, HTTPS et SOCKS5, avec noms, vérifications (IP de sortie, localisation, fournisseur d’accès, latence), et un fuseau horaire, une langue et une géolocalisation qui suivent le proxy.
- **Une synchronisation chiffrée** entre vos ordinateurs, activée par défaut tant que vous êtes connecté, avec passage de relais automatique : ouvrez un profil sur votre portable, et il est d’abord enregistré puis fermé sur votre ordinateur de bureau.
- **Des équipes** : rôles, sièges, droits par profil, partage avec d’autres comptes et transferts.
- **L’automatisation** : une API locale avec des SDK Python et Node.js, des connexions Puppeteer, Playwright et Selenium, un enregistreur sans code avec planification et un synchroniseur de fenêtres.

La formule Free comprend 5 profils avec le navigateur anti-détection, les proxys, les extensions et Mails. Les formules payantes commencent à 7 $ par mois pour 50 profils, avec la synchronisation chiffrée et l’API locale ; voir les [tarifs](/pricing).

## Ce que nous ne promettons pas

Nous ne prétendons pas que PassKeel rend qui que ce soit « indétectable », et nous ne promettons pas que les sites ne bloqueront pas vos profils. Ce que nous faisons : garder les profils séparés et faire en sorte que chacun présente un seul appareil, ordinaire et cohérent. L’usage de plusieurs comptes relève des règles de chaque site et de notre [politique d’utilisation acceptable](/aup), qui interdit la fraude, la prise de contrôle de comptes, le spam, le harcèlement et le contournement de bannissements à ces fins.

## Lancez-vous

[Téléchargez PassKeel pour Windows](/download) depuis le Microsoft Store, créez un compte gratuit dans l’application et suivez le guide [Bien démarrer](/docs/getting-started). Une question ou un problème ? [Contactez-nous](/contact). Nous lisons tous les messages.
