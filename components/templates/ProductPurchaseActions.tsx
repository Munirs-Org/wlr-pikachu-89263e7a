"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ProductOptionPicker,
  addToCart,
  formatMoney,
  hasPriceDeltas,
  initialSelection,
  isSoldOut,
  missingOptions,
  readProductOptions,
  selectedPrice,
  variantLabel,
  type OptionSelection,
} from "@/components/sections/ProductOptions";

/**
 * COMMERCE-CAT-1: product page purchase block — option pickers (every owner-defined option must be
 * chosen), quantity, Add to Cart. Products without an owner price get an enquiry link instead.
 */
export function ProductPurchaseActions({
  slug,
  title,
  price,
  currency = "USD",
  image,
  options,
  inStock = true,
  addToCartLabel = "Add to Cart",
}: {
  slug: string;
  title: string;
  price?: number | null;
  currency?: string;
  image?: string | null;
  options?: unknown;
  inStock?: boolean;
  addToCartLabel?: string;
}) {
  const opts = readProductOptions(options);
  const [selection, setSelection] = useState<OptionSelection>(() => initialSelection(opts));
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const basePrice = typeof price === "number" && Number.isFinite(price) && price > 0 ? price : 0;
  const unitPrice = selectedPrice(basePrice, opts, selection);
  const missing = missingOptions(opts, selection);
  const soldOut = !inStock || isSoldOut(opts);
  const askHref = "/contact?product=" + encodeURIComponent(title);

  if (basePrice <= 0) {
    return (
      <div className="pt-2">
        <Link
          href={askHref}
          className="inline-flex h-12 items-center justify-center rounded-[var(--radius-button,var(--radius-md,0.5rem))] bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-md hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
        >
          Ask About This Product
        </Link>
      </div>
    );
  }

  const handleAdd = () => {
    if (soldOut || missing.length > 0) return;
    const variant = variantLabel(opts, selection);
    addToCart({ slug, title, price: unitPrice, currency, image: image ?? null, quantity: qty, ...(variant ? { variant } : {}) });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 2000);
  };

  return (
    <div className="space-y-5 pt-2">
      {/* ANALYTICS-FW-1 F6 (§18.2): view_item once per product page view */}
      <script
        type="application/json"
        data-ecommerce-page
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ event: "view_item", currency, items: [{ item_id: slug, item_name: title, price: basePrice }] }) }}
      />
      {hasPriceDeltas(opts) ? (
        <p className="text-2xl font-bold tabular-nums text-foreground" aria-live="polite">
          {formatMoney(unitPrice, currency)}
        </p>
      ) : null}
      {opts.length > 0 ? (
        <ProductOptionPicker options={opts} selection={selection} onChange={setSelection} currency={currency} idPrefix={slug} />
      ) : null}
      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex items-center rounded-lg border border-border bg-card">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="inline-flex h-12 w-10 items-center justify-center rounded-l-lg text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            −
          </button>
          <span className="min-w-[2.5rem] text-center text-sm font-semibold tabular-nums text-foreground" aria-live="polite">
            {qty}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQty((q) => Math.min(20, q + 1))}
            className="inline-flex h-12 w-10 items-center justify-center rounded-r-lg text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            +
          </button>
        </div>
        <button
          type="button"
          disabled={soldOut || missing.length > 0}
          onClick={handleAdd}
          className="inline-flex h-12 min-w-[180px] flex-1 items-center justify-center rounded-[var(--radius-button,var(--radius-md,0.5rem))] bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-md transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
        >
          {soldOut ? "Sold Out" : missing.length > 0 ? "Select " + missing[0] : justAdded ? "Added to Cart" : addToCartLabel}
        </button>
        <Link
          href={askHref}
          className="inline-flex h-12 items-center justify-center rounded-lg border border-border bg-card px-5 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
        >
          Ask a Question
        </Link>
      </div>
    </div>
  );
}
