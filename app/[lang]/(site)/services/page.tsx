import "./services.css";

import Link from "next/link";
import type { Metadata } from "next";
import { getServices } from "@/content/services";
import { getHome } from "@/content/home";
import { getSite } from "@/content/site";
import { localizedHref, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/seo";
import { Reveal } from "@/components/primitives/Reveal";
import { LandingLinks } from "@/components/services/LandingLinks";
import { ServiceCards } from "@/components/services/ServiceCards";
import { ContactBlock } from "@/components/shared/ContactBlock";
import { JsonLd } from "@/components/shared/JsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  const { seo } = getServices(lang).hub;
  return pageMetadata({ lang, path: "/services", title: seo.title, description: seo.description });
}

// Services hub: service cards → which one fits → process → FAQ → contact.
export default async function ServicesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = (await params).lang as Locale;
  const { hub, items, labels } = getServices(lang);
  const home = getHome(lang);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: hub.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { name: "YWdesign", path: "/" },
          { name: hub.eyebrow, path: "/services" },
        ].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: SITE_URL + localizedHref(c.path, lang) })),
      },
    ],
  };
  return (
    <main>
      <JsonLd data={jsonLd} />
      <header className="svc-hero">
        <div className="wrap">
          <div className="sec-head">
            <Reveal as="span" className="eyebrow">
              <span className="tk">{"//"}</span> {hub.eyebrow} · {getSite(lang).contact.location}
            </Reveal>
            <Reveal as="h1" delay={1}>
              {hub.title}
            </Reveal>
            <Reveal as="p" delay={2}>
              {hub.intro}
            </Reveal>
          </div>
          <ServiceCards lang={lang} />
          <Reveal as="div" className="svc-links">
            <LandingLinks lang={lang} />
            <Link href={localizedHref("/technology", lang)}>
              {labels.tech} <span className="arr">→</span>
            </Link>
          </Reveal>
        </div>
      </header>

      <section className="svc-sec">
        <div className="wrap svc-two">
          <div>
            <Reveal as="h2" className="eyebrow svc-label">
              <span className="tk">01</span> {labels.fit}
            </Reveal>
            <ul className="svc-included svc-fit">
              {items.map((s) => (
                <Reveal as="li" key={s.slug}>
                  <p>{s.fit}</p>
                  <Link href={localizedHref(`/services/${s.slug}`, lang)}>{s.name}</Link>
                </Reveal>
              ))}
            </ul>
          </div>
          <div>
            <Reveal as="h2" className="eyebrow svc-label">
              <span className="tk">02</span> {labels.process}
            </Reveal>
            <ol className="svc-process">
              {home.process.stages.map((st) => (
                <Reveal as="li" key={st.n}>
                  <span className="n">{st.n}</span>
                  <div>
                    <b>{st.h}</b>
                    <p>{st.p}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="svc-sec">
        <div className="wrap">
          <Reveal as="h2" className="eyebrow svc-label">
            <span className="tk">03</span> {labels.faq}
          </Reveal>
          <div className="svc-faq">
            {hub.faq.map((f) => (
              <details key={f.q}>
                <summary>
                  <h3>{f.q}</h3>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ContactBlock data={home.contact} />
    </main>
  );
}
