---
title: 'Créer une campagne'
nav: 'Créer une campagne'
slug: outreach/campaigns
description: 'Créer une campagne Outreach en trois étapes : Who (les prospects), Email (une seule carte de rédaction avec From, To, Subject, la barre d’outils, le rendu pour un prospect, votre signature, le pied de page et la liste de contrôle Before you start) et Start (Ready to start, Start now ou Schedule, la frise, la confirmation).'
keywords: 'outreach nouvelle campagne destinataires e-mail démarrer rédaction expéditeur destinataire objet barre d’outils gras italique lien liste insérer un champ modèles e-mail de départ signature pied de page liste de contrôle envoyer un test planifier démarrer maintenant frise confirmation baliser les liens valeur de remplacement envoi groupé new campaign who email start compose from to subject toolbar insert field templates starter write signature footer before you start checklist send me a test ready to start change schedule start now timeline start campaign tag links fallback broadcast'
---

**Outreach › Campaigns › New campaign** (nouvelle campagne) ouvre la nouvelle campagne. Les étapes s’affichent en haut : **Who** (destinataires), **Email**, **Start** (démarrage). La campagne est enregistrée comme brouillon au fur et à mesure (« Draft saved just now », brouillon enregistré à l’instant) ; **Continue** (continuer) sur un brouillon de la liste la reprend.

## Who <span id="who"></span>

Nommez la campagne sous **Campaign name** (nom de la campagne ; par exemple « Agencies in the UK, US and Ireland »), puis choisissez **Who to email** (à qui écrire) : « Leads that match every rule below. Leads that join later aren’t added by themselves. » (les prospects qui remplissent toutes les règles ci-dessous ; ceux qui arrivent plus tard ne sont pas ajoutés d’eux-mêmes).

- **Add rule** (ajouter une règle) : un **Field** (champ : Country, Company, Role, City, Industry, Tag, Type, Source, Found via, Added, Last active ou Engagement), une **Condition** (is, is not, is one of, contains, after, before, within the last ; est, n’est pas, fait partie de, contient, après, avant, au cours des derniers) et une **Value** (valeur).
- **Add people by address** (ajouter des personnes par adresse) : tapez ou collez des adresses, séparées par des virgules, des espaces ou des retours à la ligne ; « Name &lt;name@example.com&gt; » fonctionne aussi. Les nouvelles adresses deviennent des prospects.
- **Send order** (ordre d’envoi) : **Newest leads first** (les prospects les plus récents d’abord), ou par entreprise, pays ou ville.

