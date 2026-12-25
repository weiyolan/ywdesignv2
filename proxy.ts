import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

// Next.js 16 renamed the `middleware` file convention to `proxy`.
// Detects the visitor's preferred locale and redirects unprefixed paths
// (e.g. /work) to a locale-prefixed URL (e.g. /fr/work).

// Minimal Accept-Language parser — avoids pulling in negotiator/intl-localematcher
// for a 3-locale site. Returns the best supported match, else the default (fr).
function getLocale(request: NextRequest): Locale {
  const header = request.headers.get("accept-language");
  if (!header) return defaultLocale;

  const wanted = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? Number.parseFloat(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);

  for (const { tag } of wanted) {
    const base = tag.split("-")[0];
    const hit = locales.find((l) => l === tag || l === base);
    if (hit) return hit;
  }
  return defaultLocale;
}

// v1 site URLs that still get impressions/backlinks. Handled here, not in
// next.config redirects: on Netlify this proxy runs first, so a config redirect
// would cost an extra hop (/aboutme → /fr/aboutme → /fr/about).
const LEGACY: Record<string, string> = {
  "/aboutme": "/about",
  "/roadmap": "/services",
  "/contact": "/#contact",
};

// Every redirect here depends on Accept-Language, so caches must key on it.
function redirect(url: URL, status: 307 | 308) {
  return NextResponse.redirect(url, { status, headers: { Vary: "Accept-Language" } });
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const legacy = LEGACY[pathname.replace(/\/$/, "")];
  if (legacy) {
    const url = request.nextUrl.clone();
    const [path, hash] = legacy.split("#");
    url.pathname = `/${getLocale(request)}${path === "/" ? "" : path}`;
    url.hash = hash ?? "";
    return redirect(url, 308);
  }

  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasLocale) return;

  const locale = getLocale(request);
  request.nextUrl.pathname = `/${locale}${pathname}`;
  // "/" is a language picker, so 307: browsers cache a 308 and would pin the first
  // language they were sent to. Other unprefixed paths are old URLs → 308, so
  // search engines consolidate ranking onto the locale URLs.
  return redirect(request.nextUrl, pathname === "/" ? 307 : 308);
}

export const config = {
  // Skip Next internals, the API, and any path with a file extension
  // (static assets in /public such as /work/*.svg, /icon.svg, favicon, …).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
