import type { Locale } from "@/lib/i18n";

// Geo landing pages. Unlike the rest of the site they don't share one path across
// locales: each exists only in the languages its market reads, under a slug written
// in that language ("création site web Belgique" ≠ "website laten maken België").
// Used by the route, the sitemap, hreflang and the locale switcher.
export type LandingId = "belgium";

export const landings: Record<LandingId, Partial<Record<Locale, string>>> = {
  belgium: { fr: "creation-site-web-belgique", nl: "website-laten-maken-belgie" },
};

export const landingIds = Object.keys(landings) as LandingId[];

// Locale-agnostic paths ("/creation-site-web-belgique") per locale that has one.
export function landingPaths(id: LandingId): Partial<Record<Locale, string>> {
  return Object.fromEntries(
    Object.entries(landings[id]).map(([l, slug]) => [l, `/${slug}`]),
  ) as Partial<Record<Locale, string>>;
}

export function findLanding(lang: Locale, slug: string): LandingId | undefined {
  return landingIds.find((id) => landings[id][lang] === slug);
}
