---
title: 'When an employee leaves: keep the accounts, not the risk'
description: 'How to make sure the browser profiles someone worked in stay with your business when they leave, and how to end their access cleanly in PassKeel.'
date: 2026-12-13
tags: ['teams', 'sharing', 'guides']
---

Someone on your team hands in their notice. They've spent two years running your marketplace stores, or your clients' social accounts, or your ad accounts. Every one of those accounts lives in a browser profile they open every day. The question nobody asked when they joined suddenly matters: **whose profiles are those?**

This post is for business owners, team leads and operations managers who use PassKeel with a team. It covers how to set things up so a departure is routine, and what to do on the day someone leaves.

## The problem: accounts that live in one person's browser

When people work in their own browser, the business's accounts end up in places the business doesn't control: a personal Chrome profile, a laptop that goes home, a password manager tied to a private e-mail. When the person leaves, you get one of two outcomes. Either they hand things over carefully and nothing is lost, or a store or an ad account is locked behind a session that no longer exists and a 2FA device that just walked out the door.

Neither outcome should depend on how the goodbye went. The fix is to decide, from day one, where work profiles live.

## Step one: work profiles live in a team workspace

PassKeel organises profiles in **workspaces**. Every account has **My profiles**, its personal workspace. A **team workspace** is shared with the people you work with, and it comes with every plan that has sync; how many people you can invite depends on your plan's seats (Pro has 3, Team 10, Scale 30, with extra seats on Team and Scale).

The difference matters at a departure:

- Profiles in a **team** belong to the team. They're encrypted with the team's key, not with any one person's. When someone leaves, the profiles stay; only that person's access ends.
- Profiles in **My profiles** belong to that person's account.

So the most useful rule is simple: **business accounts are opened in team profiles**. If someone created profiles in their personal workspace before you set up the team, they can select them and choose **Move to another workspace** to bring them into a team where they're owner, admin or manager. The profile must be closed everywhere, and any shares it had end; you share it again from the team. A member can't move profiles into the team, but can transfer them to a colleague (below).

## Step two: give people the smallest role that works

Roles decide what a departure can take with it. PassKeel has five:

| Role | In the app's words |
|---|---|
| **Owner** | Everything, including billing and handing the team over |
| **Admin** | Every profile; invites, roles and removals (not other admins) |
| **Manager** | Every profile; creates and shares profiles |
| **Member** | Only profiles shared with them, with the permissions given |
| **Viewer** | Sees names and who has a profile open; can't open profiles |

Most operators can be **members** with only the profiles they need shared to them. When you share, choose what they can do: **Open**, **Edit settings**, **See proxy password**, **Export data and automate**. Someone who could never export cookies or see a proxy password has much less to take with them. Sharing a **group** instead of single profiles keeps this tidy: new profiles in the group are shared automatically, and a profile that leaves the group stops being shared.

## On the day someone leaves

### 1. Look at what they had

Owners and admins can open **Team > Audit log**. It records shares and permission changes, transfers, profiles moved in or out of the team, role changes and members joining or leaving, each with the computer and the time. **Export as CSV** if you want a copy for your records. The team's **Browser profiles** tab and each profile's **Access** tab show who has access to what.

### 2. Bring personal-workspace work profiles across, if there are any

If the person kept work profiles in **My profiles**, ask them before they go to either move them into the team with **Move to another workspace** (if their role allows it), or hand them to a colleague with a **transfer**: **Transfer…** from the row menu, then the colleague's PassKeel e-mail. A transfer is permanent: the profile moves to the other account with all its versions and data, and counts against that account's plan. The colleague accepts it in PassKeel.

This step needs the departing person's cooperation, which is exactly why step one matters: profiles that were in the team from the start don't need it.

### 3. Close what they have open

If a profile is still open on their computer, PassKeel's hand-over rules apply. If that computer has stopped responding for more than 10 minutes, a team **owner or admin** can choose **Take over…** and open the profile from its last uploaded version. Changes the other computer hadn't synced are kept as a conflict version if it comes back, so nothing is silently lost.

### 4. Remove them from the team

On **Members**, choose **Remove**. In the app's words: "Their access ends now and every key they had is replaced. Copies they already downloaded can't be recalled." Their computers delete their copies of the team's profiles at their next check-in, about a minute later.

If they're an admin, only the owner can remove them. If they're the owner, they hand the team over first with **Make owner…** on an admin.

### 5. Close the loop on the sites themselves

Removing someone stops them opening team profiles and reading anything saved from then on. It can't undo what they already saw. Someone who could open a profile could, with effort, have copied its cookies. For accounts that matter:

- sign the account out of its other sessions on the site itself, where the site offers it,
- change the password and move any 2FA that was on their phone,
- check the site's own list of users or admins, and remove theirs.

PassKeel can't do those parts for you, because they live on the other company's site.

## Why this is better than a password spreadsheet

The usual alternative is a shared document of logins. When someone leaves, you change every password in it, hope nobody saved a copy, and sign every account in again. With team profiles, colleagues keep working in the same signed-in profiles, the person who left loses access in one step, and the audit log shows what happened. You still rotate passwords where it matters, but you do it on your schedule, not in a panic.

## What PassKeel doesn't do

To be clear about the limits: PassKeel isn't a password manager or an HR system. It doesn't recall data someone already downloaded, and it doesn't change the rules of the sites your team uses. If a platform requires each person to have their own login instead of a shared one, follow its rules; PassKeel works just as well with one profile per person per account.

## Getting started

If your team already uses PassKeel, open **Team** (<kbd>Ctrl</kbd>+<kbd>5</kbd>) and check where your business profiles live today. If not, [download PassKeel](/download) from the Microsoft Store and read [Workspaces, roles and invitations](/docs/teams/workspaces) and [Sharing, permissions and transfers](/docs/teams/sharing). For the bigger picture of how teams work, see [Teams in PassKeel: roles, sharing and transfers](/blog/teams-roles-sharing-transfers).
