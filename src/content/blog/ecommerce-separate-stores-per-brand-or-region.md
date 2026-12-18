---
title: 'E-commerce with several brands or regions: keeping each store''s sign-ins apart'
description: 'How a business that runs several brands or regional stores can keep admin panels, staff logins and storefront checks apart, and follow each marketplace''s rules.'
date: 2026-12-17
tags: ['teams', 'sharing', 'guides']
---

Many online businesses don't run just one shop. A company might sell two brands from two Shopify stores, run a WooCommerce site for Germany and another for France, and also sell on one or two marketplaces. Each of those has its own admin panel, its own staff and agency logins, its own apps and payment settings.

This post is for founders, e-commerce managers and the agencies that help them. It shows how to give each brand or region its own browser profile in PassKeel, so sign-ins, cookies and team access stay where they belong. It also says plainly where the limits are, especially on marketplaces.

## The everyday problem

In one browser, everything mixes. You are signed in to the UK store's admin, and a link from the support inbox opens the German store's admin as the wrong person. An app connected to one brand asks to be installed on the other because that is the store the browser remembers. A colleague checks the French storefront and sees British prices, because their browser is in London.

None of this is dramatic, but it costs time and it causes mistakes: a discount created in the wrong store, a theme change published to the wrong brand, a staff account left signed in on a shared computer.

## One profile per store

A PassKeel profile is a separate browser with its own cookies, history, saved logins and settings. What you sign in to in one profile is not visible in another. A layout that suits most multi-brand businesses:

1. **One profile per store admin.** For example "Brand A – UK admin", "Brand A – DE admin" and "Brand B – admin". Sign in to that store's admin panel, and to the apps and payment dashboards that belong to it, only in that profile.
2. **One group per brand.** Each group has a colour, and the colour also tints the frame of the profile's browser window. With two brands open side by side, you can tell them apart at a glance.
3. **Tags for the cross-cutting things,** such as the region (`uk`, `de`, `fr`), the platform (`shopify`, `woocommerce`) or the job (`admin`, `storefront-check`). The filters above the list combine groups and tags.
4. **Start pages for each profile.** On the **General** tab, under **When it opens**, choose **Open start pages** and list the admin pages that person uses every day: the orders page, the products page, the help desk. Or keep the default, **Continue where I left off**, to reopen yesterday's tabs. See [Start pages and sessions](/docs/profiles/start-pages).
5. **Notes for the context.** Hover over a profile's name in the list to read its notes. That is a good place for "Store owner: the brand lead. Ask before changing payment settings."

When the first profile is right, **Save as template** keeps its group, tags, notes, proxy and start pages. **New browser profile ▾ > From template…** then creates the next one in seconds.

## Checking regional storefronts

Shops change with the visitor's location: currency, language, tax display, shipping options, cookie banners and redirects to another country's store. To see what a customer in a region sees, give a storefront-check profile a proxy in that region.

When a profile has a proxy, PassKeel sets its time zone, languages, browser locale and geolocation from the proxy's location. A profile with a French proxy therefore says Paris time and French first. If something doesn't match, the list shows a warning triangle and the editor lists **Location warnings**. [Matching a profile to its proxy](/blog/matching-profile-to-proxy) explains why that matters and when to keep a value on purpose.

A few habits that make these checks useful:

- **Keep storefront checks out of admin profiles.** A check profile that is never signed in to the admin sees the shop as a new visitor does.
- **Check unpublished changes in the store's admin.** A storefront check shows what is live, not what is in draft.
- **Bring proxies you are allowed to use.** PassKeel doesn't sell proxies. Use a provider that gets consent from the people whose connections it routes.

## Staff and agency access without shared passwords

Most store platforms let you invite staff and collaborators with their own logins and permissions. Use that first. Every person should have their own login to the store, so the store's own records show who changed what.

PassKeel helps with the browser side. In a team workspace you can share a brand's group with the people who work on it:

- **Can open** lets someone open the profiles and work in them.
- **Can edit** also lets them change the profile's settings, proxy choice, tags and notes.
- **Full access** adds seeing proxy passwords, exporting data and automation.

A group share covers every team profile in the group, including profiles added later. Most people only need **Can open**. Roles help too: a brand lead can be a **Manager**, who sees every profile and shares them; an assistant can be a **Member**, who sees only what is shared with them. [Sharing, permissions and transfers](/docs/teams/sharing) has the full tables.

Be clear about one thing. Anyone who can open a profile can, with effort, copy its cookies. Share only with people you trust, and keep each person on their own store login rather than one shared admin account.

When an agency's work ends, stop sharing the group. The profile's key is replaced, so they can't read anything saved from then on. Copies they already downloaded can't be recalled, so also remove their access in the store platform itself. [When an employee leaves](/blog/when-an-employee-leaves) walks through the same steps for staff.

## Marketplaces: follow their account rules

Marketplaces such as Amazon, eBay and Etsy have their own rules on how many seller accounts one business may have, and when. Those rules differ between marketplaces and can change. Some don't allow a second account at all; others allow more than one only for a clear business reason, and some require you to ask first and get approval.

So the rule for this post is simple:

- **Read and follow each marketplace's rules** on seller accounts.
- **Open an additional seller account only where the marketplace allows it,** and only with its approval where it requires approval.
- **If a marketplace suspends or closes an account, use its appeal process.** Don't open another account to get around it.

Within those rules, PassKeel is useful in the same way as for your own stores. If you hold a seller account the marketplace has approved for a brand or a region, keeping its sign-in in its own profile stops it mixing with your other work. Many marketplaces also let you add users with their own logins and permissions to a seller account; use that rather than sharing one password.

PassKeel is not a way around any marketplace's limits, and nothing in it is meant for that.

## Protecting the sensitive profiles

Store admins and payout dashboards deserve more care than a storefront check. On a profile's **Security** tab you can turn on **Lock with PIN**: its cookies and saved logins are encrypted, and opening it needs your 6-digit account PIN on every computer. **Hide** takes a profile out of the list until you show hidden profiles, and **Close when idle** closes a profile nobody is using. See [PIN-locked and hidden profiles](/docs/profiles/protection).

Two-step sign-in for your PassKeel account, and for every store and marketplace account, is worth turning on as well.

## Honest limits

- **PassKeel doesn't make a forbidden account allowed.** If a marketplace's rules don't permit an account, a separate profile doesn't change that.
- **It isn't a VPN.** Only the profile's browser uses its proxy; the rest of your computer doesn't.
- **A proxy only changes the network location.** It changes where the visit seems to come from. It doesn't change who you are, which accounts you hold, or what a platform's rules say about them.
- **Permissions can't undo what someone already saw.** Sharing controls keep honest people from mistakes; they aren't a defence against someone you shouldn't have trusted.
- **It doesn't replace the store platform's own staff accounts.** Use those for who may do what in the store, and PassKeel for keeping the browsers apart.

## Getting started

1. Get PassKeel from the Microsoft Store: [Download](/download).
2. Create one group per brand and one profile per store admin.
3. Add a storefront-check profile with a proxy in one of your regions, and compare it with what you see at home.
4. When a colleague or agency needs access, create a team, invite them, and share the brand's group with **Can open**.
