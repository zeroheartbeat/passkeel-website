---
layout: ../../layouts/DocsLayout.astro
title: Automation
description: Record tasks without code, run them across profiles, schedule them, and drive many windows at once.
---

Open **Automation** in the app. It has three tabs: **Recordings**, **Runs** and **Schedules**.

## Record

1. Choose **New recording**, pick a profile and start recording.
2. Work in the profile's window: clicks, typing, navigation and waits are captured as steps.
3. Stop. The recording opens as a list of named steps ("Go to…", "Click…", "Type…", "Wait for…"). Edit any step's fields, reorder or delete steps. The JSON form of the steps is under **⋯** if you prefer to edit it directly.

Use variables such as `{{orderId}}` in typed text or addresses; their values come from a CSV file at run time.

## Run across profiles

**Run** opens a two-step dialog:

1. **Profiles**: choose the profiles (or a group).
2. **Data and options**: a CSV file with one row per profile for the variables; how many profiles at a time; delays between steps.

Closed profiles are opened for the run and closed afterwards. Every profile in a run gets its own log and screenshots under **Runs**.

On the Free plan a run handles one profile at a time.

## Schedule

A schedule runs a recording with the same options at an interval or on a cron expression. Schedules run while PassKeel's background service is running (it keeps running when you close the window). Schedules are not available on the Free plan.

## Window synchronizer

Select two or more profiles in the list and choose **Mirror** (the synchronizer):

- Pick the **leader** (the first selected by default). Closed profiles are opened first.
- Whatever you do in the leader (mouse, keyboard, scrolling, new tabs, navigation) is repeated in every follower, using the Keel engine's native input capture and replay.
- **Different text per window** types a separate line into the focused field of each window, or a random one.
- Set key delays, pause and resume, or stop at any time. The session also stops when the leader closes.

Followers take the leader's window size when the session starts. Use **Arrange windows** to tile them in a grid on one monitor, cascade them or give them all the same size.

The synchronizer is available on Solo and Team plans.

## From your own scripts

Everything above is also in the [local API](/docs/local-api) (`/v1/automation/*`, `/v1/synchronizer/*`). For Puppeteer, Playwright or Selenium, see the [SDKs](/docs/sdks).

## Good practice

- Automation must follow the sites' rules and our [acceptable use policy](/aup). High-volume automation is reviewed for abuse.
- PassKeel does not solve CAPTCHAs and does not ship site-specific scripts for creating accounts in bulk.
