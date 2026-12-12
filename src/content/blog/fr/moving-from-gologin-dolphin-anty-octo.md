---
title: 'Quitter GoLogin, Dolphin Anty ou Octo Browser : ce qui s’importe et ce qu’il faut vérifier ensuite'
description: 'Un plan concret pour faire passer une équipe à PassKeel : ce que chaque outil exporte, ce que l’import reprend, ce qui reste derrière et ce qu’il faut vérifier avant d’abandonner l’ancien outil.'
date: 2026-12-12
tags: ['migration', 'guides']
---

Changer le navigateur dans lequel votre équipe travaille tous les jours n’a rien d’amusant. Vous avez des centaines de profils, chacun lié à un client, une boutique ou un compte de test, et chacun a un proxy et des connexions dont des gens dépendent. Si vous envisagez de passer de GoLogin, Dolphin Anty ou Octo Browser à PassKeel, cet article s’adresse à la personne qui prépare le déménagement : un responsable des opérations, le dirigeant d’une agence, ou la personne de l’équipe qui « s’y connaît en navigateurs ».

En bref : les noms, groupes, tags, notes, proxys et cookies vous suivent. Les empreintes, non, et c’est voulu. Et le travail après l’import compte autant que l’import lui-même.

## Ce qui vous suit, ce qui reste derrière

Avant d’exporter quoi que ce soit, il est utile de savoir ce que PassKeel lit réellement.

**Vous suit :**

- Les noms de profils, les notes et les tags
- Les groupes (à partir des dossiers, quand l’export les contient)
- Les proxys : HTTP, HTTPS et SOCKS5, avec identifiant et mot de passe. Chacun est ajouté une seule fois à votre bibliothèque de proxys et réutilisé, sans doublon.
- Les cookies, au format JSON ou Netscape `cookies.txt`, pour rester connecté là où les cookies le permettent
- Les pages de démarrage

**Reste derrière :**

- Les réglages d’empreinte de l’autre outil : user agent, système, écran, WebGL, canvas, polices, fuseau horaire, langue, processeur et mémoire
- Les mots de passe et secrets 2FA saisis dans l’autre outil
- Le stockage local, l’historique et les mots de passe enregistrés dans les anciens profils
- Les extensions (vous les réinstallez dans le profil)
- Les proxys SOCKS4, SSH et Tor, que PassKeel ne prend pas en charge

Le point sur les empreintes surprend souvent, alors expliquons-le. Une empreinte ne tient que si toutes ses parties concordent : la version du navigateur, le user agent, la carte graphique, l’écran et la localisation du proxy. Des valeurs générées pour le moteur d’un autre outil, souvent sur un autre ordinateur, concordent rarement avec le navigateur que PassKeel exécute réellement. Un site qui compare un signal à un autre voit l’incohérence, et une incohérence paraît plus étrange qu’un appareil ordinaire. Chaque profil importé reçoit donc une identité neuve et cohérente, issue du même générateur qu’un nouveau profil : bâtie sur la vraie famille graphique de votre ordinateur, avec le fuseau horaire et la langue tirés du proxy du profil. Pour aller plus loin : [Empreintes de navigateur : pourquoi la cohérence l’emporte sur l’aléatoire](/fr/blog/fingerprint-consistency).

## Exporter depuis chaque outil

Les trois outils exportent chacun à leur manière. Voici ce qui fonctionne aujourd’hui ; les guides complets se trouvent sous [Passer à PassKeel](/fr/docs/migrate).

### GoLogin

Sur la page **All profiles** de GoLogin, sélectionnez les profils et choisissez **Export profiles** pour obtenir un CSV. Il contient les noms, les notes, les réglages de proxy avec identifiant et mot de passe, les cookies et les URL de démarrage. Selon GoLogin, les dossiers et les tags ne figurent pas dans ce CSV : importez donc un dossier à la fois en choisissant le groupe dans PassKeel, ou utilisez l’option de tag décrite plus bas.

Si quelqu’un de votre équipe utilise l’API de GoLogin, la liste de profils qu’elle renvoie, enregistrée en fichier `.json`, s’importe aussi, et celle-ci inclut dossiers et tags. Elle arrive par pages de 30 profils ; enregistrez chaque page dans un fichier distinct.

Une chose ne peut pas déménager : les proxys intégrés de GoLogin. Leur adresse et leurs identifiants restent chez GoLogin. Les lignes qui en utilisent un affichent une erreur dans l’aperçu ; choisissez une autre option de proxy et donnez à ces profils un proxy à vous.

### Dolphin Anty

Dolphin Anty n’exporte pas la liste des profils en tableur, mais il existe trois bonnes voies :

- Si vous avez créé des profils avec le modèle **Mass import** de Dolphin, importez ce même fichier. Ses colonnes sont reconnues par leur nom.
- Avec les offres qui incluent l’API de Dolphin, sa liste de profils enregistrée en `.json` s’importe avec noms, tags, notes et proxys.
- Ou créez un tableur simple avec des colonnes comme `Name`, `Group`, `Notes`, `Tags` et `Proxy`.

Pour les cookies, cochez les profils dans Dolphin et choisissez **Export cookies** ; vous obtenez des fichiers JSON dans votre dossier Téléchargements.

### Octo Browser

