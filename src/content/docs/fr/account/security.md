---
title: 'Sécurité du compte'
slug: account/security
description: 'Connexion en deux étapes et codes de récupération, modification et réinitialisation du mot de passe, ordinateurs et sessions, déconnexion, et PIN du compte.'
keywords: 'connexion en deux étapes double authentification codes de récupération mot de passe modifier réinitialiser oublié sessions ordinateurs déconnexion appareils sécurité PIN two-step sign-in 2fa totp authenticator recovery codes password change reset forgot sessions computers sign out devices security pin'
---

## Connexion en deux étapes

La connexion en deux étapes ajoute, lors de la connexion sur un nouvel ordinateur, un code à 6 chiffres provenant d’une application d’authentification sur votre téléphone. C’est la protection la plus efficace pour votre compte, en particulier pour les propriétaires et administrateurs d’équipe.

### L’activer

1. Ouvrez **Account** et repérez **Two-step sign-in** (connexion en deux étapes) sous **Security**. Choisissez **Set up** (configurer).
2. « Scan this QR code with an authenticator app (1Password, Google Authenticator, Microsoft Authenticator…), then enter the 6-digit code it shows. » (scannez ce QR code avec une application d’authentification, puis saisissez le code à 6 chiffres qu’elle affiche). Si vous ne pouvez pas scanner, utilisez **Can't scan it? Enter this key instead:** (impossible de le scanner ? saisissez plutôt cette clé).
3. Saisissez le code et choisissez **Turn on** (activer).
4. **Enregistrez vos codes de récupération** : PassKeel affiche 10 codes à usage unique, une seule fois. Copiez-les dans votre gestionnaire de mots de passe, puis choisissez **I've saved them** (je les ai enregistrés).

Dès lors, la connexion demande le **Authentication code** (code d’authentification) de votre application. Ce même code est aussi nécessaire pour modifier votre mot de passe, supprimer votre compte ou désactiver la connexion en deux étapes.

Les codes changent toutes les 30 secondes et chacun ne fonctionne qu’une fois. « The code doesn't match; check the device's clock » (le code ne correspond pas ; vérifiez l’horloge de l’appareil) signifie que l’horloge de votre téléphone est décalée : réglez-la sur l’heure automatique.

### Codes de récupération

Chaque code de récupération fonctionne une seule fois, à la place d’un code de votre application, sur la **page de réinitialisation du mot de passe** (celle vers laquelle renvoie l’e-mail de réinitialisation). Si vous perdez votre téléphone :

1. Choisissez **Forgot password?** (mot de passe oublié ?) dans PassKeel et ouvrez le lien de réinitialisation.
2. Choisissez un nouveau mot de passe et saisissez l’un de vos codes de récupération au lieu d’un code d’application.
3. Connectez-vous avec le nouveau mot de passe.

<div class="pk-note pk-warning">

Aujourd’hui, la page de connexion de l’application n’accepte que les codes de votre application d’authentification, pas les codes de récupération ; utilisez ceux-ci sur la page de réinitialisation comme indiqué ci-dessus. Pour obtenir un nouveau jeu de codes de récupération, désactivez puis réactivez la connexion en deux étapes (il vous faut pour cela votre application d’authentification). Si vous avez perdu à la fois votre téléphone et vos codes de récupération, [contactez l’assistance](/support).

</div>

### La désactiver

Choisissez **Turn off** (désactiver) et saisissez un code de votre application d’authentification.

## Modifier votre mot de passe

**Account > Security > Password > Change password** (modifier le mot de passe) : saisissez votre **Current password** (mot de passe actuel), un **New password** (nouveau mot de passe) et, avec la connexion en deux étapes, un code.

« Your profiles stay encrypted with the same keys; only the password that unlocks them changes. » (vos profils restent chiffrés avec les mêmes clés ; seul le mot de passe qui les déverrouille change). Cochez **Sign out all other computers** (déconnecter tous les autres ordinateurs) si vous pensez que quelqu’un d’autre connaît peut-être votre ancien mot de passe. Nous vous envoyons un e-mail pour vous informer du changement.

