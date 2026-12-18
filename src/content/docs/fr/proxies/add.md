---
title: 'Ajouter et gérer des proxys'
nav: 'Ajouter et gérer'
slug: proxies/add
description: 'Ajoutez des proxys un par un ou en collant une liste, tous les formats acceptés par PassKeel, ainsi que l’attribution d’un nom, la modification, la vérification, la suppression et l’attribution des proxys aux profils.'
keywords: 'proxy ajouter coller une liste importer format hôte port utilisateur mot de passe nom modifier supprimer exporter attribuer en masse à tour de rôle bibliothèque proxy add paste list import format host port user pass socks5 http https ipv6 name edit delete export csv assign bulk round robin library'
---

PassKeel conserve vos proxys dans une bibliothèque unique, sur l’écran **Proxies** (<kbd>Ctrl</kbd>+<kbd>2</kbd>). Un profil utilise un proxy ; plusieurs profils peuvent en partager un. PassKeel ne vend pas de proxys : apportez-les depuis le fournisseur de votre choix.

## Types pris en charge

| Type | Remarques |
|---|---|
| **HTTP** | Proxy HTTP simple (CONNECT pour les sites HTTPS). Nom d’utilisateur et mot de passe par authentification Basic. |
| **HTTPS** | Un proxy HTTP joint via TLS : la connexion au proxy lui-même est chiffrée. |
| **SOCKS5** | Avec ou sans nom d’utilisateur et mot de passe. `socks5h://` est accepté et traité de la même manière. |

**Non pris en charge :** SOCKS4 et SOCKS4a (ils résolvent les noms de sites sur votre ordinateur, ce qui divulguerait vos requêtes DNS), les tunnels SSH et Tor comme type de proxy.

## Ajouter un proxy

1. Choisissez **Add proxy > One proxy…** (ajouter un proxy > un seul proxy).
2. Collez le proxy dans **Paste a proxy (optional)** (coller un proxy, facultatif), par exemple `user:pass@203.0.113.7:1080`. Les champs ci-dessous se remplissent. Vous pouvez aussi remplir vous-même **Type**, **Address** (adresse IP ou nom d’hôte), **Port**, **User name** (nom d’utilisateur) et **Password** (mot de passe).
3. Donnez-lui un **Name (optional)** (nom, facultatif), par exemple `London` ou `Client A – DE 1`. Le nom s’affiche partout avant l’adresse (jusqu’à 64 caractères).
4. Laissez **Check it after adding** (le vérifier après l’ajout) coché et choisissez **Add proxy**.

## Coller une liste

1. Choisissez **Add proxy > Paste a list…** (coller une liste).
2. Collez un proxy par ligne, dans l’un des formats ci-dessous. Les lignes qui commencent par `#` sont ignorées.
3. Réglez **Type for lines without one** (type pour les lignes qui n’en ont pas ; HTTP par défaut). Le préfixe propre à une ligne, comme `socks5://`, l’emporte toujours.
4. Vérifiez la prévisualisation (« 40 proxy lines found… », 40 lignes de proxy trouvées), puis choisissez **Add 40 proxies** (ajouter 40 proxys).

Le résultat indique par exemple « 38 imported, 2 duplicates, 0 errors » (38 importés, 2 doublons, 0 erreur), avec la raison pour chaque ligne qui n’a pas été ajoutée. Un proxy déjà présent dans la bibliothèque (même type, même adresse, même port et même nom d’utilisateur) est un doublon et n’est pas ajouté deux fois. Un même collage peut contenir jusqu’à 4 Mo de texte.

Les proxys collés n’ont pas de nom ; renommez ensuite ceux qui comptent pour vous.

<div class="pk-note pk-info">

La prévisualisation reconnaît les formats les plus courants. Quelques lignes moins courantes mais valides (mots de passe contenant `:`, adresses IPv6, `host:port@user:pass`) peuvent apparaître comme « Not recognised » (non reconnues) dans la prévisualisation ; PassKeel les vérifie de nouveau à l’import et les ajoute si elles sont valides.

</div>

## Formats acceptés

| Format | Exemple |
|---|---|
| `host:port` | `203.0.113.7:8080` |
| `host:port:user:password` | `203.0.113.7:8080:alice:s3cret` |
| `user:password@host:port` | `alice:s3cret@203.0.113.7:8080` |
| `host:port@user:password` | `203.0.113.7:8080@alice:s3cret` |
| `user:password:host:port` | `alice:s3cret:203.0.113.7:8080` (lorsqu’elle ne peut pas être lue autrement) |
| Forme URL | `socks5://alice:s3cret@203.0.113.7:1080`, `https://alice:s3cret@proxy.example.com:443` |
| Préfixe de type sans barres obliques | `socks5:203.0.113.7:1080:alice:s3cret` |
| Noms d’utilisateur de session des fournisseurs | `gate.provider.example:7000:user-country-de-session-abc:pw` |
| IPv6, entre crochets | `[2001:db8::1]:8080`, `socks5://alice:pw@[2001:db8::1]:1080` |

Règles :

- Le port va de 1 à 65535. Le nom d’utilisateur et le mot de passe vont ensemble (les deux ou aucun), chacun jusqu’à 255 octets.
- Un mot de passe peut contenir `:` (et `@` dans la forme `user:password@host:port`).
- Dans la forme URL, les caractères encodés avec `%` dans le nom d’utilisateur et le mot de passe sont décodés (`u%40x` donne `u@x`).
- Un nom d’utilisateur HTTP ou HTTPS ne peut pas contenir `:` ; un nom d’utilisateur SOCKS5, si.

