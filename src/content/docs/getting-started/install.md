---
title: 'Install PassKeel'
nav: 'Install'
slug: getting-started/install
description: 'System requirements, installing PassKeel from the Microsoft Store or with winget, moving from the setup version, the background service, updates, where your data lives and how to uninstall.'
keywords: 'install microsoft store winget msstore 9NVJFL3XC41F setup move migrate uninstall update requirements windows 10 11 tray background service startup data folder'
---

## System requirements

| | |
|---|---|
| Operating system | Windows 10 (version 2004 or later) or Windows 11, 64-bit (x64) |
| Memory | Plan for about 600 MB per open profile; 16 GB lets you keep many open |
| Disk | About 1 GB for the app and its browser, plus your profiles |
| Network | An internet connection for sign-in, licence checks and sync |
| Graphics | A graphics driver is recommended. Computers without one (virtual machines, Remote Desktop sessions) work with software rendering, more slowly |

macOS and Linux versions are planned, with no date yet.

## 1. Get PassKeel from the Microsoft Store

PassKeel is in the Microsoft Store. Choose the **Download from the Microsoft Store** badge on the [download page](/download), then **Get** (or **Install**) in the Store. Microsoft signs the app, so Windows installs it without warnings, and the Store keeps it up to date.

You can also search the Store app for **PassKeel**, or install it from a terminal (PowerShell or Command Prompt) with winget:

```powershell
winget install --id 9NVJFL3XC41F --source msstore
```

The first time you use the Microsoft Store source, winget may ask you to accept its terms and the app's agreement: answer **Y**.

## 2. What gets installed

One install gives you the app, its background service and the Keel browser, so you need nothing else. PassKeel installs for your Windows user only and needs **no administrator rights**. You don't need the Visual C++ Redistributable.

The app's window uses WebView2, which comes with Windows 11 and up-to-date Windows 10. If the window stays blank on an older Windows 10, install the **WebView2 Runtime** from Microsoft, then open PassKeel again.

## 3. Open PassKeel

Open **PassKeel** from the Start menu (or choose **Open** in the Store).

## 4. First start

PassKeel opens on the sign-in page. Behind the scenes it prepares its browser the first time; if you see "Getting the browser ready… You can create profiles in a moment.", wait a few seconds.

Continue with [Create your account and sign in](/docs/getting-started/account).

## The background service and the tray icon

PassKeel has two parts:

- the **app window**, where you manage profiles, and
- the **background service**, which runs your profiles, the [local API](/docs/local-api) and automation.

Closing the window doesn't close your profiles: PassKeel keeps an icon in the notification area (tray). Click it, or choose **Open PassKeel** from its menu, to bring the window back.

- The background service **starts when you sign in to Windows** (on by default), so scripts can use the local API before you open the window. To turn that off or on, use Windows **Settings > Apps > Startup** and the switch for **PassKeel background service**.
- **Quit PassKeel** in the tray menu closes the app and its service. Browser windows that are open stay open.
- **Quit PassKeel completely** (Settings > Diagnostics > Background service) first closes every open profile, saving it, then stops the service.

If the window shows "PassKeel isn't running. Your profiles are safe.", choose **Start PassKeel**.

## Updates

The Microsoft Store updates PassKeel automatically, in the background. To get a new version right away, open the Microsoft Store, go to **Library** (or **Downloads**) and choose **Get updates**. With winget: `winget upgrade --id 9NVJFL3XC41F`.

An update keeps your profiles, settings and sign-in. If PassKeel is running when an update arrives, Windows finishes it once PassKeel isn't running, for example after you choose **Quit PassKeel** in the tray menu, or at your next Windows sign-in.

The browser has its own updates under **Settings > Browser**. See [Keel Browser and the engine](/docs/keel-browser#the-engine-inside-passkeel).

## Where your data lives

Everything PassKeel stores on your computer is in `%LOCALAPPDATA%\PassKeel`: the profiles database, each profile's browser data, the installed browser versions, logs and settings. **Settings > Data and storage** shows the **Data folder**, **Profiles folder** and **Logs folder**, each with **Show folder**.

Passwords and keys on your computer (proxy passwords, your sign-in) are protected with Windows data protection, tied to your Windows account.

<div class="pk-note pk-tip">

Advanced: set the `PASSKEEL_DATA_DIR` environment variable before PassKeel starts to keep its data in another folder, for example on a larger drive.

</div>

## Uninstall

Use **Settings > Apps > Installed apps > PassKeel > Uninstall** in Windows, or right-click PassKeel in the Start menu and choose **Uninstall**. With winget: `winget uninstall --id 9NVJFL3XC41F`.

<div class="pk-note pk-warning">

Before you uninstall, make sure every profile you want to keep is synced to your account. Uninstalling can remove PassKeel's data on this computer, including profiles kept **Only on this computer**.

</div>

- Synced profiles stay in your account. Install PassKeel again, sign in, and they come back.
- To remove synced profiles from the cloud too, see [Delete your account](/docs/account/privacy#delete-your-account).
- A folder set with `PASSKEEL_DATA_DIR` is yours: uninstalling never deletes it.

## Moving from the setup version

Before PassKeel was in the Microsoft Store, it came as a setup program (`PassKeel-<version>-setup.exe`). That version doesn't update itself to the Store version. To move over and keep your profiles:

1. **Open the setup version and sign in to your own account.** If several PassKeel accounts use this Windows user, sign in to yours first: profiles on the computer that aren't linked to an account yet go to the account that is signed in.
2. **Let sync finish.** Sync is on by default while you are signed in. Wait until no profile is still uploading. Profiles kept **Only on this computer** aren't uploaded; they stay in the data folder (next step), but if you want a copy in your account, turn sync on for them now and let it finish.
3. **Quit PassKeel**: right-click the tray icon and choose **Quit PassKeel**.
4. **Uninstall the setup version**: **Settings > Apps > Installed apps > PassKeel > Uninstall**. Leave **Delete the application data** **off** (it is off by default). The Store version is a separate app, but it reads the same data folder, `%LOCALAPPDATA%\PassKeel`, so it finds the profiles the setup version left there.
5. **Install PassKeel from the Microsoft Store** (see [step 1](#1-get-passkeel-from-the-microsoft-store)).
6. **Open PassKeel and sign in** with the same account. Your profiles are in the list, and your synced profiles come back in any case: those that aren't on this computer download when you open them.

<div class="pk-note pk-info">

Don't keep both versions installed. They share one data folder and only one background service can run at a time, so the second one would use the first one's service, or not start at all.

</div>
