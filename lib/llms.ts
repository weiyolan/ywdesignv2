// Builders for /llms.txt and /llms-full.txt (llmstxt.org format). Generated from
// the content modules so the files never drift from the site.
import { getServices } from "@/content/services";
import { getProjects, order } from "@/content/work";
import { getSite } from "@/content/site";
import { localizedHref } from "@/lib/i18n";
import { SITE_URL } from "@/lib/seo";
import { landings } from "@/lib/landings";

const LANG = "en" as const;
const url = (path: string) => `${SITE_URL}${localizedHref(path, LANG)}`;
const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();

const SUMMARY =
  "YWdesign is the studio of Yolan Weiler, a senior web developer and designer based in Lyon, France, serving clients in France and Belgium. Every website and online store is hand-coded and AI-accelerated on Next.js, Sanity, GSAP and Stripe: fast, multilingual, SEO-ready, with a CMS the client can edit. Available in French, English and Dutch.";

function header() {
  const site = getSite(LANG);
  const [, vat, address] = site.footer.legal;
  return [
    "# YWdesign",
    "",
    `> ${SUMMARY}`,
    "",
    "- Person: Yolan Weiler, senior web developer & designer",
    "- Contact: contact@ywdesign.co",
    `- Location: Lyon area, France (${address})`,
    "- Serves: France, Belgium",
    "- Languages: French, English, Dutch",
    `- ${vat}`,
    `- The site is available in English (${SITE_URL}/en), French (${SITE_URL}/fr) and Dutch (${SITE_URL}/nl). URLs below are English; replace /en with /fr or /nl for the other versions.`,
    "",
  ];
}

function pages() {
  const seo = getSite(LANG).seo;
  return [
    `- [Home](${url("/")}): ${oneLine(seo.home.description)}`,
    `- [Work](${url("/work")}): ${oneLine(seo.work.description)}`,
    `- [Services](${url("/services")}): ${oneLine(getServices(LANG).hub.seo.description)}`,
    `- [Technology](${url("/technology")}): ${oneLine(seo.technology.description)}`,
    `- [About](${url("/about")}): ${oneLine(seo.about.description)}`,
    `- Belgium: [FR](${SITE_URL}${localizedHref("/" + landings.belgium.fr, "fr")}) · [NL](${SITE_URL}${localizedHref("/" + landings.belgium.nl, "nl")}): websites and stores for Belgian clients, in French, Dutch and English.`,
  ];
}

export function buildLlmsTxt(): string {
  const projects = getProjects(LANG);
  const lines = [
    ...header(),
    "## Services",
    "",
    ...getServices(LANG).items.map(
      (s) => `- [${s.name}](${url(`/services/${s.slug}`)}): ${oneLine(s.seo.description)}`,
    ),
    "",
    "## Work",
    "",
    ...order.map((slug) => {
      const p = projects[slug];
      return `- [${oneLine(p.metaTitle.split(" — ")[0])}](${url(`/work/${slug}`)}): ${oneLine(p.metaDescription)}`;
    }),
    "",
    "## Pages",
    "",
    ...pages(),
    "",
  ];
  return lines.join("\n");
}

export function buildLlmsFullTxt(): string {
  const projects = getProjects(LANG);
  const services = getServices(LANG);
  const lines = [...header(), "## Services", ""];
  for (const s of services.items) {
    lines.push(
      `### [${s.name}](${url(`/services/${s.slug}`)})`,
      "",
      oneLine(s.seo.description),
      "",
      oneLine(s.hero.sub),
      "",
    );
    if (s.points.length) lines.push(...s.points.map((p) => `- ${p.h}: ${oneLine(p.p)}`), "");
    if (s.included.length) {
      lines.push("Included:", "", ...s.included.map((i) => `- ${oneLine(i)}`), "");
    }
    if (s.faq.length) {
      lines.push("FAQ:", "");
      for (const f of s.faq) lines.push(`**${oneLine(f.q)}**`, "", oneLine(f.a), "");
    }
  }
  lines.push("## Work", "");
  for (const slug of order) {
    const p = projects[slug];
    lines.push(
      `### [${oneLine(p.metaTitle.split(" — ")[0])}](${url(`/work/${slug}`)})`,
      "",
      oneLine(p.metaDescription),
      "",
      `- Year: ${p.year}`,
      `- Role: ${p.meta.role}`,
      `- Sector: ${p.meta.sector}`,
      `- Stack: ${p.meta.stack.join(", ")}`,
      `- Live: ${p.liveHref}`,
      "",
    );
  }
  lines.push("## Pages", "", ...pages(), "");
  return lines.join("\n");
}

export function textResponse(body: string): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
