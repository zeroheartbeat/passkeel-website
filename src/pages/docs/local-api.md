---
layout: ../../layouts/DocsLayout.astro
title: Local API reference
description: The HTTP API PassKeel's background service runs on your computer, and how automation tools connect to profiles.
---

## Overview

PassKeel's background service exposes an HTTP API on **`127.0.0.1`**, port **`50325`** by default (Settings shows the port; `GET /v1/config` returns it). It is the same API the desktop app uses, so anything the app can do, a script can do.

- Listens on loopback only; requests whose `Host` isn't `127.0.0.1:<port>` or `localhost:<port>` are refused, and so are requests from web pages without a valid key.
- Rate-limited per key.
- Described with **OpenAPI**: `GET http://127.0.0.1:50325/openapi.json` (no key needed).

## Authentication

Create an API key in **Settings > API keys** (it is shown once). Send it in the `X-Api-Key` header:

```bash
curl -H "X-Api-Key: $PASSKEEL_API_KEY" http://127.0.0.1:50325/v1/profiles
```

Keys are stored hashed. Treat a key like a password: it can open every profile your account can.

## Main endpoints

| Area | Endpoints |
|---|---|
| Profiles | `GET/POST /v1/profiles`, `GET/PATCH/DELETE /v1/profiles/{id}`, `POST /v1/profiles/bulk`, `POST /v1/profiles/{id}/clone`, `POST /v1/profiles/{id}/restore` |
| Open and close | `POST /v1/profiles/{id}/open`, `POST /v1/profiles/{id}/close`, `GET /v1/profiles/{id}/status`, `GET /v1/profiles/{id}/automation` |
| Cookies | `GET/POST /v1/profiles/{id}/cookies` (JSON or Netscape) |
| Proxies | `GET/POST /v1/proxies`, `GET/PATCH/DELETE /v1/proxies/{id}`, `POST /v1/proxies/import`, `POST /v1/proxies/{id}/check`, `POST /v1/proxies/check` |
| Groups and tags | `GET/POST /v1/groups`, `PATCH/DELETE /v1/groups/{id}`, `GET /v1/tags` |
| Extensions | `GET/POST /v1/extensions`, `POST /v1/extensions/assign` |
| Windows | `GET /v1/windows`, `POST /v1/windows/arrange` (grid, cascade, resize) |
| Automation | `/v1/automation/recordings`, `/v1/automation/runs`, `/v1/automation/schedules` |
| Synchronizer | `POST /v1/synchronizer/start`, `/stop`, `/pause`, `/resume`, `/text` |
| Diagnostics | `GET /v1/profiles/{id}/logs`, `GET /v1/exit-codes`, `GET/POST /v1/support/bundle` |
| Events | `GET /v1/events` (WebSocket) |

The full list, with request and response schemas, is in `/openapi.json`.

## Opening a profile for automation

```bash
curl -X POST -H "X-Api-Key: $PASSKEEL_API_KEY" -H "Content-Type: application/json" \
  -d '{"headless": false}' \
  http://127.0.0.1:50325/v1/profiles/<id>/open
```

The answer includes an `automation` object:

```json
{
  "automation": {
    "browserWSEndpoint": "ws://127.0.0.1:50325/cdp/<session-token>/devtools/browser/<id>",
    "browserURL": "http://127.0.0.1:50325/cdp/<session-token>",
    "webDriverUrl": "http://127.0.0.1:50325/wd/<session-token>"
  }
}
```

Open options: `headless` (no window; pages see the same identity), `skipProxyCheck`, `offline`, `keepVisibleWhenCovered`. `GET /v1/profiles/{id}/automation` returns the same details while the profile is open.

The session token in these URLs is the credential: treat them like the API key.

| Tool | Connect with |
|---|---|
| Puppeteer | `puppeteer.connect({ browserWSEndpoint, defaultViewport: null })` |
| Playwright | `chromium.connectOverCDP(browserWSEndpoint)` |
| Selenium | `webdriver.Remote(command_executor=webDriverUrl, options=ChromeOptions())` |
| Other CDP clients | `browserURL` serves `/json/version`, `/json/list`, `/json/protocol`, `/json/new`, `/json/activate/<id>`, `/json/close/<id>` like Chrome |

For Selenium, PassKeel runs the chromedriver that matches the profile's engine version for you.

### What the bridge blocks

Standard Chrome DevTools Protocol for pages and targets works as usual. Commands that would change a profile's launch settings or close the browser behind PassKeel's back (such as `Browser.close`) answer "method not found", as Chrome does for unknown methods. Close profiles through `POST /v1/profiles/{id}/close` so they are saved and synced.

Teammates without the **export** permission on a profile get no automation connection for it.

## Events

`ws://127.0.0.1:50325/v1/events?key=<api key>` streams one JSON event per message: status changes, proxy errors, progress and synchronizer events. The app's own screens use the same stream.

## Errors

Errors answer `{"error": {"code": "...", "message": "..."}}` with an HTTP status:

| Status | Meaning |
|---|---|
| 400, 422 | Invalid request; `422 keel_exited` carries the browser's exit code, message and suggested fix |
| 401 | Missing or wrong API key |
| 403 | Not allowed by your plan, licence or team role |
| 404 | Not found |
| 409 | Conflict, e.g. `already_open` (with who has it), `not_open`, `busy` |
| 429 | Rate limited; retry after the number of seconds given |

`GET /v1/exit-codes` lists every browser exit code with its explanation.

## Next

Use the [Python or Node.js SDK](/docs/sdks) instead of raw HTTP, or see the [automation guide](/docs/automation).
