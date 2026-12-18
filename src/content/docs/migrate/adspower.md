---
title: 'Move from AdsPower to PassKeel'
nav: 'From AdsPower'
slug: migrate/adspower
description: 'How to migrate from AdsPower to PassKeel: export your profiles from AdsPower as a TXT or Excel file, import them in PassKeel with their groups, notes, proxies and cookies, and check the result.'
keywords: 'migrate from adspower adspower alternative switch from adspower export adspower profiles import adspower txt excel cookies proxies'
---

PassKeel reads AdsPower's own bulk file format, so moving is a matter of one export and one import. Your profile names, notes, proxies, cookies and start pages come across. Fingerprints don't: every profile gets a fresh, consistent PassKeel identity (see [why](/docs/migrate#why-fingerprints-arent-copied)).

## 1. Export from AdsPower

1. In AdsPower, open the profile list and tick the profiles you want to move.
2. In the toolbar, choose **Export**, then **Export selected**. AdsPower exports up to 200 selected profiles at a time; to export a filtered list instead, AdsPower offers its latest 2,000 profiles from the same menu.
3. Pick the format. Choose **Text (TXT)** when your profiles carry many cookies: AdsPower itself recommends it when cookies are too long for an Excel cell. Excel works too.

AdsPower describes this in its help center: [Update profiles in bulk](https://help.adspower.com/docs/Update-Profile-in-bulk).

Have many more profiles? Export them in batches of 200 (for example one group at a time) and import each file. You can also import the TXT or Excel files you once used for AdsPower's **Bulk Create**: PassKeel reads the same format.

## 2. Import in PassKeel

1. Open PassKeel, go to **Browser profiles** and choose **Import**.
2. In **Import profiles**, choose **From a file** and pick the exported file.
3. Choose **Preview**. PassKeel names the format (for example "AdsPower TXT") and lists every column with what it's **Imported as**.
4. Under **Groups**, choose **From the file (missing groups are created)** to keep the grouping, or put everything in one group.
5. Under **Proxies**, keep **From the file (added to the proxy library)**. Each proxy is added once and shared by the profiles that used it.
6. Optionally fill in **Add a tag to every profile**, for example `from-adspower`, to find this batch later.
7. Choose **Import**. Progress shows while it runs; the result lists anything that failed and why.

## What moves

| AdsPower field | In PassKeel |
|---|---|
| `name` | Profile name |
| `remark` | Notes |
| Group | Group (created if missing) |
| `proxytype`, `proxy` (`host:port:user:pass` and the other common forms) | Proxy, added to your proxy library. `noproxy` means no proxy. |
| `cookie` (JSON, Netscape, or AdsPower's `name=value; ...` for the profile's platform) | Cookies, so you stay signed in where the cookies allow it |
| `tab` | Start pages |
| `platform` (for example `facebook.com`) | Used as the domain of `name=value` cookies, and as the start page when `tab` is empty, as AdsPower does |

## What stays behind, and why

- **Fingerprint settings** (`ua`, resolution, and the rest): PassKeel builds each profile's fingerprint for your computer and Keel's real browser version, with time zone and language from the profile's own proxy. AdsPower's values were made for its engine and its version; copied over, they would disagree with what the browser actually is.
- **Site accounts** (`username`, `password`, `fakey`): PassKeel doesn't store site passwords or 2FA secrets. Sign in once in the new profile, or use your password manager.
- **AdsPower's own IDs and proxy extras**: `acc_id`, `id`, the change-IP URL (`proxyurl`), the IP checker and location codes are left out.
- **Proxy types PassKeel doesn't run**: SOCKS4, SSH and Tor rows show as errors in the preview. Choose **Proxies from the library, in turn** or **No proxy** to import them anyway, then set a proxy later.

If a column wasn't recognised (AdsPower's Excel export can name columns differently from its TXT keys), pick the right field in the **Imported as** list; the preview updates straight away.

## 3. Check the result

- Open a few profiles. The profile list shows each proxy's country; a red mark means the proxy failed its check.
- Visit your usual sites: with the cookies imported, most sessions continue. Where a site asks you to sign in again, do it once and keep using the profile from the same proxy.
- Check your profiles' fingerprint on a fingerprint test site: the user agent should name Keel's Chromium version, and the time zone should match the proxy's location.
- When everything looks right, delete the export file. It holds proxy passwords and cookies in plain text.

## Plans

Free holds 5 profiles, Solo 50 and Pro 200, and import is on every plan. If the file has more rows than your plan has room for, the wizard says so and offers to import the first ones only. See [Pricing](/pricing) or compare in [PassKeel vs AdsPower](/blog/passkeel-vs-adspower).

[Download PassKeel](/download) · [All migration guides](/docs/migrate)
