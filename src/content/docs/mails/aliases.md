---
title: 'Aliases, views and signatures'
nav: 'Aliases and views'
slug: mails/aliases
description: 'Show mail sent to an alias such as sales@ or support@ in a view of its own, reply from the alias with its own name and signature, sort the mail already in the mailbox, and optionally move it into folders on the server.'
keywords: 'alias aliases view views sales support shared address send as from address identity signature per alias sort existing mail delivered-to group distribution list folders labels gmail move undo'
---

Many businesses have one mailbox that also receives mail for other addresses: **sales@**, **support@**, **billing@**. Those are aliases (or groups) that deliver into the same mailbox. In PassKeel, each alias can have a **view** of its own: mail sent to support@ shows under **Support**, like a separate inbox, while it stays in the mailbox's Inbox on the server. Nothing changes on the mail server.

In the left pane, views sit under the account's **Inbox**, each with its colour and unread count. The account's count adds up its Inbox and its views.

## Set up views

Open the account settings and the **Addresses and views** tab. It lists **the mailbox itself** and each alias, one per row:

| Column | What it does |
|---|---|
| **Address** | The alias. Choose **Add an alias** and type its whole address. |
| **Shown as** | The view's name and colour. **Don't show separately** keeps the address only as a From address for replies. |
| **In main Inbox** | **Only in the view** (the default) or **Also in Inbox**. |
| **Signature** | The signature for mail sent from this address. |
| **Alerts** | **On**, **Off** or **Work hours** (9:00 to 17:00, Monday to Friday, by this computer's clock). |

Choose a row to change the view's **name**, **colour** and **Name on mail from this address**. **Remove this address** removes the view; the mail sent to it stays in the mailbox.

**Suggestions:** when an address of your own domain that isn't listed keeps getting mail, PassKeel asks: *hello@… received 14 messages in the last 30 days. Show it separately?* Choose **Add a view** or **Ignore**.

Views are part of the account's settings, so they reach your other computers with the account.

## How mail is sorted

A message shows in a view when the alias's address is in the headers the receiving server added (*Delivered-To*, *X-Original-To*), in **To** or **Cc**, or in the newest *Received* line. So Bcc and mail through a group or distribution list are found too.

- A message sent to two aliases shows in both views. It is one message, so it is read or unread in both.
- Mailing lists are sorted only by the address the list delivered to.
- Mail that names no alias stays in **Inbox**.
- To move a message by hand, use **Move to view** in the toolbar or the list's right-click menu, or drag it onto a view. **Always put mail from this sender in…** adds a rule for that sender, first in the list.
- The reading pane shows a bar on sorted mail: *Sent to support@… Replies go out from support@ with the Support signature.* **Not for Support?** moves it.

Rules can use views too: the condition **Sent to address** and the action **Show in view**. See [Rules](/docs/mails/rules-contacts#rules).

## Replies come from the alias

- **Reply** in a view sends from that view's address, with its name and signature.
- **New mail** written while a view is open starts with the view's address in **From**.
- **From** in the compose window lists the mailbox's address and all its aliases.
- Each view has its own **Sent**: the mail sent from its address. The account's **Sent** shows everything.

An alias without a signature of its own sends with no signature.

## Mail already in the mailbox

There is no separate step: when you save the views, PassKeel sorts the mail that's already there.

- Mail kept on this computer is sorted at once.
- Older mail on the server is found with a search for each alias, through the account's network. Only the headers download; the message itself downloads when you open it.
- Progress shows at the top of the view (*Sorting existing mail… 1,240 of 3,906*) and in the **Existing mail** box of the tab, which ends with a summary. **Check the sorting** lists the messages that named no alias clearly, so you can sort them by hand. **Sort again** starts over.

Sorting runs in the background, never blocks reading, and carries on after the computer sleeps or goes offline.

### Optional: move into folders on the server

If you also want the split on your phone and in webmail, PassKeel can move the sorted mail into folders on the server, once:

1. In **Existing mail**, choose **Also move them into folders on the server**, check the folder names and the counts PassKeel shows, then **Move**.
2. PassKeel creates the folders and moves the messages, with progress. If it is interrupted, it carries on later; no message is lost or doubled.
3. **Undo the move** moves them back to Inbox, for 30 days. Folders PassKeel made are removed once they are empty.

New mail isn't moved by this. To keep doing it for new mail, tick **Keep doing this for new mail**: where the mail server takes PassKeel's rules, it moves new mail itself, also while PassKeel is closed; otherwise PassKeel moves it while it runs.

Gmail has labels, not folders: PassKeel adds the labels instead, as Gmail's own **Move to** does.

## Views aren't private

Anyone who can open the mailbox can read all of its mail, whichever view they look at. Sharing a mail account shares all of its views. To give a teammate only support@, make it a mailbox of its own, or a group that delivers to their own account. See [Team mail](/docs/mails/team).

## Signatures

Each mail account has a **Signature** on its **Writing** tab, added to new mail and replies from the mailbox's own address. Each alias has its own signature on the **Addresses and views** tab. The signature follows the From address you send from.
