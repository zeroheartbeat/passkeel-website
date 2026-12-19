---
title: 'A security checklist for IT: what PassKeel stores, where, and how to lock it down'
description: 'For IT and security leads: where PassKeel keeps profile data, what is encrypted and by whom, PIN locks, sign-out, logs and telemetry, as a checklist.'
date: 2026-12-19
tags: ['security', 'teams', 'guides']
---

Someone on your team wants to use PassKeel for client accounts, marketplace stores or ad accounts. Before you say yes, you have fair questions. Where does the data sit? What leaves the computer? Who could read it? What happens when a laptop goes missing or a person leaves?

This post is for IT admins, security leads and the person in a small company who ends up doing both jobs. It's a checklist for one afternoon, tied to what PassKeel actually does and doesn't do.

## 1. Know where the data lives on each computer

Everything PassKeel stores on a computer is in one folder: `%LOCALAPPDATA%\PassKeel`. That covers the profiles database, each profile's browser data, the installed browser versions, logs and settings. **Settings > Data and storage** shows the **Data folder**, **Profiles folder** and **Logs folder**, each with **Show folder**, so you don't have to guess.

Because it sits under the Windows user's own local app data, it belongs to that Windows account.

**Check:** the folder is on an encrypted disk on every laptop. PassKeel protects its own secrets (next point), but it is not full-disk encryption.

## 2. Understand what is encrypted, and by whom

There are three layers, and it helps to keep them apart.

- **Secrets on the computer.** Storage keys, proxy passwords, API keys and tokens are encrypted with Windows data protection, tied to the Windows account.
- **PIN-locked profiles.** When a profile has **Lock with PIN** turned on, its cookies and saved logins are encrypted, so a copy of the profile's files is useless without the PIN. Opening it asks for the PIN on every computer.
- **Synced profiles.** Each profile is encrypted on the computer before upload, with AES-256-GCM, and sent over TLS. The servers store only the encrypted result. Data is stored in the EU (Germany, AWS Frankfurt).

