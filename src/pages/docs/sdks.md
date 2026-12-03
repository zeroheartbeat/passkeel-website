---
layout: ../../layouts/DocsLayout.astro
title: SDKs
description: Python and Node.js clients for PassKeel's local API.
---

PassKeel has two SDKs for the [local API](/docs/local-api). Both are generated from the API's OpenAPI description, so every operation is a method, and the common ones also have short names (`list_profiles`, `create_profile`, `open_profile`, `close_profile`, `list_proxies`… / camelCase in Node.js).

| | Python (package `passkeel`) | Node.js (package `passkeel`) |
|---|---|---|
| Runtime | Python 3.9+, standard library only | Node.js 18+, no runtime dependencies |
| Styles | `PassKeel` (sync) and `AsyncPassKeel` (asyncio) | Promises; ESM and CommonJS with TypeScript types |

> **Availability:** the SDK packages are not on PyPI or npm yet. Until they are, [contact us](/contact) for the package files, or call the HTTP API directly; it is fully described at `/openapi.json`.

## Finding the API and authenticating

The SDKs look for the API in this order: the `base_url` / `baseUrl` you pass, `PASSKEEL_API_URL`, the `port` you pass, `PASSKEEL_PORT`, then the default port `50325`. The API key comes from `api_key` / `apiKey` or the `PASSKEEL_API_KEY` environment variable.

## Python

```python
from passkeel import PassKeel
from playwright.sync_api import sync_playwright

pk = PassKeel()
profile = pk.create_profile({"name": "Shop DE 0042"})

with pk.session(profile["id"], headless=True) as s, sync_playwright() as p:
    browser = p.chromium.connect_over_cdp(**s.playwright_connect_args())
    page = browser.contexts[0].new_page()
    page.goto("https://example.com")
    print(page.title())
# leaving the block closes the profile, saved
```

`s.puppeteer_connect_options()` and `s.selenium_remote_url()` give the details for the other tools:

```python
from selenium import webdriver
driver = webdriver.Remote(command_executor=s.selenium_remote_url(), options=webdriver.ChromeOptions())
```

## Node.js

```js
import { PassKeel } from 'passkeel';
import puppeteer from 'puppeteer-core';

const pk = new PassKeel();
await pk.withProfile(profileId, { headless: true }, async (s) => {
  const browser = await puppeteer.connect(s.puppeteer);   // or chromium.connectOverCDP(s.playwright.endpointURL)
  const page = await browser.newPage();
  await page.goto('https://example.com');
  console.log(await page.title());
});
```

`openProfile` returns the same connection object without closing; `automation(id)` returns it for a profile that is already open.

## Windows

```python
pk.arrange_windows(ids, "grid", monitor=0, columns=3)
```

Modes: `grid`, `cascade` and `resize`.

## Errors

Error answers raise typed exceptions, all subclasses of `PassKeelError` with `status`, `code`, `message` and `details`: `ValidationError` (400, 422), `AuthError` (401), `ForbiddenError` (403), `NotFoundError` (404), `ConflictError` (409), `RateLimitError` (429, with `retry_after`), `ServerError` (5xx) and `PassKeelConnectionError` (PassKeel not running, or another port).

## Events

The SDKs don't wrap the event WebSocket, to stay dependency-free. Connect to `ws://127.0.0.1:<port>/v1/events?key=<api key>` with any WebSocket client.
