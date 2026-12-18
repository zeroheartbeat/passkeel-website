---
title: 'Running a social media agency: one profile per client, no shared passwords'
description: 'How an agency can keep each client''s logins in its own PassKeel profile, give the team access by role, and stay in control when people or clients change.'
date: 2026-12-12
tags: ['teams', 'sharing', 'guides']
---

If you run a social media or marketing agency, you know the routine. Each client has a handful of logins: a business page, a scheduling tool, an ads account, maybe a shop back end and a shared inbox. Your team needs to get into them every day. And somewhere there is a spreadsheet, a chat thread or a password manager folder called "Client logins" that more people can read than should.

This post is for agency owners and team leads. It shows how to organise client work in PassKeel so that each client's logins live in their own browser profile, your team opens those profiles without ever seeing a password, and you can change who has access in a minute when someone joins, leaves or a client moves on.

## First, use the platforms' own access tools where they exist

Many platforms have proper ways to give an agency access: business managers, partner access, team seats, delegated roles. Where a platform offers that, use it. It's the cleanest setup, the client keeps control, and you stay within the platform's rules.

PassKeel helps with everything around it: the tools and accounts that only have one login, the client who would rather you sign in to their own account, the scheduling tool with a single seat. It doesn't change any platform's rules, and it isn't a way around them. If a platform limits how many accounts one person may run, follow that.

## One profile per client

A PassKeel profile is a separate browser with its own cookies, saved logins, history and extensions, and its own [fingerprint](/blog/fingerprint-consistency). Signing in to a client's accounts in that client's profile keeps them apart from every other client. You never sign out of one client to sign in to the next, and one client's session never leaks into another's.

A simple layout that works for most agencies:

- **One profile per client**, named after the client. If a client has several brands or regions, one profile per brand.
- **Groups** for how you work: "Retainers", "Projects", "Paused". Groups matter for sharing, as you'll see below.
- **Tags and notes** for what the team needs to know: which accounts are signed in, who the client contact is, posting days.
- **Start pages**, so the profile opens straight on the client's dashboard, inbox and scheduler.
- **A proxy** where it helps, for example a client in another country whose accounts expect a sign-in from there. See [Matching a profile to its proxy](/blog/matching-profile-to-proxy).

If you set up many similar clients, make one profile the way you like it and use it as a template. A template keeps the group, tags, notes, proxy, start pages and the settings you changed by hand, and each new profile still gets its own fingerprint.

## Put client profiles in a team workspace

PassKeel keeps profiles in **workspaces**. **My profiles** is your own; a **team workspace** is shared with the people you work with. Create one under **Team** with **New team**, then select your client profiles and choose **Move to another workspace**.

In the app's words, "A team has its own key, made on this computer and given to each member encrypted to their account." Profiles in the team are encrypted with the team's key and synced, so they're on every team member's computer that's allowed to open them, and nowhere else.

## Give people the smallest role that lets them work

Every team member has a role:

| Role | In the app's words |
|---|---|
| **Owner** | Everything, including billing and handing the team over |
| **Admin** | Every profile; invites, roles and removals (not other admins) |
| **Manager** | Every profile; creates and shares profiles |
| **Member** | Only profiles shared with them, with the permissions given |
| **Viewer** | Sees names and who has a profile open; can't open profiles |

For an agency that usually means: you're the owner; an operations lead is an admin; account managers are managers; community managers, designers and freelancers are members with only their clients' profiles shared to them.

Invite people from **Members** with **Invite people**, their e-mail address and a role. They need a PassKeel account to join, and invitations expire after 7 days.

## Share clients, not passwords

This is the part that replaces the "Client logins" spreadsheet. You sign in to the client's accounts once, in the client's profile. Then you share the **profile**, not the password. The team member opens the profile and is already signed in. They never see or type the password, and nothing needs to be copied into a chat.

Each share has permissions:

- **Open**: open and use the profile. New shares have this only.
- **Edit settings**: change the profile's settings, proxy choice, tags and notes.
- **See proxy password**: see the proxy's password.
- **Export data and automate**: export cookies and connect automation tools. Without it, the profile has no automation connection and opens without developer tools.

For a community manager, **Open** is usually enough.

To save time, share a **group** instead of single profiles: "Every team profile in the group is shared with the teammate, including profiles that join the group later." Share the "Retainers" group with your account manager, and every new retainer client you add to it is shared automatically. Group shares use simple presets: **Can open**, **Can edit** and **Full access**.

Be clear about one limit, which PassKeel states plainly: "Anyone who can open a profile can, with effort, copy its cookies. Share only with people you trust." Permissions stop mistakes and keep the app's own export and automation closed, but they can't stop a determined person who already has the data on their computer. Share with people you'd also trust with the client's work.

## Freelancers and clients outside your team

Not everyone needs a seat. **Share with any PassKeel account** lets you share a profile with someone outside the team, such as a freelance video editor or the client's own marketing person. They need a free PassKeel account; the profile counts against your plan only.

## When people or clients change

Agencies change all the time, and that's where the profile approach pays off most.

**Someone leaves.** On **Members**, choose **Remove**. "Their access ends now and every key they had is replaced." Their computers delete their copies of the team's profiles at their next check-in, about a minute later. Because they never had the passwords, you don't have to change every client password the same afternoon. If they could open a profile, it's still good practice to sign the accounts out of other sessions and change passwords for the sensitive ones, as PassKeel's own warning says.

**Someone moves to other clients.** Stop sharing one group and share another. Removing a share replaces the profile's key, "so they can't read anything saved from now on."

**A client takes their work in-house.** **Transfer…** gives the profile to the client's own PassKeel account for good, with everything signed in. They accept under **Team > Transfers**, and the profile leaves your account.

## Know who did what

Owners and admins see **Team > Audit log**: invitations, people joining and leaving, role changes, profiles shared and unshared, permission changes, transfers. You can search it or **Export as CSV**. On each computer, **Settings > Activity log** lists what was done there, including profiles opened by the app or by a script.

When a client asks "who had access to our account in March?", you can answer from the log instead of from memory.

## Which plan

Team workspaces come with every plan that has sync; the difference is seats. Solo has one seat (you), Pro has 3, Team has 10 and Scale 30 (extra seats are $2 a month each on Team, up to 100 in all, and $2.50 a month each on Scale, up to 200 in all). Seats count people, not computers: everyone can use PassKeel on as many of their own computers as they like. Plans and current prices are on the [pricing page](/pricing).

## Getting started

1. [Get PassKeel from the Microsoft Store](/download) and create an account.
2. Make one profile per client, sign in to their accounts there, and add start pages and notes.
3. Create a team, move the client profiles in, and invite your team with the smallest role that fits.
4. Share groups of clients, not passwords.

For the details, see [Workspaces, roles and invitations](/docs/teams/workspaces), [Sharing, permissions and transfers](/docs/teams/sharing) and our earlier post on [teams, roles, sharing and transfers](/blog/teams-roles-sharing-transfers).
