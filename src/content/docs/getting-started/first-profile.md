---
title: 'Your first profile'
slug: getting-started/first-profile
description: 'Create a profile, open it, work in it and close it. What PassKeel sets up for you, and what to check when a profile doesn''t open.'
keywords: 'new profile create open close first profile window create and open device windows macos'
---

A **profile** is a separate browser with its own cookies, history, saved logins, extensions, proxy and device identity. What you do in one profile never shows up in another.

## Create a profile

1. In **Browser profiles**, choose **New browser profile** (or press <kbd>N</kbd>).
2. Fill in the dialog. Only the name is required:

| Field | What it does |
|---|---|
| **Name** | How the profile appears in the list and on its window. Use a scheme you can search, such as `Shop DE 01`. |
| **Device** | **Windows** or **macOS**: the operating system websites see. It defaults to this computer's system and **can't be changed later**. |
| **Proxy** | A proxy from your library, or **Paste a new proxy** to add one here. "Time zone, language and location follow the proxy." Without a proxy the profile uses your own connection. |
| **Group** (optional) | One group per profile, for sorting and filtering. |
| **Tags** (optional) | As many as you like, for example `amazon, vip`. |

3. Choose how to finish:
   - **Create and open** (or <kbd>Enter</kbd>) creates the profile and opens it.
   - **Create** (or <kbd>Ctrl</kbd>+<kbd>S</kbd>) creates it without opening.
   - **Create and edit settings** creates it and opens the editor.

<div class="pk-note pk-info">

A macOS profile on a Windows computer works, but some sites can still notice Windows fonts and graphics. For the most consistent result, create Windows profiles on Windows.

</div>

## What PassKeel sets up for you

You don't need to configure a fingerprint. For each new profile PassKeel generates one consistent set of settings that looks like one real computer:

- a browser identity (user agent and Client Hints) that matches the version of Keel it runs on,
- this computer's screen size and scale, so a maximised window fills your monitor,
- a graphics card of the same family as yours, CPU core count and memory size,
- fonts that the claimed Windows version ships,
- time zone, languages and location from the proxy's location, and WebRTC limited to the proxy.

Most people never change these. What each setting does: [Fingerprint settings](/docs/profiles/fingerprint).

If the profile's settings don't match its proxy (for example, a time zone from another country), the editor shows a **Location warning** with **Match the proxy**. See [Location matching](/docs/proxies/location).

## Open a profile

Choose **Open** on the profile's row, select it and press <kbd>O</kbd>, or use the row menu.

1. If the proxy wasn't checked in the last five minutes, PassKeel checks it first. If it doesn't work, the profile **doesn't open**, so your real IP address isn't exposed. See [Proxy troubleshooting](/docs/proxies/troubleshooting).
2. If the profile is synced and open on another of your computers, PassKeel asks that computer to close it first. See [Hand-over](/docs/sync/hand-over).
3. The browser window opens. Its title shows the profile's name in brackets, and its frame uses the group's colour, so you can tell windows apart.

The **Status** column shows **Opening…**, then **Open · 2 min** with the memory and CPU the profile uses.

## Work in the profile

The window is a normal Chromium browser window: sign in to sites, open tabs, install extensions from the Chrome Web Store, use DevTools. Everything stays inside this profile.

<div class="pk-note pk-tip">

To give many profiles the same extensions, add them to the **Extensions** library once and assign them in bulk, instead of installing them in each window. See [Extensions](/docs/profiles/extensions).

</div>

## Close the profile

Close the browser window, choose **Close** on the row, or press <kbd>O</kbd> again. PassKeel shuts the browser down cleanly, saves the profile and, if you're signed in, uploads its changes.

Next time you open it, it **continues where you left off**, with the same windows and tabs. To open fixed pages instead, see [Start pages](/docs/profiles/start-pages).

## If a profile doesn't open

The row shows a red **Didn't open** badge. Click it to see the reason and what to do:

- **The proxy isn't working**: **Edit proxy**, or **Open anyway** (the browser then stays offline if the proxy is down).
- **A fingerprint setting isn't valid**: **Fix it for me** rebuilds the settings and opens the profile. Cookies, proxy and start pages stay as they are.
- **The browser closed while starting**: **Try again**; **Show log** has the details.

All messages and fixes: [Troubleshooting](/docs/troubleshooting).

## Next

Get to know [the profile list](/docs/getting-started/profile-list).
