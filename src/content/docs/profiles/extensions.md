---
title: 'Extensions'
slug: profiles/extensions
description: 'Add extensions to the library from the Chrome Web Store, a .crx file or a folder, assign them to profiles, groups and templates in bulk, and set browser policies.'
keywords: 'extensions chrome web store crx unpacked folder library assign bulk group template policies metamask'
---

You can install extensions in a profile's window as in Chrome. To manage extensions across many profiles, use the **Extensions** library instead: add an extension once, then assign it to profiles, groups or templates.

## Add an extension to the library

Open **Extensions** (<kbd>Ctrl</kbd>+<kbd>3</kbd>) and choose **Add extension**:

| Option | Use it for |
|---|---|
| **From Chrome Web Store…** | Paste the store link or the extension's ID. It's installed from the store when a profile opens, so that needs an internet connection. |
| **From a file (.crx)…** | A packed extension you downloaded or built. |
| **From a folder…** | An unpacked extension (a folder with `manifest.json`). |
| **From a path on this computer…** | An unpacked extension that stays where it is, for example one you're developing. |

Extensions that ask to read every site are marked **Can read all sites**, and PassKeel asks you to confirm.

For extensions you added from a file, you can add newer versions with **Add a new version (.crx)…** and choose which one profiles load with **Use this version**. Chrome Web Store extensions always use the store's current version.

The library is kept per computer. On another computer, add the extensions there too; a synced profile's extension *data* (for example a wallet's settings) travels with the profile.

## Assign extensions

- **One profile**: the editor's **Extensions** tab shows "What this profile loads the next time it opens: its own extensions and its group's."
- **Many profiles**: select them, choose **Extensions** in the bulk bar, then **Add to selected** or **Remove from selected**.
- **A group**: **Groups… > Extensions…**. Every profile in the group loads them, including profiles added to the group later.
- **A template**: **Templates… > Extensions and policies…**. Profiles created from the template get copies.

Changes apply the next time each profile opens. A profile can load at most 100 extensions.

<div class="pk-note pk-tip">

Put the extensions every profile of a client needs on that client's group. New profiles in the group get them automatically, and removing one from the group removes it everywhere at the next open.

</div>

## Browser policies

The **Extensions** tab also has **Advanced: browser policies**: Chrome enterprise policies for this profile, such as a homepage or disabled features. PassKeel checks them against the policies the browser supports before saving. Templates can carry policies too.

## Good to know

- Extension code isn't synced; extension data is. See [What is synced](/docs/sync/how-it-works#what-is-synced).
- Extensions are part of what a site can notice. Install what you need in each profile, not everything everywhere.
- From scripts: `/v1/extensions`, `/v1/extensions/assign` and `/v1/{kind}/{id}/extensions`. See the [endpoint reference](/docs/reference/api#extensions-and-policies).
