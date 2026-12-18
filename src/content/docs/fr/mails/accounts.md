---
title: 'Ajouter des comptes de messagerie'
nav: 'Comptes de messagerie'
slug: mails/accounts
description: 'Ajoutez à PassKeel des boîtes Gmail, Yahoo, iCloud, Zoho, Outlook.com, Microsoft 365 ou sur un domaine personnalisé, une par une ou plusieurs à la fois, faites passer chacune par son propre proxy et son propre fuseau horaire, verrouillez-la par votre PIN et gardez ses réglages synchronisés sur vos autres ordinateurs.'
keywords: 'e-mail courriel boîte mail compte de messagerie ajouter un compte ajout en masse import liste préréglages mot de passe d’application domaine personnalisé même proxy qu’un profil fuseau horaire synchronisation notifications limite de formule se connecter avec microsoft verrouiller masquer groupes étiquettes état limites d’envoi mail email mailbox add account add many import csv list imap smtp presets gmail app password yahoo icloud zoho fastmail gmx web.de custom domain proxy same proxy as a profile time zone sync push idle notifications plan limit sign in with microsoft outlook.com hotmail live microsoft 365 pin lock hide groups tags health sending limits'
---

Chaque **mail account** (compte de messagerie) de [Mails](/docs/mails) fonctionne comme un profil : il a son propre nom, sa propre couleur, son propre réseau et son propre fuseau horaire, et vous pouvez le verrouiller par votre PIN ou le masquer.

## Ajouter un compte

