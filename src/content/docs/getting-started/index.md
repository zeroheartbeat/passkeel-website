---
title: 'Quick start'
slug: getting-started
description: 'From download to your first open profile in about ten minutes. Install PassKeel, create your account, add a proxy and open a profile.'
keywords: 'quick start install sign up first profile proxy setup begin tutorial'
---

PassKeel runs many separate browser profiles side by side on Windows. Each profile has its own cookies, storage, extensions, proxy and a consistent device identity (its *fingerprint*), and it opens in its own window of Keel, our Chromium-based browser. Next to your browser profiles, [Mails](/docs/mails) reads the mail of all your businesses, each account through its own network, and [Outreach](/docs/outreach) (Pro and up) writes to your leads from your own domain.

This page is the short version. Each step links to a page with the details.

## Before you start

- A computer with **Windows 10 or 11, 64-bit**.
- An e-mail address you can read now: you confirm your account by e-mail.
- Optional: one or more **proxies** (HTTP, HTTPS or SOCKS5) from a provider of your choice. PassKeel doesn't sell proxies. A profile works without one, but it then uses your own internet connection and IP address.

## 1. Install PassKeel

Get PassKeel from the Microsoft Store: use the **Download from the Microsoft Store** badge on the [download page](/download), or run `winget install --id 9NVJFL3XC41F --source msstore`. It installs for your Windows user only, so it doesn't ask for administrator rights, and the browser comes with it. The Store keeps PassKeel up to date.

Details: [Install PassKeel](/docs/getting-started/install).

## 2. Create your account

PassKeel opens on the sign-in page. Choose **Create a free account**, enter your e-mail address and a password, tick **I agree to the Usage policy** and choose **Create account**. Open the confirmation link we e-mail you; the app signs you in by itself. Bought a plan on [Pricing](/pricing) first? Create the account with the same e-mail address you entered at checkout; the plan is applied once you confirm it.

Every user has an account, Free included. The Free plan holds 5 profiles, with the anti-detect browser, proxies, extensions and Mails, and needs no card.

Details: [Create your account and sign in](/docs/getting-started/account).

## 3. Add proxies

This step is optional, but each account should have its own IP address. Open **Proxies**, choose **Add proxy**, then **One proxy…**. Paste the proxy in any common form, for example:

```
203.0.113.7:1080:user:pass
socks5://user:pass@203.0.113.7:1080
```

The fields fill in by themselves. Give the proxy a name you'll recognise, keep **Check it after adding** ticked, and choose **Add proxy**. The check shows whether it works, its IP address, location, network and speed.

Details: [Add and manage proxies](/docs/proxies/add).

## 4. Create and open a profile

Go back to **Browser profiles** and choose **New browser profile** (or press <kbd>N</kbd>). Only the name is required. Pick the proxy you just added, then choose **Create and open** (or press <kbd>Enter</kbd>).

PassKeel generates a complete, consistent fingerprint for the profile, and sets its time zone, language and location from the proxy's location. The profile opens in its own window, titled with the profile's name.

Details: [Your first profile](/docs/getting-started/first-profile).

## 5. Work, then close

Use the window like any Chrome window: sign in to your sites, install extensions, open tabs. When you're done, close the window or choose **Close** in the list. Next time, the profile continues where you left off, with its tabs.

While you're signed in, the profile is encrypted and uploaded so it's also available on your other computers. See [How cloud sync works](/docs/sync/how-it-works).

## Where to go next

- Learn the [profile list](/docs/getting-started/profile-list) and its [keyboard shortcuts](/docs/getting-started/keyboard-shortcuts).
- Create many profiles at once from a [template or an import](/docs/profiles/create).
- Understand each [fingerprint setting](/docs/profiles/fingerprint) and how a profile [matches its proxy](/docs/proxies/location).
- Share profiles with your team: [Workspaces and roles](/docs/teams/workspaces).
- Automate: the [local API](/docs/local-api) and [Puppeteer, Playwright and Selenium](/docs/automation/connect).

<div class="pk-note pk-info">

PassKeel keeps profiles separate and makes each one look like one ordinary, consistent computer. It doesn't make anyone "undetectable", and sites set their own rules about multiple accounts. Use it for legitimate work, within each site's terms and our [acceptable use policy](/aup).

</div>
