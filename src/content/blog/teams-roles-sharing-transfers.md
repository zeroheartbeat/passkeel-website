---
title: 'Teams in PassKeel: roles, sharing and transfers'
description: 'How team workspaces, the five roles, per-profile permissions, group shares and transfers fit together, and what sharing a browser profile can and cannot protect.'
date: 2026-11-25
tags: ['teams', 'sharing', 'guides']
---

Most people who run many browser profiles don't run them alone. An agency has account managers and a team lead. An e-commerce business has a few people looking after shops in different countries. A QA group hands test profiles back and forth. PassKeel's team features exist so that these people can use the same profiles without passing passwords around in chat, and so that the person in charge can see who did what.

This post explains the pieces: workspaces, roles, sharing with permissions, group shares, transfers, and the logs. It ends with the limits of sharing, because a browser profile is a strange thing to share and we'd rather you knew exactly what permissions do.

## Workspaces

Every account has a personal workspace, **My profiles**. A **team workspace** is a second place for profiles, shared with the people in it. You can be in several teams, and **All profiles** shows everything you can see in one list.

A team has its own encryption key, made on the computer that created it and given to each member encrypted to their account. Profiles in the team are encrypted with the team's key rather than anyone's personal key. That's what lets the team keep working when someone leaves: their access ends, and the keys they had are replaced.

To bring existing profiles into a team, select them and choose **Move to another workspace**. The profile gets a new key in the team and counts against the team's plan.

## Five roles

Each member has one role. The app describes them in one line each:

- **Owner**: everything, including billing and handing the team over.
- **Admin**: every profile; invites, roles and removals (not other admins).
- **Manager**: every profile; creates and shares profiles.
- **Member**: only profiles shared with them, with the permissions given.
- **Viewer**: sees names and who has a profile open; can't open profiles.

A typical agency setup is one owner, an admin or two who manage people, managers who look after groups of client accounts, and members who work in the profiles shared with them. Viewers suit someone who needs to see which accounts are in use without touching them.

Some actions are deliberately narrow. Only owners and admins can transfer a team's profiles out, see the audit log, or take a profile over from a computer that has stopped responding. The owner can't simply leave; they hand the team over to an admin first with **Make owner…**.

## Inviting people

**Invite people** on the Members tab takes an e-mail address and a role, and the role picker explains what each role can do. The person gets an e-mail and sees the invitation in PassKeel; they need a PassKeel account to join. Invitations expire after 7 days.

A **seat** is a person. Seats come with your plan (Pro 3, Team 10, Scale 30) and cover everyone in all the teams the owner owns, the owner included, plus pending invitations. Computers aren't counted: each person can use PassKeel on as many of their own computers as they like.

## Sharing a profile

Managers and above see every profile in the team. Members see only what's shared with them, so sharing is how work gets handed out. **Share…** on a profile adds a teammate with a set of permissions:

- **Open**: open and use the profile. New shares have only this.
- **Edit settings**: change the profile's settings, proxy choice, tags and notes.
- **See proxy password**: see, and change, the proxy's password.
- **Export data and automate**: export cookies and connect Puppeteer, Playwright or Selenium. Without it, the profile has no automation connection and opens without developer tools.

A profile must be synced to be shared, since sharing works through the cloud copy.

For larger teams, sharing profiles one by one gets old quickly. **Group shares** share every team profile in a group with a teammate, including profiles that join the group later, using three presets: **Can open**, **Can edit** and **Full access**. Move a profile into the "Client A" group and everyone who works on Client A has it.

## Sharing outside the team

Sometimes the person who needs a profile isn't in your team: a client who wants to check their own account, or a contractor for a week. On every plan with sync (Solo and up), **Share with any PassKeel account** shares a profile with anyone who has a PassKeel account, on any plan, Free included. The profile still counts only against your plan.

## Transfers

A share keeps the profile yours. A **transfer** gives it away for good: the profile moves to the other account with all its versions and data and counts against their plan, and you lose access once they accept. It's the right tool when an account changes hands: a client takes their accounts in-house, or a project moves to another company.

Transfers are offered by e-mail address, wait for the recipient to **Accept** or **Decline**, and expire after 14 days. They're available on every plan with sync (Solo and up).

## Who did what

Teams have two kinds of record. The **team audit log** (owners and admins) lists invitations, joins and removals, role changes, key changes, shares and permission changes, transfers and moves, with the computer and time; it can be exported as CSV. Each computer also keeps an **activity log** of what was done on that computer, including whether an action came from the app or a script.

Alongside sharing, [hand-over](/blog/encrypted-sync-and-hand-over) keeps teams from tripping over each other: a profile is open on one computer at a time, and a teammate's computer hands it over only after it's been idle for a while, so nobody loses their work mid-session.

## What permissions can't do

Here's the honest part. When someone opens a profile, its cookies and storage are on their computer, because that's how a browser works. PassKeel enforces **Open** on its server: without it, they can't get the profile at all. The other three permissions are enforced by their PassKeel app, which keeps its own export, proxy-password and automation features closed. That stops mistakes and keeps honest people honest. It can't stop a determined person who already has the data on their computer from copying a cookie by other means.

The same goes for taking access away. **Stop sharing** or removing a member replaces the profile's key, so they can't read anything saved from then on, and their computers delete their copies at the next check-in. Copies they already downloaded can't be recalled.

So: share with people you trust, give each person the smallest role and permissions that let them work, and if someone leaves on bad terms, also sign the affected accounts out of their sites and change their passwords.

## Getting started

Teams with more than one person need a plan with seats for them: Pro (3 seats), Team (10) or Scale (30). Extra seats are $2 a month each on Team, up to 100 in all, and $2.50 a month each on Scale, up to 200 in all; for more, contact us. The guides go step by step: [workspaces, roles and invitations](/docs/teams/workspaces), [sharing, permissions and transfers](/docs/teams/sharing), and [the audit and activity logs](/docs/teams/activity-log).
