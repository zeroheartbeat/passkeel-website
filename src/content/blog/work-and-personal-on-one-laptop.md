---
title: 'Work and personal on one laptop, without the two ever mixing'
description: 'One laptop, two lives: how to keep work and personal browsing in separate PassKeel profiles so logins, cookies, history and extensions never cross over.'
date: 2026-12-12
tags: ['guides', 'security']
---

Most of us do it: one laptop for everything. Work e-mail in one tab, your own e-mail in the next. The company's Google account and your personal one fighting over which is "default". Shopping ads that follow you into a work presentation. A browser history that mixes client research with holiday plans.

Browsers have tried to fix this with profiles and account switchers, and they help a bit. But in everyday use things still leak: you click a link in the wrong window, an extension you installed for work reads every site you visit at home, and sign-in pages keep guessing which account you meant.

This post is for anyone who wants a clean line between work and the rest of their life on one computer. It shows a simple PassKeel setup that keeps them fully apart, and it's free for up to 5 profiles.

## What "separate" should really mean

When you keep work and personal apart, you want more than two windows. You want each side to have its own:

- **logins and cookies**, so signing in on one side never signs you in, or out, on the other,
- **history and saved passwords**,
- **extensions**, so a work tool doesn't see your personal browsing and the other way round,
- **settings and start pages**, so each side opens straight onto what you need.

A PassKeel profile is exactly that: a separate browser with its own cookies, saved logins, history and extensions. Two profiles on the same laptop know nothing about each other. Each also has its own [browser fingerprint](/blog/fingerprint-consistency), so to websites they look like two different computers rather than one person switching accounts.

## The simple setup: two profiles, maybe three

Install PassKeel, choose **New browser profile** (or press <kbd>N</kbd>), and give it a name. Only the name is needed; everything else can wait.

A setup that works for most people:

1. **Work**: your work e-mail, calendar, chat and the tools your job uses.
2. **Personal**: your own e-mail, banking, shopping and social media.
3. Optionally, **Side project** or **Freelance**, if you have one. Keeping it apart from your main job is usually wise anyway.

Sign in to each side's accounts in its own profile. From then on, opening the Work profile opens your work world, already signed in; opening Personal opens yours.

### Start pages save a few clicks every day

Each profile can have start pages, so Work opens on your inbox and calendar and Personal opens on whatever you like. It's a small thing, but it makes switching contexts feel deliberate rather than messy.

### Bring your existing browser with you

You don't have to start from nothing. PassKeel can import a Chrome or Chromium profile folder: close Chrome first, paste the path of the profile's folder, and choose whether to copy bookmarks (on by default) and history (off by default). Cookies are copied too, with one exception PassKeel is upfront about: Google Chrome's newest app-bound cookies can't be read by any other program, so you'll sign in again to some sites. See [Create, clone, templates and import](/docs/profiles/create) for the details.

## Extensions: the part people forget

Extensions are where work and personal leak the most. A coupon finder, a grammar checker or an AI helper that asks to read every site sees everything you do in that browser.

In PassKeel, extensions belong to a profile. Install your password manager and shopping extensions in Personal, and only the tools your job needs in Work. When an extension asks to read all sites, PassKeel marks it **Can read all sites** and asks you to confirm when you add it to the library, which is a useful moment to ask yourself whether it should be on that side at all.

## Keep the private side private

If other people use your laptop now and then (a partner, a child doing homework, a colleague looking over your shoulder), PassKeel has a few protections that fit this setup well:

- **Lock with PIN** on the profile's **Security** tab encrypts its cookies and saved logins, and opening it needs your PIN. Good for the profile with your banking in it.
- **Hide** takes a profile out of the list until you choose **Show hidden profiles…** and enter your PIN. Hiding isn't encryption, only out of sight, so use it together with the lock for anything that matters.
- **Close when idle** closes a profile you forgot to close after a while.

Since PassKeel 2.1.4, once you've entered your PIN it doesn't ask again for 5 minutes, and locking Windows ends that early. More in [Enter your PIN once, work for 5 minutes](/blog/pin-once-for-five-minutes) and [Lock, hide and sign out](/blog/lock-and-hide-profiles-on-shared-computers).

## On a work laptop? Check the rules first

If the laptop belongs to your employer, follow your company's IT policy before installing software or using it for personal browsing. Many companies allow some personal use and some don't. And on a personal laptop that you also use for work, ask whether your employer is fine with company accounts in a separate browser profile. Most are; some require a managed browser.

PassKeel is built for keeping accounts you're allowed to use tidy and separate. It isn't a way around a company's or a website's rules.

## Only on this computer, or everywhere

On Solo and the plans above it, PassKeel can sync profiles, encrypted, to your account, so they're on your other computers too and come back if your laptop is lost or replaced. For a work/personal split you can choose per profile:

- Sync Personal so it follows you to your home desktop.
- Set Work to **Only on this computer** if your company prefers work data to stay on the work machine. Sync never uploads it.

See [Office and home: the same profiles on every computer](/blog/office-and-home-profiles-everywhere) for how sync works day to day.

## What this doesn't do

To be clear about the limits:

- **It isn't a VPN.** Both profiles use your normal internet connection unless you give a profile a proxy. Websites can still see your network's IP address.
- **It doesn't make you anonymous.** Separate profiles stop your two lives from mixing in the browser. They don't hide what you do from your employer's network, your internet provider or the sites you sign in to.
- **It doesn't change your accounts.** Your work Google account is still your work account; it just lives in its own browser now.

## Getting started

1. [Get PassKeel from the Microsoft Store](/download) and create a free account. The Free plan includes up to 5 profiles.
2. Create a **Work** profile and a **Personal** profile, and sign in to each side's accounts in its own profile.
3. Add start pages, move extensions to the side they belong on, and lock the profile you'd least like anyone else to open.

New to PassKeel? [Your first profile](/docs/getting-started/first-profile) walks through the first few minutes.
