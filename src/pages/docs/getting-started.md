---
layout: ../../layouts/DocsLayout.astro
title: Getting started
description: Install PassKeel, create your account, add proxies and open your first profile.
---

## 1. Install

1. [Download PassKeel for Windows](/download) (Windows 10 or 11, 64-bit).
2. Run the installer. It installs for your Windows user only and needs no administrator rights. The app, its background service and the Keel browser engine come in the one setup.
3. Start PassKeel. It keeps a small background service running so profiles and automation keep going when you close the window. To stop everything, use **Quit PassKeel completely**.

## 2. Create your account

Every user, Free included, has a PassKeel account. On the sign-in page choose **Create account**, enter your e-mail address and a password, and tick the box to accept the [usage policy](/aup). With e-mail verification on, you get a link to confirm your address; then sign in.

- Turn on **two-step sign-in** (an authenticator app, TOTP) under Account > Security.
- Forgot your password? Choose **Forgot password?** on the sign-in page; we e-mail a single-use link. Your synced profiles stay usable after the reset.

## 3. Add proxies

Open **Proxies** and choose **Add proxy**:

- **One proxy…**: paste an address and PassKeel fills in the fields. Give it a name you will recognise.
- **Paste a list…**: one proxy per line. PassKeel shows a preview of each line before importing.

Accepted formats (HTTP, HTTPS or SOCKS5):

```
203.0.113.7:1080
203.0.113.7:1080:user:pass
user:pass@203.0.113.7:1080
socks5://user:pass@203.0.113.7:1080
```

Then **Check** a proxy to see whether it works, its exit IP, country, city, network operator and latency. The location database downloads itself the first time it is needed.

> Tip: use an IP address rather than a host name for the proxy server where you can; a host name costs one local DNS lookup when the profile starts.

## 4. Create a profile

Choose **New profile**. Only the name is required:

- **Device**: Windows or macOS identity (defaults to this computer's system).
- **Proxy**: pick one from your library, or paste a new one.
- **Group** and **tags** to organise.

**Create and open** (or press Enter) creates the profile and opens it. PassKeel generates a complete, consistent set of settings for it: user agent and Client Hints matching the browser version, screen, GPU, fonts, and time zone, languages and geolocation from the proxy's location.

Other ways to create profiles:

- **From template**: save a profile's setup as a template and create many from it.
- **Import**: from a CSV or Excel file, or from another multi-profile app's export (name, proxy, cookies, start pages, notes).

## 5. Open, work, close

- **Open** starts the profile in its own browser window, named after the profile. Before it opens, PassKeel checks the proxy; if the check fails, the profile doesn't open unless you choose **Open without proxy check**.
- Profiles continue where they left off, with their tabs.
- **Close** saves the profile; if you are signed in, it then syncs.

If a profile can't open, PassKeel shows why and how to fix it (for example **Fix it for me** for invalid settings, or **Edit proxy**).

## 6. Use it on another computer

Install PassKeel on the other computer and sign in with the same account. Sync is on by default while you are signed in, so your profiles appear there. If a profile is open on your first computer when you open it on the second, it is saved, uploaded and closed there first.

To keep a profile off the cloud, set it to **Only on this computer** in its editor.

## 7. Next steps

- Edit a profile's **Fingerprint**, **Proxy & network**, **Cookies**, **Extensions**, **Access** and **Security** tabs.
- Lock sensitive profiles with your account PIN (Security tab).
- Invite your team: **Team > Invite people** (Team plan).
- Automate: read the [local API reference](/docs/local-api) and the [automation guide](/docs/automation).
