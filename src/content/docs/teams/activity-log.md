---
title: 'Team audit log and activity log'
nav: 'Audit and activity logs'
slug: teams/activity-log
description: 'The team audit log shows who invited, shared, transferred and changed roles. The activity log shows what was done on this computer, including by scripts.'
keywords: 'audit log activity log history who did what export csv json team events security log'
---

PassKeel keeps two logs.

## The team audit log

**Team > Audit log** lists what happened in a team. Only **owners and admins** can see it.

Each entry says **What** happened, on which **Computer**, and **When**. It records:

- the team being created or renamed,
- invitations sent, cancelled or declined; members joining, leaving or being removed; role changes,
- team keys given to members and replaced,
- the team being handed to a new owner,
- profiles and groups shared or unshared, and permission changes,
- transfers offered, received or sent, and profiles moved in or out of the team.

Search the log, or **Export as CSV** to keep a copy or analyse it elsewhere. The app shows the newest 200 entries.

Our servers also record, for the team, which computer and network address took and released each profile's lock, so owners can resolve "who had it open?" questions with support.

![The team audit log listing who shared a profile, changed a role, invited someone and created the team, with times and computers.](../../../assets/shots/app/team-audit.webp)

## The activity log on this computer

**Settings > Activity log** lists "what was done on this computer": profiles opened and closed (by you in the app or by a script through the API), cookies exported, API keys created or deleted, settings changed, support bundles created, and more. Filter by area and period.

- It's kept on this computer only; it isn't synced or uploaded.
- "The list shows the newest 5,000 entries; older ones stay in the log file."
- Export it as CSV or JSON.

<div class="pk-note pk-tip">

The activity log shows whether an action came from the app or from a script. If several scripts use the local API, give each its own [API key](/docs/local-api#api-keys) with a clear label, so you can revoke one tool without stopping the others.

</div>

![The activity log listing recent events such as profiles opened by the app or a script, cookies exported and an API key created.](../../../assets/shots/app/activity-log.webp)
