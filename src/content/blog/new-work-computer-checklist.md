---
title: 'A checklist for setting up PassKeel on a new work computer'
description: 'Moving to a new office PC, adding a home computer or retiring an old laptop? A short checklist: what comes across by itself, what to set up again on each computer, and how to leave the old one clean.'
date: 2026-12-06
tags: ['guides', 'sync', 'multiple computers']
---

New computers arrive at awkward times: a replacement office PC, a laptop for working from home, a second desk at a client's site. With cloud sync, most of your PassKeel setup comes across by itself. A few things are deliberately kept per computer, and an old computer should be left clean. Here's the checklist we'd follow.

## On the new computer

**1. Install PassKeel.** [Get it from the Microsoft Store](/download) (or with winget). It includes the Keel browser engine, so there's nothing else to fetch. The [install guide](/docs/getting-started/install) covers the details.

**2. Sign in with your usual account.** Not a new one: each profile belongs to one account, and only that account's profiles come across. If you've turned on two-step sign-in, have your authenticator app ready.

**3. Let your profiles arrive.** Sync is on by default while you're signed in. Within about a minute your profiles appear; **⋯ > Check for new profiles** fetches them now if you're impatient. Each shows **In the cloud** until you first open it, then downloads, so you only download the profiles you actually use on this computer.

**4. Check your PIN works.** Your account PIN is the same on every computer, and locked and hidden profiles stay locked and hidden here too. Open one locked profile to confirm, and use **⋯ > Show hidden profiles…** if you need the hidden ones. See [PIN-locked and hidden profiles](/docs/profiles/protection).

**5. Add your extensions again.** The extension library, and which extensions each profile uses, are kept per computer, so install them here and give them to the profiles that need them. The extensions' own data (their settings inside each profile) does sync. See [extensions](/docs/profiles/extensions).

**6. Recreate what's per computer.** Templates, automation recordings and schedules, local API keys and app settings don't sync. If you use the local API from scripts on this computer, create a new API key here rather than copying one.

**7. Check the screen and graphics.** A profile keeps its screen size and the graphics card it reports wherever it opens. If you'll mostly use a profile on this computer and its monitor is a different size, **Fit this monitor** on the profile's Fingerprint tab adopts this monitor and changes nothing else. On a laptop with two graphics cards, set **Settings > Browser > Graphics processor** the same way as on your other computer. [Profiles on other computers](/docs/profiles/other-computers) explains why.

**8. Turn on Close when idle for sensitive profiles** you'll use at this desk, so a profile left open at an empty desk closes and, if it's locked, locks again. More in [lock, hide and sign out](/blog/lock-and-hide-profiles-on-shared-computers).

## Your first day with two computers

Open a profile on the new computer while it's still open on the old one, and PassKeel says so and offers **Ask to close it there**. Between computers of your own account, the other one saves, uploads and hands the profile over at once. After that, the routine is simply to close profiles when you leave one computer and open them at the other. The [office and home guide](/blog/office-and-home-profiles-everywhere) walks through it, including what happens if a profile ends up with two versions.

## Leaving the old computer clean

If the old computer is going back to IT, to a colleague or to the recycling:

**1. Close your profiles** on it, so their last changes upload.

**2. Check everything is synced.** Profiles you kept **Only on this computer** are not in the cloud. Turn on **Sync this profile** in their **Sync…** dialog if you want to keep them.

**3. Sign out and remove your profiles.** Choose **Sign out** and tick **Also remove this account's profiles from this computer**. PassKeel warns you if any profile was never synced, since that one would be lost, and finishes the uploads that are due before it signs out. Synced profiles come back on any computer where you sign in.

**4. Already gave it away?** From any other computer, **Account > Computers** lists the computers signed in to your account. **Sign out** next to the old one ends its sessions and releases the profiles it had open.

## Housekeeping

- **Account > Computers** is worth a glance now and then; sign out anything you don't recognise or no longer use, and change your password if in doubt.
- Computers don't count against your plan, so there's no need to retire one to add another.
- Check your sync sizes if the new computer is on a slow connection: [keeping profile sync small](/blog/keeping-profile-sync-small) explains what's left out and how to choose more.
