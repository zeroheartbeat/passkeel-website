---
title: 'Vos 10 premières minutes avec PassKeel : installation depuis le Store, premier profil, premier proxy'
description: 'Vous découvrez PassKeel ? Un parcours tranquille du Microsoft Store jusqu’à votre premier profil ouvert, avec un proxy, et quoi vérifier en chemin.'
date: 2026-12-24
tags: ['proxies', 'guides']
---

On vous a dit que PassKeel sépare les comptes dans des profils de navigateur distincts, et vous voulez l’essayer sur votre propre ordinateur. Cet article s’adresse aux particuliers qui partent de zéro : pas de compte, pas de proxy, et aucune idée des boutons qui comptent. En une dizaine de minutes, vous aurez installé PassKeel, créé un compte, ajouté un proxy à votre bibliothèque et ouvert un premier profil dans sa propre fenêtre.

Il vous faut trois choses : un ordinateur sous Windows 10 (version 2004 ou ultérieure) ou Windows 11, 64 bits ; une adresse e-mail que vous pouvez consulter tout de suite ; et, si vous le souhaitez, un proxy du fournisseur de votre choix. Le proxy est facultatif. PassKeel ne vend pas de proxys, et un profil fonctionne sans.

## Minutes 1-2 : installer depuis le Microsoft Store

Allez sur la [page de téléchargement](/fr/download) et choisissez le badge **Download from the Microsoft Store**, puis **Get** (ou **Install**) dans le Store. Vous pouvez aussi chercher **PassKeel** dans l’application Store. Si vous préférez un terminal, cette commande fait la même chose :

```powershell
winget install --id 9NVJFL3XC41F --source msstore
```

Quelques points utiles, qui évitent des questions plus tard :

- **Pas de droits d’administrateur.** PassKeel s’installe pour votre seul utilisateur Windows.
- **Une seule installation suffit.** L’application, son service d’arrière-plan et le navigateur Keel arrivent ensemble. Vous n’installez ni Chrome, ni environnement d’exécution, ni rien d’autre.
- **Les mises à jour sont automatiques.** Le Store tient PassKeel à jour en arrière-plan.

Ouvrez **PassKeel** depuis le menu Démarrer. La première fois, il prépare son navigateur en coulisses. Si vous voyez "Getting the browser ready… You can create profiles in a moment.", patientez quelques secondes.

## Minutes 2-4 : créer votre compte

Toute personne qui utilise PassKeel a un compte, y compris avec le plan Free. Vous le créez dans l’application ; il n’y a pas d’inscription sur le site web.

1. Sur la page de connexion, sous "New to PassKeel?", choisissez **Create a free account**.
2. Saisissez votre **E-mail** et un **Password**. Une jauge indique la solidité, et il faut au moins **Good**. Plusieurs mots sans rapport entre eux, ou un mot de passe créé par votre gestionnaire de mots de passe, y arrivent facilement.
3. Cochez **I agree to the Usage policy** (**Read** l’affiche sur place) et choisissez **Create account**.

Vous voyez **Check your inbox**. Ouvrez l’e-mail de PassKeel, choisissez le lien, puis **Confirm my e-mail address**. Gardez la fenêtre de PassKeel ouverte : elle remarque la confirmation en quelques secondes, affiche "E-mail confirmed. Signing you in…" et vous connecte d’elle-même.

Si rien n’arrive, regardez dans vos courriers indésirables, puis utilisez **Resend e-mail**. Si vous lisez vos e-mails sur votre téléphone, **Link won't open on this computer?** vous permet de coller le lien dans l’application.

Le plan Free ne demande pas de carte. Il comprend 5 profils de navigateur, avec le navigateur anti-détection, les proxys, les extensions et Mails. C’est largement assez pour un premier essai.

<div class="pk-note pk-tip">

Tant que vous êtes dans les écrans du compte : la connexion en deux étapes vaut la peine d’être activée dès maintenant. Ouvrez **Account**, trouvez **Two-step sign-in** sous **Security**, choisissez **Set up** et scannez le code QR avec votre application d’authentification. Conservez les 10 codes de récupération affichés ; ils n’apparaissent qu’une fois.

</div>

## Minutes 4-6 : ajouter votre premier proxy

Un proxy donne à un profil sa propre adresse IP : les sites que vous visitez dans ce profil voient l’adresse du proxy au lieu de votre connexion à la maison. Si vous voulez seulement séparer, par exemple, vos comptes personnels et vos comptes de loisirs sur votre propre réseau, vous pouvez sauter cette étape et y revenir plus tard.

Pour en ajouter un :

1. Ouvrez **Proxies** (<kbd>Ctrl</kbd>+<kbd>2</kbd>) et choisissez **Add proxy**, puis **One proxy…**.
2. Collez le proxy dans **Paste a proxy (optional)**. La plupart des formes courantes fonctionnent, par exemple `203.0.113.7:1080:user:pass` ou `socks5://user:pass@203.0.113.7:1080`. Les champs en dessous se remplissent tout seuls.
3. Donnez-lui un **Name (optional)** que vous reconnaîtrez, comme `Mon pays` ou `Londres`.
4. Laissez **Check it after adding** coché et choisissez **Add proxy**.

La vérification se connecte via le proxy et affiche son **IP address**, sa **Location**, son **Network** et sa **Speed**. La localisation vient d’une base de données sur votre ordinateur : la recherche n’envoie donc rien nulle part. Si la base est encore en cours de téléchargement, la localisation s’affiche comme Unknown pendant un moment.

