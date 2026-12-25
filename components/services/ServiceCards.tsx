import "@/app/[lang]/(site)/services/services.css";

import Link from "next/link";
import { getServices } from "@/content/services";
import { localizedHref, type Locale } from "@/lib/i18n";
import { Reveal } from "@/components/primitives/Reveal";

// One card per service page — shared by the services hub (h2) and the home band (h3).
export function ServiceCards({ lang, heading: Heading = "h2" }: { lang: Locale; heading?: "h2" | "h3" }) {
  const { hub, items } = getServices(lang);
  return (
    <div className="svc-cards">
      {items.map((s, i) => (
        <Reveal as="div" key={s.slug} delay={i + 1}>
          <Link className="card svc-card" href={localizedHref(`/services/${s.slug}`, lang)}>
            <span className="n">0{i + 1}</span>
            <Heading>{s.name}</Heading>
            <p>{s.card}</p>
            <span className="more">
              {hub.more} <span className="arr">→</span>
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
