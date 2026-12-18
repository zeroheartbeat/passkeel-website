---
title: 'Freelancing for several clients: one profile per client for their Google and Microsoft accounts'
description: 'If clients give you their own Google Workspace or Microsoft 365 accounts, a separate PassKeel profile per client ends the account-switcher mix-ups.'
date: 2026-12-12
tags: ['guides', 'security']
---

If you freelance, you probably collect accounts the way other people collect loyalty cards. One client puts you in their Google Workspace, so you get an address at their domain. Another adds you to their Microsoft 365 tenant for Teams and SharePoint. A third only shares a Google Drive folder with your own Gmail. And somewhere in all that is your own business mail, your invoicing tool and your personal accounts.

This post is for designers, developers, writers, consultants and virtual assistants who work this way. It shows a simple setup in PassKeel: one browser profile per client, so each client's accounts live in their own space and never mix with anyone else's.

## The problem with one browser and many accounts

Google and Microsoft both let you sign in to several accounts in one browser. It works until it doesn't:

- **The wrong account opens.** You click a link to a client's document and it opens as your other account, which has no access. You request access from yourself, or switch, or open it in a private window.
- **"Sign in with Google" picks the wrong one.** A client's tool offers to sign you in with the account it saw last, which may be another client's.
- **Microsoft tenants get tangled.** Teams, Outlook on the web and SharePoint each remember a tenant, and moving between two clients means signing out and back in, sometimes with a fresh 2FA prompt every time.
- **Files land in the wrong place.** Downloads, the "recent files" list and browser history mix every client together, and so does anything you paste or upload by mistake.

None of this is dramatic, but it costs a few minutes many times a day, and the last point can cost a client's trust.

## One profile per client

A PassKeel **profile** is a separate browser with its own cookies, history, saved logins, extensions and proxy. What you do in one profile never shows up in another. So the fix is plain: give each client a profile and sign in to that client's accounts only there.

To create one, open **Browser profiles** and choose **New browser profile** (or press <kbd>N</kbd>). Only the name is required. A few choices are worth making from the start:

- **Name** it so you can search it, for example `Client – Acme` or `Acme (M365)`.
- **Group**: one group per client works well if a client needs more than one profile, for example one for their Workspace and one for a shop back end they gave you. Otherwise use a group such as `Clients` and keep personal profiles in another.
- **Tags**: as many as you like, for example `google`, `m365`, `retainer`.
- **Proxy**: most freelancers don't need one. Without a proxy, a profile uses your own connection, which is what your clients' sign-in systems already know. Use a proxy only when a client asks you to connect from an address they gave you.

Then choose **Create and open**, sign in to that client's Google or Microsoft account in the window that opens, and you're done. Next time, that profile opens already signed in, and every other profile stays out of it.

## Small things that save time every day

**Start pages.** On the profile's **General** tab, under **When it opens**, the default is **Continue where I left off**: you get back the tabs from last time. If you prefer a fixed set, choose **Open start pages** and list them, one per line: the client's mail, calendar, a project board and a shared drive folder. Every time you open that client, the same pages are there.

**Notes.** A profile's notes show when you hover its name in the list. Use them for what you'd otherwise search your mail for: who your contact is, which project you're on, the day the contract ends. Don't put passwords there; your accounts' own sign-in and 2FA stay as the client set them up.

**Extensions per client.** Some clients ask you to use their password manager or a time tracker. Add it to the **Extensions** library once and assign it to that client's profile or group, so it loads there and nowhere else. A client's password manager then only ever sees that client's sites.

**Search.** Press <kbd>/</kbd> or <kbd>Ctrl</kbd>+<kbd>F</kbd> on the Browser profiles screen and type part of a name, note or tag. With fifteen clients, that beats scrolling.

## Keeping client accounts safe on your computer

Clients trust you with access to their systems. A few habits help you deserve it:

- **Lock profiles with real access.** Turn on **Lock with PIN** on a profile's **Security** tab. Its cookies and saved logins are encrypted, and opening it needs your PIN. After you enter it, PassKeel doesn't ask again for 5 minutes, so it doesn't get in the way when you open several. Use it for admin accounts, billing access and anything with money behind it.
- **Hide what others shouldn't see.** If someone else uses your computer now and then, hidden profiles don't show in the list until you enter your PIN. See [Lock and hide profiles on shared computers](/blog/lock-and-hide-profiles-on-shared-computers).
- **Follow the client's rules.** If a client requires a managed device or a company VPN to reach their systems, a browser profile doesn't change that. PassKeel keeps accounts apart on your computer; it doesn't replace the client's own security.

## When a project ends

This is where separate profiles pay off a second time. When a contract ends:

1. Sign out of the client's accounts in that profile, and tell the client so they can remove your access on their side.
2. Select the profile and choose **Move to trash**. It can be restored for 30 days if the client comes back with a small fix.
3. When you're sure, choose **Delete forever** in the trash. Its cookies, logins and browsing data are erased from your computer and, if you use sync, from your account's cloud too.

No stray cookies in your everyday browser, no old client tabs in your history, no "which account was that" six months later.

## What PassKeel doesn't do

To be clear about the limits: PassKeel doesn't store or fill in your clients' passwords, doesn't manage their 2FA, and isn't a VPN. It doesn't hide you from a client's sign-in system, and you shouldn't want it to: the client should always know who is using their account. It simply keeps each client's sessions in their own browser, so the account you're signed in to is always the one you meant.

## How many profiles do you need?

Count your clients, add one or two for yourself, and compare with [Pricing](/pricing). The Free plan holds 5 profiles, which already covers a freelancer with three or four regular clients; Solo holds 50 and adds encrypted sync. Every plan has the anti-detect browser, proxies, extensions and Mails.

If you also want to keep your own work and personal browsing apart on the same laptop, [Work and personal on one laptop](/blog/work-and-personal-on-one-laptop) walks through that side.

## Getting started

[Download PassKeel](/download) from the Microsoft Store, then follow [Your first profile](/docs/getting-started/first-profile). Make one profile for the client whose account switching annoys you most, and see how the week goes.
