import type { NextConfig } from "next";

// Standard build (SSG) — deployed on Netlify via @netlify/plugin-nextjs, so no
// `output: 'export'`. All imagery is local (/public/work/*), so no remotePatterns
// are needed; next/image optimization is handled by the Netlify adapter.
const nextConfig: NextConfig = {
  // app/global-not-found.tsx — one 404 for every unmatched URL (root layout is app/[lang]).
  experimental: { globalNotFound: true },
  // Retired case studies → the work index (keeps old links / indexed URLs alive).
  async redirects() {
    return [
      { source: "/:lang(fr|en|nl)/work/spiree", destination: "/:lang/work", permanent: true },
      { source: "/work/spiree", destination: "/work", permanent: true },
      // v1 URLs with a locale prefix (the unprefixed ones are handled in proxy.ts).
      { source: "/:lang(fr|en|nl)/aboutme", destination: "/:lang/about", permanent: true },
      { source: "/:lang(fr|en|nl)/roadmap", destination: "/:lang/services", permanent: true },
      { source: "/:lang(fr|en|nl)/contact", destination: "/:lang#contact", permanent: true },
    ];
  },
};

export default nextConfig;
