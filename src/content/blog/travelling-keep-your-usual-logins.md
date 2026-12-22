---
title: 'Travelling: keeping your usual logins working without new-device alerts every day'
description: 'On the road with a laptop? How PassKeel keeps your profiles looking like the same device, what a home-country proxy changes, and the honest limits.'
date: 2026-12-22
tags: ['guides', 'sync', 'multiple computers']
---

You land in another country, open your laptop in the hotel and sign in to your e-mail. A minute later your phone buzzes: "New sign-in to your account". The next day it's your shop's admin page, then your freelance client's project tool. Some ask you to confirm by e-mail, some ask for a code.

Those checks exist for good reasons, and you shouldn't try to switch them off. But a lot of them fire because, from the site's side, *you* look like a new device in a new place. This post is for individuals who travel with a laptop, for work or for fun, and want their own accounts to keep recognising them. It explains what sites usually look at, what PassKeel can keep steady, and what it can't.

## Why sites think it's a new device

Sites don't tell anyone exactly how they decide, but a few signals are common:

- **Cookies.** A site remembers your browser with a cookie. No cookie, no memory: you're a new device.
- **The browser and computer.** Sites can read a lot about the browser: its version, screen, graphics card, fonts, time zone and languages. Together that's the [browser fingerprint](/blog/browser-fingerprint-in-plain-words).
- **The IP address and its location.** A hotel, café or airport network has an IP address in a new city or country.

When all three change at once, a site has every reason to ask who you are. When only one changes, many sites are calmer about it.

## The device part: PassKeel keeps it steady

Each PassKeel profile is its own browser with its own cookies, saved logins and fingerprint. That fingerprint stays the same every time the profile opens. So on the road, the device side is already taken care of, as long as you use the same profiles you use at home.

It also holds if you travel with a different computer. With cloud sync (on every plan from Solo up), you sign in on the travel laptop and your profiles appear in the list. Each one downloads the first time you open it, with its cookies, saved logins, open tabs, fingerprint and proxy. A profile [keeps its identity on another computer](/docs/profiles/other-computers), including the graphics card it reports. If the travel laptop's graphics card is from another maker, PassKeel tells you, and drawings come out a little different, much as after a driver update.

Two things to check when you take a different laptop:

- **The screen.** A profile keeps its screen size. If you'll use it on the travel laptop for a while, choose **Fit this monitor** on the profile's **Fingerprint** tab. It adopts this monitor's size and scale and changes nothing else.
- **Profiles still open at home.** A synced profile is open on one computer at a time. If you left it open on your desktop, PassKeel says so and offers **Ask to close it there**. Your own computers hand it over within about a minute, with everything you did there. The [hand-over guide](/docs/sync/hand-over) covers a desktop that's switched off.

Before you leave, close your profiles at home and check that the ones you'll need show **Synced** in the **Status** column. Profiles set to **Only on this computer** stay where they are.

## The location part: your choice

This is where travel changes things. Your laptop now connects from a hotel network, and the location of that IP address is wherever you are.

What PassKeel does with location depends on whether the profile has a proxy.

### Without a proxy

A profile without a proxy uses this computer's time zone, languages and position. So if Windows moves your clock to local time, the profile's clock moves too, and sites see your real, current location. That's honest and often the simplest choice: a site sees the same device and cookies, just from somewhere new. Many sites ask you once and then remember.

If a site has a travel setting, for example a bank's travel notice, use it. That tells the site what's happening better than anything on your side can.

### With a proxy in your home country

Some people prefer their everyday accounts to keep seeing a familiar location while they're away, for example a profile they always use from home. A proxy can do that: the site sees the proxy's IP address, not the hotel's.

With a proxy, PassKeel sets the profile's time zone, languages and location **from the proxy's location**, not from your laptop. So when you change time zones, a profile with a home-country proxy keeps home time and home languages, and its location stays near the proxy's city. You don't have to change anything as you travel. One side effect to remember: web apps in that profile show home time, so a calendar may display meetings in your home time zone.

A few tips if you go this way:

- **Pick a stable address.** For signed-in accounts, a static or "sticky" proxy works better than one that rotates, because the account doesn't jump between addresses. See [Choosing proxies](/docs/proxies/choosing).
- **Set it up before you leave.** Add the proxy, assign it to the profile and open the profile at home once, so the profile already uses it before your trip.
- **Watch for location warnings.** If a profile's time zone or language stops matching its proxy, its row shows a warning triangle and the editor offers **Match the proxy** or **Keep** the current value. [Location matching](/docs/proxies/location) explains each warning.
- **Hotel Wi-Fi can be slow.** If a proxy's last good check is more than five minutes old, PassKeel checks it again before opening the profile, and doesn't open it if the check fails. On a captive Wi-Fi page, sign in to the network first, then open your profiles.

If you use a VPN extension inside a profile instead of a proxy, turn on **Match time zone, language and location to the IP address** on the profile's **Proxy** tab. PassKeel then checks the IP address sites see from inside the profile and matches the time zone, languages and location to it.

### Follow each site's rules

A proxy is for keeping your own accounts consistent, not for getting around a service's rules. Some services are only allowed to serve you in certain countries, and some, such as banks or government services, ask you to tell them when you travel. If a site's terms say where you may use it from, follow them, and use its own travel settings where it has them. Our [acceptable use policy](/aup) rules out using PassKeel to evade a site's restrictions.

## Long flights and patchy connections

PassKeel works offline with the profiles already on your laptop, as long as it reached its service in the last 72 hours. It warns you in the last 24 hours of that. After 72 hours without a connection it stops opening and creating profiles until you're back online; nothing is deleted. For a week in a cabin with no signal, open PassKeel online once on the way.

If PassKeel can't reach the sync server when you open a synced profile, it says so and offers **Open offline**. Only do that if no other computer is using the profile, or you'll end up with two versions to choose from later.

## Keep the laptop itself safe

A laptop on the road is easier to lose. Ten minutes before the trip:

- **Lock the profiles that matter** with your PIN: banking, payments, client accounts. A PIN-locked profile has its cookies and saved logins encrypted. See [PIN-locked and hidden profiles](/docs/profiles/protection).
- **Turn on two-step sign-in** for your PassKeel account and keep the recovery codes in your password manager, not only on the laptop.
- **Know where to sign out.** If the laptop goes missing, **Account > Computers** on any other computer lets you choose **Sign out** for it. Our post on a [lost or replaced laptop](/blog/lost-or-replaced-laptop) walks through the first hour.

## What PassKeel can't do

PassKeel isn't a VPN. It sends a profile's traffic through the proxy you give it, but it doesn't protect the rest of your laptop's traffic on public Wi-Fi. It can't promise that a site won't ask you to confirm a sign-in: sites decide that, and some check every new location however steady the device looks. And it can't stop alerts from accounts you use outside PassKeel. What it can do is stop *your device* from looking new every day.

## Getting started

Get PassKeel from the Microsoft Store on the [download page](/download), create a profile for the accounts you use most, and sign in to them once at home. If you travel with a second laptop, the [pricing page](/pricing) shows which plans include cloud sync. For the full picture of how a profile follows its proxy, read [Matching a profile to its proxy](/blog/matching-profile-to-proxy).
