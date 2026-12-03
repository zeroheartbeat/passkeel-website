---
layout: ../../layouts/DocsLayout.astro
title: FAQ
description: Short answers to common questions about PassKeel.
---

## General

**What is PassKeel?**
A Windows app for running many isolated browser profiles side by side. Each profile has its own storage, cookies, proxy, extensions and consistent device identity, and runs in Keel, our Chromium-based browser.

**Who is it for?**
Agencies managing client accounts, e-commerce sellers with several stores, ad verification teams, QA and web developers testing across regions, data teams automating within site terms, and people who want to keep identities separate.

**Does it make me undetectable or prevent bans?**
No, and no product can honestly promise that. PassKeel keeps profiles separate and makes each one a consistent, ordinary device. Sites decide their own rules about multiple accounts; follow them and our [acceptable use policy](/aup).

**Which systems are supported?**
Windows 10 and 11, 64-bit. macOS and Linux are planned without a date.

**Is there a web version or a web account page?**
No. PassKeel is a desktop app, and you sign in inside it. See [Account and sign-in](/account).

## Profiles and fingerprints

**Can I open a profile on a different computer?**
Yes. A profile keeps its identity, including its GPU identity, on any of your computers running the same operating system family. If the GPU differs, PassKeel warns you that drawing read-backs (canvas, WebGL, WebGPU) come from the new GPU.

**Can a profile claim a different browser?**
A profile can present as Google Chrome (default) or Microsoft Edge. Its version always equals the Keel engine version it runs on.

**Can I edit the fingerprint by hand?**
Yes. Every value can be generated, taken from this computer, or set manually, except the browser version and the operating system family. An advanced JSON editor validates as you type.

**How many profiles can I keep open?**
It depends on memory: today a typical open profile uses roughly 600 MB. PassKeel shows CPU and memory use for each open profile, and can close idle profiles for you.

## Proxies

**Do you sell proxies?**
No. Bring proxies from any provider: HTTP, HTTPS or SOCKS5. SOCKS4 isn't supported.

**What happens if my proxy goes down?**
The profile's traffic fails rather than going direct. If a proxy check fails at launch, the profile doesn't open unless you override.

## Sync and security

**Is sync on by default?**
Yes, while you are signed in. Set a profile to "Only on this computer" to keep it local.

**Who can read my synced profiles?**
Profiles are encrypted on your computer before upload. To allow e-mail password resets, the service holds a sealed recovery copy of your account key, kept apart from the database. See [Security](/security).

**What if I forget my password?**
Choose **Forgot password?** in the app. You get a single-use link by e-mail; your synced profiles stay usable. All your sessions end and you get a notice by e-mail.

**What does the app send besides sync?**
One launch ping with a random install ID, the app version and the Windows version. Details and how to turn it off: [Telemetry](/telemetry).

## Plans

**How much does it cost?**
Free for 3 profiles. Solo ($9/month) and Team ($49/month) are coming soon. See [Pricing](/pricing).
