---
title: 'Create a campaign'
nav: 'Create a campaign'
slug: outreach/campaigns
description: 'Create an Outreach campaign in three steps: Who (the leads), Email (one compose card with From, To, Subject, the toolbar, Preview as a lead, your signature, the footer and the Before you start checklist) and Start (Ready to start, Start now or Schedule, the timeline, the confirmation).'
keywords: 'outreach new campaign who email start compose from to subject toolbar bold italic link list insert field templates starter write preview as signature footer before you start checklist send me a test ready to start change schedule start now timeline confirmation start campaign schedule campaign tag links fallback broadcast'
---

**Outreach › Campaigns › New campaign** opens the new campaign. The steps are shown at the top: **Who**, **Email**, **Start**. The campaign is saved as a draft as you go ("Draft saved just now"); **Continue** on a draft in the list picks it up again.

## Who

Name the campaign under **Campaign name** (for example "Agencies in the UK, US and Ireland"), then choose **Who to email**: "Leads that match every rule below. Leads that join later aren’t added by themselves."

- **Add rule**: a **Field** (Country, Company, Role, City, Industry, Tag, Type, Source, Found via, Added, Last active or Engagement), a **Condition** (is, is not, is one of, contains, after, before, within the last) and a **Value**.
- **Add people by address**: type or paste addresses, separated by commas, spaces or new lines; "Name &lt;name@example.com&gt;" works too. New addresses become leads.
- **Send order**: **Newest leads first**, or by company, country or city.

