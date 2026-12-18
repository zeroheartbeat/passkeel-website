---
title: 'Move from GoLogin to PassKeel'
nav: 'From GoLogin'
slug: migrate/gologin
description: 'How to migrate from GoLogin to PassKeel: export your GoLogin profiles, proxies and cookies, import them in PassKeel, and what moves with them.'
keywords: 'migrate from gologin gologin alternative switch from gologin export gologin profiles csv cookies proxies import'
---

GoLogin lets you export profiles as a CSV file and cookies per profile, and you can copy proxies as text. PassKeel 2.1.3 and later read all three. Fingerprints don't move: each profile gets a fresh, consistent PassKeel identity (see [why](/docs/migrate#why-fingerprints-arent-copied)).

## 1. Export from GoLogin

### Profiles (CSV)

On GoLogin's **All profiles** page, select the profiles, choose **Export profiles** and save the CSV file. GoLogin documents this in [Profile export and import](https://gologin.com/docs/profile-export-and-import).

GoLogin's CSV holds profile names, notes, proxy settings with their login and password, cookies and start URLs (and fingerprint settings, which PassKeel doesn't copy). GoLogin says folders and tags aren't in it, so put those back in PassKeel with **Groups** and **Add a tag to every profile**, or import one folder at a time.

**Using GoLogin's API?** Its profile list (`GET https://api.gologin.com/browser/v2`) saved as a `.json` file also imports, folders and tags included: PassKeel recognises it as GoLogin and maps `name`, `notes`, `folders`, `tags` and the `proxy` settings. The API returns 30 profiles per page; save each page as its own file.

### Cookies (per profile)

For a profile, open its **⋯** menu, choose **Cookies**, then **Export**. GoLogin exports one profile at a time; see [Cookies import and export](https://gologin.com/docs/browser-profiles/profile-features/browser-cookies/cookies-import-and-export). Importing a cookie file in PassKeel creates one profile with those cookies.

### Proxies

GoLogin doesn't document a proxy export (proxies do travel inside the profile CSV). To import proxies on their own, copy your proxy lines from where you keep them (or from your proxy provider) into a text file, one per line. PassKeel reads the forms GoLogin uses, including a name at the end:

```
203.0.113.1:8000:login:password
socks5://login:password@203.0.113.2:8000:Office
socks5://login:password@203.0.113.3:8000[https://change-ip.example]:Mobile
```

The change-IP link and the name are left out. One form needs editing first: `http://host:port:login:password:name` (with a name after the password), because a password can contain `:`; remove the `:name` part.

GoLogin's own built-in proxies can't be moved: their address and login stay with GoLogin. Rows that use one show an error in the preview; choose **Proxies from the library, in turn** or **No proxy**, then give those profiles a proxy of your own.

## 2. Import in PassKeel

1. On **Browser profiles**, choose **Import**, then **From a file**, and pick the CSV, JSON, cookie or proxy file.
2. Choose **Preview**. Check the columns: each shows what it's **Imported as**. If a GoLogin column wasn't recognised, pick its field in the list.
3. Choose your **Groups** and **Proxies** options, and optionally **Add a tag to every profile** (for example `from-gologin`).
4. Choose **Import**.

A proxy list creates one profile per proxy; you can rename them afterwards, or assign the proxies to imported profiles from the [proxy library](/docs/proxies/add#assign-proxies-to-profiles).

## What moves

| From GoLogin | In PassKeel |
|---|---|
| Profile name, notes | Name, notes |
| Folders (API list only; the first folder) | Group |
| Tags (API list only) | Tags |
| Proxy (HTTP, HTTPS, SOCKS5 with login and password) | Proxy, added to your library once |
| Cookies (JSON or Netscape) | Cookies |
| Start URL | Start pages |
| User agent, OS, WebGL, canvas, fonts, resolution, time zone, language, geolocation, WebRTC | Not copied: generated fresh by PassKeel |
| GoLogin's built-in proxies, bookmarks, extensions | Not moved; reinstall extensions in the profile |

## 3. Check the result

Open a few profiles, check that each proxy works (its country shows in the profile list) and that your sites still recognise you. Check your profiles' fingerprint on a fingerprint test site: the user agent should name Keel's Chromium version and the time zone should match the proxy. Then delete the export files: they hold proxy passwords and cookies in plain text.

Comparing plans? See [PassKeel vs GoLogin](/blog/passkeel-vs-gologin) and [Pricing](/pricing). [Download PassKeel](/download).
