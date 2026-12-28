/**
 * site-config — the per-site content boundary (spec §3.2, Q9): chrome
 * components are generic STRUCTURE owned by the registry; everything a
 * visitor reads (nav links, logo, CTA, footer columns, contact) lives HERE.
 * Edit this file for site-wide content changes. Placeholder structure is
 * honest by design (D-017) — fill it with real site content, never fake data.
 */
const REGISTRY_SYNC_ITEMS = [
  "wlr-theme",
  "use-analytics",
  "bind-analytics",
  "button",
  "card",
  "hero-block",
  "wlr-header",
  "wlr-nav",
  "wlr-footer",
  "wlr-themed-footer",
] as const;
import type { WlrFooterProps } from "./components/chrome/wlr-footer";
import type { WlrHeaderProps } from "./components/chrome/wlr-header";

export interface SiteConfig {
  header: WlrHeaderProps;
  footer: WlrFooterProps & { footerVariants?: string[] };
}

export const siteConfig: SiteConfig = {
  header: {
    siteName: "Pikachu",
    logoImageSrc: "/assets/brand/logo.png",
    nav: { links: [{"label":"Shop","href":"/shop","children":[{"label":"Limited Editions","href":"/limited-editions"},{"label":"Gifts","href":"/gifts"}]},{"label":"Areas","href":"/service-areas"},{"label":"Blog","href":"/blog"},{"label":"About","href":"/about"},{"label":"Contact","href":"/contact"}] },
    cta: {"label":"Shop the Collection","href":"/contact","action":"navigate","target":"/contact","variant":"pill"},
    topBar: {"background":"#3871b0","email":"support@pikachu.example","promoText":"United States · Canada · United Kingdom · Europe · Japan · Australia"},
    headerBackground: "#faf6ee",
    navAlignment: "center",
    showCart: true,
  },
  footer: {
    siteName: "Pikachu",
    columns: [{"title":"Shop","links":[{"label":"All Products","href":"/shop"}]},{"title":"Resources","links":[{"label":"Blog","href":"/blog"},{"label":"FAQ","href":"/faq"},{"label":"Limited Editions","href":"/limited-editions"},{"label":"Gifts","href":"/gifts"},{"label":"Shipping & Returns","href":"/shipping-returns"},{"label":"Service Areas","href":"/service-areas"}]},{"title":"Company","links":[{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Contact","href":"/contact"}]}],
    footerVariants: [],
    backgroundColor: "#fffdf7",
    logoImageSrc: "/assets/brand/logo.png",
    tagline: "Sells Pikachu plush toys, collectible figures, Pokémon trading cards, apparel, accessories, and limited-edition collectibles. Based in United States.",
    contact: {"serviceAreas":["United States","Canada","United Kingdom","Europe","Japan","Australia"],"email":"support@pikachu.example"},
    legal: "© 2026 Pikachu. All rights reserved.",
  },
};
