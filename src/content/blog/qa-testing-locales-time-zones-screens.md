---
title: 'QA and web testing: locales, time zones and screen sizes in separate profiles'
description: 'Build a test matrix of browser profiles, each with its own language, time zone, screen and location, and drive it from your test scripts through the PassKeel local API.'
date: 2026-12-13
tags: ['automation', 'developers', 'guides']
---

A bug that only shows up for German users on a 1366×768 laptop at 23:30 Tokyo time is a real bug. It's also one that's easy to miss when every tester runs the same browser, on the same kind of monitor, in the same office time zone.

This post is for QA engineers, developers and agencies who test web apps for users in several countries. It shows how to keep one PassKeel profile per test environment, each with its own language, time zone, screen and, if you need it, location, and how to drive those profiles from Playwright, Puppeteer or Selenium through PassKeel's local API.

## Why separate profiles help testing

Most locale bugs live in the gaps between settings: a date format that follows the language but not the time zone, a layout that breaks at a scale factor nobody uses in the office, a cookie banner that only appears from one country.

You can fake some of this in a test framework, for example by setting a locale or a viewport on a browser context. That's useful, but it changes one value while the rest of the browser still describes your own machine. A PassKeel profile is a whole browser with a consistent set of values:

- **Time zone, languages and locale**: the clock sites see, the `Accept-Language` list, `navigator.languages` and the browser's interface language.
- **Screen and scale**: width, height, the available area without the taskbar, and the device pixel ratio (Windows display scaling).
- **Geolocation**: the position a site receives when it asks and you allow it.
- **Cookies and storage**: each profile keeps its own, so a test user signed in to one environment stays signed in there and nowhere else.

These values are applied inside the browser engine before the first page loads, in every page, frame and worker, and they stay the same every time the profile opens. A test that ran yesterday sees the same browser today.

## Build the test matrix

Start by deciding what you actually need to cover. A matrix that stays small is a matrix people keep running. For example:

| Profile | Language | Time zone | Screen |
|---|---|---|---|
| QA de-DE laptop | German | Europe/Berlin | 1366×768, 100 % |
| QA ja-JP desktop | Japanese | Asia/Tokyo | 1920×1080, 125 % |
| QA pt-BR desktop | Portuguese (Brazil) | America/Sao_Paulo | 1536×864, 125 % |
| QA en-US large | English (US) | America/Los_Angeles | 2560×1440, 150 % |

Create each one in the app with **New browser profile**, or from a script. Tag them, for example `qa` and `locale`, so scripts can find them all with one query. If you need many similar profiles, a template can create up to 1,000 at once.

### Setting time zone and language

The simplest way: give a profile a proxy in the country you're testing, and PassKeel sets the time zone, languages, geolocation and WebRTC from the proxy's exit location. A German proxy gives a German time zone and German first in the language list.

Without a proxy, or when you want a combination that doesn't follow the location (say, a French speaker living in Germany), set the values yourself. In the app, open the profile's editor, then **⋯ > Edit as JSON…**. The editor checks the document as you type and blocks **Save** while there are errors.

A time zone or language that doesn't match the proxy is a **warning**, not an error. For a test profile that's often exactly what you want, so keep it on purpose. See [Location matching](/docs/proxies/location).

### Setting the screen

On the **Fingerprint** tab, **Fit this monitor** sets the screen to your own monitor. For other sizes, edit the screen in the JSON editor. PassKeel checks that the scale is one Windows offers (100 %, 125 %, 150 % and so on) and that the available area fits inside the screen. A screen larger than your monitor is allowed and shown as a warning.

## Drive it from your tests

PassKeel's background service runs an HTTP API on your own computer, at `http://127.0.0.1:50325` by default. Create a key in **Settings** under **API keys**, give it a label such as `qa-scripts`, and copy it: it's shown once.

To change a profile's settings from a script, read the profile, change the values you need, and send the whole settings document back. The API validates it the same way the editor does, and `POST /v1/settings/validate` checks a document without saving it.

```python
import os, requests

API = "http://127.0.0.1:50325"
H = {"X-Api-Key": os.environ["PASSKEEL_API_KEY"]}

p = requests.get(f"{API}/v1/profiles/<id>", headers=H).json()
s = p["settings"]
s["timezone"] = "Asia/Tokyo"
s["locale"] = "ja-JP"
s["languages"] = ["ja-JP", "ja", "en-US", "en"]
requests.patch(f"{API}/v1/profiles/<id>", headers=H, json={"settings": s}).raise_for_status()
```

Changes apply the next time the profile opens.

Then run the same test in every profile of the matrix. With the Python SDK and Playwright it looks like this, four profiles at a time:

```python
from concurrent.futures import ThreadPoolExecutor
from passkeel import PassKeel
from playwright.sync_api import sync_playwright

pk = PassKeel()

def check_checkout(profile_id):
    with pk.session(profile_id, headless=True) as s, sync_playwright() as p:
        b = p.chromium.connect_over_cdp(**s.playwright_connect_args())
        page = b.contexts[0].new_page()
        page.goto("https://staging.example.com/checkout")
        page.screenshot(path=f"checkout-{profile_id}.png", full_page=True)
        b.close()
        return profile_id

ids = pk.list_profiles(tag="qa", view="ids")["ids"]
with ThreadPoolExecutor(max_workers=4) as ex:
    for pid in ex.map(check_checkout, ids):
        print("done", pid)
```

A few things that save time:

- **Use the profile's own context.** `browser.contexts[0]` has the profile's cookies; a new context starts empty.
- **Close through PassKeel.** The SDK's session helper closes the profile with `POST /v1/profiles/{id}/close`, even after an error, so it's saved properly.
- **Headless keeps the identity.** `headless: true` opens without a window, with every setting applied as with one. Use a window while you write the test and headless for scheduled runs.
- **Plan for memory.** Each open profile is a full browser; plan for roughly 600 MB each. `GET /v1/resources` reports what each one uses.

Selenium works too: the open request returns a `webDriverUrl`, and PassKeel runs the chromedriver that matches the profile's browser version. See [Connect Puppeteer, Playwright or Selenium](/docs/automation/connect).

## Sharing the matrix with the team

Once the matrix exists, nobody should have to build it again. Put the QA profiles in a team workspace and share them with testers. Each tester opens the same profiles with the same settings, and a synced profile is open on one computer at a time, so two people don't trip over the same test account. Our post on [teams, roles, sharing and transfers](/blog/teams-roles-sharing-transfers) covers the permissions.

In a team, the **Export data and automate** permission decides who gets an automation connection to a shared profile. Give it to the people who run scripts.

## What a profile doesn't replace

- **Real devices.** A profile claims Windows or macOS and runs as a desktop browser. It isn't a phone emulator; test mobile layouts on real devices or with your framework's device emulation.
- **Other browser engines.** Every profile runs Keel Engine, our build of Chromium 160, presenting as Chrome or Edge. Safari and Firefox need their own runs.
- **The network.** Content that depends on the visitor's IP address (prices by country, region blocks) follows the IP, not the time zone. Use a proxy in that country, from a provider whose terms allow it, and test only sites you're allowed to test.

## Getting started

PassKeel is free for 5 profiles; the local API, the SDKs and Puppeteer, Playwright and Selenium connections are included from Solo ($7 a month for 50 profiles) up. Install it from the Microsoft Store on the [download page](/download), create your first test profile, then read the [Local API guide](/docs/local-api) and [Automating profiles with the local API](/blog/automation-with-the-local-api) to wire it into your tests.
