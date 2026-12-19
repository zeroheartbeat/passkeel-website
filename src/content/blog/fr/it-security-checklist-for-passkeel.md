---
title: 'Une checklist de sécurité pour l’IT : ce que PassKeel stocke, où, et comment le verrouiller'
description: 'Pour les responsables IT et sécurité : où PassKeel garde les données des profils, ce qui est chiffré et par qui, PIN, déconnexion, journaux et télémétrie.'
date: 2026-12-19
tags: ['security', 'teams', 'guides']
---

Quelqu’un dans votre équipe veut utiliser PassKeel pour des comptes clients, des boutiques sur des marketplaces ou des comptes publicitaires. Avant de dire oui, vous avez des questions légitimes. Où sont les données ? Qu’est-ce qui quitte l’ordinateur ? Qui pourrait les lire ? Que se passe-t-il si un portable disparaît ou si quelqu’un quitte l’entreprise ?

Cet article s’adresse aux administrateurs IT, aux responsables sécurité et à la personne qui, dans une petite entreprise, finit par faire les deux. C’est une checklist pour un après-midi, fidèle à ce que PassKeel fait vraiment, et à ce qu’il ne fait pas.

## 1. Savoir où vivent les données sur chaque ordinateur

Tout ce que PassKeel stocke sur un ordinateur se trouve dans un seul dossier : `%LOCALAPPDATA%\PassKeel`. Cela comprend la base des profils, les données de navigation de chaque profil, les versions du navigateur installées, les journaux et les réglages. **Settings > Data and storage** (paramètres > données et stockage) affiche **Data folder**, **Profiles folder** et **Logs folder**, chacun avec **Show folder** : inutile de deviner.

Comme ce dossier se trouve dans les données d’application locales de l’utilisateur Windows, il appartient à ce compte Windows.

**À vérifier :** sur chaque portable, le dossier est sur un disque chiffré. PassKeel protège ses propres secrets (point suivant), mais ce n’est pas un chiffrement complet du disque.

## 2. Comprendre ce qui est chiffré, et par qui

Il y a trois niveaux, et il vaut mieux les distinguer.

- **Les secrets sur l’ordinateur.** Les clés de stockage, mots de passe de proxy, clés d’API et jetons sont chiffrés par la protection des données de Windows, liée au compte Windows.
- **Les profils verrouillés par PIN.** Quand **Lock with PIN** (verrouiller par PIN) est activé sur un profil, ses cookies et identifiants enregistrés sont chiffrés : une copie des fichiers du profil est inutile sans le PIN. L’ouverture demande le PIN sur chaque ordinateur.
- **Les profils synchronisés.** Chaque profil est chiffré sur l’ordinateur avant l’envoi, en AES-256-GCM, puis transmis via TLS. Les serveurs ne stockent que le résultat chiffré. Les données sont hébergées dans l’UE (Allemagne, AWS Francfort).

**Le compromis, sans détour.** Pour qu’un mot de passe oublié puisse être réinitialisé par e-mail sans perdre tous les profils, PassKeel conserve une copie de récupération scellée de la clé du compte. La clé qui l’ouvre est gardée à part de la base de données et de ses sauvegardes, et ne sert qu’aux réinitialisations. Cela signifie que **PassKeel pourrait techniquement déchiffrer les profils synchronisés** : la synchronisation n’est pas chiffrée de bout en bout vis-à-vis de nous. Si un profil ne doit jamais quitter l’ordinateur, ouvrez sa fenêtre **Sync…** et désactivez **Sync this profile**. Son état devient **Only on this computer** (« Uniquement sur cet ordinateur ») et il n’atteint jamais nos serveurs. L’explication complète se trouve dans [Comment fonctionne la synchronisation](/fr/docs/sync/how-it-works).

**À vérifier :** décidez quels profils peuvent être synchronisés et lesquels doivent rester **Only on this computer**, et mettez-le par écrit.

## 3. Protéger les comptes, pas seulement les ordinateurs

Chaque personne se connecte à PassKeel avec son propre compte. Intégrez ceci à l’accueil des nouveaux arrivants :