<div class="pk-note pk-tip">

Préférez une **adresse IP** à un nom d’hôte pour l’adresse du proxy. Avec un nom d’hôte, votre ordinateur effectue une requête DNS pour le nom du proxy lui-même au démarrage du profil. Dans tous les cas, les noms des sites sont toujours résolus via le proxy.

</div>

## Autres endroits où ajouter des proxys

- **New browser profile** et le champ **Proxy** de l’éditeur : **Paste a new proxy** (coller un nouveau proxy). Il est ajouté à la bibliothèque et vérifié ; s’il y figure déjà, il est simplement sélectionné.
- **Proxy** en masse sur des profils sélectionnés : **A pasted list** (une liste collée) ajoute aussi les nouveaux proxys à la bibliothèque.
- L’[assistant d’import](/docs/profiles/create#importer-des-profils) : les proxys du fichier sont ajoutés à la bibliothèque.

## La liste des proxys

Colonnes : **Location** (localisation), **Name and address** (nom et adresse), **Status** (statut : Working, Not working, Not checked, Checking…, soit fonctionne, ne fonctionne pas, non vérifié, vérification en cours), **IP address** (l’IP de sortie que voient les sites), **Network** (réseau : le fournisseur), **Profiles** (le nombre de profils qui l’utilisent) et **Checked** (vérifié le). Une icône de cadenas signifie que le proxy a un mot de passe.

Actions de ligne : **Edit…** (modifier), **Check** (vérifier), **Copy address** (copier l’adresse) et suppression. **Check all** (tout vérifier) vérifie toute la bibliothèque ; voir [Vérifier un proxy](/docs/proxies/location#vérifier-un-proxy).

## Modifier un proxy

Choisissez **Edit…** (ou cliquez sur la ligne). Tous les champs peuvent être modifiés. Le mot de passe s’affiche comme conservé : laissez-le vide pour le garder. Supprimer le nom d’utilisateur supprime aussi le mot de passe.

Lorsque vous modifiez l’adresse ou le mot de passe, PassKeel vérifie de nouveau le proxy en arrière-plan. Si la localisation a changé, les profils qui l’utilisent reçoivent les nouveaux fuseau horaire, langues et paramètres régionaux (les valeurs que vous avez définies à la main sont conservées).

Les profils ouverts gardent l’ancien proxy jusqu’à ce que vous les fermiez et les rouvriez ; la boîte de dialogue vous indique combien sont concernés.

## Supprimer un proxy

Sélectionnez-le et supprimez-le (« Delete this proxy? », supprimer ce proxy ?). Un proxy encore utilisé par des profils ne peut pas être supprimé : « Profiles still use this proxy. Choose another proxy for them first. » (des profils utilisent encore ce proxy ; choisissez d’abord un autre proxy pour eux). Lorsque vous en supprimez plusieurs, les proxys encore utilisés sont conservés.

## Exporter

**Export as CSV** (exporter en CSV) enregistre la bibliothèque dans votre dossier Téléchargements avec le nom, l’adresse, le type, le nom d’utilisateur, la localisation, le dernier résultat, le nombre de profils et l’heure de vérification. Les mots de passe ne sont pas inclus.

## Attribuer des proxys aux profils

**Un profil :** l’onglet **General** ou **Proxy** de l’éditeur, champ **Proxy**. Choisissez **No proxy (uses your own internet)** (aucun proxy, utilise votre propre connexion internet) pour le retirer. Le champ indique quand le proxy est « Shared with *n* other profiles » (partagé avec *n* autres profils).

**Plusieurs profils :** sélectionnez-les, choisissez **Proxy** dans la barre d’actions groupées, puis, sous **How to assign** (mode d’attribution) :

| Option | Effet |
|---|---|
| **One for all** (un pour tous) | Chaque profil sélectionné utilise le même proxy. |
| **One each from a list** (un chacun depuis une liste) | Les profils prennent des proxys à tour de rôle dans **My proxies** (mes proxys : ceux que vous choisissez, dans l’ordre) ou dans **A pasted list** (une liste collée). S’il y a moins de proxys que de profils, les proxys sont réutilisés à tour de rôle. |
| **Remove proxy** (retirer le proxy) | Les profils utilisent la propre connexion internet de cet ordinateur. |

Changer le proxy d’un profil met à jour son fuseau horaire, ses langues, ses paramètres régionaux et sa position d’après la localisation du nouveau proxy, sauf les valeurs définies à la main. Les profils ouverts reçoivent le nouveau proxy à leur prochaine ouverture.

## Où sont conservés les mots de passe des proxys

Les mots de passe des proxys sont chiffrés par la protection des données de Windows, liée à votre compte Windows, et transmis directement au navigateur, jamais sur une ligne de commande. Ils se synchronisent avec les profils qui les utilisent, chiffrés comme le reste du profil. Dans une équipe, un coéquipier ne voit le mot de passe du proxy d’un profil partagé qu’avec le droit **See proxy password** (voir le mot de passe du proxy).

## Pas encore disponible

<div class="pk-note pk-planned">

**Des URL de rotation (« change IP »)** par proxy, appelables depuis l’application et l’API. D’ici là, utilisez les noms d’utilisateur de session persistante de votre fournisseur (par exemple `user-session-abc`) ou son propre tableau de bord pour effectuer la rotation.

</div>
