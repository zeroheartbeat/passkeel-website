---
title: 'Leads and Do not contact'
nav: 'Leads'
slug: outreach/leads
description: 'Import leads into Outreach from a CSV file, match the columns, record where you found them, filter and export them, and keep the Do not contact list. Country rules, consent and the automatic backups.'
keywords: 'outreach leads import csv paste columns found via source custom fields tags consent do not contact unsubscribe bounce country rules export delete backup restore engagement'
---

**Outreach › Leads** holds the people you may contact. Leads stay on your computers, encrypted. Each plan stores a number of leads (10,000 on Pro, 50,000 on Team, 200,000 on Scale); the list shows "*n* of *max* leads".

![The Leads tab in Outreach listing leads with company, country, status, found via and last active, and filter chips above.](../../../assets/shots/app/outreach-leads.webp)

## Import leads

**Import leads** has three steps: **File**, **Columns**, **Import**.

1. **File.** **Choose a CSV file**, or paste the rows into the box, with a first line of column names.
2. **Columns.** **Match the columns**: each column of your file becomes a lead field (Email, First name, Last name, Company, Role, Website, City, Country, Tags), a **Custom field**, or **Don’t import**. The column with the email address is required. Then:
   - **Found via: where did you find these leads?** **Company website**, **Event**, **Referral**, **Existing customer** or **Business directory**, with a detail such as which event. "It goes into the first line of every email’s footer, and EU and UK leads without it can’t be emailed."
   - **Source for these leads**: your own words, for example the product they signed up for, to filter by later.
3. **Import.** **What will happen** lists the new leads, the leads that will be updated (already in your list; new details are added), addresses on Do not contact (imported as do not contact), addresses that can't receive mail (left out) and any leads over your plan's limit. Choose **Import *n* leads**.

Addresses are checked for their syntax at once; their mail servers are checked through a verified sender's network once you have one.

You can also add one lead with **Add lead**, or add people by address while you [create a campaign](/docs/outreach/campaigns#who).

## Lead details

Click a lead to see and change its details: **Email**, **First name**, **Last name**, **Company**, **Role**, **Website**, **City**, **Country**, **Tags**, **Source**, **Found via**, your **Custom fields**, **Consent** (**None**, **Given** or **Existing customer**, with how and when it was given) and **Type** (**Business** or **Personal**, guessed from the address; set Personal when you know). **History** shows what happened: imported, emailed by a campaign, replied, unsubscribed, bounced, labelled.

The fields fill in the email: **Insert field** in a campaign adds the lead's first name, company, role, city and so on.

## Find and sort out leads

- **Search leads** to find one quickly.
- Chips: **All**, **Active in last 90 days**, **Replied**, **Clicked**, **No response**, **Bounced**, **Unsubscribed**. Active means a reply or other mail from them, or a visit from a tagged link.
- **Filter by source**.
- Select leads to **Set source**, **Export**, **Add to do not contact** or **Delete**. Deleting can also **Also never contact these addresses again**.

## Do not contact

"Nobody on this list is ever emailed, by any campaign or mail account in this workspace. Nothing overrides it." People join it by themselves when they click unsubscribe, ask to be removed in a reply, or their address bounces hard. **Add addresses** adds addresses or whole domains (`company.com` covers every address at it).

**Remove** takes an entry off the list after you say why ("For example: they asked us in writing to get in touch again."); your name and the reason are recorded.

## Who is left out automatically

When you choose who to email in a campaign, PassKeel leaves out leads it may not email, and shows why under **Left out automatically**:

- on the Do not contact list,
- in a country whose rules need prior consent (for example Germany, Austria and Canada), unless you recorded consent,
- personal addresses in countries that need consent for them (the EU and the UK, for example),
- in the EU or UK without **Found via**,
- emailed in the last 90 days,
- active in another campaign,
- bounced before,
- already answered: replied, interested, not now or wrong person.

"Nobody can be forced back in; recording consent on a lead is the only way." The defaults per country are in **Settings › Outreach › Country rules**: you can make a rule stricter; loosening one asks first and is recorded.

## Backups

PassKeel keeps copies of your Outreach data on this computer: one a day, and one before each import. **Settings › Outreach › Backup** shows them. **Export backup** saves one file with all your leads, campaigns, broadcasts and the Do not contact list, sealed with a password you choose (at least 8 characters; PassKeel can't recover it). **Restore backup** puts a backup in place of the current data, after keeping a copy of it.
