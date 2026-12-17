---
title: 'Versions and conflicts'
slug: sync/versions
description: 'Restore an earlier version of a synced profile, resolve "Two versions" conflicts, and delete a profile from the cloud.'
keywords: 'versions restore earlier version history backup conflict two versions use this computer''s version delete from the cloud rollback'
---

Every upload of a synced profile becomes a new **version** in the cloud. PassKeel keeps a few earlier versions, so you can go back after a mistake, such as signing out of a site by accident or an extension that wrecked a profile's data.

## Versions kept

| Plan | Earlier versions per profile |
|---|---|
| Free | None (Free has no sync) |
| Solo, Pro, Team and Scale | 5 |

On every plan with sync, up to 5 **conflict versions** are kept on top. Versions are kept by number, not by age: each upload drops the oldest one beyond your plan's count.

## Restore a version

1. **Close the profile** ("Close the profile to sync or restore it.").
2. Open its **Sync…** dialog from the row menu.
3. Under **Versions** ("Earlier versions of this profile. Restoring one makes it the current version on every computer."), find the version by date and computer. The newest is marked **Current**.
4. Choose **Restore**, then **Restore version *n*** to confirm.

The version you restore becomes the current one on every computer. "Changes not synced yet are kept as a version first", so restoring is itself reversible.

![The cloud sync dialog with sync on, the profile up to date, and earlier versions from two computers that can be restored.](../../../assets/shots/app/sync-versions.webp)

The dialog also shows when the profile last synced, each version's size, and how much it uses in the cloud ("Stored in the cloud").

## Conflicts: "Two versions"

A conflict happens when the same profile changed on two computers without one seeing the other's changes, for example after **Open offline**, or when a computer that wasn't responding comes back after a **Take over**. Browser data can't be merged file by file, so PassKeel **keeps both** and never replaces your current version by itself.

The profile's status becomes **Two versions**, and its **Sync…** dialog explains:

> This profile was changed on two computers. We kept both. Using: Office desktop's version.

![The sync dialog explaining that the profile changed on two computers, which version is in use, and a button to switch.](../../../assets/shots/app/sync-conflict.webp)

Choose which one you want:

- **Use this computer's version instead**, or
- **Use the other version instead**.

The one you choose becomes the current version on every computer. The other stays in the versions list, so you can still switch back.

<div class="pk-note pk-tip">

Not sure which to keep? Open the profile with the version in use and check what matters (are you signed in? are the right tabs there?). If something's missing, switch to the other version.

</div>

## Delete a profile from the cloud

To remove a profile's cloud copy, and all its versions, but keep it on this computer:

1. Close the profile everywhere.
2. Open **Sync…** and choose **⋯ > Delete from the cloud…**.
3. Confirm. "This can't be undone."

This computer keeps its copy, with sync turned off. Your other computers drop theirs the next time they check the cloud; copies that had files there go to their [trash](/docs/profiles/trash), where they can still be restored for 30 days.

Turning sync on again later uploads the profile afresh.

## From scripts

`GET /v1/profiles/{id}/sync` lists the versions; `POST /v1/profiles/{id}/sync/restore` restores a version or a conflict version; `DELETE /v1/profiles/{id}/sync` deletes the cloud copy. See the [endpoint reference](/docs/reference/api#account-and-cloud-sync).
