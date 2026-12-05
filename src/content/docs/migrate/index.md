---
title: 'Moving to PassKeel from another antidetect browser'
nav: 'Overview'
slug: migrate
description: 'Switch to PassKeel from AdsPower, GoLogin, Multilogin, Dolphin Anty or Octo Browser: what to export, how the import works, and what moves with your profiles.'
keywords: 'migrate move switch import adspower alternative gologin alternative multilogin dolphin anty octo browser export profiles cookies proxies transfer'
---

Moving from another multi-profile browser takes three steps: export from the old tool, import into PassKeel, then check a few profiles. Your profile names, groups, tags, notes, proxies and cookies come with you. Fingerprints don't: each imported profile gets a fresh, consistent PassKeel identity built for your computer.

Pick your current tool:

| Coming from | What you can bring |
|---|---|
| [AdsPower](/docs/migrate/adspower) | Profiles from its TXT or Excel export, with groups, notes, proxies and cookies |
| GoLogin | Its profile CSV (columns matched by name), cookies per profile, proxies |
| Multilogin | Cookies per profile (JSON or Netscape), proxies, profile names from a sheet |
| Dolphin Anty | Its Mass import sheet, cookies (JSON), proxies |
| Octo Browser | Its Bulk Create sheet, cookies (JSON), proxies |

Step-by-step guides for GoLogin, Multilogin, Dolphin Anty and Octo Browser are on their way; until then, the steps below and the [import reference](/docs/profiles/create#import-profiles) cover them.

## The import, in short

On the **Profiles** screen, choose **Import**. The **Import profiles** wizard opens with two sources:

- **From a file**: CSV, TSV, XLSX, AdsPower TXT, JSON, cookies (JSON or Netscape `cookies.txt`), or a proxy list. Up to 24 MB and 5,000 rows at a time.
- **From a Chrome or Chromium folder**: paste the path of a Chrome `User Data` folder or of one profile folder in it.

Choose **Preview**. Nothing changes yet: the preview shows the detected format, each column and what it is **Imported as**, and every row with its problems. If a column wasn't recognised, pick its field in the **Imported as** list and the preview updates. Then choose how to handle **Groups** and **Proxies**, optionally **Add a tag to every profile** (for example `from-adspower`), and choose **Import**.

The full reference is in [Create, clone, templates and import](/docs/profiles/create#import-profiles).

## What moves and what doesn't

| Moves to PassKeel | Stays behind |
|---|---|
| Profile names | The other tool's fingerprint settings (user agent, OS, screen, WebGL, canvas, fonts, time zone, language, CPU, memory) |
| Groups or folders | Site logins, passwords and 2FA secrets typed into the other tool |
| Tags and notes | The other tool's profile IDs and dates |
| Proxies (HTTP, HTTPS, SOCKS5), added to your proxy library once each | SOCKS4, SSH and Tor proxies (not supported) |
| Cookies (JSON or Netscape), so you stay signed in where the cookies allow it | Extensions: reinstall them in the profile, see [Extensions](/docs/profiles/extensions) |
| Start pages | Local storage, history and saved passwords inside the other tool's profiles |

### Why fingerprints aren't copied

A fingerprint only works when every part of it agrees: the browser version, the user agent, the graphics card, the screen and the location of the proxy. Values made for another tool's browser engine, on another computer, rarely agree with the browser PassKeel actually runs. A site that checks one against another sees the mismatch, and a mismatch is more suspicious than an ordinary device.

So each imported profile goes through the same generator as a new profile: one believable device, built on your computer's real graphics family and Keel's real browser version, with the time zone, language and location taken from the profile's own proxy. Read more in [Fingerprint settings](/docs/profiles/fingerprint) and [Browser fingerprints: why consistency beats randomness](/blog/fingerprint-consistency).

<div class="pk-note pk-info">

Sites may notice that an account now signs in from a different device, as they would if you bought a new laptop. Cookies help keep you signed in; for accounts that matter, sign in once by hand in the new profile and keep using it from the same proxy.

</div>

## Plan room

The whole import has to fit your plan. If it doesn't, the wizard says how many fit and offers to import the first ones only. Free holds 5 profiles, Solo 50, Pro 200; see [Pricing](/pricing). Every plan has every feature, import included.

## After the import

1. Open two or three imported profiles and check that the proxy works (the profile list shows the proxy's country) and that you're still signed in to your sites.
2. Check your profiles' fingerprint on a fingerprint test site of your choice: the user agent should name Keel's Chromium version, and the time zone should match the proxy.
3. Keep the old tool's export file until you've checked everything, then delete it: it contains proxy passwords and cookies in plain text.

New to PassKeel? Start with the [Quick start](/docs/getting-started), then [download PassKeel](/download).
