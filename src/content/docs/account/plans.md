---
title: 'Plans and limits'
slug: account/plans
description: 'The Free, Solo, Pro, Team and Scale plans: every feature on every plan, every limit in one table, what happens at a limit, and how to buy, change or cancel a plan.'
keywords: 'plans pricing limits free solo pro team scale yearly annual launch pricing profiles seats storage sync versions automation schedules synchronizer upgrade billing payment plan limit'
---

## The plans

Every plan has every feature. Plans differ only in limits: profiles, seats and sync storage.

| | Free | Solo | Pro | Team | Scale |
|---|---|---|---|---|---|
| **Price, billed monthly** | $0 | $5 / month | $15 / month | $39 / month | $99 / month |
| **Price, billed yearly** | $0 | $3.50 / month | $10 / month | $29 / month | $79 / month |
| **Profiles** (per account, synced and local together) | 5 | 50 | 200 | 1,000 | 5,000 |
| **Seats** (people in your team workspaces) | 1 | 1 | 3 | 10 included, extra seats $2 / month each | Unlimited |
| **Encrypted sync storage** | 200 MB | 2 GB | 10 GB | 50 GB | 200 GB |
| **Size limit per synced profile** | 200 MB | 200 MB | 500 MB | 500 MB | 500 MB |
| **Earlier versions kept per profile** | 1 | 5 | 5 | 5 | 5 |
| **Conflict versions kept** | 5 | 5 | 5 | 5 | 5 |
| **Daily launch limits** | None | None | None | None | None |

Included on every plan, Free too:

- Cloud sync and automatic hand-over
- Local API, SDKs, Puppeteer, Playwright and Selenium
- Window synchronizer (up to 50 followers)
- No-code recorder, runs of up to 50 profiles at once, and up to 200 schedules
- Team workspaces with roles and per-profile permissions (invite as many people as your seats allow)
- Sharing with any PassKeel account, and transfers to another account

Prices are in US dollars, before taxes. Yearly billing is cheaper because it is one payment a year instead of twelve. There is no limit on how many computers you use or how many profiles are open at once; your computer's memory is the practical limit (plan for about 600 MB per open profile).

<div class="pk-note pk-planned">

**Checkout opens soon.** Until it does, paid plans aren't on sale and everyone starts on Free. These are launch prices: early customers keep them for as long as they stay subscribed. If you need more than Free today, [contact us](/contact). See [Pricing](/pricing): it says so as soon as checkout is open.

</div>

## Buying, changing and cancelling a plan

When checkout is open, paid plans are bought on the [pricing page](/pricing), not in the app, and there is no sign-in on the website: **your plan follows the e-mail address you pay with**. **Change plan** in the app (Account) opens the pricing page.

### Buy a plan

1. On [Pricing](/pricing), pick monthly or yearly billing and choose a plan. For Team, set the number of seats first (10 or more; each seat over 10 is billed as an extra seat; Polar's checkout can change it too).
2. Polar's secure checkout opens. **Polar** is our payment provider and merchant of record: it takes the payment, works out any sales tax or VAT, and e-mails your receipt and invoices.
3. At checkout, enter the **e-mail address of your PassKeel account** (or the one you will create it with).
4. After payment you see **Payment received** and we e-mail you what happens next:
   - **You already have an account with that e-mail:** it moves to the new plan within seconds. Your computers get the new limits at their next check-in; **Check now** on the app's Account page fetches them at once.
   - **No account with that e-mail yet:** [download PassKeel](/download) and [create your account in the app](/docs/getting-started/account#create-an-account-in-the-app) with that same e-mail. The plan is applied as soon as you confirm the address.

### Change or cancel a plan

Subscriptions are managed in **Polar's customer portal**: open it with **Manage subscription** on [Manage plan](/account) and sign in there with the e-mail you paid with (Polar e-mails you a one-time code). There you can:

- Move to another plan or to the other billing period, or change the number of Team seats.
- Update your payment method, and see invoices and receipts.
- **Cancel.** A cancelled plan stays until the end of the period you paid for; then the account moves to Free. Nothing is deleted (see below).

If a payment fails, the plan stays while Polar retries it; update your payment method in the customer portal.

Bought a plan twice, or paid with the wrong e-mail address? Write to [support@passkeel.com](mailto:support@passkeel.com): we refund duplicate purchases and can move a plan to the right account.

Questions about a payment or a refund: [support@passkeel.com](mailto:support@passkeel.com).

## Where to see your plan

**Account > Plan and billing** shows your plan with meters for profiles, cloud storage and versions kept, and whether the automation API is included. The **Plan and licence** card shows the licence state and "Works offline until …". **Check now** fetches your plan from the server, for example right after a change.

## What happens at a limit

PassKeel refuses the action and says which limit and what to do. The most common:

| Situation | Message |
|---|---|
| Creating a profile over the limit | "Your plan allows 5 profiles per account and your account has 5 (synced ones plus those kept only on your computers). Delete profiles, sign out computers you no longer use (Account page, Computers), or upgrade the plan." |
| Importing more profiles than fit | "Your plan has room for 2 of these 40 profiles (3 of 5 used)…", with **Import the first 2 only** |
| No room in the cloud | Status **Not synced: plan full**; the profile stays on this computer and uploads when there's room |
| A profile too large to sync | Optional data is left out first; if that isn't enough, it doesn't upload ("The Free plan syncs up to 200 MB per profile") |
| Cloud storage full | "The workspace's storage is full" |
| Inviting over the seat limit | "The Pro plan has 3 seats and 3 are in use (members and pending invitations); upgrade for more" |

<div class="pk-note pk-tip">

Profiles in the trash and profiles kept only on a computer you no longer use still count. Empty the trash, and sign out old computers under **Account > Computers**, to free room.

</div>

## Moving to a smaller plan

Existing profiles keep syncing after a move to a smaller plan; new profiles over the new limit are refused, and new uploads over the new limits wait for room.

## Offline grace

Your plan is confirmed with PassKeel's service every few hours. If PassKeel can't reach it for **72 hours**, it stops opening and creating profiles until you're back online; nothing is deleted. See [Offline use](/docs/sync/how-it-works#offline-use).
