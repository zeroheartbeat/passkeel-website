---
title: 'Add mail accounts'
nav: 'Mail accounts'
slug: mails/accounts
description: 'Add Gmail, Yahoo, iCloud, Zoho, Outlook.com, Microsoft 365 and custom-domain mailboxes to PassKeel one at a time or many at once, send each through its own proxy and time zone, lock it with your PIN, and keep its settings in sync on your other computers.'
keywords: 'mail email mailbox add account add many import csv list imap smtp presets gmail app password yahoo icloud zoho fastmail gmx web.de custom domain proxy same proxy as a profile time zone sync push idle notifications plan limit sign in with microsoft outlook.com hotmail live microsoft 365 pin lock hide groups tags health sending limits'
---

Each **mail account** in [Mails](/docs/mails) works like a profile: it has its own name, colour, network and time zone, and you can lock it with your PIN or hide it.

## Add an account

1. Open **Mails** and choose **Add mail account**.
2. Type the **e-mail address**. PassKeel finds the mail servers by itself: it has presets for Gmail, Yahoo, iCloud, Zoho and other well-known providers, and looks up the settings of other domains.
3. Type the **password**. Most providers need an **app password** here (see below), not the password you sign in to their website with. Outlook.com and Microsoft 365 accounts don't ask for a password; see [Sign in with Microsoft](#sign-in-with-microsoft).
4. To use a proxy or a profile's network, open **More options** and choose the **network** and the **time zone** (see below). Then add the account.

PassKeel signs in before it saves anything. If the provider refuses, the message says why, and nothing is stored.

### App passwords

Gmail, Yahoo, AOL, iCloud, Zoho, Fastmail, GMX and others don't accept your normal password from a mail app. Create an app password in the provider's security settings and paste it into PassKeel:

| Provider | Where |
|---|---|
| Gmail | Google Account › Security › 2-Step Verification › App passwords (2-Step Verification must be on) |
| Yahoo, AOL | Account security › Generate app password |
| iCloud | appleid.apple.com › Sign-In and Security › App-Specific Passwords |
| Zoho, Fastmail | Security settings › App passwords |
| GMX, WEB.DE | Settings › POP3/IMAP: allow access; use your password or an app password |

### Sign in with Microsoft

**Outlook.com and Microsoft 365** don't allow password sign-in for mail apps. For them, PassKeel signs in on Microsoft's own page instead, and no password is stored in PassKeel.

- **Outlook.com, Hotmail or Live address:** Sign in with Microsoft is chosen for you.
- **Address on a domain of your own** at Microsoft 365: switch on **Sign in with Microsoft (Outlook.com, Microsoft 365)**.

1. Choose the network and time zone, then add the account.
2. Microsoft's sign-in page opens in a browser on the account's network. Sign in there.

Which browser opens:

- **The same proxy as a profile:** that profile.
- **A proxy:** a profile that uses the same proxy. If no profile uses it, PassKeel tells you. Give a profile the same proxy, or choose **The same proxy as a profile** on the account's **Network** tab.
- **Direct:** your normal browser.

After you sign in, mail works. The account settings show **Signed in with Microsoft**, and a button to sign in again if you ever need to. Some Microsoft 365 organisations switch off mail apps (IMAP); PassKeel then says so.

### Other servers

For a provider PassKeel doesn't know, open **Server settings** and type the IMAP and SMTP host, port and security (SSL/TLS or STARTTLS). Your provider's help pages list them. Unencrypted connections are only allowed to this computer (for example Proton Mail Bridge).

## Add many accounts at once

Choose **Add many** next to **Add mail account**:

1. Paste one account per line: **address, password**, and if you like a **name** and a **proxy**. Or choose **Open a CSV or text file**.
2. PassKeel checks the lines and shows how many accounts are ready and which lines it left out, and why (no e-mail address, no password, already there).
3. Choose **Add**. Each account is added in turn and shows **Added** or what went wrong. **Stop** stops adding; **Try the others again** retries the ones that didn't work.

PassKeel finds the mail servers of each account, as above. Accounts without a proxy connect directly from this computer. Accounts at Microsoft need Sign in with Microsoft, so add those one by one. For a provider whose servers PassKeel doesn't know, add the account by itself, where you can enter them.

## Network and time zone

Like a profile, each mail account can look like it's somewhere else. On the account's **Network** tab:

