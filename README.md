# Code-Block Selector

A tiny browser extension that fixes triple-click inside code blocks.

- **Triple-click** a code block → selects the **entire code block**.
- **Quadruple-click** inside of a code block → the normal triple-click behavior.

Just two files: `manifest.json` and `content.js`.

## Install

### Chrome / Edge / Brave

1. Download or clone this repository.
2. Go to `chrome://extensions`.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select this folder.
5. `code`

### Firefox

1. Go to `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on** and select `manifest.json` from this folder.

Note: Firefox temporary add-ons are removed when the browser restarts. For a permanent install you'd need to package and sign it, or enable unsigned extensions in a Developer Edition/Nightly build.

## Customizing

Code highlighting markup varies a lot between sites. If a code block on a site you use isn't recognized, create an issue. Alternatively, add a matching CSS selector to the `CODE_SELECTORS` array near the top of `content.js`.

## License

MIT
