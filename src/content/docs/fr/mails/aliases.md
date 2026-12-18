---
title: 'Alias, vues et signatures'
nav: 'Alias et vues'
slug: mails/aliases
description: 'Affichez les e-mails envoyés à un alias comme sales@ ou support@ dans une vue à part, répondez depuis l’alias avec son propre nom et sa propre signature, triez les e-mails déjà présents dans la boîte mail et, si vous le souhaitez, déplacez-les dans des dossiers sur le serveur.'
keywords: 'alias vue vues adresse partagée envoyer en tant que adresse d’expédition identité signature par alias trier les e-mails existants groupe liste de distribution dossiers libellés déplacer annuler alias aliases view views sales support shared address send as from address identity signature per alias sort existing mail delivered-to group distribution list folders labels gmail move undo'
---

Beaucoup d’entreprises ont une boîte mail qui reçoit aussi les e-mails d’autres adresses : **sales@**, **support@**, **billing@**. Ce sont des alias (ou des groupes) qui distribuent dans la même boîte mail. Dans PassKeel, chaque alias peut avoir sa propre **vue** : les e-mails envoyés à support@ s’affichent sous **Support**, comme une boîte de réception à part, tout en restant dans la boîte de réception (Inbox) de la boîte mail sur le serveur. Rien ne change sur le serveur de messagerie.

Dans le volet de gauche, les vues se trouvent sous la boîte de réception (**Inbox**) du compte, chacune avec sa couleur et son nombre de non-lus. Le nombre du compte additionne sa boîte de réception et ses vues.

## Configurer les vues

Ouvrez les réglages du compte, onglet **Addresses and views** (adresses et vues). Il liste **the mailbox itself** (la boîte mail elle-même) et chaque alias, un par ligne :

| Colonne | Ce qu’elle fait |
|---|---|
| **Address** (adresse) | L’alias. Choisissez **Add an alias** (ajouter un alias) et saisissez son adresse complète. |
| **Shown as** (affiché comme) | Le nom et la couleur de la vue. **Don't show separately** (ne pas afficher à part) garde l’adresse uniquement comme adresse d’expédition pour les réponses. |
| **In main Inbox** (dans la boîte de réception principale) | **Only in the view** (seulement dans la vue, par défaut) ou **Also in Inbox** (aussi dans la boîte de réception). |
| **Signature** | La signature des e-mails envoyés depuis cette adresse. |
| **Alerts** (alertes) | **On** (activées), **Off** (désactivées) ou **Work hours** (heures de travail : de 9 h à 17 h, du lundi au vendredi, selon l’horloge de cet ordinateur). |

Choisissez une ligne pour changer le **nom** de la vue, sa **couleur** et le **Name on mail from this address** (nom sur les e-mails envoyés depuis cette adresse). **Remove this address** (retirer cette adresse) supprime la vue ; les e-mails envoyés à cette adresse restent dans la boîte mail.

**Suggestions :** quand une adresse de votre propre domaine qui n’est pas listée reçoit régulièrement des e-mails, PassKeel demande : *hello@… received 14 messages in the last 30 days. Show it separately?* (hello@… a reçu 14 messages au cours des 30 derniers jours. L’afficher à part ?) Choisissez **Add a view** (ajouter une vue) ou **Ignore** (ignorer).

Les vues font partie des réglages du compte : elles arrivent donc sur vos autres ordinateurs avec le compte.

## Comment les e-mails sont triés

Un message s’affiche dans une vue quand l’adresse de l’alias figure dans les en-têtes ajoutés par le serveur destinataire (*Delivered-To*, *X-Original-To*), dans **To** (à) ou **Cc**, ou dans la ligne *Received* la plus récente. Les copies cachées (Cci) et les e-mails passés par un groupe ou une liste de distribution sont donc aussi trouvés.

- Un message envoyé à deux alias s’affiche dans les deux vues. C’est un seul message : il est lu ou non lu dans les deux.
- Les listes de diffusion ne sont triées que d’après l’adresse à laquelle la liste a distribué le message.
- Les e-mails qui ne mentionnent aucun alias restent dans **Inbox**.
- Pour déplacer un message à la main, utilisez **Move to view** (déplacer vers une vue) dans la barre d’outils ou dans le menu du clic droit de la liste, ou faites-le glisser sur une vue. **Always put mail from this sender in…** (toujours placer les e-mails de cet expéditeur dans…) ajoute une règle pour cet expéditeur, en tête de liste.
- Le volet de lecture affiche une barre sur les e-mails triés : *Sent to support@… Replies go out from support@ with the Support signature.* (envoyé à support@… Les réponses partent de support@ avec la signature Support.) **Not for Support?** (pas pour Support ?) le déplace.

