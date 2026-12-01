# YellowCloud

YellowCloud (YC) offers loads of customizations enhancing the SoundCloud® experience.

Project page: [dapperbenji.com/yellowcloud](https://dapperbenji.com/yellowcloud)

## Development

YellowCloud is a Manifest V3 Chrome extension written in TypeScript and bundled with [Vite](https://vite.dev) ([@crxjs/vite-plugin](https://crxjs.dev/vite-plugin)).

```
npm install
npm run start   # Vite dev server with content script HMR (load dist/ as unpacked)
npm run dev     # one-off development build with source maps
npm run watch   # development build that rebuilds on change
npm run prod    # typecheck + production build
npm run export  # production build + Chrome Web Store upload zip (yellowcloud-<version>.zip)
```

The Vite build outputs the complete, self-contained extension to `dist/` — the manifest is generated there with all paths rewritten. To load the extension unpacked:

1. Run `npm run dev` (or `start`)
2. Open `chrome://extensions`
3. Enable "Developer mode"
4. "Load unpacked" → select the `dist/` folder

## Uploading to the Chrome Web Store

1. Run `npm run export`
2. Upload the generated `yellowcloud-<version>.zip` in the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
3. In the dashboard, fill in the privacy declarations (the extension only uses `chrome.storage` to persist settings locally and requests no user data) and add screenshots

## Structure

- `src/scripts/` — TypeScript sources (`main` content script, `popup`, `background` service worker)
- `src/html/` — settings popup and in-page menu pages
- `src/css/` — extension styles
- `src/static/` — icons
- `manifest.json` — source manifest; entry points reference the TypeScript sources and are rewritten at build time
- `vite.config.ts` — Vite configuration (crxjs plugin, stable output file names)
- `scripts/package.mjs` — builds the Chrome Web Store upload zip from `dist/`

## Credits

Made with ♥ in Denmark by [@DapperBenji](https://twitter.com/DapperBenji).
Custom tags powered by [Insignia](https://github.com/bevacqua/insignia) by [Bevacqua](https://github.com/bevacqua).