Les fichiers de profil `.octo` ne s’ouvrent que dans Octo Browser. Si vous en choisissez un, PassKeel vous le signale. Ce qui fonctionne, c’est la feuille **Bulk Create** d’Octo : si vous avez créé des profils avec, importez le même fichier CSV, TXT ou XLSX, et PassKeel reconnaît ses champs, y compris **Folder**. Les cookies s’exportent un profil ouvert à la fois (icône **Export cookies** d’Octo, ou <kbd>Ctrl</kbd>+<kbd>Maj</kbd>+<kbd>K</kbd>).

### Les proxys seuls

Pour les trois outils, vous pouvez aussi coller vos proxys dans un fichier texte, un par ligne, sous les formes habituelles (`host:port`, `host:port:login:password`, `login:password@host:port`, avec ou sans `socks5://` devant). Une liste de proxys crée un profil par proxy ; vous pouvez aussi attribuer ensuite les proxys à des profils existants depuis la bibliothèque de proxys.

## Lancer l’import

Sur l’écran **Profiles**, choisissez **Import**. L’assistant **Import profiles** lit les fichiers CSV, TSV, XLSX, TXT d’AdsPower, JSON, les fichiers de cookies et les listes de proxys, jusqu’à 24 Mo et 5 000 lignes à la fois.

Choisissez d’abord **Preview**. Rien ne change encore. L’aperçu montre le format détecté, chaque colonne et ce en quoi elle est importée (**Imported as**), ainsi que chaque ligne qui pose problème. Si une colonne n’a pas été reconnue, choisissez son champ dans la liste et l’aperçu se met à jour.

Faites ensuite trois choix :

- **Groups** : From the file (missing groups are created), All in one group ou No group.
- **Proxies** : From the file (added to the proxy library), Proxies from the library, in turn ou No proxy.
- **Add a tag to every profile** : par exemple `from-gologin` ou `import-2026-12`. C’est le moyen le plus simple de retrouver le lot, puis de le vérifier profil par profil.

L’import doit tenir dans votre offre. Sinon, l’assistant indique combien de profils tiennent et propose de n’importer que les premiers. Free contient 5 profils, Solo 50, Pro 200 et Team 1 000 ; chaque offre a toutes les fonctions, import compris. Voir les [Tarifs](/fr/pricing).

## Un ordre raisonnable pour une équipe

Pour une entreprise, un passage progressif est plus sûr qu’une bascule en un week-end. Par exemple :

1. **Commencer par un groupe.** Importez dix ou vingt profils d’un client ou d’une boutique, avec un tag. Laissez les personnes qui les utilisent travailler quelques jours dans PassKeel.
2. **Se reconnecter une fois à la main là où cela compte.** Les sites peuvent remarquer qu’un compte se connecte désormais depuis un autre appareil, comme après l’achat d’un nouvel ordinateur. Les cookies aident, mais pour les comptes importants, connectez-vous une fois dans le nouveau profil et continuez à l’utiliser avec le même proxy.
3. **Déplacer le reste groupe par groupe**, chacun avec son tag.
4. **Configurer les accès.** Une fois les profils synchronisés, partagez-les avec vos collègues, ou partagez un groupe entier pour que les nouveaux profils qu’il reçoit soient inclus automatiquement. Choisissez ce que chacun peut faire : ouvrir, modifier les réglages, voir le mot de passe du proxy, exporter les données et automatiser. Voir [Partage, permissions et transferts](/fr/docs/teams/sharing).

Si plusieurs personnes ont importé des profils dans leur propre espace pendant l’essai, **Move to another workspace** les déplace dans l’équipe.

## Ce qu’il faut vérifier ensuite

N’abandonnez pas l’ancien outil avant que ces vérifications soient faites :

- **Les proxys fonctionnent.** Ouvrez quelques profils. La liste des profils affiche le pays de chaque proxy ; vérifiez que c’est celui attendu.
- **Les connexions ont tenu.** Allez sur les sites qui comptent et vérifiez que vous êtes toujours reconnu, ou reconnectez-vous à la main.
- **L’empreinte est cohérente.** Ouvrez le [test d’empreinte](/fr/fingerprint-check) dans un profil importé. Le user agent doit indiquer la version Chromium de Keel, et le fuseau horaire et la langue doivent correspondre au proxy.
- **Les extensions sont revenues.** Réinstallez celles dont chaque profil a besoin.
- **Les fichiers d’export sont supprimés.** Les exports de ces outils contiennent des cookies et des mots de passe de proxy en clair. Une fois tout vérifié, supprimez-les, y compris les copies dans Téléchargements et dans les messageries.

## Ce que PassKeel ne fait pas

Soyons clairs. PassKeel ne copie pas les empreintes d’un autre outil et ne peut pas déplacer des proxys qui appartiennent au service d’un autre fournisseur. Ce n’est pas un VPN, et une empreinte seule ne rend personne anonyme. Il ne change pas non plus les règles des sites que vous utilisez : si une place de marché ou une régie publicitaire limite le nombre de comptes qu’une entreprise peut gérer, respectez ses règles. PassKeel garde des comptes légitimes séparés et organisés ; ce n’est pas un moyen de contourner les conditions d’une plateforme.

## Pour commencer

[Téléchargez PassKeel](/fr/download) depuis le Microsoft Store, puis suivez le guide de votre outil actuel : [GoLogin](/fr/docs/migrate/gologin), [Dolphin Anty](/fr/docs/migrate/dolphin-anty) ou [Octo Browser](/fr/docs/migrate/octo-browser). Si vous comparez encore, [PassKeel vs GoLogin](/fr/blog/passkeel-vs-gologin) met les deux côte à côte.
