---
title: 'Trash and restore'
slug: profiles/trash
description: 'Deleted profiles stay in the trash for 30 days. Restore them, delete them for good, or empty the trash.'
keywords: 'trash delete restore recover empty trash deleted profiles 30 days undo'
---

## Delete a profile

Select one or more profiles and choose **Move to trash** (or press <kbd>Delete</kbd>). PassKeel asks "Move *n* profiles to the trash?" and reminds you "They can be restored from the trash for 30 days." The notice afterwards has **Undo**.

Open profiles are closed first.

## The trash

Choose **Trash** under Profiles in the menu. The list works as usual, with a **Deleted** column instead of **Changed**.

- **Restore** puts the selected profiles back, with all their data.
- **Delete forever** erases them now: "Their cookies, logins and browsing data are erased. This can't be undone."
- **Empty trash** deletes everything in the trash for good.
- **Back to profiles** returns to the list.

Profiles in the trash are deleted for good 30 days after they were moved there.

<div class="pk-note pk-info">

Profiles in the trash still count towards your plan's profile limit. If you hit the limit, empty the trash (or delete the profiles you don't need for good).

</div>

## Synced profiles

The trash belongs to this computer. Moving a synced profile to the trash, or deleting it for good, doesn't delete its **cloud copy**, and your other computers keep theirs.

To remove a profile from the cloud and from your other computers, use **Sync… > Delete from the cloud…** in its row menu. This computer keeps its copy (with sync off); your other computers move their copies to their trash the next time they check the cloud, so they can still be restored there for 30 days. See [Delete a profile from the cloud](/docs/sync/versions#delete-a-profile-from-the-cloud).

## From scripts

`DELETE /v1/profiles/{id}` moves a profile to the trash; `POST /v1/profiles/{id}/restore` restores it; `DELETE /v1/trash/{id}` deletes one for good and `POST /v1/trash/empty` empties the trash. List the trash with `GET /v1/profiles?trash=true`.
