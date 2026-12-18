---
title: 'Create, clone, templates and import'
nav: 'Create and import'
slug: profiles/create
description: 'All the ways to create profiles: one at a time, by cloning, many at once from a template, or by importing from a spreadsheet, another app or a Chrome folder.'
keywords: 'create profile clone duplicate template bulk create import csv excel xlsx adspower octo dolphin gologin multilogin morelogin chrome folder migrate export'
---

## One profile

**New browser profile** (or <kbd>N</kbd>) creates one profile. Only the name is required; everything else can be set later. See [Your first profile](/docs/getting-started/first-profile).

The first time a new profile opens, it shows the [PassKeel fingerprint check](/fingerprint-check) (unless you gave it start pages), so you can see what websites see before you sign in anywhere. See [The first open of a new profile](/docs/profiles/start-pages#the-first-open-of-a-new-profile).

## Clone a profile

Select one profile and choose **Clone** from its row menu or the bulk **⋯** menu, or **Duplicate** from the editor's **⋯** menu. The copy is named "*name* (copy)".

| Copied | Not copied |
|---|---|
| Settings you changed by hand, notes, tags, group, proxy, start pages, warnings you chose to keep, and the profile's own extensions | Cookies, history, saved logins and other browsing data |

The clone is a **new device**: it gets its own fingerprint seed and its own storage key, so sites see it as a different computer, not a copy of the first.

## Templates

A template is a saved profile setup you can stamp out many times.

### Save a template

Select a profile and choose **Save as template** from its row menu or the bulk **⋯** menu. Give it a **Template name** and choose **Save template**.

A template keeps the profile's group, tags, notes, proxy, start pages and the settings you changed by hand. The dialog lists them under "Settings kept". Each profile made from a template still gets **its own fingerprint**, so the profiles don't share a device identity.

Templates can also carry [extensions and browser policies](/docs/profiles/extensions) (**Extensions and policies…** in the template list); new profiles get copies of them.

### Create profiles from a template

1. Choose **New browser profile ▾ > From template…** (or **⋯ > Templates…**).
2. Pick the template.
3. Set **How many** (1 to 1,000; 10 by default), what **Names start with** (profiles are numbered: "Shop 1", "Shop 2"…), and a **Group**.
4. Choose **Create *n* profiles**.

Profiles count against your plan's profile limit as usual. Deleting a template doesn't affect the profiles made from it. Templates are kept per computer; they don't sync.

<div class="pk-note pk-tip">

If the template has a proxy, every profile made from it shares that proxy. To give each profile its own, select the new profiles afterwards and use **Proxy > One each from a list** (see [Assign proxies](/docs/proxies/add#assign-proxies-to-profiles)).

</div>

## Import profiles

**Import** on the Browser profiles screen opens the **Import profiles** wizard. It reads what other tools export and creates one PassKeel profile per row.

### Sources

**From a file**: CSV, TSV, XLSX, AdsPower TXT, JSON, cookies (JSON or Netscape `cookies.txt`), or a proxy list. Up to 24 MB and 5,000 rows per import. Password-protected Excel files can't be read.

**From a Chrome or Chromium folder**: paste the path of Chrome's `User Data` folder or of one profile folder inside it. **Close Chrome first.** Options: **Copy bookmarks** (on) and **Also copy browsing history** (off). Cookies are copied too, except Google Chrome's newest app-bound cookies, which no other program can read; export those with a cookie extension as JSON and import that file instead.

### Other apps

| App | How it's read |
|---|---|
| AdsPower | Its TXT bulk format, and spreadsheets that use its column names |
| Octo Browser | Spreadsheet export: profile name, description, cookies, proxy, folder |
| Dolphin Anty, MoreLogin, GoLogin | Their CSV or Excel exports, through the column mapping |
| Multilogin | Cookies (JSON or Netscape) per profile; its own `.zip` archive isn't supported |

Step by step for each app: [Moving to PassKeel](/docs/migrate).

### What's imported

| Imported | Never imported |
|---|---|
| Name, group, notes, tags, proxy (one string, or separate type, host, port, user and password columns), cookies, start pages | Fingerprint columns from the other tool (user agent, OS, screen, time zone, language, WebGL, canvas, CPU, memory, location), site account names, passwords and 2FA secrets, the other tool's IDs and dates |

<div class="pk-note pk-info">

Fingerprints aren't copied from the other tool. Each imported profile gets PassKeel settings generated for this computer, consistent with its proxy. Copying another tool's values would often produce combinations that don't match the browser PassKeel actually runs, which is exactly what sites notice.

</div>

Column names are matched loosely, in English and Chinese (for example `proxy`, `代理`, `proxy_host`, `proxy_port`). Columns PassKeel doesn't use are listed as "Not imported" in the preview.

### Choices in the wizard

- **Groups**: From the file (missing groups are created), All in one group, or No group.
- **Proxies**: From the file (added to the proxy library), Proxies from the library, in turn, or No proxy. A proxy that's already in your library is reused, and its stored password isn't replaced.
- **Add a tag to every profile**, useful to find this batch later (for example `import-2026-12`).

A row whose proxy can't be used (SOCKS4, SSH or Tor, a bad port) is an error and isn't imported, unless you choose a proxy option that doesn't use the file's proxies. "Change IP" URLs in AdsPower files are ignored.

### Preview, plan room and running

The preview shows the detected format, the columns, and rows with problems, for example "no name: one is made up". Nothing changes until you start the import.

If your plan doesn't have room for every row, the wizard says so ("Your plan has room for 2 of these 40 profiles…") and offers **Import the first 2 only**. One import runs at a time; progress and the result ("38 imported, 2 failed") appear when it finishes.

## Export

- **The profile list**: **⋯ > Export the list as CSV**: names, groups, tags, proxies, status, device, notes and dates. No cookies or passwords.
- **Cookies** of one profile: the profile's **Cookies** tab. See [Cookies](/docs/profiles/cookies).
- Proxies: **Proxies > Export as CSV** (passwords aren't included).

<div class="pk-note pk-planned">

An encrypted export of a whole profile (all its browser data in one file) is planned. Today, use [cloud sync](/docs/sync/how-it-works) or a [transfer](/docs/teams/sharing#transfer-a-profile) to move a profile with its data.

</div>

## From your own scripts

Everything on this page is also in the [local API](/docs/local-api): `POST /v1/profiles`, `POST /v1/profiles/{id}/clone`, `POST /v1/templates/{id}/profiles` and `POST /v1/import`. See the [endpoint reference](/docs/reference/api).
