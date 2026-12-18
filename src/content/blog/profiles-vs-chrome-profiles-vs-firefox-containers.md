---
title: 'Browser profiles vs Chrome profiles vs Firefox containers: what is actually separated'
description: 'Chrome profiles, Firefox containers and PassKeel profiles all promise separation. Here is what each one really keeps apart, and what it shares.'
date: 2026-12-13
tags: ['explainer', 'fingerprints']
---

If you have ever wanted two Google accounts, or work and personal, or your own browsing and a family member's, kept apart in one browser, you have probably met at least one of these: **Chrome profiles**, **Firefox containers**, or a profile manager such as PassKeel. All three are called "separate". They don't separate the same things.

This post is for anyone choosing between them. It explains, in plain words, what each one keeps apart, what it still shares, and which one fits which job. Often the free tool you already have is enough. Sometimes it isn't, and it helps to know why.

## The layers a browser can separate

Think of your browsing as layers, from the most visible to the least:

1. **Logins and cookies**: who a site thinks you are right now.
2. **Site storage and cache**: the data sites keep in your browser (local storage, IndexedDB, cached files).
3. **History, bookmarks and saved passwords**: your own records.
4. **Extensions and settings**: the tools that run on every page you visit.
5. **Device identity (the fingerprint)**: what your browser tells sites about the computer: browser version, operating system, screen, graphics card, fonts, languages, time zone and more.
6. **Network identity**: the IP address sites see, and the location it points to.

Each tool below separates some of these layers and shares the rest. That is the whole difference.

## Chrome profiles

A Chrome profile is its own folder inside Chrome's data. Each profile has its own:

- cookies and logins,
- site storage and cache,
- history, bookmarks and saved passwords,
- extensions and settings.

That covers layers 1 to 4, and it's good separation for everyday use. You can be signed in to a different Google account in each profile, and an extension you install in one profile doesn't run in the others.

What Chrome profiles **share**:

- **The device identity.** Every profile runs the same Chrome on the same computer, so it reports the same browser version, screen, graphics card, fonts and time zone. To a website, two profiles look like the same computer.
- **The network.** All profiles use the same internet connection and the same proxy setting, so sites see the same IP address from all of them.

So Chrome profiles are good at "my accounts shouldn't get mixed up". They are not built for "these should look like two different people or devices".

## Firefox containers

Firefox's containers come from Mozilla's **Multi-Account Containers** add-on. A container is a coloured tab type inside one Firefox profile. Each container has its own:

- cookies and logins,
- site storage and cache.

That's layers 1 and 2. You can have a "Work" and a "Personal" tab side by side in the same window, each signed in to a different account. For quickly switching between two logins on the same site, this is very convenient.

What containers **share**, because they all live in one Firefox profile:

- **History, bookmarks and saved passwords.** Your history mixes every container together.
- **Extensions and settings.** Every extension sees every container.
- **The device identity.** Same browser, same computer, same fingerprint.
- **The network**, by default. The add-on can route a container through Mozilla VPN if you subscribe to it; otherwise every container uses the same connection.

Containers are the lightest of the three: great for keeping a few logins apart, but they separate less than a Chrome profile does. (Firefox also has full profiles, under `about:profiles`, which separate roughly what Chrome profiles do.)

## PassKeel profiles

A PassKeel profile is a separate browser. Each one opens in its own window of Keel Engine, our build of Chromium 160, and has its own:

- cookies and logins,
- site storage and cache,
- history and saved passwords,
- extensions,
- **device identity**: a complete, consistent fingerprint (browser version, operating system, screen, graphics card, fonts, languages, time zone and the rest, chosen together so they match),
- **proxy**, if you give it one, with the time zone, languages, geolocation and WebRTC set to match the proxy's location.

That covers all six layers. Two PassKeel profiles on one laptop look to websites like two different computers. The fingerprint settings are applied inside the browser engine before the first page loads, not by an extension or an injected script. See [Fingerprint settings](/docs/profiles/fingerprint) for every option.

PassKeel also adds things the other two don't have:

- **Lock with PIN** and **Hide**, so a profile on a shared computer needs your PIN to open, or doesn't show in the list at all. See [Lock and hide profiles](/blog/lock-and-hide-profiles-on-shared-computers).
- **Sync between your computers**, encrypted on your computer before upload, with each profile open on one computer at a time. A profile can also be kept **Only on this computer**.
- **Sharing with a team** without handing over passwords.

## Side by side

| Layer | Chrome profiles | Firefox containers | PassKeel profiles |
|---|---|---|---|
| Logins and cookies | Separate | Separate | Separate |
| Site storage and cache | Separate | Separate | Separate |
| History and saved passwords | Separate | Shared | Separate |
| Extensions | Separate | Shared | Separate |
| Device identity (fingerprint) | Shared | Shared | Separate |
| IP address / proxy | Shared | Shared (VPN option) | Per profile, if you add a proxy |

## Which one do you need?

**You just want two Google accounts without the account picker getting confused.** A Chrome profile or a Firefox container is enough. Use what you already have.

**You want work and personal fully apart, including extensions and history.** Chrome profiles or PassKeel. PassKeel adds a PIN lock and hiding, which helps on a computer other people use. Our post on [work and personal on one laptop](/blog/work-and-personal-on-one-laptop) walks through that setup.

**You manage accounts for different clients, or test a site from different countries and devices.** Here the shared fingerprint and IP of the free tools matter. Sites see one computer signing in to many accounts, and for client work that can trigger security checks or "new device" alerts. Give each account a PassKeel profile with its own fingerprint and, where it makes sense, a proxy in the right location. See [Matching a profile to its proxy](/blog/matching-profile-to-proxy).

Whatever you choose, use it for accounts you are entitled to have. Separate profiles keep your own accounts tidy and private from each other. They are not a way around a site's rules on how many accounts one person may have; follow those rules.

## What none of them do

A few honest limits, so nothing surprises you:

- **None of them is a VPN.** Without a proxy or VPN, every profile in every tool uses your own internet connection and IP address. PassKeel doesn't sell proxies.
- **None of them makes you anonymous.** Sites combine many signals, including how you behave and the reputation of your IP address. A separate fingerprint keeps profiles apart; it doesn't hide who you are if you sign in with your own name. More in [Browser fingerprints: why consistency beats randomness](/blog/fingerprint-consistency).
- **Signing in links things.** If you sign in to the same account in two profiles, the site knows they belong together, whatever tool you use.

## Getting started

PassKeel is free for 5 profiles, with proxies and extensions. Install it from the Microsoft Store on the [download page](/download), choose **New browser profile**, give it a name, and open it. To see the device a profile claims, open its editor and choose **Fingerprint**; to add a proxy, see [Add proxies](/docs/proxies/add).

If you already use Chrome profiles, you don't have to give them up. Many people keep their everyday browsing in Chrome and use PassKeel only for the accounts that need to stay truly separate.
