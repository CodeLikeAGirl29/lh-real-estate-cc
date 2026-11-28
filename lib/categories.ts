// lib/categories.ts
// Keep this list in sync with the `frontmatterSchema` category enum in lib/posts.ts.

import { Home, MapPin, PiggyBank, Shield, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const CATEGORIES = [
  "Relocation",
  "Market Trends",
  "Neighborhoods",
  "Investing",
] as const;

export type Category = (typeof CATEGORIES)[number];

const CATEGORY_STYLES: Record<string, string> = {
  Relocation: "bg-reef/10 text-reef",
  "Market Trends": "bg-steel/10 text-steel",
  Neighborhoods: "bg-surface text-foreground border border-muted/20",
  Investing: "bg-reef/10 text-reef",
};

const FALLBACK_STYLE = "bg-surface text-muted border border-muted/20";

/** Returns Tailwind classes for a category pill, with a safe fallback. */
export function categoryStyle(category: string): string {
  return CATEGORY_STYLES[category] ?? FALLBACK_STYLE;
}

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  Relocation: Shield,
  "Market Trends": TrendingUp,
  Neighborhoods: MapPin,
  Investing: PiggyBank,
};

/** Watermark icon used inside the placeholder cover image. */
export function categoryIcon(category: string): LucideIcon {
  return CATEGORY_ICONS[category] ?? Home;
}

const CATEGORY_GRADIENTS: Record<string, string> = {
  Relocation: "from-reef to-background",
  "Market Trends": "from-steel to-background",
  Neighborhoods: "from-reef to-steel",
  Investing: "from-steel to-reef",
};

const FALLBACK_GRADIENT = "from-surface to-background";

/** Gradient classes used for the placeholder cover image when a post has no photo. */
export function categoryGradient(category: string): string {
  return CATEGORY_GRADIENTS[category] ?? FALLBACK_GRADIENT;
}
