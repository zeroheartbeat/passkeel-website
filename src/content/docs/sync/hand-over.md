---
title: 'Hand-over between computers'
nav: 'Hand-over'
slug: sync/hand-over
description: 'A synced profile is open on one computer at a time. How your own computers hand over at once, how teammates get a profile after it has been idle, Keep it open, Take over, and signing out computers.'
keywords: 'hand-over handover open elsewhere open on another computer ask to close it there take over keep it open idle lock stale another computer teammate sign out computer'
---

A synced profile is open on **one computer at a time**. Two copies running at once would each change cookies and storage, and one set of changes would be lost. PassKeel takes care of moving the profile between computers for you.

## Opening a profile that's open somewhere else

When you open a profile that's open on another computer, PassKeel shows:

> **Shop DE 01 is open on another computer**
> Office desktop (you@example.com) has had it open since 09:12.

![The hand-over dialog: the profile is open on the Travel laptop, with a button to ask that computer to close it.](../../../assets/shots/app/handover.webp)

Choose **Ask to close it there**. PassKeel then waits, and "the profile opens here as soon as the other computer closes it". It keeps trying for up to 10 minutes; you can keep working meanwhile.

What happens on the other computer depends on whose computer it is.

## Your own computers: at once

If the other computer is **signed in to your account**, it closes the profile **at once**, saves it and uploads its changes. Your profile then opens here with everything you just did there. This takes about a minute at most: the other computer notices the request at its next check-in (every 60 seconds), then closes and uploads.

<div class="pk-note pk-tip">

This is the everyday case: leave the profile open on your desktop, open it on your laptop later, and it moves over by itself.

</div>

## Teammates' computers: after idle time

If a **teammate** has the profile open, PassKeel doesn't pull it from under them. Their computer waits until nobody has used the profile for a while, then closes it, saves it and hands it over.

On the teammate's computer, a notice says "*Your desktop* wants Shop DE 01. It's handed over after 10 min without input here." with two choices:

- **Keep it open** refuses this request; you'll need to ask again later.
- **Close and hand over** hands it over now.

The waiting time is each computer's setting: **Settings > Sync > Let another computer take a profile**:

| Option | Meaning |
|---|---|
| **Off** | Never hand over to a teammate by itself; they must ask you |
| **After 5 min unused** | |
| **After 10 min unused** | The default |
| **After 30 min unused** | |
| **After 60 min unused** | |

PassKeel counts mouse and keyboard use in the profile's window (or, with older browser versions, on the whole computer). A connected automation script counts as use, so a running script is never interrupted.

## Take over: when the other computer is offline

If the computer that has the profile open **stops responding** (it was switched off, lost its connection, or crashed) for more than 10 minutes, the dialog says:

> That computer isn't responding, so you can take the profile over. Changes it hasn't synced yet won't be in your copy. They are kept as a second version when it comes back.

Choose **Take over…**, then **Take the profile over**. The profile opens here from its last uploaded version. When the other computer comes back, its unsynced changes are kept as a [conflict version](/docs/sync/versions#conflicts-two-versions), so nothing is silently lost.

<div class="pk-note pk-info">

In a team workspace, only the team's **owners and admins** can take a profile over from a computer that isn't responding. In your personal workspace you're the owner, so you always can.

</div>

On the computer that lost the profile, PassKeel says "*name* was taken over by another computer. Your changes will be kept as a conflict version when you close it."

## Sign out a computer

To release everything a computer holds, for example a lost laptop, open **Account > Computers** on any of your computers:

- Each computer shows its name, system, graphics and when it was last seen. **This computer** is marked.
- **Sign out** next to another computer signs it out of your account, ends its sessions and releases the profiles it has open.

The **Sessions** list below shows each sign-in; **Sign out** on a session ends just that one ("It has to sign in again").

<div class="pk-note pk-warning">

If a computer was lost or stolen, also [change your password](/docs/account/security#change-your-password) with **Sign out all other computers** ticked, and turn on two-step sign-in.

</div>

## From scripts

Opening a profile that's open elsewhere answers `409 sync_locked` with the holder's computer name, e-mail and last check-in. `POST /v1/profiles/{id}/sync/takeover` asks for a hand-over (or forces one when the holder is stale), and `PUT /v1/sync/settings` sets this computer's hand-over idle time. See the [endpoint reference](/docs/reference/api#account-and-cloud-sync).
