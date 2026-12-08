---
title: 'Créer un paquet de diagnostic'
nav: 'Paquet de diagnostic'
slug: troubleshooting/support-bundle
description: 'Créez un paquet de diagnostic (un zip de journaux et d’informations système), ce qu’il contient, ce qui n’y est jamais inclus, et comment nous l’envoyer.'
keywords: 'paquet de diagnostic journaux zip envoyer à l’assistance contact aide rapport de plantage informations système support bundle diagnostics logs zip send to support contact help crash report system info'
---

Un paquet de diagnostic est un fichier zip contenant les journaux et les informations système dont nous avons besoin pour comprendre ce qui s’est mal passé. PassKeel le crée sur votre ordinateur et **ne l’envoie jamais** : c’est vous qui décidez de nous l’envoyer.

## En créer un

1. Ouvrez **Settings > Diagnostics** et repérez **Support**.
2. Facultatif : décrivez le problème dans **What happened? (optional)** (que s’est-il passé ? facultatif). Votre description est enregistrée dans le paquet.
3. Choisissez **Create support bundle** (créer un paquet de diagnostic).
4. Choisissez **Show in folder** (afficher dans le dossier) pour trouver le fichier.

Les paquets sont enregistrés dans `%LOCALAPPDATA%\PassKeel\support\`, sous le nom `PassKeel-support-YYYYMMDD-HHMMSS.zip`. PassKeel conserve les 5 plus récents et supprime les plus anciens.

![La carte du paquet de diagnostic listant les fichiers qu’il contient et ce qui n’y est jamais inclus.](../../../../assets/shots/app/support-bundle.webp)

## Ce qui est inclus

**What's included** (ce qui est inclus), dans l’application, liste les fichiers. En bref :

- les journaux de PassKeel et les journaux de navigateur des profils récemment utilisés,
- `system.json` : la version de Windows, la mémoire, la carte graphique, les versions de PassKeel et du moteur,
- le journal d’activité local,
- pour 10 profils au maximum : leur état technique (statut, version du moteur, état de synchronisation, dernières erreurs), identifiés par leur identifiant,
- les rapports de plantage, uniquement par nom et taille.

## Jamais inclus

- Quoi que ce soit à l’intérieur d’un profil : cookies, mots de passe enregistrés, historique, stockage
- Le contenu des fichiers de vidage de plantage
- Les noms, notes, étiquettes et pages de démarrage des profils
- Les adresses, noms d’utilisateur et mots de passe des proxys
- Les clés d’API, le coffre, les clés de compte et les jetons de session
- L’adresse e-mail de votre compte

## L’envoyer

Envoyez le paquet par e-mail à [support@passkeel.com](mailto:support@passkeel.com) en précisant ce que vous faisiez et ce que vous attendiez. Joignez le résultat de **Settings > About > Copy version details** si vous ne parvenez pas à créer de paquet. Consultez la page [Assistance](/support) pour les autres moyens de nous joindre.
