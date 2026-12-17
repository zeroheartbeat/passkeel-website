---
layout: ../layouts/LegalLayout.astro
title: Cookie policy
description: Cookies and browser storage used on passkeel.com.
updated: 17 December 2026
---

This policy covers the **passkeel.com website**. The PassKeel app is covered by the [privacy policy](/privacy) and the [telemetry](/telemetry) page.

## What this website stores

| Name | Type | Purpose | Lasts |
|---|---|---|---|
| `d1_vid` | First-party cookie and local storage | A random visitor ID, so we can tell new from returning visitors and link a visit to a download. Set by this site only. | 1 year |
| `d1_fp`, `d1_fpd`, `d1_fp_ts` | Local storage | A pseudonymous device label computed in your browser (from screen, time zone, language, graphics and similar values) and its readable summary, sent with download records to tell devices apart and spot abuse. Not your identity; it changes over time. | Recomputed about monthly |
| `pk_consent` | Local storage | Remembers your answer to the analytics notice, if one is shown. | Until you clear it |
| `pk_ref` | Session storage | Only when you arrive from a link in one of our e-mails: the link's reference, so the pages you view during that visit are counted for that e-mail. Nothing is stored for other visits. No IP address is recorded. | Until you close the tab |

When you click a **Download from the Microsoft Store** badge or a winget command's **Copy** button (for PassKeel or Keel Browser), the website sends a download record (product, Store badge or winget command, platform, and the values above) to our download log.

## Analytics

This site uses **Google Tag Manager** (container `GTM-WNSFJRQ8`) to run Google Analytics, and **Microsoft Clarity** (project `zoqq7unzxe`) to see how pages are used. A notice asks for your consent first, and **nothing loads unless you click Accept**: no Google or Microsoft script is fetched and no analytics cookie is set before that. If you accept, these services may set their cookies, for example:

| Name | Set by | Purpose | Lasts |
|---|---|---|---|
| `_ga`, `_ga_<id>` | Google Analytics (via Tag Manager) | Count visits and see which pages help people | Up to 2 years |
| `_clck`, `_clsk` | Microsoft Clarity | Recognise a returning visitor and group page views into a session, so we can see where pages confuse people (clicks, scrolling and anonymised session replays; text you type into forms is masked) | Up to 1 year (`_clsk`: 1 day) |

When you accept, download clicks are also recorded as an analytics event (product and the page you clicked on). To change your mind, clear this site's data in your browser; the notice then appears again.

Clarity is never loaded on the [fingerprint check](/fingerprint-check), which loads no analytics at all, or on pages that show your account details (account, manage subscription, thank-you and admin pages). Microsoft's handling of Clarity data is described in the [Microsoft Privacy Statement](https://privacy.microsoft.com/privacystatement).

## Your choices

You can delete cookies and site data in your browser's settings at any time, or block them. The site works without them; download records are then sent without a visitor ID or device label.
