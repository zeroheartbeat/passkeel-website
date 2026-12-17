---
title: 'Enregistreur, exécutions et planifications'
nav: 'Enregistreur, exécutions, planifications'
slug: automation
description: 'Enregistrez ce que vous faites dans un profil, modifiez les étapes, exécutez-les sur de nombreux profils avec des variables CSV et planifiez des exécutions, sans écrire de code.'
keywords: 'automatisation sans code enregistreur enregistrement étapes exécution variables csv planification cron rpa répéter boucle capture d’écran extraire parallélisme comportement humain automation no-code recorder recording steps run runs csv variables schedule cron rpa repeat loop screenshot extract concurrency human-like'
---

L’écran **Automation** (<kbd>Ctrl</kbd>+<kbd>4</kbd>) automatise le travail répétitif dans le navigateur, sans code : enregistrez-le une fois dans un profil, puis exécutez-le dans beaucoup d’autres. Il comporte trois onglets : **Recordings** (enregistrements), **Runs** (exécutions) et **Schedules** (planifications).

Si vous préférez le code, tout ce qui est décrit ici existe aussi dans l’[API locale](/docs/local-api), et vous pouvez piloter les profils avec [Puppeteer, Playwright ou Selenium](/docs/automation/connect).

## Enregistrer

1. Choisissez **Record in a profile** (enregistrer dans un profil).
2. Choisissez le **Profile**. Un profil fermé est d’abord ouvert (« PassKeel opens it, then starts recording », PassKeel l’ouvre, puis lance l’enregistrement).
3. Donnez un **Name** (nom) à l’enregistrement, par exemple « Vérification quotidienne des commandes ».
4. Facultatif : cochez **Record pauses as waits** (enregistrer les pauses comme attentes) pour conserver votre temps de réflexion sous forme d’étapes d’attente.
5. Choisissez **Open and record** (ouvrir et enregistrer), ou **Start recording** (lancer l’enregistrement) pour un profil déjà ouvert.
6. Travaillez comme d’habitude dans la fenêtre du profil : « Clicks, typing, keys, scrolling and tabs become steps. » (les clics, la saisie, les touches, le défilement et les onglets deviennent des étapes). La barre d’enregistrement affiche chaque étape au moment où elle est capturée.
7. Choisissez **Stop and save** (arrêter et enregistrer), ou **Discard** (abandonner).

![La page Automation avec une barre d’enregistrement qui affiche en direct les étapes capturées dans un profil ouvert.](../../../../assets/shots/app/automation-recorder.webp)

## Modifier les étapes

Choisissez **Edit** sur un enregistrement pour ouvrir l’éditeur d’étapes. Chaque étape se lit comme une phrase, par exemple *Go to* `shop.example.com/login`, *Type* « {{email}} » dans « Email », *Click* « Sign in ».

- Modifiez les champs d’une étape en la sélectionnant ; déplacez les étapes vers le haut ou vers le bas ; supprimez-les.
- **Add step** (ajouter une étape) en insère une nouvelle. Marquez une étape comme **Optional** (facultative) pour qu’un échec n’arrête pas l’exécution.
- **Edit as JSON** (modifier en JSON) affiche l’enregistrement entier en JSON ; PassKeel le vérifie à l’enregistrement. **Back to steps** (retour aux étapes) revient au formulaire.

Étapes disponibles :

| Étape | Action |
|---|---|
| **Go to** | Ouvre une adresse dans l’onglet courant |
| **Open a new tab** | Ouvre un onglet, éventuellement avec une adresse |
| **Click** | Clique sur un élément (par sélecteur CSS) ou à une position ; double-clic avec « Clicks: 2 » |
| **Type** | Saisit du texte dans un élément |
| **Press a key** | Appuie sur une touche, avec des touches maintenues (par exemple Ctrl+A) |
| **Wait** | Attend un nombre de millisecondes |
| **Wait for an element** | Attend qu’un élément apparaisse, ou qu’il disparaisse |
| **Wait for the page** | Attend la fin d’une navigation |
| **Scroll** | Fait défiler la page ou un élément |
| **Choose an option** | Choisit une option dans une liste déroulante |
| **Switch tab** | Change d’onglet par son numéro ou par une partie de son adresse |
| **Close the tab** | Ferme l’onglet courant |
| **Take a screenshot** | Enregistre une capture d’écran dans l’exécution |
| **Read text** | Lit le texte d’un élément dans une variable |
| **If an element exists** | Exécute une liste d’étapes si l’élément existe, une autre sinon |
| **Repeat** | Répète des étapes un certain nombre de fois, ou pour chaque ligne du CSV |

![L’éditeur d’étapes listant des étapes telles que l’accès à la page de connexion, la saisie de la variable e-mail, le clic sur Sign in et une capture d’écran.](../../../../assets/shots/app/automation-steps.webp)

### Variables

Écrivez `{{name}}` dans le texte ou l’adresse d’une étape pour qu’il soit rempli au moment de l’exécution, par exemple `{{email}}` ou `https://shop.example.com/orders/{{orderId}}`. Les valeurs proviennent d’un fichier CSV lorsque vous exécutez l’enregistrement. Les étapes **Read text** stockent aussi des valeurs dans des variables pour les étapes suivantes.

## Exécuter sur plusieurs profils

