---
title: 'Move from Multilogin to PassKeel'
nav: 'From Multilogin'
slug: migrate/multilogin
description: 'How to migrate from Multilogin X (and Multilogin 6) to PassKeel: export each profile''s cookies, bring your proxies, and import them in PassKeel.'
keywords: 'migrate from multilogin multilogin alternative multilogin x multilogin 6 export cookies profiles proxies import switch'
---

Multilogin's own profile export is an encrypted `.zip` archive that only Multilogin can open, and Multilogin has no profile-list spreadsheet export. What you can bring to PassKeel is each profile's **cookies** and your **proxies**; profile names come from the cookie file names or a simple sheet. Fingerprints don't move: each profile gets a fresh, consistent PassKeel identity (see [why](/docs/migrate#why-fingerprints-arent-copied)).

## 1. Export from Multilogin

### Cookies (Multilogin X)

1. In Multilogin, open **Profiles › Browser** and stop the profiles you want to move.
2. Select them, right-click, choose **Cookies**, then **Export cookies**, and confirm with **Export**.

Multilogin saves one JSON file per profile. See Multilogin's [Cookie export](https://multilogin.com/help/cookies/cookie-export).

**Multilogin 6** or any version without that menu: open each profile and export its cookies with a cookie extension that saves JSON or Netscape `cookies.txt` (for example EditThisCookie).

### Proxies

Multilogin doesn't document a proxy export. Copy each profile's proxy into a text file, one per line, for example `203.0.113.7:8000:user:pass` or `socks5://user:pass@203.0.113.7:1080`.

### Profile names (optional)

To recreate many profiles with names, groups, notes and proxies in one go, list them in a spreadsheet with columns such as `Name`, `Group`, `Notes`, `Tags` and `Proxy`, save it as CSV or XLSX, and import that. PassKeel recognises those column names.

<div class="pk-note pk-info">

Don't import Multilogin's `.zip` profile export: it's encrypted for Multilogin. PassKeel 2.1.3 and later say so and suggest the files above instead.

</div>

## 2. Import in PassKeel

1. On **Browser profiles**, choose **Import**, then **From a file**.
2. Pick one cookie file: it becomes one profile, named after the file, with those cookies. Repeat for each profile. Or pick your sheet or proxy list to create many profiles at once.
3. Choose **Preview**, check what's found, then choose **Import**.
4. Give each profile its proxy: open it in the editor, or select several in the list and use **Proxy** to assign one each from the [proxy library](/docs/proxies/add#assign-proxies-to-profiles).

To add cookies to a profile that already exists, use the profile's cookie import instead; see [Cookies](/docs/profiles/cookies).

## What moves

| From Multilogin | In PassKeel |
|---|---|
| Cookies (JSON or Netscape) | Cookies, one profile per file |
| Proxies you copy (HTTP, HTTPS, SOCKS5) | Proxies in your library |
| Names, groups, notes and tags you list in a sheet | Profile name, group, notes, tags |
| Fingerprint settings | Not copied: generated fresh by PassKeel |
| The `.zip` profile archive, local storage, extensions | Not moved |

## 3. Check the result

Open a few profiles and visit your usual sites: with the cookies imported, most sessions continue. Check each profile's proxy in the list (its country shows there), and check your profiles' fingerprint on a fingerprint test site: the user agent should name Keel's Chromium version and the time zone should match the proxy. Then delete the exported files; they hold cookies in plain text.

[Download PassKeel](/download) · [Pricing](/pricing) · [All migration guides](/docs/migrate)
