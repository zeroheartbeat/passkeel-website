---
title: 'Lock, hide and sign out: keeping profiles private on shared computers'
description: 'When your profiles are on an office PC as well as at home, who else can open them? How PassKeel''s PIN lock, hidden profiles, close when idle, sign-out and Delete forever limit unauthorised access, and what each one does not do.'
date: 2026-12-06
tags: ['security', 'guides', 'multiple computers']
---

Carrying your profiles between [the office and home](/blog/office-and-home-profiles-everywhere) is convenient, but it means your profiles sit on more than one computer. At home that's usually fine. At the office, a colleague might sit down at your desk while you're in a meeting, the PC might be shared with the next shift, or IT might hand your machine to someone else next year.

PassKeel has a few protections for exactly this, and they're different tools for different risks. This post explains each one, in plain terms, including what it doesn't protect against.

## One PIN for your account

Locking and hiding both use your **account PIN**: one 6-digit PIN that, in the app's words, "opens every locked profile and shows hidden ones, on all your computers. You only need to set it once."

PassKeel asks you to **Create your PIN** the first time you lock or hide a profile; you can also set or change it under **Settings > Security**. The same PIN works on your office PC and your home PC. It's checked on your computer and never sent to PassKeel's servers.

## Lock with PIN: for profiles where a stranger could do damage

Open a profile's editor, go to the **Security** tab and turn on **Lock with PIN**. Its cookies and saved logins are encrypted, and opening it needs your PIN, on every computer.

A few things worth knowing:

- After you enter your PIN, PassKeel doesn't ask for it again for **5 minutes** (from PassKeel 2.1.4): locked profiles open, locks change and hidden profiles show without asking. The 5 minutes count from your PIN and aren't extended by use. They end early when you choose **Hide hidden profiles now**, lock Windows, sign out or close the PassKeel window, and when the PIN is changed or reset. The PIN is never stored on disk.
- The lock syncs, so a profile you lock at home is locked at the office too.
- Locked profiles show a lock icon in the list. Removing the lock needs the PIN.
- Scripts that open a locked profile through the local API have to send the PIN with each open.

Use it for the profiles that matter: payment and admin accounts, client accounts with money on them, anything you wouldn't want opened by whoever sits at your desk.

**Wrong guesses are limited.** The first four wrong PINs in a row cost nothing; after the 5th to 9th you wait before the next try (30 seconds, then longer, up to 5 minutes). After 10, the PIN is turned off on that computer until it's reset with your account password. Forgot it yourself? **Forgot PIN?** and your account password set a new one, and nothing is lost: your locked profiles open with the new PIN.

## Hide: keep a profile out of sight

On the same **Security** tab, turn on **Hide**: "It leaves the list, search and the API until you show hidden profiles." Hidden profiles also drop out of groups, counts and automation, and the hidden state syncs to your other computers.

To see them, choose **⋯ > Show hidden profiles…** and enter your PIN. They go out of sight again by themselves when Windows locks, after 10 minutes without use, when you sign out and when you close PassKeel. You can also hide them at once with **Hide hidden profiles now** under **Settings > Security**, which is a good habit before you step away from a desk.

The app is plain about the limit, and so are we: "Hiding isn't encryption: it only keeps the profile out of sight. Lock it with your PIN to protect its data." Hiding stops a colleague glancing at your list from seeing a profile's name. Locking stops them opening it. For profiles that must stay private, use both.

## Close when idle: don't leave a profile open at an empty desk

A lock only helps when a profile is closed. If you leave a locked profile open and walk away, it's open. **Close when idle**, also on the **Security** tab, closes a profile nobody is using: after 5, 15 (the default), 30 or 60 minutes, or a custom time. PassKeel counts mouse and keyboard use in that profile's window, and profiles running automation stay open. A minute before, a notice offers **Keep open**.

Combined with **Lock with PIN**, that means a profile you forgot at the office locks itself again after a while.

## Signing out of a shared or office PC

Choose **Sign out** at the bottom of the menu. Your profiles stay on the computer but, as the app says, "are hidden until you sign in again. Anyone who signs in here with another account can't see them." Each profile belongs to one account, so another person signing in to PassKeel on the same PC sees only their own profiles.

On a computer you share or are about to give back, tick **Also remove this account's profiles from this computer**: "For a shared computer. Synced profiles stay in your account and come back when you sign in on any computer." PassKeel tells you first if any profile was never synced, because those would be lost, and confirms with **Remove and sign out**.

Before the session ends, signing out closes your open profiles (**Close and sign out**) and finishes the uploads that are due, so you don't leave your latest changes behind on the office PC.

**Lost a laptop, or left the office PC signed in?** From any other computer, open **Account > Computers** and choose **Sign out** next to it. That "ends its sessions and releases the profiles it has open". Turning on two-step sign-in (**Account**, under **Security**) means someone who learns your password still can't sign in on a new computer without your phone.

## Delete forever means gone from your account

Sometimes the right answer is to get rid of a profile altogether. Moving it to the **Trash** keeps it restorable for 30 days. **Delete forever** (or **Empty trash**) erases it, and since version 2.1.3 that includes the cloud: the confirmation says its "cookies, logins and browsing data are erased from this computer and from your account's cloud, so it doesn't come back on your other computers."

What happens on your other computers: within about a minute, they notice the profile is gone from your cloud. A copy that was only listed there disappears; a copy whose files were downloaded moves to that computer's trash, with sync off. So if you delete a sensitive profile at home, it's worth emptying the trash on the office PC too. There's more in [deleting a profile for good](/blog/deleting-a-profile-everywhere).

## What these protections can't do

To be straightforward about the limits:

- Hiding isn't encryption. Locking is.
- A lock protects a closed profile. An open profile at an unlocked, unattended desk is open; lock Windows when you walk away (which also hides hidden profiles).
- Software running as your own Windows user can reach the same keys PassKeel uses. The PIN protects against a person at the keyboard and against copied files, not against malware on your account.
- If someone already copied data out of an open profile, no setting can recall it. Change the affected site passwords.

## A sensible setup for office and home

1. Create your PIN once, under **Settings > Security**.
2. Lock the profiles that hold money, admin rights or client data.
3. Hide the ones whose names alone you'd rather nobody saw, and lock those too.
4. Turn on **Close when idle** for locked profiles you use at the office.
5. Lock Windows when you leave the desk, and use **Hide hidden profiles now** if you showed them.
6. On a shared PC, sign out with **Also remove this account's profiles from this computer**.

The docs go step by step: [PIN-locked and hidden profiles](/docs/profiles/protection) and [account security](/docs/account/security). For the sync side of the same routine, see [office and home: the same profiles on every computer](/blog/office-and-home-profiles-everywhere).
