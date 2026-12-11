---
title: 'Enter your PIN once, work for 5 minutes: PassKeel 2.1.4'
description: 'PassKeel 2.1.4 stops asking for your PIN on every click. What the 5 minutes cover, what ends them early, and why your locked profiles stay protected.'
date: 2026-12-11
tags: ['security', 'product']
---

If you keep a few PassKeel profiles locked (your bank, a client's ad account, the admin login for your shop), you've probably met the PIN prompt more often than you'd like. Open one profile: PIN. Open the next: PIN again. Show your hidden profiles, then unlock one of them: PIN, PIN.

That was on purpose. Earlier versions kept no "unlocked for a while" state at all, so every single action asked. It was safe, and it was tiring. PassKeel 2.1.4, now in the Microsoft Store, changes it in a small way that you'll notice every day:

**After you enter your PIN, PassKeel doesn't ask for it again for 5 minutes.**

This post explains what those 5 minutes cover, what ends them early, and why the change doesn't weaken the protection on your locked profiles. It's written for anyone who uses PassKeel on their own computer; if you run automation, there's a short section for you near the end.

## A quick reminder: what the PIN protects

PassKeel has one **6-digit PIN** for your whole account. In the app's words, it "opens every locked profile and shows hidden ones, on all your computers. You only need to set it once."

You use it in two places:

- **Lock with PIN** (the profile's **Security** tab) encrypts the profile's cookies and saved logins. Without your PIN, the profile can't be opened, on any computer.
- **Hide** takes a profile out of the list, search and the API until you choose **Show hidden profiles…** and enter your PIN. As the app puts it: "Hiding isn't encryption: it only keeps the profile out of sight." Use both for profiles that must stay private.

Your PIN is checked on your computer and is never sent to PassKeel's servers. We wrote more about choosing between these protections in [Lock, hide and sign out](/blog/lock-and-hide-profiles-on-shared-computers).

## What changed in 2.1.4

When you enter the right PIN in the PassKeel app, a 5-minute window starts. During it:

- **Locked profiles open without asking.** Open your bank profile, close it, open your client's profile: one PIN for both.
- **Locks change without asking.** Turning **Lock with PIN** on or off for another profile doesn't prompt again.
- **Hidden profiles show without asking.** Show them, find the one you need and open it, all on the same PIN.
- **Opening several locked profiles at once asks once.** Select five locked profiles and start them together: you type the PIN for the first, and the rest follow.

The prompt itself says so now: "This profile is locked. Enter your PIN to open it. PassKeel won't ask again for 5 minutes."

The 5 minutes count from the moment you entered your PIN. Using PassKeel doesn't extend them. When they're over, the next locked profile asks again, and a new 5 minutes start.

## What ends the 5 minutes early

The window is meant for "I'm at my desk working", so anything that suggests you've stepped away closes it straight away:

- **You lock Windows** (Windows key + L, or your screen locks by itself).
- **You choose Hide hidden profiles now** under **Settings > Security**. Use it when someone walks up to your desk.
- **You sign out of PassKeel.**
- **You close the PassKeel window.**
- **Your PIN is changed or reset**, or turned off after too many wrong tries.

The same events also hide your hidden profiles again, so the two work together: walk away, lock Windows, and when you come back your hidden profiles are out of sight and the next locked profile asks for your PIN.

## Why this is still safe

Fair question: if PassKeel stops asking, isn't something left unlocked?

**The protection on disk doesn't change.** A locked profile's cookies and saved logins stay encrypted on your computer, and in the cloud if you sync it. The 5 minutes don't decrypt anything in advance; they only mean PassKeel can open the next profile for you without a new prompt.

**Nothing is written down.** PassKeel keeps the 5 minutes in memory only. They're never saved to disk and never sent anywhere, so they don't survive closing the window, signing out or restarting your computer.

**Only you, in the app, get the 5 minutes.** Scripts and API keys don't. More on that below.

**Wrong guesses are still limited.** After the 5th wrong PIN, PassKeel makes you wait before the next try (starting at 30 seconds, up to 5 minutes). After 10 wrong tries, the PIN is turned off on that computer until you reset it with your account password.

In short, the 5 minutes protect against the same thing as before (someone who doesn't know your PIN) and only remove the prompts that protected you from yourself.

## A few everyday examples

**Morning admin.** You open your three locked client profiles to check overnight orders. Before 2.1.4 that was three PINs; now it's one.

**Finding a hidden profile.** You keep a couple of profiles hidden on a family PC. You show them with your PIN, open the one you need, and it doesn't ask again. When you lock Windows to step away, they're hidden again.

**Someone stops by your desk.** Choose **Hide hidden profiles now** in **Settings > Security**, or just lock Windows. Both end the 5 minutes at once.

If you use PassKeel on an [office PC and at home](/blog/office-and-home-profiles-everywhere), the same rules apply on each computer, and the 5 minutes on one don't carry over to the other.

## If you use the Local API or automation

Automation is unchanged. A script that opens a locked profile through the [Local API](/docs/local-api) still sends the PIN with every open request, and API keys never get the 5-minute window, even right after you entered your PIN in the app. That's deliberate: a script that runs unattended shouldn't inherit an unlock you made by hand. See [Automation with the Local API](/blog/automation-with-the-local-api) for how scripts open profiles.

## Getting started

PassKeel 2.1.4 is in the Microsoft Store now, and the Store updates PassKeel by itself. If you already have it from the Store, you'll get 2.1.4 automatically; you can also open **Library** in the Store and choose **Get updates** to update right away.

New to PassKeel? [Get it from the Microsoft Store](/download), create your first profile, and set your PIN the first time you lock or hide one. The full details are in [PIN-locked and hidden profiles](/docs/profiles/protection).
