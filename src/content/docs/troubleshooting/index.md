---
title: 'Troubleshooting'
slug: troubleshooting
description: 'What PassKeel''s messages mean and how to fix them: profiles that don''t open, proxies, sign-in and licence problems, the background service, and sync.'
keywords: 'troubleshooting error didn''t open proxy failed sign-in licence offline not responding crash exit code vcruntime140.dll missing background service not running sync problem fix'
---

Start with the message PassKeel shows: most come with a button that fixes the problem or tells you where to look. If nothing here helps, [create a support bundle](/docs/troubleshooting/support-bundle) and send it to us.

## A profile doesn't open

When a profile fails to open, PassKeel shows "*name* didn't open" with the reason and the next step. Every variant has **Show log** and **Details**.

| Reason | What to do |
|---|---|
| The proxy didn't respond or refused the login | **Edit proxy** to fix the address or login, or **Open anyway** to open without the check (pages won't load until the proxy works). See [Proxy problems](/docs/proxies/troubleshooting). |
| A setting isn't valid | **Fix it for me** corrects it, or **Edit profile** to change it yourself. |
| The browser closed while starting | **Try again**. If it keeps happening, send a support bundle. |
| It's open on another computer | See [Hand-over](/docs/sync/hand-over). |
| "Can't reach the sync server to open *name*" | Check your connection, or **Open offline** if no other computer uses the profile. See [Offline use](/docs/sync/how-it-works#offline-use). |
| It's locked with a PIN | Enter your account PIN. See [PIN-locked and hidden profiles](/docs/profiles/protection). |
| Your plan's limit is reached | See [Plans and limits](/docs/account/plans#what-happens-at-a-limit). |

### When the browser stops

If the browser closes on its own, **Details** names the reason:

| Reason | Meaning and fix |
|---|---|
| The browser stopped unexpectedly | A crash. Reopen the profile; if it keeps happening, send a support bundle (it lists the crash report). |
| PassKeel ended the browser | It didn't close in time, or you chose **End**. Recent changes may not have been saved; reopen the profile. |
| This profile is already open in another Keel window | Switch to that window or close it. If none is visible, end the profile's Keel process in Task Manager. |
| Keel rejected the profile's settings | Fix the setting named in the error. If you didn't edit settings by hand, send a support bundle. |
| The proxy rejected its credentials at start-up | Check the proxy's user name and password in **Proxies**. |
| The storage key doesn't match | The profile's folder belongs to another profile or computer. Nothing was changed. Send a support bundle. |
| This Keel build can't run PassKeel profiles | PassKeel is pointed at the standalone Keel browser instead of Keel Engine. Reinstall PassKeel. |

### "Not responding"

If a profile's browser stops answering for about 15 seconds, its status shows **Not responding** with an **End** button. Wait a moment (a heavy page can cause it), or choose **End** and reopen the profile.

## Sign-in problems

| Message | Fix |
|---|---|
| "Wrong e-mail address or password, or the address isn't confirmed yet…" | Check both; confirm your address from the e-mail we sent; or [reset your password](/docs/account/security#reset-a-forgotten-password). |
| "The two-factor code is wrong or was already used" | Wait for the next code in your authenticator app. |
| "The code doesn't match; check the device's clock" | Set your phone's (and computer's) clock to automatic time. |
| Lost your phone | Use a recovery code on the password-reset page; see [Recovery codes](/docs/account/security#recovery-codes). |

## Licence states

The **Plan and licence** card on the Account page, and a banner when needed, show the licence state:

| State | Meaning and fix |
|---|---|
| **Not signed in** | Sign in to open and create profiles. |
| **Offline: grace running out** | PassKeel hasn't reached its service for over 48 hours. Get online within the next day. |
| **Sign-in required** | "PassKeel couldn't reach the PassKeel service for 72 hours." Get online; nothing was deleted. |
| **Clock problem** | Your computer's clock is far off. Set it to automatic time. |
| **Licence not valid** | Sign out and in again; if it stays, contact support. |
| **Account suspended** | Your account was suspended under our terms. "Contact support to appeal." |

## The background service

PassKeel's window talks to a background service that runs the profiles, the API and sync.

- **"PassKeel isn't running."** The service isn't started. Choose **Start PassKeel**.
- **"…background service isn't responding"** Choose **Retry now**. If it doesn't recover, quit PassKeel from the tray icon and start it again.
- **Scripts can't connect** (connection refused on port 50325): the service isn't running, or another program uses the port. Check **Settings > API**.

## Low memory

When the computer runs low on memory, PassKeel shows a banner suggesting you close profiles you're not using. Each open profile is a full browser; plan for about 600 MB each.

## Install and start-up

- **"VCRUNTIME140.dll was not found"** on start-up: you have an early build. Install the [current version](/download) from the Microsoft Store, which doesn't need it.
- **The Microsoft Store won't install PassKeel**: check that Windows is up to date (Windows 10 version 2004 or later, or Windows 11) and try again, or install it with winget instead. See [Install PassKeel](/docs/getting-started/install).
- **Two PassKeel entries in Settings > Apps**: the earlier setup version is still installed next to the Store version. See [Moving from the setup version](/docs/getting-started/install#moving-from-the-setup-version).

## Sync problems

A profile with **Sync problem** status: open its **Sync…** dialog to see why. Common causes:

- No connection: it retries by itself (after 1, 2, 4, 8 and then every 15 minutes) or choose **Sync now**.
- **Not synced: plan full** or storage full: see [Plan limits](/docs/sync/how-it-works#plan-limits).
- **Two versions**: see [Conflicts](/docs/sync/versions#conflicts-two-versions).

## Logs

**Settings > Diagnostics > Logs** shows PassKeel's own log; a profile's **Show log** shows its browser log. **Settings > About > Copy version details** copies the versions to paste into a message to us.
