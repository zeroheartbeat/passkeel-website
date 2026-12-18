---
title: 'Start pages and sessions'
nav: 'Start pages'
slug: profiles/start-pages
description: 'Choose whether a profile continues where you left off or opens fixed start pages, and how sessions travel with sync.'
keywords: 'start pages continue where I left off restore session tabs when it opens startup urls'
---

Each profile decides what it shows when it opens. Set it on the editor's **General** tab under **When it opens**.

## Continue where I left off (default)

**Continue where I left off** reopens the windows and tabs from last time. It works whether you closed the browser window yourself or used **Close** in PassKeel, and it's the default for every profile.

Because open windows and tabs are part of the profile's synced data, "continue" also works on your other computers: open the profile on your laptop and you get the tabs you left on your desktop.

## Open start pages

Choose **Open start pages**, then list the addresses under **Start pages**, one per line:

```
https://sellercentral.amazon.de
https://mail.example.com
```

Every time the profile opens, it opens these pages, whatever was open before.

<div class="pk-note pk-tip">

With **Continue where I left off**, start pages you've entered are still used once: on the profile's very first open, when there's no session to restore yet. That's handy for profiles created from a template or an import.

</div>

## The first open of a new profile

A new browser profile with no start pages of its own opens the [PassKeel fingerprint check](/fingerprint-check) the first time, so you see what websites see (its device, location, time zone and languages) before you sign in anywhere. From the second open on, the profile follows its **When it opens** setting as usual. Automation runs never open the check.

## Tips

- Imported profiles keep the start pages from the import file.
- Templates keep start pages, so every profile made from a template starts on the same pages.
- From scripts: the profile's `onOpen` field is `restore` or `startPages`, and `startUrls` holds the list. See the [endpoint reference](/docs/reference/api#profiles).
