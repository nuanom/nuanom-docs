# Writing Nuanom docs

How every page on docs.nuanom.com is written, so a shop owner, a cashier and a rider can follow it without help. Copy `templates/task-page.mdx` to start a page.

## Pages

- **One task per page**, titled with a verb: "Add a product", "Withdraw your money", "Deliver an order".
- The `description` is one sentence: what you'll do and why. Search and llms.txt (which the content AI and assistants read) show it.
- Every page goes in the folder for its app and section (`merchant/orders/`, `pos/`, `carrier/`), with `sidebar.order` for its place in the menu.
- Moving or renaming a page: add a redirect in `astro.config.mjs`. The Merchant app links to some pages (see "Links from the apps").

## Words

- Simple English: short sentences, "you", one idea per sentence. No jargon ("payment link", not "electronic payment").
- Explain a Nuanom word the first time a page uses it: POS, batch, PAID DIRECT, Pending balance.
- Buttons and labels **exactly as the app shows them**, in bold: tap **Add delivery option**.
- Where something is in the app: `<UiPath path="Business › Settings › Delivery Options" />`, always with ›.
- "Tap" in the app, "click" on the website.
- Plans by their names: Free, Basic 3-Months, Pro and Pro+ (`<PlanBadge from="pro" />` shows "Pro and Pro+").
- Ghana-first examples: GH₵ prices (GH₵ 120), Mobile Money, Accra and Kumasi, realistic shop and product names, phone numbers as +233 XXXXXXXXX (no spaces in the number).

## Layout of a task page

1. Badges: which app (`<AppBadge app="merchant" />`, `website`, `pos`, `carrier`) and the lowest plan (`<PlanBadge from="free|basic|pro|proplus" />`).
2. One line: what this is.
3. `<BeforeYouBegin>`: plan, role (for POS: which role), which app, what to have ready.
4. Steps in `<Steps>`: one action per step, a screenshot for nearly every step.
   - Where the Merchant app and merchant.nuanom.com differ: `<Tabs syncKey="device">` with **Phone app** and **Computer**. Where they're the same, one set of steps.
5. **What happens next**: what the customer, POS staff or rider sees. This is how the apps show they work together.
6. Tips and warnings in `<Aside>` (`tip`, `caution`, `danger`), only when they help.
7. **Next**: `<LinkCard>`s to the next task and related pages.

## Screenshots

- From the real apps with the **gadgets** demo shop on test, finished in Figma ([Nuanom Docs](https://www.figma.com/design/cIX9PBRcEFGEKT9QaYVr7Y): Kit page has the Phone frame, Browser window, Step marker, Highlight ring, Arrow and Caption; the Screenshots page has an example frame to duplicate for phone and computer) (phone and laptop frames, highlighted button, realistic Ghanaian data, never anyone's personal data).
- iPhone for phone screens; Android only where it looks different. merchant.nuanom.com at 1280×800 for computer screens.
- `<Screenshot src={...} alt="..." />`: `alt` says what the picture shows; nothing is only in a picture. `device="computer"` for website screenshots.
- Files: `src/assets/<app>/<page>/<n>-<what>.webp` (2×, WebP), e.g. `src/assets/merchant/add-a-product/2-price.webp`.
- Every screenshot is listed in `SCREENSHOTS.md` with the screen it comes from, so a release that changes a screen knows what to retake.

## Keeping docs current

A release that changes what merchants, POS staff or riders see updates its pages (and retakes its screenshots) in the same piece of work.

## Links from the apps

The Merchant app opens these; they must keep working (redirects in `astro.config.mjs`):

- `/guides/merchant/upload-products/`
- `/guides/merchant/departments-categories/`
- `/guides/merchant/managing-orders/`
- `/guides/merchant/create-orders/`
