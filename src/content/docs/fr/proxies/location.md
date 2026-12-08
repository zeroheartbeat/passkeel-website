---
title: 'Vérification des proxys et accord avec la localisation'
nav: 'Vérification et localisation'
slug: proxies/location
description: 'Ce qu’indique une vérification de proxy, la base de localisation hors ligne, et comment le fuseau horaire, les langues et la position d’un profil suivent son proxy, y compris les avertissements de localisation et l’accord via une extension VPN.'
keywords: 'vérification du proxy IP de sortie base de localisation géolocalisation fuseau horaire langue paramètres régionaux correspondance avertissement extension VPN proxy check exit ip location database db-ip geolocation time zone timezone language locale match mismatch warning vpn extension browsec ip match'
---

Les sites web comparent ce qu’un navigateur dit de lui-même avec l’emplacement de son adresse IP. Un navigateur qui annonce « heure de Berlin, allemand en premier » tout en se connectant depuis une adresse IP néerlandaise se remarque. PassKeel règle donc le fuseau horaire, les langues et la position de chaque profil **d’après la localisation de son proxy**.

## Vérifier un proxy

Une vérification se connecte via le proxy à une page publique de type « quelle est mon IP » et indique :

| Champ | Signification |
|---|---|
| **IP address** (adresse IP) | L’IP de sortie que voient les sites web |
| **Location** (localisation) | Pays, région et ville de cette IP |
| **Network** (réseau) | L’opérateur du réseau (FAI ou hébergeur) |
| **Speed** (vitesse) | Délai jusqu’au premier octet de la réponse, en ms |
| **Last checked** (dernière vérification) | Quand |

Lancez une vérification avec **Check** sur la ligne d’un proxy, **Check all** pour toute la bibliothèque, ou **Check now** dans l’onglet **Proxy** d’un profil. Les nouveaux proxys sont vérifiés lors de leur ajout (sauf si vous décochez l’option). Les vérifications s’exécutent en arrière-plan, jusqu’à 16 à la fois.

Seule l’adresse du proxy lui-même est résolue sur votre ordinateur ; le nom de la page de test est résolu par le proxy : la vérification elle-même ne contourne donc pas le proxy.

Une vérification en échec en indique la raison, par exemple « can't connect » (connexion impossible), « needs a password » (mot de passe requis), « wrong password » (mot de passe erroné), « too slow » (trop lent), « address not found » (adresse introuvable) ou « wrong type » (type erroné). Voir [Dépannage des proxys](/docs/proxies/troubleshooting).

### Avant l’ouverture d’un profil