## Réinitialiser un mot de passe oublié

1. Sur la page de connexion, choisissez **Forgot password?**, saisissez votre adresse et choisissez **Send reset link** (envoyer le lien de réinitialisation).
2. « If an account exists for *address*, a reset link is on its way. It works once and expires in an hour. » (si un compte existe pour cette adresse, un lien de réinitialisation est en route ; il ne fonctionne qu’une fois et expire au bout d’une heure). Pour protéger votre vie privée, la page n’indique jamais si un compte existe.
3. Ouvrez le lien, choisissez un nouveau mot de passe (deux fois) et saisissez un code de connexion en deux étapes ou un code de récupération si la connexion en deux étapes est activée.
4. Connectez-vous dans PassKeel avec le nouveau mot de passe.

Après une réinitialisation, vos profils synchronisés et vos données d’équipe sont conservés, chaque ordinateur est déconnecté et demande le nouveau mot de passe, et nous vous informons par e-mail du changement de mot de passe. La connexion en deux étapes reste activée. Vous pouvez demander au maximum 3 e-mails de réinitialisation par heure.

Les réinitialisations conservent vos profils parce que PassKeel détient une copie de récupération scellée de votre clé de compte ; voir [Comment c’est chiffré](/docs/sync/how-it-works#comment-cest-chiffré) pour ce que cela implique.

## Ordinateurs et sessions

**Account > Computers** (ordinateurs) liste les ordinateurs connectés à votre compte, avec leur système, leur carte graphique et la date à laquelle chacun a été vu pour la dernière fois.

- **Sign out** (déconnecter), à côté d’un ordinateur, « ends its sessions and releases the profiles it has open » (met fin à ses sessions et libère les profils qu’il a ouverts). Utilisez-le pour un ordinateur que vous n’utilisez plus ou que vous avez perdu.
- **Sessions** liste chaque connexion (« Since 2 Dec », **This session** pour la session actuelle). **Sign out** sur l’une d’elles y met fin : « It has to sign in again. » (il doit se reconnecter).

Les sessions durent 30 jours.

## Se déconnecter de cet ordinateur

Choisissez **Sign out** en bas du menu. « Your profiles stay on this computer but are hidden until you sign in again. Anyone who signs in here with another account can't see them. » (vos profils restent sur cet ordinateur mais sont masqués jusqu’à votre prochaine connexion ; toute personne qui se connecte ici avec un autre compte ne peut pas les voir). Les profils ouverts sont d’abord fermés et enregistrés (**Close and sign out**, fermer et se déconnecter).

Sur un ordinateur partagé ou emprunté, cochez **Also remove this account's profiles from this computer** (retirer aussi les profils de ce compte de cet ordinateur) : « For a shared computer. Synced profiles stay in your account and come back when you sign in on any computer. » (pour un ordinateur partagé ; les profils synchronisés restent dans votre compte et reviennent quand vous vous connectez sur n’importe quel ordinateur). PassKeel vous avertit si un profil n’a jamais été synchronisé, car il serait perdu ; confirmez avec **Remove and sign out** (retirer et se déconnecter).

## Le PIN du compte

Le PIN à 6 chiffres de votre compte verrouille les profils sensibles et affiche les profils masqués, sur tous vos ordinateurs. Il se définit et se modifie sous **Settings > Security**. Voir [Profils verrouillés par PIN et masqués](/docs/profiles/protection).

## Ce qui est stocké, et où

- Sur votre ordinateur, votre connexion et les mots de passe des proxys sont protégés par la protection des données de Windows, liée à votre compte Windows.
- Votre mot de passe ne quitte jamais votre ordinateur ; les serveurs de PassKeel ne stockent qu’un hachage d’une clé qui en est dérivée (Argon2id).
- Les profils sont chiffrés sur votre ordinateur avant l’envoi.

Plus d’informations sur la page [Sécurité](/security), y compris la façon de signaler une vulnérabilité.
