---
title: 'Read and write mail'
nav: 'Read and write'
slug: mails/reading-writing
description: 'The three panes of Mails, All inboxes and conversations, reading mail safely with remote images and trackers blocked, writing with the editor, templates, reply later, undo send, send later, read receipts, folders, search and keyboard shortcuts.'
keywords: 'mail all inboxes unified inbox conversations threads reply later reminders templates trackers look-alike read write compose reply forward attachment draft folder move archive delete flag search remote images tracking pixel html plain text signature shortcuts eml source undo send later schedule outbox read receipt gmail outlook keys'
---

**Mails** has three panes: your mail accounts and their folders on the left, the messages in the middle, and the open message on the right. A count next to **Mails** in the left menu shows your unread mail.

## All inboxes

When you have two or more mail accounts, **All inboxes** shows above them in the left pane. It lists the inbox of every account in one list, newest first. Each message shows its account's colour and name.

Choose a message to open it in its own account. Replies and other actions then use that account. A mail account that is locked with your PIN joins the list only after you enter the PIN.

## Unread mail

Unread counts are red on every folder, alias and view. **Unread** in the left pane lists every unread message from all your accounts in one list, newsletters included. New mail also shows as a small red dot on the PassKeel taskbar icon; turn it off in **Settings › Notifications › Taskbar badge**. **More** in the left pane keeps the rest one click away: **Account health**, **Contacts**, **Newsletters**, **Files** and **Trackers**.

## Conversations

