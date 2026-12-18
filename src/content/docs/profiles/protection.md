---
title: 'PIN-locked and hidden profiles'
nav: 'PIN, hide and auto-close'
slug: profiles/protection
description: 'Protect sensitive profiles with your account PIN, hide profiles from the list, close idle profiles automatically, and reset a forgotten PIN.'
keywords: 'pin lock protect password hidden hide show close when idle auto close forgot pin security tab'
---

The editor's **Security** tab has three protections: **Lock with PIN**, **Hide** and **Close when idle**.

## Your account PIN

One **6-digit PIN** for your whole account "opens every locked profile and shows hidden ones, on all your computers. You only need to set it once."

PassKeel asks you to **Create your PIN** the first time you lock or hide a profile. You can also create or change it under **Settings > Security**.

The PIN is checked on your computer. It's never sent to PassKeel's servers, which store only an encrypted record they can't read or test.

## Lock a profile with your PIN

Turn on **Lock with PIN** on the profile's **Security** tab. Its cookies and saved logins are encrypted, and opening it needs your PIN, on every computer.

- After you enter your PIN, PassKeel doesn't ask for it again for **5 minutes** (from PassKeel 2.1.4): locked profiles open and locks change without asking. The 5 minutes count from your PIN and aren't extended by use. They end early when you choose **Hide hidden profiles now**, lock Windows, sign out or close the PassKeel window, and when the PIN is changed or reset. The PIN is never stored on disk.
- From PassKeel 2.3, once no profile is open any more (after **Close all**, or when the last one closes), the next locked profile asks for the PIN again, even within the 5 minutes. Showing hidden profiles always asks for the PIN. [Mail accounts](/docs/mails/accounts#lock-and-hide) keep the 5 minutes.
- Opening several locked profiles at once asks for the PIN once; the others then open within the 5 minutes. **Cancel** skips a profile.
- Scripts must send the PIN with each open (`"pin": "123456"` in the [open request](/docs/local-api#open-options)).
- Removing the lock needs the PIN.
- Locked profiles show a lock icon in the list.

<div class="pk-note pk-info">

Use locks for profiles where a stranger at your keyboard could do damage: payment accounts, admin accounts, client accounts with money on them.

</div>

## Hide a profile

Turn on **Hide**: "It leaves the list, search and the API until you show hidden profiles." Hidden profiles also leave groups, counts and automation.

- To see them, choose **⋯ > Show hidden profiles…** and enter your PIN.
- They hide again when your computer locks, after 10 idle minutes, at sign-out and when PassKeel closes, or at once with **Hide hidden profiles now** (Settings > Security).

<div class="pk-note pk-warning">

"Hiding isn't encryption: it only keeps the profile out of sight. Lock it with your PIN to protect its data." Use both for profiles that must stay private.

</div>

## Wrong PINs

- The first four wrong tries in a row cost nothing.
- After the 5th to 9th wrong PIN you wait before the next try: 30 seconds, then longer, up to 5 minutes.
- After 10 wrong tries, "Your PIN is turned off on this computer after 10 wrong tries. Reset it with your account password."

## Forgot your PIN?

Choose **Forgot PIN?** and enter your account password to choose a new PIN. Nothing is re-encrypted and nothing is lost: your locked profiles open with the new PIN.

If you've forgotten your account password too: sign out, use **Forgot password?** on the sign-in page, sign in with the new password, then reset the PIN.

## Profiles with their own password

Early versions of PassKeel locked profiles with a separate password each. Those profiles still open with their password. **Settings > Security** lists them under "Profiles that still have their own password" with **Move to PIN**, which switches them to your PIN.

## Close when idle

Turn on **Close when idle** to close a profile nobody is using, which frees memory and, with a lock, locks it again:

- **Close after**: 5, 15 (the default), 30 or 60 minutes, or **Custom…** (1 to 1,440 minutes).
- PassKeel counts mouse and keyboard use in the profile's window. Profiles running automation stay open.
- A minute before, a notice says the profile "closes in a minute", with **Keep open**.
