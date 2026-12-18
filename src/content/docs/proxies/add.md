---
title: 'Add and manage proxies'
nav: 'Add and manage'
slug: proxies/add
description: 'Add proxies one at a time or as a pasted list, every format PassKeel accepts, naming, editing, checking, deleting and assigning proxies to profiles.'
keywords: 'proxy add paste list import format host port user pass socks5 http https ipv6 name edit delete export csv assign bulk round robin library'
---

PassKeel keeps your proxies in one library on the **Proxies** screen (<kbd>Ctrl</kbd>+<kbd>2</kbd>). A profile uses one proxy; several profiles can share one. PassKeel doesn't sell proxies: bring them from any provider.

## Supported types

| Type | Notes |
|---|---|
| **HTTP** | Plain HTTP proxy (CONNECT for HTTPS sites). User name and password by Basic authentication. |
| **HTTPS** | An HTTP proxy reached over TLS: the connection to the proxy itself is encrypted. |
| **SOCKS5** | With or without user name and password. `socks5h://` is accepted and treated the same way. |

**Not supported:** SOCKS4 and SOCKS4a (they resolve site names on your computer, which would leak your DNS lookups), SSH tunnels and Tor as a proxy type.

## Add one proxy

1. Choose **Add proxy > One proxy…**.
2. Paste the proxy into **Paste a proxy (optional)**, for example `user:pass@203.0.113.7:1080`. The fields below fill in. Or fill in **Type**, **Address** (IP address or host name), **Port**, **User name** and **Password** yourself.
3. Give it a **Name (optional)**, for example `London` or `Client A – DE 1`. The name is shown before the address everywhere (up to 64 characters).
4. Keep **Check it after adding** ticked and choose **Add proxy**.

## Paste a list

1. Choose **Add proxy > Paste a list…**.
2. Paste one proxy per line, in any of the formats below. Lines starting with `#` are skipped.
3. Set **Type for lines without one** (HTTP by default). A line's own prefix, such as `socks5://`, always wins.
4. Check the preview ("40 proxy lines found…"), then choose **Add 40 proxies**.

The result reads, for example, "38 imported, 2 duplicates, 0 errors", with the reason for each line that wasn't added. A proxy that's already in the library (same type, address, port and user name) is a duplicate and isn't added twice. One paste can hold up to 4 MB of text.

Pasted proxies have no names; rename the ones you care about afterwards.

<div class="pk-note pk-info">

The preview recognises the most common formats. A few less common but valid lines (passwords containing `:`, IPv6 addresses, `host:port@user:pass`) may show as "Not recognised" in the preview; PassKeel checks them again when importing and adds them if they're valid.

</div>

## Accepted formats

| Format | Example |
|---|---|
| `host:port` | `203.0.113.7:8080` |
| `host:port:user:password` | `203.0.113.7:8080:alice:s3cret` |
| `user:password@host:port` | `alice:s3cret@203.0.113.7:8080` |
| `host:port@user:password` | `203.0.113.7:8080@alice:s3cret` |
| `user:password:host:port` | `alice:s3cret:203.0.113.7:8080` (when it can't be read another way) |
| URL form | `socks5://alice:s3cret@203.0.113.7:1080`, `https://alice:s3cret@proxy.example.com:443` |
| Type prefix without slashes | `socks5:203.0.113.7:1080:alice:s3cret` |
| Provider session user names | `gate.provider.example:7000:user-country-de-session-abc:pw` |
| IPv6, in brackets | `[2001:db8::1]:8080`, `socks5://alice:pw@[2001:db8::1]:1080` |

Rules:

- The port is 1 to 65535. User name and password go together (both or neither), each up to 255 bytes.
- A password may contain `:` (and `@` in the `user:password@host:port` form).
- In the URL form, `%`-encoded characters in the user name and password are decoded (`u%40x` is `u@x`).
- An HTTP or HTTPS user name can't contain `:`; a SOCKS5 one can.

<div class="pk-note pk-tip">

Prefer an **IP address** over a host name for the proxy's address. With a host name, your computer makes one DNS lookup for the proxy's own name when the profile starts. Site names are always resolved through the proxy either way.

</div>

## Other places to add proxies

- **New browser profile** and the editor's **Proxy** field: **Paste a new proxy**. It's added to the library and checked; if it's already there, it's simply selected.
- **Bulk proxy** on selected profiles: **A pasted list** adds the new proxies to the library too.
- The [import wizard](/docs/profiles/create#import-profiles): proxies from the file are added to the library.

## The proxy list

Columns: **Location**, **Name and address**, **Status** (Working, Not working, Not checked, Checking…), **IP address** (the exit IP sites see), **Network** (the provider), **Profiles** (how many use it) and **Checked**. A lock icon means the proxy has a password.

Row actions: **Edit…**, **Check**, **Copy address**, and delete. **Check all** checks the whole library; see [Check a proxy](/docs/proxies/location#check-a-proxy).

## Edit a proxy

Choose **Edit…** (or click the row). Every field can be changed. The password shows as kept: leave it empty to keep it. Removing the user name removes the password too.

When you change the address or the password, PassKeel checks the proxy again in the background. If the location changed, profiles using it get the new time zone, languages and locale (values you set by hand stay).

Profiles that are open keep the old proxy until you close and open them again; the dialog tells you how many.

## Delete a proxy

Select it and delete it ("Delete this proxy?"). A proxy that profiles still use can't be deleted: "Profiles still use this proxy. Choose another proxy for them first." When you delete several, proxies still in use are kept.

## Export

**Export as CSV** saves the library to your Downloads folder with name, address, type, user name, location, last result, number of profiles and check time. Passwords aren't included.

## Assign proxies to profiles

**One profile:** the editor's **General** or **Proxy** tab, field **Proxy**. Choose **No proxy (uses your own internet)** to remove it. The field shows when the proxy is "Shared with *n* other profiles".

**Many profiles:** select them, choose **Proxy** in the bulk bar, then under **How to assign**:

| Option | What happens |
|---|---|
| **One for all** | Every selected profile uses the same proxy. |
| **One each from a list** | Profiles take proxies in turn from **My proxies** (the ones you pick, in order) or **A pasted list**. With fewer proxies than profiles, proxies are reused in turn. |
| **Remove proxy** | The profiles use this computer's own internet connection. |

Changing a profile's proxy updates its time zone, languages, locale and location to the new proxy's location, except values you set by hand. Open profiles get the new proxy at their next open.

## Where proxy passwords are kept

Proxy passwords are encrypted with Windows data protection, tied to your Windows account, and given to the browser directly, never on a command line. They sync with the profiles that use them, encrypted like the rest of the profile. In a team, a teammate sees a shared profile's proxy password only with the **See proxy password** permission.

## Not available yet

<div class="pk-note pk-planned">

**Rotation ("change IP") URLs** per proxy, callable from the app and the API. Until then, use your provider's sticky-session user names (for example `user-session-abc`) or its own dashboard to rotate.

</div>
