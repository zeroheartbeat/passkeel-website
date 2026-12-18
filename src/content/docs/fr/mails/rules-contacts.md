---
title: 'Règles, réponse automatique et contacts'
nav: 'Règles et contacts'
slug: mails/rules-contacts
description: 'Triez automatiquement les nouveaux e-mails avec des règles, créées depuis un clic droit sur un message comme dans Outlook ou dans l’éditeur de règles, dans PassKeel ou sur le serveur de messagerie ; envoyez les expéditeurs indésirables dans Junk, répondez automatiquement pendant votre absence et gardez des contacts pour chaque compte de messagerie.'
keywords: 'clic droit créer une règle toujours déplacer envoyé à l’adresse afficher dans la vue règles filtre trier déplacer drapeau transférer supprimer expéditeurs bloqués bloquer indésirables spam contacts carnet d’adresses réponse automatique message d’absence vacances règles sur le serveur right-click create rule always move outlook sent to address show in view mail rules filter sort move flag forward delete blocked senders block junk spam contacts address book all inboxes unified inbox automatic reply out of office vacation away sieve managesieve server rules'
---

## Règles <span id="rules"></span>

Les règles trient les nouveaux e-mails pour vous.

### Depuis un message (clic droit)

Faites un clic droit sur un message de la liste (ou appuyez sur <kbd>Shift</kbd>+<kbd>F10</kbd> dessus) et choisissez **Rules ›** (règles), comme dans Outlook. Le menu **⋯** du message ouvert propose aussi **Rules ›**.

- **Always move messages from *sender*** (toujours déplacer les messages de *expéditeur*) demande un dossier et enregistre la règle aussitôt.
- **Create rule…** (créer une règle) ouvre une courte boîte de dialogue remplie d’après le message : **From** (de) l’expéditeur, **Sent to** (envoyé à) votre adresse, **Subject contains** (l’objet contient) l’objet (sans Re: ni Fwd:). Cochez les conditions voulues, puis une action : **Move to folder** (déplacer vers un dossier), **Mark as read** (marquer comme lu), **Flag** (marquer d’un drapeau), **Delete** (supprimer) ou **Forward to** (transférer à). **OK** ajoute la règle après les autres règles du compte ; **Advanced options…** (options avancées) l’ouvre dans l’éditeur de règles complet.
- **Manage rules** (gérer les règles) ouvre l’onglet **Rules** du compte.

Les personnes avec qui un compte de messagerie est partagé ne peuvent créer des règles que si elles peuvent modifier le compte.

### Dans l’éditeur de règles

Ouvrez les réglages du compte, onglet **Rules** (règles), puis choisissez **Add rule** (ajouter une règle).

Les règles s’appliquent aux nouveaux e-mails de la boîte de réception, de haut en bas. Si des e-mails sont arrivés pendant que PassKeel était fermé, les règles s’y appliquent à la prochaine synchronisation après le démarrage de PassKeel.

Les règles ne s’appliquent pas aux e-mails déjà présents dans la boîte de réception quand vous ajoutez le compte.

Chaque règle comporte :

- un **nom**, et un interrupteur pour activer ou désactiver la règle ;
- **If** (si) : choisissez **all of these are true** (toutes ces conditions sont remplies) ou **any of these is true** (l’une d’elles est remplie), puis ajoutez les conditions ;
- **Then** (alors) : les actions à effectuer ;
- **Don't run the rules below when this one matches** (ne pas exécuter les règles suivantes quand celle-ci s’applique) : cochez cette case pour vous arrêter à cette règle.

Les flèches déplacent une règle vers le haut ou vers le bas, la corbeille la supprime. **Add condition** (ajouter une condition) et **Add action** (ajouter une action) ajoutent des lignes.

### Conditions

| What to check (quoi vérifier) | How (comment) |
|---|---|
| **From** (de) | **contains** (contient), **doesn't contain** (ne contient pas), **is** (est) ou **ends with** (se termine par) un texte |
| **To or Cc** (à ou Cc) | de même |
| **Sent to address** (envoyé à l’adresse) | de même ; compte aussi les copies cachées (Cci) et les e-mails arrivés par un groupe ou un alias |
| **Subject** (objet) | de même |
| **Message text** (texte du message) | de même |
| **Has an attachment** (contient une pièce jointe) | rien d’autre à remplir |
| **Size** (taille) | **is larger than** (est plus grand que) ou **is smaller than** (est plus petit que) une taille en Ko |

Par exemple, **From** **ends with** `@example.com` correspond à tous les e-mails de ce domaine.

### Actions

| Action | Effet |
|---|---|
| **Move to** (déplacer vers) | Déplace le message dans un dossier. |
| **Copy to** (copier vers) | Met une copie dans un dossier et laisse le message dans la boîte de réception. |
| **Flag** (marquer d’un drapeau) | Marque le message d’un drapeau. |
| **Mark as read** (marquer comme lu) | Marque le message comme lu. |
| **Delete** (supprimer) | Déplace le message vers la corbeille (Trash). Si le compte n’a pas de corbeille, le message est supprimé définitivement. |
| **Forward to** (transférer à) | Transfère le message à une adresse. |
| **Show in view** (afficher dans la vue) | Affiche le message dans l’une des [vues d’alias](/docs/mails/aliases) du compte. S’exécute uniquement dans PassKeel. |

