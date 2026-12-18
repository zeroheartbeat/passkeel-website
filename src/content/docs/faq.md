---
title: 'Frequently asked questions'
nav: 'FAQ'
slug: faq
description: 'Short answers about what PassKeel is, fingerprints, proxies, Mails, Outreach, sync and encryption, notifications, teams, automation, plans and platforms.'
keywords: 'faq questions mails outreach cold email notifications last used antidetect browser multiple accounts fingerprint proxy sync encryption mac linux price free automation selenium puppeteer adspower multilogin gologin import'
---

## General

### What is PassKeel?

A workspace for people and teams who run many accounts, clients or storefronts. It brings together separate browser profiles, the mail of all your businesses ([Mails](/docs/mails)) and cold email outreach ([Outreach](/docs/outreach)), with end-to-end encrypted sync. Each browser profile has its own cookies, storage, extensions, proxy and device identity (fingerprint), so the accounts you use in it stay apart. See [Getting started](/docs/getting-started).

### What is it for?

Managing several accounts you're entitled to use: agencies running clients' social and ad accounts, e-commerce teams with several shops, QA testing from different locations and devices, and keeping work and personal identities apart. It must not be used for fraud, spam, evading bans, or breaking sites' terms; see the [acceptable use policy](/aup).

### Which browser does it use?

Every profile runs in Keel Engine, our own build of Chromium 160. See [Keel Browser](/docs/keel-browser#the-engine-inside-passkeel).

### Which systems does it run on?

Windows 10 and 11, 64-bit. PassKeel is installed from the Microsoft Store (or with winget; see [Install PassKeel](/docs/getting-started/install)), which keeps it up to date. macOS and Linux are planned.

### Is it free?

Yes, with 5 profiles, the anti-detect browser, proxies, extensions and Mails, and no daily launch limits. Paid plans (Solo $7, Pro $19, Team $49 and Scale $129 a month, about 30% less when billed yearly) add profiles, members and encrypted sync, then the local API (Solo), the recorder, schedules and Outreach (Pro); checkout opens soon. See [Plans and limits](/docs/account/plans).

### Can I create my account on the website?

No. You create your account inside the PassKeel app; the website has no sign-in or sign-up. You can buy a plan on [Pricing](/pricing) first: enter the e-mail address you use (or will use) for PassKeel at checkout. The plan follows that e-mail; if there is no account with it yet, create one in the app with the same e-mail and the plan is applied once you confirm it. See [Create your account](/docs/getting-started/account) and [Buy a plan](/docs/account/plans#buy-a-plan).

### What is Outreach?

Cold email inside PassKeel, on Pro, Team and Scale. You write one email; PassKeel sends a personal copy to each lead from your own-domain mail account, at a steady pace in each lead's working hours, and stops for anyone who replies or unsubscribes. Replies come back to Outreach. See [Outreach](/docs/outreach).

### Where do I see what needs my attention?

In the notification center behind the bell in the top bar: sync problems, browser profiles that didn't open, failed schedules, mail accounts that need signing in, plan and payment changes, new team members and sign-ins on a new computer. Read on one computer, read on all. See [The notification center](/docs/account/notifications).

## Profiles and fingerprints

### Does every profile get a different fingerprint?

Yes. A new profile gets a complete, consistent device: browser version, operating system, screen, graphics card, fonts, languages, time zone and the rest, chosen together so they match. You can change any setting. See [Fingerprint settings](/docs/profiles/fingerprint).

### Can a site tell that I'm using PassKeel?

Settings are applied inside the browser engine before pages load, not by an extension or injected script, and `navigator.webdriver` stays false even with automation tools attached. We don't promise that no site can ever tell; sites combine many signals, including your behaviour and your IP address's reputation. Keep each profile consistent and use a suitable proxy.

### Can I open a profile on a computer with a different graphics card?

Yes. A profile keeps the graphics card it claims on any computer. See [Use a profile on other computers](/docs/profiles/other-computers).

### Can I import profiles from another app?

Yes, from a spreadsheet of profiles and proxies, and cookies in common formats. See [Create profiles](/docs/profiles/create) and [Cookies](/docs/profiles/cookies).

### Why does a new browser profile open the fingerprint check?

So you see what websites see (the device, location, time zone and languages the profile presents) before you sign in anywhere. It happens only on a new profile's first open, and only if you didn't give it start pages. See [Start pages](/docs/profiles/start-pages#the-first-open-of-a-new-profile).

## Proxies

### Do I need a proxy?

Not to use PassKeel, but without one every profile shares your computer's IP address. To keep accounts apart, give each profile its own proxy in the right location. See [Choosing a proxy](/docs/proxies/choosing).

### Which proxies work?

HTTP, HTTPS and SOCKS5 proxies, with or without a login. PassKeel doesn't sell proxies. See [Add proxies](/docs/proxies/add).

### Does PassKeel match the time zone and language to the proxy?

Yes. Time zone, languages, geolocation and WebRTC follow the proxy's exit location, unless you set them by hand. See [Location from the proxy](/docs/proxies/location).

## Sync and security

### Is sync encrypted?

Yes: each profile is encrypted on your computer (AES-256-GCM) before upload. PassKeel also keeps a sealed recovery copy of your account key so you can reset a forgotten password without losing profiles, which means we could technically decrypt synced profiles. Profiles set to **Only on this computer** never leave it. See [How it's encrypted](/docs/sync/how-it-works#how-its-encrypted).

### Can I use the same profile on two computers at once?

No: a synced profile is open on one computer at a time, and PassKeel hands it over. See [Hand-over](/docs/sync/hand-over).

### Where is my data stored?

In the EU (Germany). See the [Privacy policy](/privacy).

### What if I forget my password?

Reset it by e-mail; your synced profiles are kept. See [Reset a forgotten password](/docs/account/security#reset-a-forgotten-password).

## Teams

### How do teams work?

A team workspace has its own profiles and members with roles (owner, admin, manager, member, viewer). Share profiles with permissions, or transfer them. See [Workspaces and roles](/docs/teams/workspaces).

### Can someone I share a profile with copy its cookies?

With effort, yes: they have the profile's data on their computer when they open it. Share only with people you trust. See [Permissions](/docs/teams/sharing#permissions).

## Automation

### Can I automate profiles?

Yes, three ways: the no-code [recorder](/docs/automation), the [window synchronizer](/docs/automation/synchronizer), and the [local API](/docs/local-api) with Puppeteer, Playwright or Selenium.

### Are the SDKs on npm and PyPI?

Not yet. See [SDKs](/docs/sdks) for how to install them.

### Does PassKeel solve CAPTCHAs?

No.

## Help

### Something isn't working. What do I send you?

A [support bundle](/docs/troubleshooting/support-bundle). Start with [Troubleshooting](/docs/troubleshooting).
