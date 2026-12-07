---
title: 'Keel Browser'
slug: keel-browser
description: 'Keel is our Chromium-based browser: install it on its own, what it changes from Chromium, Memory Saver, and how Keel Engine runs every PassKeel profile.'
keywords: 'keel browser chromium 160 install microsoft store winget 9NKLMVT3PPZK update uninstall memory saver sleeping tabs widevine engine keel engine managed mode'
---

Keel is our own browser, built from Chromium 160. It comes in two builds from the same code:

- **Keel Browser**, a browser you can install and use on its own, free.
- **Keel Engine**, the build PassKeel launches for every profile. You don't install it separately: it comes with PassKeel.

![The Keel new tab page with its tab strip, toolbar, a search box and a Customize Keel button.](../../assets/shots/keel/keel-new-tab.webp)

## Install Keel Browser

Keel Browser is in the Microsoft Store (Windows 10 version 2004 or later, or Windows 11, 64-bit). Choose the **Download from the Microsoft Store** badge on the [download page](/download#keel), then **Get** (or **Install**) in the Store, or search the Store app for **Keel Browser**. From a terminal (PowerShell or Command Prompt), use winget:

```powershell
winget install --id 9NKLMVT3PPZK --source msstore
```

It installs for your Windows user without administrator rights and adds Keel to the Start menu. Microsoft signs it, so Windows installs it without warnings.

Keel doesn't make itself the default browser and adds no services or scheduled tasks. To make it your default, choose it in Windows **Settings > Apps > Default apps**.

### Updates

The Microsoft Store updates Keel automatically. To update right away, open the Store, go to **Library** (or **Downloads**) and choose **Get updates**, or run `winget upgrade --id 9NKLMVT3PPZK`.

### Uninstall

Use **Settings > Apps > Installed apps > Keel Browser > Uninstall**, or `winget uninstall --id 9NKLMVT3PPZK`. As with other Store apps, uninstalling also removes Keel's browsing data from this computer (bookmarks, history, saved passwords, settings). To keep your bookmarks, export them first: **Bookmarks > Bookmark manager > Export bookmarks**.

### Moving from the setup version

Before Keel Browser was in the Microsoft Store, it came as a setup program. That version doesn't update itself to the Store version. To move over:

1. Close every Keel window.
2. Uninstall the setup version in **Settings > Apps > Installed apps > Keel**. This keeps your browsing data in `%LOCALAPPDATA%\Keel\User Data`.
3. Install Keel Browser from the Microsoft Store (see above). It opens with the browsing data the setup version left behind.

Don't keep both installed: the two don't share changes you make after the move.

## What Keel changes

It's Chromium underneath, so sites work as they do in Chrome, and extensions from the Chrome Web Store, DevTools, the PDF viewer, printing, spellcheck and Safe Browsing are all there. What changes is what runs by default:

- **Removed from the build:** Gemini resources and the on-device AI model service, VR and AR, the Chrome Remote Desktop host, Cast, Live Caption, Lens, background mode and Family Link.
- **Switched off:** Gemini in Chrome, Privacy Sandbox Topics and attribution reporting, Optimization Guide hints and model downloads, Journeys and shopping features.
- **Google sign-in** is off by default, and there are no usage statistics or crash reports unless you turn them on.
- **Media:** H.264, AAC and MP3 playback are included. Widevine (for protected video) downloads by itself a few minutes after the first start; hardware-level protection isn't available.

Features that need Google's API keys (Google sign-in and sync, Translate, server speech recognition, network location) don't work in Keel.

## Memory Saver

Memory Saver is **on from the first start**, set to **Maximum**: tabs you haven't used for a while (about two hours) are discarded to free their memory, and reload when you click them.

- Sleeping tabs are easy to spot: a dimmed title and a grey, faded icon.
- Feed sites (YouTube, Reddit, X, Facebook, Instagram, LinkedIn, TikTok) wait longer before they sleep.
- When a tab wakes, Keel restores where you had scrolled to on most sites.
- Change it in **Settings > Performance**, or turn it off.

![The Keel tab strip with two dimmed sleeping tabs next to active ones.](../../assets/shots/keel/keel-sleeping-tabs.webp)

![Keel Performance settings with Memory Saver on and set to Maximum.](../../assets/shots/keel/keel-settings-performance.webp)

## Multiple monitors

With monitors in extended mode, Chromium could open menus, bubbles and pop-ups on the wrong monitor when the display scale was forced. Keel fixes this in the display code, so menus, bubbles, pop-ups and window positions all land on the right screen.

## The engine inside PassKeel

Every PassKeel profile runs in **Keel Engine**. It presents as plain Chromium, so a profile can consistently claim Chrome or Edge, and adds a managed mode made for profile managers:

- A profile's settings reach the browser, network, GPU and page processes **before the first page loads**, in every frame, pop-up and worker. No extension, injected script or DevTools overrides. See [Fingerprint settings](/docs/profiles/fingerprint).
- Proxy passwords and the profile's storage key reach the engine over a private pipe, never in a file or on the command line.
- The engine refuses remote-debugging ports; your tools connect through PassKeel's token-protected bridge (see [Connect Puppeteer, Playwright or Selenium](/docs/automation/connect)).
- With a proxy set, nothing falls back to a direct connection, host names resolve through the proxy, and UDP that can't be proxied is blocked.
- Settings that contradict each other are refused with a clear error, instead of producing a half-real identity.
- The [window synchronizer](/docs/automation/synchronizer) uses the engine's own input capture and replay.
- A profile keeps the graphics card it claims when it opens on a computer with different hardware. Drawing still uses this computer's GPU, and fonts, emoji and form controls stay the computer's own.

Keel Engine keeps Chrome's normal feature set (it doesn't remove Google features, since a profile claiming Chrome must behave like Chrome). Its Memory Saver is set to **Balanced** (about four hours).

PassKeel installs and updates the engine itself; installing Keel Browser isn't needed and doesn't affect it.

## Platforms

Windows 10 and 11 (64-bit) only for now. macOS and Linux are planned.

<div class="pk-note pk-planned">

Automatic updates for the standalone browser, and macOS and Linux builds.

</div>

See the [Keel Browser product page](/products/keel-browser) and the [release notes](/release-notes#keel).
