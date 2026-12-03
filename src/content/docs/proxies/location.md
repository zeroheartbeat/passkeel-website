---
title: 'Proxy checks and location matching'
nav: 'Checks and location'
slug: proxies/location
description: 'What a proxy check reports, the offline location database, and how a profile''s time zone, languages and location follow its proxy, including location warnings and matching through a VPN extension.'
keywords: 'proxy check exit ip location database db-ip geolocation time zone timezone language locale match mismatch warning vpn extension browsec ip match'
---

Websites compare what a browser says about itself with where its IP address is. A browser that says "Berlin time, German first" while connecting from a Dutch IP address stands out. PassKeel therefore sets each profile's time zone, languages and location **from its proxy's location**.

## Check a proxy

A check connects through the proxy to a public "what is my IP" page and reports:

| Field | Meaning |
|---|---|
| **IP address** | The exit IP websites see |
| **Location** | Country, region and city of that IP |
| **Network** | The network operator (ISP or hosting company) |
| **Speed** | Time to the first byte of the answer, in ms |
| **Last checked** | When |

Run a check with **Check** on a proxy's row, **Check all** for the library, or **Check now** on a profile's **Proxy** tab. New proxies are checked when added (unless you untick it). Checks run up to 16 at a time in the background.

Only the proxy's own address is looked up on your computer; the test page's name is resolved by the proxy, so the check itself doesn't leak around the proxy.

A failed check says why, for example "can't connect", "needs a password", "wrong password", "too slow", "address not found" or "wrong type". See [Proxy troubleshooting](/docs/proxies/troubleshooting).

### Before a profile opens

If a proxy's last successful check is more than five minutes old, PassKeel checks it again before opening a profile that uses it. If the check fails, the profile doesn't open. See [The proxy isn't working](/docs/proxies/troubleshooting#the-proxy-isnt-working).

## The location database

Locations come from a database on your computer: DB-IP's free "IP to City Lite" and "IP to ASN Lite" databases. Lookups never leave your computer: "The country and city of each proxy come from a database on this computer. Nothing is sent anywhere."

- It downloads by itself (about 140 MB) once you have a proxy, and updates itself monthly.
- While it downloads, the Proxies screen shows "Getting the location database. Locations appear when it's ready." Until then, locations show as Unknown.
- To update it by hand: **Settings > Data and storage > Proxy locations > Download update**.

IP Geolocation by [DB-IP](https://db-ip.com), licensed under CC BY 4.0.

<div class="pk-note pk-info">

No IP database is perfect. Mobile and some residential IPs in particular are sometimes placed in the wrong city or region. If you know better, keep your own values (see [Location warnings](#location-warnings)).

</div>

## What follows the proxy

| Setting | Taken from the exit location |
|---|---|
| Time zone | The region's time zone |
| Languages | The country's language first |
| Browser locale | The first language, if Chrome supports it |
| Geolocation | A point within about 5 km of the city |
| WebRTC | Limited to the proxy |
| DNS-over-HTTPS | A provider common in that country, through the proxy |

Without a proxy, or while the location isn't known, the profile uses this computer's time zone, languages and position.

### When it's applied

- When you create a profile, and when you assign or change its proxy.
- When a proxy's address or password is edited and the new check finds a location.
- For profiles that never had a location, as soon as a check or the database download provides one.

The browser reads its settings when it starts, so changes apply at the next open.

Values you set by hand are never overwritten by these updates.

<div class="pk-note pk-warning">

If the **same** proxy later exits in another country (some providers rotate widely), profiles that use it aren't updated by themselves. The editor then shows a location warning: use **Match the proxy**.

</div>

## Location warnings

When a profile's settings don't match its proxy, its row shows a warning triangle ("Location doesn't match the proxy") and the editor shows **Location warnings** at the top of every tab: "Websites compare these with the proxy's IP. Keep a setting only on purpose."

| Warning | Example |
|---|---|
| "Time zone doesn't match the proxy." | "The proxy is in Netherlands, but the profile says Europe/Berlin." |
| "Language doesn't match the proxy." | "The proxy is in France, but the profile's languages are de-DE, en." |
| "Location is far from the proxy." | The claimed position is more than 50 km from the proxy's city. |

Each has two buttons:

- **Match the proxy**: for a time zone, it changes just the time zone. For other warnings, it makes the fingerprint again for the proxy's location (settings you changed by hand are replaced; PassKeel asks first).
- **Keep *value***: records that you want this value ("Kept on purpose"), and the warning goes away.

<div class="pk-note pk-tip">

Keep a value on purpose when it reflects the real person behind the account: a Spanish speaker working from Germany keeps Spanish first, with the German time zone.

</div>

## Match to the IP address from inside the profile

Some setups change the IP address *inside* the browser, for example a VPN extension. The proxy check can't see that. For these profiles, turn on **Match time zone, language and location to the IP address** on the editor's **Proxy** tab.

- PassKeel checks the IP address sites see from inside the running profile, 8 seconds after it opens and then every 3 minutes.
- When it changes, PassKeel sets the time zone, languages, locale and (if the profile has one) location to match. The tab shows **IP address sites see** and whether the values are **Applied to this session** or **Applies at the next open**; **Reopen to apply** restarts the profile.
- "VPN extensions start after the browser: the first pages may load before the VPN connects." Open a neutral page first and wait for the check before you visit the sites that matter.

## From scripts

`POST /v1/proxies/{id}/check` checks one proxy, `POST /v1/proxies/check` many (progress arrives as `proxyCheck` events), and `GET /v1/profiles/{id}` returns a profile's `locationWarnings`. `GET /v1/geo` shows the database status.