The **Leads** card beside it counts who matches, for example "214 of 1,280 leads match · 38 left out", and **Left out automatically** lists why, with **Show who**. See [Who is left out automatically](/docs/outreach/leads#who-is-left-out-automatically).

Choose **Next: Email**.

## Email

The **Email** step is one compose card, like a new message in a mail app. What you write is what each lead gets, with their details filled in.

![The Email step of a new campaign: a compose card with From, To and Subject rows, a toolbar, the message with a highlighted part to fill in, the signature and the locked footer, and the Before you start checklist beside it.](../../../assets/shots/app/outreach-new-email.webp)

### From, To and Subject

- **From**: the sender. Click it to choose from your mail accounts; type to narrow the list. See [Senders and verification](/docs/outreach/senders). An address not verified yet asks for its code when you pick it.
- **To**: who gets it, for example "214 leads · Country is one of UK, US, IE". **Change** goes back to **Who**.
- **Subject**: the subject line. Fields work here too, for example "A quick idea for {{company}}".

### The toolbar

| Button | What it does |
|---|---|
| **B** (Bold, <kbd>Ctrl</kbd>+<kbd>B</kbd>), *I* (Italic, <kbd>Ctrl</kbd>+<kbd>I</kbd>) | Formats the selected words. |
| **Link** (<kbd>Ctrl</kbd>+<kbd>K</kbd>) | **Add a link**: the **Words shown** and the **Link** (it must start with https://). A link in the message shows as a chip, such as "example.com · change link", to change or remove it. |
| **List** | Starts or ends a bulleted list. |
| **Insert field** | Adds a lead's detail where the cursor is: First name, Last name, Company, Role, City, Domain, and your own My name, My title, My company and My website. Hover a field to see an example from your leads and what leads without one get. |
| **Templates** | **Use the starter email** replaces the subject and message with an example email, its parts to fill in highlighted. "Saved templates come later." |

A new campaign with an empty message offers **Start from the example**, the same starter email.

### Parts to fill in

The starter email has parts in [square brackets], such as "[what you offer, in one sentence]". They're highlighted in the message until you write your own words over them, and **Before you start** says "Fill in the 2 highlighted parts." The same goes for the example link (example.com): "Change the example link to your own page."

### Write and Preview as

The two buttons at the right of the toolbar switch the card between **Write** and **Preview as**. **Preview as** shows the email exactly as one lead gets it, with their details filled in; pick the lead in the list next to it. **Back to editing** returns to **Write**. **Show the plain-text version** shows the copy without formatting that every email also carries, for mail apps that show only text.

![The same campaign in Preview as mode: the email as one lead gets it, with their first name and company filled in, the signature and the footer.](../../../assets/shots/app/outreach-new-email-as-lead.webp)

### Signature

Your signature is under the message: your name, then your title and company, then your website. Your name comes from the sending account and the company and website from **Settings › Outreach**. **Edit signature** sets **Your title** (optional; left out when empty), or **Leave the signature out** of this email (**Add the signature** puts it back).

### The footer

The footer at the end of the card is **Added to every email** and can't be removed: your company name and postal address, then "Privacy and link analytics · Unsubscribe" (and "Sent with PassKeel" on Pro). If your company details are missing, the footer says "Your company details are missing from the footer." with **Add them**.

### Before you start

The **Before you start** card beside the email checks it as you write, with "*n* to fix" at the top or **All good**. Red items stop the campaign; the others are advice. For example:

- **Unsubscribe link, header and privacy line**; **Simple text, no tracking images**; **Subject is clear about what you offer** (ticked when fine).
- "A first email can’t start with “Re:” or “Fwd:”; it would mislead."
- "The subject is in capitals; it reads as shouting and as spam."
- "Words that spam filters dislike: …", "Links through URL shorteners look like spam; use the full address."
- "Replace the [bracketed] placeholders with your own words." and "Replace the example link (example.com) with your own."
- "3 leads have no company: they get “your team”." with **Show them**.
- "The subject has 72 characters; past 60 it’s often cut off in the inbox.", "3 links. Cold emails with one link, or none, reach the inbox more often."

**Show me** jumps to the part of the message a check is about.

Below it:

- **Who gets it**: how many will be emailed, and what leads without a value get, for example "Leads without a first name get “Hi there”." **Change what they get** sets the words used instead of a missing first name, company, role or city. A lead missing a value with no fallback isn't emailed.
- **See which pages leads visit**: the [Tag links](#tag-links) switch.
- **Send me a test**: sends you the email, filled in as a lead gets it, so you see it in a real inbox.

At the bottom, **Next: Start** continues. While something needs fixing, it's unavailable and **Fix *n* things to continue** next to it takes you to the first one.

### Tag links

**Tag links** "Adds a short ref to each web link in the message, so you see who came to your website and which pages they looked at. Off: links go out exactly as written." It needs a one-time setup on your website (**Set it up**): paste the **Website snippet** into your site's pages. It only notes visits that came from a tagged link; it stores a short reference in the visitor's browser (session storage), so your site's cookie rules may require the visitor's consent. If you use your own privacy notice, it must cover link analytics.

There is no open tracking and no read receipts, with or without tagged links.

## Start

The **Start** step sums up the campaign and shows when the first emails go out.

![The Start step: Ready to start with the Who, From, Email, Link tracking and Pace rows and their Change links, the When card on Schedule with a timeline of the first emails in each lead's time, the confirmation, and How it looks beside it.](../../../assets/shots/app/outreach-new-start.webp)

### Ready to start

| Row | Shows | Link |
|---|---|---|
| **Who** | How many leads will be emailed and the rules, for example "214 leads · Country is one of UK, US, IE", and what leads without a first name get | **Change** (back to **Who**) |
| **From** | The sender's name and address, with **Verified** | **Change** (to **From** on the **Email** step) |
| **Email** | The subject and the first lines, and "*n* to fix" in red if a check fails | **Edit** |
| **Link tracking** | "On · see which pages leads visit" or "Off · links go out exactly as written" | **Change** |
| **Pace** | For example "Mon to Fri, 9:00 to 17:00 in each lead’s time zone" and "Up to 30 emails a day · stops for a lead as soon as they reply" | **Change** opens the pace settings |

**Change** on **Pace** opens:

- **Daily limit**: emails a day ("Up to 50 emails a day. Fewer is kinder to your domain."). All campaigns in the workspace together send up to 200 a day.
- **When**: the working days and the hours (**From**, **To**), "in each lead’s time zone, worked out from their city or country (or the sender’s, if unknown)". Days and hours stay inside the workspace's sending window from **Settings › Outreach**.
- "Emails go a few minutes apart at random, 2 to 7 minutes." and an estimate, such as "First emails finish in about 3 working days."

### When

Choose **Start now** or **Schedule…**. With **Schedule…**, pick the date and time under **Start on** (in your own time, shown under the field); PassKeel then says when the first email goes in the lead's time, for example "First email: Mon 9:00 Daniel’s time".

The timeline under it shows when the emails go out, worked out from the pace and each lead's time zone: "First email to" the first lead, at "Mon, 9:04 Daniel’s time", then for example "11 more today, a few minutes apart", "the next ones on Tuesday" and "Last 12 on Thursday, all 214 by 21 Dec". A lead in another time zone gets the email in their own working hours, not yours.

### Confirm and start

Tick the confirmation: "These are business contacts I may lawfully email, and the sender’s name and company are real." **What this means** explains it: you write to people in their work role at their work address; the country rules allow it; no bought consumer lists or scraped personal addresses; the sender, company and postal address are real; every email has an unsubscribe link and a privacy line. Your confirmation is kept with the campaign.

If your company name and postal address aren't set yet, the card asks for them here (**Your company**: **Company name**, **Postal address**), once.

Under it: "Sends from **this computer** while PassKeel is open. If it’s closed, sending pauses and picks up later. You can pause any time." Turn on **Start PassKeel when Windows starts** to keep it sending after a restart.

**How it looks**, on the right, shows the email for any lead (choose one, or step with the arrows), with **See the full email** and **Send me a test**.

Then choose **Start campaign**, or **Schedule campaign** with **Schedule…**. A scheduled campaign shows "Starts …" next to the button.

### When Start isn't available

**Start campaign** is unavailable while something needs fixing, and the reason is shown in red next to it, with a link to the fix:

- "Fix 2 things in the email first" with **Go to Email**,
- **Tick the confirmation to start**,
- "To start, still needed:" followed by what's missing, such as a confirmed sender, company name, postal address or a start time.

![The bottom bar of the Start step with Schedule campaign unavailable and the reason in red: To start, still needed: start time, the tick that you may email them.](../../../assets/shots/app/outreach-start-blocked.webp)

## After it starts

The campaign opens with its numbers and its leads. See [Run a campaign and answer replies](/docs/outreach/replies).

## Change a running campaign

**Edit campaign** opens the same steps with **Save and go back**. "Changes affect only emails not sent yet. Changing who to email adds or removes leads not contacted yet." The sender can't change once a campaign has started.

## Broadcasts

A broadcast sends one message to many leads, such as news for your customers. **Outreach › Broadcasts › New broadcast** has two steps, **Message** and **Send**. The **Message** step is the same compose card, with **Choose recipients** on the **To** row to pick the leads by rules or tags, or add people by address. The **Send** step has **Ready to send**, **Start now** or **Schedule…**, and its own confirmation ("I may lawfully email these recipients, and the sender’s name and company are real."), then **Start broadcast** or **Schedule broadcast**. A broadcast sends at campaign pace: working hours, up to the daily limit, a few minutes apart. Everyone gets their own email.
