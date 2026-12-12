---
title: 'Moving from GoLogin, Dolphin Anty or Octo Browser: what imports and what to check afterwards'
description: 'A practical plan for switching a team to PassKeel: what each tool can export, what the import brings across, what stays behind, and what to check before you retire the old tool.'
date: 2026-12-12
tags: ['migration', 'guides']
---

Switching the browser your team works in every day is not something anyone does for fun. You have hundreds of profiles, each tied to a client, a store or a test account, and every one of them has a proxy and a set of sign-ins that people rely on. If you're thinking about moving from GoLogin, Dolphin Anty or Octo Browser to PassKeel, this post is for whoever has to plan the move: an operations lead, an agency owner, or the one person on the team who "knows the browser stuff".

The short version: names, groups, tags, notes, proxies and cookies come with you. Fingerprints don't, on purpose. And the work you do after the import matters as much as the import itself.

## What moves, and what stays behind

Before exporting anything, it helps to know what PassKeel will actually read.

**Comes across:**

- Profile names, notes and tags
- Groups (from folders, where the export includes them)
- Proxies: HTTP, HTTPS and SOCKS5, with login and password. Each one is added to your proxy library once and reused, not duplicated.
- Cookies, in JSON or Netscape `cookies.txt` format, so you stay signed in where the cookies allow it
- Start pages

**Stays behind:**

- The other tool's fingerprint settings: user agent, OS, screen, WebGL, canvas, fonts, time zone, language, CPU and memory
- Passwords and 2FA secrets typed into the other tool
- Local storage, history and saved passwords inside the old profiles
- Extensions (you reinstall them in the profile)
- SOCKS4, SSH and Tor proxies, which PassKeel doesn't support

The fingerprint point surprises people, so it's worth explaining. A fingerprint only holds up when every part of it agrees: the browser version, the user agent, the graphics card, the screen and the proxy's location. Values generated for another tool's browser engine, often on another computer, rarely agree with the browser PassKeel actually runs. A site that compares one signal against another sees the mismatch, and a mismatch looks stranger than an ordinary device. So every imported profile gets a fresh, consistent identity from the same generator as a new profile, built on your computer's real graphics family, with the time zone and language taken from the profile's own proxy. There's more on this in [Browser fingerprints: why consistency beats randomness](/blog/fingerprint-consistency).

## Exporting from each tool

Each of the three tools exports differently. Here is what works today; the full step-by-step guides are under [Moving to PassKeel](/docs/migrate).

### GoLogin

On GoLogin's **All profiles** page, select profiles and choose **Export profiles** to get a CSV. It holds names, notes, proxy settings with their login and password, cookies and start URLs. GoLogin says folders and tags aren't in that CSV, so either import one folder at a time and pick the group in PassKeel, or use the tag option described below.

If someone on your team uses GoLogin's API, the profile list it returns, saved as a `.json` file, also imports, and that one does include folders and tags. It comes 30 profiles per page, so save each page as its own file.

One thing can't move: GoLogin's own built-in proxies. Their address and login stay with GoLogin. Rows that use one show an error before anything is imported; choose another proxy option and give those profiles a proxy of your own.

### Dolphin Anty

Dolphin Anty has no profile-list spreadsheet export, but there are three good routes:

- If you created profiles from Dolphin's **Mass import** template, import that same file. Its columns are matched by name.
- On plans that include Dolphin's API, its profile list saved as `.json` imports with names, tags, notes and proxies.
- Or make a simple sheet with columns such as `Name`, `Group`, `Notes`, `Tags` and `Proxy`.

For cookies, tick the profiles in Dolphin and choose **Export cookies**; you get JSON files in your Downloads folder.

### Octo Browser

Octo's own `.octo` profile files only open in Octo Browser. If you pick one, PassKeel tells you so. What does work is Octo's **Bulk Create** sheet: if you created profiles from it, import the same CSV, TXT or XLSX file, and PassKeel recognises its fields, including **Folder**. Cookies are exported one running profile at a time (Octo's **Export cookies** icon, or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>K</kbd>).

### Proxies on their own

For all three, you can also paste proxies into a text file, one per line, in the usual forms (`host:port`, `host:port:login:password`, `login:password@host:port`, with or without `socks5://` in front). A proxy list creates one profile per proxy, or you can assign the proxies to existing profiles from the proxy library afterwards.

## Running the import

On the **Profiles** screen, choose **Import**. The **Import profiles** wizard reads CSV, TSV, XLSX, AdsPower TXT, JSON, cookie files and proxy lists, up to 24 MB and 5,000 rows at a time.

Choose **Preview** first. Nothing changes yet. The wizard shows the detected format, each column and what it is **Imported as**, and every row with a problem. If a column wasn't recognised, pick its field in the list and the view updates.

Then make three choices:

- **Groups**: From the file (missing groups are created), All in one group, or No group.
- **Proxies**: From the file (added to the proxy library), Proxies from the library, in turn, or No proxy.
- **Add a tag to every profile**: for example `from-gologin` or `import-2026-12`. This is the simplest way to find the batch again, and to check it profile by profile later.

The import has to fit your plan. If it doesn't, the wizard says how many fit and offers to import the first ones only. Free holds 5 profiles, Solo 50, Pro 200 and Team 1,000; every plan has every feature, import included. See [Pricing](/pricing).

## A sensible order for a team

For a business, the safest move is gradual, not a weekend big bang. For example:

1. **Pilot one group.** Import ten or twenty profiles from one client or one store, with a tag. Let the people who use them work in PassKeel for a few days.
2. **Sign in once by hand where it matters.** Sites may notice that an account now signs in from a different device, just as they would if you bought a new laptop. Cookies help, but for accounts that matter, sign in once in the new profile and keep using it from the same proxy.
3. **Move the rest group by group**, each with its own tag.
4. **Set up access.** Once profiles are synced, share them with teammates, or share a whole group so new profiles in it are included automatically. Choose what each person may do: open, edit settings, see the proxy password, export data and automate. See [Sharing, permissions and transfers](/docs/teams/sharing).

If several people imported profiles into their own workspaces during the pilot, **Move to another workspace** moves them into the team.

## What to check afterwards

Don't retire the old tool until these checks pass:

- **Proxies work.** Open a few profiles. The profile list shows each proxy's country; check it's the one you expect.
- **Sign-ins held.** Visit the sites that matter and confirm you're still recognised, or sign in by hand.
- **The fingerprint is consistent.** Open the [fingerprint check](/fingerprint-check) inside an imported profile. The user agent should name Keel's Chromium version, and the time zone and language should match the proxy.
- **Extensions are back.** Reinstall the ones each profile needs.
- **The export files are gone.** Exports from any of these tools hold cookies and proxy passwords in plain text. Once everything is checked, delete them, including copies in Downloads and chat threads.

## What PassKeel won't do

It's worth being clear. PassKeel doesn't copy another tool's fingerprints, and it can't move proxies that belong to another vendor's service. It isn't a VPN, and a fingerprint alone doesn't make anyone anonymous. It also doesn't change the rules of the sites you use: if a marketplace or ad network limits how many accounts one business may run, follow its rules. PassKeel keeps legitimate accounts separate and organised; it isn't a way around a platform's terms.

## Getting started

[Download PassKeel](/download) from the Microsoft Store, and start with the guide for your current tool: [GoLogin](/docs/migrate/gologin), [Dolphin Anty](/docs/migrate/dolphin-anty) or [Octo Browser](/docs/migrate/octo-browser). If you're still comparing, [PassKeel vs GoLogin](/blog/passkeel-vs-gologin) sets the two side by side.
