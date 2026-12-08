---
title: 'Choisir ses proxys'
slug: proxies/choosing
description: 'Proxys datacenter, résidentiels et mobiles comparés de façon factuelle, sessions persistantes ou rotatives, et nombre de profils par proxy.'
keywords: 'proxy datacenter résidentiel mobile FAI choisir quel proxy session persistante rotative partagé dédié fournisseur datacenter residential mobile isp proxy choose which proxy sticky rotating session shared dedicated provider'
---

PassKeel fonctionne avec n’importe quel proxy HTTP, HTTPS ou SOCKS5. Le type dont vous avez besoin dépend des sites que vous utilisez et de ce qu’ils attendent de leurs visiteurs. Cette page explique les différences de façon factuelle ; elle ne recommande aucun fournisseur.

## Les principaux types

| Type | Provenance des adresses IP | Points forts habituels | Inconvénients habituels |
|---|---|---|---|
| **Datacenter** | Hébergeurs et fournisseurs cloud | Rapides, stables, bon marché, la même IP pendant des mois | De nombreux sites savent que ces plages appartiennent à des centres de données et non à des particuliers, et s’en méfient davantage ou les bloquent |
| **Résidentiel** | Connexions internet domestiques, via les réseaux des fournisseurs | Ressemblent à des internautes ordinaires ; large choix de pays et de villes | Plus lents et moins stables ; facturés au Go ; l’IP peut changer ou disparaître |
| **FAI (« résidentiel statique »)** | Adresses enregistrées auprès de fournisseurs d’accès grand public, hébergées dans des centres de données | D’apparence résidentielle et stables sur de longues périodes | Moins de localisations ; plus chers que les proxys datacenter |
| **Mobile** | Réseaux des opérateurs mobiles | De nombreux utilisateurs réels partagent chaque adresse : les sites hésitent donc à les bloquer | Les plus chers ; les IP changent souvent ; vitesse variable |

La vérification du proxy indique le **Network** (opérateur) de chaque proxy, ce qui vous dit quel type vous avez réellement obtenu.

## Adapter le type à l’usage

Les questions à se poser :

- **Le site s’attend-il à des particuliers ?** Les places de marché grand public et les réseaux sociaux voient surtout des adresses résidentielles et mobiles ; une IP de centre de données y est inhabituelle. La vérification publicitaire, la veille tarifaire sur des pages publiques, l’assurance qualité et les tests fonctionnent souvent bien depuis des IP de centres de données.
- **Le compte a-t-il besoin d’une adresse stable ?** Les comptes auxquels vous vous connectez chaque jour paraissent plus naturels depuis la même adresse, ou au moins depuis la même ville et le même réseau. Préférez des proxys statiques (FAI ou datacenter) ou des sessions résidentielles persistantes.
- **Avez-vous besoin d’une localisation précise ?** Les réseaux résidentiels et mobiles couvrent davantage de pays et de villes.
- **Quel volume de trafic ?** Les proxys résidentiels et mobiles sont généralement facturés au Go ; les pages lourdes et la vidéo font vite grimper la note.

## Sessions persistantes et rotatives

Les fournisseurs résidentiels proposent généralement deux modes :

- **Rotatif** : une nouvelle IP à chaque connexion ou toutes les quelques minutes. Utile pour collecter des données publiques ; inadapté à tout ce qui nécessite d’être connecté, car le compte semble sauter d’une adresse à l’autre.
- **Persistant** (sticky) : la même IP pendant une session (souvent de 10 à 30 minutes, parfois plus), généralement choisie par un identifiant de session dans le nom d’utilisateur, par exemple `user-country-de-session-abc123`. PassKeel accepte ces noms d’utilisateur tels quels.

Pour les comptes connectés, utilisez des sessions persistantes et gardez le même identifiant de session pour le même profil.

<div class="pk-note pk-warning">

Si un proxy rotatif sort dans des pays différents au fil du temps, le fuseau horaire et la langue du profil peuvent cesser de correspondre. PassKeel vous avertit dans l’éditeur ; voir [Accord avec la localisation](/docs/proxies/location#avertissements-de-localisation).

</div>

## Combien de profils par proxy ?

PassKeel permet à plusieurs profils de partager un proxy, mais pensez à ce que voient les sites : plusieurs comptes depuis une même adresse IP. Pour des comptes qui ne doivent pas être liés, donnez à chaque profil son propre proxy. **Proxy > One each from a list** (un chacun depuis une liste), dans la barre d’actions groupées, les attribue en une seule étape.

## Le proxy n’est qu’une partie du tableau

Une adresse IP est un signal parmi beaucoup d’autres. Un profil dont le fuseau horaire, la langue et la position correspondent à son proxy, dont l’empreinte est cohérente et dont le comportement ressemble à celui d’une personne s’en sortira mieux qu’un profil doté d’un proxy coûteux et de réglages contradictoires. PassKeel se charge de la cohérence ; le reste dépend de la façon dont le compte est utilisé.

<div class="pk-note pk-info">

Aucun proxy, et aucun réglage de PassKeel, ne garantit qu’un site ne liera ou ne bloquera pas des comptes. Les sites fixent leurs propres règles concernant les comptes multiples, et notre [politique d’utilisation acceptable](/aup) interdit la fraude, la prise de contrôle de comptes, le spam et le contournement de bannissements à ces fins. Utilisez PassKeel pour un travail multicompte légitime.

</div>
