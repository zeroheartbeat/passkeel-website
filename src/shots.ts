// Real screenshots of the PassKeel app (test mocks, generic data: example.com addresses, documentation-range
// IPs) and of the Keel browser. Pages refer to semantic keys; files live in src/assets/shots/{app,keel}.
import type { ImageMetadata } from 'astro';
import profilesLight from './assets/shots/app/profiles-light.webp';
import profilesDark from './assets/shots/app/profiles-dark.webp';
import profilesGroupDark from './assets/shots/app/profiles-group-dark.webp';
import newProfile from './assets/shots/app/new-profile.webp';
import newProfileDetail from './assets/shots/app/new-profile-detail.webp';
import editorGeneral from './assets/shots/app/editor-general.webp';
import editorProxy from './assets/shots/app/editor-proxy.webp';
import editorProxyDetail from './assets/shots/app/editor-proxy-detail.webp';
import editorFingerprint from './assets/shots/app/editor-fingerprint.webp';
import fingerprintDetail from './assets/shots/app/editor-fingerprint-detail.webp';
import editorCookies from './assets/shots/app/editor-cookies.webp';
import editorExtensions from './assets/shots/app/editor-extensions.webp';
import editorAccess from './assets/shots/app/editor-access.webp';
import editorSecurity from './assets/shots/app/editor-security.webp';
import editorJson from './assets/shots/app/editor-json.webp';
import proxies from './assets/shots/app/proxies.webp';
import proxiesDark from './assets/shots/app/proxies-dark.webp';
import proxyDialog from './assets/shots/app/proxy-add.webp';
import proxyDialogDetail from './assets/shots/app/proxy-add-detail.webp';
import proxyEdit from './assets/shots/app/proxy-edit.webp';
import syncStatus from './assets/shots/app/sync-progress.webp';
import versions from './assets/shots/app/sync-versions.webp';
import versionsDetail from './assets/shots/app/sync-versions-detail.webp';
import conflict from './assets/shots/app/sync-conflict.webp';
import handover from './assets/shots/app/handover.webp';
import team from './assets/shots/app/team-members.webp';
import teamAudit from './assets/shots/app/team-audit.webp';
import teamInvite from './assets/shots/app/team-invite.webp';
import share from './assets/shots/app/share.webp';
import shareDetail from './assets/shots/app/share-detail.webp';
import transfer from './assets/shots/app/transfer.webp';
import synchronizer from './assets/shots/app/synchronizer-running.webp';
import synchronizerDetail from './assets/shots/app/synchronizer-setup-detail.webp';
import recorder from './assets/shots/app/automation-recorder.webp';
import steps from './assets/shots/app/automation-steps.webp';
import schedules from './assets/shots/app/automation-schedules.webp';
import runResult from './assets/shots/app/automation-run-result.webp';
import apiPanel from './assets/shots/app/settings-api.webp';
import settings from './assets/shots/app/settings-general.webp';
import privacy from './assets/shots/app/settings-privacy.webp';
import activity from './assets/shots/app/activity-log.webp';
import supportBundle from './assets/shots/app/support-bundle.webp';
import templates from './assets/shots/app/templates-detail.webp';
import importDialog from './assets/shots/app/import-detail.webp';
import bulk from './assets/shots/app/bulk-actions.webp';
import commandPalette from './assets/shots/app/command-palette.webp';
import extensions from './assets/shots/app/extensions.webp';
import account from './assets/shots/app/account.webp';
import keelNewTab from './assets/shots/keel/keel-new-tab.webp';
import keelTabs from './assets/shots/keel/keel-tabs-website.webp';
import keelSleeping from './assets/shots/keel/keel-sleeping-tabs.webp';
import keelTabstrip from './assets/shots/keel/keel-tabstrip-sleeping.webp';
import keelMemorySaver from './assets/shots/keel/keel-settings-performance.webp';
import keelMemoryPanel from './assets/shots/keel/keel-memory-saver-panel.webp';
import keelMenu from './assets/shots/keel/keel-app-menu.webp';
import keelAbout from './assets/shots/keel/keel-about.webp';
import keelVersion from './assets/shots/keel/keel-version-detail.webp';
import keelToolbar from './assets/shots/keel/keel-toolbar.webp';

