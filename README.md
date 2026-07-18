# Easy Apply Automator — Chrome Extension

A Chrome extension that automates job applications on LinkedIn's Easy Apply flow, published live on the Chrome Web Store.

## Live Extension

[Install from Chrome Web Store](https://chromewebstore.google.com/detail/easy-apply-automater/ejfeogcolgcgfhbfjgbllcijcapaambo)

Free to use, kept up to date.

## What It Does

Automates repetitive steps in LinkedIn's Easy Apply flow — detecting application pages, auto-filling form fields, and stepping through multi-page applications — saving time on high-volume job applications.

Originally based on an open-source tutorial project, substantially modified and debugged to get it working reliably and shipped to production on the Chrome Web Store.

## Tech Stack

- JavaScript (Chrome Extension APIs, content scripts, popup UI)
- HTML/CSS for popup interface
- Python (icon generation tooling)

## Demo

[Watch the tutorial video](https://www.youtube.com/watch?v=kkwG5mVUEp4&t=1s)

## Files

- `manifest.json` — Extension configuration and permissions
- `content.js` — Injected script that interacts with LinkedIn's DOM
- `popup.html` / `popup.js` — Extension popup UI and logic
- `Pages.js` / `IdentifyPages.js` — Page detection and navigation logic
- `icon_generator.py` — Icon asset generation script
