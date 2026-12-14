# Plain for Gmail

A tiny Chrome extension that hides Gmail's visual clutter and draws focus to your most recent
mail. Nothing else.

![Plain for Gmail inbox: one centered column grouped by Today and Yesterday](screenshot.jpg)

*Sample data — the names and subjects in the screenshot are made up.*

## What you get

- **One column** of mail grouped by **Today / Yesterday / Older**, each row
  `icon · sender · subject · date · star`
- **Top bar**: select all, reload, more actions, search, newer/older arrows
- **Top-left icon**: slide-out menu with Inbox, Sent, labels…
- **Top-right icon**: the signed-in account; click to switch accounts
- Hover a row's icon to get its checkbox; selecting mail swaps the search bar for the bulk actions
- Compose floats at the bottom right

Everything else (app rail, side panel, footer, settings and apps icons, label and attachment
chips) is hidden. Settings stay reachable at `https://mail.google.com/mail/u/0/#settings`.

It keeps Gmail's own theme, so it works in light and dark.

## Install

The extension is not on the Chrome Web Store; load it from source:

1. Download or clone this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and pick the repository folder.
4. Reload Gmail.

If you use another Gmail restyling extension (for example Simplify Gmail), disable it first —
the two would fight over the same page.

## Privacy

No permissions, no network requests, no storage, no analytics. The extension is one stylesheet
and one script that run only on `mail.google.com`.

## How it works

| File | Role |
| --- | --- |
| `manifest.json` | Manifest V3; one content script on `https://mail.google.com/*` |
| `content.css` | All the restyling, written against Gmail's own class names |
| `content.js` | Adds `data-pg-*` attributes (date group, sender initial, menu state) for the CSS to use |
| `icons/` | Extension icon at 16, 32, 48 and 128 px |

The script never moves, creates or removes Gmail's elements, so native behaviour and keyboard
shortcuts keep working.

## Releasing

Bump `version` in `manifest.json`, then push a matching tag (`git tag v0.1.1 && git push origin main v0.1.1`).
The Release workflow builds the store ZIP and attaches it to a GitHub release;
`./scripts/package.sh` builds the same ZIP locally. Store listing text lives in
[`CHROMEWEBSTORE.md`](CHROMEWEBSTORE.md), the privacy policy in [`PRIVACY.md`](PRIVACY.md).

## Limitations

- Gmail's class names are obfuscated and can change. When one does, that piece falls back to
  stock Gmail until the selector in `content.css` is updated.
- Date grouping reads Gmail's English date format. In other display languages mail is grouped
  as Today / Older only.
- Group headings are in English.
- Built and tried on desktop Chrome with the default inbox (no category tabs).
