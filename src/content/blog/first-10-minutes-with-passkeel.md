---
title: 'Your first 10 minutes with PassKeel: install from the Store, first profile, first proxy'
description: 'New to PassKeel? A calm walk-through from the Microsoft Store to your first open profile, with a proxy, and what to check along the way.'
date: 2026-12-24
tags: ['proxies', 'guides']
---

You've heard that PassKeel keeps accounts apart in separate browser profiles, and you want to try it on your own computer. This post is for individuals starting from nothing: no account, no proxies, no idea yet which buttons matter. In about ten minutes you'll have PassKeel installed, an account, a proxy in your library and a first profile open in its own window.

You'll need three things: a Windows 10 (version 2004 or later) or Windows 11 computer, 64-bit; an e-mail address you can read right now; and, if you want one, a proxy from a provider of your choice. The proxy is optional. PassKeel doesn't sell proxies, and a profile works without one.

## Minute 1-2: install from the Microsoft Store

Go to the [download page](/download) and choose the **Download from the Microsoft Store** badge, then **Get** (or **Install**) in the Store. You can also search the Store app for **PassKeel**. If you prefer a terminal, this does the same:

```powershell
winget install --id 9NVJFL3XC41F --source msstore
```

A few things worth knowing, because they save questions later:

- **No administrator rights.** PassKeel installs for your Windows user only.
- **One install is everything.** The app, its background service and the Keel browser come together. You don't install Chrome, a runtime or anything else.
- **Updates are automatic.** The Store keeps PassKeel up to date in the background.

Open **PassKeel** from the Start menu. The first time, it prepares its browser behind the scenes. If you see "Getting the browser ready… You can create profiles in a moment.", give it a few seconds.

## Minute 2-4: create your account

Everyone who uses PassKeel has an account, on the Free plan too. You create it inside the app; there's no sign-up on the website.

1. On the sign-in page, under "New to PassKeel?", choose **Create a free account**.
2. Enter your **E-mail** and a **Password**. A meter shows the strength, and you need at least **Good**. Several unrelated words, or a password from your password manager, get there easily.
3. Tick **I agree to the Usage policy** (**Read** shows it in place) and choose **Create account**.

You'll see **Check your inbox**. Open the e-mail from PassKeel, choose the link, then **Confirm my e-mail address**. Keep the PassKeel window open: it notices the confirmation within a few seconds, shows "E-mail confirmed. Signing you in…" and signs you in by itself.

If nothing arrives, look in your spam folder, then use **Resend e-mail**. If you read mail on your phone, **Link won't open on this computer?** lets you paste the link into the app instead.

The Free plan needs no card. It holds 5 browser profiles, with the anti-detect browser, proxies, extensions and Mails. That's plenty for a first look.

<div class="pk-note pk-tip">

While you're in the account screens: two-step sign-in is worth turning on now. Open **Account**, find **Two-step sign-in** under **Security**, choose **Set up** and scan the QR code with your authenticator app. Save the 10 recovery codes it shows; they appear only once.

</div>

## Minute 4-6: add your first proxy

A proxy gives a profile its own IP address, so the sites you visit in that profile see the proxy's address instead of your home connection. If you're only separating, say, personal and hobby accounts on your own network, you can skip this step and come back later.

To add one:

1. Open **Proxies** (<kbd>Ctrl</kbd>+<kbd>2</kbd>) and choose **Add proxy**, then **One proxy…**.
2. Paste the proxy into **Paste a proxy (optional)**. Most common forms work, for example `203.0.113.7:1080:user:pass` or `socks5://user:pass@203.0.113.7:1080`. The fields below fill in by themselves.
3. Give it a **Name (optional)** you'll recognise, such as `Home country` or `London`.
4. Keep **Check it after adding** ticked and choose **Add proxy**.

The check connects through the proxy and shows its **IP address**, **Location**, **Network** and **Speed**. The location comes from a database on your computer, so looking it up sends nothing anywhere. If the database is still downloading, the location shows as Unknown for a little while.

If the check fails, it says why in plain words: "wrong password", "can't connect", "wrong type" and so on. Most first-time problems are a mistyped password or the wrong type (HTTP versus SOCKS5). PassKeel supports HTTP, HTTPS and SOCKS5.

Not sure which kind of proxy to buy? [Choosing proxies](/docs/proxies/choosing) compares datacenter, residential, ISP and mobile proxies without recommending a provider. For accounts you sign in to every day, a stable address (or a sticky session) usually works best.

## Minute 6-8: create your first profile

Go back to **Browser profiles** (<kbd>Ctrl</kbd>+<kbd>1</kbd>) and choose **New browser profile**, or press <kbd>N</kbd>. Only the name is required.

- **Name**: something you can search later, like `Personal shopping` or `Hobby forum`.
- **Device**: **Windows** or **macOS**, the system websites see. It defaults to your own computer's system and can't be changed later. On a Windows PC, leave it on Windows for the most consistent result.
- **Proxy**: pick the one you just added. The dialog reminds you: "Time zone, language and location follow the proxy." If you skipped the proxy step, leave it empty and the profile uses your own connection. You can also choose **Paste a new proxy** right here.
- **Group** and **Tags** are optional. Ignore them for now.

Choose **Create and open**, or press <kbd>Enter</kbd>.

You didn't set up a fingerprint, and you don't need to. PassKeel builds one consistent set of settings for each new profile that looks like one real computer: a browser identity that matches its Keel version, your screen's size and scale, a graphics card of the same family as yours, fonts that the claimed Windows version ships, and a time zone, languages and location taken from the proxy. If you want to know what a fingerprint is in the first place, [What a browser fingerprint is, in plain words](/blog/browser-fingerprint-in-plain-words) explains it.

## Minute 8-10: work in it, then close it

Before the window opens, PassKeel checks the proxy if it wasn't checked in the last five minutes. If the proxy doesn't work, the profile **doesn't open**, so your real IP address isn't exposed by accident. The row then shows a red **Didn't open** badge; click it to see the reason and the fix.

When the window opens, its title shows the profile's name in brackets. It's an ordinary Chromium window: sign in to your sites, open tabs, add extensions from the Chrome Web Store. Everything stays inside this profile. Create a second profile and sign in to a different account there, and the two never see each other's cookies.

When you're done, close the window or choose **Close** on the row. PassKeel saves the profile, and next time it continues where you left off, with the same tabs.

## What PassKeel doesn't do

It's better to know the limits on day one:

- **It isn't a VPN.** Your other apps and your normal browser still use your own connection. Only profiles with a proxy use that proxy.
- **It doesn't make you anonymous.** A consistent fingerprint and a separate IP keep profiles apart, but once you sign in to an account, that site knows it's you.
- **It doesn't change a site's rules.** If a site limits how many accounts one person may have, follow its rules. PassKeel is for accounts you're entitled to have.

## Where to go from here

A few next steps, once the first profile feels normal:

- If you use more than one computer, a plan with sync (Solo and up) encrypts each profile and makes it available on your other computers. The Free plan keeps profiles on this computer.
- Keeping work and home apart is the most common first use: see [Work and personal on one laptop, without the two ever mixing](/blog/work-and-personal-on-one-laptop).
- If the time zone or language doesn't look right, [Matching a profile to its proxy](/blog/matching-profile-to-proxy) explains the **Location warning** and **Match the proxy**.
- The full step-by-step version of this post lives in the [Quick start](/docs/getting-started).

## Getting started

Get PassKeel from the Microsoft Store on the [download page](/download), create your free account in the app, and open your first profile. Ten minutes from now, you'll have your first separate browser.
