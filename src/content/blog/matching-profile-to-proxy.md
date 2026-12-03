---
title: 'Matching a profile to its proxy'
description: 'Why time zone, language and location should agree with the IP address, how PassKeel reads a proxy''s exit location, and what to do when they disagree.'
date: 2026-11-14
tags: ['proxies', 'guides']
---

A browser profile tells a site two stories about where it is. One comes from the network: the IP address the request arrives from, and what public databases say about that address's country and city. The other comes from the browser: the time zone behind every clock and date on the page, the languages in the `Accept-Language` header, the locale, and, if you allow it, the position from the geolocation API.

On a real computer the two stories agree almost all the time. Someone browsing from a Paris home connection has a Paris time zone and probably French first in their languages. When a profile's IP address says Paris and its clock says Chicago, the mismatch is easy to see, and it's one of the commonest reasons a carefully made profile still looks odd.

This post explains how PassKeel keeps the two stories in step, and what you can do when they don't line up.

## Where the proxy really exits

The first question is simple to ask and surprisingly easy to get wrong: where does this proxy actually exit?

A proxy's host name tells you little. A provider's gateway in Amsterdam can hand you an exit in Frankfurt. A "US" residential pool can exit in any state, and some rotate widely. So PassKeel doesn't trust the label. When you add or edit a proxy, it **checks** the proxy: it connects through it, asks a public service which IP address the request came from, and looks that address up in a location database to get the country, region, city and time zone.

The location database (DB-IP's free city and network databases, about 140 MB, updated monthly) is downloaded once and kept on your computer, so the lookup itself doesn't send your proxies' addresses to anyone. The **Proxies** page shows each proxy's exit IP address, location, network operator and speed, and when it was last checked; **Check** runs a fresh check at any time, and PassKeel checks again before opening a profile if the last check is more than five minutes old.

## What follows the proxy

Once a proxy's exit location is known, a profile that uses it takes its location settings from that place:

- **Time zone**: the region's time zone, so `Date`, `Intl` and every clock on the page agree with the IP address.
- **Languages**: the country's language first in `Accept-Language` and `navigator.languages`.
- **Browser locale**: the first language, when Chrome supports it.
- **Geolocation**: a point within about 5 km of the proxy's city, given only to sites you allow, as in Chrome.
- **WebRTC**: limited to the proxy, so video-call code can't reveal your own addresses.
- **DNS-over-HTTPS**: a provider common in that country, used through the proxy.

This happens when you create a profile, when you assign or change its proxy, and when a proxy's address changes and the new check finds a location. The browser reads its settings at start-up, so a change applies at the next open. Values you set by hand are never overwritten.

Without a proxy, or before a location is known, the profile uses your computer's own time zone, languages and position. That's consistent too: it's simply your real location.

## When the stories disagree

Sometimes the two do drift apart. The editor then shows a **location warning** naming what doesn't match, for example a time zone from a different country than the proxy. Common causes:

- **A rotating proxy moved.** Some providers change the exit country of the same address from session to session. PassKeel doesn't silently rewrite a profile because its proxy moved once; it warns you. Choose **Match the proxy** to bring the profile in line, or pick a proxy that stays put.
- **You changed a value by hand.** Sometimes on purpose; see below.
- **You switched to a proxy in another country** while the profile had hand-set values.

Some setups change the IP address *inside* the browser, for example a VPN extension, where the proxy check can't see it. For those profiles, turn on **Match time zone, language and location to the IP address** on the editor's Proxy tab: PassKeel checks the address sites see from inside the running profile and follows it.

## When a mismatch is right

A perfect match isn't always the truth. A French speaker who lives in Germany has a German time zone and French first in their languages. A traveller's laptop keeps its home language in another country. If you know the real person behind an account, match *them*, not a table of averages.

The rule of thumb:

- **Keep the time zone with the IP address.** A clock that disagrees with the network location is the clearest mismatch, and real people rarely have one for long.
- **Adjust languages to the person.** Language lists are personal: many people have two or three, in an order that says something about them.
- **Keep a deliberate value.** When a mismatch is on purpose, choose **Keep** on the warning: the value is marked "Kept on purpose" and the warning goes away.

## One account, one place

The matching is automatic; the choice of proxy isn't. A few habits make the difference:

1. **Give each account its own proxy**, in the country (and ideally the region) where the account belongs. Two accounts behind one IP address look related however different their devices are.
2. **Keep the proxy.** An account that appears from a new country every few days is unusual. Sticky or static proxies suit long-lived accounts better than addresses that rotate on every request.
3. **Choose the right kind of network.** Many sites treat datacenter addresses differently from home and mobile connections. We wrote about [datacenter and residential proxies](/blog/datacenter-vs-residential-proxies) separately.
4. **Check before you rely on it.** Add the proxy, let PassKeel check it, and look at the exit location before you assign it.

## Proxies that don't connect

When a proxy fails its check, PassKeel says why: the host didn't answer, the port refused, the login was rejected, or the proxy answered but no traffic came back. Opening a profile whose proxy fails offers **Edit proxy** or **Open anyway**; with a proxy set, the profile never falls back to a direct connection, so pages simply won't load until the proxy works. That's deliberate: a profile that quietly used your real IP address when its proxy failed would undo everything above.

## Try it

Add a proxy under **Proxies > Add proxy**: paste it in any common form (`host:port:user:pass`, a URL, and so on) and PassKeel fills in the fields. After the check, assign it to a profile and open the profile's Fingerprint tab: the summary line ends with "Time zone and language follow the proxy".

The details are in the docs: [adding proxies](/docs/proxies/add), [location from the proxy](/docs/proxies/location), [choosing a proxy](/docs/proxies/choosing) and [proxy problems](/docs/proxies/troubleshooting).
