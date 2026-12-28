"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { siteConfig } from "../../site-config";
import { WlrNavLink } from "@/components/chrome/wlr-nav-link";

type SiteHeaderProps = {
  theme?: "dark" | "light" | string;
  variant?: "dark" | "light" | string;
  className?: string;
};

const CART_STORAGE_KEY = "wlr_store_cart_v1";

function countFromItems(items: unknown): number {
  if (!Array.isArray(items)) return 0;
  return items.reduce<number>((total, entry) => {
    if (entry && typeof entry === "object") {
      const record = entry as Record<string, unknown>;
      const rawQty =
        typeof record.quantity === "number"
          ? record.quantity
          : typeof record.qty === "number"
            ? record.qty
            : 1;
      const qty = Number.isFinite(rawQty) && rawQty > 0 ? rawQty : 1;
      return total + qty;
    }
    return total + 1;
  }, 0);
}

function readCartCount(): number {
  if (typeof window === "undefined") return 0;
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return 0;
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) return countFromItems(parsed);
    if (parsed && typeof parsed === "object") {
      const record = parsed as Record<string, unknown>;
      if (Array.isArray(record.items)) return countFromItems(record.items);
      if (typeof record.count === "number" && Number.isFinite(record.count)) {
        return Math.max(0, record.count);
      }
    }
    return 0;
  } catch {
    return 0;
  }
}

export default function SiteHeader({
  theme = "light",
  variant = "light",
  className = "",
}: SiteHeaderProps = {}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const pathname = usePathname();

  const links = siteConfig.header.nav?.links ?? [];
  const logoSrc = siteConfig.header.logoImageSrc || "/assets/brand/logo.png";
  const siteName = siteConfig.header.siteName || "Pikachu";

  const syncCart = useCallback(() => {
    setCartCount(readCartCount());
  }, []);

  useEffect(() => {
    syncCart();
    const onCartUpdated = () => syncCart();
    const onStorage = (event: StorageEvent) => {
      if (!event.key || event.key === CART_STORAGE_KEY) syncCart();
    };
    window.addEventListener("wlr:cart-updated", onCartUpdated as EventListener);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("wlr:cart-updated", onCartUpdated as EventListener);
      window.removeEventListener("storage", onStorage);
    };
  }, [syncCart]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const openCart = () => {
    window.dispatchEvent(new CustomEvent("wlr:cart-open"));
  };

  const navLinkClass =
    "whitespace-nowrap rounded-md px-1 py-2 text-[15px] font-medium leading-none text-[var(--foreground)] transition-colors hover:text-[var(--foreground)]/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]";

  const ctaClass =
    "inline-flex min-h-[48px] shrink-0 items-center justify-center whitespace-nowrap rounded-[var(--radius-button,var(--radius-md,0.5rem))] bg-[var(--primary)] px-3 py-2 text-sm font-semibold leading-none text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] sm:px-5 sm:py-3";

  return (
    <header
      data-theme={theme}
      data-variant={variant}
      className={`sticky top-0 z-50 isolate w-full border-b border-[var(--border)] bg-[var(--background)] [transform:translateZ(0)] ${className}`}
    >
      <div className="mx-auto flex h-20 w-full max-w-[1280px] items-center justify-between gap-2 px-5 sm:gap-4 sm:px-8">
        <Link
          href="/"
          data-track-label="logo"
          className="flex min-w-0 shrink items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
        >
          <img
            src={logoSrc}
            alt={siteName}
            loading="eager"
            decoding="sync"
            className="h-11 w-auto max-w-[150px] object-contain sm:h-14 sm:max-w-[320px]"
          />
          <span className="sr-only">{siteName}</span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden min-w-0 flex-1 items-center justify-center gap-x-5 gap-y-1.5 lg:flex lg:flex-wrap"
        >
          {links.map((link) => (
            <WlrNavLink key={link.href} link={link} className={navLinkClass} />
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            aria-label="Open shopping cart"
            onClick={openCart}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-colors hover:bg-[var(--surface-alt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            <ShoppingBag aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            {cartCount > 0 ? (
              <span className="absolute -right-1 -top-1 inline-flex min-w-[20px] items-center justify-center rounded-full bg-[var(--foreground)] px-1.5 py-0.5 text-[11px] font-semibold leading-none tabular-nums text-[var(--background)]">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            ) : null}
          </button>

          <Link
            href="/contact"
            data-track-label="header_shop_the_collection"
            className={`${ctaClass} hidden sm:inline-flex`}
          >
            Shop the Collection
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="site-mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-colors hover:bg-[var(--surface-alt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] lg:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="site-mobile-menu"
          className="absolute inset-x-0 top-full border-b border-[var(--border)] bg-[var(--background)] shadow-[0_18px_40px_-24px_rgba(34,32,28,0.35)] lg:hidden"
        >
          <nav
            aria-label="Mobile"
            className="mx-auto flex w-full max-w-[1280px] flex-col gap-1 px-5 py-4 sm:px-8"
          >
            {links.map((link) => (
              <WlrNavLink
                key={link.href}
                link={link}
                stacked
                onNavigate={() => setMenuOpen(false)}
                className="flex w-full items-center rounded-[8px] px-3 py-3 text-base font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-alt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              />
            ))}
            <Link
              href="/contact"
              data-track-label="mobile_shop_the_collection"
              onClick={() => setMenuOpen(false)}
              className={`${ctaClass} mt-3 w-full`}
            >
              Shop the Collection
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
