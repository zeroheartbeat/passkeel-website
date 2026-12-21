---
title: 'Customer support teams: many client consoles, one profile each'
description: 'For support teams that sign in to clients'' admin consoles every day: one browser profile per client, shared with the right people, without passing passwords around.'
date: 2026-12-21
tags: ['teams', 'sharing', 'guides']
---

If your team supports other businesses, your day probably runs through other people's admin consoles. A hosting panel for one client, a shop back office for another, a help desk, a payment dashboard, a cloud account. Each client gave you access, and each one expects you to use it carefully.

This post is for support leads, managed service providers and outsourced help desks who work in many clients' consoles. It shows how to give each client its own browser profile in PassKeel, how to share those profiles with the agents who need them, and how to keep track of who can open what.

## The everyday problem

Support work in a normal browser tends to drift into one of a few habits:

- **One browser, many sign-ins.** Agents sign out of one client's console and into the next. Sooner or later someone acts in the wrong client's account because the tab looked the same.
- **A shared password sheet.** Logins live in a spreadsheet or a chat message. Nobody knows who has a copy, and when someone leaves, every password should change.
- **Sessions tied to one desk.** The person who signed in last week has the working session on their laptop. When they're off sick, the next person has to sign in again, often with a two-step code sent to a phone they don't have.

## One profile per client

In PassKeel, a **browser profile** is a separate browser with its own cookies, saved logins, tabs and extensions. Nothing crosses from one profile to another, so a session for Client A can't leak into Client B's console.

A simple layout for a support team:

- **One profile per client**, named after the client: "Client - Northwind", "Client - Bluebird Retail".
- A **group** per tier or per region, and **tags** for the systems inside ("hosting", "shop", "billing"), so an agent can filter the list quickly.
- The profile's **notes** for what an agent needs to know: the client's escalation contact, office hours, which console is which. Keep passwords out of notes; that's what the profile's saved logins and the client's own access controls are for.

Profiles open where you left off by default (**Continue where I left off**). For support, fixed tabs are often better. On the editor's **General** tab, under **When it opens**, choose **Open start pages** and list the client's consoles, one per line. Every agent then starts on the same pages, in the same order. See [Start pages and sessions](/docs/profiles/start-pages).

## Ask each client for named access first

Before you set anything up, ask each client how they want you to sign in. Many consoles let a client create a separate user for each of your agents, with its own role and its own two-step sign-in. That is usually the best answer: the client can see who did what, and can remove one person without touching the others.

Where a console offers that, give each agent their own profile for that client, or one shared client profile where each agent saves their own login. Where the client gives you one support login on purpose, share the profile that holds it, as below. Either way, follow the client's rules and their contract with you. PassKeel keeps sessions apart; it doesn't change what a client has allowed.

## Put client profiles in a team workspace

Client profiles should belong to your business, not to whoever created them. In PassKeel, that means a **team workspace**. Profiles in a team are encrypted with the team's key, and they stay with the team when people come and go. Team workspaces need a plan with sync; how many people you can invite depends on the plan's members. The [workspaces and roles](/docs/teams/workspaces) page has the details.

Then give everyone the smallest role that works:

| Role | For whom, in a support team |
|---|---|
| **Owner** | The person responsible for the account and billing |
| **Admin** | Support leads who invite people and change roles |
| **Manager** | Team leads who create client profiles and share them |
| **Member** | Agents: they see only the profiles shared with them |
| **Viewer** | People who need to see who has which profile open, without opening any |

Most agents should be **members**. A member sees only the client profiles shared with them, so a new hire on the retail desk never sees the finance clients at all.

## Share by client group, not by password

Instead of sharing profiles one by one, share a **group** with an agent. Every team profile in the group is shared with them, including client profiles added to the group later, and a profile that leaves the group stops being shared. When you take on a new client, add its profile to the right group and the whole desk has it.

Group shares come with three presets: **Can open**, **Can edit** and **Full access**. For most agents, **Can open** is enough. It lets them open the profile and work in the client's console, and nothing more:

- They can't change the profile's settings or proxy (that's **Edit settings**).
- They can't see the proxy's password (**See proxy password**).
- They can't export cookies or connect automation tools, and the profile opens without developer tools (**Export data and automate**).

The agent never sees the client's password: the console is already signed in.

Be honest with yourself about the limits. In the app's words: "Anyone who can open a profile can, with effort, copy its cookies. Share only with people you trust." Permissions keep honest people from mistakes. They don't replace trusting the people on your team. The full list is on [Sharing, permissions and transfers](/docs/teams/sharing).

## One person in a client console at a time

A synced profile is open on one computer at a time. That suits support work: two agents can't unknowingly work in the same client session.

When an agent opens a profile a teammate has open, PassKeel says which computer has it and since when. The agent chooses **Ask to close it there**. On the teammate's computer, a notice offers **Keep it open** or **Close and hand over**. If nobody answers and the profile isn't being used, it is handed over after the idle time set under **Settings > Sync > Let another computer take a profile** (10 minutes by default). Nobody loses a session mid-call. See [Hand-over between computers](/docs/sync/hand-over).

For shift changes, this means the late shift picks up the same signed-in session the early shift used, on their own computer, usually without signing in again or waiting for a two-step code.

## Protect the sensitive consoles

Some client consoles can do real damage: billing, domain settings, payment dashboards. On the profile's **Security** tab:

- **Lock with PIN**: the profile's cookies and saved logins are encrypted, and opening it needs your PIN, on every computer.
- **Close when idle**: the profile closes after a set time without mouse or keyboard use in its window (15 minutes by default). With a lock, it is locked again. Useful when agents step away from a shared desk.

Details are on [PIN-locked and hidden profiles](/docs/profiles/protection). Also ask every agent to turn on two-step sign-in for their own PassKeel account.

## Know who did what

Clients often ask "who was in our account on Tuesday?" Your own records should help answer that.

- **Team > Audit log** (owners and admins) lists invitations, role changes, shares, permission changes and transfers. You can search it and **Export as CSV**.
- **Settings > Activity log** on each computer lists profiles opened and closed there, by a person or by a script. It stays on that computer.

The client's own console logs remain the main record of actions inside their account.

## When an agent leaves, or a client leaves

When an agent leaves, an admin chooses **Remove** on the **Members** tab. Their access ends and every key they had is replaced, and their computers delete their copies of the team's profiles at their next check-in. Copies they already downloaded can't be recalled, so for clients where it matters, also ask the client to sign that session out and change the password. Our post on [when an employee leaves](/blog/when-an-employee-leaves) goes through the whole checklist.

When a client relationship ends, remove the profile from your groups so nobody opens it by habit, ask the client to remove your access on their side, then move the profile to the trash.

## What PassKeel doesn't do

PassKeel keeps each client's sessions apart and lets you share them without sharing passwords. It doesn't manage the client's own users, it doesn't record what agents do inside a console, and it isn't a VPN. If a client only allows access from certain IP addresses, give that client's profile a proxy with a fixed address the client has approved.

## Getting started

Install PassKeel from the Microsoft Store on the [download page](/download). Create a team workspace, make one profile for your busiest client with its consoles as start pages, and share it with two agents with only the **Open** permission. Then add the rest of your clients the same way.
