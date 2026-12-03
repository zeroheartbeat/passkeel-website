---
title: 'Create a support bundle'
nav: 'Support bundle'
slug: troubleshooting/support-bundle
description: 'Create a support bundle (a zip of logs and system details), what it contains, what is never included, and how to send it to us.'
keywords: 'support bundle diagnostics logs zip send to support contact help crash report system info'
---

A support bundle is a zip file with the logs and system details we need to find out what went wrong. PassKeel makes it on your computer and **never uploads it**: you decide whether to send it.

## Create one

1. Open **Settings > Diagnostics** and find **Support**.
2. Optional: describe the problem in **What happened? (optional)**. It's saved in the bundle.
3. Choose **Create support bundle**.
4. Choose **Show in folder** to find the file.

Bundles are saved to `%LOCALAPPDATA%\PassKeel\support\`, named `PassKeel-support-YYYYMMDD-HHMMSS.zip`. PassKeel keeps the newest 5 and deletes older ones.

![The support bundle card listing the files a bundle contains and what is never included.](../../../assets/shots/app/support-bundle.webp)

## What's included

**What's included** in the app lists the files. In short:

- PassKeel's logs and the browser logs of recently used profiles,
- `system.json`: Windows version, memory, graphics, the PassKeel and engine versions,
- the local activity log,
- for up to 10 profiles: their technical state (status, engine version, sync state, the last errors), identified by ID,
- crash reports, by name and size only.

## Never included

- Anything inside a profile: cookies, saved passwords, history, storage
- The contents of crash dumps
- Profile names, notes, tags and start pages
- Proxy addresses, user names and passwords
- API keys, the vault, account keys and session tokens
- Your account e-mail address

## Send it

E-mail the bundle to [support@delta1labs.com](mailto:support@delta1labs.com) with what you were doing and what you expected. Include **Settings > About > Copy version details** if you can't create a bundle. See the [Support](/support) page for other ways to reach us.
