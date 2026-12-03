---
title: 'Choosing proxies'
slug: proxies/choosing
description: 'Datacenter, residential and mobile proxies compared factually, sticky versus rotating sessions, and how many profiles should share a proxy.'
keywords: 'datacenter residential mobile isp proxy choose which proxy sticky rotating session shared dedicated provider'
---

PassKeel works with any HTTP, HTTPS or SOCKS5 proxy. Which kind you need depends on the sites you use and what they expect from their visitors. This page explains the differences factually; it doesn't recommend providers.

## The main kinds

| Kind | Where the IP addresses come from | Typical strengths | Typical drawbacks |
|---|---|---|---|
| **Datacenter** | Hosting companies and cloud providers | Fast, stable, cheap, the same IP for months | Many sites know these ranges belong to data centres, not homes, and treat them with more suspicion or block them |
| **Residential** | Home internet connections, through provider networks | Look like ordinary home users; wide choice of countries and cities | Slower and less stable; priced per GB; the IP may change or disappear |
| **ISP ("static residential")** | Addresses registered to consumer internet providers, hosted in data centres | Residential-looking and stable for long periods | Fewer locations; more expensive than datacenter |
| **Mobile** | Mobile carrier networks | Many real users share each address, so sites are reluctant to block them | Most expensive; IPs change often; speed varies |

The proxy check shows the **Network** (operator) of each proxy, which tells you which kind you actually got.

## Matching the kind to the job

Questions worth asking:

- **Does the site expect home users?** Consumer marketplaces and social networks see mostly residential and mobile addresses; a datacenter IP is unusual there. Ad verification, price monitoring of public pages, QA and testing often work fine from datacenter IPs.
- **Does the account need a stable address?** Accounts you sign in to every day look most natural from the same address, or at least the same city and network. Prefer static (ISP or datacenter) or sticky residential sessions.
- **Do you need a specific location?** Residential and mobile networks cover more countries and cities.
- **How much traffic?** Residential and mobile are usually billed per GB; heavy pages and video add up quickly.

## Sticky and rotating sessions

Residential providers usually offer two modes:

- **Rotating**: a new IP for each connection or every few minutes. Useful for collecting public data; poor for anything you're signed in to, because the account appears to jump between addresses.
- **Sticky**: the same IP for a session (often 10 to 30 minutes, sometimes longer), usually chosen by a session ID in the user name, for example `user-country-de-session-abc123`. PassKeel accepts these user names as they are.

For signed-in accounts, use sticky sessions and keep the same session ID for the same profile.

<div class="pk-note pk-warning">

If a rotating proxy exits in different countries over time, the profile's time zone and language can stop matching. PassKeel warns you in the editor; see [Location matching](/docs/proxies/location#location-warnings).

</div>

## How many profiles per proxy?

PassKeel lets several profiles share a proxy, but think about what sites see: several accounts from one IP address. For accounts that shouldn't be linked, give each profile its own proxy. **Proxy > One each from a list** in the bulk bar assigns them in one step.

## The proxy is only part of the picture

An IP address is one signal among many. A profile whose time zone, language and location match its proxy, whose fingerprint is consistent, and whose behaviour looks like a person's will do better than one with an expensive proxy and contradictory settings. PassKeel takes care of the consistency; the rest is up to how the account is used.

<div class="pk-note pk-info">

No proxy, and no PassKeel setting, guarantees that a site won't link or block accounts. Sites set their own rules about multiple accounts, and our [acceptable use policy](/aup) forbids fraud, account takeover, spam and evading bans for those purposes. Use PassKeel for legitimate multi-account work.

</div>
