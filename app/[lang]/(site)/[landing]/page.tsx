import "../services/services.css";

import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLanding } from "@/content/landing";
import { getServices } from "@/content/services";
import { getHome } from "@/content/home";
import { getSite } from "@/content/site";
import { isLocale, localizedHref, type Locale } from "@/lib/i18n";
import { findLanding, landingIds, landingPaths, landings } from "@/lib/landings";
import { pageMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/seo";
import { Reveal } from "@/components/primitives/Reveal";
import { Segments } from "@/components/primitives/Segments";
import { Button } from "@/components/primitives/Button";
import { ContactBlock } from "@/components/shared/ContactBlock";
import { JsonLd } from "@/components/shared/JsonLd";

// Geo landing pages (e.g. /fr/creation-site-web-belgique, /nl/website-laten-maken-belgie).
// Only the locale × slug pairs in lib/landings.ts exist; everything else 404s.
export function generateStaticParams() {
  return landingIds.flatMap((id) =>
    Object.entries(landings[id]).map(([lang, landing]) => ({ lang, landing })),
  );
}
export const dynamicParams = false;

type Params = Promise<{ lang: string; landing: string }>;

function resolve(lang: string, slug: string) {
  if (!isLocale(lang)) return undefined;
  const id = findLanding(lang, slug);
  const page = id && getLanding(id, lang);
  return id && page ? { id, page, lang } : undefined;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, landing } = await params;
  const r = resolve(lang, landing);
  if (!r) return {};
  return pageMetadata({
    lang: r.lang,
    path: `/${landing}`,
    paths: landingPaths(r.id),
    title: r.page.seo.title,
    description: r.page.seo.description,
  });
}

// hero → why → proof (local cases) → services → process → FAQ → contact.
export default async function LandingPage({ params }: { params: Params }) {
  const { lang: l, landing } = await params;
  const r = resolve(l, landing);
  if (!r) notFound();
  const { page: p } = r;
  const lang: Locale = r.lang;
  const home = getHome(lang);
  const services = getServices(lang);
  const cases = p.cases
    .map((c) => ({ ...c, w: home.work.items.find((w) => w.slug === c.slug) }))
    .filter((c) => c.w !== undefined);
  const url = SITE_URL + localizedHref(`/${landing}`, lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: p.crumb,
        serviceType: services.items[0].name,
        description: p.seo.description,
        url,
        inLanguage: lang,
        provider: { "@id": `${SITE_URL}/#ywdesign` },
        areaServed: { "@type": "Country", name: "Belgium" },
      },
      {
        "@type": "FAQPage",
        mainEntity: p.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { name: "YWdesign", item: SITE_URL + localizedHref("/", lang) },
          { name: p.crumb, item: url },
        ].map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
      },
    ],
  };

  return (
    <main>
      <JsonLd data={jsonLd} />

      <header className="svc-hero">
        <div className="wrap">
          <Reveal as="span" className="eyebrow">
            <span className="tk">{"//"}</span> {p.hero.eyebrow}
          </Reveal>
          <Reveal as="h1" className="display svc-h1" delay={1}>
            {p.hero.h1.map((line, li) => (
              <Fragment key={li}>
                {li > 0 && <> <br /></>}
                <Segments segs={line} />
              </Fragment>
            ))}
          </Reveal>
          <Reveal as="p" className="svc-sub" delay={2}>
            {p.hero.sub}
          </Reveal>
          <Reveal as="div" className="hero-cta" delay={3}>
            <Button href="#contact">
              {getSite(lang).cta.label} <span className="arr">→</span>
            </Button>
            <Button href="#cases" variant="ghost">
              {p.labels.cases}
            </Button>
          </Reveal>
        </div>
      </header>

      <section className="svc-sec">
        <div className="wrap">
          <Reveal as="h2" className="eyebrow svc-label">
            <span className="tk">01</span> {p.labels.points}
          </Reveal>
          <div className="svc-points">
            {p.points.map((pt, i) => (
              <Reveal as="div" key={pt.h} className="card svc-point" delay={i + 1}>
                <h3>{pt.h}</h3>
                <p>{pt.p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="svc-sec" id="cases">
        <div className="wrap">
          <Reveal as="h2" className="eyebrow svc-label">
            <span className="tk">02</span> {p.labels.cases}
          </Reveal>
          <div className="svc-cases">
            {cases.map(({ w, note }, i) => (
              <Reveal as="div" key={w!.slug} delay={i + 1}>
                <Link className="card svc-case" href={localizedHref(`/work/${w!.slug}`, lang)}>
                  <span className="thumb">
                    <Image src={w!.img} alt="" fill sizes="(max-width: 720px) 100vw, 33vw" />
                  </span>
                  <span className="txt">
                    <b>{w!.title}</b>
                    <small>{note}</small>
                    <span className="more">
                      {services.labels.caseStudy} <span className="arr">→</span>
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="svc-sec">
        <div className="wrap svc-two">
          <div>
            <Reveal as="h2" className="eyebrow svc-label">
              <span className="tk">03</span> {p.labels.services}
            </Reveal>
            <ul className="svc-included">
              {services.items.map((s) => (
                <Reveal as="li" key={s.slug}>
                  <Link href={localizedHref(`/services/${s.slug}`, lang)}>{s.name}</Link> — {s.card}
                </Reveal>
              ))}
            </ul>
          </div>
          <div>
            <Reveal as="h2" className="eyebrow svc-label">
              <span className="tk">04</span> {services.labels.process}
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
            <span className="tk">05</span> {p.labels.faq}
          </Reveal>
          <div className="svc-faq">
            {p.faq.map((f) => (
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