1. Ouvrez **Mails** et choisissez **Add mail account** (ajouter un compte de messagerie).
2. Saisissez l’**e-mail address** (adresse e-mail). PassKeel trouve lui-même les serveurs de messagerie : il dispose de préréglages pour Gmail, Yahoo, iCloud, Zoho et d’autres fournisseurs connus, et recherche les réglages des autres domaines.
3. Saisissez le **password** (mot de passe). La plupart des fournisseurs demandent ici un **app password** (mot de passe d’application, voir ci-dessous), et non le mot de passe avec lequel vous vous connectez à leur site. Les comptes Outlook.com et Microsoft 365 ne demandent pas de mot de passe ; voir [Se connecter avec Microsoft](#sign-in-with-microsoft).
4. Pour utiliser un proxy ou le réseau d’un profil, ouvrez **More options** (plus d’options) et choisissez le **network** (réseau) et le **time zone** (fuseau horaire, voir ci-dessous). Ajoutez ensuite le compte.

PassKeel se connecte avant d’enregistrer quoi que ce soit. Si le fournisseur refuse, le message indique pourquoi, et rien n’est enregistré.

### Mots de passe d’application

Gmail, Yahoo, AOL, iCloud, Zoho, Fastmail, GMX et d’autres n’acceptent pas votre mot de passe habituel depuis une application de messagerie. Créez un mot de passe d’application dans les réglages de sécurité du fournisseur et collez-le dans PassKeel :

| Fournisseur | Où |
|---|---|
| Gmail | Compte Google › Sécurité › Validation en deux étapes › Mots de passe des applications (la validation en deux étapes doit être activée) |
| Yahoo, AOL | Sécurité du compte › Générer un mot de passe d’application |
| iCloud | appleid.apple.com › Connexion et sécurité › Mots de passe pour app |
| Zoho, Fastmail | Réglages de sécurité › Mots de passe d’application |
| GMX, WEB.DE | Paramètres › POP3/IMAP : autoriser l’accès ; utilisez votre mot de passe ou un mot de passe d’application |

### Se connecter avec Microsoft <span id="sign-in-with-microsoft"></span>

**Outlook.com et Microsoft 365** n’autorisent pas la connexion par mot de passe pour les applications de messagerie. Pour eux, PassKeel se connecte plutôt sur la page de Microsoft, et aucun mot de passe n’est gardé dans PassKeel.

- **Adresse Outlook.com, Hotmail ou Live :** Sign in with Microsoft (se connecter avec Microsoft) est choisi pour vous.
- **Adresse sur votre propre domaine** chez Microsoft 365 : activez **Sign in with Microsoft (Outlook.com, Microsoft 365)**.

1. Choisissez le réseau et le fuseau horaire, puis ajoutez le compte.
2. La page de connexion de Microsoft s’ouvre dans un navigateur, sur le réseau du compte. Connectez-vous-y.

Quel navigateur s’ouvre :

- **The same proxy as a profile** (le même proxy qu’un profil) : ce profil.
- **A proxy** (un proxy) : un profil qui utilise le même proxy. Si aucun profil ne l’utilise, PassKeel vous le dit. Donnez alors le même proxy à un profil, ou choisissez **The same proxy as a profile** dans l’onglet **Network** (réseau) du compte.
- **Direct** : votre navigateur habituel.

Une fois connecté, les e-mails fonctionnent. Les réglages du compte affichent **Signed in with Microsoft** (connecté avec Microsoft), et un bouton pour vous reconnecter si cela devient nécessaire. Certaines organisations Microsoft 365 désactivent les applications de messagerie (IMAP) ; PassKeel l’indique alors.

### Autres serveurs

Pour un fournisseur que PassKeel ne connaît pas, ouvrez **Server settings** (réglages du serveur) et saisissez l’hôte, le port et la sécurité (SSL/TLS ou STARTTLS) pour IMAP et SMTP. Les pages d’aide de votre fournisseur les indiquent. Les connexions non chiffrées ne sont autorisées que vers cet ordinateur (par exemple Proton Mail Bridge).

## Ajouter plusieurs comptes à la fois

Choisissez **Add many** (en ajouter plusieurs) à côté de **Add mail account** :

1. Collez un compte par ligne : **adresse, mot de passe**, et si vous le souhaitez un **nom** et un **proxy**. Ou choisissez **Open a CSV or text file** (ouvrir un fichier CSV ou texte).
2. PassKeel vérifie les lignes et indique combien de comptes sont prêts, quelles lignes il a écartées et pourquoi (pas d’adresse e-mail, pas de mot de passe, déjà présent).
3. Choisissez **Add** (ajouter). Chaque compte est ajouté à son tour et affiche **Added** (ajouté) ou ce qui n’a pas fonctionné. **Stop** arrête l’ajout ; **Try the others again** (retenter les autres) relance ceux qui n’ont pas fonctionné.

PassKeel trouve les serveurs de messagerie de chaque compte, comme ci-dessus. Les comptes sans proxy se connectent directement depuis cet ordinateur. Les comptes chez Microsoft demandent Sign in with Microsoft : ajoutez-les un par un. Pour un fournisseur dont PassKeel ne connaît pas les serveurs, ajoutez le compte seul, là où vous pouvez les saisir.

## Réseau et fuseau horaire <span id="network-and-time-zone"></span>

Comme un profil, chaque compte de messagerie peut sembler se trouver ailleurs. Dans l’onglet **Network** du compte :

- **Connect through** (se connecter par) : **Direct (this computer's connection)** (la connexion de cet ordinateur), **A proxy** de votre bibliothèque de proxys, ou **The same proxy as a profile**. Toutes les connexions du compte passent par là : la lecture, l’envoi, la recherche des serveurs, Sign in with Microsoft et les images des messages. Si le proxy échoue, PassKeel ne se rabat pas sur votre propre connexion ; le compte attend et indique pourquoi.
- **Check this account's IP** (vérifier l’IP de ce compte) affiche l’adresse et la localisation que voit le serveur de messagerie.
- **Time zone for sent mail** (fuseau horaire des e-mails envoyés) : l’heure affichée dans la ligne *Date* des e-mails que vous envoyez. Faites-la correspondre à la localisation du proxy.

PassKeel n’ajoute pas son propre nom aux e-mails que vous envoyez, et il se présente au serveur de messagerie avec un nom neutre plutôt qu’avec le nom de votre ordinateur.

Un proxy utilisé par un compte de messagerie ne peut pas être supprimé de la bibliothèque de proxys ; PassKeel indique les comptes qui l’utilisent.

## Synchronisation et confidentialité

Dans l’onglet **Sync and privacy** (synchronisation et confidentialité) d’un compte :

| Réglage | Ce qu’il fait |
|---|---|
| **Get new mail right away** (recevoir les nouveaux e-mails tout de suite) | Garde une connexion ouverte pour que les nouveaux e-mails apparaissent en quelques secondes, lorsque le serveur le permet. Activé par défaut. |
| **Check for new mail every** (vérifier les nouveaux e-mails toutes les) | La fréquence à laquelle PassKeel vérifie les autres dossiers, et la boîte de réception lorsque le serveur ne permet pas ce qui précède. |
| **Keep mail on this computer for** (conserver les e-mails sur cet ordinateur pendant) | La quantité d’e-mails récents conservés hors ligne (de 30 jours à tous). Les e-mails plus anciens restent sur le serveur. |
| **Remote images** (images distantes) | **Ask first** (demander d’abord, recommandé) ou **Always show** (toujours afficher), et les expéditeurs dont les images s’affichent toujours. |
| **Read receipts** (accusés de lecture) | **Ask me** (me demander, recommandé), **Never send** (ne jamais envoyer) ou **Always send** (toujours envoyer). Voir [Accusés de lecture](/docs/mails/reading-writing#read-receipts). |
| **Blocked senders** (expéditeurs bloqués) | Les adresses ou domaines dont les nouveaux e-mails vont dans Junk (indésirables). Voir [Expéditeurs bloqués](/docs/mails/rules-contacts#blocked-senders). |
| **Mark messages as read when opened** (marquer les messages comme lus à l’ouverture) | Activé par défaut. |
| **Notify me about** (me notifier) | **All new mail** (tous les nouveaux e-mails), **Only from people I write to** (seulement des personnes à qui j’écris) ou **Nothing** (rien), avec des heures de silence. |
| **Only on this computer** (uniquement sur cet ordinateur) | Ne pas synchroniser ce compte, ni son mot de passe, avec vos autres ordinateurs. |

## Verrouiller et masquer <span id="lock-and-hide"></span>

Dans les réglages du compte, **Lock with PIN** (verrouiller par PIN) verrouille un compte de messagerie avec le PIN de votre compte, comme pour les [profils](/docs/profiles/protection). Un compte verrouillé affiche **This mail account is locked** (ce compte de messagerie est verrouillé) jusqu’à ce que vous saisissiez le PIN, et ses e-mails n’apparaissent pas dans **All inboxes** (toutes les boîtes de réception) ni dans **Sign-in codes** (codes de connexion) d’ici là. Après un PIN correct, PassKeel ne le redemande pas pendant 5 minutes.

**Hide this mail account** (masquer ce compte de messagerie) le masque comme un [profil masqué](/docs/profiles/protection), jusqu’à la saisie de votre PIN.

## Organiser de nombreux comptes

- Onglet **Organize** (organiser) : donnez à un compte un **groupe** (les mêmes groupes que vos profils) et des **étiquettes**. Un compte qui utilise le proxy d’un profil fait aussi partie du groupe de ce profil et porte ses étiquettes, sauf si vous lui donnez son propre groupe et ses propres étiquettes.
- **Groups and tags** (groupes et étiquettes) dans la barre latérale de Mails : chaque groupe et chaque étiquette ouvre une vue « All inboxes » limitée à ces comptes.
- **Saved views** (vues enregistrées) : le **+** de la barre latérale, ou **Save this view…** (enregistrer cette vue) dans le menu de la liste, enregistre une liste portant sur les comptes, groupes ou étiquettes de votre choix (avec dossier, non lus, marqués, pièces jointes, expéditeur, destinataire et mots). Les vues enregistrées sont conservées sur cet ordinateur.
- **Account health** (état des comptes) liste les comptes qui demandent votre attention (une connexion refusée, un e-mail qui n’a pas pu être envoyé, un compte proche de sa limite d’envoi), avec **Open settings** (ouvrir les réglages) et **Check all now** (tout vérifier maintenant).
- **Remind me if I haven't opened it in…** (me le rappeler si je ne l’ai pas ouvert depuis…, onglet **Organize**) : certains fournisseurs ferment les comptes que personne n’ouvre. PassKeel vous le rappelle par une notification Windows, et **Open now** (ouvrir maintenant) ouvre le compte et son profil.
- **Adresses plus et alias :** donnez à chaque site sa propre adresse (`name+shop@…`) quand le fournisseur les distribue ; **Show its mail** (afficher ses e-mails) liste les e-mails reçus à cette adresse.

La palette de commandes (<kbd>Ctrl</kbd>+<kbd>K</kbd>) trouve aussi les comptes de messagerie, les dossiers, les vues enregistrées et les commandes de Mails.

## Sur vos autres ordinateurs

Tant que vous êtes connecté à PassKeel, les réglages de chaque compte de messagerie se synchronisent avec vos autres ordinateurs, chiffrés sur cet ordinateur avec votre clé de compte, comme les profils. Cela comprend le mot de passe de connexion (ou la connexion Microsoft) et le proxy du compte, si bien que le compte y fonctionne tout de suite. Les e-mails eux-mêmes ne sont pas synchronisés par PassKeel : chaque ordinateur les lit sur le serveur de messagerie.

Supprimer un compte de messagerie le supprime aussi de vos autres ordinateurs, et efface la copie de ses e-mails sur cet ordinateur. Les e-mails sur le serveur ne sont pas touchés.

## Limites des formules

Les comptes de messagerie sont comptés à part des profils : Free 2, Solo 10, Pro 50, Team 200, Scale 1 000. **Account › Plan and billing** (compte › formule et facturation) indique combien vous en utilisez.

## Limites d’envoi <span id="sending-limits"></span>

Mails est destiné aux boîtes mail que vous êtes autorisé à utiliser, et il n’y a pas de publipostage. Pour éviter qu’il serve à l’envoi en masse, chaque compte de messagerie peut envoyer :

| Limite | |
|---|---|
| Messages par heure | 200 |
| Destinataires par message | 100 |
| Destinataires sur 24 heures | 500 (100 avec Free) |

Les limites sont comptées sur l’ensemble de vos ordinateurs, et sur l’ensemble des personnes avec qui un compte de messagerie est partagé. Quand vous en atteignez une, PassKeel indique quand vous pourrez de nouveau envoyer. Votre fournisseur de messagerie a aussi ses propres limites. Voir la [politique d’utilisation acceptable](/aup).