Les règles font partie des réglages du compte : elles arrivent sur vos autres ordinateurs avec le compte, sauf si le compte est réglé sur **Only on this computer** (uniquement sur cet ordinateur).

### Règles sur le serveur de messagerie

Normalement, c’est PassKeel qui applique vos règles : elles ne fonctionnent donc que tant que PassKeel est ouvert. Activez **Run these rules on the mail server too** (appliquer aussi ces règles sur le serveur de messagerie) pour les placer aussi sur le serveur. Là où le serveur le permet (il prend en charge des filtres appelés Sieve, comme beaucoup d’hébergeurs), les règles fonctionnent alors même quand PassKeel est fermé.

- Les règles que le serveur ne peut pas appliquer, comme **Has an attachment** (contient une pièce jointe), restent dans PassKeel. L’onglet les liste : **Stay in PassKeel: …** (restent dans PassKeel : …)
- PassKeel n’applique pas une seconde fois les règles que le serveur applique : rien n’est déplacé ni transféré deux fois.
- L’onglet indique où les règles s’appliquent : **Runs on the mail server …, even while PassKeel is closed.** (s’applique sur le serveur de messagerie…, même quand PassKeel est fermé) ou **Runs in PassKeel while it's running.** (s’applique dans PassKeel tant qu’il est ouvert). **Check the server** (vérifier le serveur) interroge à nouveau le serveur.

Gmail et Outlook.com ne le proposent pas. Les règles s’y appliquent dans PassKeel.

## Expéditeurs bloqués <span id="blocked-senders"></span>

Pour ne plus recevoir les e-mails de quelqu’un, ouvrez les réglages du compte, onglet **Sync and privacy** (synchronisation et confidentialité), **Blocked senders** (expéditeurs bloqués). Saisissez des adresses, ou des domaines entiers comme `@example.com`, un par ligne.

Leurs nouveaux e-mails vont dans le dossier **Junk** (indésirables ; dans **Trash**, la corbeille, si le serveur de messagerie n’a pas de dossier Junk). Le [filtrage des nouveaux expéditeurs](/docs/mails/focus#screener) peut aussi bloquer un nouvel expéditeur en un clic.

## Réponse automatique

Une réponse automatique répond aux nouveaux e-mails à votre place, par exemple pendant votre absence. Ouvrez les réglages du compte, onglet **Automatic reply** (réponse automatique) :

| Réglage | Effet |
|---|---|
| **Send an automatic reply** (envoyer une réponse automatique) | Active ou désactive la réponse. |
| **Subject** (objet) | Laissez-le vide pour utiliser « Re: » et l’objet de l’expéditeur. |
| **Message** | Le texte de la réponse. |
| **From** (du) et **Until** (au) | Des dates facultatives pendant lesquelles la réponse est envoyée. |
| **Reply to the same person again after** (répondre de nouveau à la même personne après) | 1, 2, 4, 7, 14 ou 30 jours (4 jours, sauf si vous changez). D’ici là, le même expéditeur ne reçoit pas de seconde réponse. |

La réponse n’est jamais envoyée aux listes de diffusion, aux e-mails de masse ou automatiques, aux adresses « no-reply », ni à vous-même.

### Où la réponse s’exécute

- Si le serveur de messagerie prend en charge les filtres (Sieve, que proposent beaucoup d’hébergeurs), PassKeel place la réponse sur le serveur. Elle fonctionne alors même quand PassKeel est fermé.
- Sinon, par exemple avec Gmail et Outlook.com, PassKeel envoie lui-même la réponse tant qu’il est ouvert.

L’onglet indique le cas : **Runs on the mail server …, even while PassKeel is closed.** ou **Runs in PassKeel while it's running.** **Check the server** (vérifier le serveur) interroge à nouveau le serveur.

Si vous utilisez déjà votre propre script de filtrage sur le serveur de messagerie, PassKeel ne le remplace jamais. La réponse et les règles s’exécutent alors dans PassKeel, et l’onglet le signale.

## Contacts

Chaque compte de messagerie a ses propres **Contacts**, sous ses dossiers, dans le volet de gauche.

- Les personnes à qui le compte écrit sont ajoutées pour vous. Pour chacune, vous voyez combien de fois vous lui avez écrit et quand pour la dernière fois.
- **Add contact** (ajouter un contact) ajoute quelqu’un à la main, avec un nom et une adresse e-mail.
- À côté de chaque contact : **Write** (écrire) commence un nouveau message pour lui, **Show mail from them** (afficher ses e-mails) liste ses e-mails, puis **Change name** (changer le nom) et **Remove contact** (supprimer le contact). Supprimer un contact garde ses e-mails.
- **Search contacts** (rechercher des contacts), en haut, trouve un contact.

Les contacts restent sur cet ordinateur. Ils sont gardés dans la copie chiffrée de vos e-mails pour ce compte et ne sont pas synchronisés avec vos autres ordinateurs.
