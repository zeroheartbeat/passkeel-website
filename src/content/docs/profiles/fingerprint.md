---
title: 'Fingerprint settings'
slug: profiles/fingerprint
description: 'What each fingerprint setting does, the consistency rules PassKeel enforces, when to change a setting, and how New fingerprint, Fix it for me and the JSON editor work.'
keywords: 'fingerprint user agent client hints screen resolution dpr gpu webgl webgpu canvas audio noise fonts hardware concurrency device memory time zone language locale geolocation webrtc dns doh edge chrome json editor regenerate new fingerprint fix it for me'
---

A browser fingerprint is everything a website can measure about a browser and the computer under it: the browser and its version, the screen, the graphics card, fonts, time zone, languages and more. Sites combine these into a picture of one device.

PassKeel gives each profile its own fingerprint, generated so that **all the values belong together**, as they would on one real computer. The values are applied inside the Keel browser before the first page loads, in every page, frame and worker, and they stay the same every time the profile opens.

<div class="pk-note pk-info">

Most people never change a fingerprint setting. Consistency matters more than any single value: a "rare" value that fits the rest of the device is far less noticeable than a "common" value that contradicts it. If you're unsure, leave the generated settings as they are.

</div>

## The Fingerprint tab

Open a profile's editor and choose **Fingerprint**. At the top, a one-line summary describes the device, for example "Windows · Chrome 160 · 1920×1080 · Intel graphics · Time zone and language follow the proxy".

