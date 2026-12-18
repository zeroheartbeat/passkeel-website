---
title: 'Profils verrouillés par PIN et masqués'
nav: 'PIN, masquage et fermeture auto'
slug: profiles/protection
description: 'Protégez les profils sensibles avec le PIN de votre compte, masquez des profils de la liste, fermez automatiquement les profils inactifs et réinitialisez un PIN oublié.'
keywords: 'PIN verrouiller protéger mot de passe masqué masquer afficher fermer en cas d’inactivité fermeture automatique PIN oublié sécurité pin lock protect password hidden hide show close when idle auto close forgot pin security tab'
---

L’onglet **Security** (sécurité) de l’éditeur propose trois protections : **Lock with PIN** (verrouiller par PIN), **Hide** (masquer) et **Close when idle** (fermer en cas d’inactivité).

## Le PIN de votre compte

Un **PIN à 6 chiffres** unique pour tout votre compte « opens every locked profile and shows hidden ones, on all your computers. You only need to set it once. » (ouvre chaque profil verrouillé et affiche les profils masqués, sur tous vos ordinateurs ; il suffit de le définir une fois).

PassKeel vous demande de créer votre PIN (**Create your PIN**) la première fois que vous verrouillez ou masquez un profil. Vous pouvez aussi le créer ou le modifier sous **Settings > Security**.

Le PIN est vérifié sur votre ordinateur. Il n’est jamais envoyé aux serveurs de PassKeel, qui ne stockent qu’un enregistrement chiffré qu’ils ne peuvent ni lire ni tester.

## Verrouiller un profil par votre PIN <span id="lock-a-profile-with-your-pin"></span>

Activez **Lock with PIN** dans l’onglet **Security** du profil. Ses cookies et identifiants enregistrés sont chiffrés, et son ouverture demande votre PIN, sur chaque ordinateur.

- Après la saisie de votre PIN, PassKeel ne le redemande pas pendant **5 minutes** (depuis PassKeel 2.1.4) : les profils verrouillés s’ouvrent et les verrous se modifient sans nouvelle demande. Les 5 minutes partent de votre PIN et ne sont pas prolongées par l’utilisation. Elles prennent fin plus tôt si vous choisissez **Hide hidden profiles now**, verrouillez Windows, vous déconnectez ou fermez la fenêtre de PassKeel, et quand le PIN est modifié ou réinitialisé. Le PIN n’est jamais enregistré sur le disque.
- Depuis PassKeel 2.3, dès qu’aucun profil n’est plus ouvert (après **Close all**, ou quand le dernier se ferme), le prochain profil verrouillé redemande le PIN, même pendant les 5 minutes. Afficher les profils masqués demande toujours le PIN. Les [comptes de messagerie](/docs/mails/accounts#lock-and-hide) conservent les 5 minutes.
- Ouvrir plusieurs profils verrouillés à la fois demande le PIN une seule fois ; les autres s’ouvrent ensuite pendant les 5 minutes. **Cancel** (annuler) en ignore un.
- Les scripts doivent envoyer le PIN à chaque ouverture (`"pin": "123456"` dans la [requête d’ouverture](/docs/local-api#options-douverture)).
- Retirer le verrou nécessite le PIN.
- Les profils verrouillés affichent une icône de cadenas dans la liste.

<div class="pk-note pk-info">

Utilisez les verrous pour les profils où un inconnu installé à votre clavier pourrait faire des dégâts : comptes de paiement, comptes d’administration, comptes clients sur lesquels se trouve de l’argent.

</div>

## Masquer un profil

Activez **Hide** : « It leaves the list, search and the API until you show hidden profiles. » (il disparaît de la liste, de la recherche et de l’API jusqu’à ce que vous affichiez les profils masqués). Les profils masqués disparaissent aussi des groupes, des compteurs et de l’automatisation.

- Pour les voir, choisissez **⋯ > Show hidden profiles…** (afficher les profils masqués) et saisissez votre PIN.
- Ils sont de nouveau masqués lorsque votre ordinateur se verrouille, après 10 minutes d’inactivité, à la déconnexion et à la fermeture de PassKeel, ou immédiatement avec **Hide hidden profiles now** (masquer maintenant les profils masqués ; Settings > Security).

<div class="pk-note pk-warning">

« Hiding isn't encryption: it only keeps the profile out of sight. Lock it with your PIN to protect its data. » (masquer n’est pas chiffrer : cela ne fait que soustraire le profil aux regards ; verrouillez-le par votre PIN pour protéger ses données). Utilisez les deux pour les profils qui doivent rester privés.

</div>

## PIN erronés

- Les quatre premières tentatives erronées d’affilée sont sans conséquence.
- Du 5<sup>e</sup> au 9<sup>e</sup> PIN erroné, vous devez attendre avant la tentative suivante : 30 secondes, puis plus longtemps, jusqu’à 5 minutes.
- Après 10 tentatives erronées : « Your PIN is turned off on this computer after 10 wrong tries. Reset it with your account password. » (votre PIN est désactivé sur cet ordinateur après 10 tentatives erronées ; réinitialisez-le avec le mot de passe de votre compte).

## PIN oublié ?

Choisissez **Forgot PIN?** (PIN oublié ?) et saisissez le mot de passe de votre compte pour choisir un nouveau PIN. Rien n’est rechiffré et rien n’est perdu : vos profils verrouillés s’ouvrent avec le nouveau PIN.

Si vous avez aussi oublié le mot de passe de votre compte : déconnectez-vous, utilisez **Forgot password?** sur la page de connexion, connectez-vous avec le nouveau mot de passe, puis réinitialisez le PIN.

## Profils dotés de leur propre mot de passe

Les premières versions de PassKeel verrouillaient chaque profil avec un mot de passe distinct. Ces profils s’ouvrent toujours avec leur mot de passe. **Settings > Security** les liste sous « Profiles that still have their own password » (profils qui ont encore leur propre mot de passe) avec **Move to PIN** (passer au PIN), qui les fait passer à votre PIN.

## Fermer en cas d’inactivité

Activez **Close when idle** pour fermer un profil que personne n’utilise, ce qui libère de la mémoire et, avec un verrou, le verrouille de nouveau :

- **Close after** (fermer après) : 5, 15 (par défaut), 30 ou 60 minutes, ou **Custom…** (personnalisé : de 1 à 1 440 minutes).
- PassKeel tient compte de l’utilisation de la souris et du clavier dans la fenêtre du profil. Les profils qui exécutent une automatisation restent ouverts.
- Une minute avant, un avis indique que le profil « closes in a minute » (se ferme dans une minute), avec **Keep open** (garder ouvert).
