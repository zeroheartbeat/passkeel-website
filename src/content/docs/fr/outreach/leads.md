---
title: 'Prospects et Do not contact'
nav: 'Prospects'
slug: outreach/leads
description: 'Importer des prospects dans Outreach depuis un fichier CSV, associer les colonnes, noter où vous les avez trouvés, les filtrer et les exporter, et tenir la liste Do not contact. Règles par pays, consentement et sauvegardes automatiques.'
keywords: 'outreach prospects importer csv coller colonnes trouvé via source champs personnalisés étiquettes consentement ne pas contacter désinscription rebond règles par pays exporter supprimer sauvegarde restaurer engagement outreach leads import paste columns found via custom fields tags consent do not contact unsubscribe bounce country rules export delete backup restore'
---

**Outreach › Leads** (prospects) contient les personnes que vous pouvez contacter. Les prospects restent sur vos ordinateurs, chiffrés. Chaque formule conserve un certain nombre de prospects (10 000 avec Pro, 50 000 avec Team, 200 000 avec Scale) ; la liste affiche « *n* of *max* leads » (*n* prospects sur *max*).

![L’onglet Leads d’Outreach listant des prospects avec leur entreprise, leur pays, leur état, l’endroit où ils ont été trouvés et leur dernière activité, avec des filtres au-dessus.](../../../../assets/shots/app/outreach-leads.webp)

## Importer des prospects

**Import leads** (importer des prospects) comporte trois étapes : **File** (fichier), **Columns** (colonnes), **Import**.

1. **File.** **Choose a CSV file** (choisir un fichier CSV), ou collez les lignes dans le champ, avec une première ligne de noms de colonnes.
2. **Columns.** **Match the columns** (associer les colonnes) : chaque colonne de votre fichier devient un champ du prospect (Email, First name, Last name, Company, Role, Website, City, Country, Tags ; e-mail, prénom, nom, entreprise, poste, site web, ville, pays, étiquettes), un **Custom field** (champ personnalisé) ou **Don’t import** (ne pas importer). La colonne de l’adresse e-mail est obligatoire. Ensuite :
   - **Found via: where did you find these leads?** (trouvés via : où avez-vous trouvé ces prospects ?) **Company website** (site de l’entreprise), **Event** (événement), **Referral** (recommandation), **Existing customer** (client existant) ou **Business directory** (annuaire professionnel), avec une précision, par exemple l’événement. « It goes into the first line of every email’s footer, and EU and UK leads without it can’t be emailed. » (l’information figure sur la première ligne du pied de page de chaque e-mail, et on ne peut pas écrire aux prospects de l’UE et du Royaume-Uni sans elle)
   - **Source for these leads** (source de ces prospects) : vos propres mots, par exemple le produit pour lequel ils se sont inscrits, pour filtrer plus tard.
3. **Import.** **What will happen** (ce qui va se passer) liste les nouveaux prospects, les prospects qui seront mis à jour (déjà dans votre liste ; les nouvelles informations sont ajoutées), les adresses présentes dans Do not contact (importées comme à ne pas contacter), les adresses qui ne peuvent pas recevoir d’e-mails (laissées de côté) et les éventuels prospects au-delà de la limite de votre formule. Choisissez **Import *n* leads** (importer *n* prospects).

La syntaxe des adresses est vérifiée immédiatement ; leurs serveurs de messagerie sont vérifiés par le réseau d’un expéditeur vérifié dès que vous en avez un.