- **New fingerprint** makes the settings again (see [below](#new-fingerprint-and-fix-it-for-me)).
- **Fit this monitor** sets the profile's screen to this computer's monitor size and scale, so a maximised window fills it. Other settings stay as they are. (Not available for macOS profiles.)
- **Browser**: **Google Chrome** (the default) or **Microsoft Edge**.
- **Show details** lists the current values. Each is generated, taken from this computer (shown as "This computer's"), or set by you.

Every other value is edited in the JSON editor: **⋯ > Edit as JSON…** in the editor's header.

Changes apply the next time the profile opens.

## Settings, one by one

### Operating system (Device)

**What it is:** the system websites see: Windows or macOS. It's chosen when you create the profile and **can't be changed** afterwards, because too many other values (fonts, graphics, scrollbars, platform strings) depend on it.

A profile opens only on a computer of the same system family. The exception: macOS profiles can open on Windows computers, though some sites can still notice Windows fonts and graphics.

### Browser and version

**What it is:** the browser name and version in the user agent and Client Hints (brands, full version, platform, architecture).

- **Browser**: Google Chrome or Microsoft Edge. With Edge, sites see Edge's name and version. A few things still look like Chrome: the list of speech voices, DRM (no PlayReady), Edge-only features and the network handshake. That's normal for most sites.
- **Version**: always the version of the Keel browser the profile runs on. A profile can't claim a different version than it really runs, because sites can test features against the version they're told.
- **Browser version** (in Show details): **Always the newest (recommended)**, or a specific installed build of the same major version, when one site needs it.

Patch updates within a major version apply by themselves. A new major version is never applied to existing profiles automatically.

### Platform

`navigator.platform` is `Win32` for Windows profiles and `MacIntel` for macOS profiles, always matching the operating system.

### Screen and scale

**What it is:** the screen width and height, the available area (without the taskbar), colour depth and the device pixel ratio (Windows display scaling).

**Generated as:** this computer's main monitor at its own scale, with its real work area. That way a maximised window fills the screen it claims, which is what a real computer does.

**Rules:** the scale must be one Windows offers (100 %, 125 %, 150 % and so on); the available area must fit inside the screen. A screen larger than your monitor is allowed but shown as a warning.

**When to change it:** when you move a profile to a computer with a different monitor, use **Fit this monitor**.

### Time zone, languages and locale

**What it is:** the time zone (and so the clock sites see), the `Accept-Language` list and `navigator.languages`, and the browser's interface locale.

**Generated from:** the proxy's exit location. A German proxy gives a German time zone and German first in the language list. Without a proxy, or when the location isn't known yet, these are this computer's own values.

**Rules:** the locale must be a language Chrome supports; a locale that isn't in the language list is a warning.

**When to change it:** when you know the account's real user is elsewhere, for example a French speaker in Germany. Change the language order and keep the time zone. See [Location matching](/docs/proxies/location).

### Geolocation

**What it is:** the position a site receives when it asks for your location and you allow it.

**Generated as:** a point within about 5 km of the proxy's city, with an accuracy of 20 to 99 m. You can also choose this computer's real position or to deny location requests.

Sites only get a position after you allow them, as in Chrome. You can pre-approve sites under **Location permission** on the [Cookies tab](/docs/profiles/cookies#location-permission). PassKeel never asks Google's location service.

### WebRTC

**What it is:** how WebRTC (used by video calls and some trackers) handles your IP addresses.

**Generated as:** **proxy only** when the profile has a proxy with a known location: WebRTC traffic goes through the proxy and your local and public addresses aren't revealed. Other options are **disabled** and **real**.

**When to change it:** almost never. **Disabled** can break video calls; **real** reveals your own IP address.

### Graphics (GPU)

**What it is:** the graphics card sites see through WebGL and WebGPU (vendor and renderer strings).

**Generated as:** a card of the same family as this computer's (NVIDIA, AMD, Intel and so on), as Chrome reports it on Windows. Only the names change; the drawing itself is done by your real graphics card, so what sites measure is consistent with what they're told.

On computers without a graphics driver (virtual machines, Remote Desktop), the profile is set up as a small virtual machine with software rendering.

A profile keeps its graphics identity on another computer. See [Profiles on other computers](/docs/profiles/other-computers).

### Canvas, WebGL and audio

**What it is:** sites can draw an image or a sound off-screen and read back the result; tiny differences identify a device.

**Generated as:** **noise**: an invisible, stable variation unique to the profile, the same every time and in every context. You can set each to **real** instead. Canvas and WebGL should use the same mode; a mix is flagged.

### Hardware: CPU cores and memory

**What it is:** `navigator.hardwareConcurrency` (logical processors) and `navigator.deviceMemory`.

**Generated as:** common values, weighted towards what real computers report: for example 8, 12 or 16 cores and 8 or 16 GB. Device memory is always one of the values Chrome reports: 2, 4, 8, 16 or 32 GB.

### Fonts

**What it is:** the list of fonts sites can detect.

**Generated as:** the fonts that ship with the claimed Windows version and are installed on this computer. A profile can't claim a font that isn't installed, because sites can measure whether text really renders in it. macOS profiles on Windows are limited to fonts both systems share.

### DNS-over-HTTPS

**Generated as:** a DNS-over-HTTPS provider common in the proxy's country (for example Cloudflare, Google or Quad9), sent through the proxy. If it fails, names are still resolved through the proxy, never by your local DNS.

### Always set

- `navigator.webdriver` is always `false`, also when automation tools are connected.
- IPv6 handling can be set in JSON (automatic, disabled, or only through the proxy).

## Consistency rules

PassKeel checks every settings change:

- **Errors** block saving, and the browser refuses to start with an invalid set. Examples: a user agent whose version doesn't match the browser, a platform that doesn't match the system, a scale factor Windows doesn't have, a font that isn't installed.
- **Warnings** can be kept on purpose: a time zone or language that doesn't match the proxy, a location far from it, a screen larger than your monitor.

Location warnings appear at the top of the editor with **Match the proxy** and **Keep *value***. See [Location matching](/docs/proxies/location#location-warnings).

## New fingerprint and Fix it for me

**New fingerprint** (Fingerprint tab) makes the settings again: "It is made again to match its proxy's location, and settings you changed by hand are replaced." Use it after big changes, for example a proxy in another country, or when you've edited settings and want to go back to a clean, consistent set. The result is generated from the profile's own seed, so the device stays recognisably the same profile; it isn't a way to turn a profile into a different device. To get a genuinely new device, create a new profile or clone one.

**Fix it for me** appears when a profile didn't open because "one of its fingerprint settings isn't valid". It rebuilds the settings and opens the profile. Cookies, proxy and start pages stay as they are.

## The JSON editor

**⋯ > Edit as JSON…** shows every fingerprint setting of the profile (passwords aren't included) and checks it as you type: "Valid", or the number of errors and warnings with their messages. **Save** is blocked while there are errors.

Use it for settings without a form, such as WebRTC, canvas and audio modes, or IPv6. The [local API](/docs/local-api) accepts the same document (`POST /v1/settings/validate` checks one without saving).

<div class="pk-note pk-warning">

Settings that aren't listed here (battery, speech voices, media devices, Do Not Track) aren't changed by PassKeel: they are what the Keel browser reports, as Chrome does.

</div>
