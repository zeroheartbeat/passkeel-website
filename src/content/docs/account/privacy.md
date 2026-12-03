---
title: 'Privacy settings and deleting your account'
nav: 'Privacy and deletion'
slug: account/privacy
description: 'The anonymous usage statistics setting and how to turn it off, what PassKeel records for security, and how to delete your account (with a 7-day grace period).'
keywords: 'privacy usage statistics telemetry opt out PASSKEEL_NO_TELEMETRY delete account deletion erase data accountability records gdpr'
---

## Anonymous usage statistics

When PassKeel's background service starts, it sends one anonymous "launch" event, so we know how many installations are in use and on which versions. In the app's words: "When PassKeel starts, it sends only a random install ID, the app version and the Windows version. Never your profiles, sites, proxies, account or anything you type."

The event also carries a random ID for that start, the time, and whether PassKeel runs under an automated test system. Full details: [Telemetry](/telemetry).

### Turn it off

**Settings > Privacy > Send anonymous usage statistics**: switch it off. It's on by default, and PassKeel tells you once, with a banner, the first time.

Turning it off stops sending at once and deletes any event waiting to be sent.

For managed installations, set the environment variable `PASSKEEL_NO_TELEMETRY=1`. The switch then shows "Turned off on this computer (PASSKEEL_NO_TELEMETRY=1)" and can't be turned on.

![The Privacy section of Settings with the anonymous usage statistics switch and what is and isn't collected.](../../../assets/shots/app/settings-privacy.webp)

## What PassKeel records for security

Separately from usage statistics, and needed to run the service, PassKeel's servers record "which computer and network address use your account, and when profiles open. Never your browsing or what's in your profiles." For profile opens this includes the proxy's type, address and port (never its user name or password). It applies to all profiles, including those kept only on one computer.

These records are used for security and to prevent abuse of the service, and are kept for 12 months. The [Privacy policy](/privacy) explains them in full.

Crash reports stay on your computer: "Kept on this computer; PassKeel never uploads them." They're included in a support bundle only as names and sizes.

## Delete your account

**Account > Delete account…**:

> Permanently deletes your PassKeel account, its encryption keys and every profile stored in the cloud, 7 days after you confirm. Profiles on this computer are kept but stop syncing. Until then you can cancel here.

1. Enter your password, and a two-step code if that's on.
2. Type **DELETE** to confirm.
3. Confirm: "Your other computers are signed out now, and in 7 days your account and all cloud profiles are erased for good."

During the 7 days, PassKeel shows "This account will be deleted on *date*, with every synced profile. Syncing is paused." **Keep my account** cancels the deletion. We also e-mail you.

After 7 days, your account, its keys, the workspaces you own, every cloud profile and version, your computers, sessions and team audit log are erased. The address can be used for a new account.

**What remains after deletion:** invoices (once paid plans exist), and the security records described above until their 12-month retention ends (longer only under a legal obligation). Encrypted backups roll over within 30 days.

<div class="pk-note pk-warning">

Before you delete: hand over or transfer team workspaces and profiles others depend on. Profiles on your computers stay there but can no longer be opened once your account is gone, since opening needs a signed-in account; [transfer](/docs/teams/sharing#transfer-a-profile) any you want to keep to another account first.

</div>
