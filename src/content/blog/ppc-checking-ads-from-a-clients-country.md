---
title: 'PPC and ad operations: seeing ads the way a client''s customers do'
description: 'How ad teams can check landing pages, search results and ads from a client''s country in a profile that matches its proxy, and stay within ad-network rules.'
date: 2026-12-15
tags: ['proxies', 'teams', 'guides']
---

If you run paid search or social campaigns for clients in other countries, you have probably had this conversation. The client in Madrid says the landing page shows the wrong prices. Someone in your office in Manchester opens the page and it looks fine. Both of you are right: the page, the search results and the ads change with where the visitor seems to be.

This post is for PPC specialists, ad operations teams and agency leads. It shows how to set up PassKeel profiles that look at the web from a client's market, so you can check landing pages, localised offers and the context your ads appear in. It also covers where the line is: what ad networks offer for this themselves, and what you should never do with your own ads.

## Start with the ad networks' own tools

Most ad platforms give you a way to see how an ad would show for a chosen location and language without running a real search: an ad preview tool, a diagnosis page, or a preview inside the campaign editor. Use those first. They don't count as impressions, they don't touch your client's budget, and they are the platform's own answer to "would my ad show here?".

What they don't show you well is everything around the ad:

- the landing page as a visitor from that country gets it, with the local currency, language, cookie banner and shipping rules;
- redirects that send visitors from one country to another version of the site;
- the organic results and competitors around your listing on a normal results page;
- forms, payment options and phone numbers that change by region.

That's where a profile that really connects from the client's country helps.

## What a matching profile is

A PassKeel profile is a separate browser with its own cookies, history and [fingerprint](/blog/browser-fingerprint-in-plain-words). Give it a proxy in the client's country and PassKeel sets the profile's time zone, languages, browser locale and geolocation **from the proxy's location**. A profile with a Spanish proxy therefore says Madrid time and Spanish first, instead of connecting from Spain while claiming to be in Manchester with English first.

This matters because websites compare what a browser says about itself with where its IP address is. A mismatch can change what a site shows, or make it treat the visit as unusual. [Matching a profile to its proxy](/blog/matching-profile-to-proxy) explains the details.

PassKeel doesn't sell proxies. Bring them from any provider, and pick the kind that fits the job: [Datacenter or residential proxies?](/blog/datacenter-vs-residential-proxies) compares the two.

## Setting it up for a client

A layout that works for most ad teams:

1. **Add the client's proxies.** On the **Proxies** screen, choose **Add proxy > One proxy…** or **Paste a list…**. Name them so anyone can read them, for example `Client A – ES 1`. Keep **Check it after adding** ticked.
2. **Check the location.** The check reports the exit **IP address**, its **Location** and **Network**. If the location isn't where you need it, fix the proxy before you build anything on it.
3. **Make one profile per client and market.** For example "Client A – Spain" and "Client A – Mexico". Choose the proxy in the **Proxy** field. The time zone, languages and location follow it.
4. **Use a group per client** and tags for the market or channel (`es`, `search`, `social`). A group's colour also tints the profile's browser window, which helps when three markets are open side by side.
5. **Set start pages.** On the **General** tab, under **When it opens**, choose **Open start pages** and list the landing pages you check most. Every open then starts on the same pages, which makes checks repeatable.
6. **Save one as a template.** When the first profile is the way you like it, **Save as template**, then create the other markets with **New browser profile ▾ > From template…** and give each its own proxy.

## Reading the warnings

If a profile's settings don't match its proxy, its row shows a warning triangle ("Location doesn't match the proxy") and the editor lists **Location warnings**, such as "Time zone doesn't match the proxy." For checking ads, you almost always want **Match the proxy**.

There are good reasons to choose **Keep** *value* instead, for example when you need to see a Spanish-language page from the United States because the client targets Spanish speakers there. Keeping a value is recorded as "Kept on purpose", so a colleague opening the profile later knows it wasn't an accident.

Two more things worth knowing:

- If a proxy's last good check is more than five minutes old, PassKeel checks it again before opening the profile. If it fails, the profile doesn't open, so you don't end up looking at your own country by mistake.
- Some providers rotate exits across countries. The **Proxies** list shows each proxy's last location; **Check all** refreshes the whole library before a round of checks.

## Rules that keep you and your client safe

Checking how a page looks is fine. Interacting with live ads as if you were a customer is not. A few rules worth writing into your team's checklist:

- **Never click your own or your client's ads to "check" them.** Clicks cost money, and ad networks treat repeated clicks that aren't from real prospects as invalid traffic. Use the platform's preview tools to see the ad, and open the landing page directly by its address.
- **Don't run repeated searches for your client's keywords just to see the ad.** That adds impressions that aren't real interest and can skew the client's numbers. One look to confirm context is enough; the preview tools cover the rest.
- **Follow each platform's rules on accounts.** If you manage client ad accounts, use the platform's agency or manager access where it exists. PassKeel profiles keep work apart; they aren't a way around any platform's limits.
- **Use proxies you're allowed to use**, from providers that get consent from the people whose connections they route.

## Working as a team

Most ad teams share this work. In a team workspace you can share a client's group so that everyone who needs it has the right profiles:

- **Can open** lets an analyst open the profiles and check pages.
- **Can edit** also lets them change settings, the proxy choice, tags and notes.
- **Full access** adds **See proxy password**, export and automation.

Most people only need **Can open**. Proxy passwords stay out of sight, and when someone leaves you stop sharing instead of changing every proxy password. See [Sharing, permissions and transfers](/docs/teams/sharing).

## What PassKeel doesn't do

- It isn't a VPN for your whole computer. Only the profile's browser uses its proxy.
- It doesn't show you "the" ad. Ads depend on far more than location: device, history, auctions and the time of day. A profile shows you one realistic view from a market, not every view.
- IP location databases aren't perfect. Mobile and some residential addresses are sometimes placed in the wrong city. PassKeel looks locations up in a database on your computer and says where it thinks the proxy is; if you know better, keep your own values.
- It doesn't replace the platforms' reports. Use them for what ran, where and at what cost.

## Getting started

1. Get PassKeel from the Microsoft Store: [Download](/download).
2. Add one proxy in your client's country and check it.
3. Create a profile with that proxy, add the landing pages as start pages, and open it.
4. Compare what you see with the platform's own ad preview for the same country and language.

For the full list of what follows a proxy, see [Proxy checks and location matching](/docs/proxies/location).
