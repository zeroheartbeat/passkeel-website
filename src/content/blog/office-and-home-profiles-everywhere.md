---
title: 'Office and home: the same profiles on every computer'
description: 'Working from an office PC and a home PC? How to carry your PassKeel profiles between them: signing in on a second computer, automatic sync, no needless downloads, signing out safely, and what happens if one profile was used in both places.'
date: 2026-12-06
tags: ['sync', 'guides', 'multiple computers']
---

A lot of people who run several browser profiles don't sit at one desk. You work from the office three days a week and from home the other two. Or you have a desktop at work and a laptop you take everywhere. Either way, you want the same profiles in both places: signed in to the same accounts, with the same tabs, the same proxy and the same device identity, without copying folders around on a USB stick.

That is what PassKeel's cloud sync is for. This post walks through the office-and-home routine from the first day, and the details that keep it safe: what happens when you sign in on a second computer, when uploads run, why a profile doesn't download again on the computer that last used it, why signing out waits for uploads, and what PassKeel does when the same profile was used in both places.

## Day one: sign in on the second computer

Install PassKeel on your home PC and sign in with the same account you use at the office. There's nothing to export or import, and nothing to turn on: sync is **on by default** while you're signed in, on Solo and every plan above it (Free keeps profiles on one computer).

Within about a minute, your profiles from the office appear in the list. Their names, groups, tags, notes, settings and proxies come across straight away. The profiles' files (cookies, storage, logins and so on) don't all download at once; each profile shows **In the cloud** until you open it, and downloads the first time you do. A home computer that only ever opens three of your thirty profiles only downloads those three.

Each person can use PassKeel on as many of their own computers as they like; computers don't count against your plan.

## What travels with a profile

A synced profile carries everything that makes it that profile: cookies, local storage and IndexedDB, saved logins, open windows and tabs (so "continue where I left off" works in both places), extension data, its proxy including the password, and every fingerprint setting. Its **PIN lock** and **hidden** state travel too, which matters for the [second half of this story](/blog/lock-and-hide-profiles-on-shared-computers).

The device identity stays the same on both computers, including the graphics card a profile reports, even when your home PC has different hardware from the office one. The [profiles on other computers](/docs/profiles/other-computers) page explains what does and doesn't change on different hardware.

Some things stay on each computer: the extension library (each computer installs extensions), templates, automation recordings and schedules, API keys and app settings. The full table is in [how cloud sync works](/docs/sync/how-it-works#what-is-synced).

## The daily routine: nothing to press

You don't press a sync button. PassKeel uploads:

- a new profile a few seconds after you create it;
- an open profile **when it closes cleanly**, because that's when its files are complete;
- anything still waiting, about once a minute, most recently used first.

After the first upload, only the parts of a profile that changed are sent, so most syncs are small. Profiles changed on your other computer arrive about once a minute, even with the PassKeel window closed.

So the routine is simply: work at the office, close your profiles when you're done, go home, open them. Each upload is encrypted on your computer before it leaves; [how encrypted sync works](/blog/encrypted-sync-and-hand-over) covers that, including the recovery trade-off we chose.

## Forgot to close a profile at the office?

It happens. You get home, open a profile, and PassKeel says it's open on another computer, naming it. A synced profile is open on one computer at a time, because two copies of a cookie database can't be merged safely.

Choose **Ask to close it there**. Because both computers are yours, the office PC closes the profile at once, saves it, uploads its changes, and the profile opens at home, usually within a minute. You don't need anyone at the office to do anything, as long as that PC is on and online.

If the office PC was switched off with the profile still open, it can't answer. After 10 minutes without word from it, PassKeel offers **Take over**, and the profile opens from its last uploaded version. Changes the office PC never uploaded aren't thrown away; more on that below. The [hand-over guide](/docs/sync/hand-over) has the details.

## No downloading what you already have

Here's a detail that saves time if your profiles are large. When you open a profile on the computer that last synced it, and nothing newer has been uploaded from anywhere else, PassKeel opens it straight away. It doesn't download the cloud copy over a copy it already has.

PassKeel checks this against its own record of what this computer last uploaded or downloaded, so it holds even after you've signed out and back in. If your home PC did upload something newer in the meantime, the office PC downloads that newer version when you open the profile, which is what you want.

## Signing out waits for uploads

Suppose you close a few profiles at the end of the day and sign out of PassKeel straight away. Those profiles' uploads may still be running or waiting for their turn.

Signing out handles this for you. Open profiles are closed and saved first (the button says **Close and sign out**), and then PassKeel finishes uploading the closed profiles that are due before it ends the session, waiting for up to two minutes in all. The changes you made at the office are in the cloud when you get home.

If you sign out of a computer you don't own, see [signing out of a shared or office PC](/blog/lock-and-hide-profiles-on-shared-computers#signing-out-of-a-shared-or-office-pc) for the option that removes your profiles from it.

## When one profile was used in both places

Hand-over keeps a profile open in one place at a time, so most people never see a conflict. One can still happen when the same profile changed on two computers without either seeing the other's changes. The two usual ways:

- you chose **Open offline** at home (the sync server couldn't be reached) while the office PC still had the profile;
- you used **Take over** at home, and later the office PC, which had unsynced changes, came back online.

PassKeel never picks a winner silently. The profile's status becomes **Two versions**, and its **Sync…** dialog says "This profile was changed on two computers. We kept both", and which version is in use. Choose **Use this computer's version instead** or **Use the other version instead**. The one you choose becomes current on every computer; the other stays in the versions list, so you can switch back. Not sure which is right? Open the profile and check what matters: are you signed in, are the right tabs there?

Separately, every upload becomes a version you can **Restore** from the same dialog. See [versions and conflicts](/docs/sync/versions).

## A few habits that help

- **Close profiles before you leave.** It's not required, thanks to hand-over, but it means the upload happens while you're still at that computer.
- **Use Open offline only when you're sure** no other computer has the profile. It's there for when the internet is down, and it's the main way to end up with two versions.
- **Keep the office PC online** if you tend to leave profiles open there, so it can answer a hand-over request.
- **Keep a profile on one computer** if it must never leave it: turn off **Sync this profile** in its **Sync…** dialog, and its status becomes **Only on this computer**.

PassKeel also works offline with profiles already on a computer, as long as it reached its service within the last 72 hours.

## Next

Carrying profiles everywhere also means they're on more computers, and an office PC isn't always private. The companion post covers that side: [locking, hiding and signing out](/blog/lock-and-hide-profiles-on-shared-computers). Setting up a new machine? There's a [checklist for a new work computer](/blog/new-work-computer-checklist).
