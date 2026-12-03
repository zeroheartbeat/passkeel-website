---
title: 'Plans and limits'
slug: account/plans
description: 'What the Free, Solo and Team plans include, every limit in one table, what happens at a limit, and the status of paid plans.'
keywords: 'plans pricing limits free solo team profiles seats storage sync versions automation schedules synchronizer upgrade billing payment plan limit'
---

## The plans

| | Free | Solo | Team |
|---|---|---|---|
| **Price** | $0 | $9 / month | $49 / month |
| **Profiles** (per account, synced and local together) | 3 | 100 | 1,000 |
| **Seats** (people in your team workspaces) | 1 | 1 | 10 |
| **Size limit per synced profile** | 200 MB | 200 MB | 500 MB |
| **Cloud storage** | 1 GB | 20 GB | 200 GB |
| **Earlier versions kept per profile** | 1 | 5 | 5 |
| **Conflict versions kept** | 5 | 5 | 5 |
| **Cloud sync and hand-over** | Yes | Yes | Yes |
| **Local API, SDKs, Puppeteer, Playwright, Selenium** | Yes | Yes | Yes |
| **No-code automation: profiles at once per run** | 1 | Up to 50 | Up to 50 |
| **Schedules** | No | Up to 200 | Up to 200 |
| **Window synchronizer** | No | Yes (up to 50 followers) | Yes (up to 50 followers) |
| **Share with accounts outside your team** | No | Yes | Yes |
| **Team workspaces with members** | No | No | Yes |
| **Transfer profiles to another account** | Yes | Yes | Yes |

Prices are in US dollars per month, before taxes. There is no limit on how many computers you use or how many profiles are open at once; your computer's memory is the practical limit (plan for about 600 MB per open profile).

<div class="pk-note pk-planned">

**Paid plans are coming soon.** Checkout isn't live yet, so everyone starts on Free, and prices may change before launch. If you need more than Free today, [contact us](/contact). See [Pricing](/pricing) for the current state.

</div>

## Where to see your plan

**Account > Plan and billing** shows your plan with meters for profiles, cloud storage and versions kept, and whether the automation API is included. The **Plan and licence** card shows the licence state and "Works offline until …". **Check now** fetches your plan from the server, for example right after a change.

## What happens at a limit

PassKeel refuses the action and says which limit and what to do. The most common:

| Situation | Message |
|---|---|
| Creating a profile over the limit | "Your plan allows 3 profiles per account and your account has 3 (synced ones plus those kept only on your computers). Delete profiles, sign out computers you no longer use (Account page, Computers), or upgrade the plan." |
| Importing more profiles than fit | "Your plan has room for 2 of these 40 profiles (1 of 3 used)…", with **Import the first 2 only** |
| No room in the cloud | Status **Not synced: plan full**; the profile stays on this computer and uploads when there's room |
| A profile too large to sync | Optional data is left out first; if that isn't enough, it doesn't upload ("The Free plan syncs up to 200 MB per profile") |
| Cloud storage full | "The workspace's storage is full" |
| A run with too many profiles at once | "Your plan runs an automation in at most 1 profile at once; lower the concurrency or upgrade the plan." |
| A schedule on Free | "Your plan doesn't include schedules; upgrade the plan to run recordings on a timer." |
| The synchronizer on Free | "Your plan doesn't include mirroring actions across windows. Upgrade your plan to use it." |
| Inviting over the seat limit | "The Team plan has 10 seats and 10 are in use (members and pending invitations); upgrade for more" |
| Sharing outside the team on Free | "Your plan can't share profiles with people outside the team. Upgrade to share." |

<div class="pk-note pk-tip">

Profiles in the trash and profiles kept only on a computer you no longer use still count. Empty the trash, and sign out old computers under **Account > Computers**, to free room.

</div>

## Moving to a smaller plan

Existing profiles keep syncing after a move to a smaller plan; new profiles over the new limit are refused, and new uploads over the new limits wait for room.

## Offline grace

Your plan is confirmed with PassKeel's service every few hours. If PassKeel can't reach it for **72 hours**, it stops opening and creating profiles until you're back online; nothing is deleted. See [Offline use](/docs/sync/how-it-works#offline-use).
