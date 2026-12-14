# Chrome Web Store Listing — Plain for Gmail

> Last Updated: 2026-12-14

Copy-paste source for the Chrome Developer Dashboard. Not included in the uploaded ZIP.

## Store Listing

**Extension Name**

Plain for Gmail

**Short Description** (108 / 132)

Hides Gmail's clutter: one centered column of mail grouped by Today / Yesterday / Older, and a minimal top bar.

**Detailed Description**

Plain for Gmail hides the visual clutter in Gmail and draws your focus to your most recent mail. Nothing else.

WHAT YOU GET
One centered column of mail grouped under Today, Yesterday and Older.
Each row shows only a sender icon, the sender, the subject, the delivery date and the star.
A minimal top bar: select all, reload, more actions, search, and newer/older arrows.
The top-left icon slides out your Inbox, Sent and labels, and closes again when you pick one.
The top-right icon shows the signed-in account; click it to switch accounts.
Hover a sender icon to get its checkbox. Selecting mail shows the usual bulk actions.
Compose stays one click away as a floating button.

WHAT IS HIDDEN
The app rail, the side panel, the footer, the settings and apps icons, and label and attachment chips in the list. Gmail's own theme, keyboard shortcuts and behaviour are untouched.

HOW TO USE
Install, then reload Gmail. There are no settings. To get stock Gmail back, turn the extension off.

PRIVACY
No data is collected. The extension asks for no permissions beyond running on mail.google.com, makes no network requests and has no analytics.

LIMITATIONS
The Today / Yesterday / Older headings are in English, and Yesterday is detected only when Gmail's display language is English.

SUPPORT
Report problems at https://github.com/standa/plain-gmail/issues

Plain for Gmail is an independent project and is not affiliated with or endorsed by Google. Gmail is a trademark of Google LLC.

**Category**

Productivity

**Single Purpose**

Restyles the Gmail web page into a single uncluttered column of mail grouped by date.

**Primary Language**

English

## Graphics & Assets

| Asset | Dimensions | Status | Filename |
|-------|-----------|--------|----------|
| Store Icon | 128×128 PNG | ✅ Ready | `icons/icon-128.png` |
| Screenshot 1 | 1280×800 | ✅ Ready | `store/screenshot-1-1280x800.png` |
| Screenshot 2 | 1280×800 | ✅ Ready | `store/screenshot-2-1280x800.png` |
| Small Promo Tile | 440×280 | ⬜ Not created | |

### Screenshot Notes

- Screenshot 1: the inbox in a dark theme with sample (made-up) senders and subjects.
- Screenshot 2: one message selected, with the bulk actions in the top bar and the row's hover
  actions. Same sample data.
- Never use a real inbox for store screenshots.

## Permissions Justification

The manifest declares no `permissions` and no `host_permissions`.

| Permission | Type | Justification |
|------------|------|---------------|
| `https://mail.google.com/*` | content script match | The extension's only job is to restyle the Gmail page, so its stylesheet and script must load there. It runs on no other site. |

**Remote code:** No. All code is in the package.

## Privacy & Data Use

### Data Collection

**Does the extension collect user data?** No

The script reads the sender name and date already displayed in each row to draw the sender
icon and the date headings. Nothing is stored or sent anywhere. In the dashboard's data-use
form, leave every data type unchecked.

### Data Use Certification

- [x] Data is NOT sold to third parties
- [x] Data is NOT used for purposes unrelated to the extension's core functionality
- [x] Data is NOT used for creditworthiness or lending purposes

## Privacy Policy

**Privacy Policy URL**

https://github.com/standa/plain-gmail/blob/main/PRIVACY.md

## Distribution

**Visibility**: Public
**Regions**: All regions

## Developer Info

**Publisher Name**: _set in the dashboard_
**Contact Email**: _set in the dashboard (must be verified and monitored)_
**Support URL**: https://github.com/standa/plain-gmail/issues
**Homepage URL**: https://github.com/standa/plain-gmail

## Releasing

1. Bump `version` in `manifest.json` and add a Version History entry below.
2. Commit, then tag and push: `git tag v0.1.1 && git push origin main v0.1.1`.
3. The Release workflow attaches `plain-gmail-<version>.zip` to a GitHub release.
4. Upload that ZIP in the Developer Dashboard and submit for review.

To build the ZIP locally: `./scripts/package.sh` (output in `dist/`).

## Version History

| Version | Date | Summary | Store status |
|---------|------|---------|--------------|
| 0.1.0 | 2026-12-14 | First version: date-grouped single column, minimal top bar, slide-out folders. | Not submitted |
