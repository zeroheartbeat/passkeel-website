---
title: 'How cloud sync works'
nav: 'How sync works'
slug: sync/how-it-works
description: 'What PassKeel syncs, how it is encrypted (and the recovery trade-off), when uploads happen, plan limits, keeping a profile on one computer, offline use and sync status labels.'
keywords: 'cloud sync encrypted encryption end-to-end escrow recovery upload automatic only on this computer offline plan limit storage size cap status synced waiting two versions sync all'
---

Cloud sync keeps your profiles the same on all your computers. Open a profile on your desktop in the morning and on your laptop in the evening: the same cookies, logins, tabs and settings, and the same device identity.

Sync is **on by default** while you're signed in, on every plan with sync (Solo and up). The Free plan has no sync: profiles stay on the computer they were made on, and the sync settings say which plan has it.

## What is synced

| Synced with each profile | Kept per computer |
|---|---|
| Name, notes, tags and group name | The extension library and which extensions each profile uses |
| Every fingerprint setting, start pages and "When it opens" | Templates |
| The proxy (including its password) | Automation recordings and schedules |
| Cookies, local storage, IndexedDB, service workers and cached site data | API keys and app settings |
| Saved logins | Installed browser versions |
| Open windows and tabs, so "continue where I left off" works everywhere | The local activity log |
| Extension data (for example an extension's settings) | Browser caches |
| PIN lock and hidden state | |

A synced profile's proxy is added to (or matched in) the other computer's proxy library when the profile arrives.

A handful of large web apps keep big offline databases (for example Gmail, Slack, Microsoft Teams, WhatsApp Web, Outlook, Google Drive and Docs, Figma and Discord). Their offline storage isn't synced, to keep uploads small; their cookies and local storage are, so you stay signed in.

## How it's encrypted

Each profile is **encrypted on your computer before it's uploaded**, with AES-256-GCM, and sent over TLS. PassKeel's servers store only the encrypted result. Your password never leaves your computer: it unlocks your account key locally, and signing in proves you know it without sending it.

<div class="pk-note pk-warning">

**The recovery trade-off, plainly.** To let you reset a forgotten password by e-mail *without losing your synced profiles*, PassKeel also keeps a sealed recovery copy of your account key. The key that opens it is kept apart from our database and its backups and is used only for password resets. This means **PassKeel could technically decrypt synced profiles**, so sync isn't end-to-end encrypted against us. We chose this because losing every profile to a forgotten password was the more likely harm. If a profile must never leave your computer, set it to **Only on this computer** (below). More on the [Security](/security) page.

</div>

Your data is stored in the EU (Germany, AWS Frankfurt).

## When uploads happen

You don't need to do anything. PassKeel uploads:

- a new profile a few seconds after you create it,
- an open profile **when it closes cleanly**,
- anything not uploaded yet, about once a minute, one profile at a time (most recently used first),
- changes to a closed profile's group or proxy, a moment later.

Only the parts of a profile that changed are uploaded, so after the first upload most syncs are small.

Profiles from your other computers arrive about once a minute, even with the PassKeel window closed. They appear in the list straight away; each profile's files download the first time you open it here.

Manual controls, when you want them:

- **Sync now** in a profile's **Sync…** dialog (row menu) pushes its changes or pulls a newer version.
- **⋯ > Sync all** uploads every profile that isn't in the cloud yet, except those set to "Only on this computer".
- **⋯ > Check for new profiles** fetches profiles from your other computers now.

If a profile didn't close normally (a crash, a power cut, or closing while offline), its changes are uploaded at its next clean close or when you choose **Sync now**. If the sync server can't be reached, uploads are kept and retried by themselves.

![The sync dialog while a profile uploads, with a progress bar showing files done.](../../../assets/shots/app/sync-progress.webp)

## Sync status

The **Status** column shows each profile's sync state:

| Label | Meaning |
|---|---|
| **Waiting to sync** | Not uploaded yet; it will be shortly |
| **Syncing…** | Uploading or downloading |
| **Synced** | Up to date |
| **Open here** | Open on this computer (it uploads when it closes) |
| **Open elsewhere** | Open on another computer; see [Hand-over](/docs/sync/hand-over) |
| **In the cloud** | Its files haven't been downloaded to this computer yet; they download at first open |
| **Two versions** | It changed on two computers; see [Conflicts](/docs/sync/versions#conflicts-two-versions) |
| **Taken over** | Another computer took it over while it was open here |
| **Sync problem** | The last sync failed; open **Sync…** to see why |
| **Only on this computer** | Sync is off for this profile |
| **Not synced: plan full** | Your plan has no room for it in the cloud |

## Keep a profile on one computer

Open the profile's **Sync…** dialog and turn off **Sync this profile**. Its status becomes **Only on this computer**: "PassKeel won't upload it by itself." Nothing turns sync back on by itself. A copy already in the cloud stays there until you delete it ([Delete from the cloud](/docs/sync/versions#delete-a-profile-from-the-cloud)).

Profiles that are only on one computer still count towards your plan's profile limit.

## Plan limits

| | Free | Solo | Pro | Team | Scale |
|---|---|---|---|---|---|
| Profiles per account (synced and local together) | 5 | 50 | 200 | 1,000 | 5,000 |
| Size limit per synced profile | No sync | 200 MB | 500 MB | 500 MB | 500 MB |
| Encrypted sync storage (account total) | No sync | 2 GB | 10 GB | 50 GB | 200 GB |
| Earlier versions kept per profile | No sync | 5 | 5 | 5 | 5 |

- **Profile size:** if a profile is larger than your plan's limit, optional browser data (such as the favicon cache) is left out first, largest first: "Other computers rebuild it." If the essential data alone is too large, the profile doesn't upload.
- **Plan full:** profiles that don't fit show **Not synced: plan full** and stay on this computer. "It uploads by itself when there's room."
- **Storage full:** uploads stop with "The workspace's storage is full" until you free space (delete cloud copies you don't need) or move up a plan.

See [Plans and limits](/docs/account/plans).

## Offline use

- PassKeel works offline with profiles already on your computer, as long as it reached its service in the last **72 hours**. In the last 24 hours of that, it warns you; after that it stops opening and creating profiles until you're online again ("PassKeel couldn't reach the PassKeel service for 72 hours…"). Listing, editing, closing and exporting still work.
- Opening a **synced** profile normally checks with the sync server that no other computer has it open. If the server can't be reached, PassKeel says "Can't reach the sync server to open *name*" and offers **Open offline**. Do that only if no other computer is using the profile; otherwise you'll end up with [two versions](/docs/sync/versions#conflicts-two-versions). Changes upload at the next close once you're online.

## Signing out and other accounts

Each profile belongs to one account. If someone else signs in to PassKeel on the same computer, they don't see, open or upload your profiles. When you sign out, your profiles stay on the computer, hidden, until you sign in again; see [Sign out of this computer](/docs/account/security#sign-out-of-this-computer).

## From scripts

`GET /v1/sync/profiles` lists every profile's sync state, `POST /v1/profiles/{id}/sync/now` syncs one, `PUT /v1/profiles/{id}/sync` turns sync on or off, and `POST /v1/sync/all` runs **Sync all**. See the [endpoint reference](/docs/reference/api#account-and-cloud-sync).
