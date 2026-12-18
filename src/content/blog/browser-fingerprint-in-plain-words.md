---
title: 'What a browser fingerprint is, in plain words, and what separate profiles can and can’t do about it'
description: 'A plain explanation of browser fingerprints for everyday users: what sites can see, why clearing cookies doesn’t change it, and where separate profiles help.'
date: 2026-12-14
tags: ['explainer', 'fingerprints']
---

You clear your cookies, open a private window, and visit a site you know. It still seems to recognise your computer. One possible reason is your **browser fingerprint**.

This post is for anyone who has heard the term and wants to know what it means without a computer science degree. It explains what a fingerprint is, what it isn't, and, just as important, what keeping your browsing in separate profiles can and can't do for your privacy.

## Recognising a car without its number plate

Imagine a car park attendant who never writes down number plates. They still recognise your car: it's the blue estate with the roof rack, the dented bumper and the child seat in the back. Plenty of cars are blue. Plenty have a roof rack. Very few have all four at once.

A browser fingerprint works the same way. When you open a page, your browser answers many small questions so the page can work properly:

- Which browser is this, and which version?
- Windows or macOS?
- How large is the screen, and how far is it zoomed?
- Which graphics card draws the page?
- Which fonts are installed?
- Which languages do you read, and what time zone are you in?

Each answer is harmless and shared by millions of people. Put together, they describe your device quite closely. That description is the fingerprint.

## How it differs from a cookie

A **cookie** is a note that a site leaves in your browser. Next time, the browser hands the note back, and the site knows it's you. You can see cookies, delete them and block them.

A **fingerprint** isn't stored on your computer at all. There is nothing to delete, because the site works it out again on each visit from the answers your browser gives.

That explains two common surprises:

- **Clearing cookies doesn't change it.** You signed out everywhere, but your screen, fonts and graphics card are the same as before.
- **A private window usually doesn't change it much.** Private windows forget your history and cookies when you close them. They run on the same computer with the same browser. Some browsers limit what sites can read, but a private window isn't a new device.

Your **IP address** is a third thing again. It belongs to your internet connection, not to your browser. Sites see it next to the fingerprint, and it tells them roughly where you are.

## It isn't only used for tracking

Fingerprints have a bad name, and some of it is earned: they can be used to follow people between sites for advertising without asking clearly. But there are ordinary uses too:

- **Protecting your account.** When your bank or e-mail provider says "New sign-in from a device we don't recognise", it has often compared the device with the ones you normally use.
- **Keeping bots out** of sign-up forms and comment sections.
- **Making pages fit**, because a site needs your screen size and language to show you the right version.

So the aim isn't to have no fingerprint. Every browser has one. The useful question is **which of your activities share the same one**.

## What separate profiles can do

A PassKeel profile is a separate browser with its own cookies, history, saved logins, extensions and its own device identity. The fingerprint is created with the profile, as one believable set that belongs together, and it stays the same each time you open that profile.

For everyday privacy, that does three useful things.

**It keeps parts of your life apart.** Say you use one profile for personal accounts, one for work and one for a hobby shop. A site you visit in the hobby profile doesn't find your personal cookies there, and the device it sees isn't the one your personal profile shows.

**It removes accidental links.** With one browser for everything, shared cookies and a shared device quietly connect things that you never meant to connect. Separate profiles take those links away.

**It stays steady.** Some tools change the fingerprint on every visit. That sounds private, but a device that is different every time is unusual, and sites that protect your account may keep asking you to confirm it's you. A steady profile looks like what it is meant to be: the same device, coming back. We explain the reasons in [Browser fingerprints: why consistency beats randomness](/blog/fingerprint-consistency).

## What separate profiles can't do

This part matters more than the marketing of any privacy tool, ours included.

- **They can't make you anonymous.** If you sign in with your name, the site knows your name. No fingerprint setting changes that.
- **They can't hide your IP address on their own.** Without a proxy or a VPN, every profile uses your own internet connection, so sites see the same IP address from all of them. PassKeel isn't a VPN and doesn't sell proxies. You can give a profile a proxy you already have.
- **They can't separate what you join yourself.** Use the same e-mail address, phone number or payment card in two profiles, or sign in to the same account in both, and the site can connect them.
- **They can't undo the past.** What a site already knows about you stays with that site.
- **They don't block adverts or trackers.** A profile keeps its trackers away from your other profiles. For blocking, add a content blocker as an extension to that profile.
- **They aren't a way around the rules.** If a site allows one account per person, that still applies to you. Profiles are for accounts you're entitled to have.

Be careful with any product that promises you'll be "100 % undetectable" or "fully anonymous". Nobody can promise that honestly.

## Small habits that help more than settings

You don't have to change a single fingerprint setting to benefit. Most people never do. These habits matter more:

1. **Decide what belongs together**, and give each group one profile. Two or three are plenty for most people.
2. **Stay in the right profile.** Open personal mail in the personal profile, every time. One sign-in in the wrong place joins two groups again.
3. **Install only the extensions you need** in each profile. An extension can often read the pages you visit.
4. **Leave the generated fingerprint alone.** The values were chosen to fit together, and changing one by hand can make them contradict each other.
5. **Use strong passwords and two-step sign-in.** They protect your accounts far more than any fingerprint can.

If you want to see your own fingerprint, the Electronic Frontier Foundation's free "Cover Your Tracks" page shows what your everyday browser reveals.

## When you don't need this

If you have one set of accounts and simply want fewer adverts following you around, a good content blocker and your browser's own tracking protection are the better first step. If you only want two logins side by side, the free profiles in your current browser may be enough. Our comparison of [browser profiles, Chrome profiles and Firefox containers](/blog/profiles-vs-chrome-profiles-vs-firefox-containers) shows what each one really separates.

A separate device identity is worth having when your accounts belong to different parts of your life, or to different people, and you'd like them to stay that way.

## Getting started

PassKeel is free for 5 profiles, with proxies and extensions. Install it from the Microsoft Store on the [download page](/download), choose **New browser profile**, give it a name and open it. There is nothing to set up for the fingerprint.

If you're curious, open the profile's editor and choose **Fingerprint**. The line at the top describes the device that this profile shows to websites. What each value means is in [Fingerprint settings](/docs/profiles/fingerprint), and [Your first profile](/docs/getting-started/first-profile) walks you through the rest.
