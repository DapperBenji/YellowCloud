# YellowCloud

YellowCloud (YC) offers loads of customizations enhancing the SoundCloud® experience.

Project page: [dapperbenji.com/yellowcloud](https://dapperbenji.com/yellowcloud)

## Development

YellowCloud is a Manifest V3 Chrome extension written in TypeScript and bundled with webpack.

```
npm install
npm run watch   # development build with source maps (rebuilds on change)
npm run prod    # production build
npm run export  # production build + Chrome Web Store upload zip (yellowcloud-<version>.zip)
```

The webpack build outputs to `dist/`. The repository root is the extension root, so you can load it as an unpacked extension directly:

1. Open `chrome://extensions`
2. Enable "Developer mode"
3. "Load unpacked" → select the repository root

## Uploading to the Chrome Web Store

1. Run `npm run export`
2. Upload the generated `yellowcloud-<version>.zip` in the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
3. In the dashboard, fill in the privacy declarations (the extension only uses `chrome.storage` to persist settings locally and requests no user data) and add screenshots

## Structure

- `src/scripts/` — TypeScript sources (`main` content script, `popup`, `background` service worker)
- `src/html/` — settings popup and in-page menu pages
- `src/css/` — extension styles
- `src/static/` — icons
- `manifest.json` — extension manifest (Manifest V3)
- `webpack.*.ts` — webpack configurations
- `scripts/package.mjs` — builds the Chrome Web Store upload zip

## Credits

Made with ♥ in Denmark by [@DapperBenji](https://twitter.com/DapperBenji).
Custom tags powered by [Insignia](https://github.com/bevacqua/insignia) by [Bevacqua](https://github.com/bevacqua).
