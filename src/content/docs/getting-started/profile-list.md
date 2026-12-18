---
title: 'The profile list'
slug: getting-started/profile-list
description: 'Columns, status, filters, groups, tags, search, sorting, selection and bulk actions in PassKeel''s profile list.'
keywords: 'profile list columns filter group tag search sort bulk actions select row menu cpu memory status export csv view options density'
---

The **Browser profiles** screen is where you spend most of your time. It stays fast with thousands of profiles: the list loads rows as you scroll, and search runs inside PassKeel's own database.

## The header

- **Browser profiles** with the number of profiles.
- **Import** opens the [import wizard](/docs/profiles/create#import-profiles).
- **New browser profile**, with **▾ From template…** to create many profiles from a [template](/docs/profiles/create#templates).
- **⋯ More actions**: **Groups…**, **Templates…**, **Export the list as CSV**, **Check for new profiles** and **Sync all** (when signed in), and **Show hidden profiles…**.
- Totals for open profiles, for example "3 open · 6% CPU · 1.8 GB", and "Computer: 9.1 GB of 16 GB in use". When memory gets low, a banner suggests closing profiles you don't need.

## Columns

| Column | Shows |
|---|---|
| **Name** | The name, a lock icon for [PIN-locked](/docs/profiles/protection) profiles, a warning triangle when the location doesn't match the proxy, a **Hidden** badge, a team badge, and up to two tags. Hover to read the profile's notes. |
| **Group** | The group and its colour. |
| **Status** | **Closed**, **Opening…**, **Open · 12 min**, **Closing…**, **Not responding** or **Open outside PassKeel**, with memory and CPU while open, plus the [sync status](/docs/sync/how-it-works#sync-status). A red **Didn't open** badge opens the reason. |
| **CPU and memory** | Optional: the open profile's use. CPU is a share of the whole computer, as Task Manager shows it. |
| **Proxy** | Country, proxy name or city and address. A red mark means the proxy failed its last check; "No proxy" means the profile uses your own connection. |
| **Computer** | Optional: the device the profile presents (Windows or macOS icon). Hover for its graphics and browser version. |
| **Changed** | When the profile was last changed. In the trash it becomes **Deleted**. |

Narrow windows hide the less important columns first. Choose **View options** to set the **Row height** (Comfortable or Compact) and which optional **Columns** to show.

## Filter, search and sort

- **Show profiles**: **All**, **Open** or **Closed**, each with a count.
- **Group**: All groups, No group, or one group. **Groups…** manages them.
- **Tags**: one tag at a time.
- **Clear filters** resets everything.

**Search profiles** (press <kbd>/</kbd> or <kbd>Ctrl</kbd>+<kbd>F</kbd>) finds profiles by name, notes or tags as you type. Press <kbd>↓</kbd> to move from the search box into the results.

Sort with the sort menu: **Newest** (the default; **Best match** while searching), **Oldest**, **Recently changed**, **Name A–Z**, **Name Z–A** or **Status (open first)**.

## Groups and tags

**Groups** sort your profiles; a profile is in one group or none. Each group has a colour (Blue, Green, Orange, Red, Purple, Teal, Pink, Grey or a custom colour). The colour also tints the frame of the profile's browser window, so you can tell windows apart at a glance. A group can carry [extensions](/docs/profiles/extensions) that every profile in it loads. Deleting a group keeps its profiles; they end up in no group.

**Tags** are free labels; a profile can have many. Use them for anything that cuts across groups: a marketplace, a client, a status.

<div class="pk-note pk-tip">

A common pattern: one group per client or store, and tags for the platform (`amazon`, `ebay`) and status (`warming`, `vip`). Filters then combine both.

</div>

## Select profiles

- Click a row to move to it; <kbd>Ctrl</kbd>+click adds or removes a row from the selection; <kbd>Shift</kbd>+click selects a range.
- <kbd>Space</kbd> selects the current row; <kbd>Ctrl</kbd>+<kbd>A</kbd> selects every profile that matches the filters.
- Double-click (or <kbd>Enter</kbd>) opens the editor.
- Right-click, or press the Menu key or <kbd>Shift</kbd>+<kbd>F10</kbd>, for the row menu.

## Bulk actions

With profiles selected, the filter bar turns into the bulk bar: "*n* selected" and

- **Open** and **Close**,
- **Move to group** (or **New group…**),
- **Tags**: add or remove tags on all of them,
- **Proxy**: one proxy for all, one each from a list, or remove the proxy (see [Assign proxies](/docs/proxies/add#assign-proxies-to-profiles)),
- **Extensions**: add or remove library extensions,
- **⋯ More bulk actions**: **Mirror actions across windows…** ([window synchronizer](/docs/automation/synchronizer)), **Arrange windows…**, **Clone** and **Save as template** (one profile selected), **Share…** and **Transfer…** (where your role allows), **Select all**,
- **Move to trash**,
- **✕** to clear the selection.

## The row menu

The **⋯** button on each row (or right-click) offers: **Edit**, **Share…**, **Transfer…**, **Open**/**Close**, **Sync…**, **Show log**, **Tags…**, **Proxy…**, **Clone**, **Save as template** and **Move to trash**. Some items appear only when you're signed in or your role allows them. On a profile someone shared with you, **Share…** and **Transfer…** don't appear, and **Sync…** and **Move to trash** are turned off: only the owner can use them.

## Export the list

**⋯ > Export the list as CSV** saves `passkeel-profiles-<date>.csv` to your Downloads folder, with each profile's name, group, tags, status, proxy, device, notes and dates. It contains no cookies or passwords.

## The trash

Profiles you delete go to the **Trash** (under Profiles in the menu) for 30 days. See [Trash and restore](/docs/profiles/trash).
