---
title: 'Lire et écrire des e-mails'
nav: 'Lire et écrire'
slug: mails/reading-writing
description: 'Les trois volets de Mails, All inboxes et les conversations, la lecture sûre avec les images distantes et les traqueurs bloqués, l’écriture avec l’éditeur, les modèles, la réponse plus tard, l’annulation d’envoi, l’envoi programmé, les accusés de lecture, les dossiers, la recherche et les raccourcis clavier.'
keywords: 'toutes les boîtes de réception conversations fils répondre plus tard rappels modèles traqueurs sosies lire écrire rédiger répondre transférer pièce jointe brouillon dossier déplacer archiver supprimer marquer recherche images distantes pixel espion texte brut signature raccourcis source annuler envoi programmer envoyer plus tard boîte d’envoi accusé de lecture mail all inboxes unified inbox conversations threads reply later reminders templates trackers look-alike read write compose reply forward attachment draft folder move archive delete flag search remote images tracking pixel html plain text signature shortcuts eml source undo send later schedule outbox read receipt gmail outlook keys'
---

**Mails** comporte trois volets : vos comptes de messagerie et leurs dossiers à gauche, les messages au milieu et le message ouvert à droite. Un nombre à côté de **Mails** dans le menu de gauche indique vos e-mails non lus.

## Toutes les boîtes de réception

Quand vous avez deux comptes de messagerie ou plus, **All inboxes** (toutes les boîtes de réception) apparaît au-dessus d’eux, dans le volet de gauche. Cette liste réunit la boîte de réception de chaque compte, les plus récents en premier. Chaque message affiche la couleur et le nom de son compte.

Choisissez un message pour l’ouvrir dans son propre compte. Les réponses et les autres actions utilisent alors ce compte. Un compte de messagerie verrouillé par votre PIN n’entre dans la liste qu’une fois le PIN saisi.

## E-mails non lus

Le nombre de messages non lus s’affiche en rouge sur chaque dossier, alias et vue. **Unread** (non lus), dans le volet de gauche, réunit dans une seule liste tous les messages non lus de tous vos comptes, newsletters comprises. Les nouveaux e-mails s’affichent aussi par un petit point rouge sur l’icône PassKeel de la barre des tâches ; désactivez-le dans **Settings › Notifications › Taskbar badge** (réglages › notifications › badge de la barre des tâches). **More** (plus), dans le volet de gauche, garde le reste à un clic : **Account health** (état du compte), **Contacts**, **Newsletters**, **Files** (fichiers) et **Trackers** (traqueurs).

## Conversations

**Group conversations** (regrouper les conversations, dans le menu **Sort and view** de la liste, trier et afficher) affiche un message et ses réponses comme une seule conversation, avec le nombre de messages qu’elle contient. Désactivez-le pour voir un message par ligne.

## Lire en sécurité

- **Les images distantes sont bloquées** jusqu’à ce que vous choisissiez **Show images** (afficher les images) ou que vous les autorisiez pour un expéditeur. Ce sont souvent des traqueurs qui indiquent à l’expéditeur quand et où vous avez ouvert l’e-mail. Quand vous les affichez, PassKeel les charge par le proxy du compte.
- Les e-mails s’affichent **sans les scripts, les formulaires ni les autres contenus actifs**, dans un cadre qui ne peut pas exécuter de code.
- Les liens s’ouvrent dans votre navigateur par défaut, jamais dans PassKeel.
- **Traqueurs :** PassKeel recherche les images de suivi et les liens traqués dans chaque message et indique ce qu’il a trouvé. Tant que les images sont bloquées, ils n’apprennent rien ; quand les images sont affichées, les images de suivi connues sont tout de même remplacées par une image vide. **Trackers** (sous **More**, dans le volet de gauche) indique pour chaque compte quelle part de vos e-mails en contient et qui se trouve derrière.
- **Expéditeurs sosies :** quand le domaine d’un expéditeur ressemble à un domaine connu sans l’être, ou que le nom de l’expéditeur mentionne une autre entreprise, le message le signale.
- Les **Attachments** (pièces jointes) sont listées sous le message ; choisissez-en une pour l’enregistrer. **Save as .eml** (enregistrer en .eml) et **View source** (afficher la source) se trouvent dans le menu **⋯** du message.

## Écrire

Choisissez **New message** (nouveau message), ou **Reply** (répondre), **Reply all** (répondre à tous) ou **Forward** (transférer) sur un message ouvert.

