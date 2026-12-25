import Link from "next/link";
import { getServiceForCase, getServices } from "@/content/services";
import type { Slug } from "@/content/work";
import { localizedHref, type Locale } from "@/lib/i18n";

// "Service delivered" link from a case study back to its service page. The
// mapping is the reverse of `cases` in content/services.
export function ServiceLink({ slug, lang }: { slug: Slug; lang: Locale }) {
  const service = getServiceForCase(lang, slug);
  if (!service) return null;
  return (
    <div className="wrap">
      <div className="pager solo">
        <Link href={localizedHref(`/services/${service.slug}`, lang)}>
          <span className="dir">{getServices(lang).labels.delivered}</span>
          <span className="nm">
            {service.name} <span className="arr">→</span>
          </span>
        </Link>
      </div>
    </div>
  );
}
