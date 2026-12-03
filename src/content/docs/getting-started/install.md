---
title: 'Install PassKeel'
nav: 'Install'
slug: getting-started/install
description: 'System requirements, checking the installer''s SHA-256, the Windows SmartScreen warning, the background service, updates, where your data lives and how to uninstall.'
keywords: 'install installer setup exe smartscreen sha-256 hash checksum uninstall update requirements windows 10 11 tray background service data folder'
---

## System requirements

| | |
|---|---|
| Operating system | Windows 10 or Windows 11, 64-bit (x64) |
| Memory | Plan for about 600 MB per open profile; 16 GB lets you keep many open |
| Disk | About 1 GB for the app and its browser, plus your profiles |
| Network | An internet connection for sign-in, licence checks and sync |
| Graphics | A graphics driver is recommended. Computers without one (virtual machines, Remote Desktop sessions) work with software rendering, more slowly |

macOS and Linux versions are planned, with no date yet.

## 1. Download

Get the installer from the [download page](/download). It is one file, about 220 MB, named like `PassKeel_<version>_x64-setup.exe`. It contains the app, its background service and the Keel browser, so you need nothing else.

## 2. Check the file (optional, recommended)

The download page shows the installer's **SHA-256**. To compare, open PowerShell in your Downloads folder and run:

```powershell
Get-FileHash .\PassKeel_0.2.0_x64-setup.exe -Algorithm SHA256
```

The `Hash` it prints must equal the one on the download page, letter for letter (case doesn't matter). If it doesn't, delete the file and download it again.

## 3. Run the installer

Double-click the file. The installer works for your Windows user only, so it needs **no administrator rights** and shows no UAC prompt.

### If Windows SmartScreen warns you

Our installer is not code-signed yet, so Windows may show **"Windows protected your PC"** for a new download. After checking the SHA-256:

1. Choose **More info**.
2. Check that the file name is the one you downloaded.
3. Choose **Run anyway**.

<div class="pk-note pk-warning">

Only do this for a file whose SHA-256 matches the download page. If anything about the file looks wrong, don't run it and [tell us](/support).

</div>

If WebView2 (a Windows component the app's window uses) is missing, which is rare on Windows 10 and 11, the installer downloads it, so keep the internet connection on during setup.

You don't need the Visual C++ Redistributable: PassKeel doesn't depend on it.

## 4. First start

PassKeel opens on the sign-in page. Behind the scenes it prepares its browser the first time; if you see "Getting the browser ready… You can create profiles in a moment.", wait a few seconds.

Continue with [Create your account and sign in](/docs/getting-started/account).

## The background service and the tray icon

PassKeel has two parts:

- the **app window**, where you manage profiles, and
- the **background service**, which runs your profiles, the [local API](/docs/local-api) and automation.

Closing the window doesn't close your profiles: PassKeel keeps an icon in the notification area (tray). Click it, or choose **Open PassKeel** from its menu, to bring the window back.

- **Start PassKeel when Windows starts** (Settings, on by default) starts the service when you sign in to Windows. Keep it on if scripts use the local API.
- **Quit PassKeel** in the tray menu closes the app and its service. Browser windows that are open stay open.
- **Quit PassKeel completely** (Settings > Diagnostics > Background service) first closes every open profile, saving it, then stops the service.

If the window shows "PassKeel isn't running. Your profiles are safe.", choose **Start PassKeel**.

## Updates

PassKeel checks for updates shortly after it starts and then once a day. A new version downloads in the background and is verified; nothing is installed until you choose **Restart and update**. Updating closes open profiles (saved) and restarts PassKeel. If a new version fails to start, PassKeel goes back to the previous one by itself, and your profiles and data are unchanged.

The browser has its own updates under **Settings > Browser**. See [Keel Browser and the engine](/docs/keel-browser#the-engine-inside-passkeel).

## Where your data lives

Everything PassKeel stores on your computer is in `%LOCALAPPDATA%\PassKeel`: the profiles database, each profile's browser data, the installed browser versions, logs and settings. **Settings > Data and storage** shows the **Data folder**, **Profiles folder** and **Logs folder**, each with **Show folder**.

Passwords and keys on your computer (proxy passwords, your sign-in) are protected with Windows data protection, tied to your Windows account.

<div class="pk-note pk-tip">

Advanced: set the `PASSKEEL_DATA_DIR` environment variable before PassKeel starts to keep its data in another folder, for example on a larger drive.

</div>

## Uninstall

Use **Settings > Apps > Installed apps > PassKeel > Uninstall** in Windows.

- If PassKeel is running, the uninstaller asks "PassKeel is open. Close it and continue?". Answering **No** stops the uninstall and changes nothing.
- **Delete the application data** is **off** by default, so your profiles stay on the computer and come back if you reinstall. Tick it to remove them.
- Synced profiles stay in your account either way. To remove them from the cloud too, see [Delete your account](/docs/account/privacy#delete-your-account).

For silent installs, the uninstaller accepts `/S`, and `/S /DELETEDATA` also removes the data. A folder set with `PASSKEEL_DATA_DIR` is never deleted by the uninstaller.
