---
title: 'Introducing PassKeel: many browser profiles, each its own device'
description: 'PassKeel is a Windows app for running many isolated browser profiles, powered by Keel, our own Chromium-based engine. Here is what it does today and what it does not promise.'
date: 2026-11-05
tags: ['announcements', 'product']
---

Today we are opening up PassKeel, a Windows app for running many browser profiles side by side. If you manage several online stores, client social accounts, ad checks in different regions or test matrices, you know the problem: logins and cookies leak between accounts, and switching browsers, containers and proxies by hand is slow and error-prone.

PassKeel gives each account its own **profile**: its own storage, cookies, cache, extensions and proxy, and its own consistent device identity. You open a profile in one click, and it runs in its own browser window.

## Built on our own engine

Every profile runs in **Keel**, a Chromium-based browser we build ourselves (currently on Chromium 160). That matters for one reason: the settings a profile presents (user agent, Client Hints, screen, GPU, fonts, time zone, languages and more) are applied *inside the engine*, before the first page loads, in every frame and worker. They are not injected afterwards by an extension or by DevTools overrides, and attaching your automation scripts does not change them.

## What you get today

- **Browser profiles** with groups, tags, notes, templates, bulk actions, a 30-day trash, and import from CSV, Excel or another app's export.
- **Fingerprints** generated as one coherent device, matched to the browser version, and stable on every launch and every computer.
- **Proxies**: HTTP, HTTPS and SOCKS5, with names, checks (exit IP, location, ISP, latency) and time zone, language and geolocation that follow the proxy.
- **Encrypted sync** between your computers, on by default while you are signed in, with automatic hand-over: open a profile on your laptop and it is saved and closed on your desktop first.
- **Teams**: roles, seats, per-profile permissions, sharing with other accounts and transfers.
- **Automation**: a local API with Python and Node.js SDKs, Puppeteer, Playwright and Selenium connections, a no-code recorder with schedules, and a window synchronizer.

The Free plan includes 5 profiles with the anti-detect browser, proxies, extensions and Mails. Paid plans start at $7 a month for 50 profiles with encrypted sync and the local API; see [Pricing](/pricing).

## What we don't promise

We don't claim PassKeel makes anyone "undetectable", and we don't promise that sites won't block your profiles. What we do is keep profiles separate and make each one present a single, ordinary, consistent device. How you use multiple accounts is governed by each site's rules and by our [acceptable use policy](/aup), which forbids fraud, account takeover, spam, harassment and ban evasion for those purposes.

## Try it

[Get PassKeel for Windows](/download) from the Microsoft Store, create a free account in the app, and follow the [getting started guide](/docs/getting-started). Questions or problems: [contact us](/contact). We read everything.
