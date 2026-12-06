---
title: 'Trash, Delete forever and Delete from the cloud: removing a profile everywhere'
description: 'With profiles on several computers, "delete" can mean different things. What the trash, Delete forever, Delete from the cloud and Only on this computer each do, and what happens on your other computers.'
date: 2026-12-06
tags: ['sync', 'security', 'guides']
---

When your profiles live on an [office PC and a home PC](/blog/office-and-home-profiles-everywhere), deleting one raises a fair question: deleted *where*? From this computer, from the other one, from the cloud? PassKeel has four different actions, each for a different job. This post lines them up.

## Move to trash: change your mind later

Select a profile and choose **Move to trash** (or press <kbd>Delete</kbd>). It leaves your list and waits in **Trash** for 30 days, with everything in it, so **Restore** brings it back as it was. The notice afterwards has **Undo**.

The trash belongs to the computer it's on. Moving a profile to the trash on one computer doesn't delete it from the cloud or from your other computers. Profiles in the trash still count towards your plan's profile limit.

## Delete forever: gone from your account

In the trash, **Delete forever** erases a profile now, and **Empty trash** does the same for everything there. Profiles left in the trash for 30 days are deleted the same way.

Since version 2.1.3, this reaches the cloud. The confirmation says it plainly: the profile's "cookies, logins and browsing data are erased from this computer and from your account's cloud, so it doesn't come back on your other computers. This can't be undone." The cloud copy goes with all its versions.

What your other computers do, within about a minute of noticing:

- a profile that was only listed there (its files never downloaded) disappears;
- a profile whose files were downloaded there moves to that computer's trash, with sync off, so it never uploads again by itself.

That second point matters for privacy. If you delete a sensitive profile at home, the office PC's copy is in its trash, where it could still be restored. If you want it gone from that computer too, empty the trash there as well.

If the profile is open on another computer at that moment, or you're offline, PassKeel remembers the deletion and finishes it at the next chance. A couple of cases work differently on purpose:

- **Team profiles and profiles shared with you** aren't deleted for everyone by your Delete forever. They only leave your computer; the team keeps them. Deleting a team profile for the whole team is the explicit **Delete from the cloud** below.
- **Someone you shared a profile with** keeps the local copy they already had, though it no longer syncs. That's the limit of [sharing](/blog/teams-roles-sharing-transfers): data that reached another computer can't be recalled.

## Delete from the cloud: keep it here, remove it everywhere else

Sometimes you want the opposite: keep a profile on this computer only, and remove it from the cloud and your other computers. Close it everywhere, open its **Sync…** dialog, and choose **⋯ > Delete from the cloud…**.

This computer keeps its copy with sync turned off. The cloud copy and its versions are deleted, and your other computers drop theirs the next time they check the cloud: copies with files go to their trash, where they can be restored for 30 days. Turning sync on again later uploads the profile afresh.

## Only on this computer: never upload it

If a profile should simply never leave one computer, turn off **Sync this profile** in its **Sync…** dialog. Its status becomes **Only on this computer** and nothing turns sync back on by itself. A copy already in the cloud stays there until you use **Delete from the cloud…**.

## Signing out with "remove" isn't deleting

**Also remove this account's profiles from this computer**, when you sign out of a shared PC, removes your profiles from that computer only. Synced ones stay in your account and come back wherever you sign in next. That's by design: it's for leaving a computer clean, not for deleting anything. More in [lock, hide and sign out](/blog/lock-and-hide-profiles-on-shared-computers).

## Which one do I want?

| You want to… | Use |
|---|---|
| Tidy up, with a way back | **Move to trash** |
| Erase a profile from your account for good | **Delete forever** (then empty the trash on your other computers) |
| Keep it here, remove it from the cloud and other computers | **Sync… > Delete from the cloud…** |
| Never upload it in the first place | Turn off **Sync this profile** |
| Leave a shared computer clean | **Sign out** with **Also remove this account's profiles from this computer** |

The docs cover each one: [trash and restore](/docs/profiles/trash) and [versions and deleting from the cloud](/docs/sync/versions#delete-a-profile-from-the-cloud).