Si la vérification échoue, elle explique pourquoi en mots simples : "wrong password", "can't connect", "wrong type", etc. La plupart des problèmes de première fois viennent d’un mot de passe mal tapé ou du mauvais type (HTTP au lieu de SOCKS5). PassKeel prend en charge HTTP, HTTPS et SOCKS5.

Vous ne savez pas quel type de proxy acheter ? [Choisir ses proxys](/fr/docs/proxies/choosing) compare les proxys de centre de données, résidentiels, ISP et mobiles sans recommander de fournisseur. Pour les comptes auxquels vous vous connectez chaque jour, une adresse stable (ou une session « sticky ») convient généralement le mieux.

## Minutes 6-8 : créer votre premier profil

Revenez à **Browser profiles** (<kbd>Ctrl</kbd>+<kbd>1</kbd>) et choisissez **New browser profile**, ou appuyez sur <kbd>N</kbd>. Seul le nom est obligatoire.

- **Name** : un nom que vous pourrez rechercher plus tard, comme `Achats perso` ou `Forum loisirs`.
- **Device** : **Windows** ou **macOS**, le système que voient les sites. Par défaut, c’est celui de votre ordinateur, et il ne peut plus être modifié ensuite. Sur un PC Windows, laissez Windows pour le résultat le plus cohérent.
- **Proxy** : choisissez celui que vous venez d’ajouter. La boîte de dialogue le rappelle : "Time zone, language and location follow the proxy." Si vous avez sauté l’étape du proxy, laissez le champ vide ; le profil utilise alors votre propre connexion. Vous pouvez aussi choisir **Paste a new proxy** ici même.
- **Group** et **Tags** sont facultatifs. Ignorez-les pour l’instant.

Choisissez **Create and open**, ou appuyez sur <kbd>Entrée</kbd>.

Vous n’avez pas configuré d’empreinte, et vous n’en avez pas besoin. Pour chaque nouveau profil, PassKeel génère un ensemble de réglages cohérent qui ressemble à un vrai ordinateur : une identité de navigateur qui correspond à sa version de Keel, la taille et l’échelle de votre écran, une carte graphique de la même famille que la vôtre, les polices fournies avec la version de Windows annoncée, ainsi qu’un fuseau horaire, des langues et une localisation tirés du proxy. Pour savoir ce qu’est une empreinte, lisez [L’empreinte de navigateur expliquée simplement](/fr/blog/browser-fingerprint-in-plain-words).

## Minutes 8-10 : travailler dedans, puis fermer

Avant d’ouvrir la fenêtre, PassKeel vérifie le proxy s’il n’a pas été vérifié dans les cinq dernières minutes. Si le proxy ne fonctionne pas, le profil **ne s’ouvre pas**, pour que votre vraie adresse IP ne soit pas exposée par accident. La ligne affiche alors un badge rouge **Didn't open** ; cliquez dessus pour voir la raison et la solution.

Une fois la fenêtre ouverte, son titre affiche le nom du profil entre crochets. C’est une fenêtre Chromium ordinaire : connectez-vous à vos sites, ouvrez des onglets, ajoutez des extensions depuis le Chrome Web Store. Tout reste dans ce profil. Créez un deuxième profil, connectez-vous à un autre compte, et les deux ne voient jamais les cookies l’un de l’autre.

Quand vous avez fini, fermez la fenêtre ou choisissez **Close** sur la ligne. PassKeel enregistre le profil, et la prochaine fois vous reprenez là où vous vous étiez arrêté, avec les mêmes onglets.

## Ce que PassKeel ne fait pas

Mieux vaut connaître les limites dès le premier jour :

- **Ce n’est pas un VPN.** Vos autres applications et votre navigateur habituel utilisent toujours votre propre connexion. Seuls les profils dotés d’un proxy passent par ce proxy.
- **Il ne vous rend pas anonyme.** Une empreinte cohérente et une IP distincte gardent les profils séparés, mais dès que vous vous connectez à un compte, le site sait que c’est vous.
- **Il ne change pas les règles d’un site.** Si un site limite le nombre de comptes par personne, respectez ses règles. PassKeel est fait pour les comptes auxquels vous avez droit.

## Et ensuite

Quelques étapes suivantes, une fois le premier profil devenu familier :

- Si vous utilisez plusieurs ordinateurs, un plan avec synchronisation (à partir de Solo) chiffre chaque profil et le rend disponible sur vos autres ordinateurs. Avec le plan Free, les profils restent sur cet ordinateur.
- Séparer travail et vie privée est le premier usage le plus courant : voyez [Travail et vie privée sur un seul ordinateur portable, sans jamais les mélanger](/fr/blog/work-and-personal-on-one-laptop).
- Si le fuseau horaire ou la langue ne semblent pas justes, [Accorder un profil à son proxy](/fr/blog/matching-profile-to-proxy) explique la **Location warning** et **Match the proxy**.
- La version complète, pas à pas, de cet article se trouve dans le [Démarrage rapide](/fr/docs/getting-started).

## Pour commencer

Installez PassKeel depuis le Microsoft Store via la [page de téléchargement](/fr/download), créez votre compte gratuit dans l’application et ouvrez votre premier profil. Dans dix minutes, vous aurez votre premier navigateur séparé.
