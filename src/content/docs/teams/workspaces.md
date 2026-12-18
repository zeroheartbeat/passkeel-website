---
title: 'Workspaces, roles and invitations'
nav: 'Workspaces and roles'
slug: teams/workspaces
description: 'Create a team workspace, invite people, choose roles (owner, admin, manager, member, viewer), manage members, remove members and hand a team over.'
keywords: 'team workspace roles owner admin manager member viewer invite invitation seats members remove member leave team make owner security key fingerprint'
---

PassKeel organises profiles in **workspaces**:

- **My profiles**, your personal workspace. Every account has one. Profiles others shared with you are listed here too.
- **Team workspaces**, shared with the people you work with, each with a role.

The workspace switcher also offers **All profiles**, which shows everything you can see in one list.

Team workspaces go through sync, so they are on Solo and up. How many people you can invite depends on your plan's members: Solo has one (you), so you can create a team but not invite anyone yet; Pro has 3, Team 10 and Scale 30, and you can add members on Team up to 100 in all and on Scale up to 200 in all.

## Create a team

1. Open **Team** (<kbd>Ctrl</kbd>+<kbd>5</kbd>) and choose **New team**.
2. Give it a name (1 to 80 characters).

"A team has its own key, made on this computer and given to each member encrypted to their account." Profiles in the team are encrypted with the team's key, not yours. The team page has the tabs **Members**, **Browser profiles**, **Shared with me**, **Transfers** and **Audit log**.

To put existing profiles into the team, select them and choose **Move to another workspace**; see [Move profiles between workspaces](/docs/teams/sharing#move-profiles-between-workspaces).

## Roles

| Role | In the app's words |
|---|---|
| **Owner** | Everything, including billing and handing the team over |
| **Admin** | Every profile; invites, roles and removals (not other admins) |
| **Manager** | Every profile; creates and shares profiles |
| **Member** | Only profiles shared with them, with the permissions given |
| **Viewer** | Sees names and who has a profile open; can't open profiles |

In detail:

| Action | Owner | Admin | Manager | Member | Viewer |
|---|:-:|:-:|:-:|:-:|:-:|
| See every team profile | Yes | Yes | Yes | Shared ones | Names and status only |
| Open profiles | All | All | All | If shared with **Open** | No |
| Share profiles and groups with teammates | Yes | Yes | Yes | No | No |
| Share with accounts outside the team | Yes | Yes | Yes | No | No |
| Transfer a profile to another account | Yes | Yes | No | No | No |
| Invite people | Any role but owner | Manager, member, viewer | No | No | No |
| Change roles and remove people | Everyone | Managers, members, viewers | No | No | No |
| Rename the team, see invitations and the audit log | Yes | Yes | No | No | No |
| Take a profile over from a computer that isn't responding | Yes | Yes | No | No | No |
| Leave the team | After handing it over | Yes | Yes | Yes | Yes |

Only the owner can make someone an admin.

<div class="pk-note pk-tip">

Give people the smallest role that lets them work. Most operators are **members** with the profiles they need shared to them; team leads are **managers**; only people who manage the team itself need **admin**.

</div>

## Invite people

1. On **Members**, choose **Invite people**.
2. Enter their e-mail address and choose a role. The role picker explains what each role can do.
3. Choose **Send invitation**.

"They get an e-mail. They need a PassKeel account to join." The invitation shows as "Invited as *role*" until it's accepted; **Cancel invitation** withdraws it. Invitations expire after 7 days.

The person you invite sees **Invitations for you** in PassKeel ("*Alex* invited you as member"), with **Accept** and **Decline**, and can set **Your name in this team**.

Owners, admins and managers who join need the team's key, which an owner's or admin's computer passes on automatically within a minute or so. Until then their membership shows "Waiting for key".

## Members (seats)

A **member** (the app calls it a seat) is a person. The members of a plan cover everyone in all the teams the owner owns, the owner included, plus pending invitations to people who aren't members yet. The **Members** tab shows "*n* of 10 seats used".

| Plan | Members |
|---|---|
| Free | 1 (no team workspaces: Free has no sync) |
| Solo | 1 |
| Pro | 3 |
| Team | 10 included; extra members $2 a month each, up to 100 in all |
| Scale | 30 included; extra members $2.50 a month each, up to 200 in all |

Need more members than that (100 on Team, 200 on Scale)? Write to [sales@passkeel.com](mailto:sales@passkeel.com) for a custom plan.

On Team and Scale, the team's owner adds or removes members in the app: **Add members** on the **Members** tab (or in the **Invite people** dialog when the team is full) opens the **Team members** dialog. See [Add or remove members](/docs/account/plans#add-or-remove-members). On other plans the dialog says which plans can add members, with **See plans**.

If an invitation would go over the limit: "The Team plan has 10 seats and 10 are in use (members and pending invitations); upgrade for more". Cancel pending invitations you no longer need to free seats.

Computers aren't limited: each person can use PassKeel on as many of their computers as they like.

## Change a role or remove someone

On **Members**, change a member's role from the role menu next to their name.

**Remove** ends their access: "Their access ends now and every key they had is replaced. Copies they already downloaded can't be recalled." Their computers delete their copies of the team's profiles at their next check-in, about a minute later.

<div class="pk-note pk-warning">

Removing someone stops them opening team profiles and reading anything saved from then on. It can't undo what they already saw: someone who could open a profile could, with effort, have copied its cookies. If that matters, also sign the affected accounts out of their sites and change their passwords.

</div>

## Leave a team

**Leave** ends your access at once and deletes this computer's copies of the team's profiles. The owner can't leave: "As the owner, hand the team over to an admin before leaving."

## Hand a team over

The owner can choose **Make owner…** on an admin: "You become an admin. Their plan must have room for the team." Their plan's profile and member limits then apply to the team.

## Security keys

Each account has a security key that teammates' computers use to share team keys with it. **Your security key…** shows yours, and **Verify security key…** on a member shows theirs, so you can compare them over another channel (a call, a chat) if you want to be sure nobody is in the middle. If a member's key changes, PassKeel marks it **Key changed** and waits until someone who checked it chooses **Trust new key**.

![The team page listing four members with owner, admin, manager and member roles, seats used and one pending invitation.](../../../assets/shots/app/team-members.webp)

## Single sign-on

<div class="pk-note pk-planned">

Single sign-on (SAML) for team plans. Until it's available, turn on [two-step sign-in](/docs/account/security#two-step-sign-in) for every member.

</div>
