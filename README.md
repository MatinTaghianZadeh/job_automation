# Job Application Autofill — Chrome Extension

A Chrome extension that streamlines repetitive web-based job application workflows by automating page detection and form-filling steps, published live on the Chrome Web Store.

## Live Extension

[Install from Chrome Web Store](https://chromewebstore.google.com/detail/easy-apply-automater/ejfeogcolgcgfhbfjgbllcijcapaambo)

Free to use, kept up to date.

## What It Does

Detects multi-step application forms and automates the repetitive parts of filling them out — page identification, field detection, and step navigation — reducing manual effort for high-volume applications.

Originally based on an open-source tutorial project, substantially modified and debugged to ship a stable, production-ready version to the Chrome Web Store.

## Tech Stack

- JavaScript (Chrome Extension APIs, content scripts, popup UI)
- HTML/CSS for popup interface
- Python (icon generation tooling)

## Demo

[Watch the tutorial video](https://www.youtube.com/watch?v=kkwG5mVUEp4&t=1s)

## Files

- `manifest.json` — Extension configuration and permissions
- `content.js` — Injected script for DOM detection and interaction
- `popup.html` / `popup.js` — Extension popup UI and logic
- `Pages.js` / `IdentifyPages.js` — Page detection and navigation logic
- `icon_generator.py` — Icon asset generation script
