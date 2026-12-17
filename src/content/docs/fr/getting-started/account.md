---
title: 'Créer votre compte et vous connecter'
nav: 'Compte et connexion'
slug: getting-started/account
description: 'Créez votre compte PassKeel, confirmez votre adresse e-mail, connectez-vous, activez la connexion en deux étapes et réinitialisez un mot de passe oublié.'
keywords: 'inscription créer un compte connexion se connecter e-mail confirmation lien deux étapes double authentification mot de passe oublié réinitialiser sign up register create account login sign in verification e-mail confirm link two-step 2fa totp authenticator forgot password reset'
---

Toute personne qui utilise PassKeel a un compte PassKeel, formule Free comprise. Le compte porte votre formule et, dans les formules avec synchronisation, vous permet de synchroniser des profils entre ordinateurs et de les partager avec une équipe. Vous le créez dans l’application ; il n’y a ni connexion ni inscription sur le site web.

<div class="pk-note pk-info">

Vous avez acheté une formule sur la page [Tarifs](/pricing) avant d’avoir un compte ? Créez le compte dans l’application avec la **même adresse e-mail** que celle saisie lors du paiement. La formule s’applique dès que vous confirmez cette adresse. Voir [Acheter une formule](/docs/account/plans#acheter-une-formule).

</div>

## Créer un compte dans l’application

1. Lancez PassKeel. Il s’ouvre sur la page de connexion.
2. Sous « New to PassKeel? », choisissez **Create a free account** (créer un compte gratuit). La page s’intitule **Create your PassKeel account**. La formule Free ne demande aucune carte bancaire.
3. Saisissez votre adresse **E-mail** et un **Password** (mot de passe).
4. Lisez la politique d’utilisation (**Read** l’affiche sur place) et cochez **I agree to the Usage policy** (j’accepte la politique d’utilisation).
5. Facultatif : sous **More options** (plus d’options), modifiez le **Computer name** (nom de l’ordinateur) que verront vos autres ordinateurs et vos coéquipiers.
6. Choisissez **Create account** (créer le compte).

Si le bouton reste désactivé, la ligne en dessous en indique la raison : « Enter your e-mail address. » (saisissez votre adresse e-mail), « Choose a password. » (choisissez un mot de passe), « Choose a stronger password. » (choisissez un mot de passe plus robuste) ou « Agree to the Usage policy to continue. » (acceptez la politique d’utilisation pour continuer).

### Règles de mot de passe

Votre mot de passe doit comporter au moins 8 caractères et être difficile à deviner. Une jauge indique sa robustesse : **Too short** (trop court), **Too weak** (trop faible), **Weak** (faible), **Good** (bon), **Strong** (robuste). Il faut au moins **Good**.

<div class="pk-note pk-tip">

Plusieurs mots sans rapport entre eux forment un mot de passe long et robuste, facile à retenir. Mieux encore, laissez votre gestionnaire de mots de passe en créer un.

</div>

Les adresses appartenant à des domaines réservés ou de test (comme `example.com` ou `.test`) sont refusées.

## Confirmer votre adresse e-mail

Après **Create account**, vous voyez **Check your inbox** (consultez votre boîte de réception) : « We sent a confirmation link to *votre adresse*. » (nous avons envoyé un lien de confirmation à votre adresse).

1. Ouvrez l’e-mail de PassKeel et choisissez le lien, puis **Confirm my e-mail address** (confirmer mon adresse e-mail) sur la page qui s’ouvre. Le lien est valable 48 heures.
2. Gardez la fenêtre de PassKeel ouverte : elle détecte la confirmation en quelques secondes, affiche « E-mail confirmed. Signing you in… » (e-mail confirmé, connexion en cours) et vous connecte.

Si l’e-mail n’arrive pas :

- Vérifiez votre dossier de courrier indésirable, puis choisissez **Resend e-mail** (renvoyer l’e-mail). Vous pouvez renvoyer au bout de 30 secondes, puis au bout d’une minute.
- Vous vous êtes trompé d’adresse ? Choisissez **Use a different e-mail** (utiliser une autre adresse).
- Si vous lisez vos e-mails sur un autre appareil, choisissez **Link won't open on this computer?** (le lien ne s’ouvre pas sur cet ordinateur ?), collez le lien de l’e-mail et choisissez **Confirm**.

## Se connecter

Sur la page de connexion, saisissez votre adresse e-mail et votre mot de passe, puis choisissez **Sign in** (se connecter). Si la connexion en deux étapes est activée, PassKeel demande ensuite le **Authentication code** à 6 chiffres de votre application d’authentification.

Lorsque vous vous connectez pour la première fois sur un ordinateur :

- PassKeel ajoute les profils que vous avez synchronisés depuis vos autres ordinateurs. Ils apparaissent immédiatement dans la liste ; les fichiers de chacun se téléchargent la première fois que vous l’ouvrez.
- Les limites de votre formule s’appliquent aussi sur cet ordinateur.

Les sessions durent 30 jours, après quoi vous vous reconnectez. Vous pouvez consulter et fermer des sessions sous **Account > Computers** ; voir [Sécurité du compte](/docs/account/security#ordinateurs-et-sessions).

<div class="pk-note pk-info">

PassKeel doit joindre son service toutes les quelques journées pour confirmer votre formule. S’il n’y parvient pas pendant 72 heures, il cesse d’ouvrir et de créer des profils jusqu’à ce que vous soyez de nouveau en ligne. Tout le reste, y compris vos données, reste en l’état. Voir [Utilisation hors ligne](/docs/sync/how-it-works#utilisation-hors-ligne).

</div>

## Activer la connexion en deux étapes

La connexion en deux étapes demande un code de votre téléphone à chaque connexion sur un ordinateur : un mot de passe volé ne suffit donc pas à lui seul. Nous la recommandons pour tous les comptes, et en particulier pour les propriétaires et administrateurs d’équipe.

1. Ouvrez **Account** et repérez **Two-step sign-in** (connexion en deux étapes) sous **Security**. Choisissez **Set up** (configurer).
2. Scannez le QR code avec une application d’authentification (1Password, Google Authenticator, Microsoft Authenticator et d’autres). Si vous ne pouvez pas le scanner, choisissez **Can't scan it? Enter this key instead:** (impossible de le scanner ? saisissez plutôt cette clé) et tapez la clé dans l’application.
3. Saisissez le **6-digit code** (code à 6 chiffres) affiché par l’application et choisissez **Turn on** (activer).
4. Enregistrez les 10 **recovery codes** (codes de récupération) que PassKeel affiche, puis choisissez **I've saved them** (je les ai enregistrés). Ils ne sont affichés qu’une seule fois.

Détails, y compris le fonctionnement actuel des codes de récupération : [Sécurité du compte](/docs/account/security#connexion-en-deux-étapes).

## Mot de passe oublié ?

1. Sur la page de connexion, choisissez **Forgot password?** (mot de passe oublié ?) à côté du champ du mot de passe.
2. Saisissez l’adresse avec laquelle vous vous êtes inscrit et choisissez **Send reset link** (envoyer le lien de réinitialisation).
3. Ouvrez le lien de l’e-mail (il ne fonctionne qu’une fois et expire au bout d’une heure), choisissez un nouveau mot de passe et saisissez votre code de connexion en deux étapes si celle-ci est activée.
4. Connectez-vous dans l’application avec le nouveau mot de passe.

Vos profils synchronisés sont conservés. Chaque ordinateur est déconnecté et demande le nouveau mot de passe. Détails : [Mot de passe et réinitialisation](/docs/account/security#réinitialiser-un-mot-de-passe-oublié).

## Se déconnecter

Choisissez **Sign out** (se déconnecter) en bas du menu. Vos profils restent sur cet ordinateur mais sont masqués jusqu’à votre prochaine connexion, et toute personne qui se connecte ici avec un autre compte ne peut pas les voir. Sur un ordinateur partagé, cochez **Also remove this account's profiles from this computer** (retirer aussi les profils de ce compte de cet ordinateur) ; voir [Se déconnecter d’un ordinateur](/docs/account/security#se-déconnecter-de-cet-ordinateur).

## Étape suivante

[Créez votre premier profil](/docs/getting-started/first-profile).
