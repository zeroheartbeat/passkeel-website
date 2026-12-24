# PassKeel blog plan

The owner asked (11 Dec 2026) for a new post every 6 hours, from different perspectives, so that both
businesses and individual users find PassKeel. This file is the queue and the rules. Each run takes the
first unchecked topic, alternating business and individual audiences, writes it, publishes it, and ticks
it here with the date and slug. Add new topics at the end of the right list when the queue runs low.

## Rules for every post

- **True to the product.** Every feature, button label and behaviour must match PassKeel as it ships
  (the version on the Microsoft Store listing). Check names and behaviour in the docs (`src/content/docs`) or the
  app source (`E:\Personal\projects\passkeel-dev`) before writing them. Quote UI labels exactly. If unsure,
  leave it out.
- **No invented facts.** No made-up statistics, customers, testimonials, quotes or case studies. Say
  "for example" scenarios, not "one of our customers". Prices and plans only as on the site's pricing page.
- **Legitimate uses only.** Separate accounts the user is entitled to have, client work, testing,
  privacy. Never suggest evading bans, platform limits, fraud detection, or a site's terms. Where a
  platform restricts multiple accounts (marketplaces, ad networks), say to follow its rules.
- **Honest limits.** Say what PassKeel doesn't do (e.g. it isn't a VPN; a fingerprint can't make anyone
  anonymous on its own).
- **Words.** Never write "Delta1", "preview", "trial" or "beta". The company is Vanguard Systems Group LLC.
  Plain, friendly English; short sentences; no hype ("revolutionary", "game-changer").
- **Shape.** 900-1,500 words. Front matter: `title`, `description` (one or two sentences, under 160
  characters where possible), `date` (today), `tags` (reuse existing tags). A clear intro saying who it's
  for, `##` sections, a short "Getting started" at the end pointing to /download (the Microsoft Store).
  Link 2-4 related posts or docs pages with site-relative links (`/blog/<slug>`, `/docs/<path>`).
- **Languages.** Write the English post in `src/content/blog/<slug>.md`, then the same post in German
  (formal "Sie"), French and Spanish in `src/content/blog/{de,fr,es}/<slug>.md`, same slug and front matter
  shape. App labels stay in English, as the app shows them.
- **Publish.** Work in the worktree `E:\keel-bench\site-blog` (branch `blog-runs`): `git fetch` and
  `git reset --hard origin/main` first, then write, `npm run build`, `npm run check:links` (0 broken),
  commit as `Keel Dev <keel@localhost>` with the co-author line, `git push origin HEAD:main`. The push
  deploys the site and cross-posts the English post to dev.to and Hashnode (`crosspost.yml`). Check the
  live `https://passkeel.com/blog/<slug>/` answers 200.

## Business topics

- [x] Social media agencies: one profile per client account, sharing with the team without sharing passwords (2026-12-12, social-media-agency-client-profiles)
- [x] Moving from GoLogin, Dolphin Anty or Octo Browser: what imports and what to check afterwards (2026-12-12, moving-from-gologin-dolphin-anty-octo)
- [x] When an employee leaves: transferring their profiles instead of losing the accounts (2026-12-13, when-an-employee-leaves)
- [x] QA and web testing: locales, time zones and screen sizes in separate profiles, driven by the Local API (2026-12-13, qa-testing-locales-time-zones-screens)
- [x] PPC and ad operations: checking how ads look from a client's country with a matching proxy (within ad-network rules) (2026-12-15, ppc-checking-ads-from-a-clients-country)
- [x] E-commerce brands running separate stores per region or brand, and following each marketplace's account rules (2026-12-17, ecommerce-separate-stores-per-brand-or-region)
- [x] A security checklist for IT: where profile data lives, what is encrypted, PIN, sign-out, telemetry (2026-12-19, it-security-checklist-for-passkeel)
- [x] Customer support teams that sign in to many client consoles (2026-12-21, support-teams-many-client-consoles)
- [x] Market and price research across regions without mixing cookies (2026-12-23, market-price-research-across-regions)
- [ ] Choosing a plan for a team: what every plan includes and when to move up
- [ ] Onboarding a new team member in one morning: their own account, two-step sign-in, the right role, shared profiles
- [ ] Shared client mailboxes in Mails: a team reads and answers without anyone sharing the mailbox password
- [ ] Responsible cold outreach with Outreach: your own verified domain, sending limits, replies and unsubscribes
- [ ] Operations teams: taking repetitive browser chores off people with the recorder and schedules
- [ ] Remote teams across time zones: hand-over, "Open elsewhere" and who has which profile open

## Individual topics

- [x] No PIN again for 5 minutes: what changed in PassKeel 2.1.4 and how it stays safe (2026-12-11, pin-once-for-five-minutes)
- [x] Keeping personal and work browsing apart on one laptop (2026-12-12, work-and-personal-on-one-laptop)
- [x] Freelancers with several clients' Google and Microsoft accounts (2026-12-12, freelancer-client-google-microsoft-accounts)
- [x] Browser profiles vs Chrome profiles vs Firefox containers: what is actually separated (2026-12-13, profiles-vs-chrome-profiles-vs-firefox-containers)
- [x] What a browser fingerprint is, in plain words, and what isolation can and can't do for privacy (2026-12-14, browser-fingerprint-in-plain-words)
- [x] One family PC: lock and hide profiles so each person's accounts stay theirs (2026-12-16, one-family-pc-separate-profiles)
- [x] Creators managing several brand channels without signing in and out (2026-12-18, creators-several-brand-channels)
- [x] Lost or replaced laptop: getting every profile back on a new computer (2026-12-20, lost-or-replaced-laptop)
- [x] Travelling: keeping your usual logins working without new-device alerts every day (2026-12-22, travelling-keep-your-usual-logins)
- [x] Your first 10 minutes with PassKeel: install from the Store, first profile, first proxy (2026-12-24, first-10-minutes-with-passkeel)
- [ ] Helping a parent with their online accounts, with their permission: a shared profile instead of their password
- [ ] Job hunting: one profile for job sites and applications, kept apart from your current work accounts
- [ ] Students: university, part-time job and personal accounts in separate profiles
- [ ] Securing your own PassKeel account: two-step sign-in, recovery codes and signing out old computers
- [ ] Hobby web developers: checking your own site in another language and time zone without changing your PC

## Published

(newest first: date, audience, slug)

- 2026-12-24, individual, first-10-minutes-with-passkeel
- 2026-12-23, business, market-price-research-across-regions
- 2026-12-22, individual, travelling-keep-your-usual-logins
- 2026-12-21, business, support-teams-many-client-consoles
- 2026-12-20, individual, lost-or-replaced-laptop
- 2026-12-19, business, it-security-checklist-for-passkeel
- 2026-12-18, individual, creators-several-brand-channels
- 2026-12-17, business, ecommerce-separate-stores-per-brand-or-region
- 2026-12-16, individual, one-family-pc-separate-profiles
- 2026-12-15, business, ppc-checking-ads-from-a-clients-country
- 2026-12-14, individual, browser-fingerprint-in-plain-words
- 2026-12-13, business, qa-testing-locales-time-zones-screens
- 2026-12-13, individual, profiles-vs-chrome-profiles-vs-firefox-containers
- 2026-12-13, business, when-an-employee-leaves
- 2026-12-12, individual, freelancer-client-google-microsoft-accounts
- 2026-12-12, business, moving-from-gologin-dolphin-anty-octo
- 2026-12-12, individual, work-and-personal-on-one-laptop
- 2026-12-12, business, social-media-agency-client-profiles
- 2026-12-11, individual, pin-once-for-five-minutes
