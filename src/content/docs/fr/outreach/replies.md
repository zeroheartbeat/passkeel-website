---
title: 'Mener une campagne et répondre'
nav: 'Suivi et réponses'
slug: outreach/replies
description: 'Suivre une campagne Outreach en cours : ses chiffres, l’état de chaque prospect, la mise en pause et la reprise, les pauses automatiques, et la lecture, l’étiquetage et la réponse aux réponses dans Outreach.'
keywords: 'outreach campagne en cours contactés envoyés aujourd’hui réponses désinscrits rebonds clics visites état du prospect pause reprise pause automatique répondre étiquette intéressé rendez-vous pas maintenant mauvaise personne en attente de votre réponse notification running campaign contacted sent today replies unsubscribed bounces clicked lead status pause resume paused automatically reply answer label interested meeting booked not now wrong person waiting for your answer'
---

Ouvrez une campagne depuis **Outreach › Campaigns** (campagnes) pour la suivre.

![Une campagne en cours : les chiffres des prospects contactés, des envois du jour, des réponses, des désinscriptions et des rebonds, la ligne du rythme, et la liste des prospects avec leur état et leur prochain e-mail.](../../../../assets/shots/app/outreach-campaign.webp)

## Les chiffres

| Chiffre | Signification |
|---|---|
| **Contacted** (contactés) | Les prospects qui ont reçu un e-mail jusqu’ici, « of *n* leads » (sur *n* prospects) |
| **Sent today** (envoyés aujourd’hui) | Les e-mails envoyés aujourd’hui, avec « *n* more today » (encore *n* aujourd’hui) ou « Done for today » (terminé pour aujourd’hui) |
| **Replies** (réponses) | Les prospects qui ont répondu, avec leur part parmi les contactés |
| **Unsubscribed** (désinscrits) | Ajoutés à Do not contact |
| **Bounces** (rebonds) | Les adresses qui ont renvoyé un rebond ; la campagne « Pauses at 3% » (se met en pause à 3 %) |
| **Clicked** (clics) | Avec des [liens balisés](/docs/outreach/campaigns#tag-links) : les prospects qui ont visité votre site web depuis un lien, et les pages qu’ils ont vues |

La ligne sous les chiffres rappelle le rythme, par exemple « Mon to Fri, 9 to 17 in each lead’s time zone · up to 30 emails a day · stops when a lead replies » (du lundi au vendredi, de 9 h à 17 h dans le fuseau horaire de chaque prospect, jusqu’à 30 e-mails par jour, arrêt quand un prospect répond).

## Les prospects

La liste affiche chaque prospect avec **Country** (pays), **Status** (état) et **Next email** (prochain e-mail, à son heure, comme « Today 10:12 their time », aujourd’hui à 10 h 12, heure du prospect). Onglets : **All** (tous), **Replied** (ont répondu), **Needs attention** (à traiter) et **Waiting for your answer** (en attente de votre réponse).

| État | Signification |
|---|---|
| **Scheduled** (planifié) | Recevra l’e-mail à l’heure indiquée |
| **Sending** (envoi en cours) | L’e-mail part maintenant |
| **Waiting for reply** (en attente de réponse) | L’e-mail a été envoyé |
| **Replied, stopped** (a répondu, arrêté) | A répondu ; plus rien ne lui est envoyé |
| **Unsubscribed** (désinscrit) | A cliqué sur le lien de désinscription ou l’a demandé dans une réponse |
| **Bounced** (rebond) | L’adresse n’existe pas (ou la boîte mail est restée pleine) |
| **Paused for this lead** (en pause pour ce prospect) | Vous avez arrêté l’envoi pour ce prospect |
| **Not sent** (non envoyé) | L’envoi a été interrompu ; il n’est pas retenté de lui-même |

Cliquez sur un prospect pour voir l’e-mail qu’il a reçu (**First email sent**, premier e-mail envoyé) et, s’il a répondu, sa réponse.

## Pause, reprise et pauses automatiques

**Pause** arrête l’envoi : « Nothing more is sent until you resume it. » (plus rien n’est envoyé tant que vous ne reprenez pas). **Resume** (reprendre) continue là où l’envoi s’était arrêté.

Une campagne se met aussi d’elle-même en pause, affiche **Paused automatically** (mise en pause automatiquement) avec la raison, et vous prévient dans le [centre de notifications](/docs/account/notifications) :

- plus de 3 % des e-mails ont renvoyé un rebond (« Check the lead list for old or mistyped addresses, then resume », vérifiez que la liste ne contient pas d’adresses anciennes ou mal saisies, puis reprenez),
- plus de 5 % des personnes se sont désinscrites,
- le fournisseur de messagerie a refusé un envoi comme contraire à sa politique, ou a demandé à plusieurs reprises de retenter plus tard,
- le compte expéditeur ne parvient pas à se connecter (« Fix it in Mails, then resume », corrigez-le dans Mails, puis reprenez),
- la vérification SPF, DKIM ou DMARC du domaine a commencé à échouer.

Reprendre après des rebonds ou des refus divise par deux la limite quotidienne du compte pendant une semaine, « to win back the mail providers’ trust » (pour regagner la confiance des fournisseurs de messagerie).

Une campagne terminée indique « Every lead in this campaign has been emailed. » (tous les prospects de cette campagne ont reçu l’e-mail). Une campagne qui a envoyé des e-mails ne peut pas être supprimée : elle est conservée pour vos archives (qui a reçu un e-mail, quand, et qui a répondu ou s’est désinscrit).

## Réponses

Chaque réponse revient dans la boîte mail de l’expéditeur, dans Mails, et Outreach l’affiche aussi, sous **Replies** dans la campagne et dans la liste **Replies** (un compteur sur **Outreach**, dans le menu de gauche, indique combien sont nouvelles). Filtrez par **New** (nouvelles), **Waiting for your answer** ou **All**.

![Une réponse à une campagne ouverte en conversation : l’e-mail de la campagne, la réponse du prospect, un menu d’étiquettes et un champ pour écrire la réponse.](../../../../assets/shots/app/outreach-replies.webp)

Ouvrez une réponse pour voir la **Conversation with** (conversation avec) le prospect : l’e-mail de votre campagne et sa réponse. Ensuite :

- Écrivez **Your answer** (votre réponse) et choisissez **Send answer** (envoyer la réponse). Elle est « Sent from the same account, in the same conversation, like a reply in Mails. » (envoyée depuis le même compte, dans la même conversation, comme une réponse dans Mails). **Include their message** (inclure son message) cite le prospect. Une réponse est un e-mail personnel, sans le pied de page d’Outreach.
- **Label** (étiqueter) la réponse : **Interested** (intéressé), **Not now** (pas maintenant) ou **Wrong person** (mauvaise personne). L’étiquette s’affiche aussi sur le prospect.
- **Open in Mails** (ouvrir dans Mails) ouvre la même conversation dans Mails.

Toute réponse arrête la campagne pour ce prospect. Une réponse qui demande à être retiré (« unsubscribe », « remove me ») ajoute l’adresse à Do not contact.
