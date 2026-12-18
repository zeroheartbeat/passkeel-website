---
title: 'Démarrage rapide'
slug: getting-started
description: 'Du téléchargement à votre premier profil ouvert en une dizaine de minutes. Installez PassKeel, créez votre compte, ajoutez un proxy et ouvrez un profil.'
keywords: 'démarrage rapide installer inscription premier profil configurer proxy débuter tutoriel quick start install sign up first profile proxy setup begin tutorial'
---

PassKeel exécute côte à côte de nombreux profils de navigateur distincts sous Windows. Chaque profil a ses propres cookies, son stockage, ses extensions, son proxy et une identité d’appareil cohérente (son *empreinte*), et il s’ouvre dans sa propre fenêtre de Keel, notre navigateur basé sur Chromium. À côté de vos profils de navigateur, [Mails](/docs/mails) lit les e-mails de toutes vos activités, chaque compte par son propre réseau, et [Outreach](/docs/outreach) (Pro et au-delà) écrit à vos prospects depuis votre propre domaine.

Cette page est la version courte. Chaque étape renvoie vers une page détaillée.

## Avant de commencer

- Un ordinateur sous **Windows 10 ou 11, 64 bits**.
- Une adresse e-mail que vous pouvez consulter tout de suite : vous confirmez votre compte par e-mail.
- Facultatif : un ou plusieurs **proxys** (HTTP, HTTPS ou SOCKS5) auprès du fournisseur de votre choix. PassKeel ne vend pas de proxys. Un profil fonctionne sans proxy, mais il utilise alors votre propre connexion internet et votre adresse IP.

## 1. Installer PassKeel

Procurez-vous PassKeel dans le Microsoft Store : utilisez le badge **Download from the Microsoft Store** sur la [page de téléchargement](/download), ou exécutez `winget install --id 9NVJFL3XC41F --source msstore`. L’installation se fait pour votre seul utilisateur Windows : elle ne demande donc pas de droits d’administrateur, et le navigateur est inclus. Le Store tient PassKeel à jour.

Détails : [Installer PassKeel](/docs/getting-started/install).

## 2. Créer votre compte

PassKeel s’ouvre sur la page de connexion. Choisissez **Create a free account** (créer un compte gratuit), saisissez votre adresse e-mail et un mot de passe, cochez **I agree to the Usage policy** (j’accepte la politique d’utilisation) et choisissez **Create account**. Ouvrez le lien de confirmation que nous vous envoyons par e-mail : l’application vous connecte d’elle-même. Vous avez d’abord acheté une formule sur la page [Tarifs](/pricing) ? Créez le compte avec l’adresse e-mail saisie lors du paiement ; la formule s’applique dès que vous la confirmez.

Chaque utilisateur a un compte, formule Free comprise. La formule Free accueille 5 profils, avec le navigateur anti-détection, les proxys, les extensions et Mails, et ne demande aucune carte bancaire.

Détails : [Créer votre compte et vous connecter](/docs/getting-started/account).

## 3. Ajouter des proxys <span id="3-add-proxies"></span>

Cette étape est facultative, mais chaque compte devrait avoir sa propre adresse IP. Ouvrez **Proxies**, choisissez **Add proxy** (ajouter un proxy), puis **One proxy…** (un seul proxy). Collez le proxy sous n’importe quelle forme courante, par exemple :

```
203.0.113.7:1080:user:pass
socks5://user:pass@203.0.113.7:1080
```

Les champs se remplissent d’eux-mêmes. Donnez au proxy un nom que vous reconnaîtrez, laissez **Check it after adding** (le vérifier après l’ajout) coché et choisissez **Add proxy**. La vérification indique s’il fonctionne, ainsi que son adresse IP, sa localisation, son réseau et sa vitesse.

Détails : [Ajouter et gérer des proxys](/docs/proxies/add).

## 4. Créer et ouvrir un profil

Revenez à **Browser profiles** et choisissez **New browser profile** (nouveau profil de navigateur), ou appuyez sur <kbd>N</kbd>. Seul le nom est obligatoire. Choisissez le proxy que vous venez d’ajouter, puis **Create and open** (créer et ouvrir), ou appuyez sur <kbd>Enter</kbd>.

PassKeel génère pour le profil une empreinte complète et cohérente, et règle son fuseau horaire, sa langue et sa position d’après la localisation du proxy. Le profil s’ouvre dans sa propre fenêtre, dont le titre porte le nom du profil.

Détails : [Votre premier profil](/docs/getting-started/first-profile).

## 5. Travailler, puis fermer

Utilisez la fenêtre comme n’importe quelle fenêtre Chrome : connectez-vous à vos sites, installez des extensions, ouvrez des onglets. Quand vous avez terminé, fermez la fenêtre ou choisissez **Close** (fermer) dans la liste. La fois suivante, le profil reprend là où vous l’aviez laissé, avec ses onglets.

Tant que vous êtes connecté, le profil est chiffré et envoyé dans le cloud : il est ainsi disponible aussi sur vos autres ordinateurs. Voir [Fonctionnement de la synchronisation cloud](/docs/sync/how-it-works).

## Pour aller plus loin

- Découvrez la [liste des profils](/docs/getting-started/profile-list) et ses [raccourcis clavier](/docs/getting-started/keyboard-shortcuts).
- Créez de nombreux profils d’un coup à partir d’un [modèle ou d’un import](/docs/profiles/create).
- Comprenez chaque [réglage de l’empreinte](/docs/profiles/fingerprint) et la façon dont un profil [s’accorde à son proxy](/docs/proxies/location).
- Partagez des profils avec votre équipe : [Espaces de travail et rôles](/docs/teams/workspaces).
- Automatisez : l’[API locale](/docs/local-api) et [Puppeteer, Playwright et Selenium](/docs/automation/connect).

<div class="pk-note pk-info">

PassKeel sépare les profils et donne à chacun l’apparence d’un ordinateur ordinaire et cohérent. Il ne rend personne « indétectable », et les sites fixent leurs propres règles concernant les comptes multiples. Utilisez-le pour un travail légitime, dans le respect des conditions de chaque site et de notre [politique d’utilisation acceptable](/aup).

</div>