- **To** (à), **Cc** et **Bcc** (Cci) proposent les adresses auxquelles vous avez déjà écrit.
- L’éditeur propose le gras, l’italique, le souligné, le barré, les listes, les liens et les citations. **Plain text** (texte brut) envoie sans mise en forme.
- **Attach** (joindre) : des fichiers jusqu’à 25 Mo au total.
- **High importance** (importance haute) et **Ask for a read receipt** (demander un accusé de lecture) se trouvent sous le texte.
- Votre **signature** (réglages du compte, onglet **Writing**, rédaction) est ajoutée pour vous.
- **Save draft** (enregistrer le brouillon) garde le message dans le dossier Drafts (brouillons) du compte, sur le serveur. Ouvrez-le là pour continuer.
- **Templates** (modèles) : enregistrez un message comme modèle et réutilisez-le. Écrivez `{name}` là où doit figurer le nom du destinataire. Les modèles se synchronisent avec le compte de messagerie dans lequel vous les enregistrez.
- Si vous répondez depuis un autre compte que celui auquel le message est arrivé, PassKeel vous le demande d’abord.

Les e-mails envoyés sont enregistrés dans le dossier Sent (envoyés) du compte. Gmail et quelques autres fournisseurs le font eux-mêmes ; PassKeel le sait et ne les enregistre pas deux fois.

## Annuler l’envoi

Après avoir choisi **Send** (envoyer), un avis **Sending…** (envoi en cours…) avec **Undo** (annuler) s’affiche pendant quelques secondes. Choisissez **Undo** et le message revient dans la fenêtre de rédaction : vous pouvez alors le modifier ou l’abandonner.

Le délai est de 5 secondes, sauf si vous le changez. Réglez-le pour chaque compte dans l’onglet **Writing** des réglages du compte, sous **Undo send** (annuler l’envoi) : **Off** (désactivé), ou 5, 10, 20 ou 30 secondes. Avec **Off**, les e-mails partent tout de suite.

## Envoyer plus tard

Le menu à côté de **Send** envoie le message plus tard :

- **Tomorrow morning (8:00)** (demain matin, 8 h)
- **Tomorrow afternoon (13:00)** (demain après-midi, 13 h)
- **Monday morning (8:00)** (lundi matin, 8 h)
- **Pick a date and time…** (choisir une date et une heure…), jusqu’à un an à l’avance

Le message attend dans la boîte d’envoi du compte, sur cet ordinateur. PassKeel l’envoie à l’heure prévue s’il est ouvert. Si PassKeel était fermé à ce moment-là, le message part la prochaine fois que PassKeel s’ouvre.

Si l’envoi est interrompu en cours de route (par exemple, l’ordinateur s’éteint), le message est marqué comme échoué et vous voyez **A message couldn't be sent** (un message n’a pas pu être envoyé). PassKeel ne relance pas l’envoi tout seul : le message n’est donc jamais envoyé deux fois.

## Répondre plus tard

**Reply later** (répondre plus tard) sur un message le place dans votre liste **Reminders** (rappels) : **In 2 hours** (dans 2 heures), **This evening** (ce soir, avant 17 h), **Tomorrow morning (8:00)** (demain matin, 8 h), **Monday morning (8:00)** (lundi matin, 8 h) ou **In a week** (dans une semaine). À l’échéance, il apparaît sous **Reminders** avec **Due now** (à traiter maintenant).

Quand vous écrivez un message, **Remind me if nobody answers** (me rappeler si personne ne répond, au bout d’un nombre de jours) vous prévient lorsqu’aucune réponse n’est arrivée : **No answer yet from …** (pas encore de réponse de …).

Les rappels sont conservés sur cet ordinateur et nécessitent que PassKeel soit ouvert.

## Accusés de lecture <span id="read-receipts"></span>

Certains expéditeurs demandent un accusé de lecture. Quand vous ouvrez un tel message, PassKeel demande : **… asks for a read receipt.** (… demande un accusé de lecture). Choisissez **Send receipt** (envoyer l’accusé) ou **Don't send** (ne pas envoyer). PassKeel ne pose la question qu’une fois par message.

L’accusé indique seulement à l’expéditeur que le message a été affiché sur votre écran. Aucun accusé n’est jamais envoyé pour les messages que vous avez envoyés vous-même.

Pour changer ce comportement, ouvrez les réglages du compte, onglet **Sync and privacy** (synchronisation et confidentialité), **Read receipts** (accusés de lecture) :

| Choix | Effet |
|---|---|
| **Ask me (recommended)** (me demander, recommandé) | PassKeel pose la question à chaque fois, comme ci-dessus. |
| **Never send** (ne jamais envoyer) | Aucun accusé, et aucune question. |
| **Always send** (toujours envoyer) | Un accusé est envoyé sans demander. |

## Organiser

