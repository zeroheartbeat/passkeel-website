---
title: 'Rules, automatic reply and contacts'
nav: 'Rules and contacts'
slug: mails/rules-contacts
description: 'Sort new mail automatically with rules, created from a right-click on a message as in Outlook or in the rules editor, in PassKeel or on the mail server; send unwanted senders to Junk, reply automatically while you are away, and keep contacts for each mail account.'
keywords: 'right-click create rule always move outlook sent to address show in view mail rules filter sort move flag forward delete blocked senders block junk spam contacts address book all inboxes unified inbox automatic reply out of office vacation away sieve managesieve server rules'
---

## Rules

Rules sort new mail for you.

### From a message (right-click)

Right-click a message in the list (or press <kbd>Shift</kbd>+<kbd>F10</kbd> on it) and choose **Rules ›**, as in Outlook. The open message's **⋯** menu has **Rules ›** too.

- **Always move messages from *sender*** asks for a folder and saves the rule at once.
- **Create rule…** opens a short dialog filled in from the message: **From** the sender, **Sent to** your address, **Subject contains** the subject (without Re: or Fwd:). Tick the conditions you want, then an action: **Move to folder**, **Mark as read**, **Flag**, **Delete** or **Forward to**. **OK** adds the rule after the account's other rules; **Advanced options…** opens it in the full rules editor.
- **Manage rules** opens the account's **Rules** tab.

People a mail account is shared with can create rules only if they can edit the account.

### In the rules editor

Open the account settings and the **Rules** tab, then choose **Add rule**.

Rules run on new mail in the inbox, from the top down. If mail arrived while PassKeel was closed, the rules run on it at the next sync after PassKeel starts.

Rules don't run on the mail that is already in the inbox when you add the account.

Each rule has:

- A **name**, and a switch to turn the rule on or off.
- **If**: choose **all of these are true** or **any of these is true**, then add the conditions.
- **Then**: the actions to take.
- **Don't run the rules below when this one matches**: tick this to stop at this rule.

Use the arrows to move a rule up or down, and the bin to remove it. **Add condition** and **Add action** add more lines.

### Conditions

| What to check | How |
|---|---|
| **From** | **contains**, **doesn't contain**, **is** or **ends with** a text |
| **To or Cc** | the same |
| **Sent to address** | the same; also counts Bcc and mail that came through a group or an alias |
| **Subject** | the same |
| **Message text** | the same |
| **Has an attachment** | nothing more to fill in |
| **Size** | **is larger than** or **is smaller than** a size in KB |

For example, **From** **ends with** `@example.com` matches all mail from that domain.

### Actions

| Action | What it does |
|---|---|
| **Move to** | Moves the message to a folder. |
| **Copy to** | Puts a copy in a folder and leaves the message in the inbox. |
| **Flag** | Flags the message. |
| **Mark as read** | Marks the message as read. |
| **Delete** | Moves the message to Trash. If the account has no Trash folder, the message is deleted for good. |
| **Forward to** | Forwards the message to an address. |
| **Show in view** | Shows the message in one of the account's [alias views](/docs/mails/aliases). Runs in PassKeel only. |

Rules are part of the account's settings, so they reach your other computers with the account, unless the account is set to **Only on this computer**.

### Rules on the mail server

Normally PassKeel runs your rules, so they only work while PassKeel is running. Switch on **Run these rules on the mail server too** to put them on the mail server as well. Where the server allows it (it supports filters called Sieve, as many hosting providers do), the rules then work even while PassKeel is closed.

- Rules the server can't run, such as **Has an attachment**, stay in PassKeel. The tab lists them: **Stay in PassKeel: …**
- Rules the server runs are not run a second time by PassKeel, so nothing is moved or forwarded twice.
- The tab shows where the rules run: **Runs on the mail server …, even while PassKeel is closed.** or **Runs in PassKeel while it's running.** **Check the server** asks the server again.

Gmail and Outlook.com don't offer this. There, the rules run in PassKeel.

## Blocked senders

To stop mail from someone, open the account settings, **Sync and privacy** tab, **Blocked senders**. Type addresses, or whole domains such as `@example.com`, one per line.

New mail from them goes to the **Junk** folder (to **Trash** where the mail server has no Junk folder). The [screener](/docs/mails/focus#screener) can block a new sender in one click too.

## Automatic reply

An automatic reply answers new mail for you, for example while you're away. Open the account settings and the **Automatic reply** tab:

| Setting | What it does |
|---|---|
| **Send an automatic reply** | Turns the reply on or off. |
| **Subject** | Leave it empty to use "Re:" and the sender's subject. |
| **Message** | The text of the reply. |
| **From** and **Until** | Optional dates for when the reply is sent. |
| **Reply to the same person again after** | 1, 2, 4, 7, 14 or 30 days (4 days unless you change it). Until then, the same sender gets no second reply. |

The reply is never sent to mailing lists, bulk or automatic mail, no-reply addresses, or yourself.

### Where the reply runs

- If the mail server supports filters (Sieve, which many hosting providers offer), PassKeel puts the reply on the server. It then works even while PassKeel is closed.
- Otherwise, for example with Gmail and Outlook.com, PassKeel sends the reply itself while it is running.

The tab shows which: **Runs on the mail server …, even while PassKeel is closed.** or **Runs in PassKeel while it's running.** **Check the server** asks the server again.

If you already use a filter script of your own on the mail server, PassKeel never replaces it. The reply and the rules then run in PassKeel instead, and the tab says so.

## Contacts

Each mail account has its own **Contacts**, under its folders in the left pane.

- People the account writes to are added for you. Each one shows how many times you wrote to them and when you last did.
- **Add contact** adds someone by hand, with a name and an e-mail address.
- Next to each contact: **Write** starts a new message to them, **Show mail from them** lists their mail, **Change name** and **Remove contact**. Removing a contact keeps the mail from them.
- **Search contacts** at the top finds a contact.

Contacts stay on this computer. They are kept in the account's encrypted copy of your mail and are not synced to your other computers.
