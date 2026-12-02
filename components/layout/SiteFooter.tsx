import { getSite } from "@/content/site";
import { localizedHref, type Locale } from "@/lib/i18n";
import { AskAi } from "@/components/shared/AskAi";

export function SiteFooter({ lang }: { lang: Locale }) {
  const site = getSite(lang);
  return (
    <footer>
      <div className="wrap foot-grid">
        <div className="foot-brand">
          <span className="mark" role="img" aria-label={site.brand.lead + site.brand.tail} />
          <p>{site.footer.tagline}</p>
        </div>

        {site.footer.columns.map((col) => (
          <div className="foot-col" key={col.title}>
            <h5>{col.title}</h5>
            {col.links.map((l) =>
              l.external ? (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label}
                </a>
              ) : (
                <a key={l.label} href={localizedHref(l.href, lang)}>
                  {l.label}
                </a>
              ),
            )}
          </div>
        ))}
      </div>

      <div className="wrap">
        <AskAi data={site.footer.askAi} />
        <div className="foot-legal">
          {site.footer.legal.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