La carte **Leads** à côté compte les personnes qui correspondent, par exemple « 214 of 1,280 leads match · 38 left out » (214 prospects sur 1 280 correspondent, 38 écartés), et **Left out automatically** (écartés automatiquement) indique pourquoi, avec **Show who** (montrer qui). Voir [Qui est écarté automatiquement](/docs/outreach/leads#who-is-left-out-automatically).

Choisissez **Next: Email** (suivant : Email).

## Email

L’étape **Email** tient sur une seule carte de rédaction, comme un nouveau message dans une messagerie. Ce que vous écrivez est ce que reçoit chaque prospect, complété avec ses propres informations.

![L’étape Email d’une nouvelle campagne : une carte de rédaction avec les lignes From, To et Subject, une barre d’outils, le message avec une partie à compléter mise en évidence, la signature et le pied de page verrouillé, et à côté la liste de contrôle Before you start.](../../../../assets/shots/app/outreach-new-email.webp)

### From, To et Subject

- **From** (de) : l’expéditeur. Cliquez dessus pour choisir parmi vos comptes de messagerie ; tapez pour filtrer la liste. Voir [Expéditeurs et vérification](/docs/outreach/senders). Une adresse pas encore vérifiée demande son code quand vous la choisissez.
- **To** (à) : les destinataires, par exemple « 214 leads · Country is one of UK, US, IE ». **Change** (modifier) revient à **Who**.
- **Subject** (objet) : la ligne d’objet. Les champs fonctionnent ici aussi, par exemple « A quick idea for {{company}} ».

### La barre d’outils

| Bouton | Rôle |
|---|---|
| **B** (Bold, gras, <kbd>Ctrl</kbd>+<kbd>B</kbd>), *I* (Italic, italique, <kbd>Ctrl</kbd>+<kbd>I</kbd>) | Met en forme les mots sélectionnés. |
| **Link** (lien, <kbd>Ctrl</kbd>+<kbd>K</kbd>) | **Add a link** (ajouter un lien) : les **Words shown** (mots affichés) et le **Link** (il doit commencer par https://). Un lien dans le message s’affiche sous forme de pastille, comme « example.com · change link », pour le modifier ou le retirer. |
| **List** (liste) | Commence ou termine une liste à puces. |
| **Insert field** (insérer un champ) | Ajoute une information du prospect à l’emplacement du curseur : First name, Last name, Company, Role, City, Domain, ainsi que vos propres My name, My title, My company et My website. Survolez un champ pour voir un exemple tiré de vos prospects et ce que reçoivent les prospects qui n’en ont pas. |
| **Templates** (modèles) | **Use the starter email** (utiliser l’e-mail de départ) remplace l’objet et le message par un e-mail d’exemple, avec ses parties à compléter mises en évidence. « Saved templates come later. » (les modèles enregistrés arriveront plus tard) |

Une nouvelle campagne au message vide propose **Start from the example** (partir de l’exemple), le même e-mail de départ.

### Les parties à compléter

L’e-mail de départ contient des parties [entre crochets], comme « [what you offer, in one sentence] » (ce que vous proposez, en une phrase). Elles restent mises en évidence dans le message tant que vous ne les avez pas remplacées par vos propres mots, et **Before you start** indique « Fill in the 2 highlighted parts. » (complétez les 2 parties mises en évidence). Il en va de même pour le lien d’exemple (example.com) : « Change the example link to your own page. » (remplacez le lien d’exemple par votre propre page).

### Rédaction et rendu pour un prospect

Les deux boutons à droite de la barre d’outils font passer la carte de **Write** (rédiger) au rendu pour un prospect, le bouton **Preview as** de l’application, qui montre l’e-mail exactement tel qu’un prospect le reçoit, avec ses informations complétées ; choisissez le prospect dans la liste à côté. **Back to editing** (revenir à la rédaction) revient à **Write**. **Show the plain-text version** (afficher la version texte brut) montre la copie sans mise en forme que contient aussi chaque e-mail, pour les messageries qui n’affichent que du texte.

![La même campagne affichée telle qu’un prospect la reçoit : l’e-mail avec son prénom et son entreprise complétés, la signature et le pied de page.](../../../../assets/shots/app/outreach-new-email-as-lead.webp)

### Signature

Votre signature se trouve sous le message : votre nom, puis votre fonction et votre entreprise, puis votre site web. Votre nom vient du compte d’envoi, l’entreprise et le site web de **Settings › Outreach** (réglages › Outreach). **Edit signature** (modifier la signature) définit **Your title** (votre fonction ; facultative, omise si vide), ou **Leave the signature out** (laisser la signature de côté) pour cet e-mail (**Add the signature**, ajouter la signature, la remet).

### Le pied de page

Le pied de page, en bas de la carte, est **Added to every email** (ajouté à chaque e-mail) et ne peut pas être retiré : le nom et l’adresse postale de votre entreprise, puis « Privacy and link analytics · Unsubscribe » (et « Sent with PassKeel » avec Pro). S’il manque les informations de votre entreprise, le pied de page indique « Your company details are missing from the footer. » (les informations de votre entreprise manquent dans le pied de page) avec **Add them** (les ajouter).

### Before you start

La carte **Before you start** (avant de commencer), à côté de l’e-mail, le vérifie pendant que vous écrivez, avec « *n* to fix » (*n* à corriger) en haut, ou **All good** (tout est bon). Les éléments en rouge bloquent la campagne ; les autres sont des conseils. Par exemple :

- **Unsubscribe link, header and privacy line** (lien et en-tête de désinscription, mention de confidentialité) ; **Simple text, no tracking images** (texte simple, sans images de suivi) ; **Subject is clear about what you offer** (l’objet dit clairement ce que vous proposez) ; cochés quand tout va bien.
- « A first email can’t start with “Re:” or “Fwd:”; it would mislead. » (un premier e-mail ne peut pas commencer par « Re: » ou « Fwd: », ce serait trompeur)
- « The subject is in capitals; it reads as shouting and as spam. » (l’objet est en majuscules : il se lit comme un cri et comme du spam)
- « Words that spam filters dislike: … » (des mots que les filtres antispam n’aiment pas), « Links through URL shorteners look like spam; use the full address. » (les liens raccourcis ressemblent à du spam ; utilisez l’adresse complète)
- « Replace the [bracketed] placeholders with your own words. » (remplacez les parties entre crochets par vos propres mots) et « Replace the example link (example.com) with your own. » (remplacez le lien d’exemple par le vôtre)
- « 3 leads have no company: they get “your team”. » (3 prospects n’ont pas d’entreprise : ils reçoivent « your team ») avec **Show them** (les afficher).
- « The subject has 72 characters; past 60 it’s often cut off in the inbox. » (l’objet compte 72 caractères ; au-delà de 60, il est souvent coupé dans la boîte de réception), « 3 links. Cold emails with one link, or none, reach the inbox more often. » (3 liens ; les e-mails de prospection avec un seul lien, ou aucun, arrivent plus souvent en boîte de réception)

**Show me** (montrez-moi) va à la partie du message que concerne une vérification.

En dessous :

- **Who gets it** (qui le reçoit) : combien de personnes recevront l’e-mail, et ce que reçoivent les prospects sans valeur, par exemple « Leads without a first name get “Hi there”. » (les prospects sans prénom reçoivent « Hi there »). **Change what they get** (modifier ce qu’ils reçoivent) définit les mots utilisés à la place d’un prénom, d’une entreprise, d’un poste ou d’une ville manquants. Un prospect auquel il manque une valeur sans remplacement ne reçoit pas l’e-mail.
- **See which pages leads visit** (voir quelles pages visitent les prospects) : l’interrupteur [Tag links](#tag-links).
- **Send me a test** (m’envoyer un test) : vous envoie l’e-mail, complété tel qu’un prospect le reçoit, pour que vous le voyiez dans une vraie boîte de réception.

En bas, **Next: Start** (suivant : Start) continue. Tant que quelque chose doit être corrigé, ce bouton est indisponible, et **Fix *n* things to continue** (corrigez *n* points pour continuer), à côté, vous mène au premier.

### Tag links <span id="tag-links"></span>

**Tag links** (baliser les liens) « Adds a short ref to each web link in the message, so you see who came to your website and which pages they looked at. Off: links go out exactly as written. » (ajoute une courte référence à chaque lien web du message, pour voir qui est venu sur votre site et quelles pages ont été consultées ; désactivé, les liens partent exactement tels qu’ils sont écrits). Cela demande un réglage unique sur votre site web (**Set it up**, le configurer) : collez le **Website snippet** (extrait de code pour le site) dans les pages de votre site. Il ne note que les visites venues d’un lien balisé ; il stocke une courte référence dans le navigateur du visiteur (session storage), si bien que les règles de votre site en matière de cookies peuvent exiger le consentement du visiteur. Si vous utilisez votre propre politique de confidentialité, elle doit couvrir l’analyse des liens.

Il n’y a ni suivi des ouvertures ni accusé de lecture, avec ou sans liens balisés.

## Start

L’étape **Start** résume la campagne et montre quand partent les premiers e-mails.

![L’étape Start : Ready to start avec les lignes Who, From, Email, Link tracking et Pace et leurs liens Change, la carte When sur Schedule avec une frise des premiers e-mails à l’heure de chaque prospect, la confirmation, et How it looks à côté.](../../../../assets/shots/app/outreach-new-start.webp)

### Ready to start

| Ligne | Affiche | Lien |
|---|---|---|
| **Who** | Combien de prospects recevront l’e-mail et les règles, par exemple « 214 leads · Country is one of UK, US, IE », et ce que reçoivent les prospects sans prénom | **Change** (retour à **Who**) |
| **From** | Le nom et l’adresse de l’expéditeur, avec **Verified** | **Change** (vers **From** à l’étape **Email**) |
| **Email** | L’objet et les premières lignes, et « *n* to fix » en rouge si une vérification échoue | **Edit** (modifier) |
| **Link tracking** (suivi des liens) | « On · see which pages leads visit » (activé) ou « Off · links go out exactly as written » (désactivé) | **Change** |
| **Pace** (rythme) | Par exemple « Mon to Fri, 9:00 to 17:00 in each lead’s time zone » (du lundi au vendredi, de 9 h à 17 h dans le fuseau horaire de chaque prospect) et « Up to 30 emails a day · stops for a lead as soon as they reply » (jusqu’à 30 e-mails par jour, arrêt pour un prospect dès qu’il répond) | **Change** ouvre les réglages du rythme |

**Change** sur **Pace** ouvre :

- **Daily limit** (limite quotidienne) : les e-mails par jour (« Up to 50 emails a day. Fewer is kinder to your domain. », jusqu’à 50 par jour ; moins, c’est mieux pour votre domaine). Toutes les campagnes de l’espace de travail envoient ensemble jusqu’à 200 e-mails par jour.
- **When** (quand) : les jours et les heures de travail (**From**, **To**), « in each lead’s time zone, worked out from their city or country (or the sender’s, if unknown) » (dans le fuseau horaire de chaque prospect, déduit de sa ville ou de son pays, ou celui de l’expéditeur s’il est inconnu). Les jours et les heures restent dans la plage d’envoi de l’espace de travail définie dans **Settings › Outreach**.
- « Emails go a few minutes apart at random, 2 to 7 minutes. » (les e-mails partent à quelques minutes d’intervalle, de 2 à 7 minutes au hasard) et une estimation, comme « First emails finish in about 3 working days. » (les premiers e-mails seront envoyés en 3 jours ouvrés environ).

### When

Choisissez **Start now** (démarrer maintenant) ou **Schedule…** (planifier). Avec **Schedule…**, choisissez la date et l’heure sous **Start on** (démarrer le ; dans votre propre fuseau horaire, indiqué sous le champ) ; PassKeel indique alors quand part le premier e-mail à l’heure du prospect, par exemple « First email: Mon 9:00 Daniel’s time » (premier e-mail : lundi 9 h, heure de Daniel).

La frise en dessous montre quand partent les e-mails, calculé d’après le rythme et le fuseau horaire de chaque prospect : « First email to » (premier e-mail à) le premier prospect, à « Mon, 9:04 Daniel’s time », puis par exemple « 11 more today, a few minutes apart » (11 autres aujourd’hui, à quelques minutes d’intervalle), « the next ones on Tuesday » (les suivants mardi) et « Last 12 on Thursday, all 214 by 21 Dec » (les 12 derniers jeudi, les 214 d’ici le 21 décembre). Un prospect dans un autre fuseau horaire reçoit l’e-mail pendant ses propres heures de travail, pas les vôtres.

### Confirmer et démarrer

Cochez la confirmation : « These are business contacts I may lawfully email, and the sender’s name and company are real. » (il s’agit de contacts professionnels auxquels je peux légalement écrire, et le nom et l’entreprise de l’expéditeur sont réels). **What this means** (ce que cela signifie) l’explique : vous écrivez à des personnes dans leur rôle professionnel, à leur adresse professionnelle ; les règles du pays le permettent ; pas de listes de particuliers achetées ni d’adresses personnelles collectées automatiquement ; l’expéditeur, l’entreprise et l’adresse postale sont réels ; chaque e-mail contient un lien de désinscription et une mention de confidentialité. Votre confirmation est conservée avec la campagne.

Si le nom et l’adresse postale de votre entreprise ne sont pas encore renseignés, la carte les demande ici (**Your company** : **Company name**, **Postal address** ; votre entreprise : nom de l’entreprise, adresse postale), une seule fois.

En dessous : « Sends from **this computer** while PassKeel is open. If it’s closed, sending pauses and picks up later. You can pause any time. » (envoie depuis cet ordinateur tant que PassKeel est ouvert ; s’il est fermé, l’envoi se met en pause et reprend plus tard ; vous pouvez mettre en pause à tout moment). Activez **Start PassKeel when Windows starts** (démarrer PassKeel au démarrage de Windows) pour que l’envoi continue après un redémarrage.

**How it looks** (à quoi il ressemble), à droite, montre l’e-mail pour n’importe quel prospect (choisissez-en un, ou passez de l’un à l’autre avec les flèches), avec **See the full email** (voir l’e-mail complet) et **Send me a test**.

Choisissez ensuite **Start campaign** (démarrer la campagne), ou **Schedule campaign** (planifier la campagne) avec **Schedule…**. Une campagne planifiée affiche « Starts … » (démarre le …) à côté du bouton.

### Quand Start n’est pas disponible

**Start campaign** est indisponible tant que quelque chose doit être corrigé, et la raison s’affiche en rouge à côté, avec un lien vers la correction :

- « Fix 2 things in the email first » (corrigez d’abord 2 points dans l’e-mail) avec **Go to Email** (aller à l’e-mail),
- **Tick the confirmation to start** (cochez la confirmation pour démarrer),
- « To start, still needed: » (pour démarrer, il manque encore :) suivi de ce qui manque, comme un expéditeur confirmé, le nom de l’entreprise, l’adresse postale ou une heure de démarrage.

![La barre du bas de l’étape Start avec Schedule campaign indisponible et la raison en rouge : To start, still needed: start time, the tick that you may email them (il manque l’heure de début et la case à cocher).](../../../../assets/shots/app/outreach-start-blocked.webp)

## Après le démarrage

La campagne s’ouvre avec ses chiffres et ses prospects. Voir [Mener une campagne et répondre](/docs/outreach/replies).

## Modifier une campagne en cours

**Edit campaign** (modifier la campagne) ouvre les mêmes étapes avec **Save and go back** (enregistrer et revenir). « Changes affect only emails not sent yet. Changing who to email adds or removes leads not contacted yet. » (les modifications ne concernent que les e-mails pas encore envoyés ; changer les destinataires ajoute ou retire des prospects pas encore contactés). L’expéditeur ne peut plus changer une fois la campagne démarrée.

## Envois groupés

Un envoi groupé (broadcast) envoie un message à de nombreux prospects, comme des nouvelles pour vos clients. **Outreach › Broadcasts › New broadcast** (nouvel envoi groupé) comporte deux étapes, **Message** et **Send** (envoi). L’étape **Message** est la même carte de rédaction, avec **Choose recipients** (choisir les destinataires) sur la ligne **To** pour choisir les prospects par règles ou par étiquettes, ou ajouter des personnes par leur adresse. L’étape **Send** comprend **Ready to send** (prêt à envoyer), **Start now** ou **Schedule…**, et sa propre confirmation (« I may lawfully email these recipients, and the sender’s name and company are real. », je peux légalement écrire à ces destinataires, et le nom et l’entreprise de l’expéditeur sont réels), puis **Start broadcast** (démarrer l’envoi groupé) ou **Schedule broadcast** (planifier l’envoi groupé). Un envoi groupé part au rythme d’une campagne : pendant les heures de travail, dans la limite quotidienne, à quelques minutes d’intervalle. Chacun reçoit son propre e-mail.
