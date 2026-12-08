---
title: 'Dépannage'
slug: troubleshooting
description: 'La signification des messages de PassKeel et comment résoudre les problèmes : profils qui ne s’ouvrent pas, proxys, problèmes de connexion et de licence, service d’arrière-plan et synchronisation.'
keywords: 'dépannage erreur ne s’est pas ouvert proxy en échec connexion licence hors ligne ne répond pas plantage code de sortie service d’arrière-plan arrêté problème de synchronisation résoudre troubleshooting error didn''t open proxy failed sign-in licence offline not responding crash exit code vcruntime140.dll missing background service not running sync problem fix'
---

Commencez par le message qu’affiche PassKeel : la plupart s’accompagnent d’un bouton qui résout le problème ou vous indique où regarder. Si rien ici ne vous aide, [créez un paquet de diagnostic](/docs/troubleshooting/support-bundle) et envoyez-le-nous.

## Un profil ne s’ouvre pas

Lorsqu’un profil ne parvient pas à s’ouvrir, PassKeel affiche « *name* didn't open » (*nom* ne s’est pas ouvert), avec la raison et l’étape suivante. Chaque variante propose **Show log** (afficher le journal) et **Details** (détails).

| Raison | Que faire |
|---|---|
| Le proxy n’a pas répondu ou a refusé l’identifiant | **Edit proxy** (modifier le proxy) pour corriger l’adresse ou l’identifiant, ou **Open anyway** (ouvrir quand même) pour ouvrir sans vérification (les pages ne se chargeront pas tant que le proxy ne fonctionnera pas). Voir [Problèmes de proxy](/docs/proxies/troubleshooting). |
| Un réglage n’est pas valide | **Fix it for me** (le corriger pour moi) le corrige, ou **Edit profile** (modifier le profil) pour le modifier vous-même. |
| Le navigateur s’est fermé au démarrage | **Try again** (réessayer). Si cela se reproduit, envoyez un paquet de diagnostic. |
| Il est ouvert sur un autre ordinateur | Voir [Passage de relais](/docs/sync/hand-over). |
| « Can't reach the sync server to open *name* » (impossible de joindre le serveur de synchronisation) | Vérifiez votre connexion, ou choisissez **Open offline** (ouvrir hors ligne) si aucun autre ordinateur n’utilise le profil. Voir [Utilisation hors ligne](/docs/sync/how-it-works#utilisation-hors-ligne). |
| Il est verrouillé par un PIN | Saisissez le PIN de votre compte. Voir [Profils verrouillés par PIN et masqués](/docs/profiles/protection). |
| La limite de votre formule est atteinte | Voir [Formules et limites](/docs/account/plans#ce-qui-se-passe-à-une-limite). |

### Quand le navigateur s’arrête

Si le navigateur se ferme de lui-même, **Details** en indique la raison :

| Raison | Signification et solution |
|---|---|
| The browser stopped unexpectedly (le navigateur s’est arrêté de façon inattendue) | Un plantage. Rouvrez le profil ; si cela se reproduit, envoyez un paquet de diagnostic (il liste le rapport de plantage). |
| PassKeel ended the browser (PassKeel a arrêté le navigateur) | Il ne s’est pas fermé à temps, ou vous avez choisi **End** (arrêter). Les modifications récentes n’ont peut-être pas été enregistrées ; rouvrez le profil. |
| This profile is already open in another Keel window (ce profil est déjà ouvert dans une autre fenêtre Keel) | Passez à cette fenêtre ou fermez-la. Si aucune n’est visible, arrêtez le processus Keel du profil dans le Gestionnaire des tâches. |
| Keel rejected the profile's settings (Keel a refusé les réglages du profil) | Corrigez le réglage indiqué dans l’erreur. Si vous n’avez pas modifié les réglages à la main, envoyez un paquet de diagnostic. |
| The proxy rejected its credentials at start-up (le proxy a refusé ses identifiants au démarrage) | Vérifiez le nom d’utilisateur et le mot de passe du proxy dans **Proxies**. |
| The storage key doesn't match (la clé de stockage ne correspond pas) | Le dossier du profil appartient à un autre profil ou à un autre ordinateur. Rien n’a été modifié. Envoyez un paquet de diagnostic. |
| This Keel build can't run PassKeel profiles (cette build de Keel ne peut pas exécuter de profils PassKeel) | PassKeel pointe vers le navigateur Keel autonome au lieu de Keel Engine. Réinstallez PassKeel. |

### « Not responding »

Si le navigateur d’un profil cesse de répondre pendant environ 15 secondes, son statut affiche **Not responding** (ne répond pas) avec un bouton **End**. Patientez un instant (une page lourde peut en être la cause), ou choisissez **End** et rouvrez le profil.

## Problèmes de connexion

| Message | Solution |
|---|---|
| « Wrong e-mail address or password, or the address isn't confirmed yet… » (adresse e-mail ou mot de passe erroné, ou adresse pas encore confirmée) | Vérifiez les deux ; confirmez votre adresse depuis l’e-mail que nous vous avons envoyé ; ou [réinitialisez votre mot de passe](/docs/account/security#réinitialiser-un-mot-de-passe-oublié). |
| « The two-factor code is wrong or was already used » (le code à deux facteurs est erroné ou a déjà été utilisé) | Attendez le code suivant dans votre application d’authentification. |
| « The code doesn't match; check the device's clock » (le code ne correspond pas ; vérifiez l’horloge de l’appareil) | Réglez l’horloge de votre téléphone (et de votre ordinateur) sur l’heure automatique. |
| Téléphone perdu | Utilisez un code de récupération sur la page de réinitialisation du mot de passe ; voir [Codes de récupération](/docs/account/security#codes-de-récupération). |

## États de la licence

La carte **Plan and licence** de la page Account, et un bandeau si nécessaire, indiquent l’état de la licence :

| État | Signification et solution |
|---|---|
| **Not signed in** (non connecté) | Connectez-vous pour ouvrir et créer des profils. |
| **Offline: grace running out** (hors ligne : délai de grâce bientôt écoulé) | PassKeel n’a pas joint son service depuis plus de 48 heures. Reconnectez-vous à internet dans la journée. |
| **Sign-in required** (connexion requise) | « PassKeel couldn't reach the PassKeel service for 72 hours. » (PassKeel n’a pas pu joindre son service depuis 72 heures). Reconnectez-vous à internet ; rien n’a été supprimé. |
| **Clock problem** (problème d’horloge) | L’horloge de votre ordinateur est très décalée. Réglez-la sur l’heure automatique. |
| **Licence not valid** (licence non valide) | Déconnectez-vous puis reconnectez-vous ; si le problème persiste, contactez l’assistance. |
| **Account suspended** (compte suspendu) | Votre compte a été suspendu en vertu de nos conditions. « Contact support to appeal. » (contactez l’assistance pour faire appel). |

## Le service d’arrière-plan

La fenêtre de PassKeel communique avec un service d’arrière-plan qui exécute les profils, l’API et la synchronisation.

- **« PassKeel isn't running. »** (PassKeel n’est pas en cours d’exécution) Le service n’est pas démarré. Choisissez **Start PassKeel**.
- **« …background service isn't responding »** (le service d’arrière-plan ne répond pas) Choisissez **Retry now** (réessayer maintenant). S’il ne se rétablit pas, quittez PassKeel depuis l’icône de la zone de notification et relancez-le.
- **Les scripts ne parviennent pas à se connecter** (connexion refusée sur le port 50325) : le service n’est pas en cours d’exécution, ou un autre programme utilise ce port. Vérifiez **Settings > API**.

## Mémoire insuffisante

Lorsque l’ordinateur manque de mémoire, PassKeel affiche un bandeau qui suggère de fermer les profils que vous n’utilisez pas. Chaque profil ouvert est un navigateur complet ; prévoyez environ 600 Mo par profil.

## Installation et démarrage

- **« VCRUNTIME140.dll was not found »** au démarrage : vous avez une ancienne build. Installez la [version actuelle](/download) depuis le Microsoft Store, qui n’en a pas besoin.
- **Où est le programme d’installation ?** PassKeel provient désormais du Microsoft Store, qui le signe et le tient à jour ; il n’y a plus de fichier d’installation distinct à vérifier. Voir [Installer PassKeel](/docs/getting-started/install), et [Passer de la version setup à la version Store](/docs/getting-started/install#passer-de-la-version-setup-à-la-version-store) si vous utilisiez l’ancienne.

## Problèmes de synchronisation

Un profil au statut **Sync problem** (problème de synchronisation) : ouvrez sa boîte de dialogue **Sync…** pour en connaître la raison. Causes courantes :

- Pas de connexion : il retente la connexion de lui-même (après 1, 2, 4, 8, puis toutes les 15 minutes), ou choisissez **Sync now** (synchroniser maintenant).
- **Not synced: plan full** (non synchronisé : formule pleine) ou stockage plein : voir [Limites des formules](/docs/sync/how-it-works#limites-des-formules).
- **Two versions** (deux versions) : voir [Conflits](/docs/sync/versions#conflits-two-versions).

## Journaux

**Settings > Diagnostics > Logs** affiche le journal propre à PassKeel ; **Show log** sur un profil affiche le journal de son navigateur. **Settings > About > Copy version details** (copier les détails de version) copie les versions, à coller dans un message à notre intention.
