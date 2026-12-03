---
title: 'Proxy troubleshooting'
slug: proxies/troubleshooting
description: 'What to do when a proxy check fails or a profile won''t open because of its proxy: every failure reason explained, plus Open anyway and the no-direct-fallback rule.'
keywords: 'proxy not working check failed can''t connect needs a password wrong password too slow address not found wrong type tunnel failed 407 open anyway kill switch proxy error'
---

## The proxy isn't working

When a profile's proxy fails its check before opening, the profile **doesn't open**. The dialog says:

> **Shop DE 01 didn't open**
> The proxy isn't working (can't connect), so the profile wasn't opened, to keep your real IP address hidden.

You have three choices:

- **Edit proxy** opens the profile's editor so you can pick or fix the proxy.
- **Open anyway** opens the profile without the check. "The browser then stays offline if the proxy is down": it never falls back to your own connection.
- **Close**.

**Details** shows the proxy (`type://host:port`) and the exact message; **Show log** opens the profile's log.

<div class="pk-note pk-info">

PassKeel never sends a profile's traffic around its proxy. If the proxy fails while the profile is open, pages stop loading; they don't switch to your own connection.

</div>

## Failure reasons

| Reason shown | What it means | What to try |
|---|---|---|
| **can't connect** | Nothing answered at that address and port. | Check the address and port. Is the proxy online? Does your provider require you to allow-list your own IP address? Is a firewall or antivirus blocking PassKeel? |
| **address not found** | The proxy's host name didn't resolve. | Check the spelling, or use the proxy's IP address instead. |
| **too slow** | No answer within 20 seconds (or no connection within 8). | The proxy or its upstream is overloaded. Try again, or use another proxy or region. |
| **needs a password** | The proxy asks for a user name and password, and none is set. | Add them in **Edit proxy**. |
| **wrong password** | The proxy refused the user name or password. | Copy them again from your provider. Many providers have separate passwords for proxies and the dashboard. |
| **wrong type** | The proxy speaks another protocol than the one set, for example an HTTP proxy saved as SOCKS5. | Change **Type** in **Edit proxy**. |
| tunnel failed | The proxy accepted you but refused to connect to the test site (for example "not allowed by the proxy's rules"). | Your plan with the provider may not allow HTTPS sites or that destination. Ask the provider. |
| tls | The TLS connection to an **HTTPS** proxy failed, for example an untrusted certificate. | Check whether the proxy is really HTTPS, or use HTTP or SOCKS5. |
| echo failed | The connection worked but the test page didn't return an IP address. | Usually temporary; check again. |
| auth unsupported | The proxy asks for Digest or NTLM authentication, which the check can't do. | Nothing: this doesn't block opening, because the browser itself supports these. |

## "The proxy rejected its credentials at start-up"

The browser exited with code 108: the proxy refused the user name or password when the profile started. Fix them in **Proxies > Edit…**.

## A proxy works in the check but sites don't load

- The proxy may block some sites or ports. Try a different site, then ask your provider.
- If the proxy was edited while the profile was open, the profile still uses the old one until you close and reopen it.
- If a VPN extension is installed in the profile, it may be routing traffic elsewhere. See [Match to the IP address from inside the profile](/docs/proxies/location#match-to-the-ip-address-from-inside-the-profile).

## The location is wrong or Unknown

- **Unknown** while the location database downloads is normal; it appears when the download finishes. If you see "Locations are unknown: the location database couldn't be downloaded.", choose **Retry**, and check that your firewall allows PassKeel to reach `download.db-ip.com`.
- A **wrong city or country** comes from the database. Keep your own values on purpose with **Keep *value*** in the profile's [location warnings](/docs/proxies/location#location-warnings).

## Import errors

When pasting or importing, each rejected line shows its reason, for example:

- "port must be a number from 1 to 65535"
- "user name and password go together"
- "socks4 is not supported … use socks5"
- "put an IPv6 address in brackets: [2001:db8::1]:8080"
- "unrecognised format; use host:port, host:port:user:password or user:password@host:port"
- "already in the list"

Error messages never repeat the password. Fix the lines and paste them again; lines already added are reported as duplicates.

## Still stuck?

Check the same proxy outside PassKeel, for example with `curl -x socks5://user:pass@203.0.113.7:1080 https://api.ipify.org`. If it fails there too, the problem is with the proxy; contact your provider. If it works there but not in PassKeel, [send us a support bundle](/docs/troubleshooting/support-bundle). Proxy addresses and passwords are never included in it.
