import { PRODUCTS } from "@/lib/furnituno-data";
import type { ProductItem } from "@/types/furnituno";
import type { CheckoutItemInput } from "@/lib/validations/checkout-schema";

export interface TrustedInquiryItem {
  productId: string;
  slug: string;
  name: string;
  category: string;
  finish: string;
  image: string;
  quantity: number;
  unitPrice: number | null;
  subtotal: number | null;
  pricingType: "priced" | "bespoke";
  badge?: ProductItem["badge"];
  customization: string;
  primaryDimension?: string;
}

export interface TrustedInquirySummary {
  items: TrustedInquiryItem[];
  itemCount: number;
  totalPieces: number;
  knownSubtotal: number | null;
  hasBespokePricing: boolean;
}

interface CatalogProductWithPrice extends ProductItem {
  unitPrice?: number | null;
}

const PRODUCT_BY_SLUG = new Map<string, CatalogProductWithPrice>(
  PRODUCTS.map((product) => [product.slug.toLowerCase(), product])
);

const DEFAULT_FINISH = "Custom Studio Finish";

function normalizeFinish(product: CatalogProductWithPrice, requestedFinish: string): string {
  const cleaned = requestedFinish.replace(/\s+/g, " ").trim();
  if (!cleaned) return DEFAULT_FINISH;

  const matchedSwatch = product.swatches.find(
    (sw) => sw.name.toLowerCase() === cleaned.toLowerCase()
  );
  if (matchedSwatch) return matchedSwatch.name;

  if (cleaned.toLowerCase() === DEFAULT_FINISH.toLowerCase()) {
    return DEFAULT_FINISH;
  }

  return cleaned.slice(0, 100);
}

/**
 * Resolves and validates cart items against the authoritative server product catalog.
 * Never trusts client-submitted titles, categories, images, or prices.
 */
export function resolveTrustedInquiryItems(
  clientItems: CheckoutItemInput[]
):
  | { ok: true; summary: TrustedInquirySummary }
  | { ok: false; invalidSlugs: string[]; message: string } {
  const merged = new Map<string, TrustedInquiryItem>();
  const invalidSlugs: string[] = [];

  for (const rawItem of clientItems) {
    const slugKey = rawItem.slug.trim().toLowerCase();
    const product = PRODUCT_BY_SLUG.get(slugKey);

    if (!product) {
      invalidSlugs.push(rawItem.slug);
      continue;
    }

    const finish = normalizeFinish(product, rawItem.finish);
    const dedupeKey = `${product.slug}::${finish.toLowerCase()}`;
    const existing = merged.get(dedupeKey);

    const trustedUnitPrice =
      typeof product.unitPrice === "number" &&
      Number.isFinite(product.unitPrice) &&
      product.unitPrice > 0
        ? product.unitPrice
        : null;

    if (existing) {
      const nextQty = Math.min(99, existing.quantity + rawItem.quantity);
      existing.quantity = nextQty;
      existing.subtotal =
        existing.unitPrice !== null ? existing.unitPrice * nextQty : null;
    } else {
      merged.set(dedupeKey, {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        category: product.category,
        finish,
        image: product.studioImage || product.image || "",
        quantity: rawItem.quantity,
        unitPrice: trustedUnitPrice,
        subtotal:
          trustedUnitPrice !== null ? trustedUnitPrice * rawItem.quantity : null,
        pricingType: trustedUnitPrice !== null ? "priced" : "bespoke",
        badge: product.badge,
        customization: product.customization,
        primaryDimension: product.dimensions?.[0],
      });
    }
  }

  if (invalidSlugs.length > 0) {
    return {
      ok: false,
      invalidSlugs,
      message:
        "One or more selected furniture pieces could not be verified in our catalog. Please review your bag and try again.",
    };
  }

  const items = Array.from(merged.values());
  if (items.length === 0) {
    return {
      ok: false,
      invalidSlugs: [],
      message: "Your shopping bag is empty. Add at least one piece to continue.",
    };
  }

  const totalPieces = items.reduce((sum, item) => sum + item.quantity, 0);
  const pricedSubtotals = items
    .map((item) => item.subtotal)
    .filter((val): val is number => val !== null);
  const hasBespokePricing = items.some((item) => item.unitPrice === null);
  const knownSubtotal =
    pricedSubtotals.length > 0
      ? pricedSubtotals.reduce((sum, val) => sum + val, 0)
      : null;

  return {
    ok: true,
    summary: {
      items,
      itemCount: items.length,
      totalPieces,
      knownSubtotal,
      hasBespokePricing,
    },
  };
}
