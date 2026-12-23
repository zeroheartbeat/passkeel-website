---
title: 'Market and price research across regions without mixing cookies'
description: 'How research and pricing teams can see a site the way shoppers in each country do, with one clean profile per market and a proxy that matches it.'
date: 2026-12-23
tags: ['proxies', 'guides']
---

Ask two colleagues to check a competitor's price for the same product and you can get two different answers. One opened the page from the office, the other from a laptop that visited the shop's German site last week and still has its cookies. The shop remembered the country choice, the currency and maybe a test group, and showed each of them something different. Neither of them saw what a first-time shopper in France sees.

This post is for market researchers, pricing analysts, product managers and e-commerce teams who compare offers, prices and pages across countries. It shows how to set up one PassKeel profile per market, so each view stays clean and repeatable, and it covers the rules that keep this kind of research above board.

## Why your own browser gives you the wrong answer

Many sites change what they show depending on who they think is visiting. The usual inputs are:

- **Where the connection comes from.** The IP address decides the country, and often the currency, the language and the shipping options.
- **What the browser says about itself.** Time zone, languages and location are compared with the IP address. A browser that says "London time, English first" from a French IP address gets mixed results.
- **What the site remembers.** Cookies store a country you picked once, a cart, recently viewed items, a consent choice and sometimes which version of a page you were given.

Your everyday browser carries all of that from every site you've ever visited. Clearing cookies by hand before each check is slow, easy to forget, and it signs you out of the tools you actually work in. Separate profiles solve this more neatly.

## One profile per market

A PassKeel profile is a separate browser with its own cookies, history and [fingerprint](/blog/browser-fingerprint-in-plain-words). Nothing set in the "France" profile reaches the "Germany" profile, and neither touches your own browser.

Give each profile a proxy in its market and PassKeel sets the profile's time zone, languages, browser locale and geolocation **from the proxy's location**. A profile with a French proxy says Paris time and French first. [Matching a profile to its proxy](/blog/matching-profile-to-proxy) explains why that matters.

PassKeel doesn't sell proxies; bring them from any provider you trust. For research, the choice between kinds of proxy is covered in [Datacenter or residential proxies?](/blog/datacenter-vs-residential-proxies)

## Setting up a research workspace

A layout that works for most teams:

1. **Add the proxies.** On the **Proxies** screen, choose **Add proxy > One proxy…** or **Paste a list…**, and name them so anyone can read them, for example `Research – FR 1`. Keep **Check it after adding** ticked.
2. **Check where they exit.** The check reports the **IP address**, its **Location** and **Network**. If a proxy doesn't land in the country you need, fix it before building profiles on it.
3. **Create one profile per market**, for example "Prices – France", "Prices – Germany" and "Prices – Spain", and choose the matching proxy in the **Proxy** field.
4. **Put them in one group** such as "Price research", and add tags for the country or the category you track (`fr`, `de`, `electronics`). The group's colour also tints each profile's browser window, which helps when several are open at once.
5. **List the pages you check.** On the **General** tab, under **When it opens**, choose **Open start pages** and enter the product or category pages, one per line. Every open then starts on the same pages, so this week's check is comparable with last week's.
6. **Save one as a template.** Choose **Save as template** on a profile you're happy with, then create the other markets with **New browser profile ▾ > From template…**. Each new profile keeps the start pages, group, tags and settings, and gets **its own fingerprint**. Then choose each market's own proxy.

The first time a new profile opens, it shows the PassKeel fingerprint check, so you can confirm its device, location, time zone and languages before you look at any shop.

## Keeping each view clean

There are two kinds of research, and they want different habits.

**"What does a returning shopper see?"** Keep the profile and its cookies. The site remembers its consent choice and the country, as a real repeat visitor's browser would, and your checks over weeks stay consistent.

**"What does a first-time visitor see?"** Use a profile without history. **Clone** on a profile's row menu makes a copy with the same settings, notes, tags, group, proxy and start pages, but **no cookies, history or saved logins**. Clone your market profile, use the copy for the check, and move it to the trash when you're done. Your main profile stays as it was.

If you need to show a colleague exactly what state a profile was in, the **Cookies** tab can **Export** them as JSON or Netscape cookies.txt. Treat that file as private: cookies from a signed-in site are as good as being signed in.

## Comparing markets side by side

Looking at three countries one after the other makes small differences easy to miss. Two tools help:

- **Arrange windows…** (select the profiles, then the **⋯** bulk menu) tiles their windows in a grid on one monitor, so the French, German and Spanish pages sit next to each other.
- **Mirror actions across windows…** repeats what you do in a main window in the others: scrolling, clicks and, with **Go to the same pages as the main window** turned on, navigation. Scroll to the delivery section once and all three windows follow. This works best when the regional sites share a layout. See the [window synchronizer](/docs/automation/synchronizer).

## Write down what you saw, and when

Prices change by the hour, and a screenshot without a date isn't worth much. A few simple habits:

- Name each screenshot with the market, the date and the time you took it.
- Use each profile's notes for anything that explains its view, for example "Signed out, consent: reject all".
- **⋯ > Export the list as CSV** gives you names, groups, tags, proxies and notes of every profile, which is a handy record of how a study was set up. It contains no cookies or passwords.

## Doing it the fair way

Looking at public pages the way a shopper in another country does is ordinary research. A few rules keep it that way:

- **Follow each site's terms.** If a site forbids automated access or certain uses of its data, respect that. Research that breaks a site's terms doesn't become acceptable because it's done from a clean profile.
- **Look; don't load.** Checking a few dozen pages by hand is normal browsing. Thousands of requests a minute is a burden on someone else's site. If you automate checks through the [Local API](/docs/local-api), keep it slow and limited to pages you're allowed to collect.
- **Use your own accounts only.** Some prices appear only when signed in. Use accounts you're entitled to have, under the site's rules; never someone else's login, and don't create fake accounts to see member prices.
- **Don't fake purchases or reviews.** Adding to cart to see shipping costs is fine; placing orders you'll cancel, or leaving reviews, is not research.
- **Use proxies you're allowed to use**, from providers that get consent from the people whose connections they route.

## What PassKeel doesn't do

- **It doesn't show "the" price.** Prices can also depend on device, stock, time of day and experiments a site runs. A profile gives you one realistic view from a market, not every view.
- **It isn't a VPN.** Only the profile's browser uses its proxy; the rest of your computer connects as usual.
- **IP locations aren't perfect.** PassKeel looks up each proxy's location in a database on your computer, and mobile or some residential addresses are sometimes placed in the wrong city. If a profile shows a location warning, use **Match the proxy**, or **Keep** a value on purpose if you know better.
- **It doesn't scrape or analyse prices for you.** It gives you clean, consistent browsers; the spreadsheet is still yours.

## Getting started

1. Get PassKeel from the Microsoft Store: [Download](/download).
2. Add one proxy in a market you track and check where it exits.
3. Create a profile with that proxy, enter your product pages under **Open start pages**, and open it.
4. Save it as a template, add the next market, and compare the two side by side with **Arrange windows…**.

For what follows a proxy and how location warnings work, see [Proxy checks and location matching](/docs/proxies/location). Ad teams checking landing pages may also like [PPC and ad operations](/blog/ppc-checking-ads-from-a-clients-country).
