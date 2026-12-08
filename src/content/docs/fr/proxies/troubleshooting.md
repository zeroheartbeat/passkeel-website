---
title: 'Dépannage des proxys'
slug: proxies/troubleshooting
description: 'Que faire lorsqu’une vérification de proxy échoue ou qu’un profil ne s’ouvre pas à cause de son proxy : chaque raison d’échec expliquée, plus Open anyway et la règle de non-repli sur une connexion directe.'
keywords: 'proxy ne fonctionne pas vérification échouée connexion impossible mot de passe requis mot de passe erroné trop lent adresse introuvable type erroné tunnel ouvrir quand même erreur de proxy proxy not working check failed can''t connect needs a password wrong password too slow address not found wrong type tunnel failed 407 open anyway kill switch proxy error'
---

## Le proxy ne fonctionne pas

Lorsque le proxy d’un profil échoue à sa vérification avant l’ouverture, le profil **ne s’ouvre pas**. La boîte de dialogue indique :

> **Shop DE 01 didn't open**
> The proxy isn't working (can't connect), so the profile wasn't opened, to keep your real IP address hidden.

(Shop DE 01 ne s’est pas ouvert : le proxy ne fonctionne pas, connexion impossible ; le profil n’a donc pas été ouvert, afin de garder votre véritable adresse IP cachée.)

Vous avez trois possibilités :

- **Edit proxy** (modifier le proxy) ouvre l’éditeur du profil pour que vous choisissiez ou corrigiez le proxy.
- **Open anyway** (ouvrir quand même) ouvre le profil sans vérification. « The browser then stays offline if the proxy is down » (le navigateur reste alors hors ligne si le proxy est hors service) : il ne se rabat jamais sur votre propre connexion.
- **Close** (fermer).

**Details** (détails) affiche le proxy (`type://host:port`) et le message exact ; **Show log** ouvre le journal du profil.

<div class="pk-note pk-info">

PassKeel n’envoie jamais le trafic d’un profil en contournant son proxy. Si le proxy tombe en panne pendant que le profil est ouvert, les pages cessent de se charger ; elles ne basculent pas sur votre propre connexion.

</div>

## Raisons d’échec

| Raison affichée | Signification | Que tenter |
|---|---|---|
| **can't connect** (connexion impossible) | Rien n’a répondu à cette adresse et sur ce port. | Vérifiez l’adresse et le port. Le proxy est-il en ligne ? Votre fournisseur vous demande-t-il d’ajouter votre propre adresse IP à une liste d’autorisation ? Un pare-feu ou un antivirus bloque-t-il PassKeel ? |
| **address not found** (adresse introuvable) | Le nom d’hôte du proxy n’a pas pu être résolu. | Vérifiez l’orthographe, ou utilisez plutôt l’adresse IP du proxy. |
| **too slow** (trop lent) | Aucune réponse en 20 secondes (ou aucune connexion en 8). | Le proxy ou son amont est surchargé. Réessayez, ou utilisez un autre proxy ou une autre région. |
| **needs a password** (mot de passe requis) | Le proxy demande un nom d’utilisateur et un mot de passe, et aucun n’est défini. | Ajoutez-les dans **Edit proxy**. |
| **wrong password** (mot de passe erroné) | Le proxy a refusé le nom d’utilisateur ou le mot de passe. | Recopiez-les depuis votre fournisseur. De nombreux fournisseurs ont des mots de passe distincts pour les proxys et pour le tableau de bord. |
| **wrong type** (type erroné) | Le proxy parle un autre protocole que celui défini, par exemple un proxy HTTP enregistré comme SOCKS5. | Modifiez **Type** dans **Edit proxy**. |
| tunnel failed (échec du tunnel) | Le proxy vous a accepté mais a refusé de se connecter au site de test (par exemple « not allowed by the proxy's rules », non autorisé par les règles du proxy). | Votre offre chez le fournisseur n’autorise peut-être pas les sites HTTPS ou cette destination. Renseignez-vous auprès du fournisseur. |
| tls | La connexion TLS à un proxy **HTTPS** a échoué, par exemple à cause d’un certificat non approuvé. | Vérifiez si le proxy est réellement HTTPS, ou utilisez HTTP ou SOCKS5. |
| echo failed (échec de l’écho) | La connexion a fonctionné mais la page de test n’a pas renvoyé d’adresse IP. | Généralement temporaire ; vérifiez de nouveau. |
| auth unsupported (authentification non prise en charge) | Le proxy demande une authentification Digest ou NTLM, que la vérification ne sait pas effectuer. | Rien : cela n’empêche pas l’ouverture, car le navigateur lui-même prend en charge ces méthodes. |

## « The proxy rejected its credentials at start-up »

(Le proxy a refusé ses identifiants au démarrage.) Le navigateur s’est arrêté avec le code 108 : le proxy a refusé le nom d’utilisateur ou le mot de passe au démarrage du profil. Corrigez-les dans **Proxies > Edit…**.

## Un proxy passe la vérification mais les sites ne se chargent pas

- Le proxy bloque peut-être certains sites ou ports. Essayez un autre site, puis renseignez-vous auprès de votre fournisseur.
- Si le proxy a été modifié pendant que le profil était ouvert, le profil utilise encore l’ancien jusqu’à ce que vous le fermiez et le rouvriez.
- Si une extension VPN est installée dans le profil, elle achemine peut-être le trafic ailleurs. Voir [S’aligner sur l’adresse IP depuis l’intérieur du profil](/docs/proxies/location#saligner-sur-ladresse-ip-depuis-lintérieur-du-profil).

## La localisation est erronée ou inconnue (Unknown)

- **Unknown** pendant le téléchargement de la base de localisation est normal ; la localisation apparaît à la fin du téléchargement. Si vous voyez « Locations are unknown: the location database couldn't be downloaded. » (les localisations sont inconnues : la base de localisation n’a pas pu être téléchargée), choisissez **Retry** (réessayer), et vérifiez que votre pare-feu autorise PassKeel à joindre `download.db-ip.com`.
- Une **ville ou un pays erroné** provient de la base de données. Conservez délibérément vos propres valeurs avec **Keep *value*** dans les [avertissements de localisation](/docs/proxies/location#avertissements-de-localisation) du profil.

## Erreurs d’import

Lors d’un collage ou d’un import, chaque ligne refusée indique sa raison, par exemple :

- « port must be a number from 1 to 65535 » (le port doit être un nombre de 1 à 65535)
- « user name and password go together » (le nom d’utilisateur et le mot de passe vont ensemble)
- « socks4 is not supported … use socks5 » (socks4 n’est pas pris en charge… utilisez socks5)
- « put an IPv6 address in brackets: [2001:db8::1]:8080 » (placez une adresse IPv6 entre crochets)
- « unrecognised format; use host:port, host:port:user:password or user:password@host:port » (format non reconnu)
- « already in the list » (déjà dans la liste)

Les messages d’erreur ne répètent jamais le mot de passe. Corrigez les lignes et collez-les de nouveau ; les lignes déjà ajoutées sont signalées comme doublons.

## Toujours bloqué ?

Vérifiez le même proxy en dehors de PassKeel, par exemple avec `curl -x socks5://user:pass@203.0.113.7:1080 https://api.ipify.org`. S’il échoue là aussi, le problème vient du proxy ; contactez votre fournisseur. S’il fonctionne là mais pas dans PassKeel, [envoyez-nous un paquet de diagnostic](/docs/troubleshooting/support-bundle). Les adresses et les mots de passe des proxys n’y sont jamais inclus.
