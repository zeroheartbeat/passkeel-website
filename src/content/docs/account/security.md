---
title: 'Account security'
slug: account/security
description: 'Two-step sign-in and recovery codes, changing and resetting your password, computers and sessions, signing out, and the account PIN.'
keywords: 'two-step sign-in 2fa totp authenticator recovery codes password change reset forgot sessions computers sign out devices security pin'
---

## Two-step sign-in

Two-step sign-in adds a 6-digit code from an authenticator app on your phone to signing in on a new computer. It's the most effective protection for your account, especially for team owners and admins.

### Turn it on

1. Open **Account** and find **Two-step sign-in** under **Security**. Choose **Set up**.
2. "Scan this QR code with an authenticator app (1Password, Google Authenticator, Microsoft Authenticator…), then enter the 6-digit code it shows." If you can't scan, use **Can't scan it? Enter this key instead:**.
3. Enter the code and choose **Turn on**.
4. **Save your recovery codes**: PassKeel shows 10 one-time codes, once. Copy them into your password manager, then choose **I've saved them**.

From then on, signing in asks for the **Authentication code** from your app. The same code is also needed to change your password, delete your account, or turn two-step sign-in off.

Codes change every 30 seconds and each works once. "The code doesn't match; check the device's clock" means your phone's clock is off: set it to automatic time.

### Recovery codes

Each recovery code works once, in place of a code from your app, on the **password reset page** (the page the reset e-mail links to). If you lose your phone:

1. Choose **Forgot password?** in PassKeel and open the reset link.
2. Choose a new password and enter one of your recovery codes instead of an app code.
3. Sign in with the new password.

<div class="pk-note pk-warning">

Today, the app's own sign-in page accepts only codes from your authenticator app, not recovery codes; use them on the reset page as above. To get a fresh set of recovery codes, turn two-step sign-in off and on again (this needs your authenticator app). If you've lost both your phone and your recovery codes, [contact support](/support).

</div>

### Turn it off

Choose **Turn off** and enter a code from your authenticator app.

## Change your password

**Account > Security > Password > Change password**: enter your **Current password**, a **New password** and, with two-step sign-in, a code.

"Your profiles stay encrypted with the same keys; only the password that unlocks them changes." Tick **Sign out all other computers** if you think someone else may know your old password. We e-mail you a notice of the change.

## Reset a forgotten password

1. On the sign-in page, choose **Forgot password?**, enter your address and choose **Send reset link**.
2. "If an account exists for *address*, a reset link is on its way. It works once and expires in an hour." (For your privacy, the page never says whether an account exists.)
3. Open the link, choose a new password (twice), and enter a two-step code or a recovery code if two-step sign-in is on.
4. Sign in in PassKeel with the new password.

After a reset, your synced profiles and team data are kept, every computer is signed out and needs the new password, and we e-mail you that the password changed. Two-step sign-in stays on. You can request at most 3 reset e-mails an hour.

Resets keep your profiles because PassKeel holds a sealed recovery copy of your account key; see [How it's encrypted](/docs/sync/how-it-works#how-its-encrypted) for what that means.

## Computers and sessions

**Account > Computers** lists the computers signed in to your account, with system, graphics and when each was last seen.

- **Sign out** next to a computer "ends its sessions and releases the profiles it has open". Use it for a computer you no longer use or have lost.
- **Sessions** lists each sign-in ("Since 2 Dec", **This session**). **Sign out** on one ends it: "It has to sign in again."

Sessions last 30 days.

## Sign out of this computer

Choose **Sign out** at the bottom of the menu. "Your profiles stay on this computer but are hidden until you sign in again. Anyone who signs in here with another account can't see them." Open profiles are closed and saved first (**Close and sign out**).

On a shared or borrowed computer, tick **Also remove this account's profiles from this computer**: "For a shared computer. Synced profiles stay in your account and come back when you sign in on any computer." PassKeel warns you if any profile has never been synced, since those would be lost; confirm with **Remove and sign out**.

## The account PIN

Your 6-digit account PIN locks sensitive profiles and shows hidden ones, on all your computers. It's set and changed under **Settings > Security**. See [PIN-locked and hidden profiles](/docs/profiles/protection).

## What's stored where

- On your computer, your sign-in and proxy passwords are protected with Windows data protection, tied to your Windows account.
- Your password never leaves your computer; PassKeel's servers store only a hash of a key derived from it (Argon2id).
- Profiles are encrypted on your computer before upload.

More on the [Security](/security) page, including how to report a vulnerability.
