---
title: 'One family PC: keeping each person''s accounts their own'
description: 'How a household that shares one Windows PC can keep everyone''s logins separate with PassKeel: own accounts, PIN locks, hidden profiles and signing out.'
date: 2026-12-16
tags: ['security', 'guides']
---

Plenty of homes have one computer that everybody uses. A partner pays the bills on it, a grown-up son checks his bank and his university e-mail, a flatmate runs a small online shop in the evenings. Each of them stays signed in to their own sites, and sooner or later someone opens the browser and lands in someone else's inbox.

This post is for households like that. It shows how to set up PassKeel so that each person's logins stay theirs on a shared PC, which protection to use for which risk, and where the limits are. Nothing here is about watching or controlling other people. It's about giving everyone their own space on a computer you share.

## Start with Windows, if you can

The strongest separation a family PC has comes from Windows itself: **one Windows account per person**. PassKeel installs for your Windows user only, needs no administrator rights, and keeps its data in that user's own folder. So if each person signs in to Windows as themselves and installs PassKeel from the Microsoft Store, each of them has a completely separate PassKeel, with its own profiles, settings and sign-in.

If your household can do this, do it. Give administrator rights only to the people who look after the computer, and lock Windows when you walk away (Windows key + L). Everything below still helps, but it builds on this.

Many families, though, share a single Windows login. The rest of this post is mainly for them.

## One PassKeel account per person

Everyone who uses PassKeel has a PassKeel account, and the Free plan needs no card. It includes up to **5 profiles** per account, with proxies, extensions and PIN locks; encrypted sync starts with Solo. For most people at home, five separate profiles (bank, e-mail, shopping, work, and one spare) is plenty.

So the simple rule is: **each person creates their own account** in the app, with **Create a free account** on the sign-in page, and signs in with their own e-mail address and password.

Why separate accounts rather than one shared one? Because PassKeel keeps accounts apart for you. When you choose **Sign out** at the bottom of the menu, the app puts it this way: "Your profiles stay on this computer but are hidden until you sign in again. Anyone who signs in here with another account can't see them." Each profile belongs to one account. When your partner signs in to their account on the same PC, they see their profiles, not yours.

Signing out also closes your open profiles and saves them first (**Close and sign out**), so you don't leave a session running for the next person.

Turn on **Two-step sign-in** (**Account**, under **Security**) as well. Then even someone who has watched you type your password still can't sign in to your account on another computer without the code from your phone.

## Why one shared account doesn't separate people

It's tempting to set up one PassKeel account for the whole family and give everyone a profile. That works for convenience, but it doesn't keep people apart.

PassKeel's protections use **one account PIN**: a 6-digit PIN that, in the app's words, "opens every locked profile and shows hidden ones, on all your computers." Within one account, anyone who knows that PIN can open every locked profile. There's no "Mum's PIN" and "Dad's PIN". If the point is that each person's accounts stay theirs, each person needs their own PassKeel account and their own PIN.

A shared household account can still make sense for things that really are shared, such as a joint streaming service. Keep those there, and keep personal logins in personal accounts.

## Lock with PIN for the profiles that matter

Inside your own account, some profiles matter more than others. Your bank or your shop's admin page shouldn't open just because someone clicked on it.

Open the profile's editor, go to the **Security** tab and turn on **Lock with PIN**. Its cookies and saved logins are encrypted, and opening it needs your PIN. PassKeel asks you to **Create your PIN** the first time; you can also set or change it under **Settings > Security**. The PIN is checked on your computer and never sent to PassKeel's servers.

After you enter it, PassKeel doesn't ask again for **5 minutes**, so you can open a couple of locked profiles in a row. That window ends early when you lock Windows, sign out or close the PassKeel window.

Guessing doesn't get far either. After the 5th wrong PIN in a row there's a wait before the next try, growing to 5 minutes, and after 10 wrong tries the PIN is turned off on that computer until it's reset with your account password. If you forget it yourself, **Forgot PIN?** and your account password set a new one, and nothing is lost.

## Hide for profiles whose names are private

Sometimes the name of a profile says more than you'd like: a job search, a medical portal, a surprise you're planning. On the same **Security** tab, turn on **Hide**. It "leaves the list, search and the API until you show hidden profiles."

To see hidden profiles, choose **⋯ > Show hidden profiles…** and enter your PIN. They go out of sight again on their own when Windows locks, after 10 minutes without use, when you sign out and when PassKeel closes. If you're about to hand the computer over, **Hide hidden profiles now** under **Settings > Security** does it at once.

The app is honest about the limit, and so are we: "Hiding isn't encryption: it only keeps the profile out of sight. Lock it with your PIN to protect its data." For anything private, use both.

## Close when idle, for the times you forget

Everyone leaves the computer in a hurry now and then. A locked profile that's still open is open. **Close when idle**, also on the **Security** tab, closes a profile nobody is using after 5, 15 (the default), 30 or 60 minutes, or a time you choose. A minute before, a notice offers **Keep open**. With a lock, that means the profile needs your PIN again the next time.

## Sharing something on purpose

Sometimes you do want a family member to use one of your profiles, for example the account for the household's electricity supplier. Rather than handing over the password, you can share the profile with their PassKeel account: choose **Share…**, add their e-mail address and leave the permission at **Open**. The profile needs to be synced to be shared, so this needs Solo or a plan above it. The other person can then open it from their own account, and you can stop sharing later.

The app gives a fair warning here: "Anyone who can open a profile can, with effort, copy its cookies. Share only with people you trust." Within a family that's usually fine, but it's worth knowing. The [sharing guide](/docs/teams/sharing) has the details.

## What this setup can't do

To be clear about the limits:

- **It isn't parental control.** PassKeel doesn't filter sites or limit screen time. Use the tools Windows and your router offer for that.
- **The same Windows login is a weaker wall.** If everyone uses one Windows account, anything running as that user can reach the same files and keys. Locks protect against a person at the keyboard, not against malware. Separate Windows accounts are better.
- **An open profile at an empty desk is open.** Lock Windows when you step away.
- **It isn't a VPN** and doesn't make anyone anonymous. It keeps cookies and logins apart.

## A setup for a shared family PC

1. If you can, give each person their own Windows account. Otherwise share one, and use the steps below.
2. Each person creates their own PassKeel account and turns on two-step sign-in.
3. Each person creates their PIN under **Settings > Security**.
4. Lock the profiles that hold money or private mail; hide the ones whose names are private, and lock those too.
5. Turn on **Close when idle** for locked profiles.
6. When you're done, **Sign out**, or at least lock Windows.

For more on the same protections, see [lock, hide and sign out on shared computers](/blog/lock-and-hide-profiles-on-shared-computers), [keeping work and personal browsing apart on one laptop](/blog/work-and-personal-on-one-laptop) and the docs on [PIN-locked and hidden profiles](/docs/profiles/protection).

## Getting started

PassKeel is free to start, and the Free plan includes 5 profiles. [Get it from the Microsoft Store](/download), create your account, and make your first profile. Then show the others in the house how to do the same, so each of you has a space of your own.