**The trade-off, stated plainly.** So that a forgotten password can be reset by e-mail without losing every profile, PassKeel keeps a sealed recovery copy of the account key. The key that opens it is held apart from the database and its backups and used only for resets. That means **PassKeel could technically decrypt synced profiles**: sync is not end-to-end encrypted against us. If a profile must never leave the computer, open its **Sync…** dialog and turn off **Sync this profile**. Its status becomes **Only on this computer**, and it never reaches our servers. The full explanation is in [How cloud sync works](/docs/sync/how-it-works#how-its-encrypted).

**Check:** decide which profiles may sync and which must stay **Only on this computer**, and write it down.

## 3. Protect the accounts, not just the computers

Each person signs in to PassKeel with their own account. Make these part of onboarding:

- **Two-step sign-in.** Under **Account**, **Two-step sign-in** adds a 6-digit code from an authenticator app when signing in on a new computer. The docs call it the most effective protection for an account, especially for team owners and admins. It shows 10 recovery codes once; have people save them in the company password manager.
- **Sessions.** Sessions last 30 days. **Account > Computers** lists every computer signed in, with system, graphics and when each was last seen, and **Sign out** next to one "ends its sessions and releases the profiles it has open".
- **Password changes.** When someone changes their password, they can tick **Sign out all other computers** if they think someone else knows the old one.

**Check:** every owner and admin has two-step sign-in on. Nobody shares one PassKeel account between people; give each person their own and share profiles instead.

See [Account security](/docs/account/security) for each step.

## 4. Lock the profiles that can do damage

The account PIN is one 6-digit PIN per account. It's checked on the computer and never sent to PassKeel's servers. On a profile's **Security** tab you'll find three protections:

- **Lock with PIN** for payment, admin and client accounts with money on them. After a correct PIN, PassKeel doesn't ask again for 5 minutes. That window ends early when Windows locks, at sign-out, when the PassKeel window closes, or with **Hide hidden profiles now**.
- **Hide** keeps a profile out of the list, search and the API until someone shows hidden profiles with the PIN. Hiding isn't encryption, so use it together with the lock.
- **Close when idle** closes an unused profile after 5 to 60 minutes (or a custom time), which also locks a PIN-locked profile again.

**Check:** sensitive profiles are locked, and Windows itself locks after a short idle time, which ends the PIN window. More in [PIN-locked and hidden profiles](/docs/profiles/protection).

## 5. Shared and borrowed computers

When a person signs out, their profiles stay on the computer but are hidden; anyone who signs in with another account can't see them. On a shared or borrowed computer, there is a stronger option: tick **Also remove this account's profiles from this computer** when signing out. Synced profiles come back when that person signs in elsewhere. PassKeel warns if any profile was never synced, because those would be lost.

**Check:** a written rule for shared PCs, for example "always sign out with **Also remove this account's profiles from this computer**".

## 6. Give people the smallest role

In a team workspace, profiles are encrypted with the team's key, not one person's. Roles run from **Owner** and **Admin** through **Manager** and **Member** to **Viewer**, who sees names and status but can't open profiles. Members only see profiles shared with them, with the permissions given. For example, exporting cookies from a shared profile needs the **Export data and automate** permission. That matters, because exported cookies are as good as being signed in.

When someone leaves, **Remove** ends their access: "Their access ends now and every key they had is replaced." Be honest with yourself about the limit: removal can't undo what a person already saw. If that matters, sign the affected accounts out of their sites and change their passwords. Our post on [when an employee leaves](/blog/when-an-employee-leaves) walks through the day itself, and [Workspaces, roles and invitations](/docs/teams/workspaces) has the full role table.

**Check:** most people are **Member**; only people who manage the team itself are **Admin**.

## 7. Know what is logged, and where

PassKeel keeps two logs:

- The **team audit log** (**Team > Audit log**, owners and admins only) records invitations, role changes, team keys, sharing, transfers and profiles moved in or out. You can search it and **Export as CSV**.
- The **activity log** (**Settings > Activity log**) lists what was done on that computer, by a person in the app or by a script through the API: profiles opened and closed, cookies exported, API keys created or deleted, settings changed. It stays on that computer and exports as CSV or JSON.

Separately, for security and abuse prevention, PassKeel's servers record which computer and network address use an account, and when profiles open, never the browsing or what's in the profiles. These records are kept for 12 months. See [Team audit log and activity log](/docs/teams/activity-log).

## 8. Scripts and the local API

If your team automates, the local API listens only on `127.0.0.1`, so other computers on the network can't reach it. Every request needs an API key, and requests from web pages without a valid key are refused. Give each script its own key with a clear label, so you can revoke one tool without stopping the others. Scripts that open PIN-locked profiles must send the PIN with each open.

**Check:** no API keys in shared documents or source code; one key per tool.

## 9. Telemetry, crash reports and support bundles

When PassKeel starts, it sends one anonymous launch event: in the app's words, "only a random install ID, the app version and the Windows version. Never your profiles, sites, proxies, account or anything you type." It's on by default. Turn it off under **Settings > Privacy > Send anonymous usage statistics**, or, for managed installations, set the environment variable `PASSKEEL_NO_TELEMETRY=1`, which turns it off and keeps it off.

Crash reports stay on the computer; PassKeel never uploads them. A support bundle is a zip made on the computer and never uploaded. You decide whether to send it, and it contains nothing from inside a profile. Details are on [Privacy settings](/docs/account/privacy) and the [Telemetry](/telemetry) page.

## What PassKeel doesn't do

A fair checklist includes the limits. PassKeel isn't a VPN, it isn't full-disk encryption, and it can't protect a computer that is already compromised. Because of the recovery copy described above, sync isn't end-to-end encrypted against PassKeel. And no setting replaces good habits: separate accounts per person, locked screens and two-step sign-in on the sites themselves. The [Security](/security) page lists what we do on our side and how to report a vulnerability.

## Getting started

Install PassKeel from the Microsoft Store on the [download page](/download), then work through this list with one test profile before you roll it out. Start with two-step sign-in, the PIN and the sync decision.
