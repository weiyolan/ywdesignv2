import { Fragment } from "react";
import { getAbout } from "@/content/about";
import { localizedHref, type Locale } from "@/lib/i18n";
import { Reveal } from "@/components/primitives/Reveal";
import { Button } from "@/components/primitives/Button";
import { Segments } from "@/components/primitives/Segments";

// Mission section (about.html :182-189) — accent-tinted band.
export function Mission({ lang }: { lang: Locale }) {
  const m = getAbout(lang).mission;
  return (
    <section className="ab-section ab-mission">
      <Reveal as="div" className="wrap">
        <span className="eyebrow">
          <span className="tk">{m.tk}</span> {m.eyebrow}
        </span>
        <h2 className="display ab-mission-h">
          {m.heading.map((line, li) => (
            <Fragment key={li}>
              {li > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </h2>
        <p className="ab-mission-p">
          <Segments segs={m.p} />
        </p>
        <div className="hero-cta">
          {m.links.map((l, i) => (
            <Button key={l.href} href={localizedHref(l.href, lang)} variant={i === 0 ? "primary" : "ghost"}>
              {l.label} <span className="arr">→</span>
            </Button>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
