---
title: 'Run a campaign and answer replies'
nav: 'Running and replies'
slug: outreach/replies
description: 'Follow a running Outreach campaign: its numbers, each lead''s state, pausing and resuming, automatic pauses, and reading, labelling and answering replies inside Outreach.'
keywords: 'outreach running campaign contacted sent today replies unsubscribed bounces clicked visits lead status pause resume paused automatically reply answer label interested meeting booked not now wrong person waiting for your answer notification'
---

Open a campaign from **Outreach › Campaigns** to follow it.

![A running campaign: the numbers for contacted, sent today, replies, unsubscribed and bounces, the pace line, and the list of leads with their state and next email.](../../../assets/shots/app/outreach-campaign.webp)

## The numbers

| Number | Means |
|---|---|
| **Contacted** | Leads emailed so far, "of *n* leads" |
| **Sent today** | Emails sent today, with "*n* more today" or "Done for today" |
| **Replies** | Leads who replied, with the share of those contacted |
| **Unsubscribed** | Added to Do not contact |
| **Bounces** | Addresses that bounced; the campaign "Pauses at 3%" |
| **Clicked** | With [tagged links](/docs/outreach/campaigns#tag-links): leads who visited your website from a link, and the pages they viewed |

The line under the numbers repeats the pace, for example "Mon to Fri, 9 to 17 in each lead’s time zone · up to 30 emails a day · stops when a lead replies".

## The leads

The list shows each lead with **Country**, **Status** and **Next email** (in their time, such as "Today 10:12 their time"). Tabs: **All**, **Replied**, **Needs attention** and **Waiting for your answer**.

| Status | Means |
|---|---|
| **Scheduled** | Will be emailed at the time shown |
| **Sending** | Going out now |
| **Waiting for reply** | Emailed |
| **Replied, stopped** | Replied; nothing more is sent to them |
| **Unsubscribed** | Clicked unsubscribe or asked in a reply |
| **Bounced** | The address doesn't exist (or the mailbox stayed full) |
| **Paused for this lead** | You stopped it for this lead |
| **Not sent** | The send was cut off; it isn't retried by itself |

Click a lead to see the email they got (**First email sent**) and, if they replied, the reply.

## Pause, resume and automatic pauses

**Pause** stops sending: "Nothing more is sent until you resume it." **Resume** carries on where it stopped.

A campaign also pauses itself, shows **Paused automatically** with the reason, and tells you in the [notification center](/docs/account/notifications):

- more than 3% of emails bounced ("Check the lead list for old or mistyped addresses, then resume"),
- more than 5% of people unsubscribed,
- the mail provider refused a send as against its policy, or kept asking to try again later,
- the sender account can't sign in ("Fix it in Mails, then resume"),
- the domain's SPF, DKIM or DMARC check started failing.

Resuming after bounces or refusals halves the account's daily limit for a week, "to win back the mail providers’ trust".

A finished campaign says "Every lead in this campaign has been emailed." A campaign that has sent emails can't be deleted: it's kept for your records (who was emailed, when, and who replied or unsubscribed).

## Replies

Every reply comes back to the sender's mailbox in Mails, and Outreach shows it too, under the campaign's **Replies** and in the **Replies** list (a count on **Outreach** in the left menu says how many are new). Filter by **New**, **Waiting for your answer** or **All**.

![A campaign reply open as a conversation: the campaign email, the lead's reply, a label menu and a box to write the answer.](../../../assets/shots/app/outreach-replies.webp)

Open a reply to see the **Conversation with** the lead: your campaign email and their answer. Then:

- Write **Your answer** and choose **Send answer**. It's "Sent from the same account, in the same conversation, like a reply in Mails." **Include their message** quotes them. An answer is a personal email, without the Outreach footer.
- **Label** the reply: **Interested**, **Not now** or **Wrong person**. The label shows on the lead too.
- **Open in Mails** opens the same conversation in Mails.

Any reply stops the campaign for that lead. A reply that asks to be removed ("unsubscribe", "remove me") adds the address to Do not contact.
