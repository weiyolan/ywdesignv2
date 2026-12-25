import Link from "next/link";
import { getServices } from "@/content/services";
import { getSite } from "@/content/site";
import { localizedHref, type Locale } from "@/lib/i18n";
import { Reveal } from "@/components/primitives/Reveal";
import { LandingLinks } from "@/components/services/LandingLinks";
import { ServiceCards } from "@/components/services/ServiceCards";

// Services band — links the home page to each service page, the hub and, where
// the locale has one, the geo landing page.
export function ServicesBand({ lang }: { lang: Locale }) {
  const { hub } = getServices(lang);
  return (
    <section id="services">
      <div className="wrap">
        <Reveal as="div" className="sec-head">
          <span className="eyebrow">
            <span className="tk">{"//"}</span> {hub.eyebrow}
          </span>
          <h2 className="display">{hub.title}</h2>
          <p>{hub.intro}</p>
        </Reveal>
        <ServiceCards lang={lang} heading="h3" />
        <Reveal as="div" className="svc-links">
          <Link href={localizedHref("/services", lang)}>
            {getSite(lang).ui.allServices} <span className="arr">→</span>
          </Link>
          <LandingLinks lang={lang} />
        </Reveal>
      </div>
    </section>
  );
}
