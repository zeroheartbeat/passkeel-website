---
layout: ../layouts/LegalLayout.astro
title: Telemetry
description: The one launch ping PassKeel sends and the one install ping the Keel setup sends, what it contains, what it never contains, and how to turn it off.
updated: 3 December 2026
---

PassKeel sends **one small message when it starts**, so we can count installs and see which app and Windows versions are in use. That is the whole of the app's telemetry.

## What the launch ping contains

| Field | Example | Why |
|---|---|---|
| Install ID | a random identifier created when PassKeel is installed | Count installs without knowing who you are |
| App version | `2.1.1` | Know which versions are in use, and when an old one can be retired |
| Windows version | `Windows 11 23H2` | Know which Windows versions to test and support |

The install ID is random. It is not derived from your hardware, your account or your e-mail address, and it is not linked to your account by the telemetry.

## What it never contains

- Profile names, notes or settings
- Websites you visit, page addresses or anything you type
- Cookies, saved logins or any profile data
- Proxies, their addresses or credentials
- Session lengths, heartbeats or counts of what you do in the app

## How to turn it off

- In the app: **Settings**, turn off the telemetry switch.
- Or set the environment variable **`PASSKEEL_NO_TELEMETRY=1`** for your Windows user before starting PassKeel (useful for managed or automated installs).

Turning telemetry off changes nothing else in PassKeel.

## Keel Browser

The Keel Browser **setup** sends one message after a successful install, so we can count installs: a random install ID (kept in `%LOCALAPPDATA%\Keel\install-id`, so reinstalling doesn't count twice), the Keel version and the Windows version. The browser itself sends nothing of this kind while you browse, and the Microsoft Store version sends nothing (the Store counts its own installs).

To turn it off, run the setup with **`/NOTELEMETRY`**, or set **`KEEL_NO_TELEMETRY=1`** for your Windows user before installing.

## What is not telemetry

Some things PassKeel sends because they are needed for the service you asked for, and they are covered by the [privacy policy](/privacy), not by this page: signing in, licence checks, encrypted sync, team actions, and the security records described there. Crash reports are never sent without your consent. Support bundles are only sent if you attach them to a message yourself.
