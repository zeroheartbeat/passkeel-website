---
title: 'Create your account and sign in'
nav: 'Account and sign-in'
slug: getting-started/account
description: 'Create your PassKeel account, confirm your e-mail address, sign in, turn on two-step sign-in and reset a forgotten password.'
keywords: 'sign up register create account login sign in verification e-mail confirm link two-step 2fa totp authenticator forgot password reset'
---

Everyone who uses PassKeel has a PassKeel account, Free plan included. The account holds your plan, lets you sync profiles between computers and share them with a team. You can create it on [passkeel.com/account](/account) before you download anything, or inside the app; it's the same account either way.

## Create an account on passkeel.com

1. Open [your account page](/account), or choose a plan on [Pricing](/pricing) (**Choose Solo**, **Create free account** and so on). The page opens on **Create account**.
2. Enter your **E-mail address** and a **Password**. The same meter as in the app shows how strong it is (see [Password rules](#password-rules)).
3. Read the usage policy (**Read** shows it in place) and tick **I agree to the Usage policy**.
4. Choose **Create account**. The page shows **Check your inbox**.
5. Open the link in the e-mail and choose **Confirm my e-mail address**. If the page you signed up on is still open, it signs you in by itself; otherwise the link's page asks for your password.
6. If you chose a paid plan, you go straight on to Polar's secure checkout. On Free (or with no plan chosen) you see **Your account is ready** with **Download PassKeel**.

Then install PassKeel and sign in with the same e-mail address and password. The first time you sign in on a computer, the app may ask you to accept the usage policy once more.

<div class="pk-note pk-info">

Your encryption keys are made in your browser, with the same code the app uses (compiled to WebAssembly). Your password and keys never leave the page; the server receives exactly what the app would send. Sync, sharing, teams and **Forgot password?** work the same as for an account made in the app.

</div>

## Create an account in the app

1. Start PassKeel. It opens on the sign-in page. (Already created your account on passkeel.com? Just sign in.)
2. Under "New to PassKeel?", choose **Create a free account**. The page is titled **Create your PassKeel account**. The Free plan needs no card.
3. Enter your **E-mail** address and a **Password**.
4. Read the usage policy (**Read** shows it in place) and tick **I agree to the Usage policy**.
5. Optional: under **More options**, change the **Computer name** that your other computers and teammates will see.
6. Choose **Create account**.

If the button stays disabled, the line under it says why: "Enter your e-mail address.", "Choose a password.", "Choose a stronger password." or "Agree to the Usage policy to continue."

### Password rules

Your password needs at least 8 characters and must be hard to guess. A meter shows its strength: **Too short**, **Too weak**, **Weak**, **Good**, **Strong**. You need at least **Good**.

<div class="pk-note pk-tip">

Several unrelated words make a long, strong password that's easy to remember. Better still, let your password manager create one.

</div>

Addresses at reserved or test domains (such as `example.com` or `.test`) are refused.

## Confirm your e-mail address

After **Create account** you see **Check your inbox**: "We sent a confirmation link to *your address*."

1. Open the e-mail from PassKeel and choose the link, then **Confirm my e-mail address** on the page that opens. The link is valid for 48 hours.
2. Keep the PassKeel window open: it notices the confirmation within a few seconds, shows "E-mail confirmed. Signing you in…" and signs you in.

If the e-mail doesn't arrive:

- Check your spam folder, then choose **Resend e-mail**. You can resend after 30 seconds, then after a minute.
- Typed the address wrong? Choose **Use a different e-mail**.
- If you read your e-mail on another device, choose **Link won't open on this computer?**, paste the link from the e-mail and choose **Confirm**.

## Sign in

On the sign-in page enter your e-mail address and password and choose **Sign in**. If two-step sign-in is on, PassKeel then asks for the 6-digit **Authentication code** from your authenticator app.

When you're signed in for the first time on a computer:

- PassKeel adds the profiles you synced from your other computers. They appear in the list straight away; each one's files download the first time you open it.
- Your plan's limits apply on this computer too.

Sessions last 30 days, after which you sign in again. You can see and end sessions under **Account > Computers**; see [Account security](/docs/account/security#computers-and-sessions).

<div class="pk-note pk-info">

PassKeel needs to reach its service every few days to confirm your plan. If it can't for 72 hours, it stops opening and creating profiles until you're back online. Everything else, including your data, stays as it is. See [Offline use](/docs/sync/how-it-works#offline-use).

</div>

## Turn on two-step sign-in

Two-step sign-in asks for a code from your phone each time you sign in on a computer, so a stolen password alone isn't enough. We recommend it for every account, and especially for team owners and admins.

1. Open **Account** and find **Two-step sign-in** under **Security**. Choose **Set up**.
2. Scan the QR code with an authenticator app (1Password, Google Authenticator, Microsoft Authenticator and others). If you can't scan it, choose **Can't scan it? Enter this key instead:** and type the key into the app.
3. Enter the **6-digit code** the app shows and choose **Turn on**.
4. Save the 10 **recovery codes** PassKeel shows, then choose **I've saved them**. They are shown only once.

Details, including how recovery codes work today: [Account security](/docs/account/security#two-step-sign-in).

## Forgot your password?

1. On the sign-in page, choose **Forgot password?** next to the password field.
2. Enter the address you signed up with and choose **Send reset link**.
3. Open the link in the e-mail (it works once and expires in an hour), choose a new password, and enter your two-step code if that's on.
4. Sign in in the app with the new password.

Your synced profiles are kept. Every computer is signed out and needs the new password. Details: [Password and reset](/docs/account/security#reset-a-forgotten-password).

## Sign out

Choose **Sign out** at the bottom of the menu. Your profiles stay on this computer but are hidden until you sign in again, and anyone who signs in here with another account can't see them. On a shared computer, tick **Also remove this account's profiles from this computer**; see [Sign out of a computer](/docs/account/security#sign-out-of-this-computer).

## Next

[Create your first profile](/docs/getting-started/first-profile).