- **La connexion en deux étapes.** Dans **Account**, **Two-step sign-in** ajoute un code à 6 chiffres d’une application d’authentification lors de la connexion sur un nouvel ordinateur. La documentation la présente comme la protection la plus efficace d’un compte, surtout pour les owners et admins d’une équipe. PassKeel affiche une seule fois 10 codes de récupération ; faites-les enregistrer dans le gestionnaire de mots de passe de l’entreprise.
- **Les sessions.** Une session dure 30 jours. **Account > Computers** liste chaque ordinateur connecté, avec le système, la carte graphique et la dernière activité. **Sign out** à côté d’un ordinateur « ends its sessions and releases the profiles it has open » (met fin à ses sessions et libère les profils qu’il a ouverts).
- **Les changements de mot de passe.** En changeant son mot de passe, on peut cocher **Sign out all other computers** si quelqu’un d’autre pourrait connaître l’ancien.

**À vérifier :** chaque owner et admin a activé la connexion en deux étapes. Personne ne partage un compte PassKeel ; donnez un compte à chaque personne et partagez plutôt des profils.

Chaque étape est décrite dans [Sécurité du compte](/fr/docs/account/security).

## 4. Verrouiller les profils qui peuvent faire des dégâts

Le PIN du compte est un PIN à 6 chiffres par compte. Il est vérifié sur l’ordinateur et jamais envoyé aux serveurs de PassKeel. L’onglet **Security** d’un profil offre trois protections :

- **Lock with PIN** pour les comptes de paiement, d’administration et les comptes clients où il y a de l’argent en jeu. Après un PIN correct, PassKeel ne le redemande pas pendant 5 minutes. Ce délai prend fin plus tôt quand Windows se verrouille, à la déconnexion, à la fermeture de la fenêtre PassKeel, ou avec **Hide hidden profiles now**.
- **Hide** (masquer) retire un profil de la liste, de la recherche et de l’API jusqu’à ce que quelqu’un affiche les profils masqués avec le PIN. Masquer n’est pas chiffrer : utilisez-le avec le verrouillage.
- **Close when idle** ferme un profil inutilisé après 5 à 60 minutes (ou une durée personnalisée), ce qui verrouille de nouveau un profil verrouillé par PIN.

**À vérifier :** les profils sensibles sont verrouillés, et Windows se verrouille lui-même après une courte inactivité, ce qui met fin au délai du PIN. Plus de détails dans [Profils verrouillés par PIN et masqués](/fr/docs/profiles/protection).

## 5. Ordinateurs partagés ou prêtés

Quand une personne se déconnecte, ses profils restent sur l’ordinateur mais masqués ; quiconque se connecte avec un autre compte ne les voit pas. Sur un ordinateur partagé ou prêté, il existe une option plus forte : cochez **Also remove this account's profiles from this computer** en vous déconnectant. Les profils synchronisés reviennent dès que la personne se connecte ailleurs. PassKeel prévient si un profil n’a jamais été synchronisé, car il serait perdu.

**À vérifier :** une règle écrite pour les PC partagés, par exemple « toujours se déconnecter avec **Also remove this account's profiles from this computer** ».

## 6. Donner le rôle le plus restreint possible

Dans un espace de travail d’équipe, les profils sont chiffrés avec la clé de l’équipe, pas avec celle d’une personne. Les rôles vont de **Owner** et **Admin** à **Viewer**, en passant par **Manager** et **Member** ; un viewer voit les noms et l’état, mais ne peut pas ouvrir de profils. Les members ne voient que les profils partagés avec eux, avec les droits accordés. Par exemple, exporter les cookies d’un profil partagé demande le droit **Export data and automate**. C’est important, car des cookies exportés valent une connexion.

Quand quelqu’un part, **Remove** met fin à son accès : « Their access ends now and every key they had is replaced. » (Son accès prend fin immédiatement et chaque clé dont il disposait est remplacée.) Soyez lucide sur la limite : retirer quelqu’un n’efface pas ce qu’il a déjà vu. Si cela compte, déconnectez les comptes concernés sur leurs sites et changez leurs mots de passe. Notre article [Quand un employé s’en va](/fr/blog/when-an-employee-leaves) décrit le jour même, et [Espaces de travail, rôles et invitations](/fr/docs/teams/workspaces) contient le tableau complet des rôles.

