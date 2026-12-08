---
title: 'Passage de relais entre ordinateurs'
nav: 'Passage de relais'
slug: sync/hand-over
description: 'Un profil synchronisé n’est ouvert que sur un ordinateur à la fois. Comment vos propres ordinateurs se passent immédiatement le relais, comment des coéquipiers obtiennent un profil après une période d’inactivité, Keep it open, Take over, et la déconnexion d’ordinateurs.'
keywords: 'passage de relais ouvert ailleurs ouvert sur un autre ordinateur demander la fermeture reprendre garder ouvert inactivité verrou autre ordinateur coéquipier déconnecter un ordinateur hand-over handover open elsewhere open on another computer ask to close it there take over keep it open idle lock stale another computer teammate sign out computer'
---

Un profil synchronisé n’est ouvert que sur **un seul ordinateur à la fois**. Deux copies en cours d’exécution modifieraient chacune les cookies et le stockage, et l’un des deux ensembles de modifications serait perdu. PassKeel se charge pour vous de faire passer le profil d’un ordinateur à l’autre.

## Ouvrir un profil ouvert ailleurs

Lorsque vous ouvrez un profil ouvert sur un autre ordinateur, PassKeel affiche :

> **Shop DE 01 is open on another computer**
> Office desktop (you@example.com) has had it open since 09:12.

(Shop DE 01 est ouvert sur un autre ordinateur : Office desktop l’a ouvert depuis 09:12.)

![La boîte de dialogue de passage de relais : le profil est ouvert sur le portable Travel laptop, avec un bouton pour demander à cet ordinateur de le fermer.](../../../../assets/shots/app/handover.webp)

Choisissez **Ask to close it there** (demander de le fermer là-bas). PassKeel attend alors, et « the profile opens here as soon as the other computer closes it » (le profil s’ouvre ici dès que l’autre ordinateur le ferme). Il continue d’essayer pendant 10 minutes au plus ; vous pouvez continuer à travailler entre-temps.

Ce qui se passe sur l’autre ordinateur dépend de la personne à qui il appartient.

## Vos propres ordinateurs : immédiatement

Si l’autre ordinateur est **connecté à votre compte**, il ferme le profil **immédiatement**, l’enregistre et envoie ses modifications. Votre profil s’ouvre alors ici avec tout ce que vous venez de faire là-bas. Cela prend au plus une minute environ : l’autre ordinateur remarque la demande à sa prochaine vérification (toutes les 60 secondes), puis ferme le profil et l’envoie.

<div class="pk-note pk-tip">

C’est le cas de tous les jours : laissez le profil ouvert sur votre ordinateur fixe, ouvrez-le plus tard sur votre portable, et il passe de l’un à l’autre de lui-même.

</div>

## Les ordinateurs de vos coéquipiers : après une période d’inactivité

Si un **coéquipier** a le profil ouvert, PassKeel ne le lui retire pas brusquement. Son ordinateur attend que personne n’ait utilisé le profil pendant un moment, puis le ferme, l’enregistre et passe le relais.

Sur l’ordinateur du coéquipier, un avis indique « *Your desktop* wants Shop DE 01. It's handed over after 10 min without input here. » (*Your desktop* demande Shop DE 01 ; il sera cédé après 10 min sans saisie ici), avec deux choix :

- **Keep it open** (le garder ouvert) refuse cette demande ; il faudra la renouveler plus tard.
- **Close and hand over** (fermer et passer le relais) le cède immédiatement.

Le délai d’attente est un réglage propre à chaque ordinateur : **Settings > Sync > Let another computer take a profile** (laisser un autre ordinateur prendre un profil) :

| Option | Signification |
|---|---|
| **Off** (désactivé) | Ne jamais céder de soi-même à un coéquipier ; il doit vous le demander |
| **After 5 min unused** (après 5 min d’inutilisation) | |
| **After 10 min unused** (après 10 min d’inutilisation) | Par défaut |
| **After 30 min unused** (après 30 min d’inutilisation) | |
| **After 60 min unused** (après 60 min d’inutilisation) | |

PassKeel tient compte de l’utilisation de la souris et du clavier dans la fenêtre du profil (ou, avec les anciennes versions du navigateur, sur l’ensemble de l’ordinateur). Un script d’automatisation connecté compte comme une utilisation : un script en cours d’exécution n’est donc jamais interrompu.

## Take over : quand l’autre ordinateur est hors ligne

Si l’ordinateur qui a ouvert le profil **ne répond plus** (il a été éteint, a perdu sa connexion ou a planté) depuis plus de 10 minutes, la boîte de dialogue indique :

> That computer isn't responding, so you can take the profile over. Changes it hasn't synced yet won't be in your copy. They are kept as a second version when it comes back.

(Cet ordinateur ne répond pas : vous pouvez donc reprendre le profil. Les modifications qu’il n’a pas encore synchronisées ne figureront pas dans votre copie. Elles seront conservées comme seconde version à son retour.)

Choisissez **Take over…** (reprendre), puis **Take the profile over** (reprendre le profil). Le profil s’ouvre ici à partir de sa dernière version envoyée. Lorsque l’autre ordinateur revient, ses modifications non synchronisées sont conservées comme [version de conflit](/docs/sync/versions#conflits-two-versions) : rien n’est donc perdu en silence.

<div class="pk-note pk-info">

Dans un espace de travail d’équipe, seuls les **owners et admins** de l’équipe peuvent reprendre un profil à un ordinateur qui ne répond pas. Dans votre espace de travail personnel, vous êtes le propriétaire : vous le pouvez donc toujours.

</div>

Sur l’ordinateur qui a perdu le profil, PassKeel indique « *name* was taken over by another computer. Your changes will be kept as a conflict version when you close it. » (*nom* a été repris par un autre ordinateur ; vos modifications seront conservées comme version de conflit à sa fermeture).

## Déconnecter un ordinateur

Pour libérer tout ce que détient un ordinateur, par exemple un portable perdu, ouvrez **Account > Computers** sur n’importe lequel de vos ordinateurs :

- Chaque ordinateur affiche son nom, son système, sa carte graphique et la date à laquelle il a été vu pour la dernière fois. **This computer** (cet ordinateur) est signalé.
- **Sign out** (déconnecter), à côté d’un autre ordinateur, le déconnecte de votre compte, met fin à ses sessions et libère les profils qu’il a ouverts.

La liste **Sessions** ci-dessous affiche chaque connexion ; **Sign out** sur une session ne met fin qu’à celle-ci (« It has to sign in again », il doit se reconnecter).

<div class="pk-note pk-warning">

Si un ordinateur a été perdu ou volé, [modifiez aussi votre mot de passe](/docs/account/security#modifier-votre-mot-de-passe) en cochant **Sign out all other computers** (déconnecter tous les autres ordinateurs), et activez la connexion en deux étapes.

</div>

## Depuis des scripts

L’ouverture d’un profil ouvert ailleurs répond `409 sync_locked`, avec le nom de l’ordinateur détenteur, son e-mail et sa dernière vérification. `POST /v1/profiles/{id}/sync/takeover` demande un passage de relais (ou le force lorsque le détenteur ne répond plus), et `PUT /v1/sync/settings` définit le délai d’inactivité de passage de relais de cet ordinateur. Voir la [référence des points de terminaison](/docs/reference/api#compte-et-synchronisation-cloud).
