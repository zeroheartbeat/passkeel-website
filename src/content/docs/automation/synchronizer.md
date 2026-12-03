---
title: 'Window synchronizer'
slug: automation/synchronizer
description: 'Mirror what you do in one profile''s window to many others: clicks, typing, scrolling, pages and tabs. Set up, options, different text per window, and arranging windows.'
keywords: 'window synchronizer mirror actions across windows leader main window follower broadcast input sync windows arrange tile cascade type text per window'
---

The window synchronizer repeats what you do in one profile's window in other profiles' windows. In the app it's called **Mirror actions across windows**: "Do something in one window and it happens in the others."

It uses the Keel browser's own input capture and replay, so followers receive real input with little delay, not scripted events.

## Start mirroring

1. Select two or more profiles in the list.
2. Choose **⋯ > Mirror actions across windows…** in the bulk bar.
3. Pick the **Main window**; the others **Follow** it. Closed profiles are opened first.
4. Set the options (below) and choose **Start mirroring**.

Up to 50 windows can follow one main window.

![The synchronizer dialog with three selected profiles, one chosen as the main window, and mirroring options.](../../../assets/shots/app/synchronizer-setup-detail.webp)

"What you do in the main window (clicks, scrolling, typing, pages and tabs) happens in the other windows too. The address bar, menus and pop-ups stay in the main window." To go to an address in all windows, use a link or a page's own search box, or turn on page mirroring and navigate in the main window.

## Options

| Option | Effect |
|---|---|
| **Make the other windows the same size as the main one** | Resizes followers when mirroring starts, so positions line up |
| **Adjust clicks to each window's size (when sizes differ)** | Scales click positions to each window |
| **Go to the same pages as the main window** | Followers navigate when the main window does |
| **Open, close and switch tabs like the main window** | Mirrors tab actions |
| **Typing delay per window** | Each key reaches each window a random time later, between the shortest and longest delay (0 to 5,000 ms) |

Change them while running with **Settings** in the mirroring bar, then **Save settings**.

## While mirroring

A bar at the top says "Mirroring *Shop DE 01* to 3 windows", with the delay from the main window to the others, and:

- **Pause** and **Resume**: while paused, what you do stays in the main window.
- **Type text…**: a different text in each window (below).
- **Settings**, and **Stop**.

Mirroring stops when you choose **Stop**, when the main window closes, or when no follower is left. A follower that closes leaves the session ("*name* stopped mirroring (closed)").

![The profile list with a synchronizer bar: one profile mirrored to three windows, with pause, text per window, settings and stop.](../../../assets/shots/app/synchronizer-running.webp)

## A different text in each window

Mirrored typing puts the same text everywhere. To fill in different values (names, addresses, comments), click into the field in each window, then choose **Type text…**:

- Enter one text per line. "Each window types one into its selected field: the main window the first, the others the next ones, in order or at random."
- **Order**: **In order** or **At random**. Tick **The main window types one too** if it should.
- **Delay between characters (ms)** types one character at a time.
- Choose **Type in windows**.

## Arrange windows

Select profiles and choose **⋯ > Arrange windows…** to tidy their windows on one monitor:

- **Tile**: a grid on the monitor's work area (choose columns, rows and the gap),
- **Cascade**: stacked with an offset,
- **Resize**: the same size for all, positions kept.

PassKeel warns when a window would sit outside the screen its profile reports, which sites can notice, and keeps normal windows within it.

## Tips

- Windows that other windows completely cover can miss input if they were opened before mirroring started; PassKeel tells you which. Close them and start again, so PassKeel opens them ready for mirroring.
- Sites see real input in each window. Still, many identical actions across accounts at the same moment are a pattern; add a typing delay and vary what you do.

## Plans

The synchronizer is available on **Solo** and **Team**. On Free: "Your plan doesn't include mirroring actions across windows. Upgrade your plan to use it."

From scripts: `/v1/synchronizer/start`, `/pause`, `/resume`, `/text` and `/stop`, and `POST /v1/windows/arrange`. See the [endpoint reference](/docs/reference/api#window-synchronizer).
