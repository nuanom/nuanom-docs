// The docs as plain text for AI tools (llms.txt, llms-full.txt): Nuanom
// admin's content writer reads them, so what it writes matches how Nuanom
// really works, and so can any assistant that looks for them.
import { getCollection } from "astro:content";
import { APPS, PLANS } from "./labels";

export const SITE = "https://docs.nuanom.com";

export const INTRO =
  "How to use Nuanom: each shop's own website and, on Pro+, its own mobile apps on Google Play and the App Store; the Merchant app (also at merchant.nuanom.com on a computer), POS (also at pos.nuanom.com) and the Carrier app; orders, products, delivery, payments and settlement, the WhatsApp AI assistant, and customising a shop.";

// A page's address from its id ("merchant/orders/index" → /merchant/orders/).
const pathOf = (id: string) => {
  const path = id.replace(/(^|\/)index$/, "");
  return path ? `/${path}/` : "/";
};

// The words: MDX imports and components dropped, links made full addresses.
// Components that carry words keep them: an app path, the badges, a
// screenshot's description.
const textOf = (body = "") =>
  body
    .replace(/^(import|export) .*$/gm, "")
    .replace(/<UiPath\s+path="([^"]*)"\s*\/>/g, (_, path: string) =>
      path
        .split(/\s*[›>]\s*/)
        .map((step) => `**${step.trim()}**`)
        .join(" › ")
    )
    .replace(/<AppBadge\s+app="(\w+)"\s*\/>/g, (_, app: string) =>
      `(${APPS[app as keyof typeof APPS] ?? app})`
    )
    .replace(/<PlanBadge\s+from="(\w+)"\s*\/>/g, (_, from: string) =>
      `(${PLANS[from as keyof typeof PLANS] ?? from})`
    )
    .replace(/<Screenshot\b[^>]*?\balt="([^"]*)"[^>]*\/>/g, "[Screenshot: $1]")
    .replace(/<[A-Z][^>]*\/>/g, "")
    .replace(/<\/?[A-Z][^>]*>/g, "")
    .replace(/\]\(\//g, `](${SITE}/`)
    .replace(/\n{3,}/g, "\n\n")
    .trim();

export const docsPages = async () =>
  (await getCollection("docs"))
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((page) => ({
      title: page.data.title,
      description: page.data.description ?? "",
      url: `${SITE}${pathOf(page.id)}`,
      text: textOf(page.body),
    }));

export const textResponse = (text: string) =>
  new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
