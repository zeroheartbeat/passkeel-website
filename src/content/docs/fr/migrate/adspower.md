---
title: 'Passer d’AdsPower à PassKeel'
nav: 'Depuis AdsPower'
slug: migrate/adspower
description: 'Comment migrer d’AdsPower vers PassKeel : exportez vos profils depuis AdsPower dans un fichier TXT ou Excel, importez-les dans PassKeel avec leurs groupes, notes, proxys et cookies, et vérifiez le résultat.'
keywords: 'migrer depuis adspower alternative à adspower quitter adspower exporter les profils adspower importer txt excel cookies proxys migrate from adspower adspower alternative switch from adspower export adspower profiles import adspower txt excel cookies proxies'
---

PassKeel lit le format de fichier groupé propre à AdsPower : la migration se résume donc à un export et un import. Les noms, notes, proxys, cookies et pages de démarrage de vos profils sont repris. Les empreintes, non : chaque profil reçoit une identité PassKeel neuve et cohérente (voir [pourquoi](/docs/migrate#pourquoi-les-empreintes-ne-sont-pas-copiées)).

## 1. Exporter depuis AdsPower

1. Dans AdsPower, ouvrez la liste des profils et cochez ceux que vous voulez transférer.
2. Dans la barre d’outils, choisissez **Export**, puis **Export selected**. AdsPower exporte jusqu’à 200 profils sélectionnés à la fois ; pour exporter plutôt une liste filtrée, AdsPower propose ses 2 000 derniers profils depuis le même menu.
3. Choisissez le format. Prenez **Text (TXT)** lorsque vos profils contiennent beaucoup de cookies : AdsPower le recommande lui-même lorsque les cookies sont trop longs pour une cellule Excel. Excel fonctionne aussi.

AdsPower le décrit dans son centre d’aide : [Update profiles in bulk](https://help.adspower.com/docs/Update-Profile-in-bulk).

Vous avez beaucoup plus de profils ? Exportez-les par lots de 200 (par exemple un groupe à la fois) et importez chaque fichier. Vous pouvez aussi importer les fichiers TXT ou Excel que vous aviez utilisés pour le **Bulk Create** d’AdsPower : PassKeel lit le même format.

## 2. Importer dans PassKeel

1. Ouvrez PassKeel, allez dans **Browser profiles** et choisissez **Import**.
2. Dans **Import profiles**, choisissez **From a file** (depuis un fichier) et sélectionnez le fichier exporté.
3. Lancez la prévisualisation. PassKeel nomme le format (par exemple « AdsPower TXT ») et liste chaque colonne avec la façon dont elle est importée (**Imported as**).
4. Sous **Groups**, choisissez **From the file (missing groups are created)** (depuis le fichier ; les groupes manquants sont créés) pour conserver le regroupement, ou placez tout dans un seul groupe.
5. Sous **Proxies**, gardez **From the file (added to the proxy library)** (depuis le fichier ; ajoutés à la bibliothèque de proxys). Chaque proxy est ajouté une seule fois et partagé par les profils qui l’utilisaient.
6. Facultatif : remplissez **Add a tag to every profile** (ajouter une étiquette à chaque profil), par exemple `from-adspower`, pour retrouver ce lot plus tard.
7. Choisissez **Import**. La progression s’affiche pendant l’opération ; le résultat liste ce qui a échoué et pourquoi.

## Ce qui est repris

| Champ AdsPower | Dans PassKeel |
|---|---|
| `name` | Nom du profil |
| `remark` | Notes |
| Group | Groupe (créé s’il manque) |
| `proxytype`, `proxy` (`host:port:user:pass` et les autres formes courantes) | Proxy, ajouté à votre bibliothèque de proxys. `noproxy` signifie aucun proxy. |
| `cookie` (JSON, Netscape, ou le format `name=value; ...` d’AdsPower pour la plateforme du profil) | Cookies, pour rester connecté là où les cookies le permettent |
| `tab` | Pages de démarrage |
| `platform` (par exemple `facebook.com`) | Sert de domaine aux cookies `name=value`, et de page de démarrage lorsque `tab` est vide, comme dans AdsPower |

## Ce qui n’est pas repris, et pourquoi

- **Réglages d’empreinte** (`ua`, résolution et le reste) : PassKeel construit l’empreinte de chaque profil pour votre ordinateur et pour la version réelle du navigateur Keel, avec le fuseau horaire et la langue tirés du proxy du profil. Les valeurs d’AdsPower ont été conçues pour son moteur et sa version ; recopiées, elles contrediraient ce qu’est réellement le navigateur.
- **Comptes de sites** (`username`, `password`, `fakey`) : PassKeel ne stocke ni mots de passe de sites ni secrets 2FA. Connectez-vous une fois dans le nouveau profil, ou utilisez votre gestionnaire de mots de passe.
- **Identifiants propres à AdsPower et options de proxy supplémentaires** : `acc_id`, `id`, l’URL de changement d’IP (`proxyurl`), le vérificateur d’IP et les codes de localisation sont laissés de côté.
- **Types de proxys que PassKeel ne gère pas** : les lignes SOCKS4, SSH et Tor apparaissent en erreur dans la prévisualisation. Choisissez **Proxies from the library, in turn** (proxys de la bibliothèque, à tour de rôle) ou **No proxy** (aucun proxy) pour les importer malgré tout, puis définissez un proxy plus tard.

Si une colonne n’a pas été reconnue (l’export Excel d’AdsPower peut nommer les colonnes autrement que les clés de son TXT), choisissez le bon champ dans la liste **Imported as** ; la prévisualisation se met à jour immédiatement.

## 3. Vérifier le résultat

- Ouvrez quelques profils. La liste des profils affiche le pays de chaque proxy ; une marque rouge signifie que le proxy a échoué à sa vérification.
- Rendez-vous sur vos sites habituels : avec les cookies importés, la plupart des sessions se poursuivent. Lorsqu’un site vous demande de vous reconnecter, faites-le une fois et continuez à utiliser le profil depuis le même proxy.
- Vérifiez l’empreinte de vos profils sur un site de test d’empreinte : le user agent doit indiquer la version Chromium de Keel, et le fuseau horaire doit correspondre à la localisation du proxy.
- Quand tout est en ordre, supprimez le fichier d’export. Il contient des mots de passe de proxys et des cookies en clair.

## Formules

Free accueille 5 profils, Solo 50 et Pro 200, et l’import est disponible dans chaque formule. Si le fichier contient plus de lignes que votre formule n’a de place, l’assistant l’indique et propose de n’importer que les premières. Voir [Tarifs](/pricing) ou la comparaison [PassKeel vs AdsPower](/blog/passkeel-vs-adspower).

[Télécharger PassKeel](/download) · [Tous les guides de migration](/docs/migrate)
