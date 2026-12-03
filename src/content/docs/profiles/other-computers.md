---
title: 'Profiles on other computers'
nav: 'On other computers'
slug: profiles/other-computers
description: 'A profile keeps its identity, including its graphics card, when it opens on another of your computers or a teammate''s. What changes, what doesn''t, and what to check.'
keywords: 'other computer different hardware gpu graphics card identity laptop desktop vm remote desktop teammate move profile fit this monitor screen operating system'
---

With [cloud sync](/docs/sync/how-it-works), the same profile can open on your desktop, your laptop or a teammate's computer. Sites should see **the same device** every time, so a profile keeps its identity wherever it opens.

## What stays the same

Everything in the profile's [fingerprint](/docs/profiles/fingerprint) travels with it and doesn't change on another computer: the browser identity, screen, hardware values, fonts, time zone, languages, location, and the **graphics card** it reports. Its cookies, logins, tabs and extension data come along too.

## A different graphics card

When the other computer has a graphics card from another maker (for example NVIDIA instead of Intel), or no graphics driver at all (a virtual machine or Remote Desktop session), the profile still opens and **still reports its own graphics card**. PassKeel tells you:

> This profile was made on a computer with Intel GPU and this one has NVIDIA GPU. The profile still shows its Intel GPU to websites, but canvas, WebGL and WebGPU drawings come from this computer's GPU and come out a little different from before.

What that means in practice:

- Names and identifiers stay the same; sites reading the graphics card's name see the usual one.
- The pixels of off-screen drawings come from the real hardware, so a site that compares a drawing's exact result with last week's may see a small difference, as it would after a driver update.
- Without a graphics driver, pages also draw more slowly.

<div class="pk-note pk-tip">

For profiles that matter most, open them on the same kind of computer most of the time, and use other computers occasionally. If you work over Remote Desktop, open profiles at the computer itself when you can, so the real graphics card is used.

</div>

This needs the Keel browser r4 or later, which current PassKeel versions include. With an older browser version PassKeel refuses to open the profile on different graphics hardware and asks you to update the browser (**Settings > Browser**).

## A different operating system

A profile opens only on a computer with the system it was made for: a Windows profile can't open on a Mac, where fonts, graphics and scrollbars would give it away. PassKeel names your computers that can open it: "Computers of yours that can open it: …".

macOS profiles can open on Windows (with the font and graphics caveats in [Fingerprint settings](/docs/profiles/fingerprint#operating-system-device)).

## A different monitor

The profile keeps its screen size. If the new computer's monitor is smaller, a maximised window may not fill the screen the profile claims, or fill more. If you'll use the profile mostly on the new computer, choose **Fit this monitor** on the Fingerprint tab: it adopts this monitor's size and scale and changes nothing else.

## Computers with two graphics cards

Laptops with integrated and dedicated graphics can choose which one the browser uses: **Settings > Browser > Graphics processor**, **High performance** or **Power saving**. It applies to profiles opened from then on. Keep it the same as when you created your profiles.

## Opening a profile on another computer

See [Hand-over between computers](/docs/sync/hand-over) for what happens when the profile is still open on the first computer.
