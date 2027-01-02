# Polli Try-On — Virtual Fitting Room

A Chrome/Edge Manifest V3 browser extension and web app that lets online shoppers try on clothes and accessories before buying — powered by Pollinations image editing and `media.pollinations.ai`.

Built for Pollinations Quest [#23943](https://github.com/pollinations/pollinations/issues/23943).

[![Made with pollinations.ai](https://raw.githubusercontent.com/pollinations/pollinations/main/packages/ui/src/brand/badge-made-with.svg)](https://pollinations.ai/?ref=badge)

## Live Demo
https://robloxscripter23.github.io/try-on-extension/

## Features
- **Hover button & Context Menu**: Hover over any product photo to click **Try On**, or right-click any image → **Try on with Polli Try-On**.
- **Local photo upload**: Upload your own selfie directly to `media.pollinations.ai` using your signed-in key — no external image hosts needed.
- **Quest-credit default model**: Defaults to `microsoft/mai-image-2.7-flash` (`paid_only: false`, up to 5 reference images). Also includes `black-forest-labs/flux.2-flex` (quest credit, up to 10 reference images), plus optional `google/gemini-2.5-flash-image` (paid credit).
- **Pollinations Pay (`<polli-connect>`)**: Users sign in and pay from their own balance.

## Install as Browser Extension
1. Open `chrome://extensions` or `edge://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked** and select this folder.
4. On any shopping site, hover a product image and click **Try On** (or right-click → **Try on with Polli Try-On**).