Vous pouvez aussi ajouter un prospect avec **Add lead** (ajouter un prospect), ou ajouter des personnes par leur adresse pendant que vous [créez une campagne](/docs/outreach/campaigns#who).

## Fiche d’un prospect

Cliquez sur un prospect pour voir et modifier ses informations : **Email**, **First name**, **Last name**, **Company**, **Role**, **Website**, **City**, **Country**, **Tags**, **Source**, **Found via**, vos **Custom fields**, **Consent** (consentement : **None**, **Given** ou **Existing customer** ; aucun, donné ou client existant, avec la manière et la date auxquelles il a été donné) et **Type** (**Business** ou **Personal**, professionnelle ou personnelle, déduit de l’adresse ; choisissez Personal quand vous le savez). **History** (historique) montre ce qui s’est passé : import, e-mail envoyé par une campagne, réponse, désinscription, rebond, libellé.

Les champs complètent l’e-mail : **Insert field** (insérer un champ), dans une campagne, ajoute le prénom, l’entreprise, le poste, la ville du prospect, et ainsi de suite.

## Trouver et trier les prospects

- **Search leads** (rechercher des prospects) pour en trouver un rapidement.
- Filtres : **All** (tous), **Active in last 90 days** (actifs au cours des 90 derniers jours), **Replied** (ont répondu), **Clicked** (ont cliqué), **No response** (sans réponse), **Bounced** (rebond), **Unsubscribed** (désinscrits). Actif signifie une réponse ou un autre e-mail de leur part, ou une visite depuis un lien balisé.
- **Filter by source** (filtrer par source).
- Sélectionnez des prospects pour **Set source** (définir la source), **Export** (exporter), **Add to do not contact** (ajouter à Do not contact) ou **Delete** (supprimer). La suppression peut aussi cocher **Also never contact these addresses again** (ne plus jamais contacter ces adresses).

## Do not contact <span id="do-not-contact"></span>

« Nobody on this list is ever emailed, by any campaign or mail account in this workspace. Nothing overrides it. » (personne sur cette liste ne reçoit jamais d’e-mail, d’aucune campagne ni d’aucun compte de messagerie de cet espace de travail ; rien ne contourne cette liste). Les personnes y entrent d’elles-mêmes quand elles cliquent sur le lien de désinscription, demandent dans une réponse à être retirées, ou quand leur adresse renvoie un rebond définitif. **Add addresses** (ajouter des adresses) ajoute des adresses ou des domaines entiers (`company.com` couvre toutes ses adresses).

**Remove** (retirer) enlève une entrée de la liste après que vous en avez indiqué la raison (« For example: they asked us in writing to get in touch again. », par exemple : ils nous ont demandé par écrit de reprendre contact) ; votre nom et la raison sont enregistrés.

## Qui est écarté automatiquement <span id="who-is-left-out-automatically"></span>

Quand vous choisissez à qui écrire dans une campagne, PassKeel écarte les prospects auxquels il ne peut pas écrire, et indique pourquoi sous **Left out automatically** (écartés automatiquement) :

- présents dans la liste Do not contact,
- dans un pays dont les règles exigent un consentement préalable (par exemple l’Allemagne, l’Autriche et le Canada), sauf si vous avez enregistré ce consentement,
- adresses personnelles dans les pays qui exigent un consentement pour elles (l’UE et le Royaume-Uni, par exemple),
- dans l’UE ou au Royaume-Uni sans **Found via**,
- contactés au cours des 90 derniers jours,
- actifs dans une autre campagne,
- ayant déjà renvoyé un rebond,
- ayant déjà répondu : réponse, intéressés, pas maintenant ou mauvaise personne.

« Nobody can be forced back in; recording consent on a lead is the only way. » (personne ne peut être réintégré de force ; enregistrer le consentement d’un prospect est le seul moyen). Les réglages par défaut de chaque pays se trouvent dans **Settings › Outreach › Country rules** (réglages › Outreach › règles par pays) : vous pouvez rendre une règle plus stricte ; l’assouplir demande d’abord une confirmation et est enregistré.

## Sauvegardes

PassKeel conserve des copies de vos données Outreach sur cet ordinateur : une par jour, et une avant chaque import. **Settings › Outreach › Backup** (sauvegarde) les affiche. **Export backup** (exporter une sauvegarde) enregistre un seul fichier avec tous vos prospects, campagnes, envois groupés et la liste Do not contact, scellé par un mot de passe que vous choisissez (8 caractères au moins ; PassKeel ne peut pas le récupérer). **Restore backup** (restaurer une sauvegarde) remplace les données actuelles par une sauvegarde, après en avoir conservé une copie.