**À vérifier :** la plupart des personnes sont **Member** ; seules celles qui gèrent l’équipe elle-même sont **Admin**.

## 7. Savoir ce qui est journalisé, et où

PassKeel tient deux journaux :

- Le **journal d’audit** de l’équipe (**Team > Audit log**, réservé aux owners et admins) enregistre les invitations, les changements de rôle, les clés d’équipe, les partages, les transferts et les profils entrés dans l’équipe ou sortis. Vous pouvez y chercher et l’exporter avec **Export as CSV**.
- Le **journal d’activité** (**Settings > Activity log**) liste ce qui a été fait sur cet ordinateur, par une personne dans l’application ou par un script via l’API : profils ouverts et fermés, cookies exportés, clés d’API créées ou supprimées, réglages modifiés. Il reste sur cet ordinateur et s’exporte en CSV ou JSON.

Par ailleurs, pour la sécurité et la prévention des abus, les serveurs de PassKeel enregistrent quel ordinateur et quelle adresse réseau utilisent un compte, et quand des profils s’ouvrent – jamais la navigation ni le contenu des profils. Ces enregistrements sont conservés 12 mois. Voir [Journal d’audit et journal d’activité](/fr/docs/teams/activity-log).

## 8. Les scripts et l’API locale

Si votre équipe automatise, l’API locale n’écoute que sur `127.0.0.1` : les autres ordinateurs du réseau ne peuvent pas l’atteindre. Chaque requête exige une clé d’API, et les requêtes de pages web sans clé valide sont refusées. Donnez à chaque script sa propre clé avec un libellé clair, pour pouvoir révoquer un outil sans arrêter les autres. Les scripts qui ouvrent des profils verrouillés par PIN doivent envoyer le PIN à chaque ouverture.

**À vérifier :** aucune clé d’API dans des documents partagés ou dans le code source ; une clé par outil.

## 9. Télémétrie, rapports de plantage et paquets de diagnostic

Au démarrage, PassKeel envoie un événement de lancement anonyme, selon les termes de l’application « only a random install ID, the app version and the Windows version. Never your profiles, sites, proxies, account or anything you type. » (Seulement un identifiant d’installation aléatoire, la version de l’application et celle de Windows. Jamais vos profils, sites, proxys, votre compte ni ce que vous tapez.) Il est activé par défaut. Désactivez-le dans **Settings > Privacy > Send anonymous usage statistics**, ou, pour les installations gérées, définissez la variable d’environnement `PASSKEEL_NO_TELEMETRY=1`, qui le désactive durablement.

Les rapports de plantage restent sur l’ordinateur ; PassKeel ne les envoie jamais. Un paquet de diagnostic est un fichier zip créé sur l’ordinateur et jamais envoyé automatiquement. C’est vous qui décidez de le transmettre, et il ne contient rien de l’intérieur d’un profil. Détails dans [Confidentialité et suppression du compte](/fr/docs/account/privacy) et sur la page [Télémétrie](/fr/telemetry).

## Ce que PassKeel ne fait pas

Une checklist honnête inclut les limites. PassKeel n’est ni un VPN ni un chiffrement complet du disque, et il ne peut pas protéger un ordinateur déjà compromis. À cause de la copie de récupération décrite plus haut, la synchronisation n’est pas chiffrée de bout en bout vis-à-vis de PassKeel. Et aucun réglage ne remplace les bonnes habitudes : un compte par personne, des écrans verrouillés et la connexion en deux étapes sur les sites eux-mêmes. La page [Sécurité](/fr/security) décrit ce que nous faisons de notre côté et comment signaler une vulnérabilité.

## Bien démarrer

Installez PassKeel depuis le Microsoft Store via la [page de téléchargement](/fr/download), puis parcourez cette liste avec un profil de test avant de le déployer. Commencez par la connexion en deux étapes, le PIN et la décision sur la synchronisation.
