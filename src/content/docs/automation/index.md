---
title: 'Recorder, runs and schedules'
nav: 'Recorder, runs, schedules'
slug: automation
description: 'Record what you do in a profile, edit the steps, run them across many profiles with CSV variables, and schedule runs, without writing code.'
keywords: 'automation no-code recorder recording steps run runs csv variables schedule cron rpa repeat loop screenshot extract concurrency human-like'
---

The **Automation** screen (<kbd>Ctrl</kbd>+<kbd>4</kbd>) automates repetitive browser work without code: record it once in one profile, then run it in many. It has three tabs: **Recordings**, **Runs** and **Schedules**.

If you prefer code, everything here is also in the [local API](/docs/local-api), and you can drive profiles with [Puppeteer, Playwright or Selenium](/docs/automation/connect).

## Record

1. Choose **Record in a profile**.
2. Pick the **Profile**. A closed profile is opened first ("PassKeel opens it, then starts recording").
3. Give the recording a **Name**, for example "Daily order check".
4. Optional: tick **Record pauses as waits** to keep your thinking time as wait steps.
5. Choose **Open and record** (or **Start recording** for an open profile).
6. Work in the profile's window as usual: "Clicks, typing, keys, scrolling and tabs become steps." The recording bar shows each step as it's captured.
7. Choose **Stop and save** (or **Discard**).

![The Automation page with a recording bar showing steps captured live in an open profile.](../../../assets/shots/app/automation-recorder.webp)

## Edit the steps

Choose **Edit** on a recording to open the step editor. Each step reads like a sentence, for example *Go to* `shop.example.com/login`, *Type* "{{email}}" in "Email", *Click* "Sign in".

- Change a step's fields by selecting it; move steps up or down; delete them.
- **Add step** inserts a new one. Mark a step **Optional** so a failure doesn't stop the run.
- **Edit as JSON** shows the whole recording as JSON; PassKeel checks it when you save. **Back to steps** returns to the form.

Available steps:

| Step | Does |
|---|---|
| **Go to** | Opens an address in the current tab |
| **Open a new tab** | Opens a tab, optionally with an address |
| **Click** | Clicks an element (by CSS selector) or a position; double-click with "Clicks: 2" |
| **Type** | Types text into an element |
| **Press a key** | Presses a key, with keys held down (for example Ctrl+A) |
| **Wait** | Waits a number of milliseconds |
| **Wait for an element** | Waits until an element appears, or until it goes away |
| **Wait for the page** | Waits for a navigation to finish |
| **Scroll** | Scrolls the page or an element |
| **Choose an option** | Picks an option in a drop-down list |
| **Switch tab** | Switches by tab number or by part of its address |
| **Close the tab** | Closes the current tab |
| **Take a screenshot** | Saves a screenshot to the run |
| **Read text** | Reads an element's text into a variable |
| **If an element exists** | Runs one list of steps if it exists, another if it doesn't |
| **Repeat** | Repeats steps a number of times, or for each CSV row |

![The step editor listing steps such as going to the login page, typing the email variable, clicking sign in and taking a screenshot.](../../../assets/shots/app/automation-steps.webp)

### Variables

Write `{{name}}` in a step's text or address to fill it in at run time, for example `{{email}}` or `https://shop.example.com/orders/{{orderId}}`. Values come from a CSV file when you run the recording. **Read text** steps also store values in variables for later steps.

## Run across profiles

Choose **Run** on a recording. The dialog has two steps.

**1. Profiles.** Filter by group or tag, search, and select the profiles (**Select all shown** helps). Or let the CSV choose them (below).

**2. Data and options.**

- **Variables (CSV)**: paste or **Load a file**. "First line: column names. Row 1 goes to the first profile, row 2 to the second…" **Match rows**: **In order**, or **By the "profile" column (name or id)**. PassKeel warns if the recording uses a variable the CSV doesn't have.
- **At the same time**: how many profiles run in parallel (your plan sets the maximum; see below).
- **Waits**: a random time between two values, **Wait between profiles**, **Wait between steps** and **Wait between keys** (milliseconds).
- **Move the mouse like a person**, **Open closed profiles**, **Close the profiles it opened**, **Screenshot when a step fails**.

Choose **Start run**. Runs use real, trusted browser input with human-like timing in one tab per profile.

## Runs

The **Runs** tab lists runs with their **Status** (Waiting, Running, Finished, Failed, Cancelled) and result ("4 done, 1 failed, 0 skipped of 5"). Open a run to see each profile's result, the step where it failed and the error, **Show log** for its step log, and **Screenshots**. **Cancel run** stops profiles at their next step; **Delete run** removes a finished run with its logs and screenshots.

![Run detail: four profiles finished and one failed, with the failing step's error and a log.](../../../assets/shots/app/automation-run-result.webp)

## Schedules

A schedule runs a recording at set times "while PassKeel is running". Choose **New schedule**, then:

- **When**: **At an interval** (every *n* minutes, hours or days) or **Custom times** (a cron expression: minute hour day month weekday, in local time).
- The profiles and options, as for a run.
- **If PassKeel wasn't running** at the scheduled time: **Run once when it starts (within a day)** or **Skip the missed time**.

The **Schedules** tab shows each schedule's next and last run, an **On** switch, **Run now** (the next time stays as planned), **Edit…** and delete. Deleting a recording deletes its schedules; their past runs stay in the list.

<div class="pk-note pk-tip">

Schedules run in PassKeel's background service, which keeps running when you close the window. Keep the background service starting with Windows (Windows **Settings > Apps > Startup**, **PassKeel background service**, on by default) so schedules survive a restart.

</div>

## Plan limits

The recorder, runs and schedules are on Pro, Team and Scale (on Free and Solo, PassKeel shows what they do and which plan has them). The limits are the same on those plans:

| | Pro, Team and Scale |
|---|---|
| Profiles at the same time in a run | Up to 50 |
| Schedules | Up to 200 |

Schedules you set up stay saved after a move to a plan without them, but don't run, and say why. The local API with an API key (and so Puppeteer, Playwright, Selenium and the SDKs) is on Solo and up; the window synchronizer is on every plan.

The profiles in a run still count towards your plan's profile limit like any others. See [Plans and limits](/docs/account/plans).

## Good practice

- Start with a run on two or three profiles before running on hundreds.
- Prefer **Wait for an element** to fixed waits: pages load at different speeds through different proxies.
- Automation must follow each site's rules and our [acceptable use policy](/aup). PassKeel doesn't solve CAPTCHAs and doesn't ship scripts for creating accounts in bulk.
