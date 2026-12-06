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
- **Delete forever** erases them now: "Their cookies, logins and browsing data are erased from this computer and from your account's cloud, so they don't come back on your other computers. This can't be undone."
- **Empty trash** deletes everything in the trash for good, also from your account's cloud.
- **Back to profiles** returns to the list.

Profiles in the trash are deleted for good 30 days after they were moved there.

<div class="pk-note pk-info">

Profiles in the trash still count towards your plan's profile limit. If you hit the limit, empty the trash (or delete the profiles you don't need for good).

</div>

## Synced profiles

The trash belongs to this computer. Moving a synced profile to the trash doesn't delete its **cloud copy**, and your other computers keep theirs.

**Delete forever** and **Empty trash** (and the 30-day clean-up) also erase the profile from your account's cloud, with its versions, so it doesn't come back on your other computers (PassKeel 2.1.3 and later). Those computers drop their copy the next time they check the cloud; a copy whose files were downloaded there goes to that computer's trash with sync off. If the profile is open elsewhere or you're offline, the cloud deletion happens at the next chance. A team profile, or one shared with you, only leaves this computer; the team keeps it.

To remove a profile from the cloud and from your other computers but keep it here, use **Sync… > Delete from the cloud…** in its row menu. This computer keeps its copy (with sync off); your other computers move their copies to their trash the next time they check the cloud, so they can still be restored there for 30 days. See [Delete a profile from the cloud](/docs/sync/versions#delete-a-profile-from-the-cloud).

## From scripts

`DELETE /v1/profiles/{id}` moves a profile to the trash; `POST /v1/profiles/{id}/restore` restores it; `DELETE /v1/trash/{id}` deletes one for good and `POST /v1/trash/empty` empties the trash. List the trash with `GET /v1/profiles?trash=true`.
