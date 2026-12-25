import Link from "next/link";
import { getLanding } from "@/content/landing";
import { localizedHref, type Locale } from "@/lib/i18n";
import { landingIds, landings } from "@/lib/landings";

// Text links to the geo landing pages that exist in this locale (none in EN).
export function LandingLinks({ lang }: { lang: Locale }) {
  return landingIds.map((id) => {
    const slug = landings[id][lang];
    const page = getLanding(id, lang);
    if (!slug || !page) return null;
    return (
      <Link key={id} href={localizedHref(`/${slug}`, lang)}>
        {page.crumb} <span className="arr">→</span>
      </Link>
    );
  });
}
