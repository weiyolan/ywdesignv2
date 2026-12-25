# SEO & monitoring runbook

## In the code
- Per-page canonical + hreflang (fr/en/nl/x-default): `lib/metadata.ts`
- Sitemap w/ hreflang alternates + git-based `<lastmod>`: `app/sitemap.ts`
  (Netlify builds need git history; if unavailable `<lastmod>` is simply omitted)
- JSON-LD: Person + ProfessionalService (`app/[lang]/layout.tsx`), Service + FAQPage +
  BreadcrumbList (service pages), CreativeWork + BreadcrumbList (case studies)
- AI search (GEO): `/llms.txt` + `/llms-full.txt` (`app/llms*.txt/route.ts`, built from content
  by `lib/llms.ts`, so they stay in sync); `app/robots.ts` explicitly allows AI crawlers
  (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, anthropic-ai,
  PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended, Bingbot, CCBot)
- JSON-LD also includes a `WebSite` node (`#website`), `knowsAbout` on the Person and a
  `contactPoint` on the ProfessionalService
- Geo landing pages (per-locale slugs, hreflang limited to the locales that have them):
  `lib/landings.ts` (slug map) + `content/landing/*` (copy) + `app/[lang]/(site)/[landing]`.
  Live: `/fr/creation-site-web-belgique` ↔ `/nl/website-laten-maken-belgie`. Add a market by
  adding an id + slugs there and its copy; sitemap, hreflang and the locale switcher follow.
- Internal links (in `<main>`): home → services + geo landing (`components/home/ServicesBand.tsx`),
  case study → its service (`components/work/ServiceLink.tsx`, driven by `cases` in
  `content/services/*`: list every new case study there), about → services/work, services → technology
- `/` → locale is a 307 with `Vary: Accept-Language` (`proxy.ts`); other unprefixed URLs stay 308
- Redirects: legacy v1 URLs (`/aboutme`, `/roadmap`, `/contact`) with a locale prefix in `next.config.ts`
  (unprefixed ones in `proxy.ts`, since Netlify runs it before config redirects).
  `http://www` → apex is Netlify's built-in redirect (runs before netlify.toml rules; not changeable)
- Optional ownership meta tags, emitted only when the env var is set (Netlify → Site
  configuration → Environment variables, then redeploy):
  - `GOOGLE_SITE_VERIFICATION` → `<meta name="google-site-verification">`
  - `BING_SITE_VERIFICATION` → `<meta name="msvalidate.01">`

## One-time setup (off-site)
1. **Google Search Console** — add a *Domain* property `ywdesign.co`, verify via DNS TXT
   at the registrar (preferred; no env var needed). Submit `https://ywdesign.co/sitemap.xml`.
   URL-Inspect + request indexing for `/fr`, `/en`, `/nl` and `/{lang}/services/*`.
2. **Bing Webmaster Tools** — "Import from Google Search Console" (covers Bing, DuckDuckGo,
   ChatGPT search). Submit the same sitemap.
3. **Google Business Profile** — Lyon / Pollionnay service-area business. Name, address and
   phone must match the JSON-LD exactly (`YWdesign`, `+33765601415`, 504 Chemin de la Rivière,
   69290 Pollionnay).
4. **Ahrefs Webmaster Tools** (free, verify via GSC) — backlink + site-audit view. Paid
   Ahrefs/Semrush only once content marketing starts.

## Monthly check (GSC)
- Pages → "Not indexed" reasons (esp. "Duplicate, Google chose different canonical")
- Performance → queries with high impressions / low CTR → rewrite that page's title/description
- Queries at position 8–20 → strengthen that page's copy
- Core Web Vitals + Enhancements (Breadcrumbs, FAQ) → no errors

## Monthly check (AI search / GEO)
- Ask ChatGPT, Perplexity, Claude and Gemini "who builds websites in Lyon?", "senior Next.js
  developer France/Belgium", "création site web Lyon" etc. and note whether YWdesign is cited
  (and with correct facts); check `/llms.txt` still lists every service and case study

## Growth backlog
- Lyon landing page — only once there is Lyon-specific proof (local clients/reviews); until
  then the home page carries "Lyon" and a second page would compete with it
- Client footer credits: point to `https://ywdesign.co/fr` / `/nl` (not `http://www…`)
- Articles/blog for long-tail queries
- Backlinks: client footer credits, Malt/Codeur profiles, Awwwards/CSSDA submissions
- `Review`/`AggregateRating` schema — only with real, on-page client testimonials