- **Connect through:** **Direct (this computer's connection)**, **A proxy** from your proxy library, or **The same proxy as a profile**. Every connection of the account goes this way: reading, sending, finding the servers, Sign in with Microsoft and the images in messages. If the proxy fails, PassKeel doesn't fall back to your own connection; the account waits and says why.
- **Check this account's IP** shows the address and location the mail server sees.
- **Time zone for sent mail:** the time shown in the *Date* line of the mail you send. Match it to the proxy's location.

PassKeel doesn't add its own name to the mail you send, and it greets the mail server with a neutral name rather than your computer's name.

A proxy that a mail account uses can't be deleted from the proxy library; PassKeel names the accounts that use it.

## Sync and privacy

On the **Sync and privacy** tab of an account:

| Setting | What it does |
|---|---|
| **Get new mail right away** | Keeps a connection open so new mail shows within seconds, where the server allows it. On by default. |
| **Check for new mail every** | How often PassKeel checks the other folders, and the inbox when the server doesn't allow the above. |
| **Keep mail on this computer for** | How much recent mail is kept offline (30 days to all). Older mail stays on the server. |
| **Remote images** | **Ask first** (recommended) or **Always show**, and the senders whose images always show. |
| **Read receipts** | **Ask me** (recommended), **Never send** or **Always send**. See [Read receipts](/docs/mails/reading-writing#read-receipts). |
| **Blocked senders** | Addresses or domains whose new mail goes to Junk. See [Blocked senders](/docs/mails/rules-contacts#blocked-senders). |
| **Mark messages as read when opened** | On by default. |
| **Notify me about** | **All new mail**, **Only from people I write to**, or **Nothing**, with quiet hours. |
| **Only on this computer** | Don't sync this account, or its password, to your other computers. |

## Lock and hide

In the account's settings, **Lock with PIN** locks a mail account with your account PIN, as for [profiles](/docs/profiles/protection). A locked account shows **This mail account is locked** until you enter the PIN, and its mail isn't included in **All inboxes** or **Sign-in codes** until then. After a right PIN, PassKeel doesn't ask again for 5 minutes.

**Hide this mail account** hides it the way a [hidden profile](/docs/profiles/protection) is hidden, until your PIN is entered.

## Organise many accounts

- **Organize** tab: give an account a **group** (the same groups as your profiles) and **tags**. An account that uses a profile's proxy is also in that profile's group and carries its tags, unless you give it its own.
- **Groups and tags** in the Mails sidebar: each group and tag opens an "All inboxes" of just those accounts.
- **Saved views:** the **+** in the sidebar, or **Save this view…** in the list's menu, saves a list over the accounts, groups or tags you choose (with folder, unread, flagged, attachments, from, sent to and words). Saved views are kept on this computer.
- **Account health** lists the accounts that need attention (a refused sign-in, mail that couldn't be sent, an account close to its sending limit) with **Open settings** and **Check all now**.
- **Remind me if I haven't opened it in…** (Organize tab): some providers close accounts that nobody opens. PassKeel reminds you with a Windows notification, and **Open now** opens the account and its profile.
- **Plus addresses and aliases:** give each site its own address (`name+shop@…`) where the provider delivers them; **Show its mail** lists the mail that came to it.

The command palette (<kbd>Ctrl</kbd>+<kbd>K</kbd>) finds mail accounts, folders, saved views and Mails commands too.

## On your other computers

While you're signed in to PassKeel, each mail account's settings sync to your other computers, encrypted on this computer with your account key, like profiles. That includes the sign-in password (or the Microsoft sign-in) and the account's proxy, so the account works there straight away. The mail itself is not synced through PassKeel: each computer reads it from the mail server.

Removing a mail account removes it from your other computers too, and deletes this computer's copy of its mail. The mail on the server is not touched.

## Plan limits

Mail accounts count separately from profiles: Free 2, Solo 10, Pro 50, Team 200, Scale 1,000. **Account › Plan and billing** shows how many you use.

## Sending limits

Mails is for mailboxes you're entitled to use, and there is no mail merge. To keep it from being used for bulk mail, each mail account can send:

| Limit | |
|---|---|
| Messages an hour | 200 |
| Recipients per message | 100 |
| Recipients in 24 hours | 500 (100 on Free) |

The limits count across all your computers, and across the people a mail account is shared with. When you reach one, PassKeel says when you can send again. Your mail provider has its own limits too. See the [acceptable use policy](/aup).