Les règles peuvent aussi utiliser les vues : la condition **Sent to address** (envoyé à l’adresse) et l’action **Show in view** (afficher dans la vue). Voir [Règles](/docs/mails/rules-contacts#rules).

## Les réponses partent de l’alias

- **Reply** (répondre) dans une vue envoie depuis l’adresse de cette vue, avec son nom et sa signature.
- Un nouvel e-mail rédigé pendant qu’une vue est ouverte commence avec l’adresse de la vue dans **From** (de).
- **From**, dans la fenêtre de rédaction, liste l’adresse de la boîte mail et tous ses alias.
- Chaque vue a sa propre boîte **Sent** (envoyés) : les e-mails envoyés depuis son adresse. La boîte **Sent** du compte affiche tout.

Un alias sans signature propre envoie sans signature.

## Les e-mails déjà présents dans la boîte

Il n’y a pas d’étape à part : quand vous enregistrez les vues, PassKeel trie les e-mails qui s’y trouvent déjà.

- Les e-mails conservés sur cet ordinateur sont triés immédiatement.
- Les e-mails plus anciens sur le serveur sont retrouvés par une recherche pour chaque alias, par le réseau du compte. Seuls les en-têtes sont téléchargés ; le message lui-même se télécharge quand vous l’ouvrez.
- La progression s’affiche en haut de la vue (*Sorting existing mail… 1,240 of 3,906*, tri des e-mails existants) et dans le cadre **Existing mail** (e-mails existants) de l’onglet, qui se termine par un résumé. **Check the sorting** (vérifier le tri) liste les messages qui ne mentionnaient clairement aucun alias, pour que vous les triiez à la main. **Sort again** (trier de nouveau) recommence.

Le tri s’exécute en arrière-plan, ne bloque jamais la lecture et reprend après une mise en veille de l’ordinateur ou une coupure de connexion.

### En option : déplacer dans des dossiers sur le serveur

Si vous voulez aussi cette séparation sur votre téléphone et dans votre webmail, PassKeel peut déplacer une fois les e-mails triés dans des dossiers sur le serveur :

1. Dans **Existing mail**, choisissez **Also move them into folders on the server** (les déplacer aussi dans des dossiers sur le serveur), vérifiez les noms de dossiers et les nombres qu’affiche PassKeel, puis **Move** (déplacer).
2. PassKeel crée les dossiers et déplace les messages, en affichant la progression. S’il est interrompu, il reprend plus tard ; aucun message n’est perdu ni dupliqué.
3. **Undo the move** (annuler le déplacement) les remet dans la boîte de réception, pendant 30 jours. Les dossiers créés par PassKeel sont supprimés une fois vides.

Les nouveaux e-mails ne sont pas déplacés par cette opération. Pour continuer à le faire avec les nouveaux e-mails, cochez **Keep doing this for new mail** (continuer pour les nouveaux e-mails) : là où le serveur de messagerie accepte les règles de PassKeel, il déplace lui-même les nouveaux e-mails, y compris quand PassKeel est fermé ; sinon, PassKeel les déplace tant qu’il est ouvert.

Gmail utilise des libellés, pas des dossiers : PassKeel ajoute plutôt les libellés, comme le fait la fonction **Move to** (déplacer vers) de Gmail.

## Les vues ne sont pas privées

Toute personne qui peut ouvrir la boîte mail peut lire tous ses e-mails, quelle que soit la vue qu’elle regarde. Partager un compte de messagerie partage toutes ses vues. Pour ne donner à un coéquipier que support@, faites-en une boîte mail à part, ou un groupe qui distribue vers son propre compte. Voir [Messagerie d’équipe](/docs/mails/team).

## Signatures

Chaque compte de messagerie a une **Signature** dans son onglet **Writing** (rédaction), ajoutée aux nouveaux e-mails et aux réponses envoyés depuis l’adresse propre de la boîte mail. Chaque alias a sa propre signature dans l’onglet **Addresses and views**. La signature suit l’adresse d’expédition depuis laquelle vous envoyez.
