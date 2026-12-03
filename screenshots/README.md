# Screenshots

- `raw/`: the screenshots as taken (lossless WebP), before Figma: `raw/app/<app>/<page>/<n>-<what>.webp` from the iPhone simulator (Merchant, POS and Carrier apps), `raw/web/<site>/<page>/…` from the local websites (merchant :3005, POS :3003, shop :3001) in light mode at 2×. Not part of the site build.
- Finished images (device frame, highlight, step number, sample data instead of real people's) are made in Figma ([Nuanom Docs](https://www.figma.com/design/cIX9PBRcEFGEKT9QaYVr7Y), Screenshots page) and exported to `src/assets/<app>/<page>/<n>-<what>.webp`; `SCREENSHOTS.md` lists each one and its screen.
- `scripts/`: how they were taken.
  - `sim.py`: drives the iPhone simulator with idb (`ls`, `tap "<label>"`, `tapxy`, `field`, `type`, `swipe`, `shot`, `open <deep link>`). Needs `idb-companion` (Homebrew, facebook/fb) and `fb-idb` (pip) in a Python with working SSL.
  - `run.mjs` / `signin.mjs`: Playwright for the websites; `signin.mjs <url>` opens a window to sign in once (passcode or POS code), `run.mjs steps.json` captures with that sign-in.
  - `sheet.py`: contact sheet for reviewing a batch.
