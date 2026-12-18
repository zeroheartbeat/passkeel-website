---
title: 'Move from Octo Browser to PassKeel'
nav: 'From Octo Browser'
slug: migrate/octo-browser
description: 'How to migrate from Octo Browser to PassKeel: bring your Bulk Create sheet, proxies and cookies, and import them in PassKeel.'
keywords: 'migrate from octo browser octo browser alternative switch export cookies bulk create template proxies import'
---

Octo Browser's profile export (`.octo` files) only opens in Octo Browser, but its **Bulk Create** sheet, its proxy formats and its cookie export all work with PassKeel. Fingerprints don't move: each profile gets a fresh, consistent PassKeel identity (see [why](/docs/migrate#why-fingerprints-arent-copied)).

## 1. Export from Octo Browser

### Profiles: the Bulk Create sheet

If you created profiles in Octo from a sheet (the **⋯** next to **Create Profile** › **Bulk Create**, template in the window's lower-left corner), import that same CSV, TXT or XLSX file in PassKeel. PassKeel recognises Octo's fields: **Profile Name**, **Description**, **Cookies**, **Proxy**, **User Agent**, **OS** and **Folder**. See Octo's [Profiles in bulk](https://docs.octobrowser.net/en/profiles/profiles-in-bulk/).

Don't have one? Octo has no profile-list spreadsheet export; fill in the same template with your profiles' names, folders and proxies, or make a simple sheet with columns `Name`, `Group`, `Notes`, `Proxy`.

<div class="pk-note pk-info">

Octo's `.octo` export files are packed for Octo Browser only. PassKeel 2.1.3 and later say so if you pick one, and suggest the files on this page instead.

</div>

### Cookies

In a running Octo profile, choose the **Export cookies** icon at the top right (or press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>K</kbd>). Octo saves the cookies as JSON, one profile at a time. See Octo's [Export cookies](https://docs.octobrowser.net/en/cookies/export-cookies/).

### Proxies

Copy your proxies into a text file, one per line. PassKeel reads every form Octo documents:

```
http://203.0.113.20:3128
socks5://login:password:203.0.113.21:1080
socks5://login:password@203.0.113.22:1080
http://203.0.113.23:3128:login:password
```

## 2. Import in PassKeel

1. On **Browser profiles**, choose **Import**, then **From a file**, and pick the sheet or proxy list.
2. Choose **Preview**. For an Octo sheet, the preview names it as Octo Browser. Check each column's **Imported as**.
3. Under **Groups**, choose **From the file (missing groups are created)** to turn Octo folders into groups. Choose your **Proxies** option, and optionally **Add a tag to every profile** (for example `from-octo`).
4. Choose **Import**.
5. For each profile's cookie file: import it on that profile's **Cookies** tab (**Import…**), or import it from **Browser profiles › Import** to create a new profile with it. See [Cookies](/docs/profiles/cookies).

## What moves

| From Octo Browser | In PassKeel |
|---|---|
| Profile Name | Name |
| Description | Notes |
| Folder | Group |
| Proxy (HTTP, HTTPS, SOCKS5) | Proxy, added to your library once |
| Cookies (JSON or Netscape) | Cookies |
| User Agent, OS | Not copied: generated fresh by PassKeel |
| SSH proxies | Not supported: the row shows an error; import it with another proxy option |
| `.octo` profile files, extensions | Not moved |

## 3. Check the result

Open a few profiles, check each proxy in the list (its country shows there) and that your sites still recognise you. Check your profiles' fingerprint on a fingerprint test site: the user agent should name Keel's Chromium version and the time zone should match the proxy. Then delete the export files: they hold cookies and proxy passwords in plain text.

[Download PassKeel](/download) · [Pricing](/pricing) · [All migration guides](/docs/migrate)
