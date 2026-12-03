---
title: 'Browser fingerprints: why consistency beats randomness'
description: 'What a browser fingerprint is, why random values make a profile stand out, and how PassKeel builds each profile as one believable device.'
date: 2026-11-10
tags: ['fingerprints', 'explainer']
---

Every time a page loads, it can ask the browser a long list of questions. Which browser are you, and which version? What size is the screen, and how much of it is free? Which graphics card draws the page? Which fonts are installed? What time is it where you are, and which languages do you read? None of these answers identifies a person on its own. Together they describe a device, and that description is called a **browser fingerprint**.

Fingerprints are used for many ordinary things: spotting a stolen session when a login suddenly comes from a very different device, keeping bots away from sign-up forms, measuring ads. If you manage several accounts for legitimate reasons, for example a handful of shops, or clients' social accounts at an agency, they matter for a simpler reason: two accounts opened from the same device look related, because they are.

This post explains how we think about fingerprints in PassKeel, and why the most important property of a good profile isn't how *unusual* its values are, but how well they *fit together*.

## What a site can see

Roughly, the signals fall into a few groups:

- **The browser itself.** The user agent string, Client Hints (brand, full version, platform, architecture), and which web features the browser supports. Feature support is the reason a browser can't simply claim any version it likes: a site can test for a feature that was added in version 160 and compare the answer with the version it was told.
- **The screen and window.** Screen width and height, the available area without the taskbar, colour depth, and the device pixel ratio that comes from Windows display scaling.
- **Graphics.** The graphics card's vendor and renderer strings through WebGL and WebGPU, and the small differences in how a given card draws an image.
- **Fonts and text.** Which fonts are installed, and how text is measured.
- **Location and language.** The time zone, the `Accept-Language` header and `navigator.languages`, the interface locale, and, if you allow it, the position from the geolocation API.
- **The network.** The IP address and what it says about where you are and what kind of network you're on; how WebRTC reveals local and public addresses.
- **Hardware hints.** The number of processor cores, the approximate memory, whether the device has touch, and so on.

A fingerprinting script collects dozens of these and combines them. Two important consequences follow.

## Random values stand out

The obvious idea for keeping two accounts apart is to make their fingerprints different, and the easy way to make things different is to randomise them. Change the canvas output a little on every page load, pick a screen size from a list, claim a random number of cores, add a few random fonts.

The trouble is that real devices aren't random. A laptop with an Intel graphics chip doesn't usually report a desktop NVIDIA card. A computer in Berlin with a German keyboard usually has a German time zone. A Windows screen at 125 % scaling has a device pixel ratio of 1.25, not 1.3. A browser that says it's version 160 supports what version 160 supports. When values are picked independently, these relationships break, and broken relationships are much easier to notice than any single unusual value.

Put differently: a rare value that fits everything else is far less noticeable than a common value that contradicts the rest. A profile whose canvas output changes on every page load is unusual in a way no real computer is.

## One device, not a list of values

So PassKeel doesn't generate values one by one. It generates a **device**: a complete set of settings chosen together, the way they'd be found on one real computer, and then keeps it.

When you create a profile:

- **The operating system** is chosen first, and it can't be changed later. Too much depends on it, from fonts and scrollbar widths to platform strings.
- **The browser version** is always the version of Keel that the profile actually runs. The browser name can be Google Chrome or Microsoft Edge; the version can't be faked, because features would give it away.
- **The screen** starts as your computer's own monitor at its own scale, with its real work area, so a maximised window fills the screen it claims, as on a real computer.
- **The graphics card** is a card of the same family as yours. Only the names change; the drawing is still done by your real card, so what sites measure agrees with what they're told.
- **Time zone, languages and geolocation** follow the proxy's exit location: a German proxy gives a German time zone, German first in the language list, and a position near the proxy's city.
- **WebRTC** is limited to the proxy, so it doesn't reveal your own addresses.

These values then **stay the same** every time the profile opens, on any of your computers, until you change them. A returning visitor whose device changes every visit is stranger than one whose device never changes.

## Applied inside the engine

How the values are applied matters as much as which values are chosen. Extensions and injected scripts can change what JavaScript sees on the main page, but they tend to miss places: a worker, an iframe created early, a pop-up, the network headers, the values the GPU process reports. A site that asks the same question in two places and gets two answers has learned something.

Every PassKeel profile runs in Keel Engine, our own build of Chromium. A profile's settings reach the browser, network, GPU and page processes **before the first page loads**, and apply in every frame, pop-up and worker. There's no extension to detect and no script racing the page. When you attach Puppeteer, Playwright or Selenium through PassKeel, the profile presents the same way; `navigator.webdriver` stays false.

The engine also refuses settings that contradict each other. If a hand-edited profile claims a device pixel ratio Windows doesn't offer, or an available screen area larger than the screen, the profile doesn't open with a half-real identity; it stops with a clear error, and PassKeel's **Fix it for me** puts it right.

## Moving between computers

Profiles sync between your computers, so a profile created on a desktop with an NVIDIA card may later open on a laptop with Intel graphics. A real device doesn't change its graphics card when you log in somewhere else, so the profile keeps claiming the card it was created with, on any computer. The drawing is done by the laptop's own chip, and fonts, emoji and form controls are the laptop's; for most sites that's an ordinary difference, and far less suspicious than a device that changes identity.

The screen is the one value you may want to change when you move: if the laptop's monitor is smaller than the profile's screen, **Fit this monitor** in the Fingerprint tab sets the screen to the current monitor and leaves everything else alone.

## What we don't promise

We want to be clear about limits. No tool can guarantee that no site will ever connect two accounts. Sites look at much more than the fingerprint: your behaviour, the reputation of your IP address, payment details, contact lists, the times you're active. A perfectly consistent device used from a proxy with a poor reputation, or used by one person running twenty accounts in exactly the same rhythm, is still recognisable.

What PassKeel does is remove the accidental links: shared cookies and storage, a shared device, a shared IP address, mismatched time zones. The rest is how you use the accounts, and our [acceptable use policy](/aup) is plain about it: PassKeel is for accounts you're entitled to use, not for fraud, spam, ban evasion or breaking a site's terms.

## Practical advice

- **Leave the generated settings alone** unless you have a reason. Most people never change one.
- **Give each profile its own proxy**, in the place the account belongs, and let the time zone and languages follow it.
- **Change values for a reason**, for example a French speaker based in Germany: change the language order, keep the time zone.
- **Don't regenerate a working profile's fingerprint** for no reason. A device that suddenly changes is exactly what you want to avoid.
- **Keep each profile to one account** or one closely related set.

The full list of settings, what each one is and when to change it, is in the [fingerprint settings guide](/docs/profiles/fingerprint). If you're starting from scratch, [create your first profile](/docs/getting-started/first-profile) and look at the one-line summary at the top of its Fingerprint tab: that's the device the profile will present, every time.
