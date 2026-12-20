---
title: 'Lost or replaced laptop: getting every profile back on a new computer'
description: 'Your laptop was lost, stolen or simply died. What to do first, how your PassKeel profiles come back on a new computer, and how to prepare before it happens.'
date: 2026-12-20
tags: ['sync', 'security', 'guides']
---

A laptop goes missing on a train. Or it falls off a desk, or it just won't start one morning. Your browser profiles were on it: the shop you run on the side, your freelance clients' accounts, your personal e-mail and bank. What now?

This post is for individuals who use PassKeel on their own laptop. It covers three things: what to do in the first hour if the laptop was lost or stolen, how to get every profile back on a new computer, and what to set up today so that a lost laptop is an annoyance, not a disaster.

One honest point up front. Getting profiles back depends on **cloud sync**, which is on every plan from Solo up. The Free plan has no sync: its profiles stay on the computer they were made on, and if that computer is gone, so are they. More on that below.

## If the laptop was lost or stolen: the first hour

Start with the account, not the profiles. Use any other computer with PassKeel, or the new one once it's installed.

1. **Sign the lost laptop out.** Open **Account > Computers**. Each computer shows its name, system, graphics and when it was last seen. Choose **Sign out** next to the missing laptop. This ends its sessions and releases the profiles it had open, so they can open elsewhere.
2. **Change your password.** Under **Account > Security**, choose **Change password** and tick **Sign out all other computers**. Your profiles stay encrypted with the same keys; only the password that unlocks them changes.
3. **Turn on two-step sign-in** if it isn't on yet. It adds a 6-digit code from an authenticator app when anyone signs in on a new computer.

Signing a computer out isn't a remote wipe. Files already on that laptop's disk stay there. What protects them is what you set up beforehand: Windows' own disk encryption and sign-in, and PassKeel's PIN lock. A profile with **Lock with PIN** turned on has its cookies and saved logins encrypted, so a copy of its files is useless without your PIN.

If a profile held something sensitive and wasn't locked, assume someone could use its sessions. Sign out of that site from another device where the site allows it, and change the site's password.

## Getting your profiles back on the new computer

This part is short, because sync does the work.

1. Install PassKeel from the Microsoft Store on the new computer. One install includes the browser; you need nothing else.
2. Sign in with your e-mail address and password (and the code from your authenticator app, if two-step sign-in is on).
3. PassKeel adds the profiles you synced. It says so: "Signed in. 12 profiles from your other computers were added." (with your own number).

The profiles appear in the list straight away, with the status **In the cloud**. Each one's files download the first time you open it here, so you don't wait for everything at once.

Each profile comes back with:

- its cookies, local storage and saved logins, so you stay signed in to most sites,
- its open windows and tabs,
- every fingerprint setting, its notes, tags and group,
- its proxy, including the password (added to this computer's proxy library),
- its PIN lock and hidden state.

The full list is on [How cloud sync works](/docs/sync/how-it-works).

### The same device, on different hardware

Your new laptop probably has a different graphics card or screen. A profile keeps its own identity wherever it opens, including the graphics card it reports, so sites see the same device as before. If the new graphics card is from another maker, PassKeel tells you so: the profile still shows its old graphics card to websites, but drawings come from the new hardware and come out a little different, much as after a driver update.

If the new screen is a different size, choose **Fit this monitor** on the profile's **Fingerprint** tab. It adopts this monitor's size and scale and changes nothing else. Details are in [Profiles on other computers](/docs/profiles/other-computers).

### A few things to set up again

Some things belong to a computer, not to a profile, so they don't travel:

- **Extensions.** The extension library and which extensions each profile uses are kept per computer. Extension data (an extension's settings) is synced, so once you add the extension again, its settings are back.
- **Templates**, **automation recordings and schedules**, **API keys** and app settings.
- **Offline data of a few large web apps.** To keep uploads small, the big offline databases of apps such as Gmail, Slack or WhatsApp Web aren't synced. Their cookies are, so you usually stay signed in, but some sites keep the sign-in in that data, and you may need to sign in to them again.

### Mail comes back too

If you use **Mails**, each mail account's settings, including its sign-in and proxy, sync like profiles, so the accounts work on the new computer straight away. The mail itself comes from the mail server, so the first download can take a while with several large mailboxes. Since PassKeel 2.5.1, your browser profiles open at once while mail downloads, and the **Mails** item in the menu shows **Syncing** until it's done.

Accounts set to **Only on this computer** don't follow you; add those again.

## What you might lose

Sync uploads a profile when it closes cleanly, and anything not uploaded yet about once a minute. So a lost laptop costs you the changes made since a profile was last uploaded. In practice that's usually the session that was open when the laptop disappeared.

Two cases need a moment's thought:

- **Profiles set to Only on this computer.** They never reached the cloud, by your choice. If the laptop is gone, they're gone. Treat that setting as "I accept losing this".
- **Free plan profiles.** No sync means no copy elsewhere. An encrypted export of a whole profile is planned, but today there's no way to back one up outside sync.

If something went wrong after the move, for example a profile came back signed out, open its **Sync…** dialog. Under **Versions**, PassKeel keeps 5 earlier versions of each synced profile, and **Restore** makes one the current version on every computer. See [Versions and conflicts](/docs/sync/versions).

## A replaced laptop is easier

When you're moving to a new laptop and the old one still works, do it in this order:

1. On the old laptop, close your profiles, then choose **⋯ > Sync all** to upload anything that isn't in the cloud yet. Check the **Status** column: you want **Synced** everywhere, apart from profiles you deliberately keep **Only on this computer**.
2. Decide about those. If you want one on the new laptop, open its **Sync…** dialog and turn **Sync this profile** on, and let it upload.
3. Sign in on the new laptop and open a few profiles to check they're as you left them.
4. On the old laptop, choose **Sign out** and tick **Also remove this account's profiles from this computer**. PassKeel warns you if any profile was never synced, since those would be lost. Confirm with **Remove and sign out**.

Our [checklist for a new work computer](/blog/new-work-computer-checklist) goes through the same move in more detail.

## Prepare today, in ten minutes

The time to think about a lost laptop is before it's lost:

- **Keep sync on** for every profile you couldn't bear to rebuild. It's on by default while you're signed in, on Solo and up.
- **Turn on two-step sign-in** and save the 10 recovery codes in your password manager, not on the laptop alone. If you lose your phone, a recovery code works on the password reset page.
- **Lock the profiles that matter** with your PIN: banking, payment and client accounts with money on them. See [PIN-locked and hidden profiles](/docs/profiles/protection).
- **Turn on Windows disk encryption** and a Windows sign-in. PassKeel protects its own secrets, but it isn't full-disk encryption.
- **Glance at Account > Computers** now and then, and sign out any computer you no longer use.

## What PassKeel can't do

PassKeel can't find your laptop or wipe it from afar. It isn't a VPN or a backup of your whole computer: your documents and photos need their own backup. And it can't sign you out of a site for you; that's on each site's own security page. What it can do is bring your browser profiles back, signed in and looking like the same device.

## Getting started

Get PassKeel from the Microsoft Store on the [download page](/download), sign in, and check that your important profiles show **Synced**. If you're on Free and want this safety net, the [pricing page](/pricing) shows which plans include sync. For how sync and hand-over work underneath, read [How encrypted sync and hand-over work](/blog/encrypted-sync-and-hand-over).
