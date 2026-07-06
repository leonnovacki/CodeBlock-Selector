# Code Block Click Selection

A tiny browser extension that fixes triple-click inside code blocks.

- **Triple-click** a code block → selects the **entire block**.
- **Quadruple-click** → selects just the line, the normal triple-click behavior.
- Everything else works exactly as before.

No dependencies, no build step, no tracking. Just two files: `manifest.json` and `content.js`.

## Install

### Chrome / Edge / Brave

1. Download or clone this repository.
2. Go to `chrome://extensions`.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select this folder.

### Firefox

1. Go to `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on** and select `manifest.json` from this folder.

Note: Firefox temporary add-ons are removed when the browser restarts. For a permanent install you'd need to package and sign it, or enable unsigned extensions in a Developer Edition/Nightly build.

## Why

Selecting a whole code snippet with a triple-click feels natural, but most sites only select one line. This extension makes triple-click select the whole block, and moves the browser's normal "select one line" behavior to a quadruple-click instead.

## Customizing

Code highlighting markup varies a lot between sites. If a code block on a site you use isn't recognized, add a matching CSS selector to the `CODE_SELECTORS` array near the top of `content.js`.

## Limitations

- Click counting resets if you move the mouse too far or pause too long between clicks — the same rule your browser already uses for double/triple-click.
- Cross-origin iframes (e.g. an embedded sandbox from another domain) are isolated from the page, so selection there is unaffected.
- Line selection on single-line code blocks is an approximation of native triple-click, so it may not be pixel-perfect on every site.

## License

MIT
