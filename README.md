# Stock Count

Internal stock count helper for SOUNDBOKS. A web app (PWA) for iPhone and Android:
scan a barcode or QR code, type the count (simple math allowed, e.g. `3+5+6+18x3`),
pick a location, export all lines as CSV.

- No data lives in this repository. Item lists, locations and counts stay on each phone.
- Works offline once installed (service worker caches the app and the scanner engine).
- Install: open the Pages URL in Safari → Share → Add to Home Screen.

Bump `VERSION` in `sw.js` and the version label in `index.html` with every change.
