---
title: 'Move from Dolphin Anty to PassKeel'
nav: 'From Dolphin Anty'
slug: migrate/dolphin-anty
description: 'How to migrate from Dolphin Anty to PassKeel: export cookies in bulk, bring your profiles and proxies, and import them in PassKeel.'
keywords: 'migrate from dolphin anty dolphin anty alternative switch export cookies profiles proxies mass import template'
---

Dolphin Anty exports cookies in bulk, and your profiles can come across as a sheet (the Mass import template you may already have filled in) or, if you use Dolphin's API, as its profile list. Fingerprints don't move: each profile gets a fresh, consistent PassKeel identity (see [why](/docs/migrate#why-fingerprints-arent-copied)).

## 1. Export from Dolphin Anty

### Cookies

On the profile list, tick the profiles and choose **Export cookies**. The files are saved to your Downloads folder as JSON. See Dolphin's [profile management guide](https://dolphin-anty.com/blog/en/profile-management-in-dolphin-anty/).

### Profiles

Dolphin Anty doesn't offer a profile-list spreadsheet export. You have three ways:

- **The Mass import template you already used.** If you created profiles in Dolphin from its Excel template (**Profiles › + › Mass import › Download the template**), import that same file in PassKeel. Its columns (name, cookies, proxy type, proxy, user agent, notes) are matched by name.
- **Dolphin's API profile list** (for technical users, on plans that include the API): save the response of `GET https://dolphin-anty-api.com/browser_profiles` as a `.json` file. PassKeel 2.1.3 and later read its `name`, `tags`, `notes` and `proxy` (type, host, port, login, password).
- **A simple sheet** you make yourself with columns such as `Name`, `Group`, `Notes`, `Tags`, `Proxy`.

### Proxies

Copy your proxies into a text file, one per line, in any common form: `host:port`, `host:port:login:password`, `login:password@host:port`, with or without a type such as `socks5://`.

## 2. Import in PassKeel

1. On **Browser profiles**, choose **Import**, then **From a file**, and pick the sheet, JSON or proxy file.
2. Choose **Preview**. Check each column's **Imported as**; pick a field for any column that wasn't recognised.
3. Choose your **Groups** and **Proxies** options, and optionally **Add a tag to every profile** (for example `from-dolphin`).
4. Choose **Import**.
5. For cookies exported separately, import each profile's cookie file on that profile's **Cookies** tab (**Import…**), or import the cookie file from **Browser profiles › Import** to create a new profile with it. See [Cookies](/docs/profiles/cookies).

## What moves

| From Dolphin Anty | In PassKeel |
|---|---|
| Name, notes, tags | Name, notes, tags |
| Proxy (HTTP, HTTPS, SOCKS5) | Proxy, added to your library once |
| Cookies (JSON) | Cookies |
| User agent and other fingerprint settings | Not copied: generated fresh by PassKeel |
| SSH proxies | Not supported: the row shows an error; import it with another proxy option |
| Dolphin's change-IP links, proxy names, local storage, extensions | Not moved |

## 3. Check the result

Open a few profiles, check each proxy in the list (its country shows there) and that your sites still recognise you. Check your profiles' fingerprint on a fingerprint test site: the user agent should name Keel's Chromium version and the time zone should match the proxy. Then delete the export files: they hold cookies and proxy passwords in plain text.

[Download PassKeel](/download) · [Pricing](/pricing) · [All migration guides](/docs/migrate)
