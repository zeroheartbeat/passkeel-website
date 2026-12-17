---
layout: ../../layouts/LegalLayout.astro
title: Politique relative aux cookies
description: "Les cookies et le stockage du navigateur utilisés sur passkeel.com."
updated: 17 décembre 2026
---

Cette politique couvre le **site web passkeel.com**. L’application PassKeel est couverte par la [politique de confidentialité](/privacy) et la page [Télémétrie](/telemetry).

## Ce que ce site enregistre

| Nom | Type | Finalité | Durée |
|---|---|---|---|
| `d1_vid` | Cookie propriétaire et stockage local (local storage) | Un identifiant de visiteur aléatoire, pour distinguer les nouveaux visiteurs des visiteurs réguliers et relier une visite à un téléchargement. Déposé par ce site uniquement. | 1 an |
| `d1_fp`, `d1_fpd`, `d1_fp_ts` | Stockage local | Un libellé d’appareil pseudonyme calculé dans votre navigateur (à partir de l’écran, du fuseau horaire, de la langue, de la carte graphique et de valeurs similaires) et son résumé lisible, envoyés avec les enregistrements de téléchargement pour distinguer les appareils et repérer les abus. Ce n’est pas votre identité ; il change avec le temps. | Recalculé environ une fois par mois |
| `pk_consent` | Stockage local | Mémorise votre réponse à l’avis de mesure d’audience, s’il est affiché. | Jusqu’à ce que vous l’effaciez |
| `pk_ref` | Stockage de session | Uniquement si vous arrivez par un lien d’un de nos e-mails : la référence du lien, pour que les pages consultées pendant cette visite soient rattachées à cet e-mail. Rien n’est stocké pour les autres visites. Votre adresse IP n’est pas enregistrée. | Jusqu’à la fermeture de l’onglet |

Lorsque vous cliquez sur un badge **Télécharger à partir de Microsoft Store** ou sur le bouton **Copier** d’une commande winget (pour PassKeel ou Keel Browser), le site envoie un enregistrement de téléchargement (produit, badge du Store ou commande winget, plateforme et les valeurs ci-dessus) à notre journal des téléchargements.

## Mesure d’audience

Ce site utilise **Google Tag Manager** (conteneur `GTM-WNSFJRQ8`) pour exécuter Google Analytics, et **Microsoft Clarity** (projet `zoqq7unzxe`) pour voir comment les pages sont utilisées. Un avis vous demande d’abord votre consentement, et **rien n’est chargé tant que vous ne cliquez pas sur « Accepter »** : aucun script de Google ou de Microsoft n’est récupéré et aucun cookie de mesure d’audience n’est déposé avant cela. Si vous acceptez, ces services peuvent déposer leurs cookies, par exemple :

| Nom | Déposé par | Finalité | Durée |
|---|---|---|---|
| `_ga`, `_ga_<id>` | Google Analytics (via Tag Manager) | Compter les visites et voir quelles pages aident les visiteurs | Jusqu’à 2 ans |
| `_clck`, `_clsk` | Microsoft Clarity | Reconnaître un visiteur qui revient et regrouper les pages vues en une session, pour voir où les pages déroutent les visiteurs (clics, défilement et relectures de session anonymisées ; le texte saisi dans les formulaires est masqué) | Jusqu’à 1 an (`_clsk` : 1 jour) |

Lorsque vous acceptez, les clics de téléchargement sont aussi enregistrés comme événement de mesure d’audience (produit et page sur laquelle vous avez cliqué). Pour revenir sur votre choix, effacez les données de ce site dans votre navigateur ; l’avis s’affiche alors de nouveau.

Clarity n’est jamais chargé sur la [vérification d’empreinte](/fingerprint-check), qui ne charge aucune mesure d’audience, ni sur les pages qui affichent les informations de votre compte (compte, gestion de l’abonnement, page de remerciement et pages d’administration). Le traitement des données Clarity par Microsoft est décrit dans la [Déclaration de confidentialité Microsoft](https://privacy.microsoft.com/privacystatement).

## Vos choix

Vous pouvez à tout moment supprimer ou bloquer les cookies et les données de site dans les paramètres de votre navigateur. Le site fonctionne sans eux ; les enregistrements de téléchargement sont alors envoyés sans identifiant de visiteur ni libellé d’appareil.
