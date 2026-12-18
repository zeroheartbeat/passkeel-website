---
title: 'Team mail'
nav: 'Team mail'
slug: mails/team
description: 'Share a mail account with teammates or any PassKeel account without sharing its password, choose what each person can do, assign conversations, write internal notes with @mentions, see who is replying, and share drafts and templates.'
keywords: 'team mail shared inbox shared mailbox share mail account without password their own sign-in can open can edit full access assign conversation assigned to me internal notes mention is replying collision shared drafts templates transfer give to someone else'
---

A mail account can be shared like a [profile](/docs/teams/sharing): with people in your team workspace, or with any PassKeel account by e-mail. They read and send its mail in PassKeel, through the account's own network and proxy.

Read, flagged and moved messages are the same for everyone, because they live on the mail server. Notifications, sync and the PIN lock are each person's own.

## Share a mail account

Choose **Share** next to the account in Mails, pick a teammate (or type any PassKeel account's e-mail), and choose what they can do:

| Level | What they can do |
|---|---|
| **Their own sign-in** | Read and send mail, signing in with their own password for this mailbox (for example an app password made for them). Your password isn't shared, and stopping the share really ends their access. |
| **Can open** | Read and send mail with the account's password. They never see it, but stopping the share doesn't change it. |
| **Can edit** | Also change the account's settings, rules, automatic reply, servers and folders. |
| **Full access** | Also change its network and proxy. |

Team **viewers** only see the account listed and can't open it.

**Stop sharing** removes the account from their computers at their next sync. If they could use the account's password, PassKeel reminds you to change it at the mail provider and enter the new one.

Mail accounts shared with you show under **Shared with me** in the Mails sidebar, with who shared them. Their settings open read-only, except this computer's own: notifications, sync, hiding and the PIN lock.

### In a team

On the account's settings, **Belongs to** moves it into a team workspace. The team's owners, admins and managers then have it too, and you can share it with teammates. **Team › Mail accounts** lists the team's accounts, and the team's activity log records who added, shared, moved or removed one.

### Give it to someone else

**Give to someone else** offers the account to another PassKeel account. It moves to them, with its settings and password, when they accept; it leaves yours and its shares end.

Rules and automatic replies of a shared account run on one person's computers (the owner's, unless set otherwise), so nothing is forwarded or answered twice.

## Work together

For mail accounts in a team workspace, everyone who can open the account can:

- **Assign a conversation** to a member, or to **Me**. The person gets a notice and an e-mail (without the mail's content), and finds it under **Assigned to me**. The list shows who each conversation is assigned to.
- Write **Internal notes** beside a conversation. Type **@** to mention someone; they are told once. Notes show their author and time, and are never sent with the mail.
- See who is answering: **Anna is replying** while someone writes, and **Anna replied 3 min ago** after. If you press **Send** while someone else is answering, PassKeel asks first.
- **Share a draft** so a teammate can **Take over** and finish it. Attachments stay on the computer they were added on.
- Save **templates** for the team. Write `{name}` where the recipient's name should go.

Internal notes, shared drafts and templates are end-to-end encrypted with the mail account's key: PassKeel's server stores them, but can't read them.

## Sharing and alias views

Sharing gives the whole mailbox, with all of its [views](/docs/mails/aliases). To share only one alias, make it a mailbox of its own, or a group that delivers to your teammate's own account.