Choisissez **Run** (exécuter) sur un enregistrement. La boîte de dialogue comporte deux étapes.

**1. Profils.** Filtrez par groupe ou par étiquette, recherchez, et sélectionnez les profils (**Select all shown**, tout sélectionner parmi les profils affichés, est pratique). Vous pouvez aussi laisser le CSV les choisir (voir ci-dessous).

**2. Données et options.**

- **Variables (CSV)** : collez le contenu ou choisissez **Load a file** (charger un fichier). « First line: column names. Row 1 goes to the first profile, row 2 to the second… » (première ligne : noms des colonnes ; la ligne 1 va au premier profil, la ligne 2 au deuxième…). **Match rows** (associer les lignes) : **In order** (dans l’ordre), ou **By the "profile" column (name or id)** (par la colonne « profile », nom ou identifiant). PassKeel vous avertit si l’enregistrement utilise une variable absente du CSV.
- **At the same time** (en même temps) : le nombre de profils exécutés en parallèle (votre formule fixe le maximum ; voir plus bas).
- **Waits** (attentes) : une durée aléatoire entre deux valeurs, **Wait between profiles** (attente entre profils), **Wait between steps** (attente entre étapes) et **Wait between keys** (attente entre touches), en millisecondes.
- **Move the mouse like a person** (déplacer la souris comme une personne), **Open closed profiles** (ouvrir les profils fermés), **Close the profiles it opened** (fermer les profils ouverts par l’exécution), **Screenshot when a step fails** (capture d’écran en cas d’échec d’une étape).

Choisissez **Start run** (lancer l’exécution). Les exécutions utilisent de véritables saisies de navigateur, reconnues comme fiables, avec un rythme humain, dans un onglet par profil.

## Exécutions

L’onglet **Runs** liste les exécutions avec leur **Status** (Waiting, Running, Finished, Failed, Cancelled : en attente, en cours, terminée, échouée, annulée) et leur résultat (« 4 done, 1 failed, 0 skipped of 5 », 4 réussis, 1 échoué, 0 ignoré sur 5). Ouvrez une exécution pour voir le résultat de chaque profil, l’étape où il a échoué et l’erreur, **Show log** pour son journal d’étapes, et **Screenshots** (captures d’écran). **Cancel run** (annuler l’exécution) arrête les profils à leur étape suivante ; **Delete run** (supprimer l’exécution) retire une exécution terminée avec ses journaux et ses captures d’écran.

![Détail d’une exécution : quatre profils terminés et un échoué, avec l’erreur de l’étape en échec et un journal.](../../../../assets/shots/app/automation-run-result.webp)

## Planifications

Une planification exécute un enregistrement à des moments définis « while PassKeel is running » (tant que PassKeel est en cours d’exécution). Choisissez **New schedule** (nouvelle planification), puis :

- **When** (quand) : **At an interval** (à intervalle régulier : toutes les *n* minutes, heures ou jours) ou **Custom times** (horaires personnalisés : une expression cron, minute heure jour mois jour-de-semaine, en heure locale).
- Les profils et les options, comme pour une exécution.
- **If PassKeel wasn't running** (si PassKeel n’était pas en cours d’exécution) à l’heure prévue : **Run once when it starts (within a day)** (exécuter une fois au démarrage, dans la journée) ou **Skip the missed time** (ignorer l’horaire manqué).

L’onglet **Schedules** affiche pour chaque planification la prochaine et la dernière exécution, un interrupteur **On**, **Run now** (exécuter maintenant ; l’horaire suivant reste inchangé), **Edit…** et la suppression. Supprimer un enregistrement supprime ses planifications ; leurs exécutions passées restent dans la liste.

<div class="pk-note pk-tip">

Les planifications s’exécutent dans le service d’arrière-plan de PassKeel, qui continue de fonctionner quand vous fermez la fenêtre. Laissez le service d’arrière-plan démarrer avec Windows (**Paramètres > Applications > Démarrage** dans Windows, **PassKeel background service**, activé par défaut) pour que les planifications survivent à un redémarrage.

</div>

## Limites des formules

L’enregistreur, les exécutions et les planifications sont disponibles avec Pro, Team et Scale (avec Free et Solo, PassKeel indique ce qu’ils font et quelle formule les inclut). Les limites sont les mêmes dans ces formules :

| | Pro, Team et Scale |
|---|---|
| Profils en même temps dans une exécution | Jusqu’à 50 |
| Planifications | Jusqu’à 200 |

Les planifications créées restent enregistrées après un passage à une formule qui ne les inclut pas, mais ne s’exécutent pas, et disent pourquoi. L’API locale avec une clé d’API (et donc Puppeteer, Playwright, Selenium et les SDK) est disponible à partir de Solo ; le synchroniseur de fenêtres, dans chaque formule.

Les profils d’une exécution comptent dans la limite de profils de votre formule comme tous les autres. Voir [Formules et limites](/docs/account/plans).

## Bonnes pratiques

- Commencez par une exécution sur deux ou trois profils avant d’en lancer une sur des centaines.
- Préférez **Wait for an element** aux attentes fixes : les pages se chargent à des vitesses différentes selon les proxys.
- L’automatisation doit respecter les règles de chaque site et notre [politique d’utilisation acceptable](/aup). PassKeel ne résout pas les CAPTCHA et ne fournit pas de scripts de création de comptes en masse.