Si la dernière vérification réussie d’un proxy date de plus de cinq minutes, PassKeel le vérifie de nouveau avant d’ouvrir un profil qui l’utilise. Si la vérification échoue, le profil ne s’ouvre pas. Voir [Le proxy ne fonctionne pas](/docs/proxies/troubleshooting#le-proxy-ne-fonctionne-pas).

## La base de localisation

Les localisations proviennent d’une base de données stockée sur votre ordinateur : les bases gratuites « IP to City Lite » et « IP to ASN Lite » de DB-IP. Les recherches ne quittent jamais votre ordinateur : « The country and city of each proxy come from a database on this computer. Nothing is sent anywhere. » (le pays et la ville de chaque proxy proviennent d’une base de données sur cet ordinateur ; rien n’est envoyé nulle part).

- Elle se télécharge d’elle-même (environ 140 Mo) dès que vous avez un proxy, et se met à jour chaque mois.
- Pendant le téléchargement, l’écran Proxies affiche « Getting the location database. Locations appear when it's ready. » (récupération de la base de localisation ; les localisations apparaîtront lorsqu’elle sera prête). D’ici là, les localisations s’affichent comme Unknown (inconnue).
- Pour la mettre à jour à la main : **Settings > Data and storage > Proxy locations > Download update** (télécharger la mise à jour).

IP Geolocation by [DB-IP](https://db-ip.com), sous licence CC BY 4.0.

<div class="pk-note pk-info">

Aucune base d’adresses IP n’est parfaite. Les IP mobiles et certaines IP résidentielles, en particulier, sont parfois placées dans la mauvaise ville ou la mauvaise région. Si vous savez mieux, conservez vos propres valeurs (voir [Avertissements de localisation](#avertissements-de-localisation)).

</div>

## Ce qui suit le proxy

| Réglage | Tiré de la localisation de sortie |
|---|---|
| Fuseau horaire | Le fuseau horaire de la région |
| Langues | La langue du pays en premier |
| Langue du navigateur | La première langue, si Chrome la prend en charge |
| Géolocalisation | Un point situé à environ 5 km au plus de la ville |
| WebRTC | Limité au proxy |
| DNS-over-HTTPS | Un fournisseur courant dans ce pays, via le proxy |

Sans proxy, ou tant que la localisation n’est pas connue, le profil utilise le fuseau horaire, les langues et la position de cet ordinateur.

### Quand c’est appliqué

- À la création d’un profil, et lorsque vous attribuez ou changez son proxy.
- Lorsque l’adresse ou le mot de passe d’un proxy est modifié et que la nouvelle vérification trouve une localisation.
- Pour les profils qui n’ont jamais eu de localisation, dès qu’une vérification ou le téléchargement de la base en fournit une.

Le navigateur lit ses réglages au démarrage : les modifications s’appliquent donc à l’ouverture suivante.

Les valeurs que vous avez définies à la main ne sont jamais écrasées par ces mises à jour.

<div class="pk-note pk-warning">

Si le **même** proxy sort plus tard dans un autre pays (certains fournisseurs font tourner les adresses à grande échelle), les profils qui l’utilisent ne sont pas mis à jour d’eux-mêmes. L’éditeur affiche alors un avertissement de localisation : utilisez **Match the proxy** (s’aligner sur le proxy).

</div>

## Avertissements de localisation

Lorsque les réglages d’un profil ne correspondent pas à son proxy, sa ligne affiche un triangle d’avertissement (« Location doesn't match the proxy », la localisation ne correspond pas au proxy) et l’éditeur affiche **Location warnings** (avertissements de localisation) en haut de chaque onglet : « Websites compare these with the proxy's IP. Keep a setting only on purpose. » (les sites web comparent ces valeurs avec l’IP du proxy ; ne conservez un réglage que délibérément).

| Avertissement | Exemple |
|---|---|
| « Time zone doesn't match the proxy. » (le fuseau horaire ne correspond pas au proxy) | « The proxy is in Netherlands, but the profile says Europe/Berlin. » (le proxy est aux Pays-Bas, mais le profil indique Europe/Berlin) |
| « Language doesn't match the proxy. » (la langue ne correspond pas au proxy) | « The proxy is in France, but the profile's languages are de-DE, en. » (le proxy est en France, mais les langues du profil sont de-DE, en) |
| « Location is far from the proxy. » (la position est éloignée du proxy) | La position annoncée est à plus de 50 km de la ville du proxy. |

Chacun propose deux boutons :

- **Match the proxy** : pour un fuseau horaire, il ne modifie que le fuseau horaire. Pour les autres avertissements, il génère de nouveau l’empreinte pour la localisation du proxy (les réglages modifiés à la main sont remplacés ; PassKeel demande d’abord confirmation).
- **Keep *value*** (conserver la valeur) : enregistre que vous voulez cette valeur (« Kept on purpose », conservée délibérément), et l’avertissement disparaît.

<div class="pk-note pk-tip">

Conservez délibérément une valeur lorsqu’elle reflète la personne réelle derrière le compte : un hispanophone qui travaille depuis l’Allemagne garde l’espagnol en premier, avec le fuseau horaire allemand.

</div>

## S’aligner sur l’adresse IP depuis l’intérieur du profil

Certaines configurations changent l’adresse IP *à l’intérieur* du navigateur, par exemple une extension VPN. La vérification du proxy ne peut pas le voir. Pour ces profils, activez **Match time zone, language and location to the IP address** (aligner le fuseau horaire, la langue et la position sur l’adresse IP) dans l’onglet **Proxy** de l’éditeur.

- PassKeel vérifie l’adresse IP que voient les sites depuis l’intérieur du profil en cours d’exécution, 8 secondes après son ouverture, puis toutes les 3 minutes.
- Lorsqu’elle change, PassKeel règle le fuseau horaire, les langues, la langue du navigateur et (si le profil en a une) la position en conséquence. L’onglet affiche **IP address sites see** (l’adresse IP que voient les sites) et indique si les valeurs sont **Applied to this session** (appliquées à cette session) ou **Applies at the next open** (appliquées à la prochaine ouverture) ; **Reopen to apply** (rouvrir pour appliquer) redémarre le profil.
- « VPN extensions start after the browser: the first pages may load before the VPN connects. » (les extensions VPN démarrent après le navigateur : les premières pages peuvent se charger avant que le VPN soit connecté). Ouvrez d’abord une page neutre et attendez la vérification avant de visiter les sites importants.

## Depuis des scripts

`POST /v1/proxies/{id}/check` vérifie un proxy, `POST /v1/proxies/check` en vérifie plusieurs (la progression arrive sous forme d’événements `proxyCheck`), et `GET /v1/profiles/{id}` renvoie les `locationWarnings` d’un profil. `GET /v1/geo` affiche l’état de la base de données.