export const SHOTS = {
  profilesLight: { src: profilesLight, alt: "The Browser profiles list in PassKeel showing two dozen browser profiles grouped into E-commerce, Social, Ads and QA, with tags, open or closed status, cloud sync state and each profile’s proxy location." },
  profilesDark: { src: profilesDark, alt: "The Browser profiles list in PassKeel in dark theme with grouped profiles, tags, status, sync state and proxy locations." },
  profilesGroupDark: { src: profilesGroupDark, alt: "PassKeel’s Browser profiles list in dark theme showing only the E-commerce group’s profiles, selected in the sidebar." },
  newProfile: { src: newProfile, alt: "The New browser profile dialog in PassKeel with name, group, device and proxy fields." },
  newProfileDetail: { src: newProfileDetail, alt: "The New browser profile dialog in PassKeel with name, group, device and proxy fields." },
  editorGeneral: { src: editorGeneral, alt: "Profile editor for “Shop EU – Berlin” on the General tab, with name, group, tags, what opens at start and notes." },
  editorProxy: { src: editorProxy, alt: "Profile editor Proxy tab showing the Berlin proxy assigned to the profile, its type, IP address, location, network and speed." },
  editorProxyDetail: { src: editorProxyDetail, alt: "Profile editor Proxy tab showing the Berlin proxy assigned to the profile, its type, IP address, location, network and speed." },
  editorFingerprint: { src: editorFingerprint, alt: "Profile editor Fingerprint tab with a one-line summary of the generated identity (Windows, browser version, screen, graphics, time zone) and its details expanded." },
  fingerprintDetail: { src: fingerprintDetail, alt: "Profile editor Fingerprint tab with a one-line summary of the generated identity (Windows, browser version, screen, graphics, time zone) and its details expanded." },
  editorCookies: { src: editorCookies, alt: "Profile editor Cookies tab with cookie export in Netscape format and cookies for shop.example.org pasted in to import." },
  editorExtensions: { src: editorExtensions, alt: "Profile editor Extensions tab listing the extensions this profile loads, from the profile itself and from its group." },
  editorAccess: { src: editorAccess, alt: "Profile editor Access tab showing the profile shared with two teammates, each with open, edit, proxy and export permissions." },
  editorSecurity: { src: editorSecurity, alt: "Profile editor Security tab with switches to lock the profile with a PIN, close it when idle, match the time zone to the proxy IP and hide it." },
  editorJson: { src: editorJson, alt: "The Edit as JSON dialog showing a profile’s full settings document with a validation line under it." },
  proxies: { src: proxies, alt: "PassKeel proxy list with named proxies in London, Frankfurt, New York, Paris and other cities, each with country, check result, speed and number of profiles." },
  proxiesDark: { src: proxiesDark, alt: "PassKeel proxy list in dark theme with named proxies, their locations, check results and speeds." },
  proxyDialog: { src: proxyDialog, alt: "The Add proxy dialog after pasting a proxy line, with the name Amsterdam, host, port and login filled in." },
  proxyDialogDetail: { src: proxyDialogDetail, alt: "The Add proxy dialog after pasting a proxy line, with the name Amsterdam, host, port and login filled in." },
  proxyEdit: { src: proxyEdit, alt: "The Edit proxy dialog with the name London, SOCKS5 type, host 203.0.113.24, port 1080 and a user name." },
  syncStatus: { src: syncStatus, alt: "The sync dialog for “Social NL – Amsterdam” while it uploads: a progress bar with 7 of 18 files done and the file being sent." },
  versions: { src: versions, alt: "The cloud sync dialog for a profile: sync is on, the profile is up to date, and a list of earlier versions from two computers can be restored." },
  versionsDetail: { src: versionsDetail, alt: "The cloud sync dialog for a profile: sync is on, the profile is up to date, and a list of earlier versions from two computers can be restored." },
  conflict: { src: conflict, alt: "The sync dialog explaining that the profile changed on two computers, which version is in use, and a button to use this computer’s version instead." },
  handover: { src: handover, alt: "The hand-over dialog saying the profile is open on the Travel laptop, with a button to ask that computer to close it and hand it over." },
  team: { src: team, alt: "PassKeel team page for “Growth Team” listing four members with owner, admin, manager and member roles, seats used and one pending invitation." },
  teamAudit: { src: teamAudit, alt: "The team audit log listing who shared a profile, changed a role, invited someone and created the team, with times and devices." },
  teamInvite: { src: teamInvite, alt: "The Invite people dialog with an e-mail address and a role picker that explains what the role can do." },
  share: { src: share, alt: "The Share dialog for “Shop EU – Berlin” listing two teammates and the open, edit, proxy and export permissions of each, plus a field to add someone by e-mail." },
  shareDetail: { src: shareDetail, alt: "The Share dialog for “Shop EU – Berlin” listing two teammates and the open, edit, proxy and export permissions of each, plus a field to add someone by e-mail." },
  transfer: { src: transfer, alt: "The Transfer dialog for moving a profile to another account, with the recipient’s e-mail address filled in." },
  synchronizer: { src: synchronizer, alt: "The Browser profiles list with a synchronizer bar at the top saying Shop EU – Berlin is mirrored to three windows, with pause, text per window, settings and stop buttons." },
  synchronizerDetail: { src: synchronizerDetail, alt: "The window synchronizer dialog with three selected profiles, one chosen as the main window, and options to mirror navigation, tabs and window size with a typing delay." },
  recorder: { src: recorder, alt: "The Automation page with a recording bar showing steps being captured live in the open profile “Shop EU – Berlin”." },
  steps: { src: steps, alt: "The step editor for “Daily order check” listing steps like go to the login page, type the email variable, click the sign-in button and take a screenshot." },
  schedules: { src: schedules, alt: "The Schedules tab listing a daily morning run, a weekly update and a paused two-hourly check, with next run times and on/off switches." },
  runResult: { src: runResult, alt: "Run detail for “Daily order check”: four profiles finished and one failed, with the failing step’s error and a log." },
  apiPanel: { src: apiPanel, alt: "The Local API section of Settings with the local address scripts connect to and the list of API keys." },
  settings: { src: settings, alt: "PassKeel Settings page with general options such as starting at sign-in, theme and list density, and a section menu on the left." },
  privacy: { src: privacy, alt: "The Privacy section of PassKeel Settings with the anonymous usage statistics switch and what is and is not collected." },
  activity: { src: activity, alt: "The PassKeel activity log listing recent events such as profiles opened by the app or a script, cookies exported and an API key created, with area and period filters." },
  supportBundle: { src: supportBundle, alt: "The support bundle card listing the files a bundle contains and a list of what is never included, such as cookies, saved passwords and proxy logins." },
  templates: { src: templates, alt: "The templates dialog listing saved templates with the settings each keeps, and a button to create several profiles from one." },
  importDialog: { src: importDialog, alt: "The Import profiles dialog previewing a spreadsheet: columns mapped to name, group, proxy and notes, and the rows that will be created." },
  bulk: { src: bulk, alt: "Four selected profiles in PassKeel’s Browser profiles list, with a bar offering open, close, group, tags, proxy and more actions for all of them at once." },
  commandPalette: { src: commandPalette, alt: "The command palette open over the Browser profiles list, with a search for “shop” matching profiles and commands." },
  extensions: { src: extensions, alt: "The Extensions page listing three extensions with their versions, permissions and how many profiles and groups use each." },
  account: { src: account, alt: "The PassKeel account page for alex.morgan@example.com showing the Team plan, profile and storage usage, and two-step sign-in status." },
  keelNewTab: { src: keelNewTab, alt: "Keel browser new tab page with a teal-tinted tab strip and toolbar, a search box and a Customize Keel button" },
  keelTabs: { src: keelTabs, alt: "Keel browser with four tabs open, showing the PassKeel home page" },
  keelSleeping: { src: keelSleeping, alt: "Keel browser tab strip where two sleeping tabs are shown dimmed next to active ones" },
  keelTabstrip: { src: keelTabstrip, alt: "Close-up of the Keel tab strip with two dimmed sleeping tabs" },
  keelMemorySaver: { src: keelMemorySaver, alt: "Keel Performance settings with Memory Saver switched on and set to Maximum" },
  keelMemoryPanel: { src: keelMemoryPanel, alt: "Memory Saver panel with the toggle on and the Maximum option selected" },
  keelMenu: { src: keelMenu, alt: "Keel app menu listing New tab, Your Keel, History, Downloads, Settings, About Keel and Exit" },
  keelAbout: { src: keelAbout, alt: "Keel About page showing version 160.0.8180.0" },
  keelVersion: { src: keelVersion, alt: "Keel version details: Keel 160.0.8180.0 on Windows 11 with V8 16.0.107" },
  keelToolbar: { src: keelToolbar, alt: "Keel tab strip and toolbar with a Keel chip in the address bar" },
} satisfies Record<string, { src: ImageMetadata; alt: string }>;
