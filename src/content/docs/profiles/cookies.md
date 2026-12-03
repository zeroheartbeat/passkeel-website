---
title: 'Cookies'
slug: profiles/cookies
description: 'Export and import a profile''s cookies in JSON (Cookie-Editor, EditThisCookie) or Netscape cookies.txt format, and manage location permissions.'
keywords: 'cookies import export json netscape cookies.txt cookie-editor editthiscookie merge replace location permission geolocation'
---

Each profile keeps its own cookies. The **Cookies** tab in the profile editor exports and imports them, whether the profile is open or closed.

## Formats

| Format | Used by |
|---|---|
| **JSON** ("Cookie-Editor or EditThisCookie") | The Cookie-Editor and EditThisCookie extensions, and most multi-profile apps |
| **Netscape cookies.txt** | `curl`, `wget`, `yt-dlp` and many scripts |

When importing, **Detect** recognises the format by itself.

## Export cookies

1. Open the profile's editor and choose the **Cookies** tab.
2. Under **Export**, pick the format.
3. Choose **Save file** (`cookies-<profile name>.json` or `.txt`) or **Copy**.

<div class="pk-note pk-warning">

Exported cookies are as good as being signed in: anyone with the file can use the sessions in it. Keep exports private and delete them when done.

</div>

## Import cookies

1. Choose **Import…** on the **Cookies** tab.
2. **Choose a file…** (.json or .txt), or paste the cookies into **Or paste cookies here**.
3. Choose what happens to the profile's **Existing cookies**:
   - **Keep (merge)**: imported cookies are added, replacing ones with the same name, domain and path.
   - **Delete first (replace)**: all the profile's cookies are deleted, then these are imported. PassKeel asks you to confirm.
4. Keep **Skip cookies the browser would reject** ticked to leave out invalid cookies.
5. Choose **Import**. The result reads, for example, "214 cookies imported, 3 expired skipped".

## Good to know

- Cookies of a **closed** synced profile are changed in its local copy; if the profile is still syncing, PassKeel waits for that to finish (up to two minutes) first.
- A profile [locked with your PIN](/docs/profiles/protection) has encrypted cookies; open it to work with them.
- To import cookies for **many profiles at once**, use the [import wizard](/docs/profiles/create#import-profiles): a spreadsheet with a cookies column, or one cookies file per profile.
- From scripts: `GET` and `POST /v1/profiles/{id}/cookies` (JSON or Netscape). See the [endpoint reference](/docs/reference/api#profiles).
- In a team, exporting cookies of a shared profile needs the **Export data and automate** permission.

## Location permission

The **Location permission** section on the same tab lists sites allowed to read the location the profile claims without asking: "Sites allowed to read the location the profile claims, without asking."

- Add a site by its origin (for example `https://example.com`) and choose **Allow** or **Block**; **Remove** deletes the entry.
- These are changed while the profile is closed. With the profile open you'll see "Close the profile to change site permissions."

What location the profile claims is described in [Fingerprint settings](/docs/profiles/fingerprint#geolocation).