- **Flag** (marquer d’un drapeau), **Mark as unread** (marquer comme non lu), **Move to** (déplacer vers) un dossier (ou faire glisser les messages dessus), **Archive** (archiver) et **Delete** (supprimer). Supprimer déplace vers la corbeille (Trash) ; dans la corbeille, la suppression est définitive.
- Sélectionnez plusieurs messages avec <kbd>Ctrl</kbd> ou <kbd>Shift</kbd> pour agir sur eux ensemble.
- Créez, renommez et supprimez vos propres dossiers depuis la liste des dossiers. Inbox, Sent, Drafts, Trash et les autres dossiers standard ne peuvent pas être renommés ni supprimés.
- **Search** (rechercher), en haut de la liste, trouve les e-mails par expéditeur, objet et texte dans la copie hors ligne du dossier.

Pour les règles, les expéditeurs bloqués, la réponse automatique et les contacts, voir [Règles, réponse automatique et contacts](/docs/mails/rules-contacts). Pour les codes de connexion, le filtrage des nouveaux expéditeurs, les e-mails épinglés et mis de côté, les newsletters et les fichiers, voir [Codes de connexion, filtrage et concentration](/docs/mails/focus).

## Raccourcis clavier <span id="keyboard-shortcuts"></span>

<kbd>Ctrl</kbd>+<kbd>6</kbd> ouvre Mails. Dans Mails, vous pouvez utiliser les touches de PassKeel, ou celles que vous connaissez de Gmail ou d’Outlook. Choisissez-les dans **Settings › General › Keyboard shortcuts in Mails** (réglages › général › raccourcis clavier dans Mails) : **PassKeel**, **Like Gmail** (comme Gmail) ou **Like Outlook** (comme Outlook). Ce choix vaut pour cet ordinateur.

Dans chaque jeu, <kbd>↓</kbd> / <kbd>↑</kbd> passent au message suivant / précédent, <kbd>Delete</kbd> supprime (déplace vers la corbeille) et <kbd>Shift</kbd>+<kbd>Delete</kbd> supprime définitivement.

| Action | PassKeel | Comme Gmail | Comme Outlook |
|---|---|---|---|
| Message suivant / précédent | <kbd>J</kbd> / <kbd>K</kbd> | <kbd>J</kbd> / <kbd>K</kbd> | <kbd>↓</kbd> / <kbd>↑</kbd> |
| Répondre | <kbd>R</kbd> | <kbd>R</kbd> | <kbd>Ctrl</kbd>+<kbd>R</kbd> |
| Répondre à tous | <kbd>A</kbd> | <kbd>A</kbd> | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> |
| Transférer | <kbd>F</kbd> | <kbd>F</kbd> | <kbd>Ctrl</kbd>+<kbd>F</kbd> |
| Nouveau message | <kbd>N</kbd> ou <kbd>C</kbd> | <kbd>C</kbd> | <kbd>Ctrl</kbd>+<kbd>N</kbd> |
| Archiver | <kbd>E</kbd> | <kbd>E</kbd> | <kbd>Backspace</kbd> |
| Marquer d’un drapeau | <kbd>S</kbd> | <kbd>S</kbd> | <kbd>Insert</kbd> |
| Marquer comme lu | – | <kbd>Shift</kbd>+<kbd>I</kbd> | <kbd>Ctrl</kbd>+<kbd>Q</kbd> |
| Marquer comme non lu | <kbd>U</kbd> | <kbd>Shift</kbd>+<kbd>U</kbd> | <kbd>Ctrl</kbd>+<kbd>U</kbd> |
| Rechercher | <kbd>/</kbd> | <kbd>/</kbd> | <kbd>Ctrl</kbd>+<kbd>E</kbd> |
| Supprimer (vers la corbeille) | <kbd>Delete</kbd> | <kbd>Delete</kbd> ou <kbd>#</kbd> | <kbd>Delete</kbd> |
| Supprimer définitivement | <kbd>Shift</kbd>+<kbd>Delete</kbd> | <kbd>Shift</kbd>+<kbd>Delete</kbd> | <kbd>Shift</kbd>+<kbd>Delete</kbd> |
| Terminé / Épingler / Mettre de côté / Sourdine | <kbd>E</kbd> / <kbd>P</kbd> / <kbd>H</kbd> / <kbd>M</kbd> | <kbd>E</kbd> / <kbd>P</kbd> / <kbd>H</kbd> / <kbd>M</kbd> | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> / <kbd>H</kbd> / <kbd>M</kbd> pour Épingler / Mettre de côté / Sourdine |

## Scripts

L’[API locale](/docs/local-api) offre les mêmes fonctions de messagerie sous `/v1/mail/…`, par exemple pour lire un code de connexion qui arrive par e-mail. Elle utilise les mêmes clés d’API et les mêmes autorisations que le reste de l’API.
