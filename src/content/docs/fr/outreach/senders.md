---
title: 'Expéditeurs et vérification'
nav: 'Expéditeurs'
slug: outreach/senders
description: 'Quels comptes de messagerie peuvent envoyer des campagnes Outreach, comment en choisir un dans la liste From et le confirmer par un code à 6 chiffres, et les conseils SPF, DKIM et DMARC qui améliorent la distribution.'
keywords: 'outreach expéditeur from propre domaine vérifier vérification code confirmer l’adresse boîte mail gratuite gmail outlook yahoo google spf dkim dmarc dns distribution conseils limite quotidienne outreach sender own domain verify verification code confirm this address is yours free mailbox delivery tips daily limit'
---

Un **expéditeur** est un compte de messagerie de [Mails](/docs/mails) sur votre propre domaine. Chaque e-mail de campagne part de ce compte, par son propre réseau, et les réponses arrivent dans sa boîte. Le nom et l’adresse de l’expéditeur figurent dans chaque e-mail.

## Ajouter un expéditeur

Ajoutez d’abord la boîte mail dans Mails ([Ajouter des comptes de messagerie](/docs/mails/accounts)), par exemple `alex@your-company.com`. Utilisez une boîte à laquelle on peut répondre et que vous lisez.

Les comptes suivants ne peuvent pas envoyer de campagnes, et la liste From indique pourquoi :

| Compte | Pourquoi |
|---|---|
| Les boîtes mail gratuites comme Gmail, Outlook.com ou Yahoo | « It protects your accounts and the people you write to. Use a mailbox on your own domain. » (cela protège vos comptes et les personnes à qui vous écrivez ; utilisez une boîte mail sur votre propre domaine) |
| Les comptes connectés avec Google | Ils pourront envoyer dès que Google aura approuvé PassKeel. D’ici là, ajoutez le compte avec un mot de passe d’application pour l’utiliser dès maintenant. |
| Un compte de messagerie partagé avec vous que cet ordinateur ne peut pas ouvrir | Demandez à la personne qui l’a partagé de vous permettre de l’ouvrir. |

## Choisir l’expéditeur

Dans une nouvelle campagne, l’expéditeur est la ligne **From** (de) de l’e-mail, à l’étape **Email**. Cliquez dessus pour ouvrir la liste de vos comptes de messagerie, et tapez un nom, une adresse ou un domaine pour la filtrer (« Type a name, address or domain »). Chaque compte affiche son état :

- **Verified** (vérifié) : prêt à envoyer.
- **Not verified yet** (pas encore vérifié) : choisissez-le et confirmez un code (voir plus bas).
- **Can’t send** (envoi impossible) : l’une des raisons ci-dessus.

Une nouvelle campagne commence avec l’adresse que vous avez confirmée le plus récemment. Une fois la campagne démarrée, son expéditeur ne peut plus changer.

![La liste From ouverte dans une nouvelle campagne, avec trois expéditeurs sur un domaine propre, l’un vérifié et l’autre pas encore vérifié, et un champ de recherche.](../../../../assets/shots/app/outreach-sender-dropdown.webp)

## Confirmer que l’adresse est à vous

La première fois que vous choisissez une adresse, PassKeel vous demande de la confirmer : **Confirm this address is yours** (confirmez que cette adresse est à vous).

1. Choisissez **Send code** (envoyer le code). PassKeel envoie un code à 6 chiffres depuis l’adresse à elle-même. Le code est valable 30 minutes.
2. PassKeel cherche lui-même le code dans la boîte mail (réception, indésirables et envoyés) : en général, vous n’avez rien à faire. « Found the code in … — verified » (code trouvé dans … : vérifié). Vous pouvez aussi le saisir sous **Code** et choisir **Confirm** (confirmer).
3. L’adresse affiche **Verified**.

Cette confirmation n’est demandée qu’une fois par adresse. Un code erroné réduit le nombre de tentatives restantes (« That code isn’t right. 2 tries left. », ce code n’est pas le bon, 2 tentatives restantes) ; après trop de tentatives, ou au bout de 30 minutes, choisissez **Send a new code** (envoyer un nouveau code).

## Conseils pour améliorer la distribution

Une fois l’expéditeur choisi, PassKeel vérifie une fois par jour les enregistrements **SPF**, **DKIM** et **DMARC** du domaine et affiche « *n* tips to improve delivery » (*n* conseils pour améliorer la distribution) quand l’un d’eux est **Weak** (faible), **Failing** (en échec) ou **Missing** (absent). Il est bon de les corriger, mais ce n’est pas obligatoire :

| Enregistrement | Rôle |
|---|---|
| **SPF** | Indique quels serveurs peuvent envoyer pour le domaine. Les pages d’aide de votre fournisseur de messagerie donnent l’enregistrement. |
| **DKIM** | Signe vos e-mails. Activez-le dans les réglages d’administration de votre fournisseur de messagerie. |
| **DMARC** | Indique aux fournisseurs de messagerie que faire des e-mails qui échouent à SPF et DKIM. Un enregistrement comme `v=DMARC1; p=none` est un bon début. |

Si les vérifications d’un domaine commencent à échouer pendant une campagne, celle-ci se met d’elle-même en pause : « Fix the DNS records, then resume. » (corrigez les enregistrements DNS, puis reprenez).

## Combien un expéditeur envoie

Chaque compte expéditeur envoie par défaut jusqu’à 30 e-mails par jour ; vous pouvez baisser ce nombre pour chaque campagne sous **Pace** (rythme), à l’étape **Start** (50 au plus). Un compte nouveau dans PassKeel commence à 10 par jour et augmente de 5 par semaine. Toutes les campagnes d’un espace de travail envoient ensemble jusqu’à 200 e-mails par jour. Les e-mails des campagnes comptent dans la limite d’envoi du compte dans Mails, et une campagne laisse toujours de la place pour vos e-mails ordinaires.