**Group conversations** (in the list's **Sort and view** menu) shows a message and its replies as one conversation, with how many messages it has. Turn it off to see one message per line.

## Reading safely

- **Remote images are blocked** until you choose **Show images** (or allow them for a sender). They are often trackers that tell the sender when and where you opened the mail. When you show them, PassKeel loads them through the account's proxy.
- Mail is shown with **scripts, forms and other active content removed**, in a frame that can't run code.
- Links open in your default browser, never inside PassKeel.
- **Trackers:** PassKeel looks for tracking pictures and tracked links in each message and says what it found. While pictures are blocked they learn nothing; with pictures shown, known tracking pictures are still replaced by an empty one. **Trackers** (under **More** in the left pane) shows, per account, how much of your mail carries them and who is behind them.
- **Look-alike senders:** when a sender's domain looks like a well-known one but isn't, or the sender's name mentions another company, the message says so.
- **Attachments** are listed under the message; choose one to save it. **Save as .eml** and **View source** are in the message's **⋯** menu.

## Writing

Choose **New message**, or **Reply**, **Reply all** or **Forward** on an open message.

- **To**, **Cc** and **Bcc** suggest addresses you've written to before.
- The editor has bold, italic, underline, strikethrough, lists, links and quotes. **Plain text** sends without formatting.
- **Attach** files up to 25 MB in total.
- **High importance** and **Ask for a read receipt** are under the text.
- Your **signature** (account settings, **Writing** tab) is added for you.
- **Save draft** keeps the message in the account's Drafts folder on the server. Open it there to carry on.
- **Templates:** save a message as a template and use it again. Write `{name}` where the recipient's name should go. Templates sync with the mail account you save them in.
- If you answer from a different account than the one the message came to, PassKeel asks first.

Sent mail is saved in the account's Sent folder. Gmail and some other providers do that themselves; PassKeel knows and doesn't save it twice.

## Undo send

After you choose **Send**, a **Sending…** notice with **Undo** shows for a few seconds. Choose **Undo** and the message comes back into the compose window, so you can change it or throw it away.

The wait is 5 seconds unless you change it. Set it for each account on the **Writing** tab of the account settings, under **Undo send**: **Off**, or 5, 10, 20 or 30 seconds. With **Off**, mail is sent straight away.

## Send later

The menu next to **Send** sends the message at a later time:

- **Tomorrow morning (8:00)**
- **Tomorrow afternoon (13:00)**
- **Monday morning (8:00)**
- **Pick a date and time…**, up to a year ahead

The message waits in the account's outbox on this computer. PassKeel sends it at that time while it is running. If PassKeel was closed then, the message goes out the next time PassKeel runs.

If sending is cut off half-way (for example, the computer turns off), the message is marked as failed and you see **A message couldn't be sent**. PassKeel doesn't try again on its own, so the message is never sent twice.

## Reply later

**Reply later** on a message puts it on your **Reminders** list: **In 2 hours**, **This evening** (before 17:00), **Tomorrow morning (8:00)**, **Monday morning (8:00)** or **In a week**. When it is due, it shows under **Reminders** with **Due now**.

When you write a message, **Remind me if nobody answers** (after a number of days) reminds you when no answer has come: **No answer yet from …**.

Reminders are kept on this computer and need PassKeel running.

## Read receipts

Some senders ask for a read receipt. When you open such a message, PassKeel asks: **… asks for a read receipt.** Choose **Send receipt** or **Don't send**. PassKeel asks only once for each message.

The receipt only tells the sender that the message was shown on your screen. Receipts are never sent for messages you sent yourself.

To change what happens, open the account settings, **Sync and privacy** tab, **Read receipts**:

| Choice | What it does |
|---|---|
| **Ask me (recommended)** | PassKeel asks each time, as above. |
| **Never send** | No receipts, and no question. |
| **Always send** | A receipt is sent without asking. |

## Organising

- **Flag**, **Mark as unread**, **Move to** a folder (or drag messages onto it), **Archive** and **Delete**. Delete moves to Trash; in Trash it deletes for good.
- Select several messages with <kbd>Ctrl</kbd> or <kbd>Shift</kbd> to act on them together.
- Create, rename and delete your own folders from the folder list. Inbox, Sent, Drafts, Trash and the other standard folders can't be renamed or deleted.
- **Search** at the top of the list finds mail by sender, subject and text in the offline copy of the folder.

For rules, blocked senders, the automatic reply and contacts, see [Rules, automatic reply and contacts](/docs/mails/rules-contacts). For sign-in codes, the screener, pinned and set-aside mail, newsletters and files, see [Sign-in codes, screener and focus](/docs/mails/focus).

## Keyboard shortcuts

<kbd>Ctrl</kbd>+<kbd>6</kbd> opens Mails. Inside Mails you can use PassKeel's own keys, or the keys you know from Gmail or Outlook. Choose them in **Settings › General › Keyboard shortcuts in Mails**: **PassKeel**, **Like Gmail** or **Like Outlook**. The choice applies to this computer.

In every set, <kbd>↓</kbd> / <kbd>↑</kbd> go to the next / previous message, <kbd>Delete</kbd> deletes (moves to Trash) and <kbd>Shift</kbd>+<kbd>Delete</kbd> deletes for good.

| Action | PassKeel | Like Gmail | Like Outlook |
|---|---|---|---|
| Next / previous message | <kbd>J</kbd> / <kbd>K</kbd> | <kbd>J</kbd> / <kbd>K</kbd> | <kbd>↓</kbd> / <kbd>↑</kbd> |
| Reply | <kbd>R</kbd> | <kbd>R</kbd> | <kbd>Ctrl</kbd>+<kbd>R</kbd> |
| Reply all | <kbd>A</kbd> | <kbd>A</kbd> | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> |
| Forward | <kbd>F</kbd> | <kbd>F</kbd> | <kbd>Ctrl</kbd>+<kbd>F</kbd> |
| New message | <kbd>N</kbd> or <kbd>C</kbd> | <kbd>C</kbd> | <kbd>Ctrl</kbd>+<kbd>N</kbd> |
| Archive | <kbd>E</kbd> | <kbd>E</kbd> | <kbd>Backspace</kbd> |
| Flag | <kbd>S</kbd> | <kbd>S</kbd> | <kbd>Insert</kbd> |
| Mark as read | – | <kbd>Shift</kbd>+<kbd>I</kbd> | <kbd>Ctrl</kbd>+<kbd>Q</kbd> |
| Mark as unread | <kbd>U</kbd> | <kbd>Shift</kbd>+<kbd>U</kbd> | <kbd>Ctrl</kbd>+<kbd>U</kbd> |
| Search | <kbd>/</kbd> | <kbd>/</kbd> | <kbd>Ctrl</kbd>+<kbd>E</kbd> |
| Delete (move to Trash) | <kbd>Delete</kbd> | <kbd>Delete</kbd> or <kbd>#</kbd> | <kbd>Delete</kbd> |
| Delete for good | <kbd>Shift</kbd>+<kbd>Delete</kbd> | <kbd>Shift</kbd>+<kbd>Delete</kbd> | <kbd>Shift</kbd>+<kbd>Delete</kbd> |
| Done / Pin / Set aside / Mute | <kbd>E</kbd> / <kbd>P</kbd> / <kbd>H</kbd> / <kbd>M</kbd> | <kbd>E</kbd> / <kbd>P</kbd> / <kbd>H</kbd> / <kbd>M</kbd> | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> / <kbd>H</kbd> / <kbd>M</kbd> for Pin / Set aside / Mute |

## Scripts

The [local API](/docs/local-api) has the same mail functions under `/v1/mail/…`, for example to read a sign-in code that arrives by mail. It uses the same API keys and permissions as the rest of the API.
