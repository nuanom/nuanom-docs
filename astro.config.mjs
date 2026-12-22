import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  site: "https://docs.nuanom.com",
  // Old addresses keep working, especially the ones the Merchant app opens
  // (upload-products, departments-categories, managing-orders, create-orders).
  redirects: {
    "/intro": "/start/what-is-nuanom/",
    "/guides": "/",
    "/guides/merchant": "/merchant/",
    "/guides/merchant/shop-info": "/merchant/shop/shop-info/",
    "/guides/merchant/delivery-options": "/merchant/shop/delivery-options/",
    "/guides/merchant/upload-products": "/merchant/products/add-a-product/",
    "/guides/merchant/departments-categories": "/merchant/products/departments-categories/",
    "/guides/merchant/managing-orders": "/merchant/orders/deliver-orders/",
    "/guides/merchant/create-orders": "/merchant/orders/create-an-order/",
    "/guides/merchant/whatsapp-ai-assistant": "/merchant/whatsapp-ai/",
    "/guides/merchant/preview-storefront": "/merchant/website/preview/",
    "/guides/merchant/customize-shop": "/merchant/website/customize/",
    "/guides/merchant/sharing-links": "/merchant/website/share-links/",
    "/guides/merchant/settlement": "/merchant/money/settlement/",
    "/guides/merchant/manage-pos-devices": "/merchant/team/pos-devices/",
    "/guides/pos": "/pos/",
    "/guides/pos/take-orders": "/pos/take-an-order/",
    "/guides/carrier": "/carrier/",
    "/guides/carrier/deliveries": "/carrier/deliver-an-order/",
  },
  integrations: [
    starlight({
      favicon: "/favicon.png",
      logo: {
        src: "./src/assets/nn-logo-mob.png",
      },
      title: "Nuanom Docs",
      social: [
        { icon: "email", label: "Support", href: "https://nuanom.com/support" },
        { icon: "github", label: "GitHub", href: "https://github.com/nuanom" },
        { icon: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@nuanomghana" },
        { icon: "youtube", label: "YouTube", href: "https://www.youtube.com/@nuanom" },
        { icon: "twitter", label: "Twitter", href: "https://x.com/nuanomghana" },
        { icon: "instagram", label: "Instagram", href: "https://www.instagram.com/nuanomghana/" },
      ],
      // Pages within a group are ordered by their `sidebar.order`.
      sidebar: [
        {
          label: "Get started",
          autogenerate: { directory: "start" },
        },
        {
          label: "How it all works together",
          autogenerate: { directory: "together" },
        },
        {
          label: "Merchant app",
          items: [
            "merchant",
            { label: "Your shop", collapsed: true, autogenerate: { directory: "merchant/shop" } },
            { label: "Products", collapsed: true, autogenerate: { directory: "merchant/products" } },
            { label: "Orders", collapsed: true, autogenerate: { directory: "merchant/orders" } },
            { label: "WhatsApp AI", collapsed: true, autogenerate: { directory: "merchant/whatsapp-ai" } },
            { label: "Bulk Messaging", collapsed: true, autogenerate: { directory: "merchant/bulk-messaging" } },
            { label: "Website and apps", collapsed: true, autogenerate: { directory: "merchant/website" } },
            { label: "Money", collapsed: true, autogenerate: { directory: "merchant/money" } },
            { label: "Team", collapsed: true, autogenerate: { directory: "merchant/team" } },
          ],
        },
        {
          label: "POS app",
          autogenerate: { directory: "pos" },
        },
        {
          label: "Carrier app",
          autogenerate: { directory: "carrier" },
        },
        {
          label: "Your customers",
          autogenerate: { directory: "customers" },
        },
        {
          label: "Help",
          autogenerate: { directory: "help" },
        },
      ],
      // When each page last changed (from git).
      lastUpdated: true,
      customCss: ["./src/tailwind.css"],
    }),
    tailwind({
      applyBaseStyles: false,
    }),
  ],
});
