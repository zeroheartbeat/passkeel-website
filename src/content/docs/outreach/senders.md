---
title: 'Senders and verification'
nav: 'Senders'
slug: outreach/senders
description: 'Which mail accounts can send Outreach campaigns, how to pick one in the From list and confirm it with a 6-digit code, and the SPF, DKIM and DMARC tips that improve delivery.'
keywords: 'outreach sender from own domain verify verification code confirm this address is yours free mailbox gmail outlook yahoo google spf dkim dmarc dns delivery tips daily limit'
---

A **sender** is a mail account in [Mails](/docs/mails) on your own domain. Every campaign email goes out from it, through the account's own network, and replies arrive in its mailbox. The sender's name and address are in every email.

## Add a sender

Add the mailbox in Mails first ([Add mail accounts](/docs/mails/accounts)), for example `alex@your-company.com`. Use a mailbox people can reply to and that you read.

These can't send campaigns, and the From list says why:

| Account | Why |
|---|---|
| Free mailboxes such as Gmail, Outlook.com or Yahoo | "It protects your accounts and the people you write to. Use a mailbox on your own domain." |
| Accounts signed in with Google | They can send once Google has approved PassKeel. Until then, add the account with an app password to use it now. |
| A mail account shared with you that this computer can't open | Ask whoever shared it to let you open it. |

## Pick the sender

In a new campaign, the sender is the **From** row of the email on the **Email** step. Click it to open the list of your mail accounts and type a name, address or domain to narrow it ("Type a name, address or domain"). Each account shows its state:

- **Verified**: ready to send.
- **Not verified yet**: pick it and confirm a code (below).
- **Can't send**: one of the reasons above.

A new campaign starts with the address you confirmed most recently. Once a campaign has started, its sender can't change.

![The From list open in a new campaign, with three own-domain senders, one verified and one not verified yet, and a search box.](../../../assets/shots/app/outreach-sender-dropdown.webp)

## Confirm the address is yours

The first time you pick an address, PassKeel asks you to **Confirm this address is yours**:

1. Choose **Send code**. PassKeel sends a 6-digit code from the address to itself. The code is valid for 30 minutes.
2. PassKeel looks for the code in the mailbox (inbox, junk and sent) by itself, so you usually don't need to do anything: "Found the code in … — verified". You can also type it under **Code** and choose **Confirm**.
3. The address shows **Verified**.

It's asked only once for each address. A wrong code leaves fewer tries ("That code isn’t right. 2 tries left."); after too many, or after 30 minutes, choose **Send a new code**.

## Tips to improve delivery

With the sender picked, PassKeel checks the domain's **SPF**, **DKIM** and **DMARC** records once a day and shows "*n* tips to improve delivery" when something is **Weak**, **Failing** or **Missing**. They're good to fix, not required:

| Record | What it does |
|---|---|
| **SPF** | Says which servers may send for the domain. Your mail provider's help pages give the record. |
| **DKIM** | Signs your mail. Turn it on in your mail provider's admin settings. |
| **DMARC** | Tells mail providers what to do with mail that fails SPF and DKIM. A record like `v=DMARC1; p=none` is a start. |

If a domain's checks start failing while a campaign runs, the campaign pauses itself: "Fix the DNS records, then resume."

## How much a sender sends

Each sender account sends up to 30 emails a day by default; you can lower it per campaign under **Pace** on the **Start** step (at most 50). An account new to PassKeel starts at 10 a day and rises by 5 a week. All campaigns in a workspace together send up to 200 a day. Campaign emails count toward the account's own sending limit in Mails, and a campaign always leaves room for your ordinary mail.
