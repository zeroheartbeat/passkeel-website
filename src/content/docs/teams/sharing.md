---
title: 'Sharing, permissions and transfers'
nav: 'Sharing and transfers'
slug: teams/sharing
description: 'Share profiles and groups with teammates or any PassKeel account, choose permissions (Open, Edit settings, See proxy password, Export data and automate), stop sharing, transfer profiles and move them between workspaces.'
keywords: 'share profile permissions open edit settings see proxy password export data and automate group share shared with me outside workspace transfer move workspace stop sharing access tab'
---

## Share a profile

You can share a profile from:

- the row menu or right-click: **Share…**,
- the **Share** button in the profile editor's header,
- the bulk **⋯** menu, for many profiles at once,
- the editor's **Access** tab ("Who can use this profile").

A profile must be synced to be shared ("Turn on sync for this profile to share it.").

1. Choose **Share…**.
2. Add a teammate, or an e-mail address (see [Sharing outside the team](#sharing-outside-the-team)).
3. Tick the permissions (below) and save.

Sharing again with the same person changes their permissions.

![The Share dialog listing two teammates with their open, edit, proxy and export permissions, and a field to add someone by e-mail.](../../../assets/shots/app/share.webp)

## Permissions

| Permission | Lets them |
|---|---|
| **Open** | Open and use the profile. New shares have this only. |
| **Edit settings** | Change the profile's settings, proxy choice, tags and notes. |
| **See proxy password** | See the proxy's password (and change a proxy that has one). |
| **Export data and automate** | Export cookies, and connect automation tools (Puppeteer, Playwright, Selenium). Without it, the profile has no automation connection and opens without developer tools. |

How they're enforced, in the app's words: "PassKeel checks 'Open' on its server. 'Edit settings', 'See proxy password' and 'Export data and automate' are checked by the member's PassKeel app: someone who opens a profile has its data on their computer."

<div class="pk-note pk-warning">

"Anyone who can open a profile can, with effort, copy its cookies. Share only with people you trust." Permissions keep honest people from making mistakes and keep the app's own export and automation features closed; they can't stop a determined person who already has the data on their computer.

</div>

## Share a group

Instead of sharing profiles one by one, share a **group** with a teammate: "Every team profile in the group is shared with the teammate, including profiles that join the group later; a profile that leaves the group stops being shared."

Group shares use presets:

| Preset | Permissions |
|---|---|
| **Can open** | Open |
| **Can edit** | Open and Edit settings |
| **Full access** | "Everything: also see proxy passwords, export data and automate." |

Group shares are for teammates only. Viewers always get no permissions.

## Shared with me

Profiles others have shared with you appear in your profile list, in **My profiles** too, also when you aren't in any team. They are also listed under **Team > Shared with me**. To see only them, use the **Shared with me** filter chip above the list.

A shared profile carries a **Shared · *permission*** badge (for example "Shared · Can edit") in the list and in the profile's header. Point at the badge to see "Shared by *e-mail* · *permission*". You aren't its owner, so **Share…** and **Transfer…** don't appear, and **Sync…** and **Move to trash** are turned off ("Only the owner can …").

## Notifications

When a profile is shared with you or someone wants to transfer one to you, PassKeel tells you:

- **In the app:** a count on **Team** in the sidebar, and a banner on **Browser profiles**: "*e-mail* shared “*name*” with you — **Open**" or "*e-mail* wants to transfer a profile (*size*) to you — **Review**".
- **Windows notification:** one notification per share or offer, while PassKeel is open. Click it to go to the profile or to **Team > Transfers**.
- **By e-mail:** a message to your PassKeel e-mail address.

Turn these on or off in **Settings > Notifications > Shares and transfers**: **In the app** (the badge, banners and Windows notifications) and **By e-mail**. Both are on by default.

## Stop sharing

Remove the person on the profile's **Access** tab or in **Share…**: "Stop sharing with *name*? The profile's key is replaced, so they can't read anything saved from now on. Copies they already downloaded can't be recalled."

## Sharing outside the team

**Share with any PassKeel account** lets you share a profile with someone who isn't in your team, for example a client or a contractor. They need a PassKeel account; the profile counts against your plan only.

- Available on every plan with sync (Solo and up).
- The recipient can be on any plan, Free included.
- Sharing a profile from **My profiles** (your personal workspace) with anyone counts as sharing outside the team, because nobody else is in your personal workspace.

## Transfer a profile

A **transfer** gives a profile to another account for good: "Permanent: the profile moves to their account and counts against their plan. You lose access once they accept."

1. Choose **Transfer…** from the row menu (or the bulk **⋯** menu for several).
2. Enter **Their PassKeel e-mail** and send.
3. They see "*your e-mail* wants to transfer a profile (*size*) to you" with **Accept** and **Decline** under **Team > Transfers > Waiting for you**, and get a notification (see [Notifications](#notifications)). Your offers are listed under **Sent by you**.
4. When they accept, they see "“*name*” is now in your profiles" and the profile appears in their list.

Until they answer, **Cancel transfer** withdraws the offer; offers expire after 14 days. When they accept, the profile moves with all its versions and data, and its shares, locks and other offers end. Your copies are deleted from your computers. Their plan needs room for it.

Transfers are available on every plan with sync (Solo and up). In a team, owners and admins can transfer the team's profiles.

![The Transfer dialog for moving a profile to another account.](../../../assets/shots/app/transfer.webp)

## Move profiles between workspaces

**Move to another workspace** moves profiles between your personal workspace and a team, or between teams: "The profile gets a new key in the workspace you choose and counts against that workspace's plan. It must be closed everywhere; its shares end."

You can move profiles out of your personal workspace, or out of a team where you're owner or admin, into your personal workspace or a team where you're owner, admin or manager.

## From scripts

`POST /v1/profiles/{id}/shares` shares a profile (`accountId` for a teammate or `email` for any account), `POST /v1/groups/{id}/share` shares a group, `POST /v1/profiles/{id}/transfer` offers a transfer and `PUT /v1/profiles/{id}/workspace` moves a profile. See the [endpoint reference](/docs/reference/api#teams-and-sharing).
