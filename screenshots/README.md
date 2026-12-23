# Screenshots

- `raw/`: the screenshots as taken (lossless WebP), before Figma: `raw/app/<app>/<page>/<n>-<what>.webp` from the iPhone simulator (Merchant, POS and Carrier apps), `raw/web/<site>/<page>/…` from the local websites (merchant :3005, POS :3003, shop :3001) in light mode at 2×. Not part of the site build.
- Finished images (device frame, highlight, step number, sample data instead of real people's) are made in Figma ([Nuanom Docs](https://www.figma.com/design/cIX9PBRcEFGEKT9QaYVr7Y), Screenshots page) and exported to `src/assets/<app>/<page>/<n>-<what>.webp`; `SCREENSHOTS.md` lists each one and its screen.
- `scripts/`: how they were taken.
  - `sim.py`: drives the iPhone simulator with idb (`ls`, `tap "<label>"`, `tapxy`, `field`, `type`, `swipe`, `shot`, `open <deep link>`). Needs `idb-companion` (Homebrew, facebook/fb) and `fb-idb` (pip) in a Python with working SSL.
    - Python: a venv on Homebrew Python works (`/opt/homebrew/bin/python3.12 -m venv .venv && .venv/bin/pip install fb-idb`, then `.venv/bin/python sim.py …`); a pyenv Python without working `_ssl` crashes idb.
    - Open the app with Metro's URL, not `simctl launch` (that can leave it on the splash screen, not attached to Metro): start Metro, then `xcrun simctl openurl <udid> "nuanom-merchant-dev://expo-development-client/?url=http%3A%2F%2Flocalhost%3A8081"` (POS: `nuanom-pos-dev://…`). `curl -s localhost:8081/json/list` lists the app once it's attached.
    - First check the installed dev build isn't older than the API's `minSupportedClientVersion` (nuanom-api `src/graphql/nuanom-pos/index.ts` etc.), or the app shows Update Required: rebuild it with `npx expo prebuild --platform ios --clean` and `xcodebuild … -destination id=<udid>`, then `simctl install`.
    - Before taking shots: `xcrun simctl status_bar <udid> override --time 9:41 --cellularBars 4 --wifiBars 3 --batteryState charging --batteryLevel 100`, and close any red error toast at the bottom.
    - If `sim.py type` stops typing (idb says the "dtuhidd connection" was invalidated): `idb kill; pkill -f idb_companion` and try again.
  - `run.mjs` / `signin.mjs`: Playwright for the websites; `signin.mjs <url>` opens a window to sign in once (passcode or POS code), `run.mjs steps.json` captures with that sign-in.
  - `sheet.py`: contact sheet for reviewing a batch.

## nuanom.com phone screens (`nuanom-apps/apps/nuanom-web/public/assets/screens/*.webp`)

These aren't in Figma: the website's `PhoneFrame` draws the phone. Each is a plain simulator capture (status bar at 9:41, see above), raw kept in `raw/web/nuanom-web/`:

1. `xcrun simctl io <udid> screenshot raw.png` (1206×2622).
2. `magick raw.png -resize 780x1688^ -gravity center -extent 780x1688 out.png`, then `cwebp -q 88 out.png -o <name>.webp`.
3. Test-shop badges (the red count on the Orders tab) aren't in the website shots. Don't change test data to clear them: paint the badge out by mirroring the tab's left half over it (the highlighted tab is symmetric around its icon), only below the tab bar's top edge, and check it zoomed in.

## Website captures need the Playwright sign-in

`scripts/profile/` (the Playwright sign-in) isn't kept; when it's missing, run `node scripts/signin.mjs http://localhost:3005` and have the user enter the passcode. Don't use the user's Chrome for docs shots: it follows macOS dark mode (removing the `dark` class doesn't switch NativeWind's web styles), gives 1× JPEGs, and shows the signed-in number.
